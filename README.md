# Rowenta Tower Card

A Lovelace card for the **Rowenta / SEB Eclipse 3in1 Connect** tower heater + fan + air purifier driven through
[LocalTuya](https://github.com/rospogrigio/localtuya).

One card, everything the appliance actually exposes: thermostat dial, all six modes, 12 fan speeds, swing angle,
timer, PM2.5 + air-quality reading, filter life with reset, state light, fault banner.

![Rowenta Tower Card, dark theme](docs/screenshot-dark.png)

<p align="center"><img src="docs/screenshot-light.png" width="330" alt="Rowenta Tower Card, light theme" /></p>

## Install

**Marketplace (recommended)**

1. Marketplace → **Repositories** → **Add** → `https://github.com/DMCecil/rowenta-tower-card`, category
   *Dashboard resource* (plugin).
2. Open **Rowenta Tower Card** → **Install**.
3. Hard-refresh your dashboard (Ctrl/Cmd + Shift + R).

Releases ship `rowenta-tower-card.js` (and `rowenta-tower-card.zip` for the dashboard-resource archive path) so the
Marketplace installs the bundle straight from GitHub.

**Manual**

Copy `dist/rowenta-tower-card.js` to `/config/www/community/rowenta-tower-card/rowenta-tower-card.js` and add it as a
Lovelace resource (module) — or install it as a *Dashboard resource* by hand.

## Requirements

- The unit has to be added through **[LocalTuya](https://github.com/rospogrigio/localtuya)** (as in the original
  Rowenta / SEB Eclipse 3in1 setup: `fan`, `number`, `select`, `sensor`, `light`, `switch` entities).
- **DP 3 must be a `select` entity** (Mode) with the device's real options — `manual_warm`, `day_warm`,
  `night_warm`, `manual_cool`, `day_cool`, `night_cool`. Configured as a `switch` it can neither be read nor switched
  reliably; the card then falls back to `localtuya.set_dp` with only the two manual modes.
- The swing (`select`, DP 101) options are `Off` / `30°` / `60°` / `90°` (the device's enum is `cancel`, `30`, `60`,
  `90`).
- The official **Tuya (cloud) integration is not supported.** Home Assistant maps this appliance to the Tuya `kj`
  category, which exposes a fan, the countdown select, the backlight light and a handful of sensors — but no heat/cool
  mode, no setpoint, no swing and no filter reset, and that integration has no way to write a raw DP. Pointing the
  card at a cloud-integration fan would show a dial without a setpoint, no mode buttons and no swing tile.

## Usage

```yaml
type: custom:rowenta-tower-card
entity: fan.rowenta_sala_fan
```

That is all that is needed: the card finds the rest of the device's entities through the entity registry
(same device, LocalTuya `local_<tuya_id>_<dp>` unique ids) and hides any control your unit does not expose.

| Option | Default | Notes |
| --- | --- | --- |
| `entity` | — | **Required.** The fan entity of the unit (DP 1) |
| `name` | fan's friendly name | Card title |
| `kicker` | `Rowenta Eclipse 3in1` | Small uppercase line above the title |
| `layout.theme` | `glass` | `glass` (translucent, glassmorphism) or `ha` (follow the frontend theme) |
| `layout.density` | `comfortable` | `comfortable` or `compact` |
| `language` | `auto` | `auto`, `en`, `pt` |
| `filter_life` | `1500` | Filter life in hours (DP 16 counts *used* hours, 0–1500) |
| `entities` | — | Override any auto-detected entity id, e.g. `{ swing: select.whatever }` |
| `mode_entity` | — | A `select` entity that exposes the current mode, if you have one |

## What it reads

| Role | DP | Entity |
| --- | --- | --- |
| Power / speed | 1 | `fan.*` (percentage → level 1–12) |
| PM2.5 | 2 | `sensor.*` |
| Mode | 3 | `select.*` — `manual_warm`, `day_warm`, `night_warm`, `manual_cool`, `day_cool`, `night_cool` |
| State light | 8 | `light.*` |
| Filter reset | 11 | `switch.*` |
| Indoor temperature | 12 | `sensor.*` |
| Filter used | 16 | `sensor.*` (hours used, 0–1500) |
| Timer | 18 | `select.*` |
| Timer remaining | 19 | `sensor.*` |
| Air quality | 21 | `sensor.*` (`great` / `good` / `mild` / `medium` / `severe`) |
| Fault code | 22 | `sensor.*` (bitmap → `E1`, `E2`, `FF`, `P4`, `Eu`) |
| Temperature setpoint | 24 | `number.*` |
| Swing | 101 | `select.*` (`Off` / `30°` / `60°` / `90°`) |
| Fan speed level | 102 | `number.*` |
| Actual run speed | 103 | `sensor.*` |
| Filter alarm | 104 | `sensor.*` |

### How entities are found

`hass.entities` in the frontend is the *display* registry and carries no `unique_id`, so the card asks for the full
entity registry (`config/entity_registry/list`, admin-only, cached 5 min) to map the LocalTuya DP ids exactly, and
falls back to state/attribute heuristics (device_class, select options, entity names) for non-admin viewers. The
LocalTuya device identifier `["localtuya", "local_<tuya_id>"]` is read from `hass.devices`, which is available to
everyone, so the mode control keeps working without admin. `entities:` overrides both paths.

### Notes

- **Power** goes through the `fan` entity (DP 1). Do not use the DP 3 switch entity for on/off: it writes a boolean
  into the mode enum.
- **Mode** is a `select`, shown as two controls because the device's six modes are a 2 × 3 matrix: a Warm / Cool tile
  pair for the group and one segmented pill for the profile — `Manual · Comfort · Silent` in Warm,
  `Manual · Smart · Sleep` in Cool. Switching the group keeps the active profile (`Comfort` → `Smart`, `Silent` →
  `Sleep`). Labels are matched case-insensitively (`Warm (manual)`, `manual_warm`, ...), so any label works. Without a
  mode entity the card falls back to `localtuya.set_dp` for the two manual modes and remembers the last one in
  browser storage.
- **Mode gating (device rules):** DP 24 (setpoint) is only writable in *Warm (manual)* and DP 102 (fan speed) only in
  *Cool (manual)*; in every other mode the appliance ignores the write. The card disables the −/+ dial buttons and the
  speed strip accordingly and says why (`Setpoint is editable in Warm (manual) only`).
- **Speed** uses `fan.set_percentage`; the card converts the 12 levels to the exact percentage LocalTuya expects
  (`floor(level * 100 / 12)`). The bars stay editable while the unit is off — the appliance ignores DP 102 until it is
  powered, so LocalTuya turns it on and then applies the level. That is why the panel shows a soft "tap to power on"
  hint while off.
- **Filter reset** asks for a second tap before it writes.

## Development

```bash
npm install
npm run build          # -> dist/rowenta-tower-card.js
npm run watch          # rebuild on change
python3 test/build_demo.py   # -> test/demo.html (mock hass, opens in any browser)
```

`test/demo.html` is a self-contained mock of the card (fake `hass`, no Home Assistant required) used for the
screenshots in this repository.

## Licence

MIT
