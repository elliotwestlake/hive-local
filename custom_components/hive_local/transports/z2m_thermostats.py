"""Keep Hive wall thermostats on Zigbee2MQTT reporting often enough for the receiver (#141).

Zigbee2MQTT lists each device's reporting in its retained bridge/devices, and publishes that
again whenever it changes (ours included), so a thermostat it has set too slow is seen at
start, when it's paired and when it's configured again. We ask for the faster setting then,
and each time the thermostat sends something, as it's awake, until the list says it's set.
"""

from __future__ import annotations

import json
import logging
from collections.abc import Callable
from datetime import datetime, timedelta
from typing import Any

from homeassistant.components import mqtt
from homeassistant.core import HomeAssistant, callback
from homeassistant.util import dt as dt_util

from ..const import DOMAIN
from ..protocol.devices import REPORT_MAX_S, hive_thermostats, reporting_request

_LOGGER = logging.getLogger(__name__)

# When each thermostat was last asked, {(base topic, ieee): time}: one HA-wide, as every
# receiver on the same Zigbee2MQTT sees the same thermostats.
ASKED = f"{DOMAIN}_z2m_thermostats_asked"
ASK_AGAIN = timedelta(minutes=1)


class Z2MThermostats:
    def __init__(self, hass: HomeAssistant, base_topic: str) -> None:
        self.hass = hass
        self._base = base_topic
        self._asked: dict[tuple[str, str], datetime] = hass.data.setdefault(ASKED, {})
        self._thermostats: dict[str, dict[str, Any]] = {}  # by ieee
        self._unsub_list: Callable[[], None] | None = None
        self._unsub_awake: dict[str, Callable[[], None]] = {}  # by topic, the slow ones only

    async def async_start(self) -> None:
        self._unsub_list = await mqtt.async_subscribe(
            self.hass, f"{self._base}/bridge/devices", self._on_devices, qos=0
        )

    @callback
    def async_stop(self) -> None:
        if self._unsub_list is not None:
            self._unsub_list()
            self._unsub_list = None
        while self._unsub_awake:
            self._unsub_awake.popitem()[1]()

    @staticmethod
    def _slow(thermostat: dict[str, Any]) -> bool:
        return thermostat["max_interval"] > REPORT_MAX_S

    async def _on_devices(self, message: Any) -> None:
        try:
            devices = json.loads(message.payload)
        except (ValueError, TypeError):
            return
        before = self._thermostats
        self._thermostats = {t["ieee"]: t for t in hive_thermostats(devices)}
        slow = {f"{self._base}/{t['name']}": t for t in self._thermostats.values() if self._slow(t)}
        for ieee, thermostat in self._thermostats.items():
            if not self._slow(thermostat) and ieee in before and self._slow(before[ieee]):
                _LOGGER.info(
                    "Hive thermostat %s now reports temperature at least every %s s",
                    thermostat["name"],
                    thermostat["max_interval"],
                )
        for topic in self._unsub_awake.keys() - slow.keys():
            self._unsub_awake.pop(topic)()
        for topic, thermostat in slow.items():
            if topic not in self._unsub_awake:
                self._unsub_awake[topic] = await mqtt.async_subscribe(
                    self.hass, topic, self._on_awake, qos=0
                )
            await self._ask(thermostat)

    async def _on_awake(self, message: Any) -> None:
        for thermostat in list(self._thermostats.values()):
            if message.topic == f"{self._base}/{thermostat['name']}" and self._slow(thermostat):
                await self._ask(thermostat)

    async def _ask(self, thermostat: dict[str, Any]) -> None:
        key = (self._base, thermostat["ieee"])
        now = dt_util.utcnow()
        if key in self._asked and now - self._asked[key] < ASK_AGAIN:
            return
        self._asked[key] = now
        _LOGGER.debug("Asking Zigbee2MQTT to have %s report more often", thermostat["name"])
        await mqtt.async_publish(
            self.hass,
            f"{self._base}/bridge/request/device/reporting/configure",
            json.dumps(reporting_request(thermostat)),
        )

    def diagnostics(self) -> list[dict[str, Any]]:
        return [
            {
                "thermostat": f"…{t['ieee'][-4:]}",
                "model": t["model"],
                "max_interval_s": t["max_interval"],
                "last_asked": asked.isoformat() if (asked := self._asked.get((self._base, t["ieee"]))) else None,
            }
            for t in self._thermostats.values()
        ]
