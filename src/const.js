// Shared constants, discovery helpers and localisation strings.

export const CARD_TAG = 'rowenta-tower-card';
export const CARD_NAME = 'Rowenta Tower Card';

/**
 * DP -> role map for the Rowenta / SEB "Eclipse 3in1 Connect" tower heater + air purifier
 * driven through the LocalTuya integration (unique_id: `local_<tuya_id>_<dp>`).
 */
export const DP_ROLES = {
  temperature: [12],
  setpoint: [24],
  speed: [102],
  swing: [101],
  timer: [18],
  timer_left: [19],
  pm25: [2],
  air_quality: [21],
  filter_days: [16],
  filter_alarm: [104],
  filter_reset: [11],
  fault: [22],
  real_speed: [103],
  led: [8],
};

export const ROLE_LABELS = {
  temperature: 'Indoor temperature',
  setpoint: 'Temperature setpoint',
  speed: 'Fan speed level',
  swing: 'Swing angle',
  timer: 'Timer',
  timer_left: 'Timer remaining',
  pm25: 'PM2.5',
  air_quality: 'Air quality',
  filter_days: 'Filter days left',
  filter_alarm: 'Filter alarm',
  filter_reset: 'Reset filter',
  fault: 'Fault code',
  real_speed: 'Actual run speed',
  led: 'Light',
  mode: 'Mode',
};

const PT = {
  kicker: 'Rowenta Eclipse 3in1',
  setpoint: 'Definido',
  now: 'Agora',
  idle: 'Em espera',
  off: 'Desligado',
  heating: 'A aquecer',
  cooling: 'A ventilar',
  level: 'nível',
  mode: 'Modo',
  heat: 'Aquecer',
  cool: 'Arrefecer',
  speed: 'Velocidade',
  speed_hint: 'toque para ligar',
  actual: 'Efetiva',
  air: 'Qualidade do ar',
  filter: 'Filtro',
  days_left: 'dias',
  filter_reset: 'Repor',
  filter_confirm: 'Confirmar?',
  filter_done: 'Filtro reposto',
  swing: 'Oscilação',
  swing_chip: 'Oscilar',
  timer: 'Temporizador',
  timer_off: 'Desligado',
  led: 'Luz',
  on: 'Ligado',
  off_txt: 'Desligado',
  fault: 'Falha do aparelho',
  filter_alarm: 'Filtro saturado — substituir',
  warm: 'Aquecimento',
  cool_mode: 'Ventilação',
  min: 'mín',
  max: 'máx',
  aq: {
    great: 'Excelente',
    good: 'Boa',
    moderate: 'Razoável',
    poor: 'Fraca',
    bad: 'Má',
    very_bad: 'Muito má',
  },
};

const EN = {
  kicker: 'Rowenta Eclipse 3in1',
  setpoint: 'Setpoint',
  now: 'Now',
  idle: 'Standby',
  off: 'Off',
  heating: 'Heating',
  cooling: 'Cooling',
  level: 'level',
  mode: 'Mode',
  heat: 'Heat',
  cool: 'Cool',
  speed: 'Speed',
  speed_hint: 'tap to power on',
  actual: 'Actual',
  air: 'Air quality',
  filter: 'Filter',
  days_left: 'days left',
  filter_reset: 'Reset',
  filter_confirm: 'Confirm?',
  filter_done: 'Filter reset',
  swing: 'Swing',
  swing_chip: 'Oscillate',
  timer: 'Timer',
  timer_off: 'Off',
  led: 'Light',
  on: 'On',
  off_txt: 'Off',
  fault: 'Device fault',
  filter_alarm: 'Filter saturated — replace it',
  warm: 'Heating',
  cool_mode: 'Ventilation',
  min: 'min',
  max: 'max',
  aq: {
    great: 'Great',
    good: 'Good',
    moderate: 'Moderate',
    poor: 'Poor',
    bad: 'Bad',
    very_bad: 'Very bad',
  },
};

export const LANGS = { pt: PT, en: EN };

export function pickLanguage(hass, configured) {
  if (configured === 'pt' || configured === 'en') return LANGS[configured];
  const lang = (hass?.language || hass?.config?.language || 'en').toLowerCase();
  return LANGS[lang.startsWith('pt') ? 'pt' : 'en'];
}

/* ── entity registry access ─────────────────────────────────────────────────
 * `hass.entities` in the frontend is the *display* registry: it carries no
 * `unique_id`, so the DP ids are not available from it. The full registry
 * (`config/entity_registry/list`) needs admin, so it is fetched best-effort;
 * everything still resolves through state/attribute heuristics without it.
 */
const REGISTRY = { promise: null, data: null, at: 0 };
const REGISTRY_TTL = 5 * 60 * 1000;

export function cachedRegistry() {
  if (REGISTRY.data && Date.now() - REGISTRY.at < REGISTRY_TTL) return REGISTRY.data;
  return null;
}

export function loadRegistry(hass) {
  if (!hass?.callWS) return Promise.resolve(cachedRegistry());
  const cached = cachedRegistry();
  if (cached) return Promise.resolve(cached);
  if (REGISTRY.promise) return REGISTRY.promise;
  REGISTRY.promise = hass
    .callWS({ type: 'config/entity_registry/list' })
    .then((list) => {
      REGISTRY.data = list;
      REGISTRY.at = Date.now();
      REGISTRY.promise = null;
      return list;
    })
    .catch(() => {
      REGISTRY.promise = null;
      return null;
    });
  return REGISTRY.promise;
}

const AQ_WORDS = ['great', 'good', 'moderate', 'poor', 'bad', 'very_bad', 'excellent', 'severe', 'unhealthy'];

/** Roles derivable from states alone, for when the registry cannot be read. */
function heuristicRoles(hass, deviceId, fanEntityId) {
  const roles = {};
  const ids = Object.entries(hass?.entities || {})
    .filter(([, e]) => e.device_id === deviceId)
    .map(([eid]) => eid)
    .filter((eid) => hass.states?.[eid]);
  const st = (eid) => hass.states[eid];
  const attr = (eid) => st(eid).attributes || {};
  const name = (eid) => `${eid} ${attr(eid).friendly_name || ''}`.toLowerCase();

  for (const eid of ids) {
    if (eid === fanEntityId) continue;
    const domain = eid.split('.')[0];
    const a = attr(eid);
    if (domain === 'light') {
      if (!roles.led) roles.led = eid;
    } else if (domain === 'number') {
      if (a.device_class === 'temperature' || (a.unit_of_measurement || '').includes('C')) {
        if (!roles.setpoint) roles.setpoint = eid;
      } else if (!roles.speed) {
        roles.speed = eid;
      }
    } else if (domain === 'select') {
      const options = (a.options || []).map((o) => String(o).toLowerCase());
      if (options.some((o) => o.includes('swing'))) {
        if (!roles.swing) roles.swing = eid;
      } else if (options.some((o) => o === 'cancel' || /hour|^\d+h$/.test(o))) {
        if (!roles.timer) roles.timer = eid;
      }
    } else if (domain === 'switch') {
      if (/reset|filter|filtro/.test(name(eid)) && !roles.filter_reset) roles.filter_reset = eid;
    } else if (domain === 'sensor') {
      if (a.device_class === 'pm25') {
        if (!roles.pm25) roles.pm25 = eid;
      } else if (a.device_class === 'temperature') {
        if (!roles.temperature) roles.temperature = eid;
      } else if (/alarm|alarme/.test(name(eid))) {
        if (!roles.filter_alarm) roles.filter_alarm = eid;
      } else if (/fault|falha|avaria/.test(name(eid))) {
        if (!roles.fault) roles.fault = eid;
      } else if (/filter|filtro/.test(name(eid))) {
        if (!roles.filter_days) roles.filter_days = eid;
      } else if (/countdown|time_left|timer/.test(name(eid))) {
        if (!roles.timer_left) roles.timer_left = eid;
      } else if (/run_speed|real/.test(name(eid))) {
        if (!roles.real_speed) roles.real_speed = eid;
      } else if (!a.unit_of_measurement && AQ_WORDS.includes(String(st(eid).state).toLowerCase())) {
        if (!roles.air_quality) roles.air_quality = eid;
      }
    }
  }
  return roles;
}

/**
 * Resolve every Rowenta/SEB entity of the unit the fan entity belongs to.
 * `registry` is the optional full entity registry (array) for exact DP mapping.
 */
export function discoverEntities(hass, fanEntityId, overrides = {}, registry = null) {
  const roles = {};
  const displayEntry = hass?.entities?.[fanEntityId];
  const regEntry = Array.isArray(registry) ? registry.find((e) => e.entity_id === fanEntityId) : null;
  const deviceId = regEntry?.device_id || displayEntry?.device_id;
  const siblings = Array.isArray(registry)
    ? registry.filter((e) => e.device_id === deviceId && hass?.states?.[e.entity_id])
    : [];

  const identifiers = hass?.devices?.[deviceId]?.identifiers || [];
  const tuyaIdent = identifiers
    .map((i) => (Array.isArray(i) ? i[1] : i))
    .find((v) => typeof v === 'string' && /^local_.+/.test(v));
  let tuyaId = tuyaIdent ? tuyaIdent.replace(/^local_/, '') : null;

  for (const entry of siblings) {
    const dpMatch = /_(\d+)$/.exec(entry.unique_id || '');
    if (!dpMatch) continue;
    const dp = Number(dpMatch[1]);
    for (const [role, dps] of Object.entries(DP_ROLES)) {
      if (roles[role]) continue;
      if (dps.includes(dp)) roles[role] = entry.entity_id;
    }
  }
  if (!tuyaId) {
    const withUid = siblings.find((e) => /^local_(.+)_\d+$/.test(e.unique_id || ''));
    if (withUid) tuyaId = /^local_(.+)_\d+$/.exec(withUid.unique_id)[1];
  }

  for (const [role, eid] of Object.entries(heuristicRoles(hass, deviceId, fanEntityId))) {
    if (!roles[role]) roles[role] = eid;
  }

  for (const [role, value] of Object.entries(overrides || {})) {
    if (typeof value === 'string' && value.trim() && hass?.states?.[value.trim()]) {
      roles[role] = value.trim();
    }
  }

  roles.fan = fanEntityId;
  return { roles, tuyaId, deviceId };
}

export function isNumericState(state) {
  return state !== undefined && state !== null && state !== '' && !Number.isNaN(Number(state));
}

/** PM2.5 level -> tone + label key */
export function pmLevel(value) {
  if (!isNumericState(value)) return { tone: 'neutral', key: null };
  const v = Number(value);
  if (v <= 12) return { tone: 'good', key: 'great' };
  if (v <= 35) return { tone: 'ok', key: 'good' };
  if (v <= 55) return { tone: 'warn', key: 'moderate' };
  if (v <= 150) return { tone: 'bad', key: 'poor' };
  return { tone: 'bad', key: 'very_bad' };
}

/** "2 Hours" / "2h" / "1 Hour" -> {hours, label} */
export function parseHourOption(option) {
  if (option === 'cancel') return { hours: 0, fromCancel: true };
  const m = /^(\d+)\s*h/i.exec(String(option));
  if (!m) return null;
  return { hours: Number(m[1]) };
}

export function prettyHours(hours) {
  return hours === 1 ? '1h' : `${hours}h`;
}
