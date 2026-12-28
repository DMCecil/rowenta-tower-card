#!/usr/bin/env python3
"""Build docs/mockups/modes-ab.html – static mockup comparing two mode-selector layouts."""
import pathlib
import re

root = pathlib.Path('/opt/data/profiles/homeassistant/workspace/rowenta-tower-card')
css = (root / 'src' / 'styles.js').read_text().split('export const styles = css`', 1)[1].rsplit('`;', 1)[0]

# map the shadow-DOM selectors onto a mockup wrapper
css = css.replace(':host([off])', '.card[data-off]')
css = css.replace(':host([cool])', '.card[data-cool]')
css = css.replace(':host', '.card')
css = css.replace('ha-card.theme-glass', '.ha-card.theme-glass')
css = css.replace('ha-card.theme-ha', '.ha-card.theme-ha')
css = css.replace('ha-card {', '.ha-card {')

extra = """
  /* ── mockup shell ─────────────────────────────────────────── */
  html, body { margin: 0; padding: 0; }
  body {
    font-family: Roboto, Inter, system-ui, -apple-system, "Segoe UI", sans-serif;
    background: #eef1f5; color: #10151c;
    --primary-text-color: #10151c; --secondary-text-color: #5d6673;
    --ha-card-background: #ffffff; --card-background-color: #ffffff;
    padding: 22px 20px 60px;
  }
  body.dark { background: #0b0f14; color: #e9ecf1;
    --primary-text-color: #e9ecf1; --secondary-text-color: #98a0ab;
    --ha-card-background: #14181f; }
  .mock-head { max-width: 1320px; margin: 0 auto 18px; display: flex; align-items: center; gap: 12px; }
  .mock-head h1 { font-size: 17px; font-weight: 700; margin: 0; letter-spacing: -0.01em; flex: 1; }
  .mock-head button { background: rgba(0,0,0,.06); border: 1px solid rgba(0,0,0,.14); border-radius: 999px;
    padding: 7px 14px; font: 600 12px/1 inherit; color: inherit; cursor: pointer; }
  body.dark .mock-head button { background: rgba(255,255,255,.08); border-color: rgba(255,255,255,.18); }
  .grid { max-width: 1320px; margin: 0 auto; display: grid; grid-template-columns: repeat(auto-fit, minmax(330px, 1fr)); gap: 24px; align-items: start; }
  .col { display: flex; flex-direction: column; gap: 10px; }
  .tag { font: 700 11px/1.4 inherit; letter-spacing: .14em; text-transform: uppercase; color: #9aa4b2; }
  .tag b { color: #2e7c8c; }
  body.dark .tag b { color: #7fd6e8; }
  .note { font-size: 12.5px; line-height: 1.45; color: #5d6673; margin: 0; }
  body.dark .note { color: #98a0ab; }
  .note code { font-size: 11.5px; }
  .spacer { height: 10px; }
  .hint-line { margin-top: 8px; }

  /* ── Option A: segmented "profile" control ───────────────── */
  .profile-pill {
    display: grid; grid-template-columns: repeat(3, 1fr);
    margin-top: 10px; padding: 3px; gap: 3px;
    border-radius: 999px; background: var(--rtc-surface);
    border: 1px solid var(--rtc-hairline);
  }
  .profile-pill button {
    height: 32px; border: none; border-radius: 999px; background: transparent;
    color: color-mix(in srgb, var(--rtc-text) 68%, transparent);
    font: 600 12px/1 inherit; cursor: pointer;
  }
  .profile-pill button.active {
    background: var(--rtc-soft); color: var(--rtc-accent-ink);
    box-shadow: inset 0 0 0 1px var(--rtc-soft-line);
  }

  /* ── Option B: collapsed mode row ────────────────────────── */
  .mode-summary {
    display: flex; align-items: center; gap: 9px; width: 100%;
    margin-top: 12px; height: 44px; padding: 0 14px;
    border-radius: 14px; border: 1px solid var(--rtc-hairline);
    background: var(--rtc-surface); color: var(--rtc-text);
    font: 600 13.5px/1 inherit; cursor: pointer;
  }
  .mode-summary ha-icon { --mdc-icon-size: 19px; color: var(--rtc-accent-ink); }
  .mode-summary .chev { margin-left: auto; color: var(--rtc-muted); --mdc-icon-size: 20px;
    transition: transform .2s ease; }
  .mode-summary[aria-expanded="true"] .chev { transform: rotate(180deg); }
  .mode-summary .muted-part { color: var(--rtc-muted); font-weight: 500; }
  .mode-panel { margin-top: 10px; }
  .mode-panel[hidden] { display: none; }
  .mode-panel .group-label { font: 700 10px/1 inherit; letter-spacing: .16em; text-transform: uppercase;
    color: var(--rtc-muted); margin: 12px 0 8px; }
  .mode-panel .group-label:first-child { margin-top: 0; }
  .profile-pill.inactive { opacity: .62; }
  .card[data-off] .mode-panel { margin-top: 10px; }
  .wrap > .mode-panel:only-child { padding-top: 4px; }
  .mode-panel .row { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
  .mode-panel .row + .row { margin-top: 10px; }
"""

ICONS = {
    'power': 'M16.56 5.44l-1.45 1.45A5.969 5.969 0 0 1 18 12a6 6 0 1 1-12 0c0-2.1 1.1-3.96 2.76-5L7.32 5.49A8 8 0 1 0 16.56 5.44M13 3h-2v10h2V3z',
    'fire': 'M17.66 11.2c-.23-.3-.51-.56-.77-.82-.67-.6-1.43-1.03-2.07-1.66C13.33 7.26 13 4.85 13.95 3c-.95.23-1.78.75-2.49 1.32-2.59 2.08-3.61 5.75-2.39 8.9.04.1.08.2.08.33 0 .22-.15.42-.35.5-.23.1-.47.04-.66-.12a.58.58 0 0 1-.14-.17c-1.13-1.43-1.31-3.48-.55-5.12C5.78 10 4.87 12.3 5 14.47c.06.5.12 1 .29 1.5.14.6.41 1.2.71 1.73 1.08 1.73 2.95 2.97 4.96 3.22 2.14.27 4.43-.12 6.07-1.6 1.83-1.66 2.47-4.32 1.53-6.6l-.13-.26c-.21-.46-.77-1.26-.77-1.26m-3.16 6.3c-.28.24-.74.5-1.1.6-1.12.4-2.24-.16-2.9-.82 1.19-.28 1.9-1.16 2.11-2.05.17-.8-.15-1.46-.28-2.23-.12-.74-.1-1.37.17-2.06.19.38.39.76.63 1.06.77 1 1.98 1.44 2.24 2.8.04.14.06.28.06.43.03.82-.33 1.72-.93 2.27z',
    'snowflake': 'M20.79 13.5l-2.34 4.05h-2.12l1.09-1.89-1.15-2h4.52zm-3.71-6.9L19.5 4.5l1.5 2.6-2.42 4.2-2.1-.02 1.1-1.9-1.15-1.99 1.65-1.05zM12 2l2.25 3.89h-2.25v2.36L14 10.1V8.29h2.06l-1.15 2 1.15 2H12v2.36h2.25L12 18.5l-2.25-3.85H12V12.3H7.94l1.15-2-1.15-2H12v1.8l2-1.85V5.89H11.75L12 2zm-6.35 6.6h4.52l-1.15 2 1.09 1.89H8.03L5.69 8.44 7.2 5.5l1.5 2.6-1.05.5zm-.46 4.9l1.09 1.89L7.2 17.4l-1.5-2.6 2.4-4.2h2.1l-1.1 1.9 1.15 2H5.19z',
    'thermometer': 'M15 13V5a3 3 0 0 0-6 0v8a5 5 0 1 0 6 0m-3-9a1 1 0 0 1 1 1v3h-2V5a1 1 0 0 1 1-1Z',
    'chevron': 'M7.41 8.58L12 13.17l4.59-4.59L18 10l-6 6-6-6 1.41-1.42z',
    'auto': 'M12.5 3A9.5 9.5 0 0 0 3 12.5 9.5 9.5 0 0 0 12.5 22a9.5 9.5 0 0 0 9.5-9.5A9.5 9.5 0 0 0 12.5 3m0 2c1.1 0 2.1.3 3 .8V8a2 2 0 0 1-2 2h-1v3.5c0 .6-.4 1-1 1H9v-2H7.5c-.6 0-1-.4-1-1V9.4c0-.3.1-.5.3-.7l1.4-1.4c.2-.2.4-.3.7-.3H12V5.2c.2 0 .4-.2.5-.2m-2 7.5h2v2h-2v-2m7.5-2.5c.4 0 .8.3 1 .7l.9 2.1c.1.3.1.6 0 .9l-1.3 3c-.2.5-.7.8-1.2.8h-2v-2h1.8l1-2.3-1-2.2h-1.8v-2h2.6z',
}


def icon(name: str) -> str:
    d = ICONS[name]
    return (
        f'<ha-icon icon="{name}" data-name="{name}"></ha-icon>'
    )


icon_script = (
    '<script>\n'
    '  const ICON_PATHS = ' + repr(ICONS).replace("'", '"') + ';\n'
    '  class HAIcon extends HTMLElement {\n'
    '    constructor() { super(); this.attachShadow({ mode: "open" }); }\n'
    '    connectedCallback() {\n'
    '      const name = (this.getAttribute("icon") || "").toLowerCase();\n'
    '      const d = ICON_PATHS[name] || ICON_PATHS.fire;\n'
    '      this.shadowRoot.innerHTML = `<svg viewBox="0 0 24 24" style="width:100%;height:100%;display:block" fill="currentColor"><path d="${d}"/></svg>`;\n'
    '      this.style.display = "inline-flex"; this.style.width = "var(--mdc-icon-size, 20px)"; this.style.height = "var(--mdc-icon-size, 20px)";\n'
    '    }\n'
    '  }\n'
    '  if (!customElements.get("ha-icon")) customElements.define("ha-icon", HAIcon);\n'
    '</script>'
)


def dial() -> str:
    import math
    r = 78
    c = 2 * math.pi * r
    sweep = 0.75
    track = c * sweep
    frac = (23 - 7) / (35 - 7)
    prog = track * frac
    ticks = []
    for f in (0, 0.25, 0.5, 0.75, 1):
        a = (135 + 270 * f) * math.pi / 180
        ticks.append(
            f'<circle class="tick {"here" if abs(f - frac) < 0.06 else ""}" cx="{100 + 60 * math.cos(a):.1f}" cy="{100 + 60 * math.sin(a):.1f}" r="2.2"></circle>'
        )
    return f'''
      <div class="hero">
        <div class="dial-wrap">
          <svg class="dial" viewBox="0 0 200 200" role="img" aria-label="Setpoint">
            <defs>
              <linearGradient id="rtc-grad-A" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="var(--rtc-accent)" />
                <stop offset="100%" stop-color="var(--rtc-accent-2)" />
              </linearGradient>
            </defs>
            <text class="scale-text" x="24" y="172" text-anchor="middle">7°</text>
            <text class="scale-text" x="176" y="172" text-anchor="middle">35°</text>
            <circle class="track" cx="100" cy="100" r="{r}" transform="rotate(135 100 100)"
              stroke-dasharray="{track:.0f} {c:.0f}"></circle>
            <circle class="progress" cx="100" cy="100" r="{r}" transform="rotate(135 100 100)"
              stroke-dasharray="{prog:.0f} {c:.0f}"></circle>
            {''.join(ticks)}
          </svg>
          <div class="hub">
            <div class="setpoint">23<span class="deg">°</span></div>
            <div class="hub-label">Setpoint</div>
          </div>
        </div>
      </div>'''


def power_row() -> str:
    return '''
      <div class="power-row">
        <button class="round step" aria-label="Setpoint −">−</button>
        <button class="round power" aria-label="On / Off"><ha-icon icon="power"></ha-icon></button>
        <button class="round step" aria-label="Setpoint +">+</button>
      </div>'''


def speed_panel() -> str:
    segs = ''.join(
        f'<div class="seg {"on" if n <= 6 else ""} {"here" if n == 6 else ""}" data-level="{n}"></div>' for n in range(1, 13)
    )
    return f'''
      <section class="panel">
        <div class="panel-head">
          <span class="panel-title">Speed</span>
          <span class="panel-value"><b>6</b> / 12</span>
        </div>
        <div class="segs disabled" role="slider" aria-valuenow="6" aria-valuemin="1" aria-valuemax="12" aria-disabled="true">
          {segs}
        </div>
        <div class="ticks"><span>1</span><span>12</span></div>
        <div class="hint-line">Speed is editable in Cool (manual) only</div>
      </section>'''


def header() -> str:
    return '''
      <div class="header">
        <div>
          <div class="kicker">Rowenta Eclipse 3in1</div>
          <h1 class="title">Rowenta Sala</h1>
          <div class="status"><span class="dot"></span><span>Off</span></div>
        </div>
        <div class="badge"><ha-icon icon="thermometer"></ha-icon>20.0 °C</div>
      </div>'''


def stats() -> str:
    return '''
      <section class="panel">
        <div class="split">
          <div>
            <div class="stat-label">Air quality</div>
            <div class="stat-value">6<small>µg/m³</small></div>
            <div class="mini-row"><span class="pill good">Great</span></div>
            <div class="mini-bar"><i style="width:94%"></i></div>
          </div>
          <div>
            <div class="stat-label">Filter</div>
            <div class="stat-value">1420<small>h left</small></div>
            <div class="mini-row"><span class="tiny">used 80 h</span>
              <button class="link-btn">Reset</button></div>
            <div class="mini-bar filter-bar"><i style="width:94.7%"></i></div>
          </div>
        </div>
      </section>'''


option_a_modes = '''
      <div class="modes">
        <button class="mode active" aria-pressed="true"><ha-icon icon="fire"></ha-icon>Warm</button>
        <button class="mode" aria-pressed="false"><ha-icon icon="snowflake"></ha-icon>Cool</button>
      </div>
      <div class="profile-pill" role="group" aria-label="Profile">
        <button class="active">Manual</button>
        <button>Comfort</button>
        <button>Silent</button>
      </div>'''

def option_b_modes(expanded: bool) -> str:
    return f'''
      <button class="mode-summary" aria-expanded="{'true' if expanded else 'false'}">
        <ha-icon icon="fire"></ha-icon>
        <span>Warm <span class="muted-part">· Manual</span></span>
        <ha-icon icon="chevron" class="chev"></ha-icon>
      </button>
      <div class="mode-panel" {'' if expanded else 'hidden'}>
        <div class="group-label">Warm</div>
        <div class="profile-pill">
          <button class="active">Manual</button>
          <button>Comfort</button>
          <button>Silent</button>
        </div>
        <div class="group-label">Cool</div>
        <div class="profile-pill inactive">
          <button>Manual</button>
          <button>Smart</button>
          <button>Sleep</button>
        </div>
      </div>'''


def card(modes_html: str, wide: bool = False) -> str:
    return f'''
      <div class="card" data-off>
        <div class="ha-card theme-glass">
          <div class="wrap">
            {header()}
            {dial()}
            {power_row()}
            {modes_html}
            {speed_panel()}
            {stats()}
          </div>
        </div>
      </div>'''


html = f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Rowenta Tower Card — mode selector mockups</title>
<style>
{css}
{extra}
</style>
</head>
<body>
  <div class="mock-head">
    <h1>Mode selector — two ways to show the six DP 3 modes</h1>
    <button id="themeBtn">dark</button>
  </div>
  <div class="grid">
    <section class="col">
      <div class="tag">Option A · <b>group + profile</b></div>
      {card(option_a_modes)}
      <p class="note">Warm / Cool stay as two tiles; the four automatic modes fold into one three-step
        segmented control whose labels follow the group — Comfort · Silent when Warm, Smart · Sleep when
        Cool. “Manual” is the only segment that unlocks the controls: the dial in Warm, the speed strip in Cool.</p>
    </section>
    <section class="col">
      <div class="tag">Option B · <b>collapsed row</b></div>
      {card(option_b_modes(False))}
      <p class="note">One compact row shows the current mode; tapping it opens the six choices grouped
        Warm / Cool. Nothing to scan when idle, one extra tap to change. (Click the row in this mockup.)</p>
    </section>
    <section class="col">
      <div class="tag">Option B · <b>expanded</b></div>
      {card(option_b_modes(True))}
      <p class="note">The expanded panel: two labelled segmented rows instead of six loose buttons.
        The row that is not active stays dimmed.</p>
    </section>
  </div>
  {icon_script}
  <script>
    document.getElementById("themeBtn").onclick = () => document.body.classList.toggle("dark");
    document.querySelectorAll(".mode-summary").forEach((btn) => {{
      const panel = btn.nextElementSibling;
      btn.onclick = () => {{
        const open = panel.hasAttribute("hidden");
        panel.toggleAttribute("hidden", !open);
        btn.setAttribute("aria-expanded", String(open));
      }};
    }});
  </script>
</body>
</html>
'''

out = root / 'docs' / 'mockups' / 'modes-ab.html'
out.parent.mkdir(parents=True, exist_ok=True)
out.write_text(html)
print('wrote', out, len(html), 'bytes')
