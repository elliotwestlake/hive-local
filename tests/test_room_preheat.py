import importlib, pathlib, sys, types

pkg = types.ModuleType("hl"); pkg.__path__ = [str(pathlib.Path(__file__).parents[1] / "custom_components/hive_local")]
sys.modules.setdefault("hl", pkg)
rp = importlib.import_module("hl.room_preheat")

DAY = [{"time": "06:30", "setpoint": 20.0}, {"time": "09:00", "setpoint": 12.0}, {"time": "22:00", "setpoint": 5.0}]
WEEK = {d: DAY for d in ("monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday")}


def test_scheduled_now():
    assert rp.scheduled_now(WEEK, weekday=0, minute=7 * 60, frost=12) == 20.0
    assert rp.scheduled_now(WEEK, weekday=0, minute=10 * 60, frost=12) == 12.0
    # Before the first change: yesterday's last, an old 5 °C "off", which is frost protection now.
    assert rp.scheduled_now(WEEK, weekday=0, minute=5 * 60, frost=14) == 14
    assert rp.scheduled_now({}, weekday=0, minute=0, frost=12) is None


def test_judge_takes_valves_at_the_setpoint():
    taken, changed = rp.judge(20.0, {"a": 20.0, "b": 16.0, "c": None}, set())
    assert taken == {"a"} and not changed


def test_judge_sees_a_valve_turned_after_taking_it():
    taken, changed = rp.judge(20.0, {"a": 18.0, "b": 20.0}, {"a"})
    assert changed and "b" in taken


def test_judge_ignores_asleep_and_unavailable_valves():
    # b never took it (asleep), c went unavailable: neither counts as turned.
    taken, changed = rp.judge(20.0, {"a": 20.1, "b": 16.0, "c": "unavailable"}, {"a", "c"})
    assert not changed and taken == {"a", "c"}
