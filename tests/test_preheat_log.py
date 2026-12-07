import importlib, pathlib, sys, types
from datetime import datetime, timedelta, timezone

pkg = types.ModuleType("hl"); pkg.__path__ = [str(pathlib.Path(__file__).parents[1] / "custom_components/hive_local")]
sys.modules.setdefault("hl", pkg)
log = importlib.import_module("hl.preheat_log")

UTC = timezone.utc
AT = datetime(2026, 12, 7, 6, 30, tzinfo=UTC)
local = lambda t: t  # noqa: E731 - the tests run in UTC
m = lambda n: timedelta(minutes=n)  # noqa: E731


def started():
    return log.begin([], AT, AT - m(44), 20.5)


def test_done_on_time():
    runs = started()
    assert log.observe(runs, AT - m(6), 20.3)  # within READY_WITHIN
    assert not log.observe(runs, AT - m(5), 20.6)  # only the first time
    assert log.finish(runs, AT, AT, log.STOPPED)  # at the time: done, whatever the cause
    [v] = log.today(runs, AT + m(1), local)
    assert v == {"at": "06:30", "start": "05:46", "end": "06:30", "setpoint": 20.5, "outcome": "done", "ready": "06:24", "late": None, "watching": False}


def test_late_and_still_watching():
    runs = started()
    log.finish(runs, AT, AT + m(1), log.DONE)
    [v] = log.today(runs, AT + m(5), local)
    assert v["watching"] and v["ready"] is None and v["end"] == "06:30"
    log.observe(runs, AT + m(12), 20.4)
    [v] = log.today(runs, AT + m(13), local)
    assert v["late"] == 12 and v["ready"] == "06:42" and not v["watching"]


def test_never_warm_stops_watching():
    runs = started()
    log.finish(runs, AT, AT, log.DONE)
    assert not log.observe(runs, AT + log.WATCH_AFTER + m(1), 21)
    [v] = log.today(runs, AT + m(90), local)
    assert v["ready"] is None and not v["watching"]


def test_stopped_early():
    runs = started()
    assert log.finish(runs, AT, AT - m(32), log.STOPPED)
    assert not log.finish(runs, AT, AT, log.DONE)  # already over
    assert not log.observe(runs, AT - m(20), 21)  # stopped: not watched
    [v] = log.today(runs, AT, local)
    assert v["outcome"] == "stopped" and v["end"] == "05:58"


def test_retarget_and_restart_replace():
    runs = started()
    log.observe(runs, AT - m(10), 20.5)
    assert log.retarget(runs, AT, 21.5)
    assert runs[0].setpoint == 21.5 and runs[0].ready is None
    runs = log.begin(runs, AT, AT - m(5), 19)
    assert len(runs) == 1 and runs[0].setpoint == 19


def test_store_round_trip_prune_and_today():
    runs = started()
    yesterday = log.begin([], AT - timedelta(days=1), AT - timedelta(days=1, minutes=40), 20)
    old = log.begin([], AT - timedelta(days=3), AT - timedelta(days=3, minutes=40), 20)
    every = runs + yesterday + old
    back = log.load(log.store(every))
    assert [r.as_store() for r in back] == [r.as_store() for r in every]
    assert log.load([{"at": "nonsense"}, None]) == [] and log.load(None) == []
    kept = log.prune(back, AT)
    assert len(kept) == 2
    assert [v["at"] for v in log.today(kept, AT, local)] == ["06:30"]
