import { useEffect, useState } from "react";
import { Icon } from "./Icon";
import { clock, leadMinutes } from "./Preheat";
import { DAYS, type Hass, type Limits, type PreheatInfo, type Schedule, type Stats, type Transition } from "./types";

const toMin = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
};

/** A card on a device or room page that opens the full view when tapped. */
function SummaryCard({ title, value, onOpen, children }: { title: string; value: React.ReactNode; onOpen: () => void; children?: React.ReactNode }) {
  return (
    <button type="button" className="card sum-card" onClick={onOpen}>
      <span className="sum-head">
        <span className="sum-title">{title}</span>
        <span className="sum-value muted">{value}</span>
        <Icon name="chevron-right" />
      </span>
      {children}
    </button>
  );
}

/**
 * Today's schedule as a strip, from the last one read or saved (the schedule library), so
 * opening the page never wakes the receiver or the valves. Tapping it opens the editor.
 */
export function ScheduleSummary({
  getHass,
  which,
  water = false,
  limits,
  frost,
  inUse,
  preheat,
  current,
  onOpen,
}: {
  getHass: () => Hass;
  /** `{entry_id, channel}` for a receiver, `{room_id}` for a room's valves. */
  which: Record<string, string>;
  water?: boolean;
  limits: Limits;
  /** Rooms: their "off" is the frost protection temperature. */
  frost?: number | null;
  /** Whether the schedule is being followed now (the mode). */
  inUse: boolean;
  /** Heating and rooms: shown as a striped lead-in before the rise it warms up for. */
  preheat?: PreheatInfo;
  /** The temperature now, to estimate when the next pre-heat starts. */
  current?: number | null;
  onOpen: () => void;
}) {
  const [schedule, setSchedule] = useState<Schedule | null | undefined>(undefined);
  const whichKey = JSON.stringify(which);
  useEffect(() => {
    let live = true;
    getHass()
      .callWS<{ versions: { schedule: Schedule }[] }>({ type: "hive_local/schedules", ...which })
      .then((r) => live && setSchedule(r.versions[0]?.schedule ?? null))
      .catch(() => live && setSchedule(null));
    return () => {
      live = false;
    };
  }, [getHass, whichKey]);

  const now = new Date();
  const d = (now.getDay() + 6) % 7;
  const nowMin = now.getHours() * 60 + now.getMinutes();
  const sorted = (day: (typeof DAYS)[number]) => [...(schedule?.[day] ?? [])].sort((a, b) => toMin(a.time) - toMin(b.time));
  const today = sorted(DAYS[d]);
  const tomorrow = sorted(DAYS[(d + 1) % 7]);
  const yesterday = sorted(DAYS[(d + 6) % 7]);
  const isOff = (sp: number) =>
    water ? sp < limits.water_on : sp <= limits.heat_min || (frost != null && (sp === frost || sp <= 5));
  const label = (t: Transition) => (isOff(t.setpoint) ? "off" : water ? "on" : `${t.setpoint}°`);
  const warm = today.map((t) => t.setpoint).filter((sp) => !isOff(sp));
  const range = { lo: Math.min(...warm, 99), hi: Math.max(...warm, 0) };
  // Warmer is a stronger orange, as in the chosen design; off is the grey track.
  const color = (sp: number) =>
    isOff(sp)
      ? "var(--hl-off-fill)"
      : water || range.hi <= range.lo
        ? "var(--hl-brand)"
        : `color-mix(in srgb, var(--hl-brand) ${Math.round(45 + (55 * (sp - range.lo)) / (range.hi - range.lo))}%, var(--card-background-color))`;

  const start = yesterday.at(-1)?.setpoint ?? today.at(-1)?.setpoint;
  const marks = [...(start != null ? [{ from: 0, sp: start }] : []), ...today.map((t) => ({ from: toMin(t.time), sp: t.setpoint }))];
  const next = today.find((t) => toMin(t.time) > nowMin);
  const value =
    schedule === undefined
      ? ""
      : !today.length
        ? schedule
          ? "Nothing today"
          : "Not read yet"
        : next
            ? `Next: ${label(next)} at ${next.time}`
            : tomorrow[0]
              ? `Next: ${label(tomorrow[0])} at ${tomorrow[0].time} tomorrow`
              : "";

  // Pre-heat: the running one, else the one planned, else an estimate for the next rise today.
  let pre: { from: number | null; to: number; on: boolean; text: string } | null = null;
  if (preheat?.enabled && inUse && !water) {
    const nx = preheat.next;
    if (preheat.active_for) {
      const start = nx && nx.at === preheat.active_for ? nx.start : null;
      pre = { from: start ? toMin(start) : nowMin, to: toMin(preheat.active_for), on: true, text: start ? `Pre-heating since ${start}, ready ${preheat.active_for}` : `Pre-heating, ready ${preheat.active_for}` };
    } else if (nx?.skipped) pre = { from: null, to: toMin(nx.at), on: false, text: `Pre-heat skipped for ${nx.at}` };
    else if (nx) pre = { from: toMin(nx.start), to: toMin(nx.at), on: false, text: `Pre-heat from ${nx.start}, ready by ${nx.at}` };
    else if (next && preheat.rate != null) {
      const i = today.indexOf(next);
      const before = i > 0 ? today[i - 1].setpoint : start;
      const lead = !isOff(next.setpoint) && before != null && (isOff(before) || next.setpoint > before) ? leadMinutes(preheat, next.setpoint, current) : null;
      if (lead != null) pre = { from: toMin(next.time) - lead, to: toMin(next.time), on: false, text: `Pre-heat from about ${clock(toMin(next.time) - lead)}, ready by ${next.time}` };
    } else if (preheat.rate == null) pre = { from: null, to: 0, on: false, text: "Pre-heat is learning how fast it warms up" };
    if (pre?.from != null && (pre.to <= pre.from || pre.to > 1440)) pre.from = null; // runs past midnight: just the line
  }

  return (
    <SummaryCard title="Schedule" value={value} onOpen={onOpen}>
      {today.length > 0 && (
        <span className="sum-strip-wrap">
          <span className={`sum-strip ${inUse ? "" : "idle"}`}>
            {marks.map((m, i) => {
              const end = marks[i + 1]?.from ?? 1440;
              return end > m.from ? <i key={i} style={{ flexGrow: end - m.from, background: color(m.sp) }} title={`${String(Math.floor(m.from / 60)).padStart(2, "0")}:${String(m.from % 60).padStart(2, "0")}`} /> : null;
            })}
            {pre?.from != null && <b className={`sum-pre ${pre.on ? "on" : ""}`} style={{ left: `${(Math.max(0, pre.from) / 1440) * 100}%`, width: `${((pre.to - Math.max(0, pre.from)) / 1440) * 100}%` }} />}
            <em style={{ left: `${(nowMin / 1440) * 100}%` }} />
          </span>
          <span className="sum-ticks muted">
            <span>00</span>
            <span>06</span>
            <span>12</span>
            <span>18</span>
            <span>24</span>
          </span>
        </span>
      )}
      {pre && today.length > 0 && (
        <span className={`sum-preline ${pre.on ? "on" : ""}`}>
          <Icon name="sun-clock" />
          <span>{pre.text}</span>
        </span>
      )}
      {schedule === null && <span className="muted small sum-note">Open it to read it from the {"room_id" in which ? "valves" : "receiver"}.</span>}
    </SummaryCard>
  );
}

/** The last 7 days' heating (or hot water on) as small bars; tapping it opens the history. */
export function HistorySummary({ getHass, query, onOpen }: { getHass: () => Hass; query: Record<string, string>; water?: boolean; onOpen: () => void }) {
  const [stats, setStats] = useState<Stats | null>(null);
  const [error, setError] = useState(false);
  const queryKey = JSON.stringify(query);
  useEffect(() => {
    let live = true;
    getHass()
      .callWS<Stats>({ ...query, days: 7 })
      .then((s) => live && setStats(s))
      .catch(() => live && setError(true));
    return () => {
      live = false;
    };
  }, [getHass, queryKey]);

  const days = stats?.days ?? [];
  const most = Math.max(1, ...days.map((x) => x.heating_minutes ?? 0));
  const value = error ? "Not available" : !stats ? "" : !stats.has_data ? "Nothing yet" : `${stats.heating_minutes < 60 ? `${Math.round(stats.heating_minutes)} min` : `${Math.round(stats.heating_minutes / 60)} h`} this week`;
  return (
    <SummaryCard title="History" value={value} onOpen={onOpen}>
      {stats?.has_data && (
        <span className="sum-bars" aria-hidden="true">
          {days.map((x, i) => (
            <i key={x.start} className={i === days.length - 1 ? "on" : ""} style={{ height: `${Math.max(4, ((x.heating_minutes ?? 0) / most) * 100)}%` }} />
          ))}
        </span>
      )}
    </SummaryCard>
  );
}
