#!/usr/bin/env python3
"""Aggiunge famiglie a quelle già pronte, senza rifare tutto. Ogni file tiene solo latino, greco (anche politonico), cirillico e punteggiatura.
uso: aggiungi-font.py <app/caratteri> chiave=Nome=licenza.txt=v:file[,v:file…] …"""
import sys, io, gzip, base64, json, pathlib, shutil
from fontTools.ttLib import TTFont
from fontTools import subset
out = pathlib.Path(sys.argv[1]); cat = (out / 'catalogo.js').read_text(); i = cat.index('{', cat.index('const CARATTERI')); z = cat.rindex('}') + 1; J = json.loads(cat[i:z])
TIENI = [*range(0x20, 0x7f), *range(0xa0, 0x250), *range(0x2b0, 0x300), *range(0x300, 0x370), *range(0x370, 0x400), *range(0x400, 0x530), *range(0x1e00, 0x1f00), *range(0x1f00, 0x2000), *range(0x2000, 0x2070), *range(0x2070, 0x20a0), *range(0x20a0, 0x20c0), *range(0x2100, 0x2150), *range(0x2190, 0x2200), 0x2212, 0x2260, 0x2264, 0x2265, 0x25ca, 0x2720, 0xfb01, 0xfb02]
STILI = {(400, 0): 'Regular', (400, 1): 'Italic', (600, 0): 'SemiBold', (700, 0): 'Bold', (700, 1): 'Bold Italic', (900, 0): 'Black'}
for arg in sys.argv[2:]:
    k, nome, lic, var = arg.split('=', 3); shutil.copy(lic, out / 'licenze' / (k + '-OFL.txt')); J[k] = dict(nome=nome, licenza='OFL 1.1', scritture='', var={})
    for vf in var.split(','):
        v, f = vf.split(':', 1); o = subset.Options(); o.layout_features = ['kern', 'mark', 'mkmk', 'liga', 'locl', 'ccmp', 'lnum', 'pnum', 'onum', 'tnum']; o.name_IDs = ['*']; o.name_languages = ['*']; o.hinting = False; o.notdef_outline = True; o.drop_tables += ['DSIG', 'STAT', 'FFTM']
        t = subset.load_font(f, o); s = subset.Subsetter(o); s.populate(unicodes=TIENI); s.subset(t)
        peso, cor = {'r': (400, 0), 'i': (400, 1), 'sb': (600, 0), 'b': (700, 0), 'bi': (700, 1), 'bk': (900, 0)}[v]; st = STILI[(peso, cor)]; ps = nome.replace(' ', '') + '-' + st.replace(' ', ''); n = t['name']; rib = peso in (400, 700)
        for a in (1, 2, 3, 4, 6, 16, 17, 21, 22, 25): n.removeNames(nameID=a)
        def met(a, x): n.setName(x, a, 3, 1, 0x409); n.setName(x, a, 1, 0, 0)
        met(1, nome if rib else nome + ' ' + st); met(2, st if rib else 'Regular'); met(3, ps); met(4, nome if st == 'Regular' else nome + ' ' + st); met(6, ps)
        if not rib: met(16, nome); met(17, st)
        q = t['OS/2']; q.usWeightClass = peso; q.fsType = 0; q.fsSelection = (q.fsSelection & ~0b1100001) | cor | (32 if peso == 700 else 0) | (64 if st == 'Regular' else 0); t['head'].macStyle = (1 if peso == 700 else 0) | (2 if cor else 0)
        c = t.getBestCmap(); J[k]['scritture'] = ' '.join(a for a, s2 in (('greco', 'αβγΩ'), ('politonico', 'ἀῷἸῆὶ'), ('cirillico', 'абвЯ')) if all(ord(x) in c for x in s2)); h = t['hhea']; b = io.BytesIO(); t.save(b); d = b.getvalue(); u = t['head'].unitsPerEm; H = t['glyf'][c[ord('H')]].yMax if 'glyf' in t else int(.7 * u); x = t['glyf'][c[ord('x')]].yMax if 'glyf' in t else int(.45 * u)
        J[k]['var'][v] = dict(id=k + '-' + v, fam=n.getDebugName(1), stile=n.getDebugName(2), tfam=nome, tstile=st, ps=ps, peso=peso, cor=cor, upm=u, asc=h.ascent, desc=-h.descent, gap=h.lineGap, wasc=q.usWinAscent, wdesc=q.usWinDescent, cap=H, xh=x, kb=len(d) // 1024)
        g = base64.b64encode(gzip.compress(d, 9, mtime=0)).decode(); (out / (k + '-' + v + '.js')).write_text('CARATTERE("%s-%s","%s");\n' % (k, v, g)); print(k, v, len(d) // 1024, 'kB →', len(g) // 1024, 'kB', J[k]['scritture'])
(out / 'catalogo.js').write_text(cat[:i] + json.dumps(J, ensure_ascii=False, separators=(',', ':')) + cat[z:])
