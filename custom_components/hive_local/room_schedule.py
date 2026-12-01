"""A room's valve schedule, kept by Home Assistant. Pure: no Home Assistant imports.

A Hive valve's schedule can't be changed on the valve itself, so the copy Home Assistant
keeps is the schedule: the panel shows it at once (no waiting for sleepy valves), saving
changes it and writes the changed days to every valve, and a valve that missed a write
(asleep, out of range, its clock couldn't be set) or joined the room later has those days
"pending" until a write to it gets through.

`pending` is {valve entity_id: [days still to write]}.
"""

from __future__ import annotations

from typing import Any

DAYS = ("monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday")

Schedule = dict[str, list[dict[str, Any]]]
Pending = dict[str, list[str]]


def _days(days: Any) -> list[str]:
    wanted = set(days)
    return [d for d in DAYS if d in wanted]


def merge(stored: Schedule, changed: Schedule) -> Schedule:
    """The stored schedule with the changed days put in, Monday first."""
    out = {**stored, **changed}
    return {d: out[d] for d in DAYS if d in out}


def add_pending(pending: Pending, valves: list[str], days: Any) -> Pending:
    """These days are still to be written to these valves."""
    out = {v: list(d) for v, d in pending.items()}
    for valve in valves:
        out[valve] = _days([*out.get(valve, []), *days])
        if not out[valve]:
            del out[valve]
    return out


def clear_pending(pending: Pending, valve: str, days: Any) -> Pending:
    """These days got through to this valve."""
    done = set(days)
    out = {v: list(d) for v, d in pending.items()}
    left = [d for d in out.get(valve, []) if d not in done]
    if left:
        out[valve] = left
    else:
        out.pop(valve, None)
    return out


def reconcile(pending: Pending, before: list[str], now: list[str], stored: Schedule) -> Pending:
    """After the room's valves changed: a valve that joined needs every stored day, and one
    that left needs nothing."""
    out = {v: d for v, d in pending.items() if v in now}
    added = [v for v in now if v not in before]
    return add_pending(out, added, stored)


def _same(a: list[dict[str, Any]] | None, b: list[dict[str, Any]] | None) -> bool:
    def norm(day: list[dict[str, Any]] | None) -> list[tuple[str, float]]:
        out = []
        for t in day or []:
            try:
                out.append((str(t["time"]), round(float(t["setpoint"]) * 2) / 2))
            except (KeyError, TypeError, ValueError):
                out.append((str(t), 0.0))
        return out

    return norm(a) == norm(b)


def mismatched(stored: Schedule, read: Schedule) -> list[str]:
    """Stored days a valve gave back differently. A day it didn't send isn't counted: a
    sleepy valve's read can stop short."""
    return [d for d in DAYS if d in stored and d in read and not _same(stored[d], read[d])]


def pending_for(pending: Pending, valves: list[str]) -> Pending:
    """Only the room's own valves."""
    return {v: pending[v] for v in valves if pending.get(v)}


# What a valve was last seen holding where it differs from the room's schedule, so the panel
# can show the difference: {valve: {day: [transitions]}}.
Held = dict[str, Schedule]


def held_from_read(held: Held, valve: str, stored: Schedule, read: Schedule) -> Held:
    """After reading a valve: the days it holds differently. A day it didn't send keeps
    what was seen before; a day that now matches is dropped."""
    out = {v: dict(days) for v, days in held.items()}
    days = {d: t for d, t in out.get(valve, {}).items() if d in stored and d not in read}
    days |= {d: read[d] for d in mismatched(stored, read)}
    if days:
        out[valve] = {d: days[d] for d in DAYS if d in days}
    else:
        out.pop(valve, None)
    return out


def clear_held(held: Held, valve: str, days: Any) -> Held:
    """These days were written to the valve (or the room's schedule changed to something else)."""
    gone = set(days)
    out = {v: dict(d) for v, d in held.items()}
    left = {d: t for d, t in out.get(valve, {}).items() if d not in gone}
    if left:
        out[valve] = left
    else:
        out.pop(valve, None)
    return out


def held_for(held: Held, valves: list[str]) -> Held:
    return {v: held[v] for v in valves if held.get(v)}
