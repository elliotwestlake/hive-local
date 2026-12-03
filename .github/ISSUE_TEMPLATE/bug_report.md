---
name: Bug report
about: Something isn't working
labels: bug
---

**What happened**

**What you expected**

**Steps to reproduce**

**Setup**

- Hive Local version:
- Home Assistant version:
- Zigbee2MQTT or ZHA:
- Receiver model (e.g. SLR1c, SLR2b, OTR1) and thermostat (e.g. SLT3d):

**Diagnostics**

Please attach a diagnostics download: Settings → Devices & services → Hive Local → ⋮ on the receiver → **Download diagnostics**. Device IDs and addresses are removed.

For a problem with one room, download them from that room's device instead (Settings → Devices & services → Hive Local → the room → ⋮ → **Download diagnostics**): you get the same, plus that room.

For a problem reading or writing the schedule, also turn on debug logging for Hive Local, try again, and attach the log.
