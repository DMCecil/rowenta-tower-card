import { css } from 'lit';

export const styles = css`
  :host {
    --rtc-accent: #ffb347;
    --rtc-accent-2: #ffd48a;
    --rtc-dial: 178px;
    --rtc-pad: 18px;
    --rtc-text: var(--primary-text-color, #e9ecf1);
    --rtc-muted: var(--secondary-text-color, #98a0ab);
    --rtc-surface: color-mix(in srgb, var(--rtc-text) 5%, transparent);
    --rtc-hairline: color-mix(in srgb, var(--rtc-text) 12%, transparent);
    --rtc-soft: color-mix(in srgb, var(--rtc-accent) 15%, transparent);
    --rtc-soft-line: color-mix(in srgb, var(--rtc-accent) 55%, transparent);
    --rtc-accent-ink: color-mix(in srgb, var(--rtc-accent) 58%, var(--rtc-text));
    display: block;
    color: var(--rtc-text);
    font-family: var(--paper-font-body1_-_font-family, var(--ha-font-family-body, inherit));
  }

  :host([cool]) {
    --rtc-accent: #3fd0ea;
    --rtc-accent-2: #9be8f6;
  }

  :host([off]) {
    --rtc-accent: #8b95a5;
    --rtc-accent-2: #c3cad4;
  }

  ha-card {
    border-radius: var(--rtc-radius, 24px);
    overflow: hidden;
    border: none;
    background: var(--rtc-card-bg, transparent);
    color: var(--rtc-text);
  }

  ha-card.theme-glass {
    background:
      radial-gradient(120% 80% at 50% 0%, color-mix(in srgb, var(--rtc-accent) 10%, transparent) 0%, transparent 60%),
      linear-gradient(165deg, rgba(255, 255, 255, 0.07) 0%, rgba(255, 255, 255, 0.02) 100%),
      var(--ha-card-background, var(--card-background-color, #14181f));
    backdrop-filter: blur(22px) saturate(160%);
    -webkit-backdrop-filter: blur(22px) saturate(160%);
    border: 1px solid var(--rtc-hairline);
    box-shadow: 0 18px 40px rgba(0, 0, 0, 0.34), inset 0 1px 0 rgba(255, 255, 255, 0.07);
  }

  ha-card.theme-ha {
    background: var(--ha-card-background, var(--card-background-color));
    border: 1px solid var(--divider-color, var(--rtc-hairline));
    box-shadow: var(--ha-card-box-shadow, none);
  }

  .wrap {
    padding: var(--rtc-pad) var(--rtc-pad) calc(var(--rtc-pad) - 2px);
  }

  .wrap.compact {
    --rtc-dial: 148px;
    --rtc-pad: 14px;
  }

  /* ── header ───────────────────────────────────────────── */
  .header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 12px;
  }

  .kicker {
    font-size: 10.5px;
    font-weight: 700;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: var(--rtc-accent-ink);
    transition: color 0.3s ease;
  }

  .title {
    margin: 5px 0 0;
    font-size: 24px;
    font-weight: 700;
    letter-spacing: -0.02em;
    line-height: 1.1;
    color: var(--rtc-text);
  }

  .status {
    display: flex;
    align-items: center;
    gap: 7px;
    margin-top: 7px;
    font-size: 13px;
    color: var(--rtc-muted);
  }

  .status b {
    color: var(--rtc-text);
    font-weight: 600;
  }

  .dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: color-mix(in srgb, var(--rtc-text) 26%, transparent);
    flex: none;
  }

  .wrap.on .dot {
    background: var(--rtc-accent);
    box-shadow: 0 0 0 4px var(--rtc-soft), 0 0 14px var(--rtc-accent);
  }

  .badge {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 6px 11px;
    border-radius: 999px;
    border: 1px solid var(--rtc-hairline);
    font-size: 12px;
    font-weight: 600;
    color: var(--rtc-text);
    white-space: nowrap;
  }

  .badge ha-icon {
    --mdc-icon-size: 15px;
    color: var(--rtc-muted);
  }

  /* ── hero dial ────────────────────────────────────────── */
  .hero {
    display: grid;
    place-items: center;
    padding-top: 12px;
  }

  .dial-wrap {
    position: relative;
    width: var(--rtc-dial);
    height: var(--rtc-dial);
  }

  .dial {
    width: 100%;
    height: 100%;
    display: block;
    overflow: visible;
  }

  .dial .track {
    fill: none;
    stroke: color-mix(in srgb, var(--rtc-text) 16%, transparent);
    stroke-width: 11;
    stroke-linecap: round;
  }

  .dial .progress {
    fill: none;
    stroke: url(#rtc-grad);
    stroke-width: 11;
    stroke-linecap: round;
    filter: drop-shadow(0 0 6px color-mix(in srgb, var(--rtc-accent) 45%, transparent));
    transition: stroke-dasharray 0.55s cubic-bezier(0.22, 0.8, 0.25, 1);
  }

  :host([off]) .dial .progress {
    filter: none;
    opacity: 0.85;
  }

  :host([off]) .seg {
    background: color-mix(in srgb, var(--rtc-text) 13%, transparent);
  }

  :host([off]) .seg.on {
    background: color-mix(in srgb, var(--rtc-text) 42%, transparent);
    box-shadow: none;
  }

  :host([off]) .seg.on.here {
    background: color-mix(in srgb, var(--rtc-text) 42%, transparent);
    box-shadow: none;
  }

  :host([off]) .mode.active {
    border-color: var(--rtc-soft-line);
    background: var(--rtc-soft);
    color: color-mix(in srgb, var(--rtc-text) 74%, transparent);
  }

  .dial .tick {
    fill: color-mix(in srgb, var(--rtc-text) 22%, transparent);
  }

  .dial .scale-text {
    fill: color-mix(in srgb, var(--rtc-text) 60%, transparent);
    font-size: 13px;
    font-weight: 600;
    font-family: inherit;
    letter-spacing: 0.02em;
  }

  .dial .tick.here {
    fill: var(--rtc-accent);
  }

  .hub {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    pointer-events: none;
    text-align: center;
  }

  .setpoint {
    font-size: 48px;
    font-weight: 700;
    letter-spacing: -0.04em;
    line-height: 0.95;
    color: var(--rtc-text);
    font-variant-numeric: tabular-nums;
  }

  .wrap.compact .setpoint {
    font-size: 40px;
  }

  .setpoint .deg {
    font-size: 0.5em;
    vertical-align: 0.24em;
    margin-left: 1px;
    color: var(--rtc-accent-ink);
    font-weight: 600;
  }

  .hub-label {
    margin-top: 7px;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: color-mix(in srgb, var(--rtc-text) 62%, transparent);
  }

  .hub-now {
    margin-top: 8px;
    font-size: 12.5px;
    color: var(--rtc-muted);
  }

  .hub-now b {
    color: var(--rtc-text);
    font-weight: 600;
  }

  /* ── power row ────────────────────────────────────────── */
  .power-row {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 20px;
    padding: 10px 0 2px;
  }

  .round {
    border: 1px solid var(--rtc-hairline);
    background: transparent;
    color: var(--rtc-text);
    border-radius: 50%;
    display: grid;
    place-items: center;
    cursor: pointer;
    transition: background 0.2s ease, transform 0.12s ease, border-color 0.2s ease, box-shadow 0.25s ease;
    -webkit-tap-highlight-color: transparent;
  }

  .round.step {
    width: 46px;
    height: 46px;
    font-size: 22px;
    line-height: 1;
    border-color: color-mix(in srgb, var(--rtc-text) 22%, transparent);
    color: color-mix(in srgb, var(--rtc-text) 78%, transparent);
  }

  .round.step:hover {
    background: var(--rtc-surface);
    color: var(--rtc-text);
  }

  .round.power {
    width: 58px;
    height: 58px;
    background: var(--rtc-surface);
  }

  .round.power ha-icon {
    --mdc-icon-size: 26px;
  }

  .wrap.on .round.power {
    background: var(--rtc-accent);
    border-color: transparent;
    color: #0f141a;
    box-shadow: 0 0 0 5px var(--rtc-soft), 0 6px 16px color-mix(in srgb, var(--rtc-accent) 32%, transparent);
  }

  .round:active {
    transform: scale(0.94);
  }

  .round:disabled {
    opacity: 0.3;
    cursor: not-allowed;
  }

  /* ── modes ────────────────────────────────────────────── */
  .modes {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
    padding-top: 12px;
  }

  .mode {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 9px;
    height: 52px;
    border-radius: 16px;
    border: 1px solid var(--rtc-hairline);
    background: var(--rtc-surface);
    color: color-mix(in srgb, var(--rtc-text) 68%, transparent);
    font-size: 13.5px;
    font-weight: 600;
    font-family: inherit;
    cursor: pointer;
    transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease;
  }

  .mode ha-icon {
    --mdc-icon-size: 20px;
  }

  .mode.active {
    color: var(--rtc-accent-ink);
    border-color: var(--rtc-soft-line);
    background: var(--rtc-soft);
  }

  .profile-pill {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 3px;
    margin-top: 10px;
    padding: 3px;
    border-radius: 999px;
    border: 1px solid var(--rtc-hairline);
    background: var(--rtc-surface);
  }

  .profile-pill button {
    height: 32px;
    border: none;
    border-radius: 999px;
    background: transparent;
    color: color-mix(in srgb, var(--rtc-text) 68%, transparent);
    font-family: inherit;
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
    transition: background 0.2s ease, color 0.2s ease, box-shadow 0.2s ease;
  }

  .profile-pill button.active {
    background: var(--rtc-soft);
    color: var(--rtc-accent-ink);
    box-shadow: inset 0 0 0 1px var(--rtc-soft-line);
  }

  .profile-pill button:focus-visible {
    outline: 2px solid var(--rtc-soft-line);
    outline-offset: 1px;
  }

  .hint-line {
    margin-top: 6px;
    text-align: center;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.02em;
    color: color-mix(in srgb, var(--rtc-text) 52%, transparent);
  }

  /* ── chips ────────────────────────────────────────────── */
  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    padding-top: 14px;
  }

  .chip {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    height: 30px;
    padding: 0 11px;
    border-radius: 999px;
    background: var(--rtc-surface);
    color: var(--rtc-muted);
    font-size: 12px;
    font-weight: 600;
    white-space: nowrap;
  }

  .chip ha-icon {
    --mdc-icon-size: 15px;
  }

  .chip.accented {
    color: var(--rtc-accent-ink);
    background: var(--rtc-soft);
  }

  /* ── panels ───────────────────────────────────────────── */
  .panel {
    margin-top: 14px;
    padding: 14px;
    border-radius: 18px;
    background: var(--rtc-surface);
    border: 1px solid var(--rtc-hairline);
  }

  .panel-head {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 10px;
    margin-bottom: 12px;
  }

  .panel-title {
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: var(--rtc-muted);
  }

  .panel-value {
    font-size: 12.5px;
    color: var(--rtc-muted);
    white-space: nowrap;
  }

  .panel-value b {
    color: var(--rtc-text);
    font-size: 15px;
    font-weight: 700;
  }

  /* speed segments */
  .segs {
    display: grid;
    grid-auto-flow: column;
    grid-auto-columns: 1fr;
    gap: 3px;
    height: 30px;
    touch-action: none;
    cursor: pointer;
    user-select: none;
  }

  .seg {
    border-radius: 6px;
    background: color-mix(in srgb, var(--rtc-text) 25%, transparent);
    transition: background 0.12s ease, box-shadow 0.12s ease;
  }

  .seg.on {
    background: color-mix(in srgb, var(--rtc-accent) 82%, transparent);
  }

  .seg.on.here {
    background: var(--rtc-accent);
    box-shadow: 0 0 10px color-mix(in srgb, var(--rtc-accent) 60%, transparent);
  }

  .segs.disabled {
    cursor: default;
  }

  .segs.disabled .seg {
    opacity: 0.6;
  }

  .segs.disabled .seg.on,
  .segs.disabled .seg.on.here {
    background: color-mix(in srgb, var(--rtc-text) 46%, transparent);
    box-shadow: none;
  }

  .segs:focus-visible {
    outline: none;
  }

  .segs:focus-visible .seg {
    box-shadow: inset 0 0 0 1px var(--rtc-muted);
  }

  .ticks .hint {
    text-transform: none;
    letter-spacing: 0.02em;
    font-weight: 600;
    opacity: 0.8;
  }

  .ticks {
    display: flex;
    justify-content: space-between;
    margin-top: 6px;
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.08em;
    color: color-mix(in srgb, var(--rtc-text) 58%, transparent);
  }

  /* air + filter */
  .split {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 14px;
  }

  .split > div + div {
    border-left: 1px solid var(--rtc-hairline);
    padding-left: 14px;
  }

  .stat-label {
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: var(--rtc-muted);
  }

  .stat-value {
    margin-top: 6px;
    font-size: 26px;
    font-weight: 700;
    letter-spacing: -0.03em;
    color: var(--rtc-text);
    font-variant-numeric: tabular-nums;
  }

  .stat-value small {
    font-size: 11.5px;
    font-weight: 600;
    letter-spacing: 0;
    color: var(--rtc-muted);
    margin-left: 4px;
  }

  .pill {
    display: inline-flex;
    align-items: center;
    height: 26px;
    padding: 0 9px;
    border-radius: 999px;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    background: color-mix(in srgb, var(--rtc-text) 10%, transparent);
    color: var(--rtc-text);
  }

  .pill.good {
    background: color-mix(in srgb, #46d39a 20%, transparent);
    color: color-mix(in srgb, #46d39a 45%, var(--rtc-text));
    color: #6be0ad;
  }

  .pill.ok {
    background: color-mix(in srgb, #9bd356 20%, transparent);
    color: color-mix(in srgb, #9bd356 45%, var(--rtc-text));
    color: #b4e070;
  }

  .pill.warn {
    background: color-mix(in srgb, #ffb347 20%, transparent);
    color: color-mix(in srgb, #ffb347 45%, var(--rtc-text));
    color: #ffc470;
  }

  .pill.bad {
    background: color-mix(in srgb, #ff5c5c 20%, transparent);
    color: color-mix(in srgb, #ff5c5c 45%, var(--rtc-text));
    color: #ff8f8f;
  }

  .mini-bar {
    margin-top: 10px;
    height: 5px;
    border-radius: 999px;
    background: color-mix(in srgb, var(--rtc-text) 10%, transparent);
    overflow: hidden;
  }

  .mini-bar i {
    display: block;
    height: 100%;
    border-radius: 999px;
    background: linear-gradient(90deg, #46d39a, #9bd356 45%, #ffb347 75%, #ff5c5c);
    background-size: 200% 100%;
    transition: width 0.4s ease;
  }

  .filter-bar i {
    background: linear-gradient(90deg, #3fbf9b, #74dfbe);
  }

  .filter-bar.low i {
    background: linear-gradient(90deg, #ffb347, #ff6b6b);
  }

  .mini-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    margin-top: 10px;
  }

  .link-btn {
    height: 26px;
    padding: 0 12px;
    border-radius: 999px;
    border: 1px solid color-mix(in srgb, var(--rtc-text) 30%, transparent);
    background: color-mix(in srgb, var(--rtc-text) 6%, transparent);
    color: var(--rtc-text);
    font-size: 11.5px;
    font-weight: 700;
    font-family: inherit;
    cursor: pointer;
    transition: color 0.2s ease, border-color 0.2s ease, background 0.2s ease;
  }

  .link-btn:hover {
    color: var(--rtc-text);
  }

  .link-btn.confirm {
    color: #ff8f8f;
    border-color: color-mix(in srgb, #ff5c5c 55%, transparent);
    background: color-mix(in srgb, #ff5c5c 14%, transparent);
  }

  /* tiles */
  .tiles {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 10px;
  }

  .tile {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 5px;
    padding: 11px 6px 10px;
    border-radius: 14px;
    border: 1px solid var(--rtc-hairline);
    background: transparent;
    color: var(--rtc-muted);
    font-family: inherit;
    font-size: 10.5px;
    font-weight: 600;
    letter-spacing: 0.04em;
    cursor: pointer;
    transition: background 0.2s ease, border-color 0.2s ease, color 0.2s ease;
  }

  .tile ha-icon {
    --mdc-icon-size: 20px;
  }

  .tile .tv {
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0;
    color: var(--rtc-text);
  }

  .tile.active {
    color: var(--rtc-accent-ink);
    border-color: var(--rtc-soft-line);
    background: var(--rtc-soft);
  }

  .tile.active .tv {
    color: var(--rtc-accent-ink);
  }

  .options {
    display: flex;
    gap: 6px;
    margin-top: 10px;
    overflow-x: auto;
    padding-bottom: 2px;
    scrollbar-width: none;
  }

  .options::-webkit-scrollbar {
    display: none;
  }

  .opt {
    flex: none;
    height: 30px;
    padding: 0 13px;
    border-radius: 999px;
    border: 1px solid var(--rtc-hairline);
    background: transparent;
    color: var(--rtc-muted);
    font-family: inherit;
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.18s ease;
  }

  .opt.active {
    color: var(--rtc-accent-ink);
    border-color: var(--rtc-soft-line);
    background: var(--rtc-soft);
  }

  /* banner */
  .banner {
    display: flex;
    align-items: center;
    gap: 9px;
    margin-top: 14px;
    padding: 11px 13px;
    border-radius: 14px;
    font-size: 12.5px;
    font-weight: 600;
    background: color-mix(in srgb, #ff5c5c 15%, transparent);
    border: 1px solid color-mix(in srgb, #ff5c5c 40%, transparent);
    color: #ff9d9d;
  }

  .banner.warn {
    background: color-mix(in srgb, #ffb347 14%, transparent);
    border-color: color-mix(in srgb, #ffb347 40%, transparent);
    color: #ffc470;
  }

  .banner ha-icon {
    --mdc-icon-size: 18px;
  }

  .muted {
    color: var(--rtc-muted);
  }

  .tiny {
    font-size: 11px;
    font-weight: 600;
    color: var(--rtc-muted);
  }

  button:focus-visible {
    outline: 2px solid var(--rtc-accent);
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    * {
      transition: none !important;
    }
  }

  @media (max-width: 330px) {
    :host {
      --rtc-dial: 150px;
      --rtc-pad: 14px;
    }

    .setpoint {
      font-size: 40px;
    }
  }
`;
