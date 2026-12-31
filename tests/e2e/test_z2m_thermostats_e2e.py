"""Hive wall thermostats on Zigbee2MQTT that it set to report only hourly (#141), with mocked MQTT."""

from __future__ import annotations

import json
from datetime import timedelta

import pytest
from freezegun.api import FrozenDateTimeFactory
from homeassistant.core import HomeAssistant
from pytest_homeassistant_custom_component.common import MockConfigEntry, async_fire_mqtt_message
from test_z2m_e2e import let_mqtt_settle  # noqa: F401

IEEE = "0x001e5e0902000001"
REQUEST = "zigbee2mqtt/bridge/request/device/reporting/configure"


def bridge(max_interval: int) -> str:
    return json.dumps([{
        "friendly_name": "Hallway", "ieee_address": IEEE,
        "definition": {"vendor": "Hive", "model": "SLT6b", "exposes": []},
        "endpoints": {"9": {"configured_reportings": [
            {"cluster": "msTemperatureMeasurement", "attribute": "measuredValue",
             "minimum_report_interval": 10, "maximum_report_interval": max_interval, "reportable_change": 100}]}},
    }])


def asked(mqtt_mock) -> list[dict]:
    return [json.loads(c.args[1]) for c in mqtt_mock.async_publish.call_args_list if c.args[0] == REQUEST]


async def _setup(hass: HomeAssistant, name: str) -> MockConfigEntry:
    entry = MockConfigEntry(domain="hive_local", title=name, unique_id=f"zigbee2mqtt/{name}", data={
        "transport": "z2m", "device": name, "base_topic": "zigbee2mqtt", "model": "slr1", "z2m_model": "SLR1d"})
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    return entry


@pytest.mark.freeze_time("2026-12-30 12:00:00+00:00")
async def test_asks_until_it_is_set(hass: HomeAssistant, mqtt_mock, freezer: FrozenDateTimeFactory) -> None:
    entry = await _setup(hass, "Upstairs")
    await _setup(hass, "Downstairs")  # a second receiver on the same Zigbee2MQTT
    async_fire_mqtt_message(hass, "zigbee2mqtt/bridge/devices", bridge(3600))
    await hass.async_block_till_done()
    assert asked(mqtt_mock) == [{
        "id": IEEE, "endpoint": 9, "cluster": "msTemperatureMeasurement", "attribute": "measuredValue",
        "minimum_report_interval": 5, "maximum_report_interval": 120, "reportable_change": 50, "options": {}}]

    # It was asleep. Its next message says it's awake, so ask again, but not on every one.
    freezer.tick(timedelta(minutes=5))
    for _ in range(2):
        async_fire_mqtt_message(hass, "zigbee2mqtt/Hallway", '{"temperature": 20}')
        await hass.async_block_till_done()
    assert len(asked(mqtt_mock)) == 2

    # Set: Zigbee2MQTT publishes the list again, and that's the end of it.
    async_fire_mqtt_message(hass, "zigbee2mqtt/bridge/devices", bridge(120))
    await hass.async_block_till_done()
    freezer.tick(timedelta(minutes=5))
    async_fire_mqtt_message(hass, "zigbee2mqtt/Hallway", '{"temperature": 20}')
    await hass.async_block_till_done()
    assert len(asked(mqtt_mock)) == 2
    (diagnostics,) = entry.runtime_data.transport.diagnostics()["thermostats"]
    assert diagnostics["max_interval_s"] == 120 and IEEE not in str(diagnostics)

    # Zigbee2MQTT configured it again (paired again, say): asked again.
    async_fire_mqtt_message(hass, "zigbee2mqtt/bridge/devices", bridge(3600))
    await hass.async_block_till_done()
    assert len(asked(mqtt_mock)) == 3
