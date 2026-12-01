---
title: Rooms
description: Group Hive radiator valves into rooms with one target, a room temperature and battery warnings.
section: Using Hive Local
order: 3
---

A room is a set of **Hive radiator valves**, an optional temperature sensor, and the receiver whose zone heats it. Rooms appear as cards on the Overview.

Rooms work with Hive radiator valves (UK7004240) on either Zigbee2MQTT or ZHA. Hive Local uses the valves' own Home Assistant climate entities, so pair them as you would any Zigbee device first.

## Setting up rooms

Go to **Settings → Rooms**.

- **Set up rooms from your areas:** Hive Local suggests a room for each Home Assistant area that has Hive valves not yet in a room, with the area's temperature sensor if it has one. Tick the ones you want. With several receivers, choose which one heats each room.
- **Add a room:** name it, tick its valves, and optionally pick a sensor.

In the valve list, **Find** makes a valve flash its light, to tell which is which (if Home Assistant has an Identify button for it). Valves are listed with the ones in the matching area first, then valves in no room, then valves already in another room. With more than eight, there's a search box.

Tap a room in Settings to edit or delete it.

## Using a room

Tap a room's card on the Overview to open it:

- **Temperature:** from the room's sensor, or the average of its valves.
- **Target − / +** sets every valve in the room. If the valves disagree, the room shows the range.
- **Valves:** each one's temperature, target, whether it's heating, and battery.

The card's subtitle warns about a low battery (20% or less) or valves that aren't responding.

## Room schedules

A room's page has a **Schedule** tab, edited like the heating's. Each valve runs its own copy, so the schedule carries on without Home Assistant, but it can't be changed on the valve itself, so **Home Assistant keeps the room's schedule**:

- The Schedule tab opens straight away, from Home Assistant's copy, without waiting for the valves to wake. The first time, there's no copy yet, so it's read from the valves.
- **Save** keeps the change and writes the changed days to every valve in the room.
- A valve that misses a save (asleep, out of range, or its clock couldn't be set) is sent those days again every 10 minutes until they get through. The Schedule tab lists any valve still waiting. Pressing a valve's dial wakes it.
- A valve added to the room later is sent the whole schedule.
- **⋯ → Check the valves** reads every valve, and any day a valve holds differently is written to it again.
- **Seeing the difference:** when a valve holds something other than the room's schedule (found the first time, or by Check the valves), that day gets a ring on the day strip, and under its times the valve's own version is shown, with each slot that isn't in yours marked **Not in yours**. **Send yours to it** writes the room's day to the valves; after a check that's done for you.

The valves only follow the schedule while the room is on **Schedule** (its Control tab).

## What rooms don't do yet

Rooms set the valves' targets. They don't yet ask the boiler for heat when a room is cold, or send the room sensor's reading to the valves. Both are planned.
