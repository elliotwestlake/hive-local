import { useEffect, useRef } from "react";

/**
 * The phone's back gesture (and the browser's Back) steps back inside the panel instead of
 * leaving it: each open level (a device or room page, its schedule or history, a set-up page, a
 * sheet) adds a history entry while it's open. Back pops the newest one and closes that level;
 * closing it with its own button takes its entry away again, so the history stays as it was.
 */
type Level = { id: number; back: () => void };
const stack: Level[] = [];
let nextId = 1;
let ignore = 0; // popstates we caused ourselves, by going back for levels closed in the panel
let owed = 0; // entries to remove for levels closed in the panel, done together
let leaving = false; // the panel is being taken down: leave the browser's history alone

function onPop() {
  if (ignore > 0) {
    ignore -= 1;
    return;
  }
  const top = stack.pop();
  top?.back();
}

let listening = false;
function listen() {
  if (listening) return;
  listening = true;
  window.addEventListener("popstate", onPop);
}

/** Called when HA removes the panel: closing everything then mustn't move the browser back. */
export function panelLeaving(on: boolean) {
  leaving = on;
  if (on) stack.length = 0;
}

/** While `open`, Back (gesture, button or key) calls `onBack` instead of leaving the panel. */
export function useBack(open: boolean, onBack: () => void) {
  const latest = useRef(onBack);
  latest.current = onBack;
  useEffect(() => {
    if (!open) return;
    listen();
    const level: Level = { id: nextId++, back: () => latest.current() };
    stack.push(level);
    history.pushState({ ...(history.state ?? {}), hiveLocal: level.id }, "");
    return () => {
      const i = stack.indexOf(level);
      if (i < 0 || leaving) return; // popped by Back, or the panel is going away
      stack.splice(i, 1);
      owed += 1;
      // Several levels can close at once (switching tabs from a schedule): one step back for all.
      queueMicrotask(() => {
        if (!owed) return;
        const n = owed;
        owed = 0;
        ignore += 1;
        history.go(-n);
      });
    };
  }, [open]);
}
