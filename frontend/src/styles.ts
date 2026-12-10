// HA theme variables pierce the shadow root, so the panel follows light/dark themes.
export const styles = /* css */ `
:host {
  /* One accent for everything that's on or active (heating, hot water, boosting, the selected tab):
     HA's heating orange. Heating and hot water share it. */
  --hl-brand: var(--state-climate-heat-color, #ff8100);
  --hl-heat: var(--hl-brand);
  /* Main buttons and selected chips use the accent too, not HA's blue. */
  --hl-accent: var(--hl-brand);
  --hl-water: var(--hl-brand);
  --hl-idle: var(--secondary-text-color, #727272);
  --hl-off: var(--disabled-text-color, #9e9e9e);
  --hl-off-fill: color-mix(in srgb, var(--secondary-text-color, #888) 18%, transparent);
  --hl-radius: 18px;
  --hl-soft: color-mix(in srgb, var(--primary-text-color, #000) 6%, transparent);
  display: block; height: 100%;
  background: var(--primary-background-color);
  color: var(--primary-text-color);
  font-family: var(--ha-font-family-body, var(--paper-font-body1_-_font-family, Roboto, sans-serif));
  -webkit-font-smoothing: antialiased;
}
* { box-sizing: border-box; }
.panel { min-height: 100%; background: var(--primary-background-color); }
.icon-wrap { display: inline-flex; align-items: center; justify-content: center; line-height: 0; --mdc-icon-size: 20px; }
.spacer { flex: 1; }
.muted { color: var(--secondary-text-color); font-size: 14px; }
.small { font-size: 12px; }

/* Header: logo and title, with the tabs inline beside them (they wrap to a row of their own when there's no room) */
header { position: sticky; top: 0; z-index: 2; background: var(--app-header-background-color, var(--primary-color)); color: var(--app-header-text-color, #fff); border-bottom: var(--app-header-border-bottom, none); }
/* In the companion app HA already places the panel below the status bar / Dynamic Island,
   leaving that strip in its own colour. Paint the header's colour up into it, as HA's own
   top bars reach it. Nothing shows where there's no safe area (desktop, browsers). */
header::before { content: ""; position: absolute; left: 0; right: 0; bottom: 100%; height: env(safe-area-inset-top, 0px); background: inherit; pointer-events: none; }
.toolbar-row { display: flex; align-items: center; flex-wrap: wrap; column-gap: 20px; min-height: 56px; padding: 0 16px; }
.brand { display: flex; align-items: center; gap: 10px; height: 56px; flex: none; }
.toolbar-row h1 { font-size: 20px; font-weight: 400; margin: 0; white-space: nowrap; }
.logo-mark { display: block; flex: none; }
.empty-state .logo-mark { opacity: .9; }
.toolbar-row .menu { background: transparent; border: 0; color: inherit; padding: 8px; margin-left: -8px; margin-right: -10px; border-radius: 50%; }
.toolbar-row .menu:hover { background: rgba(255,255,255,.12); }
/* Pills. flex-shrink 0: when they don't fit beside the logo, the tabs wrap onto their own row instead of squashing. */
.tabs { display: flex; align-items: center; gap: 4px; flex: 1 0 auto; padding: 10px 0; margin: 0 -8px 0 -4px; overflow-x: auto; scrollbar-width: none; }
.tabs::-webkit-scrollbar { display: none; }
.tabs button { flex: none; display: inline-flex; align-items: center; gap: 8px; height: 36px; border: 0; border-radius: 999px; background: transparent; color: inherit; opacity: .75; padding: 0 14px; font-weight: 500; letter-spacing: .01em; }
.tabs button:hover:not(:disabled) { opacity: .95; background: color-mix(in srgb, currentColor 7%, transparent); }
.tabs button:active:not(:disabled) { transform: none; }
.tabs button.on, .tabs button.on:hover:not(:disabled) { opacity: 1; background: color-mix(in srgb, currentColor 13%, transparent); }
.tabs .icon-wrap { --mdc-icon-size: 18px; }

main { max-width: 1040px; margin: 0 auto; padding: 20px 16px 32px; display: flex; flex-direction: column; gap: 16px; }
.stack { display: flex; flex-direction: column; gap: 16px; }

/* Cards */
.card { background: var(--card-background-color); border-radius: var(--hl-radius); border: 1px solid var(--divider-color); padding: 18px; display: flex; flex-direction: column; gap: 14px; }
.card-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
.title { display: flex; align-items: center; gap: 12px; }
.title-icon { width: 40px; height: 40px; flex: none; border-radius: 10px; --mdc-icon-size: 22px; color: var(--secondary-text-color); background: var(--hl-soft); }
.card.heat { --hl-accent: var(--hl-heat); }
.card.water { --hl-accent: var(--hl-water); }
h2 { font-size: 18px; font-weight: 500; margin: 0; }
h3 { font-size: 13px; font-weight: 500; text-transform: uppercase; letter-spacing: .06em; color: var(--secondary-text-color); margin: 6px 0 -4px; }

/* Controls */
button { font: inherit; font-size: 14px; display: inline-flex; align-items: center; justify-content: center; gap: 6px; padding: 8px 14px; border-radius: 10px; border: 1px solid var(--divider-color); background: var(--card-background-color); color: var(--primary-text-color); cursor: pointer; transition: background .15s, border-color .15s, opacity .15s, transform .1s; }
button:hover:not(:disabled) { background: var(--hl-soft); }
button:active:not(:disabled) { transform: scale(.98); }
button:disabled { opacity: .45; cursor: default; }
button:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }
button.primary { background: var(--hl-accent, var(--primary-color)); color: var(--text-primary-color, #fff); border-color: transparent; }
button.primary:hover:not(:disabled) { background: var(--hl-accent, var(--primary-color)); filter: brightness(1.08); }
button.ghost { border-color: transparent; background: transparent; color: var(--secondary-text-color); padding-right: 6px; }
button.round { width: 36px; height: 36px; padding: 0; border-radius: 50%; }
button.danger { color: var(--error-color); border-color: transparent; background: transparent; }
select, input[type=time], input[type=text] { font: inherit; font-size: 14px; padding: 8px 10px; border-radius: 10px; border: 1px solid var(--divider-color); background: var(--card-background-color); color: var(--primary-text-color); color-scheme: light dark; }
.toolbar, .actions, .inline-row { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.inline-row { gap: 12px; }

.segmented { display: inline-flex; padding: 3px; gap: 3px; border-radius: 12px; background: var(--hl-soft); }
.segmented.full { display: flex; }
.segmented.full button { flex: 1; }
.segmented button { border: 0; border-radius: 9px; background: transparent; padding: 7px 12px; color: var(--secondary-text-color); }
.segmented button.on { background: var(--card-background-color); color: var(--primary-text-color); font-weight: 500; }
.segmented .raw { padding: 7px 10px; }

.chip { display: inline-flex; align-items: center; gap: 6px; font-size: 12px; font-weight: 500; padding: 4px 10px; border-radius: 999px; background: var(--hl-soft); color: var(--secondary-text-color); white-space: nowrap; }
.chip .icon-wrap { --mdc-icon-size: 14px; }
.chip.mode-boost { background: color-mix(in srgb, var(--hl-heat) 16%, transparent); color: var(--hl-heat); }
.water .chip.mode-boost { background: color-mix(in srgb, var(--hl-water) 16%, transparent); color: var(--hl-water); }
.chip.unsaved { background: color-mix(in srgb, var(--warning-color, #ffa600) 18%, transparent); color: var(--warning-color, #ffa600); }
.channel-switch { align-self: flex-start; }
.channel-switch .icon-wrap { --mdc-icon-size: 18px; }
.chips { display: flex; flex-wrap: wrap; gap: 8px; }
.chip-btn { border-radius: 999px; padding: 6px 14px; }
.chip-btn.on { background: color-mix(in srgb, var(--hl-accent, var(--primary-color)) 16%, transparent); border-color: var(--hl-accent, var(--primary-color)); color: var(--hl-accent, var(--primary-color)); font-weight: 500; }

.status { padding: 10px 14px; border-radius: 10px; font-size: 14px; background: var(--hl-soft); }
.status.ok { background: color-mix(in srgb, var(--success-color, #43a047) 14%, transparent); }
.status.error { background: color-mix(in srgb, var(--error-color, #db4437) 14%, transparent); color: var(--error-color); }
.status.busy { opacity: .8; }

.empty-state { display: flex; flex-direction: column; align-items: center; gap: 8px; text-align: center; padding: 48px 16px; color: var(--secondary-text-color); }
.empty-state .icon-wrap { --mdc-icon-size: 48px; opacity: .5; }

/* Overview: quick actions, filter pills and device cards */
.home { display: flex; flex-direction: column; gap: 12px; }
.home-section { font-size: 19px; font-weight: 700; letter-spacing: -.01em; text-transform: none; letter-spacing: 0; color: var(--primary-text-color); margin: 6px 0 0; }
.quick { display: flex; gap: 10px; overflow-x: auto; scrollbar-width: none; padding: 2px 2px 6px; margin: 0 -2px; }
.quick::-webkit-scrollbar { display: none; }
.quick-action { flex: none; padding: 0; gap: 0; border-radius: 14px; overflow: hidden; align-items: stretch; background: var(--card-background-color); }
.quick-icon { padding-left: 14px; display: flex; align-items: center; justify-content: center; color: var(--secondary-text-color); }
.quick-icon .icon-wrap { --mdc-icon-size: 22px; }
.quick-label { padding: 14px 16px 14px 10px; white-space: nowrap; }
.pills { display: flex; gap: 8px; overflow-x: auto; scrollbar-width: none; padding: 2px; }
.pills::-webkit-scrollbar { display: none; }
.pill { flex: none; border-radius: 999px; padding: 8px 16px; background: var(--card-background-color); }
.pill .icon-wrap { --mdc-icon-size: 18px; }
.pill.on, .pill.on:hover:not(:disabled) { background: var(--hl-brand); color: #fff; border-color: transparent; font-weight: 500; }
/* Cards in a row share its height. */
.device-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(340px, 1fr)); gap: 12px; align-items: stretch; }
.card.device { padding: 0; gap: 0; overflow: hidden; height: 100%; }
.device-head { flex: 1; display: flex; flex-direction: column; gap: 12px; padding: 18px 18px 20px; cursor: pointer; outline: none; transition: background .15s; }
.device-head:hover { background: color-mix(in srgb, var(--primary-text-color) 3%, transparent); }
.device-head:focus-visible { box-shadow: inset 0 0 0 2px var(--primary-color); }
.device-row { display: flex; align-items: center; gap: 12px; }
/* Our own icon tile: a rounded square with the logo's warm gradient (not a diamond). */
/* Icons: grey, in a shaded rounded box. */
.device-icon { width: 40px; height: 40px; flex: none; border-radius: 10px; display: flex; align-items: center; justify-content: center; color: var(--secondary-text-color); background: var(--hl-soft); }
.device-icon .icon-wrap { --mdc-icon-size: 22px; }
.device-name { display: flex; flex-direction: column; min-width: 0; flex: 1; font-size: 17px; font-weight: 500; }
.device-name .small { font-weight: 400; }
.device-status { font-size: 14px; color: var(--secondary-text-color); white-space: nowrap; display: inline-flex; align-items: center; gap: 4px; }
.device-status b { color: var(--primary-text-color); font-weight: 600; }
.status-icon { --mdc-icon-size: 18px; color: var(--hl-heat); }
.water .status-icon { color: var(--hl-water); }
.device-big { flex: 1; font-size: 54px; font-weight: 400; line-height: 1; letter-spacing: -.02em; font-variant-numeric: tabular-nums; display: grid; grid-template-columns: auto 1fr; }
.device-big span { font-size: 30px; line-height: 1.1; }
.device-big small { grid-column: 1 / -1; font-size: 13px; letter-spacing: 0; color: var(--secondary-text-color); margin-top: 4px; font-weight: 400; }
.device-action { min-width: 120px; height: 50px; border-radius: 14px; border: 0; font-size: 17px; font-weight: 500; color: var(--hl-brand); background: color-mix(in srgb, var(--hl-brand) 12%, transparent); }
.device-action:hover:not(:disabled) { background: color-mix(in srgb, var(--hl-brand) 20%, transparent); }
.device-action.boosting, .device-action.boosting:hover:not(:disabled) { color: #fff; background: var(--hl-accent); }
.status-icon.done { color: var(--success-color, #43a047); }
.status-icon.away { color: var(--secondary-text-color); }
.stop-square { width: 16px; height: 16px; border-radius: 3px; background: currentColor; }
.device.heat { --hl-accent: var(--hl-heat); }
.device.water { --hl-accent: var(--hl-water); }
.device-name .warn { color: var(--warning-color, #ffa600); font-weight: 500; }


.device-body { display: flex; flex-direction: column; gap: 14px; padding: 4px 16px 16px; border-top: 1px solid var(--divider-color); }
.schedule-link { align-self: center; }

/* Boost sheet: slides up from the bottom on phones, a centred dialog on wider screens */
.sheet-backdrop { position: fixed; inset: 0; z-index: 10; display: flex; align-items: center; justify-content: center; padding: 16px; background: rgba(0,0,0,.45); animation: hl-fade .15s ease-out; }
.sheet { width: 100%; max-width: 440px; display: flex; flex-direction: column; gap: 18px; padding: 14px 20px 18px; border-radius: 24px; background: var(--card-background-color); color: var(--primary-text-color); }
.sheet.heat { --hl-accent: var(--hl-heat); }
.sheet.water { --hl-accent: var(--hl-water); }
.sheet-handle { align-self: center; width: 40px; height: 4px; border-radius: 2px; background: var(--divider-color); }
.sheet-title { display: flex; flex-direction: column; align-items: center; gap: 2px; text-align: center; }
.sheet-title h2 { font-size: 24px; }
.sheet-field { display: flex; flex-direction: column; gap: 10px; }
.sheet-label { font-size: 14px; color: var(--secondary-text-color); }
.sheet-temp { display: flex; align-items: center; gap: 12px; }
.sheet-step { width: 52px; height: 52px; flex: none; border-color: var(--divider-color); }
.sheet-step .icon-wrap { --mdc-icon-size: 24px; }
.sheet-temp-value { flex: 1; text-align: center; padding: 14px 0; border-radius: 18px; color: #fff; font-size: 44px; font-weight: 300; font-variant-numeric: tabular-nums; background: linear-gradient(135deg, #FF9F43, #F0532B); }
.sheet-lengths { display: grid; grid-template-columns: repeat(auto-fit, minmax(64px, 1fr)); gap: 8px; }
.sheet-lengths button { height: 46px; padding: 0 6px; border-radius: 12px; }
.sheet-lengths button.on, .sheet-lengths button.on:hover:not(:disabled) { background: var(--hl-accent); border-color: transparent; color: #fff; font-weight: 500; }
.sheet-live { display: flex; align-items: center; justify-content: center; gap: 8px; font-size: 18px; padding: 8px 0; }
.sheet-live .icon-wrap { --mdc-icon-size: 22px; color: var(--secondary-text-color); }
.sheet-go { height: 52px; border: 0; border-radius: 14px; font-size: 16px; font-weight: 600; color: #fff; background: var(--hl-accent); }
.sheet-go:hover:not(:disabled) { background: var(--hl-accent); filter: brightness(1.06); }
.sheet-go.stop { color: var(--error-color, #db4437); background: color-mix(in srgb, var(--error-color, #db4437) 12%, transparent); }
.sheet-cancel { align-self: center; padding: 8px 16px; font-size: 15px; }
@keyframes hl-fade { from { opacity: 0; } }
@keyframes hl-rise { from { transform: translateY(40px); opacity: 0; } }

/* Device controls (opened from a card) */
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 16px; }
.channel { gap: 16px; }
.holiday-row { display: flex; align-items: center; gap: 10px; padding: 10px 12px; border-radius: 12px; background: var(--hl-soft); }
.holiday-row > .icon-wrap { --mdc-icon-size: 20px; color: var(--secondary-text-color); }
.holiday-text { flex: 1; }
.holiday-row > button { padding: 6px 12px; }
.target-row { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; padding-top: 8px; }
.target-text { display: flex; flex-direction: column; gap: 2px; }
.target-label { font-size: 16px; font-weight: 500; }
.target-control { display: inline-flex; align-items: center; gap: 6px; padding: 4px; border-radius: 999px; background: var(--hl-soft); }
.target-btn { width: 44px; height: 44px; background: var(--card-background-color); }
.target-btn .icon-wrap { --mdc-icon-size: 22px; }
.target-value { min-width: 76px; text-align: center; font-size: 24px; font-weight: 500; font-variant-numeric: tabular-nums; }
.target-value.pending { color: var(--hl-heat); }
.card-actions { display: flex; align-items: center; gap: 8px; }

.stepper { background: var(--card-background-color); }
.stepper { display: inline-flex; align-items: center; gap: 4px; padding: 2px; border-radius: 999px; background: var(--hl-soft); }
.stepper button.round { border-color: transparent; background: transparent; width: 32px; height: 32px; }
.stepper button.round:hover { background: var(--card-background-color); }
.stepper-value { min-width: 56px; text-align: center; font-variant-numeric: tabular-nums; font-weight: 500; }

/* Schedule: a status line, a strip of day circles, and the day's time slots */
.sched { display: flex; flex-direction: column; gap: 14px; position: relative; padding-bottom: 72px; }

/* Read, Earlier versions, Profiles and Copy: one row of labelled pills under the status line that scrolls sideways when it doesn't fit. */
/* On a phone the row runs to the screen's edges. */
/* On a phone the row fades out at an end with more to scroll to, and a grey chevron there scrolls it along. */
/* The menu hangs off the head, not the pill, so the scrolling row doesn't clip it. */
.sched-copy { position: relative; }
.sched-bar { display: flex; align-items: center; gap: 8px; min-width: 0; }
.sched-bar-gap { flex: 1; }
.sched-chip { flex: 0 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; display: inline-flex; align-items: center; gap: 5px; height: 32px; padding: 0 12px 0 10px; border-radius: 16px; border: 1px solid var(--divider-color); background: var(--card-background-color); color: var(--primary-text-color); font-size: 13.5px; font-weight: 500; white-space: nowrap; --mdc-icon-size: 17px; }
.sched-chip .icon-wrap { color: var(--secondary-text-color); }
.sched-chip.ok .icon-wrap { color: var(--success-color, #43a047); }
.sched-chip.hot { border-color: color-mix(in srgb, var(--hl-brand) 45%, transparent); background: color-mix(in srgb, var(--hl-brand) 8%, var(--card-background-color)); color: var(--hl-accent); }
.sched-chip.hot .icon-wrap { color: var(--hl-accent); }
.sched-chip.idle, .sched-chip.busy { color: var(--secondary-text-color); }
.sched-chip.done .icon-wrap { color: var(--success-color, #43a047); }
.sched-chip.error { border-color: color-mix(in srgb, var(--error-color, #db4437) 45%, transparent); background: color-mix(in srgb, var(--error-color, #db4437) 8%, var(--card-background-color)); color: var(--error-color, #db4437); }
.sched-chip.error .icon-wrap { color: var(--error-color, #db4437); }
button.sched-chip.error:hover { background: color-mix(in srgb, var(--error-color, #db4437) 14%, var(--card-background-color)); }
.sched-spin { flex: none; width: 14px; height: 14px; border-radius: 50%; border: 2px solid color-mix(in srgb, var(--hl-brand) 30%, transparent); border-top-color: var(--hl-brand); animation: sched-spin 0.9s linear infinite; }
@keyframes sched-spin { to { transform: rotate(360deg); } }
@media (prefers-reduced-motion: reduce) { .sched-spin { animation-duration: 3s; } }
.sched-icon.flag { position: relative; }
.sched-icon.flag::after { content: ""; position: absolute; top: 5px; right: 3px; width: 8px; height: 8px; border-radius: 50%; background: var(--warning-color, #ffa600); border: 2px solid var(--card-background-color); }
.sched-icon.flag.error::after { background: var(--error-color, #db4437); }
.sched-note { display: flex; gap: 10px; align-items: flex-start; padding: 9px 12px; font-size: 13.5px; line-height: 1.35; color: var(--primary-text-color); white-space: normal; --mdc-icon-size: 18px; }
.sched-note .icon-wrap { flex: none; color: var(--warning-color, #ffa600); }
.sched-note.error .icon-wrap { color: var(--error-color, #db4437); }
button.sched-chip:hover:not(:disabled) { background: var(--hl-soft); }
button.sched-chip .icon-wrap:last-child { --mdc-icon-size: 16px; margin-left: -2px; }
.sched-icon { flex: none; width: 40px; height: 40px; --mdc-icon-size: 22px; color: var(--secondary-text-color); }
.sched-menu button { gap: 10px; --mdc-icon-size: 18px; }
.sched-menu button .icon-wrap { color: var(--secondary-text-color); }
.sched-menu-sep { height: 1px; margin: 4px 6px; background: var(--divider-color); }
.sched-menu-backdrop { position: fixed; inset: 0; z-index: 4; }
.sched-menu { position: absolute; right: 0; top: calc(100% + 6px); z-index: 5; min-width: 240px; max-width: min(340px, calc(100vw - 32px)); display: flex; flex-direction: column; padding: 6px; border-radius: 14px; background: var(--card-background-color); border: 1px solid var(--divider-color); }
.sched-menu button { justify-content: flex-start; border: 0; border-radius: 10px; padding: 11px 12px; background: transparent; white-space: nowrap; }
.sched-menu button:hover:not(:disabled) { background: var(--hl-soft); }
.sched-days { display: flex; justify-content: space-between; gap: 4px; padding: 12px 10px; border-radius: 16px; background: color-mix(in srgb, var(--hl-brand) 7%, var(--card-background-color)); border: 1px solid var(--divider-color); }
.sched-day { position: relative; width: 44px; height: 44px; padding: 0; border-radius: 50%; border: 2px solid transparent; background: transparent; font-size: 18px; font-weight: 500; color: var(--primary-text-color); }
.sched-day:hover:not(:disabled) { background: color-mix(in srgb, var(--hl-brand) 10%, transparent); }
.sched-day.today { border-color: var(--hl-brand); color: var(--hl-brand); }
.sched-day.on, .sched-day.on:hover:not(:disabled) { background: var(--hl-brand); border-color: var(--hl-brand); color: #fff; }
.sched-dot { position: absolute; top: 2px; right: 2px; width: 8px; height: 8px; border-radius: 50%; background: var(--warning-color, #ffa600); border: 2px solid var(--card-background-color); }
.sched-list { display: flex; flex-direction: column; gap: 4px; }
.sched-empty { margin: 8px 4px; }
.slot { justify-content: flex-start; gap: 18px; padding: 10px 8px; border: 0; border-radius: 16px; background: transparent; text-align: left; }
.slot:hover:not(:disabled) { background: var(--hl-soft); }
.slot-badge { width: 58px; height: 58px; flex: none; border-radius: 50%; border: 3px solid var(--hl-brand); display: flex; align-items: center; justify-content: center; font-size: 18px; font-weight: 500; color: var(--primary-text-color); font-variant-numeric: tabular-nums; }
.slot-badge.off { border-color: var(--divider-color); color: var(--secondary-text-color); }
.slot-badge.off .icon-wrap, .slot-badge.add .icon-wrap { --mdc-icon-size: 24px; }
.slot-badge.add { border: 2px dashed var(--divider-color); color: var(--secondary-text-color); }
.slot-time { flex: 1; font-size: 20px; font-variant-numeric: tabular-nums; }
.slot-add .slot-time { font-size: 16px; color: var(--secondary-text-color); }
.slot-chev { color: var(--secondary-text-color); }
/* Unwritten changes: a dark bar across the bottom, above the tab bar on phones. */
.sched-save { position: sticky; bottom: 16px; z-index: 2; display: flex; align-items: center; gap: 10px; padding: 8px 8px 8px 16px; border-radius: 16px; background: var(--primary-text-color); color: var(--card-background-color); }
.sched-save-icon { --mdc-icon-size: 20px; opacity: .8; }
.sched-undo { border: 0; background: transparent; color: inherit; opacity: .8; padding: 10px 12px; }
.sched-undo:hover:not(:disabled) { background: color-mix(in srgb, var(--card-background-color) 12%, transparent); opacity: 1; }
.sched-write { border: 0; border-radius: 12px; padding: 10px 20px; background: var(--hl-brand); color: #fff; font-weight: 600; }
.sched-write:hover:not(:disabled) { background: var(--hl-brand); filter: brightness(1.06); }
.sched-changed { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 15px; }
.fab-wrap { position: fixed; right: 24px; bottom: 24px; z-index: 4; }
.fab { width: 56px; height: 56px; padding: 0; border-radius: 50%; border: 0; background: var(--hl-brand); color: #fff; }
.fab:hover:not(:disabled) { background: var(--hl-brand); filter: brightness(1.06); }
.fab .icon-wrap { --mdc-icon-size: 26px; }
.sheet-time { font: inherit; font-size: 28px; padding: 10px 14px; border-radius: 14px; border: 1px solid var(--divider-color); background: var(--card-background-color); color: var(--primary-text-color); color-scheme: light dark; text-align: center; }
.sheet-note { margin: -6px 0 0; text-align: center; }
/* Schedule versions and profiles (ScheduleLibrary.tsx). */
.lib-sheet { max-height: calc(100vh - 32px); overflow-y: auto; gap: 14px; }
.lib-sheet .sheet-title .muted { max-width: 360px; }
.lib-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; border: 1px solid var(--divider-color); border-radius: 14px; }
.lib-row { display: flex; align-items: center; gap: 10px; padding: 10px 12px; }
.lib-row + .lib-row { border-top: 1px solid var(--divider-color); }
.lib-icon { flex: none; width: 36px; height: 36px; display: flex; align-items: center; justify-content: center; border-radius: 10px; background: var(--hl-soft); color: var(--secondary-text-color); --mdc-icon-size: 20px; }
.lib-text { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.lib-name { display: flex; align-items: center; gap: 8px; font-weight: 500; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.lib-chip { font-size: 11px; font-weight: 500; padding: 1px 8px; border-radius: 999px; background: var(--hl-soft); color: var(--secondary-text-color); }
.lib-row > button { flex: none; }
.lib-empty { margin: 0; text-align: center; }
.lib-save { display: flex; flex-direction: column; gap: 8px; }
.lib-save-row { display: flex; gap: 8px; }
.lib-save-row input { flex: 1; min-width: 0; }
.room-sheet { max-height: calc(100vh - 32px); overflow-y: auto; }
.room-sheet .sheet-live .heating { color: var(--hl-heat); }
.room-sheet-actions { display: flex; justify-content: space-between; align-items: center; }
.room-sheet-actions .sheet-cancel { align-self: auto; }
.room-sensor-note { display: flex; align-items: center; justify-content: center; gap: 6px; margin-top: -8px; text-align: center; --mdc-icon-size: 16px; }
.room-sensor-note.warn { color: var(--warning-color, #ffa600); }
.sensor-toggle { display: flex; flex-direction: column; gap: 6px; max-width: 420px; }
.sensor-toggle-main { justify-content: flex-start; gap: 12px; padding: 11px 14px; border: 1px solid var(--divider-color); border-radius: 12px; background: transparent; text-align: left; }
.sensor-toggle-main:hover:not(:disabled) { background: transparent; }
.sensor-toggle .warn { color: var(--warning-color, #ffa600); }
.room-sheet-row { display: flex; align-items: center; gap: 10px; width: 100%; padding: 12px 14px; border-radius: 14px; border: 1px solid var(--divider-color); background: transparent; text-align: left; justify-content: flex-start; }
.room-sheet-row > span:nth-child(2) { flex: 1; }
.room-sheet-row .icon-wrap { color: var(--secondary-text-color); }
.room-schedule { max-width: 520px; gap: 14px; }
.room-schedule-head { display: flex; align-items: center; gap: 10px; }
.room-schedule-head .page-title { flex: 1; min-width: 0; }
.room-schedule-head h2 { font-size: 20px; }
.room-schedule-note { margin: 0; }
.room-schedule-mode { display: flex; align-items: center; gap: 10px; padding: 10px 12px; border-radius: 12px; border: 1px solid var(--divider-color); }
.room-schedule-mode-text { flex: 1; }
.room-schedule-mode .icon-wrap { color: var(--secondary-text-color); }
/* In a dialog the save bar sticks to its bottom instead of the page's. */
.sched.embedded { padding-bottom: 0; }
.sched.embedded .sched-save { bottom: 0; }
.valve-count { margin-left: 8px; padding: 2px 8px; border-radius: 999px; font-size: 12px; background: color-mix(in srgb, var(--hl-brand) 14%, transparent); color: var(--hl-brand); }
.valve-picker { display: flex; flex-direction: column; gap: 8px; }
.valve-search { display: flex; align-items: center; gap: 8px; padding: 0 6px 0 12px; border-radius: 12px; background: var(--hl-soft); color: var(--secondary-text-color); --mdc-icon-size: 20px; }
.valve-search input { flex: 1; min-width: 0; font: inherit; font-size: 15px; padding: 10px 0; border: 0; background: transparent; color: var(--primary-text-color); outline: none; }
.valve-search input::-webkit-search-cancel-button { display: none; }
.valve-search .round { width: 30px; height: 30px; }
.valve-search:focus-within { outline: 2px solid var(--primary-color); outline-offset: 0; }
.valve-list { display: flex; flex-direction: column; border: 1px solid var(--divider-color); border-radius: 14px; overflow-y: auto; max-height: 300px; overscroll-behavior: contain; }
.valve-pick { flex: none; display: flex; align-items: center; gap: 8px; padding-right: 10px; }
.valve-pick + .valve-pick { border-top: 1px solid var(--divider-color); }
.valve-pick.on { background: color-mix(in srgb, var(--hl-brand) 7%, transparent); }
.valve-pick-main { flex: 1; min-width: 0; justify-content: flex-start; gap: 12px; padding: 11px 6px 11px 14px; border: 0; border-radius: 0; background: transparent; text-align: left; }
.valve-pick-main:hover:not(:disabled) { background: transparent; }
.valve-check { width: 22px; height: 22px; flex: none; border-radius: 50%; border: 1.5px solid var(--divider-color); display: flex; align-items: center; justify-content: center; --mdc-icon-size: 16px; color: #fff; }
.valve-check.on { background: var(--hl-brand); border-color: var(--hl-brand); }
.valve-pick-text { flex: 1; min-width: 0; display: flex; flex-direction: column; font-size: 14.5px; }
.valve-pick-read { color: var(--secondary-text-color); white-space: nowrap; font-variant-numeric: tabular-nums; }
.valve-pick .warn { color: var(--warning-color, #ffa600); }
.valve-find { flex: none; padding: 5px 10px; border-radius: 999px; font-size: 12.5px; color: var(--secondary-text-color); --mdc-icon-size: 16px; }
.valve-find.on, .valve-find.on:disabled { opacity: 1; border-color: var(--hl-brand); color: var(--hl-brand); background: color-mix(in srgb, var(--hl-brand) 10%, transparent); }
.setup-intro { text-align: center; margin: -6px 8px 0; line-height: 1.45; }
.setup-list { display: flex; flex-direction: column; gap: 8px; }
.setup-room { display: flex; flex-direction: column; gap: 8px; border: 1px solid var(--divider-color); border-radius: 14px; padding-bottom: 0; }
.setup-room.on { border-color: var(--hl-brand); background: color-mix(in srgb, var(--hl-brand) 6%, transparent); }
.setup-room.on select { margin: 0 14px 12px 48px; }
.setup-room-main { justify-content: flex-start; align-items: flex-start; gap: 12px; padding: 12px 14px; border: 0; background: transparent; text-align: left; }
.setup-room-main:hover:not(:disabled) { background: transparent; }
.setup-room-text { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; font-size: 15px; font-weight: 500; }
.setup-room-text .muted { font-weight: 400; }
.room-sheet.room-editor:not(.ed) h2 { text-align: center; font-size: 22px; }
/* The room editor: a sticky header (Back, title, Close), a first page of rows that open sub-pages, and a sticky footer. */
.sheet.ed { max-width: 520px; padding: 0; gap: 0; overflow: hidden; display: flex; max-height: min(860px, calc(100vh - 32px)); }
.ed-form { display: flex; flex-direction: column; min-height: 0; flex: 1; }
.ed-head { display: flex; flex-direction: column; gap: 6px; padding: 10px 16px; border-bottom: 1px solid var(--divider-color); }
.ed-head .sheet-handle { display: none; }
.ed-title { display: flex; align-items: center; gap: 6px; min-height: 40px; }
.ed-title h2 { flex: 1; min-width: 0; margin: 0; font-size: 20px; font-weight: 600; text-align: center; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ed-title-pad { width: 36px; flex: none; }
.ed-body { flex: 1; min-height: 0; overflow-y: auto; overscroll-behavior: contain; display: flex; flex-direction: column; gap: 22px; padding: 18px 22px 22px; animation: hl-ed-in .18s ease-out; }
.ed-body.back { animation-name: hl-ed-back; }
@keyframes hl-ed-in { from { opacity: 0; transform: translateX(24px); } }
@keyframes hl-ed-back { from { opacity: 0; transform: translateX(-24px); } }
@media (prefers-reduced-motion: reduce) { .ed-body { animation: none; } }
.ed-section { display: flex; flex-direction: column; gap: 8px; }
.ed-section h3 { display: flex; align-items: center; margin: 0 2px; font-size: 12px; font-weight: 600; letter-spacing: .05em; text-transform: uppercase; color: var(--secondary-text-color); }
.ed-section h3 .valve-count { text-transform: none; letter-spacing: 0; }
.ed-note { margin: 0 2px; }
.ed-name { width: 100%; box-sizing: border-box; font: inherit; font-size: 17px; padding: 12px 14px; border-radius: 14px; border: 1px solid var(--divider-color); background: var(--card-background-color); color: var(--primary-text-color); }
.ed-name:focus { outline: 2px solid var(--hl-brand); outline-offset: -1px; border-color: transparent; }
.ed-group { display: flex; flex-direction: column; border: 1px solid var(--divider-color); border-radius: 14px; overflow: hidden; }
.ed-inline .ed-group { background: var(--card-background-color); border-radius: var(--hl-radius); }
.ed .ed-group > * + * { border-top: 1px solid var(--divider-color); }
.ed-row { display: flex; align-items: center; justify-content: flex-start; gap: 12px; width: 100%; min-height: 56px; padding: 10px 14px; border: 0; border-radius: 0; background: transparent; text-align: left; font: inherit; color: inherit; box-sizing: border-box; }
.ed-row:hover:not(:disabled) { background: transparent; }
button.ed-row { cursor: pointer; }
button.ed-row:focus-visible { outline: 2px solid var(--primary-color); outline-offset: -2px; }
.ed-nav:hover:not(:disabled) { background: var(--hl-soft); }
.ed-icon { width: 36px; height: 36px; flex: none; display: flex; align-items: center; justify-content: center; border-radius: 10px; background: var(--hl-soft); color: var(--secondary-text-color); --mdc-icon-size: 20px; }
.ed-text { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 1px; font-size: 15px; }
.ed-text .warn { color: var(--warning-color, #ffa600); }
.ed-inline .ed-group { border-color: var(--ha-card-border-color, var(--divider-color)); }
.ed-inline .ed-nav { gap: 16px; padding: 0 12px 0 16px; }
.ed-inline .ed-nav .ed-icon { width: auto; height: auto; background: none; --mdc-icon-size: 22px; }
.ed-inline .ed-nav .ed-value { font-size: 14px; }
.ed-value { flex: 0 1 auto; min-width: 0; max-width: 50%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 14.5px; color: var(--secondary-text-color); }
.ed-value.warn { color: var(--warning-color, #ffa600); }
.ed-chev { color: var(--secondary-text-color); --mdc-icon-size: 20px; margin-right: -4px; }
.ed .valve-list { border-radius: 14px; max-height: none; overflow: hidden; }
.ed .valve-find { width: 34px; height: 34px; padding: 0; border-radius: 50%; }
.ed-radio { width: 22px; height: 22px; flex: none; box-sizing: border-box; border-radius: 50%; border: 1.5px solid var(--divider-color); }
.ed-radio.on { border: 7px solid var(--hl-brand); }
.ed-foot { display: flex; align-items: center; gap: 8px; padding: 12px 16px; border-top: 1px solid var(--divider-color); background: var(--card-background-color); }
.ed-foot .primary { min-width: 96px; }
.ed-foot .spacer { flex: 1; }
.ed-foot button.danger-text { color: var(--error-color, #db4437); }
.ed-confirm { flex: 1; min-width: 0; }
button.danger.solid { background: var(--error-color, #db4437); color: #fff; }
/* The room page's Settings tab: the editor's rows and pages inline, saved as they change. */
.room-mode-note { margin: 0 4px; }
/* A device or room page (Elliot, 2026-12-10, "coloured top", option 4 of six): the reading in a
   band that runs up into the top bar (orange while it heats, grey otherwise), the controls' card
   pulled up over it, then sections with small headings. */
.panel { container-type: inline-size; }
/* Up to the top bar: main's padding, the page's gap after its scroll anchor, and the room editor's padding. */
.device-page { --hl-pull: 36px; }
.room-page { --hl-pull: 40px; }
.panel.on-page:has(.page-hero) header { background: var(--hl-hero-a); color: #fff; border-bottom: 0; }
.panel.on-page:has(.page-hero) { --hl-hero-a: #7a828c; --hl-hero-b: #616870; }
.panel.on-page:has(.page-hero.hot) { --hl-hero-a: color-mix(in srgb, var(--hl-brand) 82%, #fff); --hl-hero-b: var(--hl-brand); }
.page-hero { display: flex; flex-direction: column; align-items: center; gap: 6px; margin: calc(-1 * var(--hl-pull, 36px)) calc(50% - 50cqw) 0; padding: 12px 16px 84px; color: #fff; background: linear-gradient(180deg, var(--hl-hero-a), var(--hl-hero-b)); }
.page-reading { font-size: 76px; font-weight: 300; line-height: 1; letter-spacing: -.02em; font-variant-numeric: tabular-nums; }
.page-reading span { font-size: 36px; vertical-align: top; line-height: 1.2; margin-left: 2px; }
.page-status { display: inline-flex; align-items: center; gap: 6px; font-size: 15px; opacity: .92; --mdc-icon-size: 18px; text-align: center; }
.card.hero-over { position: relative; margin-top: -66px; gap: 14px; padding: 16px; }
.hero-target { display: flex; align-items: center; justify-content: space-between; gap: 12px; font-size: 15px; color: var(--secondary-text-color); }
.hero-tg { display: flex; align-items: center; gap: 12px; }
.hero-tg b { min-width: 68px; text-align: center; font-size: 22px; font-weight: 600; color: var(--primary-text-color); font-variant-numeric: tabular-nums; }
.hero-tg b.pending { opacity: .6; }
.hero-target.off .hero-tg b { color: var(--secondary-text-color); }
.hero-pm { width: 40px; height: 40px; padding: 0; border: 0; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: var(--primary-text-color); background: var(--hl-soft); --mdc-icon-size: 22px; }
.hero-pm:hover:not(:disabled) { background: color-mix(in srgb, var(--primary-text-color) 11%, transparent); }
.hero-pm:disabled { opacity: .35; }
.hero-seg button { padding: 9px 8px; font-size: 14px; }
.hero-seg button.on { box-shadow: inset 0 0 0 1px var(--divider-color); }
.hero-boost { display: flex; align-items: center; justify-content: center; gap: 8px; width: 100%; height: 46px; border: 0; border-radius: 12px; font-size: 15px; font-weight: 600; color: var(--hl-brand); background: color-mix(in srgb, var(--hl-brand) 13%, transparent); --mdc-icon-size: 20px; }
.hero-boost:hover:not(:disabled) { background: color-mix(in srgb, var(--hl-brand) 20%, transparent); }
.hero-boost.on, .hero-boost.on:hover:not(:disabled) { background: var(--hl-brand); color: #fff; }
.hero-over .holiday-row, .hero-over .room-mode-note, .hero-over .room-sensor-note { margin: 0; }
.page-sec { display: flex; flex-direction: column; gap: 8px; margin-top: 6px; }
.page-sec h3 { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin: 0 4px; font-size: 13px; font-weight: 600; letter-spacing: .06em; text-transform: uppercase; color: var(--secondary-text-color); }
.page-sec-act { display: inline-flex; align-items: center; gap: 0; height: 28px; padding: 0 2px 0 10px; border: 0; border-radius: 14px; background: transparent; color: var(--secondary-text-color); font-size: 13px; font-weight: 500; letter-spacing: 0; text-transform: none; --mdc-icon-size: 18px; }
.page-sec-act:hover { background: var(--hl-soft); }
.sum-card { gap: 12px; padding: 16px; }
button.sum-strip-wrap, button.hist-card { display: flex; flex-direction: column; align-items: stretch; justify-content: flex-end; width: 100%; border: 0; padding: 0; background: transparent; color: inherit; font: inherit; text-align: left; cursor: pointer; height: auto; }
button.hist-card { padding: 16px; border: 1px solid var(--divider-color); background: var(--card-background-color); width: 100%; }
button.sum-strip-wrap:active, button.hist-card:active { transform: none; }
.sum-chips { display: flex; flex-wrap: wrap; gap: 8px; }
.sum-chips:empty { display: none; }
.sum-chip { display: inline-flex; align-items: center; gap: 5px; height: 30px; padding: 0 12px; border: 0; border-radius: 15px; font-size: 13px; color: var(--primary-text-color); background: var(--hl-soft); --mdc-icon-size: 15px; }
button.sum-chip:hover { background: color-mix(in srgb, var(--primary-text-color) 11%, transparent); }
.sum-chip.on { color: var(--hl-brand); font-weight: 500; background: color-mix(in srgb, var(--hl-brand) 13%, transparent); }
.sum-chip.warn { color: var(--warning-color, #ffa600); font-weight: 500; }
.sum-chip.ok { color: var(--success-color, #43a047); }
.sum-chip.muted { color: var(--secondary-text-color); }
.hist-bars { display: flex; align-items: flex-end; gap: 10px; height: 76px; width: 100%; }
.hist-day { flex: 1; display: flex; flex-direction: column; align-items: stretch; justify-content: flex-end; gap: 4px; height: 100%; font-size: 11px; text-align: center; }
.hist-day i { display: block; border-radius: 5px; background: color-mix(in srgb, var(--hl-brand) 40%, var(--card-background-color)); }
.hist-day i.today { background: var(--hl-brand); }
.card.list { padding: 0; gap: 0; overflow: hidden; }
.card.list.page-valves { padding: 0 16px; }
.page-valve { display: flex; align-items: center; gap: 14px; width: 100%; height: auto; padding: 12px 0; border: 0; border-radius: 0; background: transparent; color: inherit; font: inherit; text-align: left; }
.page-valve + .page-valve { border-top: 1px solid var(--divider-color); }
.page-valve:active { transform: none; }
.page-valve-text { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; font-size: 15px; }
.page-valve-text .warn { color: var(--warning-color, #ffa600); }
.page-valve-text .on { color: var(--hl-brand); }
.page-valve-none { padding: 14px 0; display: block; }
.lrow-chev { color: var(--secondary-text-color); --mdc-icon-size: 20px; flex: none; }
.toolbar-row .page-h1 { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; margin-left: 12px; }
.page-top { height: 0; scroll-margin-top: 80px; }
.preheat-set { background: var(--card-background-color); }
.preheat-set > * + * { border-top: 1px solid var(--divider-color); }
.preheat-lead { flex-wrap: wrap; }
.preheat-chips { display: flex; gap: 6px; }
.preheat-chips button { height: 32px; padding: 0 10px; border-radius: 16px; font-size: 13px; }
.preheat-chips button.on, .preheat-chips button.on:hover:not(:disabled) { background: var(--hl-accent); border-color: transparent; color: #fff; font-weight: 500; }
.slot-text { display: flex; flex-direction: column; gap: 2px; flex: 1; min-width: 0; }
.slot-pre { display: flex; align-items: center; gap: 4px; font-size: 12.5px; color: var(--hl-accent); --mdc-icon-size: 14px; }
.sum-pre { position: absolute; top: 0; bottom: 0; background: repeating-linear-gradient(135deg, color-mix(in srgb, var(--hl-brand) 55%, var(--card-background-color)) 0 3px, color-mix(in srgb, var(--hl-brand) 15%, var(--card-background-color)) 3px 6px); }
.sum-pre.on { background: repeating-linear-gradient(135deg, var(--hl-brand) 0 3px, color-mix(in srgb, var(--hl-brand) 55%, var(--card-background-color)) 3px 6px); }
.sum-pre.done { background: repeating-linear-gradient(135deg, var(--hl-brand) 0 3px, color-mix(in srgb, var(--hl-brand) 55%, var(--card-background-color)) 3px 6px); }
.sum-pre.late { background: repeating-linear-gradient(135deg, var(--warning-color, #ffa600) 0 3px, color-mix(in srgb, var(--warning-color, #ffa600) 35%, var(--card-background-color)) 3px 6px); }
.ed-inline .ed-body { gap: 10px; }
.page-stack { display: flex; flex-direction: column; gap: 10px; }
.sum-strip-wrap { display: flex; flex-direction: column; gap: 4px; width: 100%; }
.sum-strip { position: relative; display: flex; height: 12px; border-radius: 6px; overflow: hidden; background: var(--hl-off-fill); }
.sum-strip.idle { opacity: .55; }
.sum-strip i { display: block; flex-basis: 0; }
.sum-strip em { position: absolute; top: 0; bottom: 0; width: 3px; margin-left: -1.5px; border-radius: 2px; background: var(--primary-text-color); }
.sum-ticks { display: flex; justify-content: space-between; font-size: 11px; }
.sum-note { width: 100%; }
.ed-inline { display: flex; flex-direction: column; gap: 6px; width: 100%; max-width: 640px; margin: 0 auto; }
.ed-inline .ed-body { flex: none; overflow: visible; padding: 4px 0 24px; }
.ed-back { align-self: flex-start; display: flex; align-items: center; gap: 4px; padding: 6px 10px 6px 2px; border: 0; background: transparent; color: var(--primary-text-color); font-size: 17px; font-weight: 600; --mdc-icon-size: 22px; }
.ed-back:hover:not(:disabled) { background: transparent; }
button.ed-delete, button.ed-delete .ed-text { color: var(--error-color, #db4437); }
.ed-delete .icon-wrap { --mdc-icon-size: 20px; }
.ed-saved { display: flex; align-items: center; justify-content: center; gap: 6px; min-height: 20px; --mdc-icon-size: 16px; }
.ed-saved.warn { color: var(--warning-color, #ffa600); }
.hl-switch { flex: none; position: relative; width: 44px; height: 26px; border-radius: 13px; background: color-mix(in srgb, var(--secondary-text-color) 35%, transparent); transition: background .15s; }
.hl-switch > span { position: absolute; top: 3px; left: 3px; width: 20px; height: 20px; border-radius: 50%; background: #fff; transition: transform .15s; }
.hl-switch.on { background: var(--hl-brand); }
.hl-switch.on > span { transform: translateX(18px); }
.danger-text { color: var(--error-color, #db4437); }

/* Rooms */
.dot-heating { width: 10px; height: 10px; border-radius: 50%; background: var(--hl-accent); box-shadow: 0 0 0 4px color-mix(in srgb, var(--hl-accent) 20%, transparent); flex: none; }
.zone { display: flex; flex-direction: column; gap: 10px; }
.zone h3 { margin: 4px 0 0; }
/* Room for the + button under the last room / device. */
.devices-page { padding-bottom: 72px; }
.add-options { display: flex; flex-direction: column; gap: 8px; }
.add-option { justify-content: flex-start; gap: 14px; padding: 14px; border-radius: 16px; text-align: left; }
.add-text { flex: 1; display: flex; flex-direction: column; gap: 2px; }
.add-text b { font-size: 16px; font-weight: 500; }
.room.heating { --hl-accent: var(--hl-heat); }
.chip.heating { background: color-mix(in srgb, var(--hl-heat) 16%, transparent); color: var(--hl-heat); }
.room-now { display: flex; align-items: flex-end; justify-content: space-between; gap: 16px; flex-wrap: wrap; }
.room-temp { font-size: 44px; font-weight: 300; line-height: 1; font-variant-numeric: tabular-nums; }
.room-temp .unit { font-size: 18px; margin-left: 2px; color: var(--secondary-text-color); vertical-align: top; }
.room-target { display: flex; flex-direction: column; align-items: flex-end; gap: 6px; }
.valves { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; }
.valve { display: flex; align-items: center; gap: 10px; padding: 9px 0; border-top: 1px solid var(--divider-color); font-size: 14px; }
.valve.off { opacity: .6; }
.valve-icon { color: var(--secondary-text-color); --mdc-icon-size: 18px; }
.valve-icon.heating { color: var(--hl-heat); }
.valve-name { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.valve-temps { font-variant-numeric: tabular-nums; white-space: nowrap; }
.battery { display: inline-flex; align-items: center; gap: 3px; font-size: 12px; color: var(--secondary-text-color); font-variant-numeric: tabular-nums; }
.battery .icon-wrap { --mdc-icon-size: 16px; }
.battery.low { color: var(--warning-color, #ffa600); font-weight: 500; }
.room-editor h2 { margin: 0; }
.field { display: flex; flex-direction: column; gap: 6px; border: 0; padding: 0; margin: 0; min-width: 0; }
.field > span, .field legend { font-size: 13px; font-weight: 500; color: var(--secondary-text-color); padding: 0; margin-bottom: 6px; }
.field input[type=text], .field select { width: 100%; max-width: 420px; }
.checklist { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 16px; padding: 6px 0; }
.checklist > .muted { width: 100%; }
.pick { display: inline-flex; align-items: center; gap: 6px; font-size: 14px; cursor: pointer; }

/* A device's own page (heating or hot water), opened from its Overview card */
.device-page { display: flex; flex-direction: column; gap: 16px; width: 100%; max-width: 640px; margin: 0 auto; }
.device-page .history { max-width: none; }
.page-title { display: flex; flex-direction: column; }
.page-title h2 { font-size: 24px; font-weight: 700; }
.page-tabs { margin-top: -6px; }
.card.device.page .device-head, .device-head.static { cursor: default; }
.device-head.static:hover { background: transparent; }
.room-device.off { opacity: .6; }
/* Devices tab: about the hardware, not controlling it */
.card.hw { gap: 12px; padding: 18px; }
.card.hw.off .device-name, .card.hw.off .facts { opacity: .6; }
.hw-head { display: flex; align-items: center; gap: 12px; }
.online { display: inline-flex; align-items: center; gap: 6px; font-size: 13px; color: var(--secondary-text-color); white-space: nowrap; }
.online i { width: 8px; height: 8px; border-radius: 50%; background: var(--success-color, #43a047); }
.online.no { color: var(--warning-color, #ffa600); }
.online.no i { background: var(--warning-color, #ffa600); }
.facts { display: flex; flex-wrap: wrap; gap: 6px; }
.fact { display: inline-flex; align-items: center; gap: 5px; padding: 5px 10px; border-radius: 999px; background: var(--hl-soft); font-size: 13px; color: var(--secondary-text-color); }
.fact .icon-wrap { --mdc-icon-size: 15px; }
.fact.warn { color: var(--warning-color, #ffa600); background: color-mix(in srgb, var(--warning-color, #ffa600) 14%, transparent); font-weight: 500; }
.hw-links { display: flex; gap: 8px; border-top: 1px solid var(--divider-color); margin: 0 -18px -18px; padding: 6px 8px; }
.hw-link { flex: 1; justify-content: space-between; border: 0; background: transparent; padding: 10px; font-weight: 500; }
.hw-link .icon-wrap { color: var(--secondary-text-color); }
/* The page title already names it. */
.card.device.page .device-icon, .card.device.page .device-name { display: none; }
.history-title { font-size: 24px; font-weight: 700; margin: 4px 0 -4px; }
.card.device.page .device-head:hover { background: transparent; }

/* Stats: heating history, after the Hive app's */
.history { display: flex; flex-direction: column; gap: 16px; width: 100%; max-width: 640px; margin: 0 auto; }
/* Underlined tabs: receivers on Stats, Control · Schedule · History on a device page. */
.history-tabs, .page-tabs { display: flex; border-bottom: 1px solid var(--divider-color); overflow-x: auto; scrollbar-width: none; }
.history-tabs button, .page-tabs button { flex: 1 0 auto; border: 0; border-radius: 0; background: transparent; padding: 12px 16px; color: var(--secondary-text-color); border-bottom: 2px solid transparent; margin-bottom: -1px; }
.history-tabs button.on, .page-tabs button.on { color: var(--hl-brand); border-bottom-color: var(--hl-brand); font-weight: 500; }
.history-controls { display: flex; justify-content: space-between; gap: 12px; }
.history-toggle { display: inline-flex; gap: 2px; padding: 4px; border-radius: 999px; background: var(--hl-soft); }
.history-toggle button { min-width: 44px; height: 40px; padding: 0 14px; border: 0; border-radius: 999px; background: transparent; font-weight: 600; color: var(--primary-text-color); }
.history-toggle button.wide { min-width: 60px; }
.history-toggle button.on, .history-toggle button.on:hover:not(:disabled) { background: var(--hl-brand); color: #fff; }
.history-toggle .icon-wrap { --mdc-icon-size: 22px; }
.history-date { display: flex; align-items: center; justify-content: space-between; }
.history-date .round { width: 40px; height: 40px; }
.history-range { display: inline-flex; align-items: center; gap: 8px; padding: 8px 16px; border-radius: 999px; background: color-mix(in srgb, var(--hl-brand) 10%, transparent); color: var(--hl-brand); font-weight: 500; }
.history-range .icon-wrap { --mdc-icon-size: 18px; }
.history-summary { display: flex; align-items: center; padding: 22px 12px; border-radius: 18px; background: color-mix(in srgb, var(--hl-brand) 7%, var(--card-background-color)); border: 1px solid var(--divider-color); }
.history-summary > div { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 4px; text-align: center; }
.history-summary b { font-size: 30px; font-weight: 500; letter-spacing: -.01em; font-variant-numeric: tabular-nums; }
.history-summary i { width: 1px; align-self: stretch; background: var(--divider-color); }
.history-note { margin: -6px 0 0; text-align: center; }
.history-empty { text-align: center; margin: 24px 0; }
.history-rows { display: flex; flex-direction: column; gap: 6px; }
.history-key { align-self: flex-end; display: inline-flex; align-items: center; gap: 4px; }
.history-key .icon-wrap { --mdc-icon-size: 16px; }
.history-row { display: grid; grid-template-columns: 64px 1fr auto; align-items: center; gap: 12px; min-height: 40px; }
.history-day { font-size: 15px; color: var(--secondary-text-color); white-space: nowrap; }
.history-day span { display: inline-block; min-width: 20px; margin-left: 4px; }
.history-bar { display: flex; align-items: center; gap: 8px; min-width: 0; }
.history-bar i { display: block; height: 14px; max-width: calc(100% - 64px); border-radius: 999px; background: var(--hl-brand); flex: none; }
.history-value { font-size: 15px; font-variant-numeric: tabular-nums; white-space: nowrap; }
.history-temps { display: inline-flex; gap: 10px; padding: 4px 10px; border-radius: 10px; background: var(--hl-soft); font-size: 13px; color: var(--secondary-text-color); font-variant-numeric: tabular-nums; }
.history-temps span { color: var(--primary-text-color); }
.history-row.with-outdoor { grid-template-columns: 64px 1fr auto auto; }
.history-key.with-outdoor { display: flex; justify-content: flex-end; gap: 16px; align-self: stretch; }
.history-key span { display: inline-flex; align-items: center; gap: 4px; }
.history-outdoor { min-width: 52px; text-align: right; font-size: 13px; color: var(--secondary-text-color); font-variant-numeric: tabular-nums; white-space: nowrap; }
.history-hint { text-align: center; margin: 0; }

/* Settings: grouped rows, like a phone's settings */
.settings { display: flex; flex-direction: column; gap: 24px; width: 100%; max-width: 640px; margin: 0 auto; }
.settings-section { display: flex; flex-direction: column; gap: 8px; }
.settings-section h3 { margin: 0 4px; font-size: 13px; font-weight: 600; letter-spacing: .04em; text-transform: uppercase; color: var(--secondary-text-color); }
.settings-help { margin: -2px 4px 2px; }
.settings-group { display: flex; flex-direction: column; border: 1px solid var(--divider-color); border-radius: var(--hl-radius); background: var(--card-background-color); overflow: hidden; }
.settings-row { display: flex; align-items: center; gap: 14px; padding: 14px 16px; min-height: 64px; flex-wrap: wrap; text-align: left; width: 100%; border: 0; border-radius: 0; background: transparent; justify-content: flex-start; transition: background .15s; }
.settings-group > * + * { border-top: 1px solid var(--divider-color); }
.settings-row.link:hover:not(:disabled) { background: var(--hl-soft); }
.settings-row.add .settings-text > span:first-child { color: var(--hl-brand); font-weight: 500; }
.settings-text { flex: 1 1 180px; display: flex; flex-direction: column; gap: 2px; min-width: 0; font-size: 15px; }
.settings-row select { max-width: 220px; }
.onboarding { max-width: 560px; gap: 14px; }
.onboarding h2 { margin: 0; text-align: center; }
.onboarding-body { display: flex; flex-direction: column; gap: 12px; }
.onboarding-body p { margin: 0; line-height: 1.45; }
.onboarding-dots { display: flex; justify-content: center; gap: 6px; }
.onboarding-dots i { width: 8px; height: 8px; border-radius: 50%; background: var(--divider-color); }
.onboarding-dots i.past { background: color-mix(in srgb, var(--hl-brand) 45%, transparent); }
.onboarding-dots i.on { background: var(--hl-brand); width: 20px; border-radius: 4px; }
.onboarding-actions { display: flex; gap: 10px; justify-content: flex-end; align-items: center; }
.onboarding-actions .sheet-go { flex: 1; }
.room-control { display: flex; flex-direction: column; gap: 14px; }
.room-control .room-sensor-note { margin-top: 0; justify-content: flex-start; text-align: left; }
.room-mode-note { margin: -4px 0 0; }
.room-schedule-page { max-width: none; display: flex; flex-direction: column; gap: 12px; }
.room-schedule-page .room-schedule-head { justify-content: flex-end; }
.tidy-action { min-width: 0; height: 40px; padding: 0 18px; font-size: 15px; }
.stepper .round { touch-action: manipulation; user-select: none; -webkit-user-select: none; -webkit-touch-callout: none; }
.settings-chevron { color: var(--secondary-text-color); }
.settings-controls { display: flex; gap: 16px; flex-wrap: wrap; margin-left: auto; }
.adjust { display: flex; flex-direction: column; align-items: center; gap: 4px; }
.adjust .stepper-value { min-width: 72px; text-align: center; }
@media (max-width: 600px) { .settings-controls { width: 100%; justify-content: flex-end; } .valve-find-label { display: none; } .valve-find { width: 36px; height: 36px; padding: 0; } }
code { font-size: 12px; padding: 1px 5px; border-radius: 5px; background: var(--hl-soft); }

@media (max-width: 600px) {
  /* Room at the bottom for the tab bar (and the phone's home indicator). */
  main { padding: 12px 8px calc(88px + env(safe-area-inset-bottom)); gap: 12px; overflow-x: clip; }
  .card { padding: 14px; }
  .grid { grid-template-columns: 1fr; }
  .device-grid { grid-template-columns: 1fr; }
    .device-big { font-size: 46px; }
  .sheet-backdrop { align-items: flex-end; padding: 0; }
  .fab-wrap { right: 16px; bottom: calc(84px + env(safe-area-inset-bottom)); }
  /* Above the bottom tab bar. */
  .sched-save { bottom: calc(84px + env(safe-area-inset-bottom)); }
  /* A page has no tab bar: only the home indicator to clear. */
  .on-page main { padding-bottom: calc(24px + env(safe-area-inset-bottom)); }
  .device-page { --hl-pull: 28px; }
  .room-page { --hl-pull: 32px; }
  .page-reading { font-size: 68px; }
  .on-page .sched-save { bottom: calc(12px + env(safe-area-inset-bottom)); }
  .sched.embedded .sched-save { bottom: 0; right: auto; }
  .sheet.ed { max-height: calc(100vh - 24px); }
  .ed-head { padding-top: 8px; }
  .ed-head .sheet-handle { display: block; align-self: center; }
  .ed-body { padding: 16px 16px 20px; }
  .ed-foot { padding-bottom: calc(12px + env(safe-area-inset-bottom)); }
  .sheet { max-width: none; border-radius: 24px 24px 0 0; padding-bottom: calc(18px + env(safe-area-inset-bottom)); animation: hl-rise .2s ease-out; }
  /* Phones: the tabs become a bar along the bottom, in thumb reach. */
  .tabs { position: fixed; left: 0; right: 0; bottom: 0; z-index: 3; margin: 0; gap: 0; justify-content: space-around;
    padding: 6px 8px calc(6px + env(safe-area-inset-bottom)); overflow: visible;
    background: var(--card-background-color); color: var(--primary-text-color); border-top: 1px solid var(--divider-color); }
  .tabs button { flex: 1 1 0; flex-direction: column; gap: 2px; height: 54px; padding: 0; border-radius: 14px; font-size: 11.5px; letter-spacing: 0; opacity: .7; }
  .tabs button:hover:not(:disabled) { background: transparent; }
  .tabs button.on, .tabs button.on:hover:not(:disabled) { background: transparent; color: var(--hl-heat); opacity: 1; }
  .tabs .icon-wrap { --mdc-icon-size: 22px; padding: 3px 16px; border-radius: 999px; transition: background .15s; }
  .tabs button.on .icon-wrap { background: color-mix(in srgb, var(--hl-heat) 16%, transparent); }
}
`;
