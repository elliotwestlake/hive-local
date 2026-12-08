import { useEffect, useRef, useState } from "react";
import { usePageHead, type DeviceTab, type PageHead } from "./DevicePage";
import { useBack } from "./back";
import { RoomCard } from "./Overview";
import { PAGE_TITLES, RoomControl, RoomEditor, type EdPage } from "./Rooms";
import { PreheatSheet, usePreheatSender } from "./Preheat";
import { RoomScheduleDialog, VALVE_LIMITS } from "./RoomSchedule";
import { Stats } from "./Stats";
import { HistorySummary, ScheduleSummary } from "./Summary";
import type { Device, Hass, Limits, Room, StatusMap } from "./types";

/**
 * A room on its own page, the same as heating's (Elliot: "an identical idea"), all on one page
 * (Elliot, 2026-12-06, option A over tabs): the temperature and Boost, the target, Schedule /
 * Manual / Off and the valves, then today's schedule and the week's heating as cards that open
 * in full, then the room's set-up rows (saved as they change). The back arrow and title follow
 * whatever's open.
 */
export function RoomPage({
  getHass,
  roomId,
  devices,
  status,
  limits,
  tab,
  onTab,
  onBack,
  onHead,
}: {
  getHass: () => Hass;
  roomId: string;
  devices: Device[];
  status: StatusMap;
  limits: Limits | null;
  tab: DeviceTab;
  onTab: (t: DeviceTab) => void;
  onBack: () => void;
  onHead: (h: PageHead | null) => void;
}) {
  const [room, setRoom] = useState<Room | null>(null);
  const [gone, setGone] = useState(false);
  const [edPage, setEdPage] = useState<EdPage | null>(null);
  const [preSheet, setPreSheet] = useState(false);
  const preSender = usePreheatSender(getHass, { room_id: roomId });
  useBack(!!edPage, () => setEdPage(null));
  const top = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const unsub = getHass().connection.subscribeMessage<{ rooms: Room[] }>(
      (msg) => {
        const found = msg.rooms.find((r) => r.id === roomId) ?? null;
        setRoom(found);
        setGone(!found);
      },
      { type: "hive_local/rooms/subscribe" },
    );
    return () => {
      unsub.then((u) => u()).catch(() => {});
    };
  }, [getHass, roomId]);
  // Deleted from its own page: back to the overview.
  useEffect(() => {
    if (gone) onBack();
  }, [gone, onBack]);
  // The schedule stays mounted (hidden) once opened, so going back and forth keeps unsaved
  // changes and doesn't wake the valves again.
  const [scheduleOpened, setScheduleOpened] = useState(tab === "schedule");
  useEffect(() => {
    if (tab === "schedule") setScheduleOpened(true);
  }, [tab]);
  // Something opened from further down the page starts at its top.
  useEffect(() => {
    top.current?.scrollIntoView?.({ block: "nearest" });
  }, [tab, edPage]);

  const sub = edPage ? PAGE_TITLES[edPage] : tab === "schedule" ? "Schedule" : tab === "history" ? "History" : null;
  const back = () => (edPage ? setEdPage(null) : tab !== "control" ? onTab("control") : onBack());
  const roomName = room?.name ?? "";
  usePageHead(onHead, !sub ? roomName : edPage ? sub : `${roomName} ${sub.toLowerCase()}`, back, sub ? `Back to ${roomName}` : "Back to the overview");

  if (!room) return null;
  const heat = status[room.receiver ?? devices[0]?.entry_id ?? ""]?.heat;
  return (
    <div className="device-page room-page">
      <div ref={top} className="page-top" />

      {scheduleOpened && (
        <div hidden={tab !== "schedule"}>
          <RoomScheduleDialog getHass={getHass} room={room} page preheat={room.preheat ? { info: room.preheat, current: room.current_temperature, room: true, ...preSender } : undefined} />
        </div>
      )}
      {tab === "history" && <Stats getHass={getHass} devices={devices} roomId={room.id} />}
      <div hidden={tab !== "control"}>
        <RoomEditor
          key={room.id}
          getHass={getHass}
          room={room}
          onDone={() => {}}
          inline
          page={edPage}
          onPage={setEdPage}
          before={
            tab === "control" && (
              <div className="page-stack">
                <RoomCard
                  getHass={getHass}
                  room={room}
                  showReceiver={false}
                  limits={limits}
                  defaultMinutes={heat?.boost_minutes ?? 60}
                  defaultTemp={heat?.boost_temperature ?? 21}
                  page
                  control={(boost) => <RoomControl getHass={getHass} room={room} page boost={boost} />}
                />
                <section className="card list page-rows">
                  <ScheduleSummary getHass={getHass} which={{ room_id: room.id }} limits={VALVE_LIMITS} frost={room.frost} inUse={room.mode === "schedule"} preheat={room.preheat ?? undefined} current={room.current_temperature} onOpen={() => onTab("schedule")} onPreheat={() => setPreSheet(true)} />
                  <HistorySummary getHass={getHass} query={{ type: "hive_local/rooms/stats", room_id: room.id }} onOpen={() => onTab("history")} />
                </section>
                {preSheet && room.preheat && <PreheatSheet control={{ info: room.preheat, current: room.current_temperature, room: true, ...preSender }} onClose={() => setPreSheet(false)} />}
              </div>
            )
          }
        />
      </div>
    </div>
  );
}
