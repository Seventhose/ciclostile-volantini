#!/usr/bin/env python3
"""Caratteri dei calendari in woff2, divisi per scrittura così il sito scarica solo quella che usa. uso: genera-woff.py <app/caratteri> <calendari/caratteri>"""
import sys, io, re, gzip, base64, pathlib
from fontTools.ttLib import TTFont
from fontTools import subset
src, out = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2]); out.mkdir(parents=True, exist_ok=True); tot = 0
PEZZI = {'latino': [*range(0x20, 0x7f), *range(0xa0, 0x180), 0x218, 0x219, 0x21a, 0x21b, *range(0x2010, 0x2028), 0x2030, 0x2032, 0x2033, 0x2039, 0x203a, 0x2116, 0x2190, 0x2192, 0x2212, 0x2720, 0x2626], 'greco': [*range(0x370, 0x400), *range(0x1f00, 0x2000), 0x2b9, 0x2c8], 'cirillico': [*range(0x400, 0x4a0), 0x4d9]}
def NOME(t, f):   # «Plex» è un nome riservato: il file ridotto ne porta uno nostro
    if not f.startswith('plex'): return
    n, sb = t['name'], f.endswith('-sb'); v = 'Ciclostile Calendario' + (' SemiBold' if sb else '')
    for q in (1, 2, 3, 4, 6, 7, 16, 17, 18, 20, 21, 22, 25): n.removeNames(nameID=q)
    for q, x in ((1, v), (2, 'Regular'), (3, v.replace(' ', '')), (4, v), (6, v.replace(' ', ''))): n.setName(x, q, 3, 1, 1033)
for f in 'garamond-r garamond-i garamond-b display-r display-i display-b alegreya-r alegreya-b plex-r plex-sb'.split():
    d = gzip.decompress(base64.b64decode(re.search(r'","([^"]+)"\)', (src / (f + '.js')).read_text()).group(1)))
    for n, u in PEZZI.items():
        o = subset.Options(); o.flavor = 'woff2'; o.layout_features = ['kern', 'liga', 'mark', 'mkmk', 'locl', 'ccmp', 'lnum', 'pnum', 'onum', 'tnum']; o.hinting = False; o.notdef_outline = True
        t = TTFont(io.BytesIO(d)); s = subset.Subsetter(o); s.populate(unicodes=u); s.subset(t); NOME(t, f); t.flavor = 'woff2'; p = out / (f + '-' + n + '.woff2'); t.save(p); tot += p.stat().st_size
print(len(list(out.glob('*.woff2'))), 'file', tot // 1024, 'kB')
