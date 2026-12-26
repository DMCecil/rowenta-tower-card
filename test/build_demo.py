#!/usr/bin/env python3
"""Inline the built bundle + real MDI icon paths into the demo page -> demo.html."""
import json
import pathlib
import subprocess

root = pathlib.Path(__file__).resolve().parent.parent
bundle = (root / 'dist' / 'rowenta-tower-card.js').read_text()
tpl = (root / 'test' / 'demo.template.html').read_text()

mdi = subprocess.check_output(
    ['node', '-e', "import('@mdi/js').then(m=>{const k=['mdiPower','mdiFire','mdiSnowflake','mdiThermometer','mdiArrowLeftRight','mdiTimerOutline','mdiBlur','mdiAirFilter','mdiLightbulbOutline','mdiAlert'];const o={};for(const n of k)o[n.replace(/^mdi/,'').replace(/^[A-Z]/,c=>c.toLowerCase())]=m[n];console.log(JSON.stringify(o))})"],
    cwd=root,
    text=True,
)
icons = json.loads(mdi)

out = tpl.replace('/*__CARD_BUNDLE__*/', bundle.replace('</script>', '<\\/script>'))
out = out.replace('/*__MDI_ICONS__*/{}', json.dumps(icons))
target = root / 'test' / 'demo.html'
target.write_text(out)
print('wrote', target, len(out), 'bytes;', len(icons), 'icons')
