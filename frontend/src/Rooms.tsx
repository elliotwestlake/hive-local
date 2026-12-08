import { useEffect, useRef, useState, type ReactNode } from "react";
import { useBack } from "./back";
import { formatMinutes } from "./api";
import { Icon } from "./Icon";
import { ListRow, ModeSheet, RowStepper } from "./HaControls";
import { MODE_ICONS } from "./Overview";
import { errorText, type Candidate, type Hass, type Receiver, type Room, type RoomMode, type ValveInfo, type ValveState } from "./types";

const LOW_BATTERY = 20;
const fmt = (t: number | null) => (t == null ? "–" : `${t.toFixed(1)}°`);

function ValveRow({ valve, heating }: { valve: ValveState; heating: boolean }) {
  const battery = valve.battery == null ? null : Number(valve.battery);
  const low = battery != null && !Number.isNaN(battery) && battery <= LOW_BATTERY;
  return (
    <li className={`valve ${valve.available ? "" : "off"}`}>
      <Icon name={heating ? "fire" : "radiator"} className={heating ? "valve-icon heating" : "valve-icon"} />
      <span className="valve-name">{valve.name}</span>
      {valve.available ? (
        <span className="valve-temps">
          {fmt(valve.current_temperature)} <span className="muted">→ {fmt(valve.target)}</span>
        </span>
      ) : (
        <span className="chip">Unavailable</span>
      )}
      {battery != null && !Number.isNaN(battery) && (
        <span className={`battery ${low ? "low" : ""}`} title={low ? "Battery low" : "Battery"}>
          <Icon name={low ? "battery-alert-variant-outline" : "battery-outline"} /> {Math.round(battery)}%
        </span>
      )}
    </li>
  );
}

/** Whether the room's valves heat to its sensor's reading (null when it has no sensor). */
function sensorNote(room: Room): { text: string; warn: boolean } | null {
  if (!room.sensor || !room.external_sensor) return null;
  const n = room.valve_states.length;
  const names = (s: string) => room.valve_states.filter((v) => v.external_sensor === s).map((v) => v.name);
  if (room.external_sensor === "off") return { text: n === 1 ? "The valve uses its own sensor" : "The valves use their own sensors", warn: false };
  if (room.external_sensor === "using") return { text: n === 1 ? "The valve uses the room sensor" : "The valves use the room sensor", warn: false };
  if (room.external_sensor === "unsupported") return { text: n === 1 ? "This valve can't use the room sensor" : "These valves can't use the room sensor", warn: false };
  if (room.temperature_source !== "sensor") return { text: "Room sensor not responding: the valves use their own", warn: true };
  if (room.external_sensor === "partly") {
    const cant = names("unsupported");
    const using = names("using").length;
    return { text: `${using} of ${n} valves ${using === 1 ? "uses" : "use"} the room sensor${cant.length ? `; ${cant.join(", ")} can't` : ""}`, warn: false };
  }
  return { text: "Giving the valves the room temperature…", warn: false };
}

interface EditorProps {
  getHass: () => Hass;
  room?: Room;
  onDone: () => void;
  /** In a dialog (a sheet from the bottom on phones) rather than a card. */
  dialog?: boolean;
  /** On the room's page: no frame or Save, each change is saved as it's made. */
  inline?: boolean;
  /** Inline: the sub-page shown, kept by the room page (its back arrow and title follow it). */
  page?: EdPage | null;
  onPage?: (page: EdPage | null) => void;
  /** Inline: shown above the set-up rows on the first page (the room's controls). */
  before?: React.ReactNode;
}

/**
 * Valves as a compact list, the area matching the room's name first: a tick, the name with
 * its area (and the room it's already in), the reading and battery, and Find, which makes
 * the valve flash its light (when HA has an Identify button for it).
 */
/** Show a search box above the valves once there are more than this many. */
const SEARCH_FROM = 8;


function ValvePicker({ getHass, valves, info, roomName, thisRoom, chosen, onToggle }: { getHass: () => Hass; valves: Candidate[]; info: Map<string, ValveInfo>; roomName: string; thisRoom: string | null; chosen: Set<string>; onToggle: (id: string) => void }) {
  const [flashing, setFlashing] = useState<string | null>(null);
  const [note, setNote] = useState<{ kind: "ok" | "error"; text: string } | null>(null);
  const timer = useRef<number>();
  useEffect(() => () => window.clearTimeout(timer.current), []);
  // With a lot of valves, a search box filters by valve name or area.
  const [query, setQuery] = useState("");
  const searchable = valves.length > SEARCH_FROM;
  const q = query.trim().toLowerCase();
  const wanted = roomName.trim().toLowerCase();
  const inArea = (c: Candidate) => !!wanted && (c.area ?? "").toLowerCase() === wanted;
  const elsewhereOf = (c: Candidate) => {
    const room = info.get(c.entity_id)?.room;
    return room && room !== thisRoom ? room : null;
  };
  // Most likely first: chosen, this room's area, not in a room yet, then valves in other rooms. Ordered by
  // what was chosen when the editor opened, so ticking doesn't move rows about.
  const [initial] = useState(() => new Set(chosen));
  const rank = (c: Candidate) => (initial.has(c.entity_id) ? 0 : inArea(c) ? 1 : !elsewhereOf(c) ? 2 : 3);
  const sorted = [...valves].sort((a, b) => rank(a) - rank(b));
  // Every valve, likely ones first; the list scrolls inside itself after about 5 rows.
  const list = q ? sorted.filter((c) => c.name.toLowerCase().includes(q) || (c.area ?? "").toLowerCase().includes(q)) : sorted;

  const find = async (c: Candidate) => {
    setNote(null);
    setFlashing(c.entity_id);
    try {
      await getHass().callWS({ type: "hive_local/rooms/identify", entity_id: c.entity_id });
      setNote({ kind: "ok", text: `${c.name} is flashing its light.` });
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => {
        setFlashing(null);
        setNote(null);
      }, 10_000);
    } catch (e) {
      setFlashing(null);
      setNote({ kind: "error", text: errorText(e) });
    }
  };

  if (!valves.length) return null;
  return (
    <div className="valve-picker">
      {searchable && (
        <label className="valve-search">
          <Icon name="magnify" />
          <input type="search" value={query} placeholder="Search valves or areas" aria-label="Search valves or areas" onChange={(e) => setQuery(e.target.value)} />
          {query && (
            <button type="button" className="ghost round" aria-label="Clear the search" onClick={() => setQuery("")}>
              <Icon name="close" />
            </button>
          )}
        </label>
      )}
      {!list.length && q && <span className="muted small">No valves match "{query.trim()}".</span>}
      {list.length > 0 && <div className="valve-list">
        {list.map((c) => {
          const v = info.get(c.entity_id);
          const on = chosen.has(c.entity_id);
          const battery = v?.battery == null ? null : Number(v.battery);
          const hasBattery = battery != null && !Number.isNaN(battery);
          const low = hasBattery && battery <= LOW_BATTERY;
          const elsewhere = elsewhereOf(c);
          return (
            <div key={c.entity_id} className={`valve-pick ${on ? "on" : ""}`}>
              <button type="button" role="checkbox" aria-checked={on} className="valve-pick-main" onClick={() => onToggle(c.entity_id)}>
                <span className={`valve-check ${on ? "on" : ""}`} aria-hidden="true">{on && <Icon name="check" />}</span>
                <span className="valve-pick-text">
                  <span>{c.name}</span>
                  <span className="muted small">{[c.area ?? "No area", elsewhere ? `in ${elsewhere}` : null].filter(Boolean).join(" · ")}</span>
                </span>
                <span className="valve-pick-read small">
                  {v && !v.available ? (
                    "Not responding"
                  ) : (
                    <>
                      {v?.current_temperature != null ? `${v.current_temperature.toFixed(1)}°` : ""}
                      {hasBattery && <span className={low ? "warn" : ""}>{v?.current_temperature != null ? " · " : ""}{Math.round(battery)}%</span>}
                    </>
                  )}
                </span>
              </button>
              {v?.identify && (
                <button type="button" className={`valve-find ${flashing === c.entity_id ? "on" : ""}`} onClick={() => find(c)} disabled={flashing === c.entity_id} title="Find: flash its light" aria-label={`Find ${c.name}: flash its light`}>
                  <Icon name="lightbulb-on-outline" />
                </button>
              )}
            </div>
          );
        })}
      </div>}
      {note && <div className={`status ${note.kind} small`}>{note.text}</div>}
    </div>
  );
}

/** A card, or a dialog (a sheet from the bottom on phones). Top level, so typing doesn't remount the form. */
function EditorFrame({ dialog, label, onClose, children, className = "" }: { dialog: boolean; label: string; onClose: () => void; children: React.ReactNode; className?: string }) {
  if (!dialog) return <section className={`card room-editor ${className}`}>{children}</section>;
  return (
    <div className="sheet-backdrop" onClick={(e) => { e.stopPropagation(); onClose(); }}>
      <div className={`sheet room-sheet room-editor ${className}`} role="dialog" aria-modal="true" aria-label={label} onClick={(e) => e.stopPropagation()}>
        {!className && <span className="sheet-handle" />}
        {children}
      </div>
    </div>
  );
}

/** The room editor as a dialog: a sheet from the bottom on phones, centred on wide screens. */
export function RoomEditorDialog(props: Omit<EditorProps, "dialog">) {
  return <RoomEditor {...props} dialog />;
}

/** An on / off switch, drawn as a track and knob; the row it sits in is the button. */
function SwitchKnob({ on }: { on: boolean }) {
  return <span className={`hl-switch ${on ? "on" : ""}`} aria-hidden="true"><span /></span>;
}

/** A row that turns something on or off: a title, a short line, the switch. */
export function SwitchRow({ title, sub, on, onChange }: { title: string; sub?: React.ReactNode; on: boolean; onChange: (on: boolean) => void }) {
  return (
    <button type="button" role="switch" aria-checked={on} className="ed-row" onClick={() => onChange(!on)}>
      <span className="ed-text">
        <span>{title}</span>
        {sub && <span className="muted small">{sub}</span>}
      </span>
      <SwitchKnob on={on} />
    </button>
  );
}

/** A row on the editor's first page that opens a sub-page: an icon, a title, what's set now, a chevron. */
function NavRow({ icon, title, value, warn, onOpen }: { icon: string; title: string; value: React.ReactNode; warn?: boolean; onOpen: () => void }) {
  return (
    <button type="button" className="ed-row ed-nav" onClick={onOpen}>
      <span className="ed-icon"><Icon name={icon} /></span>
      <span className="ed-text"><span>{title}</span></span>
      <span className={`ed-value ${warn ? "warn" : ""}`}>{value}</span>
      <Icon name="chevron-right" className="ed-chev" />
    </button>
  );
}

/** A row in a pick-one list (a sensor, a receiver): a radio, a title and line, and something on the right. */
function RadioRow({ on, title, sub, right, onPick }: { on: boolean; title: string; sub?: string | null; right?: React.ReactNode; onPick: () => void }) {
  return (
    <div className={`valve-pick ${on ? "on" : ""}`}>
      <button type="button" role="radio" aria-checked={on} className="valve-pick-main" onClick={onPick}>
        <span className={`ed-radio ${on ? "on" : ""}`} aria-hidden="true" />
        <span className="valve-pick-text">
          <span>{title}</span>
          {sub && <span className="muted small">{sub}</span>}
        </span>
        {right != null && <span className="valve-pick-read small">{right}</span>}
      </button>
    </div>
  );
}

/** A section of the editor: a small heading (and a count), then its rows. */
function EdSection({ title, count, note, children }: { title?: string; count?: string | null; note?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="ed-section">
      {title && (
        <h3>
          {title}
          {count && <span className="valve-count">{count}</span>}
        </h3>
      )}
      {children}
      {note && <p className="ed-note muted small">{note}</p>}
    </section>
  );
}

/** A sensor's reading for the list: "20.4°", or nothing when it hasn't one. */
function reading(c: Candidate): string | null {
  const n = Number(c.state);
  if (c.state == null || c.state === "" || Number.isNaN(n)) return c.state === "unavailable" ? "Not responding" : null;
  return `${n.toFixed(1)}°`;
}

/** A window sensor's icon, by its device class and whether it's open now. */
function windowIcon(c: Candidate): string {
  const open = c.state === "on";
  if (c.device_class === "door") return open ? "door-open" : "door-closed";
  if (c.device_class === "garage_door") return open ? "garage-open" : "garage";
  return open ? "window-open-variant" : "window-closed-variant";
}

function windowState(c: Candidate): { text: string; warn?: boolean } | null {
  if (c.state === "on") return { text: "Open", warn: true };
  if (c.state === "off") return { text: "Closed" };
  if (c.state === "unavailable" || c.state === "unknown") return { text: "Not responding" };
  return null;
}

/**
 * Open windows (#9), the editor's page: a switch whose line says how the room will tell (sensors,
 * the valves, or a sharp drop), then, while it's on, the window and door sensors with their state
 * now: those chosen or in an area matching the room's name first, the rest under "Other areas".
 */
function WindowPage({
  candidates,
  chosen,
  onToggle,
  enabled,
  onEnabled,
  method,
  roomName,
}: {
  candidates: Candidate[];
  chosen: Set<string>;
  onToggle: (id: string) => void;
  enabled: boolean;
  onEnabled: (on: boolean) => void;
  method: Room["window_method"];
  roomName: string;
}) {
  const room = roomName.trim().toLowerCase();
  // Ordered by what was chosen when the page opened, so ticking doesn't move rows about.
  const [initial] = useState(() => new Set(chosen));
  const near = (c: Candidate) => initial.has(c.entity_id) || (!!room && c.area?.toLowerCase() === room);
  const here = candidates.filter(near);
  const others = candidates.filter((c) => !near(c));
  const row = (c: Candidate) => {
    const on = chosen.has(c.entity_id);
    const st = windowState(c);
    return (
      <div key={c.entity_id} className={`valve-pick ${on ? "on" : ""}`}>
        <button type="button" role="checkbox" aria-checked={on} className="valve-pick-main" onClick={() => onToggle(c.entity_id)}>
          <span className={`valve-check ${on ? "on" : ""}`} aria-hidden="true">{on && <Icon name="check" />}</span>
          <span className="valve-pick-text">
            <span>{c.name}</span>
            <span className="muted small">{c.area ?? "No area"}</span>
          </span>
          {st && (
            <span className={`window-state small ${c.state === "on" ? "open" : ""}`}>
              <Icon name={windowIcon(c)} /> {st.text}
            </span>
          )}
        </button>
      </div>
    );
  };
  return (
    <>
      <EdSection>
        <div className="ed-group">
          <SwitchRow title="Turn the valves down" sub={windowHow(enabled, chosen.size, method)} on={enabled} onChange={onEnabled} />
        </div>
      </EdSection>
      {enabled && (
        <EdSection title="Window and door sensors" count={chosen.size ? `${chosen.size} chosen` : null} note={chosen.size ? null : "Without one, a sharp drop in temperature counts as an open window."}>
          {candidates.length > 0 ? (
            <div className="valve-list" role="group" aria-label="Window and door sensors">
              {here.map(row)}
              {here.length > 0 && others.length > 0 && <div className="ed-divider">Other areas</div>}
              {others.map(row)}
            </div>
          ) : (
            <span className="muted small">No window or door sensors in Home Assistant.</span>
          )}
        </EdSection>
      )}
    </>
  );
}

/** How the room will tell a window's open, in a few words. */
function windowHow(enabled: boolean, sensors: number, method: Room["window_method"]): string {
  if (!enabled) return "Valves that spot an open window still close";
  if (sensors) return "A minute after a sensor opens, until it's shut";
  if (method === "valves") return "The valves spot open windows themselves";
  return "When the room drops 1.5° in 5 min";
}

/** The editor's sub-pages, opened from the rows on its first page. */
export type EdPage = "valves" | "temperature" | "windows" | "heating" | "name";
export const PAGE_TITLES: Record<EdPage, string> = { valves: "Radiator valves", temperature: "Temperature", windows: "Open windows", heating: "Heated by", name: "Name" };

export function RoomEditor({ getHass, room, onDone, dialog, inline, page: shownPage, onPage, before }: EditorProps) {
  // The first page, or one of its sub-pages; Escape goes back before it closes.
  const [ownPage, setOwnPage] = useState<EdPage | null>(null);
  const page = onPage ? shownPage ?? null : ownPage;
  const [back, setBack] = useState(false);
  const open = (p: EdPage | null) => {
    setBack(p == null);
    (onPage ?? setOwnPage)(p);
  };
  const lastPage = useRef(page);
  useEffect(() => {
    if (page !== lastPage.current) setBack(page == null);
    lastPage.current = page;
  }, [page]);
  // As a dialog: the phone's back gesture closes a sub-page, then the dialog.
  useBack(!!dialog, onDone);
  useBack(!!dialog && !onPage && !!page, () => open(null));
  useEffect(() => {
    if (!dialog) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      page ? open(null) : onDone();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [dialog, onDone, page]);

  const [candidates, setCandidates] = useState<{ valves: Candidate[]; sensors: Candidate[]; windows?: Candidate[]; receivers: Receiver[] } | null>(null);
  const [receiver, setReceiver] = useState(room?.receiver ?? "");
  const [name, setName] = useState(room?.name ?? "");
  const [valves, setValves] = useState<Set<string>>(new Set(room?.valves ?? []));
  const [sensor, setSensor] = useState(room?.sensor ?? "");
  const [onValves, setOnValves] = useState(room?.sensor_on_valves ?? true);
  const [windows, setWindows] = useState<Set<string>>(new Set(room?.windows ?? []));
  const [windowDetection, setWindowDetection] = useState(room?.window_detection ?? true);
  const [busy, setBusy] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [error, setError] = useState("");

  // Each valve's reading, battery and room, for the picker.
  const [info, setInfo] = useState<Map<string, ValveInfo>>(new Map());
  useEffect(() => {
    getHass()
      .callWS<{ valves: Candidate[]; sensors: Candidate[]; windows?: Candidate[]; receivers: Receiver[] }>({ type: "hive_local/rooms/candidates" })
      .then(setCandidates)
      .catch((e) => setError(errorText(e)));
    getHass()
      .callWS<{ valves: ValveInfo[] }>({ type: "hive_local/rooms/valves" })
      .then((r) => setInfo(new Map(r.valves.map((v) => [v.entity_id, v]))))
      .catch(() => {});
  }, [getHass]);
  const manyReceivers = (candidates?.receivers.length ?? 0) > 1;
  // How the valves are doing with the saved sensor (not shown for unsaved changes).
  const editorNote = room && room.sensor === sensor && onValves && (room.sensor_on_valves ?? true) ? sensorNote(room) : null;

  const run = async (msg: Record<string, unknown>) => {
    setBusy(true);
    setError("");
    try {
      await getHass().callWS(msg);
      onDone();
    } catch (e) {
      setError(errorText(e));
      setBusy(false);
    }
  };

  const toggle = (id: string) =>
    setValves((v) => {
      const next = new Set(v);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });


  const title = room ? `Edit ${room.name}` : "New room";
  const ready = !busy && !!name.trim() && valves.size > 0 && (!manyReceivers || !!receiver);
  const sensorName = candidates?.sensors.find((c) => c.entity_id === sensor)?.name ?? (sensor ? sensor : null);
  const receiverName = candidates?.receivers.find((r) => r.entry_id === receiver)?.name ?? null;
  // The sensors in an area named like the room first.
  const roomArea = name.trim().toLowerCase();
  const sensors = [...(candidates?.sensors ?? [])].sort((a, b) => Number(b.area?.toLowerCase() === roomArea) - Number(a.area?.toLowerCase() === roomArea));

  const pages: Record<EdPage, () => React.ReactNode> = {
    valves: () => (
      <EdSection note="Tap the bulb to make a valve flash its light.">
        {!candidates && !error && <span className="muted small">Loading…</span>}
        {candidates && !candidates.valves.length && <span className="muted small">No Hive radiator valves yet. Pair them with ZHA or Zigbee2MQTT first.</span>}
        <ValvePicker getHass={getHass} valves={candidates?.valves ?? []} info={info} roomName={name} thisRoom={room?.name ?? null} chosen={valves} onToggle={toggle} />
      </EdSection>
    ),
    temperature: () => (
      <>
        <EdSection title="Reading from">
          <div className="valve-list ed-list" role="radiogroup" aria-label="Room temperature from">
            <RadioRow on={!sensor} title="The valves" sub="Their average, taken beside the radiators" onPick={() => setSensor("")} />
            {sensors.map((c) => (
              <RadioRow key={c.entity_id} on={sensor === c.entity_id} title={c.name} sub={c.area} right={reading(c)} onPick={() => setSensor(c.entity_id)} />
            ))}
          </div>
        </EdSection>
        {sensor && (
          <EdSection>
            <div className="ed-group">
              <SwitchRow
                title="Send it to the valves"
                sub={editorNote ? <span className={editorNote.warn ? "warn" : ""}>{editorNote.text}</span> : "They heat to it, not their own reading"}
                on={onValves}
                onChange={setOnValves}
              />
            </div>
          </EdSection>
        )}
      </>
    ),
    windows: () => (
      <WindowPage
        candidates={candidates?.windows ?? []}
        chosen={windows}
        onToggle={(id) =>
          setWindows((w) => {
            const next = new Set(w);
            next.has(id) ? next.delete(id) : next.add(id);
            return next;
          })
        }
        enabled={windowDetection}
        onEnabled={setWindowDetection}
        method={room && (room.windows ?? []).length === windows.size ? room.window_method ?? null : null}
        roomName={name}
      />
    ),
    name: () => (
      <>
        <EdSection>
          <input className="ed-name" id={`room-name-${room?.id ?? "new"}`} type="text" value={name} maxLength={40} placeholder="Lounge" aria-label="Name" onChange={(e) => setName(e.target.value)} />
        </EdSection>
        {room && (
          <div className="ed-group">
            {confirmDelete ? (
              <div className="ed-row">
                <span className="ed-text"><span>Delete {room.name}?</span><span className="muted small">The valves keep their settings</span></span>
                <button type="button" className="ghost" onClick={() => setConfirmDelete(false)}>Keep</button>
                <button type="button" className="danger solid" disabled={busy} onClick={() => run({ type: "hive_local/rooms/delete", room_id: room.id })}>Delete</button>
              </div>
            ) : (
              <button type="button" className="ed-row ed-delete" onClick={() => setConfirmDelete(true)}>
                <Icon name="delete-outline" />
                <span className="ed-text"><span>Delete room</span></span>
              </button>
            )}
          </div>
        )}
      </>
    ),
    heating: () => (
      <EdSection note="The receiver whose heating zone the room's radiators are on.">
        <div className="valve-list ed-list" role="radiogroup" aria-label="Heated by">
          {(candidates?.receivers ?? []).map((r) => (
            <RadioRow key={r.entry_id} on={receiver === r.entry_id} title={r.name} onPick={() => setReceiver(r.entry_id)} />
          ))}
        </div>
      </EdSection>
    ),
  };

  const valvesValue = !valves.size
    ? "Choose some"
    : inline && room?.lowest_battery != null
      ? `${valves.size} · ${room.lowest_battery}%`
      : `${valves.size} valve${valves.size === 1 ? "" : "s"}`;
  const rows = (
    <div className="ed-group">
      <NavRow icon="radiator" title="Radiator valves" value={valvesValue} warn={!valves.size} onOpen={() => open("valves")} />
      <NavRow icon="thermometer" title="Temperature" value={sensorName ?? "The valves"} onOpen={() => open("temperature")} />
      <NavRow
        icon="window-open-variant"
        title="Open windows"
        value={!windowDetection ? "Off" : windows.size ? `${windows.size} sensor${windows.size === 1 ? "" : "s"}` : "On"}
        onOpen={() => open("windows")}
      />
      {manyReceivers && <NavRow icon="fire" title="Heated by" value={receiverName ?? "Choose one"} warn={!receiver} onOpen={() => open("heating")} />}
      {inline && <NavRow icon="pencil-outline" title="Name" value={name || "Choose one"} warn={!name.trim()} onOpen={() => open("name")} />}
    </div>
  );
  const mainPage = (
    <>
      <EdSection title="Name">
        <input className="ed-name" id={`room-name-${room?.id ?? "new"}`} type="text" value={name} maxLength={40} placeholder="Lounge" aria-label="Name" onChange={(e) => setName(e.target.value)} />
      </EdSection>
      <EdSection title="Set up">{rows}</EdSection>
    </>
  );

  // On the room's page, each change is saved a moment after it's made (taps gathered), and
  // anything still waiting is sent when the tab closes. Nothing's sent while the room has no
  // name or no valves, or no receiver when there are several.
  const valid = !!name.trim() && valves.size > 0 && (!manyReceivers || !!receiver);
  const payload = { type: "hive_local/rooms/save", room_id: room?.id, name: name.trim(), valves: [...valves].sort(), sensor: sensor || null, receiver: receiver || null, sensor_on_valves: onValves, windows: [...windows].sort(), window_detection: windowDetection };
  const key = JSON.stringify(payload);
  const savedKey = useRef(key);
  const latest = useRef({ payload, key, valid });
  latest.current = { payload, key, valid };
  const saveTimer = useRef<number>();
  const [saveState, setSaveState] = useState<"idle" | "saving" | "saved">("idle");
  const saveNow = async () => {
    window.clearTimeout(saveTimer.current);
    const { payload: msg, key: k, valid: ok } = latest.current;
    if (!ok || k === savedKey.current) return;
    savedKey.current = k;
    setSaveState("saving");
    setError("");
    try {
      await getHass().callWS(msg);
      setSaveState("saved");
    } catch (e) {
      savedKey.current = "";
      setSaveState("idle");
      setError(errorText(e));
    }
  };
  useEffect(() => {
    if (!inline || !room || !valid || key === savedKey.current) return;
    window.clearTimeout(saveTimer.current);
    saveTimer.current = window.setTimeout(saveNow, 700);
  }, [inline, key, valid]);
  useEffect(() => () => void (inline && saveNow()), []);

  if (inline && room) {
    const hint = !name.trim() ? "Give the room a name to save it" : !valves.size ? "A room needs at least one valve: not saved" : manyReceivers && !receiver ? "Choose what heats it to save it" : null;
    return (
      <div className="ed ed-inline">
        {page && !onPage && (
          <button type="button" className="ed-back" onClick={() => open(null)}>
            <Icon name="chevron-left" />
            <span>{PAGE_TITLES[page]}</span>
          </button>
        )}
        <div className={`ed-body ${back ? "back" : ""}`} key={page ?? "main"}>
          {!page && before}
          {page ? pages[page]() : rows}
          {error && <div className="status error">{error}</div>}
          {(page || hint) && (
            <div className={`ed-saved small ${hint ? "warn" : "muted"}`} aria-live="polite">
              {hint ?? (saveState === "saving" ? "Saving…" : saveState === "saved" ? <><Icon name="check" /> Saved</> : "Changes save as you make them")}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <EditorFrame dialog={!!dialog} label={title} onClose={onDone} className="ed">
      <form
        className="ed-form"
        onSubmit={(e) => {
          e.preventDefault();
          if (!ready) return;
          run({
            type: "hive_local/rooms/save",
            ...(room ? { room_id: room.id } : {}),
            name,
            valves: [...valves],
            sensor: sensor || null,
            receiver: receiver || null,
            sensor_on_valves: onValves,
            windows: [...windows],
            window_detection: windowDetection,
          });
        }}
      >
        <header className="ed-head">
          <span className="sheet-handle" />
          <div className="ed-title">
            {page ? (
              <button type="button" className="ghost round" aria-label="Back" onClick={() => open(null)}>
                <Icon name="chevron-left" />
              </button>
            ) : (
              <span className="ed-title-pad" />
            )}
            <h2>{page ? PAGE_TITLES[page] : title}</h2>
            <button type="button" className="ghost round" aria-label="Close" onClick={onDone}>
              <Icon name="close" />
            </button>
          </div>
        </header>

        <div className={`ed-body ${back ? "back" : ""}`} key={page ?? "main"}>
          {page ? (
            pages[page]()
          ) : (
            <>
              {mainPage}
            </>
          )}
          {error && <div className="status error">{error}</div>}
        </div>

        <footer className="ed-foot">
          {confirmDelete && room ? (
            <>
              <span className="ed-confirm small">Delete {room.name}? The valves keep their settings.</span>
              <button type="button" className="ghost" onClick={() => setConfirmDelete(false)}>
                Keep
              </button>
              <button type="button" className="danger solid" disabled={busy} onClick={() => run({ type: "hive_local/rooms/delete", room_id: room.id })}>
                Delete
              </button>
            </>
          ) : (
            <>
              {room && !page && (
                <button type="button" className="ghost round danger-text" onClick={() => setConfirmDelete(true)} disabled={busy} title="Delete room" aria-label={`Delete ${room.name}`}>
                  <Icon name="delete-outline" />
                </button>
              )}
              <span className="spacer" />
              {page ? (
                <button type="button" className="primary" onClick={() => open(null)}>
                  Done
                </button>
              ) : (
                <>
                  <button type="button" className="ghost" onClick={onDone} disabled={busy}>
                    Cancel
                  </button>
                  <button className="primary" type="submit" disabled={!ready}>
                    {room ? "Save" : "Add room"}
                  </button>
                </>
              )}
            </>
          )}
        </footer>
      </form>
    </EditorFrame>
  );
}

/**
 * A room in a sheet over the Overview (from the bottom on phones, a dialog on wide screens),
 * like the boost sheet: its temperature, target and valves.
 */
const ROOM_MODES: { id: RoomMode; label: string }[] = [
  { id: "schedule", label: "Schedule" },
  { id: "manual", label: "Manual" },
  { id: "off", label: "Off" },
];

/** "Window open" (a sensor says so) or "Window open?" (we guessed, or a valve did), for cards. */
export function windowText(room: Room): string | null {
  if (!room.window) return null;
  return room.window.source === "sensor" ? "Window open" : "Window open?";
}

const clock = (iso: string | null) => (iso ? new Date(iso).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : null);

/** The longer story, for the room's Control tab. */
function windowNote(room: Room): string | null {
  const w = room.window;
  if (!w) return null;
  const frost = `${(room.frost ?? 12).toFixed(0)}°`;
  if (w.source === "sensor") {
    const what = w.sensors.length ? w.sensors.join(", ") : "A window";
    return `${what} ${w.sensors.length > 1 ? "are" : "is"} open: the valves are at ${frost} until it's closed`;
  }
  if (w.source === "drop") {
    const until = clock(w.until);
    return `The room cooled quickly, so a window may be open: the valves are at ${frost}${until ? ` until ${until}` : ""}, or until it warms up again`;
  }
  const valves = w.valves.join(", ") || "A valve";
  return `${valves} closed itself for an open window. The boiler won't fire for this room meanwhile`;
}

/** What a room's mode means, for its page's subtitle. */
export function roomModeText(room: Room): string {
  if (room.boost) return `Boost · ${formatMinutes(room.boost.remaining)} left`;
  if (room.away) return "Away";
  if (room.preheat?.active_for) return `Pre-heating for ${room.preheat.active_for}`;
  return room.mode === "schedule" ? "On the valves' schedule" : room.mode === "off" ? "Off" : "Manual";
}

/**
 * A room's Control tab (its page, like the heating's): the target, Schedule / Manual / Off,
 * whether the valves use the room sensor, the valves, and Edit room.
 */
export function RoomControl({ getHass, room, page = false, boost }: { getHass: () => Hass; room: Room; page?: boolean; boost?: ReactNode }) {
  const [editing, setEditing] = useState(false);
  // On the page: the Mode row's sheet.
  const [modeSheet, setModeSheet] = useState(false);
  const [pending, setPending] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const timer = useRef<number>();
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const mode: RoomMode = room.mode ?? "manual";
  const failedText = (failed: string[]) => {
    const names = room.valve_states.filter((v) => failed.includes(v.entity_id)).map((v) => v.name);
    return `Didn't take on ${names.join(", ")}. It may be asleep: press its dial to wake it and try again.`;
  };

  const shown = pending ?? room.boost?.temperature ?? room.window_target ?? room.target ?? room.target_range?.[1] ?? 20;
  const canAdjust = mode !== "off" || !!room.boost;
  const change = (value: number) => {
    const next = Math.min(32, Math.max(5, value));
    setPending(next);
    setMessage("");
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(async () => {
      try {
        const r = await getHass().callWS<{ failed: string[] }>({ type: "hive_local/rooms/set_target", room_id: room.id, temperature: next });
        if (r.failed.length) setMessage(failedText(r.failed));
      } catch (e) {
        setMessage(errorText(e));
      } finally {
        setPending(null);
      }
    }, 1200);
  };
  const setMode = async (next: RoomMode) => {
    setBusy(true);
    setMessage("");
    try {
      const r = await getHass().callWS<{ failed: string[] }>({ type: "hive_local/rooms/mode", room_id: room.id, mode: next });
      if (r.failed.length) setMessage(failedText(r.failed));
    } catch (e) {
      setMessage(errorText(e));
    } finally {
      setBusy(false);
    }
  };
  const note = sensorNote(room);
  const windowMsg = windowNote(room);
  const targetHint = room.boost
    ? "Keeps the boost's time left"
    : room.window_target != null && mode !== "off"
      ? "What the valves go back to when the window's closed"
      : mode === "off"
      ? "Turn the room on to set a target"
      : mode === "schedule"
        ? "Until the valves' next scheduled change"
        : room.target_range && pending == null
          ? `The valves are set to ${fmt(room.target_range[0])}–${fmt(room.target_range[1])}`
          : "Held until you change it";

  // On the room's page (option B): the big target with the room's reading, − / +, the modes and
  // Boost as a preset, plus a line only when something needs saying.
  if (page) {
    const range = room.target_range && pending == null && !room.boost;
    const subs: Record<RoomMode, string> = {
      schedule: "The valves follow their own schedule",
      manual: "The valves hold the target",
      off: `Frost protection, ${room.frost ?? 12}°`,
    };
    return (
      <>
        {windowMsg && (
          <div className="room-sensor-note small warn">
            <Icon name="window-open-variant" /> {windowMsg}.
          </div>
        )}
        {note?.warn && (
          <div className="room-sensor-note small warn">
            <Icon name="thermometer-alert" /> {note.text}
          </div>
        )}
        <section className="card list page-rows">
          <ListRow
            icon="thermometer"
            title={range ? "Valves" : room.boost ? "Boost to" : mode === "off" ? "Off" : "Target"}
            right={
              <RowStepper
                value={!canAdjust ? "–" : range ? `${room.target_range![0]}–${room.target_range![1]}°` : `${shown.toFixed(1)}°`}
                disabled={!canAdjust}
                pending={pending != null}
                onStep={(d) => change(shown + d)}
              />
            }
          />
          <ListRow icon={MODE_ICONS[mode](false)} title="Mode" value={room.away ? "Away" : ROOM_MODES.find((m) => m.id === mode)?.label} onClick={() => setModeSheet(true)} disabled={busy} />
          {boost}
        </section>
        {room.away && <p className="muted small room-mode-note">Away: the valves hold frost protection, {room.frost ?? 12}°, until you're back.</p>}
        {mode === "off" && !room.away && <p className="muted small room-mode-note">A Hive valve can't switch off, so they hold frost protection, {room.frost ?? 12}°.</p>}
        {message && <div className="status error">{message}</div>}
        {modeSheet && (
          <ModeSheet title={room.name} options={ROOM_MODES.map((m) => ({ ...m, icon: MODE_ICONS[m.id](false), sub: subs[m.id] }))} value={mode} onPick={setMode} onClose={() => setModeSheet(false)} />
        )}
      </>
    );
  }

  return (
    <section className="card room-control">
      {windowMsg && (
        <div className="room-sensor-note small warn">
          <Icon name="window-open-variant" /> {windowMsg}.
        </div>
      )}
      {note && (
        <div className={`room-sensor-note small ${note.warn ? "warn" : "muted"}`}>
          <Icon name={note.warn ? "thermometer-alert" : "thermometer-check"} /> {note.text}
        </div>
      )}
      <div className="target-row">
        <div className="target-text">
          <span className="target-label">{room.boost ? "Boost to" : mode === "off" ? "Off" : "Target"}</span>
          <span className="muted small">{targetHint}</span>
        </div>
        <div className="target-control">
          <button className="round target-btn" disabled={!canAdjust} onClick={() => change(shown - 0.5)} aria-label="Lower the target">
            <Icon name="minus" />
          </button>
          <span className={`target-value ${pending != null ? "pending" : ""}`}>{canAdjust ? `${shown.toFixed(1)}°` : "–"}</span>
          <button className="round target-btn" disabled={!canAdjust} onClick={() => change(shown + 0.5)} aria-label="Raise the target">
            <Icon name="plus" />
          </button>
        </div>
      </div>
      <div className="segmented full" role="radiogroup" aria-label="Mode">
        {ROOM_MODES.map((m) => (
          <button key={m.id} role="radio" aria-checked={mode === m.id} className={mode === m.id ? "on" : ""} disabled={busy} onClick={() => mode !== m.id && setMode(m.id)}>
            {m.label}
          </button>
        ))}
      </div>
      {mode === "schedule" && <p className="muted small room-mode-note">The valves follow the schedule kept on them (Schedule, below).</p>}
      {room.away && <p className="muted small room-mode-note">Away: the valves hold frost protection, {room.frost ?? 12}°. The room goes back to how it was when you're back (choosing a mode here keeps that instead).</p>}
      {mode === "off" && !room.away && <p className="muted small room-mode-note">A Hive valve can't switch off, so they hold the room at frost protection, {room.frost ?? 12}° (Settings → Frost protection). Their targets come back when you turn the room on.</p>}
      {message && <div className="status error">{message}</div>}
      <div className="sheet-field">
        <span className="sheet-label">Valves</span>
        <ul className="valves">
          {room.valve_states.map((v) => (
            <ValveRow key={v.entity_id} valve={v} heating={room.heating_valves.includes(v.entity_id)} />
          ))}
        </ul>
      </div>
      <div className="room-sheet-actions">
        <button className="ghost" onClick={() => setEditing(true)}><Icon name="pencil-outline" /> Edit room</button>
      </div>
      {editing && <RoomEditor getHass={getHass} room={room} onDone={() => setEditing(false)} dialog />}
    </section>
  );
}

interface Suggestion {
  name: string;
  valves: string[];
  sensor: string | null;
}

/** A rough icon for a room, from its name. */
function roomIcon(name: string) {
  const n = name.toLowerCase();
  if (/lounge|living|sitting|family|snug/.test(n)) return "sofa-outline";
  if (/bed|nursery|guest/.test(n)) return "bed-outline";
  if (/kitchen|dining/.test(n)) return "silverware-fork-knife";
  if (/landing|hall|stair/.test(n)) return "stairs";
  if (/study|office/.test(n)) return "desk";
  if (/bath|shower|en-?suite|wc|toilet/.test(n)) return "shower";
  return "home-thermometer-outline";
}

/**
 * First-time setup: a room per HA area that has Hive valves not in a room yet, with the
 * area's temperature sensor if it has one. Untick any to leave out, then create them.
 */
export function RoomSetupDialog({ getHass, onDone }: { getHass: () => Hass; onDone: () => void }) {
  const [found, setFound] = useState<{ rooms: Suggestion[]; receivers: Receiver[] } | null>(null);
  const [names, setNames] = useState<Map<string, string>>(new Map());
  const [picked, setPicked] = useState<Set<number>>(new Set());
  const [receiver, setReceiver] = useState<Record<number, string>>({});
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    getHass()
      .callWS<{ rooms: Suggestion[]; receivers: Receiver[] }>({ type: "hive_local/rooms/suggest" })
      .then((r) => {
        setFound(r);
        setPicked(new Set(r.rooms.map((_, i) => i)));
      })
      .catch((e) => setError(errorText(e)));
    getHass()
      .callWS<{ valves: Candidate[]; sensors: Candidate[] }>({ type: "hive_local/rooms/candidates" })
      .then((r) => setNames(new Map([...r.valves, ...r.sensors].map((c) => [c.entity_id, c.name]))))
      .catch(() => {});
  }, [getHass]);

  const several = (found?.receivers.length ?? 0) > 1;
  const chosen = (found?.rooms ?? []).map((s, i) => [s, i] as const).filter(([, i]) => picked.has(i));
  const ready = chosen.length > 0 && (!several || chosen.every(([, i]) => receiver[i]));
  const valveCount = (found?.rooms ?? []).reduce((n, s) => n + s.valves.length, 0);

  const create = async () => {
    setBusy(true);
    setError("");
    try {
      for (const [s, i] of chosen) {
        await getHass().callWS({ type: "hive_local/rooms/save", name: s.name, valves: s.valves, sensor: s.sensor, receiver: receiver[i] ?? null });
      }
      onDone();
    } catch (e) {
      setError(errorText(e));
      setBusy(false);
    }
  };
  const toggle = (i: number) =>
    setPicked((p) => {
      const next = new Set(p);
      next.has(i) ? next.delete(i) : next.add(i);
      return next;
    });

  return (
    <EditorFrame dialog label="Set up your rooms" onClose={onDone}>
      <h2>Set up your rooms</h2>
      {!found && !error && <p className="muted setup-intro">Looking for your valves…</p>}
      {found && !found.rooms.length && (
        <p className="muted setup-intro">Every Hive radiator valve with an area is already in a room. Give the others an area in Home Assistant, or add rooms by hand.</p>
      )}
      {found && found.rooms.length > 0 && (
        <>
          <p className="muted setup-intro">
            Found {valveCount} Hive radiator valve{valveCount === 1 ? "" : "s"} in {found.rooms.length} area{found.rooms.length === 1 ? "" : "s"}. Pick the rooms to create. You can rename or change any of them later.
          </p>
          <div className="setup-list">
            {found.rooms.map((s, i) => {
              const on = picked.has(i);
              const valveNames = s.valves.map((v) => names.get(v) ?? v).join(", ");
              const source = s.sensor ? `Temperature: ${names.get(s.sensor) ?? s.sensor}` : s.valves.length === 1 ? "Temperature: from the valve" : "Temperature: average of the valves";
              return (
                <div key={s.name} className={`setup-room ${on ? "on" : ""}`}>
                  <button type="button" role="checkbox" aria-checked={on} className="setup-room-main" onClick={() => toggle(i)}>
                    <span className={`valve-check ${on ? "on" : ""}`} aria-hidden="true">{on && <Icon name="check" />}</span>
                    <span className="setup-room-text">
                      <span>{s.name}</span>
                      <span className="muted small">{valveNames}</span>
                      <span className="muted small">{source}</span>
                    </span>
                    <span className="device-icon"><Icon name={roomIcon(s.name)} /></span>
                  </button>
                  {several && on && (
                    <select aria-label={`Which receiver heats ${s.name}`} value={receiver[i] ?? ""} onChange={(e) => setReceiver((r) => ({ ...r, [i]: e.target.value }))}>
                      <option value="" disabled>Heated by…</option>
                      {found.receivers.map((r) => (
                        <option key={r.entry_id} value={r.entry_id}>{r.name}</option>
                      ))}
                    </select>
                  )}
                </div>
              );
            })}
          </div>
        </>
      )}
      {error && <div className="status error">{error}</div>}
      {found && found.rooms.length > 0 && (
        <button className="sheet-go" style={{ ["--hl-accent" as string]: "var(--hl-brand)" }} disabled={busy || !ready} onClick={create}>
          {busy ? "Creating…" : `Create ${chosen.length} room${chosen.length === 1 ? "" : "s"}`}
        </button>
      )}
      <button className="ghost sheet-cancel" onClick={onDone} disabled={busy}>
        {found?.rooms.length ? "I'll set them up myself" : "Close"}
      </button>
    </EditorFrame>
  );
}
