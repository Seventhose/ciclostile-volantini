#!/usr/bin/env python3
"""Prepara le icone: un file .js per icona, caricato solo quando serve.
uso: prepara-immagini.py <app/immagini> <cartella figurine> [chiave=file=lato ...]"""
import sys, base64, io, json, pathlib
from PIL import Image
out, fig = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2]); out.mkdir(exist_ok=True)
P = {'anastasi':'anastasi','teofania':'la-santa-teofania-del-nostro-salvatore-gesu-cristo-macario-b','nicola':'san-nicola-arcivescovo-di-mira-di-licia-taumaturgo','trasfigurazione':'trasfigurazione-del-salvatore-cristo','dormizione':'dormizione-della-madre-di-dio-simpliciano','climaco':'giovanni-climaco','giorgio':'san-giorgio-megalomartire-e-tropeoforo','annunciazione':'annunciazione-della-piu-che-santa-madre-di-dio','gerarchi':'i-tre-santi-gerarchi-basilio-il-gramde','croce':'universale-esaltazione-della-preziosa-e-vivificante-croce-do','natale':'nativita-secondo-la-carne-del-signore-gesu-cristo','ingresso':'ingresso-al-tempio-della-madre-di-dio','elena':'costantino-ed-elena-uguali-agli-apostoli','panteleimone':'panteleimone-medico-megalomartire','demetrio':'san-demetrio-il-mirovlita-grande-martire','arcangeli':'sinassi-degli-arcangeli-michele-e-gabriele-e-di-tutte-le-sch','ipapante':'ipapante-del-signore','barbara':'santa-barbara-megalomartire','caterina':'caterina-megalomartire'}
N = {'anastasi':'Anastasi','teofania':'Teofania','nicola':'San Nicola','trasfigurazione':'Trasfigurazione','dormizione':'Dormizione','climaco':'San Giovanni Climaco','giorgio':'San Giorgio','annunciazione':'Annunciazione','gerarchi':'Tre santi Gerarchi','croce':'Esaltazione della Croce','natale':'Natività','ingresso':'Ingresso al Tempio','elena':'Santi Costantino ed Elena','panteleimone':'San Panteleimone','demetrio':'San Demetrio','arcangeli':'Arcangeli','ipapante':'Incontro del Signore','barbara':'Santa Barbara','caterina':'Santa Caterina','natale-tavola':'Natività, tavola intera','natale-quadra':'Natività, tavola quadrata','natale-grotta':'Natività, la grotta','natale-alta':'Natività, solo la grotta, verticale','natale-larga':'Natività, orizzontale'}
C = {}
vecchio = out / 'immagini.js'; resto = {}
if vecchio.exists():
    t = vecchio.read_text(); resto = json.loads(t[t.index('{'):t.rindex('}') + 1])
def scrivi(k, dati, w, h, mime='image/webp'):
    (out / (k + '.js')).write_text('IMMAGINE("%s","data:%s;base64,%s")\n' % (k, mime, base64.b64encode(dati).decode())); C[k] = {'n': N.get(k, k.capitalize()), 'w': w, 'h': h}
for k, d in resto.items():
    b = base64.b64decode(d.split(',')[1]); i = Image.open(io.BytesIO(b)); scrivi(k, b, *i.size)
for k, f in P.items():
    b = (fig / (f + '.webp')).read_bytes(); i = Image.open(io.BytesIO(b)); scrivi(k, b, *i.size)
for a in sys.argv[3:]:
    k, f, lato = a.split('='); i = Image.open(f).convert('RGB'); i.thumbnail((int(lato), int(lato)), Image.LANCZOS); b = io.BytesIO(); i.save(b, 'WEBP', quality=80, method=6); scrivi(k, b.getvalue(), *i.size)
nomi = {'ambrogio':"Sant’Ambrogio",'pietropaolo':'Santi Pietro e Paolo','cirillo':'Santi Cirillo e Metodio','benedetto':'San Benedetto'}
for k in C: C[k]['n'] = nomi.get(k, C[k]['n'])
(out / 'catalogo.js').write_text("/* icone (origine in CREDITI.md): si caricano una per volta */\nconst ICONE = " + json.dumps(C, ensure_ascii=False) + ';\n')
if vecchio.exists(): vecchio.unlink()
print(len(C), sum(f.stat().st_size for f in out.glob('*.js')) // 1024, 'KB', {k: (v['w'], v['h']) for k, v in C.items() if v['w'] != 512})
