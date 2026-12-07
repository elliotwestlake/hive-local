import { useEffect, useState } from "react";
import { useBack } from "./back";
import { Icon } from "./Icon";
import { errorText, type Hass, type PreheatInfo } from "./types";

const LEADS = [60, 90, 120, 180];
/** As in preheat.py: the lead is the climb at the learned rate plus this, and a smaller rise isn't worth it. */
const MARGIN_MINUTES = 10;
const MIN_RISE = 0.5;

type Send = (msg: Record<string, unknown>) => Promise<void>;

/** Pre-heat as the schedule shows it: its settings, how to change them, and what the room is at now. */
export type PreheatControl = {
  info: PreheatInfo;
  /** The temperature now, for estimating when each rise starts warming. */
  current: number | null | undefined;
  send: Send;
  busy: boolean;
  error: string;
  room?: boolean;
};

/** `hive_local/preheat` for a receiver's heating, or `rooms/preheat` for a room. */
export function usePreheatSender(getHass: () => Hass, target: { entry_id: string } | { room_id: string }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const send: Send = async (msg) => {
    setBusy(true);
    try {
      await getHass().callWS({ type: "room_id" in target ? "hive_local/rooms/preheat" : "hive_local/preheat", ...target, ...msg });
      setError("");
    } catch (e) {
      setError(errorText(e));
    } finally {
      setBusy(false);
    }
  };
  return { busy, error, send };
}

/**
 * Minutes before a rise to `setpoint` that pre-heat would start, from `from` (°), at the learned
 * rate: an estimate (the real plan uses the temperature when it gets near). Null when it wouldn't.
 */
export function leadMinutes(info: PreheatInfo | undefined, setpoint: number, from: number | null | undefined): number | null {
  if (!info?.enabled || info.rate == null || info.rate <= 0 || from == null) return null;
  if (setpoint - from < MIN_RISE) return null;
  return Math.min(info.max_lead, Math.ceil(((setpoint - from) / info.rate) * 60) + MARGIN_MINUTES);
}

export const clock = (m: number) => {
  const x = ((m % 1440) + 1440) % 1440;
  return `${String(Math.floor(x / 60)).padStart(2, "0")}:${String(x % 60).padStart(2, "0")}`;
};

/** The pre-heat settings at the top of the schedule: the switch, and how early it may start. */
export function PreheatSettings({ control }: { control: PreheatControl }) {
  const { info, busy, send, error, room } = control;
  const leads = [...new Set([...LEADS, info.max_lead])].sort((a, b) => a - b);
  const what = room ? "this room" : "your home";
  let line: string;
  if (!info.enabled) line = "Off";
  else if (info.rate == null && info.rate_known === false) line = `Working out how fast ${what} warms up…`;
  else if (info.rate == null) line = `Learning how fast ${what} warms up (${info.warmups} of ${info.warmups_needed})`;
  else line = `${room ? "This room" : "Your home"} warms about ${info.rate.toFixed(1)}° an hour`;
  return (
    <div className="ed-group preheat-set">
      <button type="button" role="switch" aria-checked={info.enabled} className="ed-row" disabled={busy} onClick={() => send({ enabled: !info.enabled })}>
        <span className="ed-icon"><Icon name="sun-clock" /></span>
        <span className="ed-text">
          <span>Pre-heat</span>
          <span className="muted small">{line}</span>
        </span>
        <span className={`hl-switch ${info.enabled ? "on" : ""}`} aria-hidden="true"><span /></span>
      </button>
      {info.enabled && (
        <div className="ed-row preheat-lead">
          <span className="ed-text"><span>Start at most</span></span>
          <span className="preheat-chips" role="radiogroup" aria-label="Start at most">
            {leads.map((m) => (
              <button key={m} type="button" role="radio" aria-checked={info.max_lead === m} className={info.max_lead === m ? "on" : ""} disabled={busy} onClick={() => send({ max_lead: m })}>
                {m % 60 ? `${Math.floor(m / 60) || ""}½ h` : `${m / 60} h`}
              </button>
            ))}
          </span>
        </div>
      )}
      {error && <div className="status error">{error}</div>}
    </div>
  );
}

/** The pre-heat chip's words: off, learning, or how early it may start. */
export function preheatChip(info: PreheatInfo): string {
  if (!info.enabled) return "Pre-heat off";
  if (info.active_for) return "Pre-heating";
  if (info.rate == null) return "Pre-heat · learning";
  return `Pre-heat · ${info.max_lead % 60 ? `${Math.floor(info.max_lead / 60) || ""}½ h` : `${info.max_lead / 60} h`}`;
}

/** The pre-heat chip's sheet: the switch and how early, the same for heating and rooms. */
export function PreheatSheet({ control, onClose }: { control: PreheatControl; onClose: () => void }) {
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
          <span className="muted">Start early, so it's warm at each time</span>
        </div>
        <PreheatSettings control={control} />
        <button className="ghost sheet-cancel" onClick={onClose}>Done</button>
      </div>
    </div>
  );
}
