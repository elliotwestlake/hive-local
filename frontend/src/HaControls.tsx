import { useEffect, type ReactNode } from "react";
import { useBack } from "./back";
import { Icon } from "./Icon";

/**
 * The pieces of a device or room page (Elliot, 2026-12-08, option 5 of six: "settings-style
 * rows"): the big reading on the page, then plain grouped rows like Home Assistant's Settings
 * (Target, Mode, Boost, then Schedule, Pre-heat, History). In HA's theme variables.
 */

/** The big reading at the top of the page and what it's doing. */
export function PageHeader({ value, unit = "°", status, icon, hot = false }: { value: string; unit?: string | null; status: ReactNode; icon?: string; hot?: boolean }) {
  return (
    <div className="page-header">
      <span className="page-reading">
        {value}
        {unit && <span>{unit}</span>}
      </span>
      <span className={`page-status ${hot ? "hot" : ""}`}>
        {icon && <Icon name={icon} />}
        {status}
      </span>
    </div>
  );
}

/** A row: an icon, the title, what it's set to, and a chevron when it opens something. */
export function ListRow({
  icon,
  title,
  value,
  valueClass = "",
  onClick,
  disabled,
  tooltip,
  children,
  right,
}: {
  icon: string;
  title: ReactNode;
  value?: ReactNode;
  valueClass?: string;
  onClick?: () => void;
  disabled?: boolean;
  tooltip?: string;
  /** Under the row, inside it (a strip). */
  children?: ReactNode;
  /** In place of the value and chevron (a − / + control). */
  right?: ReactNode;
}) {
  const body = (
    <>
      <span className="lrow-line">
        <Icon name={icon} />
        <span className="lrow-title">{title}</span>
        {right ?? (
          <>
            {value != null && <span className={`lrow-value ${valueClass}`}>{value}</span>}
            {onClick && <Icon name="chevron-right" className="lrow-chev" />}
          </>
        )}
      </span>
      {children}
    </>
  );
  return onClick ? (
    <button type="button" className="lrow" onClick={onClick} disabled={disabled} title={tooltip}>
      {body}
    </button>
  ) : (
    <div className="lrow" title={tooltip}>
      {body}
    </div>
  );
}

/** − value + inside a row. */
export function RowStepper({ value, disabled, pending, onStep, step = 0.5 }: { value: string; disabled: boolean; pending: boolean; onStep: (delta: number) => void; step?: number }) {
  return (
    <span className={`row-step ${disabled ? "off" : ""}`}>
      <button type="button" disabled={disabled} onClick={() => onStep(-step)} aria-label="Lower the target">
        <Icon name="minus" />
      </button>
      <b className={pending ? "pending" : ""}>{value}</b>
      <button type="button" disabled={disabled} onClick={() => onStep(step)} aria-label="Raise the target">
        <Icon name="plus" />
      </button>
    </span>
  );
}

export type ModeOption<T extends string> = { id: T; label: string; icon: string; sub?: string };

/** Pick a mode: a sheet of rows, the chosen one ticked. Tapping one picks it and closes. */
export function ModeSheet<T extends string>({ title, options, value, onPick, onClose }: { title: string; options: ModeOption<T>[]; value: T | null; onPick: (id: T) => void; onClose: () => void }) {
  useBack(true, onClose);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  return (
    <div className="sheet-backdrop" onClick={onClose}>
      <div className="sheet heat" role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.stopPropagation()}>
        <span className="sheet-handle" />
        <div className="sheet-title">
          <h2>{title}</h2>
        </div>
        <div className="mode-list" role="radiogroup" aria-label={title}>
          {options.map((m) => (
            <button
              key={m.id}
              type="button"
              role="radio"
              aria-checked={value === m.id}
              className={`mode-opt ${value === m.id ? "on" : ""}`}
              onClick={() => {
                if (value !== m.id) onPick(m.id);
                onClose();
              }}
            >
              <Icon name={m.icon} />
              <span className="mode-opt-text">
                <span>{m.label}</span>
                {m.sub && <span className="muted small">{m.sub}</span>}
              </span>
              {value === m.id && <Icon name="check" className="mode-check" />}
            </button>
          ))}
        </div>
        <button className="ghost sheet-cancel" onClick={onClose}>Cancel</button>
      </div>
    </div>
  );
}
