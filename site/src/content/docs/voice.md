---
title: Voice
description: Boost, cancel a boost, go back to the schedule and ask how long is left, by talking to Assist.
section: Using Hive Local
order: 7
---

Hive Local adds voice commands to **Assist**, Home Assistant's voice assistant. Say them to a voice satellite, the Assist button in the app, or type them. There's nothing to set up: they're there as soon as Hive Local is installed, if Home Assistant's language is English.

## What you can say

| Say | What happens |
| --- | --- |
| "Boost the heating" | Boosts with your **Heating boost** settings (how long and how warm). |
| "Boost the heating for an hour" | Boosts for that long, at your boost temperature. |
| "Boost the heating to 22 degrees for 2 hours" | Boosts to that temperature for that long. |
| "Boost the hot water for 30 minutes" | Boosts the hot water. |
| "Boost everything" | Boosts the heating and the hot water. |
| "Cancel the boost" | Stops every boost, back to what each was doing before. |
| "Cancel the heating boost" | Stops just that one. |
| "Put the heating back on schedule" | Ends a boost or a manual hold, or turns it back on from Off. |
| "Put everything back on the schedule" | The same for the heating and the hot water. |
| "How long is left on the boost?" | Says the time left on each boost. |
| "Is the hot water boosting?" | The same for one channel. |

There are other ways of saying most of these: "put the heating on boost for half an hour", "stop boosting the hot water", "how much time is left on the heating boost". Lengths can be in minutes or hours ("45 minutes", "an hour and a half", "1.5 hours"), up to 6 hours. Temperatures are 5 to 32 °C.

Starting a heating boost also boosts the [rooms](/docs/rooms/) that receiver heats, as the Boost button does, and cancelling it ends theirs.

## What it leaves alone

- **Away:** "back on schedule" doesn't end a holiday. End it in the panel or with the **Away** switch.
- **Rooms calling for heat** count as the schedule, so "back on schedule" leaves them running.
- **Pre-heating** and **rooms calling for heat** are reported as what they are ("pre-heating for 06:30", "on for Bedroom"), and "cancel the boost" stops them, like **Stop** in the panel.

With more than one receiver, "the heating" means the heating on every receiver, and replies name each receiver.

## With an AI assistant

If Assist uses an AI model (OpenAI, Google, Anthropic, Ollama…) with **Control Home Assistant** turned on, Hive Local offers it the same four commands as tools, so you can ask in your own words: "warm the house up for an hour", "is anything boosting?". They're offered while at least one Hive Local entity is exposed to Assist (**Settings → Voice assistants → Expose**).

## Other languages

The sentences are English. In another language, add your own in `config/custom_sentences/<language>/` and point them at Hive Local's intents:

| Intent | Slots |
| --- | --- |
| `HiveLocalBoost` | `channel` (`heat` or `water`, or leave it out for both), `minutes` (1–360), `temperature` (heating only) |
| `HiveLocalCancelBoost` | `channel` |
| `HiveLocalSchedule` | `channel` |
| `HiveLocalBoostLeft` | `channel` |

For example, in German:

```yaml
# config/custom_sentences/de/hive_local.yaml
language: de
intents:
  HiveLocalBoost:
    data:
      - sentences:
          - "boost [die] {channel} [für {minutes} Minuten]"
  HiveLocalCancelBoost:
    data:
      - sentences:
          - "boost [für die] {channel} (beenden|abbrechen)"
lists:
  channel:
    values:
      - in: "Heizung"
        out: heat
      - in: "Warmwasser"
        out: water
  minutes:
    range:
      from: 1
      to: 360
```

Restart Home Assistant, or run the `conversation.reload` action, after adding the file. Hive Local's replies are in English.
