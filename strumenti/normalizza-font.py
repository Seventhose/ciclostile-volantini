#!/usr/bin/env python3
"""Mette in regola i nomi dei font già pronti: Office conosce solo Regular, Bold, Italic e Bold Italic,
quindi ogni altro stile diventa una famiglia a sé (Ciclostile Sans SemiBold · Regular). uso: normalizza-font.py <app/caratteri>"""
import sys, re, gzip, base64, io, json, pathlib
from fontTools.ttLib import TTFont
d = pathlib.Path(sys.argv[1]); c = (d / 'catalogo.js').read_text(); i = c.index('{', c.index('const CARATTERI')); z = c.rindex('}') + 1; J = json.loads(c[i:z])
for k, f in J.items():
    for v, x in f['var'].items():
        p = d / (x['id'] + '.js'); t = p.read_text(); m = re.search(r'"([A-Za-z0-9+/=]{200,})"', t); T = TTFont(io.BytesIO(gzip.decompress(base64.b64decode(m.group(1))))); n = T['name']
        if x['stile'] in ('Regular', 'Bold', 'Italic', 'Bold Italic'):
            if x['fam'] == x['tfam'] and x['tstile'] != x['stile']:   # stile esteso sbagliato: vale quello semplice
                for a in (16, 17): n.removeNames(nameID=a)
                n.setName(x['fam'] + ' ' + x['stile'], 4, 3, 1, 1033); o = io.BytesIO(); T.save(o); p.write_text(t[:m.start(1)] + base64.b64encode(gzip.compress(o.getvalue(), 9)).decode() + t[m.end(1):]); x['tstile'] = x['stile']; print('sistemato', x['id'], '→', x['fam'], '·', x['stile'])
            continue
        fam, st = x['tfam'], x['stile']; nuova = fam if st in ('Book', 'Roman') else fam + ' ' + st; tst = 'Regular' if st in ('Book', 'Roman') else st
        for a, b in ((1, nuova), (2, 'Regular'), (4, nuova if tst == 'Regular' else fam + ' ' + tst)): n.setName(b, a, 3, 1, 1033); n.setName(b, a, 1, 0, 0)
        if nuova != fam: n.setName(fam, 16, 3, 1, 1033); n.setName(tst, 17, 3, 1, 1033)
        T['head'].macStyle = 0; o = io.BytesIO(); T.save(o); p.write_text(t[:m.start(1)] + base64.b64encode(gzip.compress(o.getvalue(), 9)).decode() + t[m.end(1):]); x.update(fam=nuova, stile='Regular', tstile=tst); print('sistemato', x['id'], '→', nuova, '·', tst)
(d / 'catalogo.js').write_text(c[:i] + json.dumps(J, ensure_ascii=False, separators=(',', ':')) + c[z:])
