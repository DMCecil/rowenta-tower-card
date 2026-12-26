import { LitElement, html } from 'lit';
import { CARD_TAG } from './const.js';

const LABELS = {
  entity: 'Fan entity',
  name: 'Card title',
  kicker: 'Kicker',
  theme: 'Theme',
  density: 'Density',
  language: 'Language',
  filter_life: 'Filter life (days)',
};

const SCHEMA = [
  { name: 'entity', required: true, selector: { entity: { domain: ['fan'] } } },
  { name: 'name', selector: { text: {} } },
  { name: 'kicker', selector: { text: {} } },
  {
    name: 'theme',
    selector: { select: { mode: 'dropdown', options: [
      { value: 'glass', label: 'Glass' },
      { value: 'ha', label: 'Home Assistant theme' },
    ] } },
  },
  {
    name: 'density',
    selector: { select: { mode: 'dropdown', options: [
      { value: 'comfortable', label: 'Comfortable' },
      { value: 'compact', label: 'Compact' },
    ] } },
  },
  {
    name: 'language',
    selector: { select: { mode: 'dropdown', options: [
      { value: 'auto', label: 'Auto (Home Assistant)' },
      { value: 'en', label: 'English' },
      { value: 'pt', label: 'Português' },
    ] } },
  },
  { name: 'filter_life', selector: { number: { min: 1, max: 365, step: 1, mode: 'box' } } },
];

class RowentaTowerCardEditor extends LitElement {
  static properties = {
    hass: { attribute: false },
    lovelace: { attribute: false },
    _config: { state: true },
  };

  setConfig(config) {
    this._config = { ...config };
  }

  get _data() {
    return {
      entity: this._config.entity || '',
      name: this._config.name || '',
      kicker: this._config.kicker || '',
      theme: this._config.layout?.theme || 'glass',
      density: this._config.layout?.density || 'comfortable',
      language: this._config.language || 'auto',
      filter_life: this._config.filter_life ?? 90,
    };
  }

  render() {
    return html`
      <ha-form
        .hass=${this.hass}
        .data=${this._data}
        .schema=${SCHEMA}
        .computeLabel=${(entry) => LABELS[entry.name] || entry.name}
        @value-changed=${this._changed}
      ></ha-form>
    `;
  }

  _changed(ev) {
    ev.stopPropagation();
    const value = ev.detail.value;
    const config = { ...this._config, entity: value.entity };
    if (value.name) config.name = value.name;
    else delete config.name;
    if (value.kicker) config.kicker = value.kicker;
    else delete config.kicker;
    config.layout = { theme: value.theme, density: value.density };
    if (value.language && value.language !== 'auto') config.language = value.language;
    else delete config.language;
    if (value.filter_life) config.filter_life = Number(value.filter_life);
    else delete config.filter_life;
    this._config = config;
    this.dispatchEvent(
      new CustomEvent('config-changed', { detail: { config }, bubbles: true, composed: true }),
    );
  }
}

if (!customElements.get(`${CARD_TAG}-editor`)) {
  customElements.define(`${CARD_TAG}-editor`, RowentaTowerCardEditor);
}

export { RowentaTowerCardEditor };
