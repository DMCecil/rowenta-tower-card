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

/** Resolve every Rowenta/SEB entity from the device the fan entity belongs to. */
export function discoverEntities(hass, fanEntityId, overrides = {}) {
  const roles = {};
  const reg = hass?.entities?.[fanEntityId];
  const deviceId = reg?.device_id;
  const uid = reg?.unique_id || '';
  const match = /^local_(.+)_(\d+)$/.exec(uid);
  const tuyaId = match ? match[1] : null;

  if (deviceId && hass?.entities) {
    for (const [eid, entry] of Object.entries(hass.entities)) {
      if (entry.device_id !== deviceId) continue;
      if (!hass.states?.[eid]) continue;
      const dpMatch = /_(\d+)$/.exec(entry.unique_id || '');
      if (!dpMatch) continue;
      const dp = Number(dpMatch[1]);
      for (const [role, dps] of Object.entries(DP_ROLES)) {
        if (roles[role]) continue;
        if (dps.includes(dp)) roles[role] = eid;
      }
    }
  }

  for (const [role, value] of Object.entries(overrides || {})) {
    if (typeof value === 'string' && value.trim() && hass?.states?.[value.trim()]) {
      roles[role] = value.trim();
    }
  }

  roles.fan = fanEntityId;
  return { roles, tuyaId, deviceId };
}

export function dpOf(hass, entityId) {
  const m = /_(\d+)$/.exec(hass?.entities?.[entityId]?.unique_id || '');
  return m ? Number(m[1]) : null;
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
