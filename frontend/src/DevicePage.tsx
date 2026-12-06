import { useEffect, useRef, useState } from "react";
import { awayText, roomsLabel } from "./api";
import { Icon } from "./Icon";
import { ChannelCard } from "./Overview";
import { usePreheatSender, type PreheatControl } from "./Preheat";
import { ScheduleEditor } from "./ScheduleEditor";
import { Stats } from "./Stats";
import { HistorySummary, ScheduleSummary } from "./Summary";
import { CHANNEL_LABEL, type Channel, type ChannelInfo, type Device, type Hass, type Limits } from "./types";

export type DeviceTab = "control" | "schedule" | "history";

/**
 * Heating or hot water on its own page, opened from its Overview card, all on one page (Elliot,
 * 2026-12-06, over tabs): the card's controls, then today's schedule and the week's history as
 * cards that open in full. The back arrow and title follow whatever's open.
 */
export function DevicePage({
  getHass,
  device,
  channel,
  info,
  limits,
  showDevice,
  tab,
  onTab,
  onBack,
}: {
  getHass: () => Hass;
  device: Device;
  channel: Channel;
  info?: ChannelInfo;
  limits: Limits;
  showDevice: boolean;
  tab: DeviceTab;
  onTab: (t: DeviceTab) => void;
  onBack: () => void;
}) {
  // The schedule editor stays mounted (hidden) once opened, so going back and forth keeps
  // unwritten changes and doesn't read the receiver again.
  const [scheduleOpened, setScheduleOpened] = useState(tab === "schedule");
  useEffect(() => {
    if (tab === "schedule") setScheduleOpened(true);
  }, [tab]);
  const head = useRef<HTMLDivElement>(null);
  useEffect(() => {
    head.current?.scrollIntoView?.({ block: "nearest" });
  }, [tab]);
  const s = info?.status;
  const subtitle = [
    showDevice ? device.name : null,
    !s ? "Waiting for the receiver" : info?.holiday && (s.mode !== "boost" || info.holiday.holding) ? awayText(info.holiday.until) : s.mode === "schedule" ? "On schedule" : s.mode === "boost" ? (info?.preheat?.active_for ? `Pre-heating for ${info.preheat.active_for}` : info?.demand?.active ? `Heating for ${roomsLabel(info.demand.rooms)}` : "Boosting") : s.mode === "off" ? "Off" : channel === "water" ? "Always on" : "Manual",
  ]
    .filter(Boolean)
    .join(" · ");
  const sub = tab === "schedule" ? "Schedule" : tab === "history" ? "History" : null;
  const name = CHANNEL_LABEL[channel];
  // On schedule, or pre-heating / heating for rooms (both are the schedule at work).
  const inUse = s?.mode === "schedule" || (s?.mode === "boost" && !!(info?.preheat?.active_for || info?.demand?.active));
  const preSender = usePreheatSender(getHass, { entry_id: device.entry_id });
  const preheat: PreheatControl | undefined = channel === "heat" && info?.preheat ? { info: info.preheat, current: s?.current_temperature, ...preSender } : undefined;

  const headEl = (
    <div className="page-head" ref={head}>
      <button className="round ghost" onClick={sub ? () => onTab("control") : onBack} aria-label={sub ? `Back to ${name}` : "Back to the overview"}>
        <Icon name="arrow-left" />
      </button>
      <div className="page-title">
        <h2>{sub ?? name}</h2>
        <span className="muted small">{sub ? name : subtitle}</span>
      </div>
    </div>
  );

  return (
    <div className="device-page">
      {tab !== "control" && headEl}

      {tab === "control" && (
        <div className="page-stack">
          <ChannelCard getHass={getHass} device={device} channel={channel} info={info} showDevice={false} limits={limits} page head={headEl} />
          <ScheduleSummary getHass={getHass} which={{ entry_id: device.entry_id, channel }} water={channel === "water"} limits={limits} inUse={inUse} preheat={preheat?.info} current={s?.current_temperature} onOpen={() => onTab("schedule")} />
          <HistorySummary getHass={getHass} query={{ type: "hive_local/stats", entry_id: device.entry_id, channel }} water={channel === "water"} onOpen={() => onTab("history")} />
        </div>
      )}
      {scheduleOpened && (
        <div hidden={tab !== "schedule"}>
          <ScheduleEditor getHass={getHass} device={device} channel={channel} limits={limits} preheat={preheat} mode={s?.mode ?? null} preheatFor={s?.mode === "boost" ? info?.preheat?.active_for ?? null : null} demandFor={s?.mode === "boost" && info?.demand?.active ? roomsLabel(info.demand.rooms) : null} />
        </div>
      )}
      {tab === "history" && <Stats getHass={getHass} devices={[device]} channel={channel} />}
    </div>
  );
}
