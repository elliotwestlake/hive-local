import { useEffect, useState } from "react";
import { useSender, type Result } from "./api";
import { useBack } from "./back";
import { Icon } from "./Icon";
import { errorText, type Device, type Hass, type PreheatInfo, type Room } from "./types";

const LEADS = [60, 90, 120, 180];

type Send = (msg: Record<string, unknown>, done: string) => void;

/**
 * Pre-heat as one line at the bottom of the heating's controls: what it's doing, and a switch
 * (Stop while it runs). Tapping the text opens a sheet with the detail and how early it may start.
 */
export function PreheatLine({ getHass, device, info }: { getHass: () => Hass; device: Device; info: PreheatInfo }) {
  const { busy, result, send } = useSender(getHass, device.entry_id, "heat");
  return (
    <PreheatRow
      info={info}
      busy={busy}
      result={result}
      send={(msg, done) => send({ type: "hive_local/preheat", ...msg }, done)}
      stop={() => send({ type: "hive_local/cancel_boost" }, "Stopped")}
    />
  );
}

/** The same for a room on its valves' schedule: its valves go to the coming temperature early. */
export function RoomPreheatLine({ getHass, room }: { getHass: () => Hass; room: Room }) {
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<Result>(null);
  if (!room.preheat) return null;
  const send: Send = async (msg, done) => {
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
  return <PreheatRow info={room.preheat} busy={busy} result={result} send={send} stop={() => send({ stop: true }, "Stopped")} room={room} />;
}

/** A few words for the line. */
function shortText(info: PreheatInfo, room?: Room): string {
  if (!info.enabled) return "Pre-heat is off";
  if (info.active_for) return `Pre-heating for ${info.active_for}`;
  if (room && room.mode !== "schedule") return "Pre-heat waits for Schedule";
  if (info.rate == null && info.rate_known === false) return "Pre-heat: working it out…";
  if (info.rate == null) return `Pre-heat: learning (${info.warmups} of ${info.warmups_needed})`;
  if (!info.schedule_known) return "Pre-heat: reading the schedule…";
  if (info.next?.skipped) return `Pre-heat skipped for ${info.next.at}`;
  if (info.next) return `Pre-heat starts ${info.next.start} for ${info.next.at}`;
  return "Nothing to pre-heat yet";
}

function PreheatRow({ info, busy, result, send, stop, room }: { info: PreheatInfo; busy: boolean; result: Result; send: Send; stop: () => void; room?: Room }) {
  const [open, setOpen] = useState(false);
  const running = !!info.active_for;
  return (
    <>
      <div className={`preheat-line ${running ? "on" : ""}`}>
        <button type="button" className="preheat-open" onClick={() => setOpen(true)} aria-label="Pre-heat settings">
          <Icon name="sun-clock" />
          <span className="preheat-text">{shortText(info, room)}</span>
          <Icon name="chevron-right" />
        </button>
        {running ? (
          <button type="button" className="ghost preheat-stop" disabled={busy} onClick={stop}>
            <span className="stop-square" /> Stop
          </button>
        ) : (
          <button type="button" role="switch" aria-checked={info.enabled} aria-label="Pre-heat" className="preheat-switch" disabled={busy} onClick={() => send({ enabled: !info.enabled }, info.enabled ? "Pre-heat off" : "Pre-heat on")}>
            <span className={`hl-switch ${info.enabled ? "on" : ""}`} aria-hidden="true"><span /></span>
          </button>
        )}
      </div>
      {result?.kind === "error" && <div className="status error">{result.text}</div>}
      {open && <PreheatSheet info={info} busy={busy} result={result} send={send} stop={stop} room={room} onClose={() => setOpen(false)} />}
    </>
  );
}

function PreheatSheet({ info, busy, result, send, stop, room, onClose }: { info: PreheatInfo; busy: boolean; result: Result; send: Send; stop: () => void; room?: Room; onClose: () => void }) {
  useBack(true, onClose);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  return (
    <div className="sheet-backdrop" onClick={onClose}>
      <div className="sheet heat" role="dialog" aria-modal="true" aria-label="Pre-heat" onClick={(e) => e.stopPropagation()}>
        <span className="sheet-handle" />
        <div className="sheet-title">
          <h2>Pre-heat</h2>
        </div>
        <PreheatBody info={info} busy={busy} result={result} send={send} room={room} />
        {info.active_for && (
          <button className="ghost" disabled={busy} onClick={stop}>
            <span className="stop-square" /> Stop pre-heating
          </button>
        )}
        <button className="ghost sheet-cancel" onClick={onClose}>Close</button>
      </div>
    </div>
  );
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
  send: Send;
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
    line = room ? "Reading the valves' schedule (open the schedule, or press a valve's dial to wake it)…" : "Reading the heating schedule…";
  else if (info.next?.skipped)
    line = `Not pre-heating for ${info.next.at}: it was stopped early. Turn pre-heat off and on to start it again.`;
  else if (info.next) line = `Next: starts ${info.next.start} to reach ${info.next.setpoint}° by ${info.next.at}.`;
  else line = "Nothing to pre-heat for yet.";

  return (
    <div className="preheat-body">
      <p className="muted small preheat-explain">{line}</p>
      <button type="button" role="switch" aria-checked={info.enabled} className="preheat-row" disabled={busy} onClick={() => send({ enabled: !info.enabled }, info.enabled ? "Pre-heat off" : "Pre-heat on")}>
        <span>Pre-heat</span>
        <span className={`hl-switch ${info.enabled ? "on" : ""}`} aria-hidden="true"><span /></span>
      </button>
      {info.enabled && (
        <div className="sheet-field">
          <span className="sheet-label">
            Start at most{" "}
            {info.rate != null ? `· ${room ? "this room" : "your home"} warms about ${info.rate.toFixed(1)}° an hour` : "before the scheduled time"}
          </span>
          <div className="sheet-lengths" role="radiogroup" aria-label="Start at most">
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
      {result?.kind === "error" && <div className="status error">{result.text}</div>}
    </div>
  );
}
