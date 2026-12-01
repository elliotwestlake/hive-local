"""Schedule backups and named profiles (issue #7). Pure: no Home Assistant imports.

Every schedule we read from or write to a receiver channel or a room's valves is kept as a
**version**: the whole week as we last knew it, newest first, the last MAX_VERSIONS of them.
A write only sends the days that changed, so its version is the previous one with those
days put in; a read that missed a day keeps that day from the previous version too. A
version that's the same as the newest one only moves its time on, so reading again and
again doesn't push the older ones out.

**Profiles** are named weeks people save ("Winter", "Working from home"), per schedule.
Applying either one only loads it into the editor; saving then goes through the usual
diff, so only the days that differ are written.
"""

from __future__ import annotations

from typing import Any

DAYS = ("monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday")
MAX_VERSIONS = 20
MAX_PROFILES = 20
NAME_MAX = 40

READ = "read"
WRITE = "write"

Schedule = dict[str, list[dict[str, Any]]]


class LibraryError(ValueError):
    """A profile that can't be saved (no name, too many)."""


def receiver_key(entry_id: str, channel: str) -> str:
    return f"receiver/{entry_id}/{channel}"


def room_key(room_id: str) -> str:
    return f"room/{room_id}"


def _ordered(schedule: Schedule) -> Schedule:
    return {day: schedule[day] for day in DAYS if schedule.get(day)}


def add_version(
    versions: list[dict[str, Any]],
    schedule: Schedule,
    *,
    source: str,
    at: float,
) -> list[dict[str, Any]]:
    """The versions (newest first) after a read or write of `schedule`.

    Days missing from `schedule` (a partial read, or a write of the changed days) are
    taken from the newest version.
    """
    if not schedule:
        return versions
    latest = versions[0]["schedule"] if versions else {}
    week = _ordered({**latest, **schedule})
    if versions and versions[0]["schedule"] == week:
        return [{**versions[0], "at": at}, *versions[1:]]
    version = {
        "id": f"{int(at * 1000)}",
        "at": at,
        "source": source,
        "schedule": week,
        "complete": len(week) == len(DAYS),
    }
    return [version, *versions][:MAX_VERSIONS]


def clean_name(name: str) -> str:
    name = " ".join(str(name).split())
    if not name:
        raise LibraryError("Give the profile a name")
    if len(name) > NAME_MAX:
        raise LibraryError(f"Keep the name to {NAME_MAX} characters")
    return name


def save_profile(
    profiles: list[dict[str, Any]], name: str, schedule: Schedule, *, at: float
) -> tuple[list[dict[str, Any]], bool]:
    """The profiles (by name) with this one saved, and whether it replaced one of the same name."""
    name = clean_name(name)
    rest = [p for p in profiles if p["name"].casefold() != name.casefold()]
    replaced = len(rest) < len(profiles)
    if not replaced and len(profiles) >= MAX_PROFILES:
        raise LibraryError(f"{MAX_PROFILES} profiles at most: delete one first")
    profile = {"name": name, "at": at, "schedule": _ordered(schedule)}
    return sorted([*rest, profile], key=lambda p: p["name"].casefold()), replaced


def delete_profile(profiles: list[dict[str, Any]], name: str) -> list[dict[str, Any]]:
    return [p for p in profiles if p["name"].casefold() != str(name).strip().casefold()]


def load(data: Any) -> dict[str, dict[str, list[dict[str, Any]]]]:
    """What's stored, keeping only well-formed entries."""
    out: dict[str, dict[str, list[dict[str, Any]]]] = {}
    if not isinstance(data, dict):
        return out
    for key, item in (data.get("schedules") or {}).items():
        if not isinstance(item, dict):
            continue
        versions = [
            v for v in item.get("versions") or []
            if isinstance(v, dict) and isinstance(v.get("schedule"), dict) and v.get("schedule")
        ][:MAX_VERSIONS]
        profiles = [
            p for p in item.get("profiles") or []
            if isinstance(p, dict) and p.get("name") and isinstance(p.get("schedule"), dict)
        ][:MAX_PROFILES]
        if versions or profiles:
            out[str(key)] = {"versions": versions, "profiles": profiles}
    return out
