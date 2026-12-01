"""Rooms' valve schedules, kept by Home Assistant (house-wide).

A Hive valve's schedule can't be changed on the valve, so the copy kept here, in
`.storage/hive_local.room_schedule`, is the room's schedule: the panel shows it at once,
saving changes it and writes the changed days to the room's valves (valve_schedule.py),
and a valve that missed a write, or joined the room later, keeps those days pending
(room_schedule.py) and is tried again every RETRY until they get through.

The first time a room's schedule is opened there's nothing kept yet, so it's read from the
valves and that becomes the room's schedule. "Check the valves" reads them again later and
marks any day a valve holds differently as pending, so it's written again.
"""

from __future__ import annotations

import asyncio
import logging
from collections.abc import Callable
from datetime import datetime, timedelta
from typing import TYPE_CHECKING, Any

from homeassistant.const import EVENT_HOMEASSISTANT_STOP, STATE_UNAVAILABLE
from homeassistant.core import Event, HomeAssistant, callback
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers.dispatcher import async_dispatcher_connect
from homeassistant.helpers.event import async_track_time_interval
from homeassistant.helpers.storage import Store

from . import room_schedule as rs
from . import valve_schedule
from .const import DOMAIN
from .room_manager import ROOM_SCHEDULE, SIGNAL_ROOMS

if TYPE_CHECKING:
    from .room_manager import RoomManager

_LOGGER = logging.getLogger(__name__)

DATA_ROOM_SCHEDULES = f"{DOMAIN}_room_schedules"
STORE_VERSION = 1
# How often a valve that missed a write is tried again.
RETRY = timedelta(minutes=10)


class RoomSchedules:
    def __init__(self, hass: HomeAssistant, rooms: RoomManager) -> None:
        self.hass = hass
        self.rooms = rooms
        # room_id → {"schedule": {day: [...]}, "pending": {valve: [days]}, "valves": [the room's valves then],
        #            "held": {valve: {day: [...]}} (what a valve was last read holding, where it differs)}
        self.data: dict[str, dict[str, Any]] = {}
        self._store: Store[dict[str, Any]] = Store(hass, STORE_VERSION, f"{DOMAIN}.room_schedule")
        self._locks: dict[str, asyncio.Lock] = {}
        self._unsubs: list[Callable[[], None]] = []
        self._syncing = False

    async def async_load(self) -> None:
        data = await self._store.async_load() or {}
        for room_id, raw in (data.get("rooms") or {}).items():
            if isinstance(raw, dict):
                self.data[room_id] = {
                    "schedule": raw.get("schedule") or {},
                    "pending": raw.get("pending") or {},
                    "held": raw.get("held") or {},
                    "valves": raw.get("valves") or [],
                }

    @callback
    def start(self) -> None:
        self._unsubs.append(async_track_time_interval(self.hass, self._tick, RETRY))
        self._unsubs.append(async_dispatcher_connect(self.hass, SIGNAL_ROOMS, self._rooms_changed))
        # House-wide, so nothing unloads it: stop when HA stops.
        self.hass.bus.async_listen_once(EVENT_HOMEASSISTANT_STOP, self.stop)
        # Rooms may have changed while this wasn't running (or since the last version).
        self._rooms_changed()

    @callback
    def stop(self, _event: Event | None = None) -> None:
        while self._unsubs:
            self._unsubs.pop()()

    def _lock(self, room_id: str) -> asyncio.Lock:
        return self._locks.setdefault(room_id, asyncio.Lock())

    def _record(self, room_id: str) -> dict[str, Any]:
        return self.data.setdefault(room_id, {"schedule": {}, "pending": {}, "valves": [], "held": {}})

    @callback
    def _async_schedule_save(self) -> None:
        self._store.async_delay_save(lambda: {"rooms": self.data}, 1)

    async def _async_save(self) -> None:
        await self._store.async_save({"rooms": self.data})

    # -- what the rest asks ---------------------------------------------------------

    def stored(self, room_id: str) -> rs.Schedule:
        return (self.data.get(room_id) or {}).get("schedule") or {}

    def pending(self, room_id: str) -> rs.Pending:
        rec = self.data.get(room_id)
        if rec is None:
            return {}
        return rs.pending_for(rec["pending"], self.rooms._room(room_id)["valves"])  # noqa: SLF001

    def held(self, room_id: str) -> rs.Held:
        rec = self.data.get(room_id)
        if rec is None:
            return {}
        return rs.held_for(rec.get("held") or {}, self.rooms._room(room_id)["valves"])  # noqa: SLF001

    def diagnostics(self) -> dict[str, Any]:
        return {"rooms": self.data}

    def _valve_info(self, room_id: str, entity_id: str) -> dict[str, Any]:
        state = self.hass.states.get(entity_id)
        return {
            "entity_id": entity_id,
            "name": state.name if state else entity_id,
            "pending": self.pending(room_id).get(entity_id, []),
            "held": self.held(room_id).get(entity_id, {}),
        }

    # -- the panel ------------------------------------------------------------------

    async def async_get(self, room_id: str, *, refresh: bool = False) -> dict[str, Any]:
        """The room's schedule: the kept one at once, or (the first time, or `refresh`) read
        from the valves."""
        room = self.rooms._room(room_id)  # noqa: SLF001
        stored = self.stored(room_id)
        if stored and not refresh:
            return {
                "schedule": stored,
                "complete": len(stored) == len(rs.DAYS),
                "differs": [],
                "valves": [self._valve_info(room_id, v) for v in room["valves"]],
                "limits": valve_schedule.limits(self.rooms, room_id),
                "stored": True,
            }
        async with self._lock(room_id):
            read = await valve_schedule.async_read_room(self.hass, self.rooms, room_id)
            rec = self._record(room_id)
            reads = {v["entity_id"]: v.pop("schedule", None) or {} for v in read["valves"]}
            if not rec["schedule"]:
                # Nothing kept yet: what the valves hold becomes the room's schedule. A valve
                # that disagrees isn't written until you save that day; its days are shown.
                rec["schedule"] = read["schedule"]
                rec["valves"] = list(room["valves"])
                for entity_id, schedule in reads.items():
                    rec["held"] = rs.held_from_read(rec.get("held") or {}, entity_id, rec["schedule"], schedule)
            else:
                # Checking the valves: a day a valve holds differently is written to it again.
                for entity_id, schedule in reads.items():
                    if days := rs.mismatched(rec["schedule"], schedule):
                        rec["pending"] = rs.add_pending(rec["pending"], [entity_id], days)
                    rec["held"] = rs.held_from_read(rec.get("held") or {}, entity_id, rec["schedule"], schedule)
                read["differs"] = [
                    d for d in rs.DAYS if any(d in rs.mismatched(rec["schedule"], s) for s in reads.values())
                ]
                read["schedule"] = rec["schedule"]
                read["complete"] = len(rec["schedule"]) == len(rs.DAYS)
            if rec["schedule"]:
                await self._async_save()
            else:
                # Nothing read and nothing kept: don't keep an empty room around.
                self.data.pop(room_id, None)
        pending, held = self.pending(room_id), self.held(room_id)
        for valve in read["valves"]:
            valve["pending"] = pending.get(valve["entity_id"], [])
            valve["held"] = held.get(valve["entity_id"], {})
        if refresh and pending:
            self._sync_soon()
        return read | {"stored": bool(self.stored(room_id))}

    async def async_set(self, room_id: str, changed: rs.Schedule) -> dict[str, Any]:
        """Keep the changed days and write them (and anything still pending) to every valve.
        A valve that doesn't take them is tried again later."""
        room = self.rooms._room(room_id)  # noqa: SLF001
        clean = valve_schedule.clean_schedule(changed)
        async with self._lock(room_id):
            rec = self._record(room_id)
            rec["schedule"] = rs.merge(rec["schedule"], clean)
            rec["pending"] = rs.add_pending(rec["pending"], room["valves"], clean)
            rec["valves"] = list(room["valves"])
            # Kept before writing: the valves can take minutes, and HA could stop meanwhile.
            await self._async_save()
            valves = await self._async_write_pending(room_id, room["valves"])
            await self._async_save()
        failed = [v["entity_id"] for v in valves if v["error"]]
        # Valves that didn't take it are tried again every RETRY.
        pending, held = self.pending(room_id), self.held(room_id)
        return {
            "schedule": clean,
            "commands": sum(v["commands"] for v in valves),
            "valves": [
                v | {"pending": pending.get(v["entity_id"], []), "held": held.get(v["entity_id"], {})} for v in valves
            ],
            "failed": failed,
        }

    # -- writing ----------------------------------------------------------------------

    async def _async_write_pending(self, room_id: str, valves: list[str]) -> list[dict[str, Any]]:
        """Write each valve its pending days, at once. Called with the room's lock held."""
        rec = self._record(room_id)
        todo = {
            v: {d: rec["schedule"][d] for d in rec["pending"].get(v, []) if d in rec["schedule"]}
            for v in valves
        }
        todo = {v: days for v, days in todo.items() if days}
        results = await asyncio.gather(
            *(valve_schedule.async_write_valve(self.hass, v, days) for v, days in todo.items())
        )
        for result, (entity_id, days) in zip(results, todo.items(), strict=True):
            if result["error"]:
                _LOGGER.debug("%s: schedule not written (%s); trying again later", entity_id, result["error"])
                continue
            rec["pending"] = rs.clear_pending(rec["pending"], entity_id, days)
            rec["held"] = rs.clear_held(rec.get("held") or {}, entity_id, days)
        return list(results)

    @callback
    def _sync_soon(self) -> None:
        self.hass.async_create_background_task(self.async_sync(), f"{DOMAIN} room schedules")

    async def _tick(self, _now: datetime) -> None:
        await self.async_sync()

    async def async_sync(self) -> None:
        """Write pending days to every valve that's around. One run at a time."""
        if self._syncing:
            return
        self._syncing = True
        try:
            for room in list(self.rooms.rooms):
                room_id = room["id"]
                pending = self.pending(room_id)
                ready = [
                    v for v in pending
                    if (state := self.hass.states.get(v)) is not None and state.state != STATE_UNAVAILABLE
                ]
                if not ready:
                    continue
                async with self._lock(room_id):
                    results = await self._async_write_pending(room_id, ready)
                    await self._async_save()
                written = [r["entity_id"] for r in results if not r["error"]]
                if written:
                    _LOGGER.info("%s: wrote the schedule to %s", room.get("name"), ", ".join(written))
                if written and room.get("mode") == ROOM_SCHEDULE:
                    # A valve that joined the room (or was asleep) follows the schedule too.
                    for entity_id in written:
                        try:
                            link = await valve_schedule.async_link(self.hass, entity_id)
                            await link.async_set_schedule_mode(True)
                        except HomeAssistantError as err:
                            _LOGGER.debug("Schedule mode on %s: %s", entity_id, err)
        finally:
            self._syncing = False

    # -- the rooms changed --------------------------------------------------------------

    @callback
    def _rooms_changed(self, *_args: Any) -> None:
        rooms = {room["id"]: room for room in self.rooms.rooms}
        changed = False
        for room_id in list(self.data):
            room = rooms.get(room_id)
            if room is None:
                # Deleted.
                del self.data[room_id]
                changed = True
                continue
            rec = self.data[room_id]
            if rec["valves"] != room["valves"]:
                rec["pending"] = rs.reconcile(rec["pending"], rec["valves"], room["valves"], rec["schedule"])
                rec["held"] = rs.held_for(rec.get("held") or {}, room["valves"])
                rec["valves"] = list(room["valves"])
                changed = True
        if changed:
            self._async_schedule_save()
            if any(self.pending(room_id) for room_id in self.data):
                self._sync_soon()
