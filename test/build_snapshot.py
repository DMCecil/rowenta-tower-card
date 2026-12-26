#!/usr/bin/env python3
"""Build test/live-snapshot.html: the card rendered against a real snapshot of the HA instance
(states + entity registry for both Eclipse 3in1 units), with no mocking of the HA data.

The snapshot mirrors what the *frontend* exposes (display registry: no `unique_id`, plus
`hass.devices` identifiers) so it exercises the heuristic discovery path, exactly like a
non-admin session would.
"""
import json
import pathlib

root = pathlib.Path(__file__).resolve().parent.parent
scratch = pathlib.Path('/opt/data/profiles/homeassistant/cache/scratch')

states = json.loads((scratch / 'states2.json').read_text())
registry = json.loads((scratch / 'er2.json').read_text())[0]['result']

devices = {'5a54ff1ea4f62b74d06e5b7cadae9506': 'fan.rowenta_sala_fan',
           '904cc42315fb253dd2096934f6310c78': 'fan.seb_eclipse_3n1_fan'}

snap_states = {s['entity_id']: s for s in states}
snap_entities = {
    e['entity_id']: {k: e.get(k) for k in ('entity_id', 'device_id', 'platform', 'name')}
    for e in registry
    if e.get('device_id') in devices
}
snap_devices = {}
for e in registry:
    dev = e.get('device_id')
    if dev in devices and dev not in snap_devices and str(e.get('unique_id', '')).startswith('local_'):
        tuya_id = e['unique_id'].rsplit('_', 1)[0]
        snap_devices[dev] = {'identifiers': [['localtuya', tuya_id]], 'name': 'device'}

bundle = (root / 'dist' / 'rowenta-tower-card.js').read_text()
tpl = (root / 'test' / 'live.template.html').read_text()
out = tpl.replace('/*__CARD_BUNDLE__*/', bundle.replace('</script>', '<\\/script>'))
out = out.replace('/*__SNAPSHOT__*/null', json.dumps({
    'states': {k: {'entity_id': v['entity_id'], 'state': v['state'], 'attributes': v['attributes']}
               for k, v in snap_states.items() if k in snap_entities},
    'entities': snap_entities,
    'devices': snap_devices,
    'fans': devices,
}))
target = root / 'test' / 'live-snapshot.html'
target.write_text(out)
print('wrote', target, len(out), 'bytes')
