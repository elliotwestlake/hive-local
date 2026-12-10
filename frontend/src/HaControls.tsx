import type { ReactNode } from "react";
import { Icon } from "./Icon";

/**
 * The pieces of a device or room page (Elliot, 2026-12-10, "coloured top", option 4 of six): a
 * coloured band with the reading big in it (orange while it heats, grey otherwise), a card of
 * controls overlapping it (Target − / +, Schedule / Manual / Off, Boost), then sections with a
 * small heading each (Schedule, History, and a room's valves and set-up). In HA's theme variables.
 */

/** The coloured band at the top of the page: the reading and what it's doing. */
export function PageHeader({ value, unit = "°", status, icon, hot = false }: { value: string; unit?: string | null; status: ReactNode; icon?: string; hot?: boolean }) {
  return (
    <div className={`page-hero ${hot ? "hot" : ""}`}>
      <span className="page-reading">
        {value}
        {unit && <span>{unit}</span>}
      </span>
      <span className="page-status">
        {icon && <Icon name={icon} />}
        {status}
      </span>
    </div>
  );
}

/** The controls' card, pulled up over the coloured band. */
export function ControlCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`card hero-over ${className}`}>{children}</section>;
}

/** Target − value + as a line of the controls' card. */
export function TargetLine({ label, value, disabled, pending, onStep, step = 0.5 }: { label: ReactNode; value: string; disabled: boolean; pending: boolean; onStep: (delta: number) => void; step?: number }) {
  return (
    <div className={`hero-target ${disabled ? "off" : ""}`}>
      <span className="hero-target-label">{label}</span>
      <span className="hero-tg">
        <button type="button" className="hero-pm" disabled={disabled} onClick={() => onStep(-step)} aria-label="Lower the target">
          <Icon name="minus" />
        </button>
        <b className={pending ? "pending" : ""}>{value}</b>
        <button type="button" className="hero-pm" disabled={disabled} onClick={() => onStep(step)} aria-label="Raise the target">
          <Icon name="plus" />
        </button>
      </span>
    </div>
  );
}

/** Schedule / Manual / Off as one segmented switch; none is chosen while boosting. */
export function ModeSegment<T extends string>({ label, options, value, onPick, disabled }: { label: string; options: { id: T; label: string }[]; value: T | null; onPick: (id: T) => void; disabled?: boolean }) {
  return (
    <div className="segmented full hero-seg" role="radiogroup" aria-label={label}>
      {options.map((m) => (
        <button key={m.id} type="button" role="radio" aria-checked={value === m.id} className={value === m.id ? "on" : ""} disabled={disabled} onClick={() => value !== m.id && onPick(m.id)}>
          {m.label}
        </button>
      ))}
    </div>
  );
}

/** The wide Boost button: orange-tinted, solid while it runs, with what's left. */
export function BoostButton({ icon, label, on, disabled, onClick }: { icon: string; label: ReactNode; on: boolean; disabled?: boolean; onClick: () => void }) {
  return (
    <button type="button" className={`hero-boost ${on ? "on" : ""}`} disabled={disabled} onClick={onClick}>
      <Icon name={icon} /> {label}
    </button>
  );
}

/** A section of the page: a small heading, something on its right (Edit ›), then its card. */
export function PageSection({ title, action, onAction, children, className = "" }: { title: string; action?: string; onAction?: () => void; children: ReactNode; className?: string }) {
  return (
    <section className={`page-sec ${className}`}>
      <h3>
        <span>{title}</span>
        {action && onAction && (
          <button type="button" className="page-sec-act" aria-label={`${action} ${title.toLowerCase()}`} onClick={onAction}>
            {action} <Icon name="chevron-right" />
          </button>
        )}
      </h3>
      {children}
    </section>
  );
}
