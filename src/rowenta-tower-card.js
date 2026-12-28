import { LitElement, html, nothing } from 'lit';
import { styles } from './styles.js';
import {
  CARD_NAME,
  CARD_TAG,
  MODE_DEFS,
  aqTone,
  cachedRegistry,
  classifyMode,
  discoverEntities,
  faultLabels,
  isNumericState,
  loadRegistry,
  parseHourOption,
  pickLanguage,
  pmLevel,
  prettyHours,
} from './const.js';

const MODE_WARM = 'manual_warm';
const MODE_COOL = 'manual_cool';

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

class RowentaTowerCard extends LitElement {
  static styles = styles;

  static properties = {
    _config: { state: true },
    _modeWarm: { state: true },
    _panel: { state: true },
    _confirmReset: { state: true },
    _resetDone: { state: true },
    _pendingSpeed: { state: true },
  };

  constructor() {
    super();
    this._config = {};
    this._hass = null;
    this._roles = {};
    this._tuyaId = null;
    this._watched = [];
    this._entitiesRef = null;
    this._modeWarm = true;
    this._panel = null;
    this._confirmReset = false;
    this._resetDone = false;
    this._pendingSpeed = null;
    this._speedTimer = null;
    this._resetTimer = null;
  }

  /* ── HA plumbing ───────────────────────────────────────── */

  setConfig(config) {
    if (!config || !config.entity) {
      throw new Error('rowenta-tower-card: "entity" (a fan entity) is required');
    }
    this._config = { ...config };
    this._roles = {};
    this._entitiesRef = null;
  }

  getConfig() {
    return this._config;
  }

  set hass(hass) {
    const prev = this._hass;
    this._hass = hass;
    if (!prev || this._entitiesRef !== hass?.entities) {
      this.requestUpdate();
      return;
    }
    const watched = this._watched;
    for (const id of watched) {
      if (prev.states[id] !== hass.states[id]) {
        this.requestUpdate();
        return;
      }
    }
  }

  get hass() {
    return this._hass;
  }

  shouldUpdate() {
    return Boolean(this._hass && this._config?.entity);
  }

  willUpdate() {
    this._resolve();
  }

  connectedCallback() {
    super.connectedCallback();
    if (this.hasUpdated) this.requestUpdate();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    if (this._resetTimer) clearTimeout(this._resetTimer);
    if (this._speedTimer) clearTimeout(this._speedTimer);
  }

  /* ── entity discovery ──────────────────────────────────── */

  _resolve() {
    const hass = this._hass;
    if (!hass) return;
    const entity = this._config.entity;
    const registry = this._registry || cachedRegistry();
    if (this._entitiesRef === hass.entities && this._resolvedFor === entity && this._registryRef === registry) return;
    this._entitiesRef = hass.entities;
    this._resolvedFor = entity;
    this._registryRef = registry;
    if (!registry) this._loadRegistry();
    const { roles, tuyaId } = discoverEntities(hass, entity, this._config.entities, registry);
    if (this._config.mode_entity && hass.states[this._config.mode_entity]) {
      roles.mode = this._config.mode_entity;
    }
    this._roles = roles;
    this._tuyaId = tuyaId;
    this._watched = [...new Set(Object.values(roles))];
    if (tuyaId) {
      try {
        const stored = window.localStorage.getItem(`rowenta-tower-card:mode:${tuyaId}`);
        if (stored === MODE_WARM || stored === MODE_COOL) this._modeWarm = stored === MODE_WARM;
      } catch (err) {
        /* private mode: keep default */
      }
    }
  }

  _loadRegistry() {
    if (this._registryPending) return;
    this._registryPending = true;
    loadRegistry(this._hass)
      .then((list) => {
        this._registryPending = false;
        if (list && this._registry !== list) {
          this._registry = list;
          this._registryRef = undefined;
          this.requestUpdate();
        }
      })
      .catch(() => {
        this._registryPending = false;
      });
  }

  get _t() {
    return pickLanguage(this._hass, this._config.language);
  }

  _state(role) {
    const id = this._roles[role];
    return id ? this._hass.states[id] : undefined;
  }

  _call(domain, service, data) {
    if (!this._hass?.callService) return;
    Promise.resolve(this._hass.callService(domain, service, data)).catch((err) => {
      console.error(`rowenta-tower-card: ${domain}.${service} failed`, err);
    });
  }

  _hasService(domain, service) {
    return Boolean(this._hass?.services?.[domain]?.[service]);
  }

  /* ── actions ───────────────────────────────────────────── */

  _togglePower() {
    const s = this._state('fan');
    if (!s) return;
    if (s.state === 'on') {
      this._call('fan', 'turn_off', { entity_id: this._roles.fan });
    } else {
      this._call('fan', 'turn_on', { entity_id: this._roles.fan });
    }
  }

  _stepSetpoint(direction) {
    const sp = this._state('setpoint');
    if (!sp || !isNumericState(sp.state)) return;
    const min = Number(sp.attributes.min ?? 7);
    const max = Number(sp.attributes.max ?? 35);
    const step = Number(sp.attributes.step ?? 1) || 1;
    const next = clamp(Number(sp.state) + direction * step, min, max);
    this._call('number', 'set_value', { entity_id: this._roles.setpoint, value: next });
  }

  _setSpeed(level) {
    const fan = this._state('fan');
    if (!fan) return;
    const def = MODE_DEFS[this._modeKey()] || { warm: true, manual: true };
    if (!(def.manual && !def.warm)) return; // DP 102 is only writable in "Cool (manual)" 
    const speedCount = this._speedCount(fan);
    const lvl = clamp(Math.round(level), 1, speedCount);
    const percentage = Math.floor((lvl * 100) / speedCount);
    // The unit ignores DP 102 while it is off, so LocalTuya's fan.set_percentage
    // turns it on and then applies the speed. Show the new level straight away.
    this._pendingSpeed = lvl;
    if (this._speedTimer) clearTimeout(this._speedTimer);
    this._speedTimer = setTimeout(() => {
      this._pendingSpeed = null;
      this._speedTimer = null;
      this.requestUpdate();
    }, 8000);
    this._call('fan', 'set_percentage', { entity_id: this._roles.fan, percentage });
  }

  _setMode(key) {
    if (this._roles.mode) {
      const s = this._state('mode');
      const options = s?.attributes?.options || [];
      const option =
        options.find((o) => classifyMode(o) === key) ||
        options.find((o) => String(o).toLowerCase() === key) ||
        key;
      this._call('select', 'select_option', { entity_id: this._roles.mode, option });
      return;
    }
    // No mode entity: write DP 3 directly (only the two manual modes are addressable this way).
    if (key !== MODE_WARM && key !== MODE_COOL) return;
    if (!this._tuyaId || !this._hasService('localtuya', 'set_dp')) return;
    this._call('localtuya', 'set_dp', { device_id: this._tuyaId, value: { 3: key } });
    this._modeWarm = key === MODE_WARM;
    try {
      window.localStorage.setItem(`rowenta-tower-card:mode:${this._tuyaId}`, key);
    } catch (err) {
      /* ignore */
    }
  }

  _selectOption(role, option) {
    if (!this._roles[role]) return;
    this._call('select', 'select_option', { entity_id: this._roles[role], option });
    this._panel = null;
  }

  _toggleLight() {
    const s = this._state('led');
    if (!s) return;
    this._call('light', s.state === 'on' ? 'turn_off' : 'turn_on', {
      entity_id: this._roles.led,
    });
  }

  _resetFilter() {
    if (!this._roles.filter_reset) return;
    if (!this._confirmReset) {
      this._confirmReset = true;
      this._resetTimer = setTimeout(() => {
        this._confirmReset = false;
      }, 4000);
      return;
    }
    this._confirmReset = false;
    if (this._resetTimer) clearTimeout(this._resetTimer);
    const domain = this._roles.filter_reset.split('.')[0];
    this._call(domain, 'turn_on', { entity_id: this._roles.filter_reset });
    this._resetDone = true;
    setTimeout(() => {
      this._resetDone = false;
    }, 4000);
  }

  _togglePanel(name) {
    this._panel = this._panel === name ? null : name;
  }

  /* ── derived values ────────────────────────────────────── */

  _speedCount(fan) {
    const step = Number(fan?.attributes?.percentage_step) || 100 / 12;
    return Math.max(2, Math.round(100 / step));
  }

  _modeKey() {
    const s = this._state('mode');
    if (s && !['unknown', 'unavailable'].includes(s.state)) {
      const key = classifyMode(s.state);
      if (key) return key;
    }
    return this._modeWarm ? MODE_WARM : MODE_COOL;
  }

  _dialFraction(setpoint, min, max) {
    if (!isNumericState(setpoint)) return 0;
    const span = max - min || 1;
    return clamp((Number(setpoint) - min) / span, 0, 1);
  }

  _swingLabel(s, t) {
    if (!s) return '—';
    const v = String(s.state);
    if (['unknown', 'unavailable'].includes(v)) return '—';
    const low = v.toLowerCase();
    if (low === 'cancel' || low === 'off' || low === 'cancel swing') return t.off_txt;
    if (low === 'swing') return t.swing_chip;
    return v.includes('°') ? v : `${v}°`;
  }

  _swingOptionLabel(option, t) {
    const low = String(option).toLowerCase();
    if (low === 'cancel' || low === 'off' || low === 'cancel swing') return t.off_txt;
    if (low === 'swing') return t.swing_chip;
    return String(option).includes('°') ? String(option) : `${option}°`;
  }

  _timerLabel(s, left, t) {
    const minutesLeft = isNumericState(left?.state) ? Number(left.state) : 0;
    if (s && s.state && !['cancel', 'unknown', 'unavailable'].includes(s.state)) {
      const parsed = parseHourOption(s.state);
      if (parsed) return prettyHours(parsed.hours);
      return s.state;
    }
    if (minutesLeft > 0) return prettyHours(Math.round(minutesLeft));
    return t.timer_off;
  }

  /* ── render ────────────────────────────────────────────── */

  render() {
    const hass = this._hass;
    if (!hass) return html``;
    const t = this._t;
    const roles = this._roles;

    const fan = this._state('fan');
    if (!fan) {
      return html`<ha-card class="theme-glass"><div class="wrap">${t.fault}: ${this._config.entity}</div></ha-card>`;
    }

    const isOn = fan.state === 'on';
    const speedCount = this._speedCount(fan);
    const percentage = Number(fan.attributes?.percentage);
    const reportedLevel = Number.isFinite(percentage) ? Math.round(percentage / (100 / speedCount)) : null;
    if (this._pendingSpeed !== null && reportedLevel === this._pendingSpeed) {
      this._pendingSpeed = null;
      if (this._speedTimer) clearTimeout(this._speedTimer);
      this._speedTimer = null;
    }
    const level = this._pendingSpeed ?? reportedLevel;

    const setpointState = this._state('setpoint');
    const spMin = Number(setpointState?.attributes?.min ?? 7);
    const spMax = Number(setpointState?.attributes?.max ?? 35);
    const setpoint = isNumericState(setpointState?.state) ? Number(setpointState.state) : null;

    const indoorState = this._state('temperature');
    const indoor = isNumericState(indoorState?.state) ? Number(indoorState.state) : null;

    const modeKey = this._modeKey();
    const modeDef = MODE_DEFS[modeKey] || { warm: true, manual: true };
    const modeWarm = modeDef.warm;
    const canSetTemp = modeWarm && modeDef.manual;
    const canSetSpeed = !modeWarm && modeDef.manual;
    const warming = isOn && modeWarm;

    const thermostat = {
      accent: warming ? 'warm' : isOn ? 'cool' : 'off',
      frac: this._dialFraction(setpoint, spMin, spMax),
    };

    this.toggleAttribute('off', !isOn);
    this.toggleAttribute('cool', isOn && !modeWarm);

    const title = this._config.name || this._stripName(fan.attributes?.friendly_name) || 'Rowenta';
    const kicker = this._config.kicker || t.kicker;

    const modeLabel = (t.modes && t.modes[modeKey]) || (modeWarm ? t.heating : t.cooling);
    const statusText = isOn
      ? html`${modeLabel}${level ? html` · ${t.level} <b>${level}</b>` : nothing}`
      : html`${fan.state === 'unavailable' ? 'unavailable' : t.off}`;

    return html`
      <ha-card class="theme-${this._config.layout?.theme === 'ha' ? 'ha' : 'glass'}">
        <div class="wrap ${isOn ? 'on' : ''} ${this._config.layout?.density === 'compact' ? 'compact' : ''}">
          ${this._renderHeader(t, kicker, title, statusText, indoor)}
          ${this._renderDial(t, thermostat, setpoint, indoor, spMin, spMax)} ${this._renderPowerRow(t, canSetTemp)}
          ${this._renderModes(t, modeKey)} ${this._renderSpeed(t, fan, level, speedCount, isOn, canSetSpeed)}
          ${this._renderAir(t)} ${this._renderControls(t)} ${this._renderBanners(t)}
        </div>
      </ha-card>
    `;
  }

  _stripName(name) {
    if (!name) return '';
    return String(name)
      .replace(/\s+(fan|ventilador|fan\s*\d*)$/i, '')
      .trim();
  }

  _renderHeader(t, kicker, title, status, indoor) {
    return html`
      <div class="header">
        <div>
          <div class="kicker">${kicker}</div>
          <h1 class="title">${title}</h1>
          <div class="status"><span class="dot"></span><span>${status}</span></div>
        </div>
        ${indoor !== null
          ? html`<div class="badge"><ha-icon icon="mdi:thermometer"></ha-icon>${indoor.toFixed(1)} °C</div>`
          : nothing}
      </div>
    `;
  }

  _renderDial(t, thermostat, setpoint, indoor, spMin, spMax) {
    const r = 78;
    const c = 2 * Math.PI * r;
    const sweep = 0.75;
    const trackLen = c * sweep;
    const progressLen = trackLen * thermostat.frac;
    const ticks = [0, 0.25, 0.5, 0.75, 1].map((f) => {
      const angle = (135 + 270 * f) * (Math.PI / 180);
      const rt = 60;
      return {
        x: 100 + rt * Math.cos(angle),
        y: 100 + rt * Math.sin(angle),
        here: Math.abs(f - thermostat.frac) < 0.06,
      };
    });

    return html`
      <div class="hero">
        <div class="dial-wrap">
          <svg class="dial" viewBox="0 0 200 200" role="img" aria-label=${t.setpoint}>
            <defs>
              <linearGradient id="rtc-grad" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="var(--rtc-accent)" />
                <stop offset="100%" stop-color="var(--rtc-accent-2)" />
              </linearGradient>
            </defs>
            <text class="scale-text" x="24" y="172" text-anchor="middle">${spMin}°</text>
            <text class="scale-text" x="176" y="172" text-anchor="middle">${spMax}°</text>
            <circle
              class="track"
              cx="100"
              cy="100"
              r=${r}
              transform="rotate(135 100 100)"
              stroke-dasharray=${`${trackLen} ${c}`}
            ></circle>
            <circle
              class="progress"
              cx="100"
              cy="100"
              r=${r}
              transform="rotate(135 100 100)"
              stroke-dasharray=${`${progressLen} ${c}`}
            ></circle>
            ${ticks.map((tk) => html`<circle class="tick ${tk.here ? 'here' : ''}" cx=${tk.x} cy=${tk.y} r="2.2"></circle>`)}
          </svg>
          <div class="hub">
            <div class="setpoint">${setpoint !== null ? Math.round(setpoint) : '--'}<span class="deg">°</span></div>
            <div class="hub-label">${t.setpoint}</div>
          </div>
        </div>
      </div>
    `;
  }

  _renderPowerRow(t, canSetTemp = true) {
    const fan = this._state('fan');
    const isOn = fan?.state === 'on';
    const sp = this._state('setpoint');
    const setpoint = isNumericState(sp?.state) ? Number(sp.state) : null;
    const min = Number(sp?.attributes?.min ?? 7);
    const max = Number(sp?.attributes?.max ?? 35);
    const canStep =
      canSetTemp &&
      setpoint !== null &&
      this._hass?.services?.number?.set_value !== undefined &&
      Boolean(this._roles.setpoint);

    return html`
      <div class="power-row">
        <button
          class="round step"
          aria-label="${t.setpoint} −"
          ?disabled=${!canStep || setpoint <= min}
          @click=${() => this._stepSetpoint(-1)}
        >
          −
        </button>
        <button
          class="round power"
          aria-label="${t.on} / ${t.off_txt}"
          aria-pressed=${isOn ? 'true' : 'false'}
          @click=${() => this._togglePower()}
        >
          <ha-icon icon="mdi:power"></ha-icon>
        </button>
        <button
          class="round step"
          aria-label="${t.setpoint} +"
          ?disabled=${!canStep || setpoint >= max}
          @click=${() => this._stepSetpoint(1)}
        >
          +
        </button>
      </div>
      ${!canSetTemp && this._roles.setpoint ? html`<div class="hint-line">${t.temp_hint}</div>` : nothing}
    `;
  }

  _renderModes(t, modeKey) {
    const hasModeEntity = Boolean(this._roles.mode);
    const canMode = hasModeEntity || (this._tuyaId && this._hasService('localtuya', 'set_dp'));
    if (!canMode) return nothing;
    const group = modeKey.endsWith('_cool') ? 'cool' : 'warm';
    const profile = modeKey.split('_')[0]; // manual | day | night
    const profiles = [
      ['manual', t.profile_manual],
      ['day', t.modes[`day_${group}`]],
      ['night', t.modes[`night_${group}`]],
    ];
    return html`
      <div class="modes">
        <button
          class="mode ${group === 'warm' ? 'active' : ''}"
          aria-pressed=${group === 'warm' ? 'true' : 'false'}
          @click=${() => this._setMode(`${profile}_warm`)}
        >
          <ha-icon icon="mdi:fire"></ha-icon>${t.heat}
        </button>
        <button
          class="mode ${group === 'cool' ? 'active' : ''}"
          aria-pressed=${group === 'cool' ? 'true' : 'false'}
          @click=${() => this._setMode(`${profile}_cool`)}
        >
          <ha-icon icon="mdi:snowflake"></ha-icon>${t.cool}
        </button>
      </div>
      ${hasModeEntity
        ? html`<div class="profile-pill" role="group" aria-label=${t.mode}>
            ${profiles.map(
              ([key, label]) => html`<button
                class=${profile === key ? 'active' : ''}
                aria-pressed=${profile === key ? 'true' : 'false'}
                @click=${() => this._setMode(`${key}_${group}`)}
              >
                ${label}
              </button>`,
            )}
          </div>`
        : nothing}
    `;
  }

  _renderSpeed(t, fan, level, speedCount, isOn, canSetSpeed = true) {
    if (!fan.attributes?.percentage_step && level === null) return nothing;
    const actual = this._state('real_speed');
    const actualLevel = isNumericState(actual?.state) ? Number(actual.state) : null;
    const segments = Array.from({ length: speedCount }, (_, i) => i + 1);

    return html`
      <section class="panel">
        <div class="panel-head">
          <span class="panel-title">${t.speed}</span>
          <span class="panel-value">
            ${level !== null ? html`<b>${level}</b> / ${speedCount}` : '—'}
            ${isOn && actualLevel !== null ? html` · ${t.actual} <b>${actualLevel}</b>` : nothing}
          </span>
        </div>
        <div
          class="segs ${canSetSpeed ? '' : 'disabled'}"
          role="slider"
          tabindex="0"
          aria-label=${t.speed}
          aria-valuemin="1"
          aria-valuemax=${speedCount}
          aria-valuenow=${level ?? 0}
          aria-valuetext=${level ? `${level} / ${speedCount}` : ''}
          aria-disabled=${canSetSpeed ? 'false' : 'true'}
          title=${canSetSpeed ? (isOn ? '' : t.speed_hint) : t.speed_hint_mode}
          @keydown=${(ev) => this._segKey(ev, level ?? 1, speedCount)}
        >
          ${segments.map(
            (n) => {
              const lit = level !== null && n <= level;
              return html`<div
                class="seg ${lit ? 'on' : ''} ${level === n ? 'here' : ''}"
                data-level=${n}
                @pointerdown=${(ev) => this._segPointer(ev, speedCount)}
              ></div>`;
            },
          )}
        </div>
        <div class="ticks">
          <span>1</span>
          ${canSetSpeed && !isOn && this._pendingSpeed === null
            ? html`<span class="hint">${t.speed_hint}</span>`
            : nothing}
          <span>${speedCount}</span>
        </div>
        ${canSetSpeed ? nothing : html`<div class="hint-line">${t.speed_hint_mode}</div>`}
      </section>
    `;
  }

  _levelFromPointer(clientX, container) {
    const segs = container.querySelectorAll('.seg');
    let best = 1;
    let bestDist = Infinity;
    for (const seg of segs) {
      const rect = seg.getBoundingClientRect();
      const dist = Math.abs(clientX - (rect.left + rect.width / 2));
      if (dist < bestDist) {
        bestDist = dist;
        best = Number(seg.dataset.level);
      }
    }
    return best;
  }

  _segPointer(ev, speedCount) {
    ev.preventDefault();
    const container = ev.currentTarget.parentElement || ev.currentTarget;
    let last = 0;
    const send = (clientX) => {
      const lvl = this._levelFromPointer(clientX, container);
      if (lvl === last) return;
      last = lvl;
      this._setSpeed(lvl);
    };
    const move = (e) => send(e.clientX);
    const up = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    send(ev.clientX);
  }

  _segKey(ev, level, speedCount) {
    let next = null;
    if (ev.key === 'ArrowRight' || ev.key === 'ArrowUp') next = clamp(level + 1, 1, speedCount);
    if (ev.key === 'ArrowLeft' || ev.key === 'ArrowDown') next = clamp(level - 1, 1, speedCount);
    if (next === null) return;
    ev.preventDefault();
    this._setSpeed(next);
  }

  _renderAir(t) {
    const pm = this._state('pm25');
    const aq = this._state('air_quality');
    const filterUsed = this._state('filter_days');
    // DP 16 counts the hours the filter has been used (0..1500) - "filter_days" is a legacy name.
    const filterLife = Number(this._config.filter_life ?? 1500) || 1500;

    if (!pm && !filterUsed) return nothing;

    const pmValue = isNumericState(pm?.state) ? Number(pm.state) : null;
    const level = pmLevel(pmValue);
    const aqKey = aq?.state?.toLowerCase?.();
    const aqLabel = t.aq[aqKey] || (aqKey && !['unknown', 'unavailable'].includes(aqKey) ? aq.state : null);
    const tone = aqTone(aqKey) || level.tone;
    const pmPct = pmValue === null ? 0 : clamp(100 - (pmValue / 100) * 100, 4, 100);
    const used = isNumericState(filterUsed?.state) ? Number(filterUsed.state) : null;
    const remaining = used === null ? null : clamp(filterLife - used, 0, filterLife);
    const filterPct = remaining === null ? 0 : clamp((remaining / filterLife) * 100, 2, 100);

    return html`
      <section class="panel">
        <div class="split">
          <div>
            <div class="stat-label">${t.air}</div>
            <div class="stat-value">${pmValue !== null ? Math.round(pmValue) : '—'}<small>µg/m³</small></div>
            <div class="mini-row">
              ${aqLabel ? html`<span class="pill ${tone}">${aqLabel}</span>` : html`<span></span>`}
            </div>
            <div class="mini-bar"><i style=${`width:${pmPct}%`}></i></div>
          </div>
          <div>
            <div class="stat-label">${t.filter}</div>
            <div class="stat-value">${remaining !== null ? Math.round(remaining) : '—'}<small>${t.filter_h} ${t.filter_left}</small></div>
            <div class="mini-row">
              <span class="tiny">${used !== null ? `${t.filter_used} ${Math.round(used)} ${t.filter_h}` : ''}</span>
              ${this._roles.filter_reset
                ? html`<button
                    class="link-btn ${this._confirmReset ? 'confirm' : ''}"
                    @click=${() => this._resetFilter()}
                  >
                    ${this._resetDone ? t.filter_done : this._confirmReset ? t.filter_confirm : t.filter_reset}
                  </button>`
                : nothing}
            </div>
            <div class="mini-bar filter-bar ${filterPct < 20 ? 'low' : ''}">
              <i style=${`width:${filterPct}%`}></i>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  _renderControls(t) {
    const swing = this._state('swing');
    const timer = this._state('timer');
    const left = this._state('timer_left');
    const led = this._state('led');
    const hasSwing = Boolean(swing);
    const hasTimer = Boolean(timer);
    const hasLed = Boolean(led);
    if (!hasSwing && !hasTimer && !hasLed) return nothing;

    const swingValue = this._swingLabel(swing, t);
    const timerValue = this._timerLabel(timer, left, t);
    const timerActive = timerValue !== t.timer_off;
    const ledOn = led?.state === 'on';

    const swingOptions = swing?.attributes?.options || [];
    const timerOptions = (timer?.attributes?.options || [])
      .map((o) => ({ option: o, parsed: parseHourOption(o) }))
      .filter((o) => o.parsed)
      .sort((a, b) => a.parsed.hours - b.parsed.hours);

    return html`
      <section class="panel">
        <div class="tiles">
          ${hasSwing
            ? html`<button
                class="tile ${this._panel === 'swing' || swing.state === 'swing' ? 'active' : ''}"
                aria-expanded=${this._panel === 'swing' ? 'true' : 'false'}
                @click=${() => this._togglePanel('swing')}
              >
                <ha-icon icon="mdi:arrow-left-right"></ha-icon>
                <span>${t.swing}</span>
                <span class="tv">${swingValue}</span>
              </button>`
            : nothing}
          ${hasTimer
            ? html`<button
                class="tile ${this._panel === 'timer' || timerActive ? 'active' : ''}"
                aria-expanded=${this._panel === 'timer' ? 'true' : 'false'}
                @click=${() => this._togglePanel('timer')}
              >
                <ha-icon icon="mdi:timer-outline"></ha-icon>
                <span>${t.timer}</span>
                <span class="tv">${timerValue}</span>
              </button>`
            : nothing}
          ${hasLed
            ? html`<button
                class="tile ${ledOn ? 'active' : ''}"
                aria-pressed=${ledOn ? 'true' : 'false'}
                @click=${() => this._toggleLight()}
              >
                <ha-icon icon="mdi:lightbulb-outline"></ha-icon>
                <span>${t.led}</span>
                <span class="tv">${ledOn ? t.on : t.off_txt}</span>
              </button>`
            : nothing}
        </div>
        ${this._panel === 'swing' && swingOptions.length
          ? html`<div class="options">
              ${swingOptions.map(
                (o) => html`<button
                  class="opt ${swing.state === o ? 'active' : ''}"
                  @click=${() => this._selectOption('swing', o)}
                >
                  ${this._swingOptionLabel(o, t)}
                </button>`,
              )}
            </div>`
          : nothing}
        ${this._panel === 'timer' && timerOptions.length
          ? html`<div class="options">
              ${timerOptions.map(
                (o) => html`<button
                  class="opt ${timer.state === o.option ? 'active' : ''}"
                  @click=${() => this._selectOption('timer', o.option)}
                >
                  ${o.parsed.fromCancel ? t.timer_off : prettyHours(o.parsed.hours)}
                </button>`,
              )}
            </div>`
          : nothing}
      </section>
    `;
  }

  _renderBanners(t) {
    const fault = this._state('fault');
    const alarm = this._state('filter_alarm');
    const banners = [];
    if (fault && isNumericState(fault.state) && Number(fault.state) !== 0) {
      const labels = faultLabels(fault.state);
      banners.push(
        html`<div class="banner"><ha-icon icon="mdi:alert"></ha-icon>${t.fault} · ${labels.join(', ') || fault.state}</div>`,
      );
    }
    if (alarm && !['close_filter_alarm', 'unknown', 'unavailable', '0', ''].includes(alarm.state)) {
      banners.push(html`<div class="banner warn"><ha-icon icon="mdi:air-filter"></ha-icon>${t.filter_alarm}</div>`);
    }
    return banners.length ? html`${banners}` : nothing;
  }

  /* ── card metadata ─────────────────────────────────────── */

  static getStubConfig(hass) {
    const candidates = Object.keys(hass.states).filter(
      (id) => id.startsWith('fan.') && hass.states[id].attributes?.percentage_step,
    );
    const localtuya = candidates.find((id) => hass.entities?.[id]?.platform === 'localtuya');
    return { entity: localtuya || candidates[0] || 'fan.rowenta', layout: { theme: 'glass', density: 'comfortable' } };
  }

  static getConfigElement() {
    return document.createElement(`${CARD_TAG}-editor`);
  }

  getCardSize() {
    return this._config?.layout?.density === 'compact' ? 8 : 10;
  }
}

if (!customElements.get(CARD_TAG)) {
  customElements.define(CARD_TAG, RowentaTowerCard);
}

window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === CARD_TAG)) {
  window.customCards.push({
    type: CARD_TAG,
    name: CARD_NAME,
    preview: true,
    description: 'Tower heater / fan / purifier card for the Rowenta & SEB Eclipse 3in1 (LocalTuya).',
    documentationURL: 'https://github.com/DMCecil/rowenta-tower-card',
  });
}

console.info(`%c ${CARD_NAME} %c loaded`, 'background:#ffb347;color:#0f141a;font-weight:700;border-radius:4px', '');
