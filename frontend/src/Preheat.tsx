import { useState } from "react";
import { useSender, type Result } from "./api";
import { Icon } from "./Icon";
import { errorText, type Device, type Hass, type PreheatInfo, type Room } from "./types";

const LEADS = [60, 90, 120, 180];

/**
 * Pre-heat on the heating Control tab: start early so it's warm at the scheduled time.
 * Learns how fast the house warms up from the recorder; off by default.
 */
export function PreheatCard({ getHass, device, info }: { getHass: () => Hass; device: Device; info: PreheatInfo }) {
  const { busy, result, send } = useSender(getHass, device.entry_id, "heat");
  return <PreheatBody info={info} busy={busy} result={result} send={(msg, done) => send({ type: "hive_local/preheat", ...msg }, done)} />;
}

/**
 * The same for a room on its valves' schedule (its page's Control tab): its valves go to the
 * coming temperature early, and the boiler is asked for heat.
 */
export function RoomPreheatCard({ getHass, room }: { getHass: () => Hass; room: Room }) {
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<Result>(null);
  if (!room.preheat) return null;
  const send = async (msg: Record<string, unknown>, done: string) => {
    setBusy(true);
    try {
      await getHass().callWS({ type: "hive_local/rooms/preheat", room_id: room.id, ...msg });
      setResult({ kind: "ok", text: done });
    } catch (e) {
      setResult({ kind: "error", text: errorText(e) });
    } finally {
      setBusy(false);
    }
  };
  return <PreheatBody info={room.preheat} busy={busy} result={result} send={send} room={room} />;
}

function PreheatBody({
  info,
  busy,
  result,
  send,
  room,
}: {
  info: PreheatInfo;
  busy: boolean;
  result: Result;
  send: (msg: Record<string, unknown>, done: string) => void;
  room?: Room;
}) {
  const what = room ? "this room" : "your home";
  const leads = [...new Set([...LEADS, info.max_lead])].sort((a, b) => a - b);

  let line: string;
  const offSchedule = room && room.mode !== "schedule";
  if (!info.enabled)
    line = room
      ? "Warm the room up early, so it's there by the time its valves' schedule says."
      : "Start heating early, so it's warm by the time the schedule says.";
  else if (info.active_for) line = `Pre-heating now${info.setpoint != null ? ` to ${info.setpoint}°` : ""}, for ${info.active_for}.`;
  else if (offSchedule) line = "Only while the room is on Schedule (its valves' own schedule).";
  else if (info.rate == null && info.rate_known === false) line = `Working out how fast ${what} warms up…`;
  else if (info.rate == null)
    line = `Still learning how fast ${what} warms up (${info.warmups} of ${info.warmups_needed} warm-ups seen).`;
  else if (!info.schedule_known)
    line = room ? "Reading the valves' schedule (open the Schedule tab, or press a valve's dial to wake it)…" : "Reading the heating schedule…";
  else if (info.next?.skipped)
    line = `Not pre-heating for ${info.next.at}: it was stopped early. Turn pre-heat off and on to start it again.`;
  else if (info.next) line = `Next: starts ${info.next.start} to reach ${info.next.setpoint}° by ${info.next.at}.`;
  else line = "Nothing to pre-heat for yet.";

  return (
    <section className="card preheat">
      <div className="target-row">
        <div className="device-row">
          <span className="device-icon"><Icon name="sun-clock" /></span>
          <div className="target-text">
            <span className="target-label">Pre-heat</span>
            <span className="muted small">{line}</span>
          </div>
        </div>
        <div className="segmented" role="radiogroup" aria-label="Pre-heat">
          {[true, false].map((on) => (
            <button
              key={String(on)}
              role="radio"
              aria-checked={info.enabled === on}
              className={info.enabled === on ? "on" : ""}
              disabled={busy}
              onClick={() => send({ enabled: on }, on ? "Pre-heat on" : "Pre-heat off")}
            >
              {on ? "On" : "Off"}
            </button>
          ))}
        </div>
      </div>
      {info.enabled && (
        <div className="target-row">
          <div className="target-text">
            <span>Start at most</span>
            <span className="muted small">
              {info.rate != null ? `${room ? "This room" : "Your home"} warms about ${info.rate.toFixed(1)}° an hour` : "Before the scheduled time"}
            </span>
          </div>
          <div className="segmented" role="radiogroup" aria-label="Start at most">
            {leads.map((m) => (
              <button
                key={m}
                role="radio"
                aria-checked={info.max_lead === m}
                className={info.max_lead === m ? "on" : ""}
                disabled={busy}
                onClick={() => send({ max_lead: m }, "Saved")}
              >
                {m % 60 ? `${m / 60} h`.replace(".5 h", "½ h") : `${m / 60} h`}
              </button>
            ))}
          </div>
        </div>
      )}
      {room && info.active_for && (
        <div className="room-sheet-actions">
          <button className="ghost" disabled={busy} onClick={() => send({ stop: true }, "Stopped")}>
            <span className="stop-square" /> Stop pre-heating
          </button>
        </div>
      )}
      {result?.kind === "error" && <div className="status error">{result.text}</div>}
    </section>
  );
}
