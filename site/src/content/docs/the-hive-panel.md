---
title: The Hive panel
description: The Overview, Devices, Stats and Settings tabs, and each channel's own page.
section: Using Hive Local
order: 1
---

Hive Local adds **Hive** to Home Assistant's sidebar. Its tabs are **Overview**, **Devices**, **Stats** and **Settings**. On a phone they move to a tab bar along the bottom.

The panel follows your Home Assistant theme, light or dark.

## Overview

- **Quick actions** boost each channel with its defaults (boosting the heating also boosts every room it heats, at the same temperature and length, as the heating Boost button and action do), or put everything back to schedule: the heating and hot water, and every room on Manual, Off or Boost, which goes back to its valves' schedule once one has been read or saved from the panel (a valve never given one would follow its factory schedule). Channels and rooms that are away are left to **I'm back**.
- **Your devices** has a card for heating, hot water and each room, with filter pills along the top (rooms show under Heating).

Each card shows the mode, what it's doing and the temperature. The **Boost** button opens the boost sheet: pick a temperature (heating) and how long (30 min, 1, 2 or 3 hours, or your default). While it's boosting the sheet shows the time left and **Stop boost**, and the card says how long is left.

Tap a heating or hot water card to open its page. Tap a room card to open the room.

## Heating and hot water pages

Each channel has its own page, all on one screen, laid out like Home Assistant's own settings pages. The top bar shows its name and a back arrow, and the tabs are hidden until you go back.

- **At the top:** the temperature now, big, and what it's doing ("Heating to 21° · about 35 min", the time from [Pre-heat](/docs/pre-heat/)'s learned warm-up rate). Hot water shows On or Off.
- **Target:** − and + beside the target. Taps are gathered for a moment and sent together. Hot water has no target.
- **Mode:** Schedule, Manual or Off. Tap it to choose.
- **Boost:** what it's doing ("42 min left"); tap it for the boost settings. While it's pre-heating it reads Pre-heating; tap it to stop.
- **Back to schedule:** while it isn't following its schedule (Manual, Off or a boost), a row under these ends the boost or the mode in one tap. A room shows it only once its valves have a schedule from Hive Local.
- **Schedule:** today's schedule as a strip, with the next change. Tap it to open the [schedule editor](/docs/schedules/). The strip shows the schedule last read or saved, so opening the page doesn't wake the receiver or the valves.
- **Pre-heat:** how today's [pre-heat](/docs/pre-heat/) went, or when the next one starts. Tap it to turn pre-heat on or off.
- **History:** how long it heated this week. Tap it for the full [stats](/docs/stats/).

The back arrow takes you back to the page from the schedule or history, and then to where you opened it. Your phone's back gesture (or the browser's Back) does the same, and closes a pop-up first. A room's page has the same layout, with the room's set-up at the bottom as rows that each open their own page: Radiator valves (how many and the lowest battery; the valves themselves are listed there), Temperature, Heated by (with several receivers) and Name (rename it or delete the room).

What changing the target does depends on the mode:

| Mode | Changing the target |
| --- | --- |
| Schedule | Overrides the temperature until the next scheduled change |
| Manual | Changes the temperature it holds |
| Boost | Boosts to the new temperature, keeping the time left |
| Away | Changes the holiday temperature |

On hot water, Manual means always on.

## Devices

A card for each receiver (its model, whether it's reporting, Zigbee2MQTT or ZHA, and links to its pages) and for each Hive radiator valve (online, its room, battery and temperature). The + button explains how to add a receiver or a valve.

## Stats

Heating history, with a tab per receiver. See [Stats and heating cost](/docs/stats/).

## Settings

- **Outside temperature:** a weather entity or temperature sensor, used by Stats.
- **Heating cost:** your boiler, gas meter and gas price.
- **Rooms:** set up and edit [rooms](/docs/rooms/).
- **Per receiver:** the heating boost's default time and temperature, frost protection, and the hot water boost's default time.
