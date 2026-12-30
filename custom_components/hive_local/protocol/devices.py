"""Pick Hive receivers out of Z2M's bridge/devices list (no HA imports, so unit-testable).

bridge/devices is a retained JSON list. Each entry looks like:

    {"friendly_name": "Hive Receiver", "ieee_address": "0x...",
     "definition": {"vendor": "Hive", "model": "SLR2b",
                    "exposes": [{"type": "climate", "endpoint": "heat", ...}, ...]}}

Receivers expose a "climate" feature. SLR2-style receivers expose one per
endpoint (heat/water), which is exactly when Z2M suffixes keys with _heat/_water.
"""

from __future__ import annotations

from typing import Any


def hive_receivers(devices: Any) -> list[dict[str, Any]]:
    """Return [{"name", "model", "multi_endpoint"}] for each Hive receiver, sorted by name."""
    found = []
    for dev in devices if isinstance(devices, list) else []:
        if not isinstance(dev, dict) or not dev.get("friendly_name"):
            continue
        definition = dev.get("definition") or {}
        if definition.get("vendor") != "Hive":
            continue
        climates = [
            e
            for e in definition.get("exposes") or []
            if isinstance(e, dict) and e.get("type") == "climate"
        ]
        if not climates:
            continue  # thermostats, plugs, bulbs etc.
        found.append(
            {
                "name": dev["friendly_name"],
                "model": definition.get("model") or "Hive",
                "multi_endpoint": any(e.get("endpoint") for e in climates),
            }
        )
    return sorted(found, key=lambda d: d["name"].lower())


# How often a wall thermostat has to report its temperature for the receiver to keep it:
# the same numbers as on ZHA (zcl.TEMPERATURE_REPORTING).
REPORT_MIN_S, REPORT_MAX_S, REPORT_CHANGE = 5, 120, 50


def hive_thermostats(devices: Any) -> list[dict[str, Any]]:
    """The Hive wall thermostats (SLT) whose temperature reporting Z2M has set, as
    [{"ieee", "name", "model", "endpoint", "max_interval"}].

    Z2M sets some models (SLT2, SLT6b) to report the temperature hourly or on a 1 °C
    change, but the receiver drops a thermostat it hasn't heard from in a few minutes.
    The other models it leaves as they came, which is often enough, so they aren't here.
    """
    found = []
    for dev in devices if isinstance(devices, list) else []:
        if not isinstance(dev, dict) or not dev.get("friendly_name") or not dev.get("ieee_address"):
            continue
        definition = dev.get("definition") or {}
        model = str(definition.get("model") or "")
        if definition.get("vendor") != "Hive" or not model.upper().startswith("SLT"):
            continue
        for ep_id, endpoint in (dev.get("endpoints") or {}).items():
            for reporting in endpoint.get("configured_reportings") or []:
                interval = reporting.get("maximum_report_interval")
                if (
                    reporting.get("cluster") == "msTemperatureMeasurement"
                    and reporting.get("attribute") == "measuredValue"
                    and isinstance(interval, (int, float))
                ):
                    found.append(
                        {
                            "ieee": dev["ieee_address"],
                            "name": dev["friendly_name"],
                            "model": model,
                            "endpoint": int(ep_id),
                            "max_interval": interval,
                        }
                    )
    return found


def reporting_request(thermostat: dict[str, Any]) -> dict[str, Any]:
    """The bridge/request/device/reporting/configure payload that fixes a thermostat."""
    return {
        "id": thermostat["ieee"],
        "endpoint": thermostat["endpoint"],
        "cluster": "msTemperatureMeasurement",
        "attribute": "measuredValue",
        "minimum_report_interval": REPORT_MIN_S,
        "maximum_report_interval": REPORT_MAX_S,
        "reportable_change": REPORT_CHANGE,
        "options": {},
    }
