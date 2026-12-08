import { useEffect, useRef, useState } from "react";
import { roomsLabel } from "./api";
import { ChannelCard } from "./Overview";
import { PreheatSheet, usePreheatSender, type PreheatControl } from "./Preheat";
import { ScheduleEditor } from "./ScheduleEditor";
import { Stats } from "./Stats";
import { HistorySummary, ScheduleSummary } from "./Summary";
import { CHANNEL_LABEL, type Channel, type ChannelInfo, type Device, type Hass, type Limits } from "./types";

export type DeviceTab = "control" | "schedule" | "history";

/** What a page puts in the panel's top bar: its title and where back goes. */
export type PageHead = { title: string; back: () => void; backLabel: string };

/** Puts the page's title and back in the top bar while it's open. */
export function usePageHead(onHead: (h: PageHead | null) => void, title: string, back: () => void, backLabel: string) {
  const backRef = useRef(back);
  backRef.current = back;
  useEffect(() => {
    onHead({ title, back: () => backRef.current(), backLabel });
  }, [onHead, title, backLabel]);
  useEffect(() => () => onHead(null), [onHead]);
}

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
  onHead,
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
  onHead: (h: PageHead | null) => void;
}) {
  // The schedule editor stays mounted (hidden) once opened, so going back and forth keeps
  // unwritten changes and doesn't read the receiver again.
  const [scheduleOpened, setScheduleOpened] = useState(tab === "schedule");
  useEffect(() => {
    if (tab === "schedule") setScheduleOpened(true);
  }, [tab]);
  const top = useRef<HTMLDivElement>(null);
  const [preSheet, setPreSheet] = useState(false);
  useEffect(() => {
    top.current?.scrollIntoView?.({ block: "nearest" });
  }, [tab]);
  const s = info?.status;
  const sub = tab === "schedule" ? "Schedule" : tab === "history" ? "History" : null;
  const name = CHANNEL_LABEL[channel];
  // On schedule, or pre-heating / heating for rooms (both are the schedule at work).
  const inUse = s?.mode === "schedule" || (s?.mode === "boost" && !!(info?.preheat?.active_for || info?.demand?.active));
  const preSender = usePreheatSender(getHass, { entry_id: device.entry_id });
  const preheat: PreheatControl | undefined = channel === "heat" && info?.preheat ? { info: info.preheat, current: s?.current_temperature, ...preSender } : undefined;

  usePageHead(onHead, sub ? `${name} ${sub.toLowerCase()}` : showDevice ? `${device.name} ${name.toLowerCase()}` : name, sub ? () => onTab("control") : onBack, sub ? `Back to ${name}` : "Back to the overview");

  return (
    <div className="device-page">
      <div ref={top} className="page-top" />

      {tab === "control" && (
        <div className="page-stack">
          <ChannelCard getHass={getHass} device={device} channel={channel} info={info} showDevice={false} limits={limits} page />
          <section className="card list page-rows">
            <ScheduleSummary getHass={getHass} which={{ entry_id: device.entry_id, channel }} water={channel === "water"} limits={limits} inUse={inUse} preheat={preheat?.info} current={s?.current_temperature} onOpen={() => onTab("schedule")} onPreheat={() => setPreSheet(true)} />
            <HistorySummary getHass={getHass} query={{ type: "hive_local/stats", entry_id: device.entry_id, channel }} water={channel === "water"} onOpen={() => onTab("history")} />
          </section>
          {preSheet && preheat && <PreheatSheet control={preheat} onClose={() => setPreSheet(false)} />}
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
