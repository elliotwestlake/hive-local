import { useCallback, useEffect, useRef, useState } from "react";
import { useBack } from "./back";
import { Icon } from "./Icon";
import { Logo } from "./Logo";
import { Overview } from "./Overview";
import { DevicePage, type DeviceTab, type PageHead } from "./DevicePage";
import { Devices } from "./Devices";
import { Onboarding } from "./Onboarding";
import { RoomPage } from "./RoomPage";
import { Settings } from "./Settings";
import { Stats } from "./Stats";
import { errorText, type Channel, type Device, type Hass, type Limits, type StatusMap } from "./types";

interface Props {
  getHass: () => Hass;
  narrow: boolean;
  onToggleMenu: () => void;
}

type Tab = "overview" | "devices" | "stats" | "settings";

const TABS: { id: Tab; label: string; icon: string }[] = [
  { id: "overview", label: "Overview", icon: "view-dashboard-outline" },
  { id: "devices", label: "Devices", icon: "devices" },
  { id: "stats", label: "Stats", icon: "chart-box-outline" },
  { id: "settings", label: "Settings", icon: "tune-variant" },
];

export function App({ getHass, narrow, onToggleMenu }: Props) {
  const [devices, setDevices] = useState<Device[]>([]);
  const [limits, setLimits] = useState<Limits | null>(null);
  const [status, setStatus] = useState<StatusMap>({});
  const [tab, setTab] = useState<Tab>("overview");
  // Heating or hot water opened from its Overview card, and which of its tabs is showing.
  const [opened, setOpened] = useState<{ entry: string; channel: Channel } | null>(null);
  const [deviceTab, setDeviceTab] = useState<DeviceTab>("control");
  // A room opened (as a sheet) from its Overview card.
  const [openedRoom, setOpenedRoom] = useState<string | null>(null);
  const [error, setError] = useState("");
  // The first-run walkthrough: shown until it's finished or skipped (stored house-wide).
  const [onboarding, setOnboarding] = useState(false);
  // An open page's title and back, shown in the top bar like HA's own sub-pages.
  const [pageHead, setPageHead] = useState<PageHead | null>(null);

  useEffect(() => {
    getHass()
      .callWS<{ devices: Device[]; limits: Limits }>({ type: "hive_local/devices" })
      .then((r) => {
        setDevices(r.devices);
        setLimits(r.limits);
      })
      .catch((e) => setError(errorText(e)));

    getHass()
      .callWS<{ onboarded?: boolean }>({ type: "hive_local/settings" })
      .then((r) => setOnboarding(r.onboarded === false))
      .catch(() => {});

    const unsub = getHass().connection.subscribeMessage<{ status: StatusMap }>(
      (msg) => setStatus(msg.status),
      { type: "hive_local/subscribe" },
    );
    return () => {
      unsub.then((u) => u()).catch(() => {});
    };
  }, [getHass]);

  // A room opens its own page, like heating's (Control · Schedule · History).
  // Going back lands on the card (or row) that opened the page, not the top of the tab.
  const main = useRef<HTMLElement>(null);
  const [returnTo, setReturnTo] = useState<string | null>(null);
  const openRoom = (id: string, on: DeviceTab = "control") => {
    setOpenedRoom(id);
    setDeviceTab(on);
    setReturnTo(`room:${id}`);
  };
  const closeRoom = useCallback(() => setOpenedRoom(null), []);
  const openDevice = (entry: string, channel: Channel) => {
    setOpened({ entry, channel });
    setDeviceTab("control");
    setReturnTo(`${entry}:${channel}`);
  };
  const pageOpen = !!opened || !!openedRoom;
  useEffect(() => {
    if (pageOpen || !returnTo) return;
    main.current?.querySelector(`[data-back="${CSS.escape(returnTo)}"]`)?.scrollIntoView?.({ block: "center" });
    setReturnTo(null);
  }, [pageOpen, returnTo]);
  // The phone's back gesture: the schedule or history first, then the page.
  useBack(!!opened, () => setOpened(null));
  useBack(!!openedRoom, closeRoom);
  useBack(pageOpen && deviceTab !== "control", () => setDeviceTab("control"));
  const goTo = (t: Tab) => {
    setTab(t);
    setOpened(null);
    setOpenedRoom(null);
  };
  const openedDevice = opened && devices.find((d) => d.entry_id === opened.entry);
  const tabs = TABS;
  // A device or room page is a sub-page, like HA's own: the top bar's back arrow is the way out, no tabs.
  const onPage = !!((openedDevice && limits) || openedRoom);

  return (
    <div className={`panel ${onPage ? "on-page" : ""}`}>
      <header>
        <div className="toolbar-row">
          {pageHead && onPage ? (
            <>
              <button className="menu" onClick={pageHead.back} aria-label={pageHead.backLabel}>
                <Icon name="arrow-left" />
              </button>
              <h1 className="page-h1">{pageHead.title}</h1>
            </>
          ) : (
            <>
              {narrow && (
                <button className="menu" onClick={onToggleMenu} aria-label="Menu">
                  <Icon name="menu" />
                </button>
              )}
              <div className="brand">
                <Logo />
                <h1>Hive Local</h1>
              </div>
            </>
          )}
          {!onPage && (
            <nav className="tabs" role="tablist">
              {tabs.map((t) => (
                <button key={t.id} role="tab" aria-selected={t.id === tab} className={t.id === tab ? "on" : ""} onClick={() => goTo(t.id)}>
                  <Icon name={t.icon} />
                  <span>{t.label}</span>
                </button>
              ))}
            </nav>
          )}
        </div>
      </header>

      <main ref={main}>
        {error && <div className="status error">{error}</div>}
        {!devices.length && !error && (
          <div className="empty-state">
            <Logo size={56} />
            <p>No receivers yet. Add one under Settings → Devices & services → Add integration → Hive Local.</p>
          </div>
        )}

        {/* A device's page opens over whichever tab it was opened from; back returns there. */}
        {openedDevice && limits ? (
          <DevicePage
            key={`${opened!.entry}-${opened!.channel}`}
            getHass={getHass}
            device={openedDevice}
            channel={opened!.channel}
            info={status[openedDevice.entry_id]?.[opened!.channel]}
            limits={limits}
            showDevice={devices.length > 1}
            tab={deviceTab}
            onTab={setDeviceTab}
            onBack={() => setOpened(null)}
            onHead={setPageHead}
          />
        ) : openedRoom ? (
          <RoomPage
            key={openedRoom}
            getHass={getHass}
            roomId={openedRoom}
            devices={devices}
            status={status}
            limits={limits}
            tab={deviceTab}
            onTab={setDeviceTab}
            onBack={closeRoom}
            onHead={setPageHead}
          />
        ) : (
          <>
            {tab === "overview" && (
              <Overview getHass={getHass} devices={devices} status={status} limits={limits} onOpenDevice={openDevice} onOpenRoom={openRoom} />
            )}
            {tab === "devices" && devices.length > 0 && <Devices getHass={getHass} devices={devices} status={status} limits={limits} onOpenDevice={openDevice} />}
            {tab === "stats" && devices.length > 0 && <Stats getHass={getHass} devices={devices} />}
            {tab === "settings" && devices.length > 0 && <Settings getHass={getHass} devices={devices} status={status} onSetup={() => setOnboarding(true)} onOpenRoom={(id) => openRoom(id)} />}
          </>
        )}
      </main>

      {onboarding && devices.length > 0 && (
        <Onboarding
          getHass={getHass}
          devices={devices}
          status={status}
          onDone={() => {
            setOnboarding(false);
            setTab("overview");
            getHass().callWS({ type: "hive_local/settings/set", onboarded: true }).catch(() => {});
          }}
        />
      )}
    </div>
  );
}
