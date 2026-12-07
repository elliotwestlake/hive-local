"""Today's pre-heat runs, for the Schedule card: when each started, how it ended, and when
it got warm. Pure (no Home Assistant imports), shared by the heating's and the rooms' pre-heat.

A run is kept from when pre-heat starts warming for a scheduled change until two days
later. After it's done we keep watching the temperature for a while, so the card can say
whether it was warm in time or late.
"""

from __future__ import annotations

from collections.abc import Callable
from dataclasses import dataclass
from datetime import datetime, timedelta
from typing import Any

# This close below the target counts as warm.
READY_WITHIN = 0.3
# How long after the scheduled time we keep watching for it to get warm.
WATCH_AFTER = timedelta(minutes=60)
KEEP = timedelta(days=2)

RUNNING = "running"
DONE = "done"  # warmed until the scheduled time
STOPPED = "stopped"  # someone stopped it (that change is skipped)
CANCELLED = "cancelled"  # turned off, or the schedule no longer changes then
FAILED = "failed"  # couldn't start
OUTCOMES = (RUNNING, DONE, STOPPED, CANCELLED, FAILED)


@dataclass
class Run:
    at: datetime  # the scheduled change (UTC)
    start: datetime
    setpoint: float
    end: datetime | None = None
    outcome: str = RUNNING
    ready: datetime | None = None

    def as_store(self) -> dict[str, Any]:
        return {
            "at": self.at.isoformat(),
            "start": self.start.isoformat(),
            "setpoint": self.setpoint,
            "end": self.end.isoformat() if self.end else None,
            "outcome": self.outcome,
            "ready": self.ready.isoformat() if self.ready else None,
        }

    @classmethod
    def from_store(cls, data: Any) -> Run | None:
        try:
            outcome = data.get("outcome") or RUNNING
            return cls(
                at=datetime.fromisoformat(data["at"]),
                start=datetime.fromisoformat(data["start"]),
                setpoint=float(data["setpoint"]),
                end=datetime.fromisoformat(data["end"]) if data.get("end") else None,
                outcome=outcome if outcome in OUTCOMES else DONE,
                ready=datetime.fromisoformat(data["ready"]) if data.get("ready") else None,
            )
        except (AttributeError, KeyError, TypeError, ValueError):
            return None


def load(data: Any) -> list[Run]:
    return [run for raw in data if (run := Run.from_store(raw))] if isinstance(data, list) else []


def store(runs: list[Run]) -> list[dict[str, Any]]:
    return [run.as_store() for run in runs]


def _find(runs: list[Run], at: datetime) -> Run | None:
    return next((r for r in runs if r.at == at), None)


def begin(runs: list[Run], at: datetime, now: datetime, setpoint: float) -> list[Run]:
    """Pre-heating starts for `at` (a second start for the same change replaces the first)."""
    return [*(r for r in runs if r.at != at), Run(at=at, start=now, setpoint=setpoint)]


def retarget(runs: list[Run], at: datetime, setpoint: float) -> bool:
    run = _find(runs, at)
    if run is None or run.outcome != RUNNING or run.setpoint == setpoint:
        return False
    run.setpoint, run.ready = setpoint, None
    return True


def finish(runs: list[Run], at: datetime, now: datetime, outcome: str) -> bool:
    """The run for `at` ended. Ending at or after the scheduled time is always done."""
    run = _find(runs, at)
    if run is None or run.outcome != RUNNING:
        return False
    run.end = min(now, at)
    run.outcome = DONE if now >= at - timedelta(minutes=2) and outcome != FAILED else outcome
    return True


def observe(runs: list[Run], now: datetime, current: float | None) -> bool:
    """The temperature now: the first time a run's target is reached, note when."""
    if not isinstance(current, (int, float)):
        return False
    changed = False
    for run in runs:
        if (
            run.ready is None
            and run.outcome in (RUNNING, DONE)
            and now <= run.at + WATCH_AFTER
            and current >= run.setpoint - READY_WITHIN
        ):
            run.ready = now
            changed = True
    return changed


def prune(runs: list[Run], now: datetime) -> list[Run]:
    return [r for r in runs if r.at > now - KEEP]


def today(runs: list[Run], now: datetime, local: Callable[[datetime], datetime]) -> list[dict[str, Any]]:
    """Today's runs (by the scheduled change's local day), in order, for the panel."""
    day = local(now).date()
    hm = lambda t: local(t).strftime("%H:%M")  # noqa: E731
    out = []
    for run in sorted(runs, key=lambda r: r.at):
        if local(run.at).date() != day:
            continue
        late = None
        if run.ready is not None and run.ready > run.at:
            late = max(1, round((run.ready - run.at).total_seconds() / 60))
        out.append(
            {
                "at": hm(run.at),
                "start": hm(run.start),
                "end": hm(run.end) if run.end else None,
                "setpoint": run.setpoint,
                "outcome": run.outcome,
                "ready": hm(run.ready) if run.ready else None,
                "late": late,
                # Still looking out for it to get warm.
                "watching": run.ready is None and run.outcome in (RUNNING, DONE) and now <= run.at + WATCH_AFTER,
            }
        )
    return out
