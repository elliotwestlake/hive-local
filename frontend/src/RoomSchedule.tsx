import { useEffect, useMemo, useState } from "react";
import { Icon } from "./Icon";
import { ScheduleEditor, type ScheduleSource } from "./ScheduleEditor";
import { DAYS, type Day, type Hass, type Limits, type Room, type Schedule } from "./types";

/**
 * What hive_local/rooms/schedule/get says about each valve: always the days it hasn't
 * been sent yet; after reading the valves, what it said too.
 */
interface ValveRead {
  entity_id: string;
  name: string;
  pending: string[];
  /** Days it was last read holding something other than the kept schedule. */
  held?: Schedule;
  transport?: "zha" | "z2m" | null;
  days?: number;
  complete?: boolean;
  error?: string | null;
  clock?: { offset: number | null; ok: boolean; set: boolean; managed?: string; error?: string };
  schedule_mode?: boolean | null;
}

interface ValveWrite {
  entity_id: string;
  name: string;
  commands: number;
  error: string | null;
  pending: string[];
  held?: Schedule;
  clock?: { offset: number | null; ok: boolean; set: boolean; was?: number | null };
}

const LIMITS: Limits = { max_transitions: 6, heat_min: 5, heat_max: 32, boost_min_temp: 5, boost_max_minutes: 360, water_on: 22, water_off: 1 };
const short = (d: string) => d[0].toUpperCase() + d.slice(1, 3);

function clockText(offset: number | null) {
  if (offset == null) return "its clock isn't set";
  const minutes = Math.round(Math.abs(offset) / 60);
  return `its clock is ${minutes} min ${offset < 0 ? "behind" : "ahead"}`;
}

/**
 * A room's schedule (issue #5): kept by Home Assistant, since a Hive valve's can't be
 * changed on the valve, and written to each valve, which runs it. The receiver's schedule
 * editor: it opens on the kept copy, saving writes the changed days to every valve (one
 * that misses them is sent them again later), and "Check the valves" reads them.
 */
export function RoomScheduleDialog({ getHass, room, onClose, page }: { getHass: () => Hass; room: Room; onClose?: () => void; page?: boolean }) {
  const [valves, setValves] = useState<ValveRead[]>([]);
  const [limits, setLimits] = useState<Limits>(LIMITS);
  const [sending, setSending] = useState<Day | null>(null);

  // Write the kept day again (to every valve: the others already hold it, so it's harmless).
  const sendDay = async (day: Day, kept: NonNullable<Schedule[Day]>) => {
    setSending(day);
    try {
      const r = await getHass().callWS<{ valves: ValveWrite[] }>({ type: "hive_local/rooms/schedule/set", room_id: room.id, schedule: { [day]: kept } });
      setValves((before) => before.map((v) => {
        const w = r.valves.find((x) => x.entity_id === v.entity_id);
        return w ? { ...v, pending: w.pending, held: w.held } : v;
      }));
    } catch {
      // Nothing changed: the comparison under the day still shows it.
    } finally {
      setSending(null);
    }
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => !page && e.key === "Escape" && onClose?.();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, page]);

  const source = useMemo<ScheduleSource>(
    () => ({
      noun: "valves",
      readLabel: "Check the valves",
      embedded: !page,
      // Like the heating's Schedule tab: whether it's in use, from the room's mode (its Control tab).
      statusLine:
        room.mode === "schedule"
          ? "Your schedule is running. Home Assistant keeps it and each valve runs its own copy, so it carries on without Home Assistant."
          : `Your schedule isn't being used: the room is ${room.mode === "off" ? "off" : "on Manual"}. Choose Schedule on the Control tab to use it.`,
      read: async (refresh) => {
        const r = await getHass().callWS<{ schedule: Schedule; complete: boolean; stored?: boolean; differs: string[]; valves: ValveRead[]; limits: Partial<Limits> }>({
          type: "hive_local/rooms/schedule/get",
          room_id: room.id,
          ...(refresh ? { refresh: true } : {}),
        });
        setValves(r.valves);
        setLimits({ ...LIMITS, ...r.limits });
        // Off used to be written as 5° (the valve's lowest); now it's frost protection. Show those
        // slots at the frost temperature, as unsaved changes, so one Save moves the valves to it.
        const frost = r.limits.frost;
        if (frost == null) return r;
        let changed = 0;
        const edited = Object.fromEntries(
          Object.entries(r.schedule).map(([day, slots]) => [
            day,
            (slots ?? []).map((t) => (t.setpoint <= LIMITS.heat_min && t.setpoint !== frost ? (changed++, { ...t, setpoint: frost }) : t)),
          ]),
        ) as Schedule;
        return changed
          ? { ...r, edited, note: `Off used to keep the valves at ${LIMITS.heat_min}°; it's now frost protection, ${frost}°. Save to write the change to the valves.` }
          : r;
      },
      write: async (changed) => {
        const r = await getHass().callWS<{ schedule: Schedule; failed: string[]; valves: ValveWrite[] }>({
          type: "hive_local/rooms/schedule/set",
          room_id: room.id,
          schedule: changed,
        });
        const days = DAYS.filter((d) => d in r.schedule).map(short).join(", ");
        const clocks = r.valves.filter((v) => v.clock?.set).map((v) => v.name);
        const failed = r.valves.filter((v) => v.error);
        setValves((before) => before.map((v) => {
          const w = r.valves.find((x) => x.entity_id === v.entity_id);
          return w ? { ...v, pending: w.pending, held: w.held } : v;
        }));
        const parts = [
          !r.valves.length
            ? `Saved ${days}.`
            : failed.length
            ? `Saved ${days} and wrote ${failed.length === r.valves.length ? "them to none" : `them to ${r.valves.length - failed.length} of ${r.valves.length}`} of the valves. ${failed.map((v) => `${v.name}: ${v.error}`).join(" ")} Home Assistant sends ${failed.length === 1 ? "it" : "them"} the schedule again every 10 minutes until it gets through.`
            : `Saved ${days} and wrote ${r.valves.length === 1 ? "it to the valve" : `them to all ${r.valves.length} valves`}.`,
          clocks.length ? `Set the clock on ${clocks.join(", ")}.` : "",
        ];
        return { schedule: r.schedule, note: parts.filter(Boolean).join(" "), error: failed.length > 0 };
      },
    }),
    [getHass, room.id, room.mode],
  );

  // Anything worth knowing about the valves, from the last read.
  const notes: string[] = [];
  for (const v of valves) {
    // Only after reading the valves ("Check the valves", or the first time).
    if (v.error) notes.push(`${v.name} didn't answer: ${v.error}`);
    else if (v.days != null && !v.complete) notes.push(`${v.name} sent ${v.days} of 7 days.`);
    if (v.clock && !v.clock.ok && !v.error) notes.push(`${v.name}: ${clockText(v.clock.offset)}. It's set when you save.`);
    if (v.pending?.some((d) => !v.held?.[d as Day])) {
      notes.push(`${v.name} hasn't been sent ${v.pending.filter((d) => !v.held?.[d as Day]).map(short).join(", ")} yet. Home Assistant tries again every 10 minutes; pressing its dial wakes it.`);
    }
  }
  // On Schedule, a valve that didn't take the mode (asleep at the time) still holds its target.
  const notFollowing = room.mode === "schedule" ? valves.filter((v) => v.schedule_mode === false) : [];
  if (notFollowing.length) {
    notes.push(`${notFollowing.map((v) => v.name).join(", ")} ${notFollowing.length === 1 ? "isn't" : "aren't"} following the schedule yet: choose Manual and then Schedule again on the Control tab.`);
  }
  for (const v of valves) {
    const days = DAYS.filter((d) => v.held?.[d]);
    if (days.length) notes.push(`${v.name} has different times on ${days.map(short).join(", ")}. Pick a marked day to compare.`);
  }

  const body = (
    <>
        {page ? null : (
        <div className="room-schedule-head">
          <button className="round ghost" onClick={() => onClose?.()} aria-label="Back to the room">
            <Icon name="chevron-left" />
          </button>
          <div className="page-title">
            <h2>Schedule</h2>
            <span className="muted small">{room.name} · {room.valves.length} valve{room.valves.length === 1 ? "" : "s"}</span>
          </div>
        </div>
        )}

        {notes.length > 0 && (
          <ul className="room-schedule-notes small">
            {notes.map((n) => <li key={n}>{n}</li>)}
          </ul>
        )}

        <ScheduleEditor
          getHass={getHass}
          limits={limits}
          source={source}
          flaggedDays={DAYS.filter((d) => valves.some((v) => v.held?.[d]))}
          dayExtra={(day, { kept, slots }) =>
            valves
              .filter((v) => v.held?.[day])
              .map((v) => (
                <div className="sched-held" key={v.entity_id}>
                  <div className="sched-held-head">
                    <Icon name="radiator" />
                    <span><b>{v.name}</b> has different times on {day[0].toUpperCase() + day.slice(1)}</span>
                  </div>
                  {slots(v.held![day]!)}
                  <div className="sched-held-foot">
                    <span className="muted small">
                      {sending === day
                        ? "Sending yours to the valves…"
                        : v.pending.includes(day)
                          ? "Your times above are being sent to it."
                          : "Your times above are the room's schedule."}
                    </span>
                    {!v.pending.includes(day) && kept.length > 0 && (
                      <button className="sched-held-send" onClick={() => sendDay(day, kept)} disabled={sending != null}>
                        Send yours to it
                      </button>
                    )}
                  </div>
                </div>
              ))
          }
        />
        <p className="muted small room-schedule-note">
          A valve's schedule can't be changed on the valve, so Home Assistant keeps it and opens it straight away. The valves sleep between check-ins, so saving or checking them can take up to a couple of minutes; pressing a valve's dial wakes it. On ZHA, each valve's clock is checked first and set if it's wrong, or the schedule would run at the wrong times.
        </p>
    </>
  );
  // On the room's page (its Schedule tab), or as a dialog over something else.
  if (page) return <div className="room-schedule room-schedule-page">{body}</div>;
  return (
    <div className="sheet-backdrop" onClick={(e) => { e.stopPropagation(); onClose?.(); }}>
      <div className="sheet heat room-sheet room-schedule" role="dialog" aria-modal="true" aria-label={`${room.name} schedule`} onClick={(e) => e.stopPropagation()}>
        <span className="sheet-handle" />
        {body}
      </div>
    </div>
  );
}
