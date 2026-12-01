import importlib, pathlib, sys, types

pkg = types.ModuleType("hl"); pkg.__path__ = [str(pathlib.Path(__file__).parents[1] / "custom_components/hive_local")]
sys.modules.setdefault("hl", pkg)
rs = importlib.import_module("hl.room_schedule")

DAY = [{"time": "06:00", "setpoint": 21.0}, {"time": "22:00", "setpoint": 12.0}]
OTHER = [{"time": "07:00", "setpoint": 20.0}]


def test_merge_puts_the_changed_days_in_monday_first():
    stored = {"sunday": DAY, "monday": DAY}
    assert rs.merge(stored, {"tuesday": OTHER, "monday": OTHER}) == {"monday": OTHER, "tuesday": OTHER, "sunday": DAY}
    assert list(rs.merge({}, {"sunday": DAY, "monday": DAY})) == ["monday", "sunday"]


def test_pending_days_are_added_and_cleared_per_valve():
    p = rs.add_pending({}, ["climate.a", "climate.b"], {"sunday": DAY, "monday": DAY})
    assert p == {"climate.a": ["monday", "sunday"], "climate.b": ["monday", "sunday"]}
    p = rs.add_pending(p, ["climate.a"], ["tuesday", "monday"])
    assert p["climate.a"] == ["monday", "tuesday", "sunday"]
    p = rs.clear_pending(p, "climate.a", {"monday": DAY, "tuesday": DAY, "sunday": DAY})
    assert p == {"climate.b": ["monday", "sunday"]}
    # Only what was written is cleared.
    assert rs.clear_pending(p, "climate.b", ["monday"]) == {"climate.b": ["sunday"]}
    # Adding nothing leaves no empty entry.
    assert rs.add_pending({}, ["climate.c"], []) == {}


def test_a_valve_that_joins_gets_every_day_and_one_that_leaves_nothing():
    stored = {"monday": DAY, "friday": DAY}
    pending = {"climate.a": ["monday"], "climate.gone": ["friday"]}
    out = rs.reconcile(pending, ["climate.a", "climate.gone"], ["climate.a", "climate.new"], stored)
    assert out == {"climate.a": ["monday"], "climate.new": ["monday", "friday"]}
    assert rs.reconcile({}, ["climate.a"], ["climate.a"], stored) == {}


def test_mismatched_days_ignore_days_the_valve_did_not_send():
    stored = {"monday": DAY, "tuesday": DAY, "wednesday": DAY}
    read = {
        "monday": [{"time": "06:00", "setpoint": 21}, {"time": "22:00", "setpoint": 12.0}],  # same, as an int
        "tuesday": OTHER,
        "thursday": OTHER,  # not stored
    }
    assert rs.mismatched(stored, read) == ["tuesday"]


def test_pending_for_only_the_rooms_valves():
    assert rs.pending_for({"climate.a": ["monday"], "climate.b": [], "climate.x": ["sunday"]}, ["climate.a", "climate.b"]) == {
        "climate.a": ["monday"]
    }


def test_held_keeps_what_a_valve_holds_differently():
    stored = {"monday": DAY, "tuesday": DAY, "wednesday": DAY}
    held = rs.held_from_read({}, "climate.a", stored, {"monday": DAY, "tuesday": OTHER})
    assert held == {"climate.a": {"tuesday": OTHER}}
    # A later read that stops short keeps Tuesday as seen; Wednesday now differs too.
    held = rs.held_from_read(held, "climate.a", stored, {"wednesday": OTHER})
    assert held == {"climate.a": {"tuesday": OTHER, "wednesday": OTHER}}
    # Tuesday matches now.
    held = rs.held_from_read(held, "climate.a", stored, {"tuesday": DAY})
    assert held == {"climate.a": {"wednesday": OTHER}}
    # Written: nothing left to show.
    assert rs.clear_held(held, "climate.a", {"wednesday": DAY}) == {}
    assert rs.held_for({"climate.a": {"monday": OTHER}, "climate.gone": {"monday": OTHER}}, ["climate.a"]) == {
        "climate.a": {"monday": OTHER}
    }
