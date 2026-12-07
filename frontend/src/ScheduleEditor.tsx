import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useBack } from "./back";
import {
  DAYS,
  errorText,
  type Channel,
  type Day,
  type Device,
  type Hass,
  type Limits,
  type Mode,
  type Schedule,
  type Transition,
} from "./types";
import { Icon } from "./Icon";
import { clock, leadMinutes, preheatChip, PreheatSheet, type PreheatControl } from "./Preheat";
import { ProfilesSheet, VersionsSheet, type LibraryKey } from "./ScheduleLibrary";

/** What the status chip says for a while: a few words, and what tapping it does (try again). */
type Status = { kind: "idle" | "busy" | "ok" | "error"; text?: string; retry?: "read" | "write" };
/** The whole message behind it, kept in the ⋯ menu until the next read, save or load. */
type Message = { text: string; error: boolean } | null;

const WEEKDAYS: Day[] = ["monday", "tuesday", "wednesday", "thursday", "friday"];
const WEEKEND: Day[] = ["saturday", "sunday"];
const label = (d: Day) => d[0].toUpperCase() + d.slice(1, 3);
/**
 * Where a schedule is read from and written to. The receiver's channel by default; a
 * room passes one for its valves (RoomSchedule.tsx).
 */
export interface ScheduleSource {
  /** What it's stored on, for messages: "receiver", "valves". */
  noun: string;
  /** `edited`: the schedule to show, when it differs from what was read (its changes are unsaved); `note` says why. */
  read: () => Promise<{ schedule: Schedule; complete: boolean; edited?: Schedule; note?: string }>;
  /** Write the changed days; note replaces the usual "Wrote …" message. */
  write: (changed: Schedule) => Promise<{ schedule: Schedule; note?: string; error?: boolean }>;
  /** The line at the top, instead of the receiver's mode. */
  statusLine?: string;
  /** The status as a chip: a few words. */
  chip?: { text: string; icon: string; kind: "ok" | "hot" | "idle" };
  /** Inside a dialog: the ⋯ button and the save bar stick to the dialog, not the page. */
  embedded?: boolean;
  /** Things to check from the last read (a valve's clock, valves that differ), listed in the ⋯ menu. */
  notes?: string[];
  /** Told when a read starts and ends (so the dialog can hold its own controls). */
  onReading?: (reading: boolean) => void;
  /** Where its earlier versions and profiles are kept (hive_local/schedules), e.g. `{room_id}`. */
  library?: LibraryKey;
}

const toMin = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
};

export function ScheduleEditor({
  getHass,
  device,
  channel,
  limits,
  mode,
  preheatFor,
  demandFor,
  source,
  preheat,
}: {
  getHass: () => Hass;
  device?: Device;
  channel?: Channel;
  limits: Limits;
  mode?: Mode | null;
  /** "06:30" while pre-heating for that change. */
  preheatFor?: string | null;
  /** "Bedroom" while rooms are calling for heat. */
  demandFor?: string | null;
  source?: ScheduleSource;
  /** Heating and rooms: pre-heat's settings above the days, and when each rise starts warming. */
  preheat?: PreheatControl;
}) {
  const [schedule, setSchedule] = useState<Schedule>({});
  const [loaded, setLoaded] = useState<Schedule>({});
  const [day, setDay] = useState<Day>("monday");
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [message, setMessage] = useState<Message>(null);
  // While reading, nothing can be edited or saved: the read would overwrite it.
  const [reading, setReading] = useState(false);

  const entryId = device?.entry_id;
  const isWater = channel === "water";
  const dirty = JSON.stringify(schedule) !== JSON.stringify(loaded);
  const noun = source?.noun ?? "receiver";

  const read = useCallback(async () => {
    setStatus({ kind: "busy", text: "Reading…" });
    setMessage(null);
    setReading(true);
    source?.onReading?.(true);
    try {
      const r: { schedule: Schedule; complete: boolean; edited?: Schedule; note?: string; rewrite?: Day[] } = source
        ? await source.read()
        : await getHass().callWS<{ schedule: Schedule; complete: boolean; rewrite?: Day[] }>({
            type: "hive_local/get",
            entry_id: entryId,
            channel,
          });
      // Hot water days written before 0.11.2 hold 22 / 1, which the receiver doesn't take as
      // on / off (#48): show them as unsaved changes, so one Save writes Hive's own values.
      const rewrite = r.rewrite ?? [];
      const loadedNow = rewrite.length
        ? (Object.fromEntries(Object.entries(r.schedule).filter(([d]) => !rewrite.includes(d as Day))) as Schedule)
        : r.schedule;
      if (rewrite.length && !r.note)
        r.note = `${rewrite.map(label).join(", ")} ${rewrite.length === 1 ? "was" : "were"} written by an older Hive Local in a way the receiver doesn't take as off, so the water may come on in an off slot. Save to write ${rewrite.length === 1 ? "it" : "them"} again.`;
      setSchedule(r.edited ?? r.schedule);
      setLoaded(r.edited ? r.schedule : loadedNow);
      const n = Object.keys(r.schedule).length;
      if (r.complete) {
        setStatus({ kind: "ok", text: "Read just now" });
        if (r.note) setMessage({ text: r.note, error: false });
      } else if (n) {
        setStatus({ kind: "error", text: `Only ${n} of 7 days · Try again`, retry: "read" });
        setMessage({ text: `Only ${n} of 7 days came back from the ${noun}. Read again to get the rest.`, error: true });
      } else {
        setStatus({ kind: "error", text: "No reply · Try again", retry: "read" });
        setMessage({
          text: source ? `No reply from the ${noun}. They sleep between check-ins: press a valve's dial to wake it and try again.` : "No reply. On Zigbee2MQTT, check the receiver's friendly name; on ZHA, check the receiver is online.",
          error: true,
        });
      }
    } catch (e) {
      setStatus({ kind: "error", text: "Couldn't read · Try again", retry: "read" });
      setMessage({ text: errorText(e), error: true });
    } finally {
      setReading(false);
      source?.onReading?.(false);
    }
    // source is made once per dialog; reading again on every render would loop.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [entryId, channel, getHass, noun]);

  useEffect(() => {
    read();
  }, [read]);

  // "Read just now" and "Saved" go back to the schedule's state after a few seconds; errors stay until the next action.
  useEffect(() => {
    if (status.kind !== "ok") return;
    const id = setTimeout(() => setStatus({ kind: "idle" }), 4000);
    return () => clearTimeout(id);
  }, [status]);

  const write = async () => {
    // Only the days that changed since the last read/write go to the receiver, so a
    // problem with one day can't touch the rest of the week.
    const changed = Object.fromEntries(
      DAYS.filter((d) => JSON.stringify(schedule[d]) !== JSON.stringify(loaded[d]) && schedule[d]?.length).map((d) => [d, schedule[d]]),
    ) as Schedule;
    if (!Object.keys(changed).length) return;
    setStatus({ kind: "busy", text: "Saving…" });
    setMessage(null);
    try {
      const r: { schedule: Schedule; note?: string; error?: boolean } = source
        ? await source.write(changed)
        : await getHass().callWS<{ commands: number; schedule: Schedule }>({
            type: "hive_local/set",
            entry_id: entryId,
            channel,
            schedule: changed,
          });
      const merged = { ...schedule, ...r.schedule };
      setSchedule(merged);
      setLoaded(merged);
      const names = Object.keys(r.schedule).map((d) => d[0].toUpperCase() + d.slice(1, 3));
      setStatus(r.error ? { kind: "error", text: "Not all saved", retry: undefined } : { kind: "ok", text: "Saved" });
      setMessage({ text: r.note ?? `Wrote ${names.join(", ")}. Read back to confirm the ${noun} kept it.`, error: !!r.error });
    } catch (e) {
      setStatus({ kind: "error", text: "Not saved · Try again", retry: "write" });
      setMessage({ text: errorText(e), error: true });
    }
  };

  const transitions = schedule[day] ?? [];
  const max = limits.max_transitions;

  const updateDay = (next: Transition[]) =>
    setSchedule((s) => ({ ...s, [day]: [...next].sort((a, b) => toMin(a.time) - toMin(b.time)) }));

  const addTransition = () => {
    const last = transitions[transitions.length - 1];
    const time = last ? nextFreeTime(transitions, toMin(last.time) + 60) : "06:00";
    const setpoint = isWater ? limits.water_on : last?.setpoint ?? 20;
    updateDay([...transitions, { time, setpoint }]);
  };

  const copyTo = (targets: Day[]) =>
    setSchedule((s) => {
      const out = { ...s };
      for (const d of targets) out[d] = transitions.map((t) => ({ ...t }));
      return out;
    });

  const range = useMemo(() => {
    // Leave out schedule "off" periods (1°C) so they don't stretch the colour scale.
    const all = Object.values(schedule).flat().map((t) => t!.setpoint).filter((t) => t > limits.heat_min);
    return { lo: Math.min(15, ...all), hi: Math.max(24, ...all) };
  }, [schedule, limits.heat_min]);

  const today = DAYS[(new Date().getDay() + 6) % 7];
  const [editing, setEditing] = useState<number | null>(null);
  const [menu, setMenu] = useState(false);
  const [sheet, setSheet] = useState<"versions" | "profiles" | "preheat" | null>(null);
  const which: LibraryKey | null = source?.library ?? (entryId ? { entry_id: entryId, channel: channel ?? "heat" } : null);
  // An earlier version or a profile goes into the editor as unsaved changes; Save writes the days that differ.
  const load = (from: Schedule, what: string) => {
    setSchedule((s) => ({ ...s, ...from }));
    setEditing(null);
    setSheet(null);
    setStatus({ kind: "ok", text: "Loaded" });
    setMessage({ text: `${what}. Check it, then Save to write it to the ${noun}.`, error: false });
  };
  const changedDays = DAYS.filter((d) => JSON.stringify(schedule[d]) !== JSON.stringify(loaded[d]));

  // Each slot runs until the next one; the day's last runs until the next day's first.
  const nextDay = DAYS[(DAYS.indexOf(day) + 1) % 7];
  const nextFirst = (schedule[nextDay] ?? [])[0]?.time;
  const isOff = (t: Transition) => (isWater ? t.setpoint < limits.water_on : offSetpoint(t.setpoint, limits));
  // When pre-heat would start warming for each rise: an estimate from the temperature now and the
  // learned rate, starting from the slot before (or, after an off period, from now).
  const prevDay = DAYS[(DAYS.indexOf(day) + 6) % 7];
  const warmsFrom = (i: number): string | null => {
    const t = transitions[i];
    const before = i > 0 ? transitions[i - 1] : (schedule[prevDay] ?? []).at(-1);
    if (!preheat || isOff(t) || !before) return null;
    const wasOff = isOff(before);
    if (!wasOff && t.setpoint <= before.setpoint) return null;
    const from = wasOff ? preheat.current : Math.min(preheat.current ?? before.setpoint, before.setpoint);
    const lead = leadMinutes(preheat.info, t.setpoint, from);
    return lead == null ? null : clock(toMin(t.time) - lead);
  };

  let statusLine = "Stored on the receiver, so it keeps running without Home Assistant.";
  if (source?.statusLine) statusLine = source.statusLine;
  else if (mode === "schedule") statusLine = "Your schedule is running.";
  else if (mode === "manual") statusLine = `Your schedule isn't being used: ${isWater ? "hot water is always on" : "heating is on Manual"}.`;
  else if (mode === "off") statusLine = `Your schedule isn't being used: ${isWater ? "hot water" : "heating"} is off.`;
  else if (mode === "boost" && preheatFor) statusLine = `Your schedule is running, starting early so it's warm by ${preheatFor}.`;
  else if (mode === "boost" && demandFor) statusLine = `Your schedule is running, with extra heat for ${demandFor}.`;
  else if (mode === "boost") statusLine = "Boosting now. Your schedule carries on after the boost.";
  // The same as a chip: a few words, the whole line in its tooltip.
  const chip: { text: string; icon: string; kind: "ok" | "hot" | "idle" } = source?.chip
    ? source.chip
    : mode === "schedule"
      ? { text: "Running", icon: "check-circle", kind: "ok" }
      : mode === "boost" && preheatFor
        ? { text: `Pre-heating for ${preheatFor}`, icon: "sun-clock", kind: "hot" }
        : mode === "boost" && demandFor
          ? { text: `Heating for ${demandFor}`, icon: "home-thermometer-outline", kind: "hot" }
          : mode === "boost"
            ? { text: "Boosting", icon: "rocket-launch", kind: "hot" }
            : mode === "manual"
              ? { text: isWater ? "Always on" : "Manual", icon: "pause-circle-outline", kind: "idle" }
              : mode === "off"
                ? { text: "Off", icon: "pause-circle-outline", kind: "idle" }
                : { text: "On the receiver", icon: "check-circle", kind: "idle" };

  // The last message, then the source's things to check: in the ⋯ menu, with a dot on it.
  const notes = [...(message ? [message.text] : []), ...(source?.notes ?? [])];

  return (
    <div className={`sched ${source?.embedded ? "embedded" : ""}`}>
      <div className="sched-bar">
        {status.kind === "idle" ? (
          <span className={`sched-chip ${chip.kind}`} title={statusLine}>
            <Icon name={chip.icon} />
            {chip.text}
          </span>
        ) : status.retry ? (
          <button type="button" className="sched-chip error" title={message?.text} onClick={status.retry === "read" ? read : write}>
            <Icon name="alert-circle-outline" />
            {status.text}
          </button>
        ) : (
          <span className={`sched-chip ${status.kind === "error" ? "error" : status.kind === "busy" ? "busy" : "done"}`} role="status" title={message?.text}>
            {status.kind === "busy" ? <span className="sched-spin" aria-hidden="true" /> : <Icon name={status.kind === "error" ? "alert-circle-outline" : "check"} />}
            {status.text}
          </span>
        )}
        {preheat && (
          <button type="button" className={`sched-chip ${preheat.info.enabled ? "hot" : ""}`} onClick={() => setSheet("preheat")} aria-label="Pre-heat settings">
            <Icon name="sun-clock" />
            {preheatChip(preheat.info)}
            <Icon name="chevron-down" />
          </button>
        )}
        <span className="sched-bar-gap" />
        <button className="round ghost sched-icon" title={`Read from the ${noun}`} aria-label={`Read from the ${noun}`} onClick={read} disabled={status.kind === "busy"}>
          <Icon name="download" />
        </button>
        <div className="sched-copy">
          <button className={`round ghost sched-icon ${notes.length ? (message?.error ? "flag error" : "flag") : ""}`} title={notes.length ? `More · ${notes.length} to check` : "More"} aria-label="More" aria-expanded={menu} onClick={() => setMenu(!menu)}>
            <Icon name="dots-vertical" />
          </button>
          {menu && (
            <>
              <div className="sched-menu-backdrop" onClick={() => setMenu(false)} />
              <div className="sched-menu" role="menu">
                {notes.length > 0 && (
                  <>
                    {notes.map((n, i) => (
                      <div key={i} className={`sched-note ${message?.error && i === 0 ? "error" : ""}`} role="note">
                        <Icon name="alert-circle-outline" />
                        <span>{n}</span>
                      </div>
                    ))}
                    <span className="sched-menu-sep" />
                  </>
                )}
                {which && (
                  <>
                    <button role="menuitem" disabled={reading} onClick={() => { setMenu(false); setSheet("versions"); }}><Icon name="history" /> Earlier versions</button>
                    <button role="menuitem" disabled={reading} onClick={() => { setMenu(false); setSheet("profiles"); }}><Icon name="bookmark-outline" /> Profiles</button>
                    <span className="sched-menu-sep" />
                  </>
                )}
                <button role="menuitem" disabled={reading || !transitions.length} onClick={() => { setMenu(false); copyTo(WEEKDAYS); }}><Icon name="content-copy" /> Copy {label(day)} to weekdays</button>
                <button role="menuitem" disabled={reading || !transitions.length} onClick={() => { setMenu(false); copyTo(WEEKEND); }}><Icon name="content-copy" /> Copy {label(day)} to the weekend</button>
                <button role="menuitem" disabled={reading || !transitions.length} onClick={() => { setMenu(false); copyTo([...DAYS]); }}><Icon name="content-copy" /> Copy {label(day)} to every day</button>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="sched-days" role="tablist" aria-label="Day">
        {DAYS.map((d) => (
          <button
            key={d}
            role="tab"
            aria-selected={d === day}
            aria-label={d}
            className={`sched-day ${d === day ? "on" : ""} ${d === today ? "today" : ""}`}
            onClick={() => { setDay(d); setEditing(null); }}
          >
            {d[0].toUpperCase()}
            {changedDays.includes(d) && <i className="sched-dot" aria-label="changed" />}
          </button>
        ))}
      </div>


      <div className="sched-list">
        {transitions.length === 0 && <p className="muted sched-empty">Nothing scheduled on {day[0].toUpperCase() + day.slice(1)} yet.</p>}
        {transitions.map((t, i) => {
          const end = transitions[i + 1]?.time ?? (nextFirst ? `${nextFirst} (${label(nextDay)})` : "00:00");
          const off = isOff(t);
          const warms = warmsFrom(i);
          return (
            <button key={i} className="slot" onClick={() => setEditing(i)} disabled={reading}>
              <span
                className={`slot-badge ${off ? "off" : ""}`}
                style={off ? undefined : { borderColor: isWater ? "var(--hl-brand)" : heatColor(t.setpoint, range, limits) }}
              >
                {off ? <Icon name={isWater ? "power" : "snowflake"} /> : isWater ? "On" : `${t.setpoint}°`}
              </span>
              <span className="slot-text">
                <span className="slot-time">{t.time} – {end}</span>
                {warms && <span className="slot-pre"><Icon name="sun-clock" />Warms from {warms}</span>}
              </span>
              <Icon name="chevron-right" className="slot-chev" />
            </button>
          );
        })}
        <button className="slot slot-add" onClick={() => { addTransition(); setEditing(transitions.length); }} disabled={reading || transitions.length >= max}>
          <span className="slot-badge add"><Icon name="plus" /></span>
          <span className="slot-time">{transitions.length >= max ? `${max} times a day at most` : "Add a time"}</span>
        </button>
      </div>

      {dirty && (
        <div className="sched-save">
          <Icon name="pencil-outline" className="sched-save-icon" />
          <span className="sched-changed" title={`Changed: ${changedDays.map(label).join(", ")}`}>
            Unsaved changes
          </span>
          <button className="sched-undo" onClick={() => { setSchedule(loaded); setEditing(null); }} disabled={reading}>Undo</button>
          <button className="sched-write" onClick={write} disabled={status.kind === "busy"}>
            Save
          </button>
        </div>
      )}

      {which && sheet === "versions" && (
        <VersionsSheet
          getHass={getHass}
          which={which}
          noun={noun}
          current={schedule}
          onRestore={(v, when) => load(v.schedule, `Restored the version from ${when}`)}
          onClose={() => setSheet(null)}
        />
      )}
      {preheat && sheet === "preheat" && <PreheatSheet control={preheat} onClose={() => setSheet(null)} />}
      {which && sheet === "profiles" && (
        <ProfilesSheet
          getHass={getHass}
          which={which}
          current={schedule}
          onApply={(p) => load(p.schedule, `Applied ${p.name}`)}
          onClose={() => setSheet(null)}
        />
      )}

      {editing != null && transitions[editing] && (
        <SlotSheet
          slot={transitions[editing]}
          dayName={day[0].toUpperCase() + day.slice(1)}
          isWater={isWater}
          limits={limits}
          canDelete
          onChange={(next) => updateDay(transitions.map((x, j) => (j === editing ? next : x)))}
          onDelete={() => { updateDay(transitions.filter((_, j) => j !== editing)); setEditing(null); }}
          onClose={() => setEditing(null)}
        />
      )}
    </div>
  );
}

function nextFreeTime(ts: Transition[], start: number) {
  const used = new Set(ts.map((t) => toMin(t.time)));
  let m = Math.min(start, 23 * 60 + 30);
  while (used.has(m) && m < 1439) m += 15;
  return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
}

/** Soft amber for cooler setpoints through to deep orange-red for warmer; schedule "off" (1°C) is neutral. */
export function heatColor(setpoint: number, range: { lo: number; hi: number }, limits: Limits) {
  if (setpoint <= limits.heat_min) return "var(--hl-off-fill)";
  const f = Math.min(1, Math.max(0, (setpoint - range.lo) / Math.max(1, range.hi - range.lo)));
  return `hsl(${Math.round(42 - 34 * f)} ${Math.round(88 + 4 * f)}% ${Math.round(64 - 14 * f)}%)`;
}

/** Edit one time slot: when it starts, and the temperature (or on/off for hot water). Changes apply as you go. */
function SlotSheet({
  slot,
  dayName,
  isWater,
  limits,
  canDelete,
  onChange,
  onDelete,
  onClose,
}: {
  slot: Transition;
  dayName: string;
  isWater: boolean;
  limits: Limits;
  canDelete: boolean;
  onChange: (t: Transition) => void;
  onDelete: () => void;
  onClose: () => void;
}) {
  useBack(true, onClose);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  const off = isWater ? slot.setpoint < limits.water_on : offSetpoint(slot.setpoint, limits);
  const clamp = (t: number) => Math.min(limits.heat_max, Math.max(5, Math.round(t * 2) / 2));
  const warm = off ? 20 : slot.setpoint;

  return (
    <div className="sheet-backdrop" onClick={onClose}>
      <div className="sheet heat" role="dialog" aria-modal="true" aria-label={`Edit ${dayName} at ${slot.time}`} onClick={(e) => e.stopPropagation()}>
        <span className="sheet-handle" />
        <div className="sheet-title">
          <h2>{slot.time}</h2>
          <span className="muted">{dayName}</span>
        </div>

        <div className="sheet-field">
          <span className="sheet-label">Starts at</span>
          <input className="sheet-time" type="time" value={slot.time} onChange={(e) => e.target.value && onChange({ ...slot, time: e.target.value })} />
        </div>

        <div className="sheet-field">
          <span className="sheet-label">{isWater ? "Hot water" : "Heating"}</span>
          <div className="sheet-lengths">
            <button className={!off ? "on" : ""} onClick={() => onChange({ ...slot, setpoint: isWater ? limits.water_on : warm })}>
              {isWater ? "On" : "Heat to"}
            </button>
            <button className={off ? "on" : ""} onClick={() => onChange({ ...slot, setpoint: isWater ? limits.water_off : limits.frost ?? limits.heat_min })}>
              Off
            </button>
          </div>
        </div>

        {!isWater && !off && (
          <div className="sheet-field">
            <span className="sheet-label">Temperature</span>
            <div className="sheet-temp">
              <button className="round sheet-step" onClick={() => onChange({ ...slot, setpoint: clamp(slot.setpoint - 0.5) })} aria-label="Lower"><Icon name="minus" /></button>
              <span className="sheet-temp-value">{slot.setpoint.toFixed(1)}°</span>
              <button className="round sheet-step" onClick={() => onChange({ ...slot, setpoint: clamp(slot.setpoint + 0.5) })} aria-label="Raise"><Icon name="plus" /></button>
            </div>
          </div>
        )}
        {!isWater && off && (
          <p className="muted small sheet-note">
            {limits.frost != null
              ? `Off holds the room at frost protection, ${limits.frost}° (a Hive valve can't switch off). Change it in Settings → Frost protection.`
              : "Off means the thermostat only keeps the house above its frost protection temperature."}
          </p>
        )}

        <button className="sheet-go" onClick={onClose}>Done</button>
        {canDelete && (
          <button className="ghost sheet-cancel danger-text" onClick={onDelete}>
            <Icon name="delete-outline" /> Remove this time
          </button>
        )}
      </div>
    </div>
  );
}

/** An "off" slot: the heating's 1° (or anything at or below the minimum), or the valves' frost protection temperature. */
function offSetpoint(setpoint: number, limits: Limits): boolean {
  return setpoint <= limits.heat_min || (limits.frost != null && setpoint === limits.frost);
}
