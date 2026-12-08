import type { ReactNode } from "react";
import { Icon } from "./Icon";

/**
 * The pieces of a device or room page, after Home Assistant's own thermostat dialog and tile
 * card (Elliot, 2026-12-08, option B: "built from Home Assistant things"). Our own copies, in
 * HA's theme variables: HA's elements aren't a public API and aren't always loaded in a panel.
 */

/** A tile: the round icon (coloured while it's doing something), a name and its state. */
export function PageTile({ icon, name, state, on }: { icon: string; name: ReactNode; state: ReactNode; on: boolean }) {
  return (
    <section className="card page-tile">
      <span className={`tile-icon ${on ? "on" : ""}`}>
        <Icon name={icon} />
      </span>
      <div className="tile-text">
        <span className="tile-name">{name}</span>
        <span className="tile-state">{state}</span>
      </div>
    </section>
  );
}

/** The big number: what it's set to, with the reading underneath. */
export function BigValue({ label, value, unit = "°C", pending = false, muted = false, sub }: { label: string; value: string; unit?: string | null; pending?: boolean; muted?: boolean; sub?: ReactNode }) {
  return (
    <div className="big-value">
      <span className="big-label">{label}</span>
      <span className={`big-number ${pending ? "pending" : ""} ${muted ? "muted" : ""}`}>
        {value}
        {unit && <span className="big-unit">{unit}</span>}
      </span>
      {sub && <span className="big-sub">{sub}</span>}
    </div>
  );
}

/** − and + in one wide bar, like HA's number buttons. */
export function NumberButtons({ disabled, onStep, step = 0.5 }: { disabled: boolean; onStep: (delta: number) => void; step?: number }) {
  return (
    <div className="number-buttons">
      <button type="button" disabled={disabled} onClick={() => onStep(-step)} aria-label="Lower the target">
        <Icon name="minus" />
      </button>
      <button type="button" disabled={disabled} onClick={() => onStep(step)} aria-label="Raise the target">
        <Icon name="plus" />
      </button>
    </div>
  );
}

export type ModeOption<T extends string> = { id: T; label: string; icon: string };

/** Icon buttons in a group, one selected, like HA's mode control. */
export function ModeSelect<T extends string>({ options, value, disabled, onPick }: { options: ModeOption<T>[]; value: T | null; disabled?: boolean; onPick: (id: T) => void }) {
  return (
    <div className="mode-select" role="radiogroup" aria-label="Mode">
      {options.map((m) => (
        <button
          key={m.id}
          type="button"
          role="radio"
          aria-checked={value === m.id}
          className={value === m.id ? "on" : ""}
          disabled={disabled}
          onClick={() => value !== m.id && onPick(m.id)}
        >
          <Icon name={m.icon} />
          <span>{m.label}</span>
        </button>
      ))}
    </div>
  );
}

/** A preset, shown like HA's dropdown field: the icon, its name, what it's on now. Opens a sheet. */
export function PresetField({ icon, label, value, active, disabled, onClick }: { icon: string; label: string; value: string; active: boolean; disabled?: boolean; onClick: () => void }) {
  return (
    <button type="button" className={`preset-field ${active ? "on" : ""}`} disabled={disabled} onClick={onClick}>
      <Icon name={icon} />
      <span className="preset-label">{label}</span>
      <span className="preset-value">{value}</span>
      <Icon name="menu-down" />
    </button>
  );
}
