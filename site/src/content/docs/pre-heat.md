---
title: Pre-heat
description: Start the heating early, so the house is warm by the time the schedule says.
section: Using Hive Local
order: 5
---

A schedule that says 20° at 07:00 normally *starts* warming up at 07:00. Pre-heat starts early instead, so it's 20° by 07:00.

Turn it on from the **Pre-heat** chip at the top of the heating **schedule** (or with the Pre-heat switch entity); its sheet also sets how early it may start. Once it has learned how fast your home warms up, each rise in the schedule says when it starts warming ("Warms from 15:52"), so you can see what a change will do. The heating page's Schedule card shows the next one as a striped stretch before the rise, with "Pre-heat from 16:22, ready by 17:00" under it.

It also shows how today's pre-heats went, as chips under the strip. A finished one is a solid stripe with a chip saying when it was warm ("Warm by 06:24"; hover or long-press for the whole story). If it wasn't warm in time, an amber stretch and an amber chip show how late it was ("12 min late"), which is a sign to let it start earlier. One that was stopped or couldn't start says so ("06:30 skipped", "Didn't start"). The next pre-heat gets a chip too ("Next 16:22"). For an hour after the scheduled time it keeps checking whether it got warm. A room's Schedule card works the same way.

## How it works

- **It learns how fast your home warms up** from 14 days of your own history: times the boiler ran for at least 20 minutes from at least 1° below target. It needs three of those to be confident, and re-learns every six hours.
- **It plans only the next change**, and only if it's a rise.
- **The lead time** is the climb divided by your warm-up rate, plus 10 minutes, but never more than **Starts at most** (120 minutes unless you change it; 15 to 240).
- When the time comes, on Schedule, it **boosts** to the new temperature until the scheduled time. A boost ends by itself, so if Home Assistant stops, the heating doesn't stay on.

While it runs, the panel says **Pre-heating for 06:30** instead of Boosting, and the Boost button reads **Pre-heating**. Home Assistant's own climate card still shows the boost preset.

## Changing your mind

- **Stop pre-heating** (tap Pre-heating), Manual or Off skips that change. Pre-heat starts again once the heating goes back to Schedule, or when you turn pre-heat on again.
- Choosing **Schedule** while it's pre-heating does nothing: the pre-heat *is* the schedule, starting early.
- If you edit the schedule and the change it was heading for moves or goes, it stops and plans again. If only the temperature changed, it heads for the new one.
- Pre-heat is paused while the heating is [away](/docs/holiday/).

## Checking it

The Pre-heat switch entity has `warm_up_rate` and `warm_ups_seen` attributes, so you can see what it has learned.

## Rooms

A room on its valves' own [schedule](/docs/rooms/) can pre-heat too. Turn it on from the Pre-heat chip at the top of the room's schedule; each room has its own setting, off by default.

- **It learns how fast that room warms up** from the room's own history, the same way as the heating, counting only the times its valves were open *and* the boiler was firing. A valve open with the boiler off barely warms the room, and counting that would make it start too early.
- **When the time comes, it sets the room's valves to the coming temperature early.** The valves hold that until their own scheduled change, which sets the same temperature, so there's nothing to undo afterwards. If Home Assistant stops, the room just carries on with its schedule.
- **The boiler is asked for heat** while the room pre-heats, even with *Rooms call for heat* off, as for a room boost. It isn't, while the heating is Off.
- It only runs while the room is on **Schedule**. It needs the room's schedule: opening the room's schedule reads it, and turning pre-heat on reads it if it hasn't been read yet (press a valve's dial to wake it).
- **Stop pre-heating** (tap the room's Pre-heating button) puts the valves back to what the schedule holds now and skips that change. Turning a valve (or the room's target) also ends it, and the valves stay as you set them. A room boost, Manual, Off or Away ends it too.

While it runs, the room says **Pre-heating for 07:00**, and its climate entity has a `preheat` attribute.
