// Shared constants, discovery helpers and localisation strings.

export const CARD_TAG = 'rowenta-tower-card';
export const CARD_NAME = 'Rowenta Tower Card';

/**
 * DP -> role map for the Rowenta / SEB "Eclipse 3in1 Connect" tower heater + air purifier
 * driven through the LocalTuya integration (unique_id: `local_<tuya_id>_<dp>`).
 */
export const DP_ROLES = {
  mode: [3],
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
    mild: 'Ligeira',
    medium: 'Moderada',
    severe: 'Severa',
    moderate: 'Razoável',
    poor: 'Fraca',
    bad: 'Má',
  },
  modes: {
    manual_warm: 'Aquecer',
    day_warm: 'Conforto',
    night_warm: 'Silencioso',
    manual_cool: 'Ventilar',
    day_cool: 'Inteligente',
    night_cool: 'Noturno',
  },
  profile_manual: 'Manual',
  temp_hint: 'Temperatura só editável em Aquecer (manual)',
  speed_hint_mode: 'Velocidade só editável em Ventilar (manual)',
  filter_used: 'usadas',
  filter_h: 'h',
  filter_left: 'restantes',
  filter_of: 'de',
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
  heat: 'Warm',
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
    mild: 'Mild',
    medium: 'Moderate',
    severe: 'Severe',
    moderate: 'Moderate',
    poor: 'Poor',
    bad: 'Bad',
  },
  modes: {
    manual_warm: 'Warm',
    day_warm: 'Comfort',
    night_warm: 'Silent',
    manual_cool: 'Cool',
    day_cool: 'Smart',
    night_cool: 'Sleep',
  },
  profile_manual: 'Manual',
  temp_hint: 'Setpoint is editable in Warm (manual) only',
  speed_hint_mode: 'Speed is editable in Cool (manual) only',
  filter_used: 'used',
  filter_h: 'h',
  filter_left: 'left',
  filter_of: 'of',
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

const AQ_WORDS = ['great', 'good', 'mild', 'medium', 'severe', 'moderate', 'poor', 'bad', 'unhealthy'];

/** DP 3 (mode) - the six values the Rowenta/SEB Eclipse 3in1 accepts. */
export const MODE_DEFS = {
  manual_warm: { warm: true, manual: true },
  day_warm: { warm: true, manual: false },
  night_warm: { warm: true, manual: false },
  manual_cool: { warm: false, manual: true },
  day_cool: { warm: false, manual: false },
  night_cool: { warm: false, manual: false },
};

/** Map a mode label (e.g. "Warm (comfort)") or raw DP value to its canonical DP 3 value. */
export function classifyMode(raw) {
  const s = String(raw ?? '').toLowerCase();
  if (s in MODE_DEFS) return s;
  const compact = s.replace(/[^a-z0-9]/g, '');
  if (compact in MODE_DEFS) return compact;
  let group = null;
  if (/warm|heat|aquec|calor/.test(s)) group = 'warm';
  else if (/cool|fan|vent|arref|frio/.test(s)) group = 'cool';
  if (!group) return null;
  if (/manual/.test(s)) return `manual_${group}`;
  if (/comfort|confort|smart|intel|day|dia/.test(s)) return `day_${group}`;
  if (/silent|sleep|night|noit|noturn/.test(s)) return `night_${group}`;
  return `manual_${group}`;
}

/** DP 22 fault bitmap -> human labels. */
export const FAULT_BITS = ['E1', 'E2', 'FF', 'P4', 'Eu'];
export function faultLabels(value) {
  if (value === null || value === undefined || value === '') return [];
  const n = Number(value);
  if (!Number.isFinite(n) || n === 0) return [];
  const out = [];
  FAULT_BITS.forEach((label, i) => {
    if (n & (1 << i)) out.push(label);
  });
  return out.length ? out : [String(n)];
}

/** Air-quality enum -> tone used by the pill. */
export function aqTone(word) {
  switch (String(word || '').toLowerCase()) {
    case 'great':
      return 'good';
    case 'good':
      return 'ok';
    case 'mild':
      return 'warn';
    case 'medium':
    case 'severe':
      return 'bad';
    default:
      return null;
  }
}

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
      const raw = (a.options || []).map((o) => String(o));
      const options = raw.map((o) => o.toLowerCase());
      const modeKeys = raw.map((o) => classifyMode(o)).filter(Boolean);
      if (options.some((o) => o.includes('swing') || /^\d+\s*°/.test(o))) {
        if (!roles.swing) roles.swing = eid;
      } else if (modeKeys.length >= 2 && /mode|modo/.test(eid)) {
        if (!roles.mode) roles.mode = eid;
      } else if (modeKeys.length >= 2) {
        if (!roles.mode) roles.mode = eid;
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
