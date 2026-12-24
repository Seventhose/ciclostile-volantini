#!/usr/bin/env python3
"""Icone dei calendari: per ogni figurina la copia intera, la copia piccola e la figura senza il fondo d'oro (webp con trasparenza).
uso: prepara-sagome.py <cartella figurine> <calendari> [foglio di prova.jpg]"""
import sys, json, pathlib, shutil, importlib.util
import numpy as np
from PIL import Image
q = pathlib.Path(__file__).with_name('prepara-icone.py'); s = importlib.util.spec_from_file_location('icone', q); m = importlib.util.module_from_spec(s); s.loader.exec_module(m)
fig, out = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2]); L = sorted(fig.glob('*.webp'))
DUE = {12,22,33,39,40,49,50,51,66,71,80,94,109,119,151,155,160,173,287,289,292,295,296,298,301,304,305,309,312,314,318,324,348,350,358}
TRE = {0,7,44,107,191,194,207,237,258,286,293,294,300,307,308,310,317}
GRUPPO = {3,31,57,102,103,104,105,106,131,144,166,211,226,252,255,288,290,291,297,299,302,303,306,311,313,315,316,329,330}
SCENA = {9,15,19,35,45,46,54,55,59,60,111,113,120,132,137,138,139,157,159,328,351,354}
for d in ('icone', 'piccole', 'sagome'): (out / 'img' / d).mkdir(parents=True, exist_ok=True)
D, prove = {}, []
for i, p in enumerate(L):
    k = p.stem; tipo = 'due' if i in DUE else 'tre' if i in TRE else 'gruppo' if i in GRUPPO else 'scena' if i in SCENA else 'santo'
    im = Image.open(p).convert('RGB'); a = np.array(im); A, cer, oro = m.sagoma(a, {'santo': 'santo', 'due': 'santo2', 'tre': 'santo3'}.get(tipo, 'scena'), True)
    shutil.copyfile(p, out / 'img/icone' / (k + '.webp')); im.resize((176, 176), Image.LANCZOS).save(out / 'img/piccole' / (k + '.webp'), quality=80, method=6)
    R = Image.fromarray(np.dstack([a, (A * 255).astype(np.uint8)]), 'RGBA').resize((440, 440), Image.LANCZOS); R.save(out / 'img/sagome' / (k + '.webp'), quality=82, method=6)
    w = a.shape[1]; D[k] = dict(t=tipo, c=[[round(x / w, 3), round(y / w, 3), round(r / w, 3)] for x, y, r in cer], a=round(float(A.mean()), 2)); prove.append(R)
(out / 'dati').mkdir(exist_ok=True); (out / 'dati/icone.json').write_text(json.dumps(D, ensure_ascii=False, separators=(',', ':')))
if len(sys.argv) > 3:
    n, W = 21, 90; T = Image.new('RGB', (n * W, (len(prove) + n - 1) // n * W), '#1f3f63')
    for i, r in enumerate(prove): q = r.resize((W, W), Image.LANCZOS); T.paste(q, (i % n * W, i // n * W), q)
    T.save(sys.argv[3], quality=86)
print(len(L), 'icone;', sum(len(v['c']) > 0 for v in D.values()), 'con aureola trovata;', [L.index(p) for p in L if D[p.stem]['t'] == 'santo' and (not D[p.stem]['c'] or not .3 < D[p.stem]['a'] < .75)])
