"""Rooms call for heat, end to end: HA core + mocked MQTT (a Z2M OTR1) and a Hive valve
from "another integration" (registry entries and states, as in test_rooms_e2e.py).

The request is a 30 min boost, renewed while the room wants heat, and cancelled (back to
the schedule) once it's warm.
"""
import json
from datetime import datetime, timedelta
from unittest.mock import AsyncMock

import pytest
from homeassistant.helpers import device_registry as dr, entity_registry as er
from homeassistant.util import dt as dt_util
from pytest_homeassistant_custom_component.common import (
    MockConfigEntry,
    async_fire_mqtt_message,
    async_fire_time_changed,
)

TOPIC = "zigbee2mqtt/Receiver"
DAY = [{"time": "06:30", "setpoint": 20.0}, {"time": "09:00", "setpoint": 16.0},
       {"time": "17:00", "setpoint": 21.0}, {"time": "22:30", "setpoint": 1.0}]
WEEK = {d: DAY for d in ("monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday")}
SCHEDULE = {"system_mode": "heat", "temperature_setpoint_hold": False, "temperature_setpoint_hold_duration": 0,
            "occupied_heating_setpoint": 16, "local_temperature": 17, "running_state": "idle"}
BACK_TO_SCHEDULE = {"system_mode": "heat", "temperature_setpoint_hold": False}
VALVE = "climate.bedroom_valve"
SWITCH = "switch.receiver_rooms_call_for_heat"
OUTSIDE = "switch.receiver_rooms_can_heat_outside_the_schedule"


def boosting(temp=20, left=30, **extra):
    return {**SCHEDULE, "system_mode": "emergency_heating", "temperature_setpoint_hold": True,
            "temperature_setpoint_hold_duration": left, "occupied_heating_setpoint": temp, "running_state": "heat", **extra}


def boost(minutes, temp):
    return {"system_mode": "emergency_heating", "temperature_setpoint_hold_duration": minutes,
            "temperature_setpoint_hold": 1, "occupied_heating_setpoint": temp}


def sets(mqtt_mock):
    return [json.loads(c.args[1]) for c in mqtt_mock.async_publish.call_args_list if c.args[0] == f"{TOPIC}/set"]


async def report(hass, state):
    async_fire_mqtt_message(hass, TOPIC, json.dumps(state))
    await hass.async_block_till_done()


async def tick(hass, freezer, when):
    freezer.move_to(when)
    async_fire_time_changed(hass, when)
    await hass.async_block_till_done()


def valve(hass, current, target=20.0, action="idle"):
    hass.states.async_set(VALVE, "heat", {"friendly_name": "Bedroom valve", "current_temperature": current,
                                          "temperature": target, "hvac_action": action})


async def setup(hass, freezer, t0):
    await hass.config.async_set_time_zone("UTC")
    freezer.move_to(t0)
    entry = MockConfigEntry(domain="hive_local", title="Receiver", data={
        "transport": "z2m", "device": "Receiver", "base_topic": "zigbee2mqtt", "model": "slr1", "z2m_model": "OTR1"})
    entry.add_to_hass(hass)
    # A Hive valve from a stand-in for ZHA (not "zha": we'd wait for it to set up).
    zha = MockConfigEntry(domain="zigbee_a", title="ZHA")
    zha.add_to_hass(hass)
    device = dr.async_get(hass).async_get_or_create(
        config_entry_id=zha.entry_id, identifiers={("zigbee_a", "bedroom")}, manufacturer="Danfoss", model="TRV001")
    er.async_get(hass).async_get_or_create("climate", "zigbee_a", "bedroom-climate", device_id=device.id,
                                           suggested_object_id="bedroom_valve", config_entry=zha)
    valve(hass, 18.0)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    await hass.data["hive_local_rooms"].async_save_room({"name": "Bedroom", "valves": [VALVE]})
    data = entry.runtime_data
    data.preheat.schedule_seen("heat", WEEK)
    data.transport.async_read = AsyncMock(return_value=(WEEK, True))  # no waiting on a frozen clock
    await report(hass, SCHEDULE)
    return entry


@pytest.mark.freeze_time("2026-11-30 10:00:00")  # a Monday; before hass starts, so timers and tokens agree
async def test_rooms_call_for_heat(hass, mqtt_mock, freezer, hass_ws_client):
    t0 = datetime(2026, 11, 30, 10, 0, 0)
    entry = await setup(hass, freezer, t0)
    demand = entry.runtime_data.demand
    client = await hass_ws_client(hass)

    # Off by default: a cold room does nothing.
    assert hass.states.get(SWITCH).state == "off"
    assert hass.states.get(OUTSIDE).state == "off"
    await tick(hass, freezer, t0 + timedelta(minutes=1))
    assert sets(mqtt_mock) == []

    # On from the panel: the bedroom is 2° below its target, so the heating boosts to 20°
    # (above the schedule's 16°) for 30 min.
    await client.send_json({"id": 1, "type": "hive_local/demand", "entry_id": entry.entry_id, "enabled": True})
    msg = await client.receive_json()
    assert msg["success"], msg
    await hass.async_block_till_done()
    assert hass.states.get(SWITCH).state == "on"
    assert sets(mqtt_mock) == [boost(30, 20.0)]
    await report(hass, boosting())
    assert demand.is_active
    climate = hass.states.get("climate.receiver_heating")
    assert climate.attributes["room_demand"] == ["Bedroom"]
    assert climate.attributes["preset_mode"] == "boost"
    await client.send_json({"id": 2, "type": "hive_local/subscribe"})
    assert (await client.receive_json())["success"]
    info = (await client.receive_json())["event"]["status"][entry.entry_id]["heat"]["demand"]
    assert info["active"] is True and info["rooms"] == ["Bedroom"] and info["setpoint"] == 20.0
    await client.close()

    # Choosing Schedule while the rooms are heating does nothing (it's the schedule, topped up).
    mqtt_mock.async_publish.reset_mock()
    await entry.runtime_data.async_set_mode("heat", "schedule")
    assert sets(mqtt_mock) == []

    # Renewed once it's run down to under 20 min.
    await tick(hass, freezer, t0 + timedelta(minutes=10))
    await report(hass, boosting(left=20))
    await tick(hass, freezer, t0 + timedelta(minutes=11))
    assert sets(mqtt_mock) == []
    await report(hass, boosting(left=19))
    await tick(hass, freezer, t0 + timedelta(minutes=12))
    assert sets(mqtt_mock) == [boost(30, 20.0)]
    await report(hass, boosting())

    # Warm (within 0.2°): the boost is cancelled, back to the schedule.
    mqtt_mock.async_publish.reset_mock()
    valve(hass, 19.9)
    await tick(hass, freezer, t0 + timedelta(minutes=13))
    assert sets(mqtt_mock) == [BACK_TO_SCHEDULE]
    await report(hass, SCHEDULE)
    assert demand.run is None and hass.states.get("climate.receiver_heating").attributes["room_demand"] is None

    # Cold again 5 min later: the boiler stays off at least 10 min.
    valve(hass, 19.0)
    await tick(hass, freezer, t0 + timedelta(minutes=18))
    assert sets(mqtt_mock) == [BACK_TO_SCHEDULE]
    await tick(hass, freezer, t0 + timedelta(minutes=24))
    assert sets(mqtt_mock)[-1] == boost(30, 20.0)
    await report(hass, boosting())

    # Someone cancels it (after our 30 s settle): leave it until the room is warm.
    mqtt_mock.async_publish.reset_mock()
    await tick(hass, freezer, t0 + timedelta(minutes=26))
    await report(hass, SCHEDULE)
    assert demand.run is None and demand.suppressed
    await tick(hass, freezer, t0 + timedelta(minutes=40))
    assert sets(mqtt_mock) == []
    valve(hass, 20.0)
    await tick(hass, freezer, t0 + timedelta(minutes=41))
    assert not demand.suppressed

    # A valve heating calls for heat too, while the room's below its target.
    valve(hass, 19.9, action="heating")
    await tick(hass, freezer, t0 + timedelta(minutes=42))
    assert sets(mqtt_mock) == [boost(30, 20.0)]
    await report(hass, boosting())

    # The receiver already heating on its own: nothing to add. Mode changes are someone's
    # choice: Off stops it, and nothing starts while it's off.
    mqtt_mock.async_publish.reset_mock()
    await tick(hass, freezer, t0 + timedelta(minutes=44))
    await report(hass, {**SCHEDULE, "system_mode": "off", "temperature_setpoint_hold": 0})
    assert demand.run is None
    valve(hass, 17.0)
    await tick(hass, freezer, t0 + timedelta(minutes=60))
    assert sets(mqtt_mock) == []
    await report(hass, {**SCHEDULE, "running_state": "heat"})  # back on schedule, and it's heating
    await tick(hass, freezer, t0 + timedelta(minutes=61))
    assert sets(mqtt_mock) == []
    await report(hass, SCHEDULE)

    # A stale valve (nothing for over an hour) is ignored.
    await tick(hass, freezer, t0 + timedelta(minutes=125))
    assert sets(mqtt_mock) == []
    assert demand.as_dict()["reason"] == "no_rooms"

    assert await hass.config_entries.async_unload(entry.entry_id)
    await hass.async_block_till_done()


@pytest.mark.freeze_time("2026-11-30 22:00:00")
async def test_schedule_off_holiday_and_restart(hass, mqtt_mock, freezer):
    t0 = datetime(2026, 11, 30, 22, 0, 0)
    entry = await setup(hass, freezer, t0)
    demand = entry.runtime_data.demand
    await report(hass, {**SCHEDULE, "occupied_heating_setpoint": 21})
    await hass.services.async_call("switch", "turn_on", {"entity_id": SWITCH}, blocking=True)
    await hass.async_block_till_done()
    # The schedule turns off at 22:30, so the boost ends then (if HA stops, it ends on time).
    assert sets(mqtt_mock) == [boost(30, 23.0)]
    await report(hass, boosting(temp=23))

    # At 22:30 the schedule is off: the request ends, and nothing starts until it's allowed.
    mqtt_mock.async_publish.reset_mock()
    await tick(hass, freezer, t0 + timedelta(minutes=30))
    assert sets(mqtt_mock) == [BACK_TO_SCHEDULE]
    await report(hass, {**SCHEDULE, "occupied_heating_setpoint": 1})
    valve(hass, 17.0)
    await tick(hass, freezer, t0 + timedelta(minutes=45))
    assert sets(mqtt_mock) == [BACK_TO_SCHEDULE]
    assert demand.as_dict()["reason"] == "schedule_off"
    await hass.services.async_call("switch", "turn_on", {"entity_id": OUTSIDE}, blocking=True)
    await hass.async_block_till_done()
    assert sets(mqtt_mock)[-1] == boost(30, 20.0)
    await report(hass, boosting(temp=20))

    # A holiday wins: its boost replaces ours (no cancel), and the rooms stay out of it.
    mqtt_mock.async_publish.reset_mock()
    await tick(hass, freezer, t0 + timedelta(minutes=50))
    await entry.runtime_data.async_set_holiday(dt_util.utcnow() + timedelta(days=2))
    await hass.async_block_till_done()
    assert sets(mqtt_mock) == [boost(360, 12.0)]
    await report(hass, boosting(temp=12, left=360))
    assert demand.run is None
    assert entry.runtime_data.holiday.away["heat"].restore_mode == "schedule"
    await tick(hass, freezer, t0 + timedelta(minutes=70))
    assert sets(mqtt_mock) == [boost(360, 12.0)]
    assert demand.as_dict()["reason"] == "holiday"
    await entry.runtime_data.holiday.async_cancel()
    await hass.async_block_till_done()
    await report(hass, {**SCHEDULE, "occupied_heating_setpoint": 1})

    # Ten minutes on the rooms ask again; then HA restarts mid-way and picks it up.
    await tick(hass, freezer, t0 + timedelta(minutes=82))
    assert sets(mqtt_mock)[-1] == boost(30, 20.0)
    await report(hass, boosting(temp=20, left=30))
    await tick(hass, freezer, t0 + timedelta(minutes=82, seconds=5))  # flush the store
    assert await hass.config_entries.async_unload(entry.entry_id)
    await hass.async_block_till_done()
    freezer.move_to(t0 + timedelta(minutes=85))
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    demand = entry.runtime_data.demand
    assert demand.run is not None and demand.run.rooms == ("Bedroom",)
    assert demand.enabled and demand.outside_schedule  # the switches are restored
    valve(hass, 17.0)
    await report(hass, boosting(temp=20, left=27))
    assert demand.is_active
    assert hass.states.get("climate.receiver_heating").attributes["room_demand"] == ["Bedroom"]

    # The receiver ends our boost by itself after HA was away past the lease: picked up as lapsed, and asked again.
    mqtt_mock.async_publish.reset_mock()
    await tick(hass, freezer, t0 + timedelta(minutes=113))
    await report(hass, {**SCHEDULE, "occupied_heating_setpoint": 1})
    assert demand.run is None and not demand.suppressed
    await tick(hass, freezer, t0 + timedelta(minutes=124))
    assert sets(mqtt_mock)[-1] == boost(30, 20.0)

    assert await hass.config_entries.async_unload(entry.entry_id)
    await hass.async_block_till_done()


@pytest.mark.freeze_time("2026-11-30 15:30:00")
async def test_preheat_wins(hass, mqtt_mock, freezer):
    from custom_components.hive_local.heating.preheat import Rate

    t0 = datetime(2026, 11, 30, 15, 30, 0)
    entry = await setup(hass, freezer, t0)
    data = entry.runtime_data
    await hass.services.async_call("switch", "turn_on", {"entity_id": SWITCH}, blocking=True)
    await hass.async_block_till_done()
    assert sets(mqtt_mock) == [boost(30, 20.0)]
    await report(hass, boosting())

    # Pre-heat for 17:00 (21°) starts over the rooms' boost; the rooms step aside without cancelling it.
    mqtt_mock.async_publish.reset_mock()
    data.preheat.rate = Rate(2.0, 3)
    await hass.services.async_call("switch", "turn_on", {"entity_id": "switch.receiver_pre_heat"}, blocking=True)
    await hass.async_block_till_done()
    assert sets(mqtt_mock) == [boost(90, 21.0)]
    assert data.demand.run is None
    await report(hass, boosting(temp=21, left=90))
    assert data.preheat.is_active and not data.demand.is_active
    await tick(hass, freezer, t0 + timedelta(minutes=5))
    assert sets(mqtt_mock) == [boost(90, 21.0)]
    assert data.demand.as_dict()["reason"] == "preheat"
    attributes = hass.states.get("climate.receiver_heating").attributes
    assert attributes["preheat"] is True and attributes["room_demand"] is None

    assert await hass.config_entries.async_unload(entry.entry_id)
    await hass.async_block_till_done()


@pytest.mark.freeze_time("2026-11-30 10:00:00")
async def test_turning_the_valve_down_ends_the_request(hass, mqtt_mock, freezer):
    """A valve turned down keeps saying "heating" while it closes; that mustn't keep the boiler on."""
    t0 = datetime(2026, 11, 30, 10, 0, 0)
    entry = await setup(hass, freezer, t0)
    demand = entry.runtime_data.demand
    valve(hass, 18.0, action="heating")
    await hass.services.async_call("switch", "turn_on", {"entity_id": SWITCH}, blocking=True)
    await hass.async_block_till_done()
    assert sets(mqtt_mock) == [boost(30, 20.0)]
    await report(hass, boosting())
    assert demand.is_active

    # Turned down below the room's temperature, still reporting heating: cancelled once the
    # minimum on time has run.
    mqtt_mock.async_publish.reset_mock()
    valve(hass, 18.0, target=16.0, action="heating")
    await tick(hass, freezer, t0 + timedelta(minutes=5))
    assert sets(mqtt_mock) == []  # still inside the 10 min minimum on
    await tick(hass, freezer, t0 + timedelta(minutes=10, seconds=30))
    assert sets(mqtt_mock) == [BACK_TO_SCHEDULE]
    await report(hass, SCHEDULE)
    assert demand.run is None


@pytest.mark.freeze_time("2026-11-30 10:00:00")
async def test_a_quiet_room_sensor_still_counts(hass, mqtt_mock, freezer):
    """A room sensor that hasn't reported for over an hour (steady room, battery sensor) is
    still the room's temperature, as on its card: the valve's own lower reading mustn't keep
    or start the boiler in a room that's warm."""
    t0 = datetime(2026, 11, 30, 10, 0, 0)
    entry = await setup(hass, freezer, t0)
    demand = entry.runtime_data.demand
    sensor = "sensor.bedroom_temperature"
    hass.states.async_set(sensor, "19.0", {"device_class": "temperature", "unit_of_measurement": "°C"})
    rooms = hass.data["hive_local_rooms"]
    room = rooms.rooms[0]
    await rooms.async_save_room({"name": "Bedroom", "valves": [VALVE], "sensor": sensor}, room["id"])
    valve(hass, 19.5, action="heating")
    await hass.services.async_call("switch", "turn_on", {"entity_id": SWITCH}, blocking=True)
    await hass.async_block_till_done()
    assert sets(mqtt_mock) == [boost(30, 20.0)]
    await report(hass, boosting())

    # The room reaches 20.2 and the sensor goes quiet; the valve still reads 19.5 and says heating.
    mqtt_mock.async_publish.reset_mock()
    hass.states.async_set(sensor, "20.2", {"device_class": "temperature", "unit_of_measurement": "°C"})
    for minute in (5, 11):
        valve(hass, 19.5, action="heating")
        await tick(hass, freezer, t0 + timedelta(minutes=minute))
    assert sets(mqtt_mock) == [BACK_TO_SCHEDULE]
    await report(hass, SCHEDULE)
    assert demand.run is None

    # Over an hour later, nothing new from the sensor: still warm, so nothing starts.
    for minute in (40, 70, 95):
        valve(hass, 19.5, action="heating")
        await tick(hass, freezer, t0 + timedelta(minutes=minute))
    assert sets(mqtt_mock) == [BACK_TO_SCHEDULE]
    assert demand.run is None
    assert demand.as_dict()["reason"] == "warm"

    # Gone unavailable: the valve's reading is used instead.
    hass.states.async_set(sensor, "unavailable")
    valve(hass, 19.0, action="heating")
    await tick(hass, freezer, t0 + timedelta(minutes=100))
    assert sets(mqtt_mock)[-1] == boost(30, 20.0)

    assert await hass.config_entries.async_unload(entry.entry_id)
    await hass.async_block_till_done()


@pytest.mark.freeze_time("2026-11-30 10:00:00")
async def test_turning_the_heating_down_ends_the_request(hass, mqtt_mock, freezer, hass_ws_client):
    """The heating's target turned (panel − / +, or the climate entity) while the rooms are
    calling for heat: our boost is cancelled and the schedule overridden, not re-boosted at
    the new temperature for the rest of the lease, and the rooms wait until they're warm."""
    t0 = datetime(2026, 11, 30, 10, 0, 0)
    entry = await setup(hass, freezer, t0)
    demand = entry.runtime_data.demand
    await hass.services.async_call("switch", "turn_on", {"entity_id": SWITCH}, blocking=True)
    await hass.async_block_till_done()
    assert sets(mqtt_mock) == [boost(30, 20.0)]
    await report(hass, boosting())
    assert demand.is_active

    # From the panel.
    mqtt_mock.async_publish.reset_mock()
    await tick(hass, freezer, t0 + timedelta(minutes=2))
    client = await hass_ws_client(hass)
    await client.send_json({"id": 1, "type": "hive_local/target", "entry_id": entry.entry_id,
                            "channel": "heat", "temperature": 15})
    assert (await client.receive_json())["success"]
    await hass.async_block_till_done()
    assert sets(mqtt_mock) == [BACK_TO_SCHEDULE, {"occupied_heating_setpoint": 15}]
    assert demand.run is None and demand.suppressed
    await report(hass, {**SCHEDULE, "occupied_heating_setpoint": 15})
    await tick(hass, freezer, t0 + timedelta(minutes=20))
    assert len(sets(mqtt_mock)) == 2  # the room's still cold, but it was turned down
    await client.close()

    # Warm, then cold again: it calls again; this time turned from the climate entity.
    valve(hass, 20.0)
    await tick(hass, freezer, t0 + timedelta(minutes=21))
    assert not demand.suppressed
    valve(hass, 18.0)
    await tick(hass, freezer, t0 + timedelta(minutes=32))
    assert sets(mqtt_mock)[-1] == boost(30, 20.0)
    await report(hass, boosting())
    mqtt_mock.async_publish.reset_mock()
    await tick(hass, freezer, t0 + timedelta(minutes=33))
    await hass.services.async_call("climate", "set_temperature",
                                   {"entity_id": "climate.receiver_heating", "temperature": 15}, blocking=True)
    await hass.async_block_till_done()
    assert sets(mqtt_mock) == [BACK_TO_SCHEDULE, {"occupied_heating_setpoint": 15}]
    assert demand.run is None and demand.suppressed


@pytest.mark.freeze_time("2026-11-30 10:00:00")
async def test_turning_a_room_down_is_acted_on_at_once(hass, mqtt_mock, freezer):
    """A room turned down from the panel lets the boiler go straight away (once the minimum
    on time has run), not at the next minute's check."""
    t0 = datetime(2026, 11, 30, 10, 0, 0)
    entry = await setup(hass, freezer, t0)
    demand = entry.runtime_data.demand
    rooms = hass.data["hive_local_rooms"]
    room_id = rooms.rooms[0]["id"]

    async def set_temperature(call):
        valve(hass, 18.0, target=call.data["temperature"])

    hass.services.async_register("climate", "set_temperature", set_temperature)
    await hass.services.async_call("switch", "turn_on", {"entity_id": SWITCH}, blocking=True)
    await hass.async_block_till_done()
    await report(hass, boosting())
    assert demand.is_active

    mqtt_mock.async_publish.reset_mock()
    await tick(hass, freezer, t0 + timedelta(minutes=10, seconds=5))  # just after a check
    await rooms.async_set_target(room_id, 16.0)
    await hass.async_block_till_done()
    assert sets(mqtt_mock) == [BACK_TO_SCHEDULE]
    assert demand.run is None and not demand.suppressed


@pytest.mark.freeze_time("2026-11-30 10:00:00")
@pytest.mark.parametrize("down_after", [2, 12])
async def test_dial_up_then_app_down(hass, mqtt_mock, freezer, down_after):
    t0 = datetime(2026, 11, 30, 10, 0, 0)
    entry = await setup(hass, freezer, t0)
    demand = entry.runtime_data.demand
    rooms = hass.data["hive_local_rooms"]
    room_id = rooms.rooms[0]["id"]

    async def set_temperature(call):
        valve(hass, 19.0, target=call.data["temperature"], action="heating")

    hass.services.async_register("climate", "set_temperature", set_temperature)
    valve(hass, 19.0, target=19.0)
    await hass.services.async_call("switch", "turn_on", {"entity_id": SWITCH}, blocking=True)
    await hass.async_block_till_done()
    assert sets(mqtt_mock) == []

    valve(hass, 19.0, target=22.0, action="heating")  # the dial
    await tick(hass, freezer, t0 + timedelta(minutes=1))
    assert sets(mqtt_mock) == [boost(30, 22.0)]
    await report(hass, boosting(22))
    assert demand.is_active

    mqtt_mock.async_publish.reset_mock()
    await tick(hass, freezer, t0 + timedelta(minutes=1 + down_after, seconds=5))
    await rooms.async_set_target(room_id, 18.0)  # the app
    await hass.async_block_till_done()
    if down_after < 10:
        assert sets(mqtt_mock) == []  # the minimum on time
        await tick(hass, freezer, t0 + timedelta(minutes=11, seconds=5))
    assert sets(mqtt_mock) == [BACK_TO_SCHEDULE]
    assert demand.run is None


MANUAL = {**SCHEDULE, "temperature_setpoint_hold": True, "occupied_heating_setpoint": 20, "local_temperature": 20.6}
BACK_TO_MANUAL = {"system_mode": "heat", "temperature_setpoint_hold": 1, "occupied_heating_setpoint": 20}
FROM_MANUAL = "switch.receiver_rooms_can_heat_when_on_manual"


@pytest.mark.freeze_time("2026-11-30 23:00:00")  # the schedule has the heating off from 22:30
async def test_rooms_can_heat_when_on_manual(hass, mqtt_mock, freezer, hass_ws_client):
    t0 = datetime(2026, 11, 30, 23, 0, 0)
    entry = await setup(hass, freezer, t0)
    demand = entry.runtime_data.demand
    client = await hass_ws_client(hass)
    await client.send_json({"id": 1, "type": "hive_local/demand", "entry_id": entry.entry_id, "enabled": True})
    assert (await client.receive_json())["success"]
    # On Manual at 20°, its own thermostat satisfied, while the bedroom wants 21°.
    valve(hass, 18.0, target=21.0)
    await report(hass, MANUAL)

    # Off by default: Manual is left alone, as before.
    assert hass.states.get(FROM_MANUAL).state == "off"
    await tick(hass, freezer, t0 + timedelta(minutes=1))
    assert sets(mqtt_mock) == []
    assert demand.as_dict()["reason"] == "mode"

    # On: a 30 min boost (the schedule's off period doesn't count on Manual), above the
    # Manual setpoint and the receiver's reading.
    await client.send_json({"id": 2, "type": "hive_local/demand", "entry_id": entry.entry_id, "from_manual": True})
    msg = await client.receive_json()
    assert msg["success"], msg
    await hass.async_block_till_done()
    assert hass.states.get(FROM_MANUAL).state == "on"
    assert msg["result"]["from_manual"] is True
    assert sets(mqtt_mock) == [boost(30, 22.0)]
    await report(hass, boosting(22))
    assert demand.is_active and demand.as_dict()["on_manual"] is True
    assert demand.as_dict()["manual_setpoint"] == 20  # what the panel shows and adjusts
    assert not demand.owns_boost()  # pre-heat (a schedule thing) may not take it over
    climate = hass.states.get("climate.receiver_heating")
    assert climate.state == "heat" and climate.attributes["temperature"] == 20  # still Manual underneath
    # Choosing Manual again (it's shown selected) keeps it as it is, not a hold at the boost's 22°.
    mqtt_mock.async_publish.reset_mock()
    await entry.runtime_data.async_set_mode("heat", "manual")
    assert sets(mqtt_mock) == []

    # Warm: back to Manual at its own setpoint.
    mqtt_mock.async_publish.reset_mock()
    valve(hass, 20.9, target=21.0)
    await tick(hass, freezer, t0 + timedelta(minutes=12))
    assert sets(mqtt_mock) == [BACK_TO_MANUAL]
    await report(hass, MANUAL)
    assert demand.run is None

    # Cold again later: choosing Schedule while it runs from Manual does go to the schedule.
    valve(hass, 18.0, target=21.0)
    await tick(hass, freezer, t0 + timedelta(minutes=25))
    assert sets(mqtt_mock)[-1] == boost(30, 22.0)
    await report(hass, boosting(22))
    mqtt_mock.async_publish.reset_mock()
    await tick(hass, freezer, t0 + timedelta(minutes=26))
    await entry.runtime_data.async_set_mode("heat", "schedule")
    assert sets(mqtt_mock) == [BACK_TO_SCHEDULE]
    await report(hass, {**SCHEDULE, "occupied_heating_setpoint": 1})
    assert demand.run is None and not demand.suppressed  # handed over, not "someone stopped it"

    # Turning the switch off mid-way ends it, back to Manual.
    await report(hass, MANUAL)
    valve(hass, 18.0, target=21.0)
    await tick(hass, freezer, t0 + timedelta(minutes=40))
    assert sets(mqtt_mock)[-1] == boost(30, 22.0)
    await report(hass, boosting(22))
    mqtt_mock.async_publish.reset_mock()
    await tick(hass, freezer, t0 + timedelta(minutes=41))
    await hass.services.async_call("switch", "turn_off", {"entity_id": FROM_MANUAL}, blocking=True)
    await hass.async_block_till_done()
    assert sets(mqtt_mock) == [BACK_TO_MANUAL]
    await report(hass, MANUAL)
    assert demand.run is None

    # Turned off before the receiver has even reported the boost: let go, not renewed (the
    # boost ends by itself within 30 min).
    await hass.services.async_call("switch", "turn_on", {"entity_id": FROM_MANUAL}, blocking=True)
    await tick(hass, freezer, t0 + timedelta(minutes=52))
    assert sets(mqtt_mock)[-1] == boost(30, 22.0)
    mqtt_mock.async_publish.reset_mock()
    await hass.services.async_call("switch", "turn_off", {"entity_id": FROM_MANUAL}, blocking=True)
    await hass.async_block_till_done()
    assert demand.run is None
    await report(hass, boosting(22))
    await tick(hass, freezer, t0 + timedelta(minutes=65))
    assert sets(mqtt_mock) == []
    await report(hass, MANUAL)

    # Off never calls for heat.
    await hass.services.async_call("switch", "turn_on", {"entity_id": FROM_MANUAL}, blocking=True)
    await report(hass, {**SCHEDULE, "system_mode": "off", "temperature_setpoint_hold": 0})
    mqtt_mock.async_publish.reset_mock()
    await tick(hass, freezer, t0 + timedelta(minutes=80))
    assert sets(mqtt_mock) == []

    await client.close()
    assert await hass.config_entries.async_unload(entry.entry_id)
    await hass.async_block_till_done()


WHILE_AWAY = "switch.receiver_rooms_can_heat_while_away"


async def away_and_cold(hass, mqtt_mock, freezer, t0, hass_ws_client=None):
    """Away with the bedroom held at frost protection (12°) but down at 10°, and the rooms allowed
    to heat: their boost is running on top of the holiday's from t0 + 1 min."""
    entry = await setup(hass, freezer, t0)

    async def set_temperature(call):
        valve(hass, 15.0, target=call.data["temperature"])

    hass.services.async_register("climate", "set_temperature", set_temperature)
    assert hass.states.get(WHILE_AWAY).state == "off"
    if hass_ws_client:
        client = await hass_ws_client(hass)
        await client.send_json({"id": 1, "type": "hive_local/demand", "entry_id": entry.entry_id, "while_away": True})
        msg = await client.receive_json()
        assert msg["success"] and msg["result"]["while_away"] is True
        await client.close()
    else:
        await hass.services.async_call("switch", "turn_on", {"entity_id": WHILE_AWAY}, blocking=True)
    await entry.runtime_data.async_set_holiday(None)
    await hass.async_block_till_done()
    await report(hass, boosting(temp=12, left=360, running_state="idle"))
    await hass.services.async_call("switch", "turn_on", {"entity_id": SWITCH}, blocking=True)
    assert hass.states.get(VALVE).attributes["temperature"] == 12.0
    await tick(hass, freezer, t0 + timedelta(minutes=1))
    assert sets(mqtt_mock) == [boost(360, 12.0)]  # above frost protection: nothing to do
    mqtt_mock.async_publish.reset_mock()
    valve(hass, 10.0, target=12.0)
    await tick(hass, freezer, t0 + timedelta(minutes=2))
    # Above the holiday's 12° and the receiver's own 17°, so it fires.
    assert sets(mqtt_mock) == [boost(30, 18.0)]
    await report(hass, boosting(temp=18))
    assert entry.runtime_data.demand.on_holiday
    mqtt_mock.async_publish.reset_mock()
    return entry


@pytest.mark.freeze_time("2026-11-30 23:00:00")  # the schedule has the heating off: that doesn't count while away
async def test_rooms_can_heat_while_away(hass, mqtt_mock, freezer, hass_ws_client):
    t0 = datetime(2026, 11, 30, 23, 0, 0)
    entry = await away_and_cold(hass, mqtt_mock, freezer, t0, hass_ws_client)
    data = entry.runtime_data
    demand, holiday = data.demand, data.holiday

    # Still Away, at the holiday's temperature.
    climate = hass.states.get("climate.receiver_heating")
    assert climate.attributes["preset_mode"] == "away" and climate.attributes["temperature"] == 12.0
    assert climate.attributes["room_demand"] == ["Bedroom"]
    assert holiday.as_dict("heat")["holding"] is True and not demand.on_manual

    # The holiday leaves it alone, and it's renewed as usual.
    await tick(hass, freezer, t0 + timedelta(minutes=12))
    assert sets(mqtt_mock) == []
    await report(hass, boosting(temp=18, left=19))
    await tick(hass, freezer, t0 + timedelta(minutes=13))
    assert sets(mqtt_mock) == [boost(30, 18.0)]
    await report(hass, boosting(temp=18))

    # Warm enough: straight back to the holiday's boost, not the schedule.
    mqtt_mock.async_publish.reset_mock()
    valve(hass, 11.9, target=12.0)
    await tick(hass, freezer, t0 + timedelta(minutes=14))
    assert sets(mqtt_mock) == [boost(360, 12.0)]
    await report(hass, boosting(temp=12, left=360, running_state="idle"))
    assert demand.run is None and "heat" in holiday.away

    # Someone stopping it: the holiday comes back and the rooms wait until they're warm.
    valve(hass, 10.0, target=12.0)
    await tick(hass, freezer, t0 + timedelta(minutes=25))
    await report(hass, boosting(temp=18))
    mqtt_mock.async_publish.reset_mock()
    await tick(hass, freezer, t0 + timedelta(minutes=27))
    await data.async_cancel_boost("heat")
    await report(hass, SCHEDULE)
    assert sets(mqtt_mock) == [BACK_TO_SCHEDULE, boost(360, 12.0)]
    await report(hass, boosting(temp=12, left=360, running_state="idle"))
    assert demand.suppressed and "heat" in holiday.away
    await tick(hass, freezer, t0 + timedelta(minutes=45))
    assert len(sets(mqtt_mock)) == 2
    valve(hass, 12.0, target=12.0)
    await tick(hass, freezer, t0 + timedelta(minutes=46))
    assert not demand.suppressed

    # Not allowed any more, mid-way: back to the holiday.
    valve(hass, 10.0, target=12.0)
    await tick(hass, freezer, t0 + timedelta(minutes=47))
    await report(hass, boosting(temp=18))
    mqtt_mock.async_publish.reset_mock()
    await hass.services.async_call("switch", "turn_off", {"entity_id": WHILE_AWAY}, blocking=True)
    assert sets(mqtt_mock) == [boost(360, 12.0)]
    await report(hass, boosting(temp=12, left=360, running_state="idle"))
    await tick(hass, freezer, t0 + timedelta(minutes=70))
    assert sets(mqtt_mock) == [boost(360, 12.0)]
    assert demand.as_dict()["reason"] == "holiday"

    assert await hass.config_entries.async_unload(entry.entry_id)
    await hass.async_block_till_done()


@pytest.mark.freeze_time("2026-11-30 10:00:00")
@pytest.mark.parametrize("how", ["cancel", "schedule", "manual", "target"])
async def test_ending_the_holiday_while_rooms_heat(hass, mqtt_mock, freezer, how):
    t0 = datetime(2026, 11, 30, 10, 0, 0)
    entry = await away_and_cold(hass, mqtt_mock, freezer, t0)
    data = entry.runtime_data
    await tick(hass, freezer, t0 + timedelta(minutes=4))  # past the settle window
    if how == "target":
        # The dial changes the holiday's temperature, as without the rooms.
        await data.async_set_target("heat", 15.0)
        assert sets(mqtt_mock) == [boost(360, 15.0)]
        await report(hass, boosting(temp=15, left=360))
        assert data.holiday.is_holding("heat")
    else:
        if how == "cancel":
            await data.holiday.async_cancel()
        else:
            await data.async_set_mode("heat", how)
        sent = {**BACK_TO_MANUAL, "occupied_heating_setpoint": 12.0} if how == "manual" else BACK_TO_SCHEDULE
        assert sets(mqtt_mock) == [sent]
        await report(hass, {**SCHEDULE, **sent})
        await tick(hass, freezer, t0 + timedelta(minutes=5))
        assert sets(mqtt_mock) == [sent]  # nothing puts the holiday back
        assert "heat" not in data.holiday.away
    assert data.demand.run is None and not data.demand.suppressed

    assert await hass.config_entries.async_unload(entry.entry_id)
    await hass.async_block_till_done()


@pytest.mark.freeze_time("2026-11-30 10:00:00")
async def test_holiday_survives_home_assistant_down_while_rooms_heat(hass, mqtt_mock, freezer):
    t0 = datetime(2026, 11, 30, 10, 0, 0)
    entry = await away_and_cold(hass, mqtt_mock, freezer, t0)
    await tick(hass, freezer, t0 + timedelta(minutes=2, seconds=5))  # flush the stores
    assert await hass.config_entries.async_unload(entry.entry_id)
    await hass.async_block_till_done()

    # Down past the end of the rooms' 30 min: the receiver went back to its schedule by itself.
    # That's a lapse, not someone ending the holiday.
    freezer.move_to(t0 + timedelta(minutes=60))
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    valve(hass, 12.0, target=12.0)
    await report(hass, SCHEDULE)
    await tick(hass, freezer, t0 + timedelta(minutes=61))
    assert sets(mqtt_mock)[-1] == boost(360, 12.0)
    assert "heat" in entry.runtime_data.holiday.away
    assert entry.runtime_data.demand.run is None and not entry.runtime_data.demand.suppressed

    assert await hass.config_entries.async_unload(entry.entry_id)
    await hass.async_block_till_done()


@pytest.mark.freeze_time("2026-11-30 10:00:00")
async def test_rooms_heat_never_outlasts_the_holiday(hass, mqtt_mock, freezer):
    t0 = datetime(2026, 11, 30, 10, 0, 0)
    entry = await away_and_cold(hass, mqtt_mock, freezer, t0)
    await entry.runtime_data.async_set_holiday(dt_util.utcnow() + timedelta(minutes=30))
    await report(hass, boosting(temp=12, left=30, running_state="idle"))
    valve(hass, 10.0, target=12.0)
    mqtt_mock.async_publish.reset_mock()
    await tick(hass, freezer, t0 + timedelta(minutes=3))  # let go of the old request
    await report(hass, boosting(temp=12, left=19, running_state="idle"))
    await tick(hass, freezer, t0 + timedelta(minutes=14))
    assert sets(mqtt_mock) == [boost(18, 18.0)]
    assert await hass.config_entries.async_unload(entry.entry_id)
    await hass.async_block_till_done()
