#!/usr/bin/env python3
"""Prepara i font dell'app: copia i TTF liberi (OFL/Apache), corregge i nomi interni
delle istanze statiche e scrive per ognuno un file .js (gzip + base64) che si carica
anche da file://. Uso: prepara-font.py <caratteri di Torchio> <cartella Plex> <Jost.woff2> <Jost-Italic.woff2>"""
import sys, os, io, gzip, base64, json, shutil, glob
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

QUI = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(QUI, '..', 'app', 'caratteri'); os.makedirs(OUT, exist_ok=True)
LIC = os.path.join(QUI, '..', 'app', 'caratteri', 'licenze'); os.makedirs(LIC, exist_ok=True)
TOR, PLEX, JOST, JOSTI, SSANS = sys.argv[1:6]   # SSANS: cartella con i Ciclostile Sans statici originali
PESI = {300:'Light',400:'Regular',500:'Medium',600:'SemiBold',700:'Bold',800:'ExtraBold',900:'Black'}
# chiave: (nome famiglia, cartella Torchio, {variante: (peso, corsivo)})
R,I,B,BI,SB,SBI,L,BK = (400,0),(400,1),(700,0),(700,1),(600,0),(600,1),(300,0),(900,0)
FAM = {
 'garamond':('EB Garamond','ebgaramond',dict(r=R,i=I,b=B,bi=BI)),
 'cormorant':('Cormorant Garamond','cormorantgaramond',dict(r=R,i=I,sb=SB,sbi=SBI)),
 'cinzel':('Cinzel','cinzel',dict(r=R,b=B)),
 'cinzeldeco':('Cinzel Decorative','cinzeldecorative',dict(r=R,b=B)),
 'fell':('IM FELL Double Pica','imfelldoublepica',dict(r=R,i=I)),
 'fraktur':('UnifrakturMaguntia','unifrakturmaguntia',dict(r=R)),
 'cardo':('Cardo','cardo',dict(r=R,i=I,b=B)),
 'alegreya':('Alegreya','alegreya',dict(r=R,i=I,b=B,bi=BI)),
 'bodoni':('Bodoni Moda','bodonimoda',dict(r=R,i=I,b=B,bi=BI)),
 'caslon':('Libre Caslon Text','librecaslontext',dict(r=R,i=I,b=B)),
 'baskerville':('Ciclostile Baskerville','librebaskerville',dict(r=R,i=I)),
 'spectral':('Spectral','spectral',dict(r=R,i=I,sb=SB,b=B)),
 'crimson':('Crimson Pro','crimsonpro',dict(r=R,i=I,sb=SB,b=B)),
 'sserif':('Source Serif 4','sourceserif4',dict(r=R,i=I,sb=SB,b=B)),
 'marcellus':('Marcellus','marcellus',dict(r=R)),
 'dmserif':('DM Serif Display','dmserifdisplay',dict(r=R,i=I)),
 'abril':('Abril Fatface','abrilfatface',dict(r=R)),
 'fraunces':('Fraunces','fraunces',dict(r=R,i=I,b=B,bk=BK)),
 'vibes':('Great Vibes','greatvibes',dict(r=R)),
 'oswald':('Oswald','oswald',dict(r=R,b=B)),
 'bebas':('Bebas Neue','bebasneue',dict(r=R)),
 'archivo':('Archivo Black','archivoblack',dict(r=R)),
 'atkinson':('Atkinson Hyperlegible','atkinsonhyperlegible',dict(r=R,i=I,b=B)),
 'nunito':('Nunito','nunito',dict(r=R,b=B,bk=BK)),
 'courier':('Courier Prime','courierprime',dict(r=R,i=I,b=B)),
 'elite':('Special Elite','specialelite',dict(r=R)),
}
PLX = {
 'plex':('IBM Plex Sans','IBMPlexSans',dict(l=L,r=R,i=I,sb=SB,b=B)),
 'plexc':('IBM Plex Sans Condensed','IBMPlexSansCondensed',dict(r=R,sb=SB,b=B)),
 'plexm':('IBM Plex Mono','IBMPlexMono',dict(r=R,i=I,b=B)),
 'plexs':('IBM Plex Serif','IBMPlexSerif',dict(l=L,r=R,i=I,sb=SB,b=B)),
}
JO = dict(l=L,r=R,i=I,m=(500,0),b=B)

def capo(t, o):
    """altezza delle maiuscole: quella dichiarata, o quella vera della H se il dato è sbagliato"""
    d, u = getattr(o, 'sCapHeight', 0), t['head'].unitsPerEm
    if .5*u < d < .85*u: return d
    g = t.getBestCmap().get(ord('H')); return t['glyf'][g].yMax if g else 7*u//10

def nomina(t, fam, peso, cor):
    st = PESI[peso]; ps = fam.replace(' ','')
    pieno = (st + (' Italic' if cor else '')) if peso != 400 else ('Italic' if cor else 'Regular')
    rib = peso in (400, 700)                       # i quattro stili «classici»
    n = t['name']
    for i in (1,2,3,4,6,16,17,21,22,25): n.removeNames(nameID=i)
    def s(i, v): n.setName(v, i, 3, 1, 0x409); n.setName(v, i, 1, 0, 0)
    s(1, fam if rib else f'{fam} {st}')
    s(2, pieno if rib else ('Italic' if cor else 'Regular'))
    s(3, f'{ps}-{pieno.replace(" ","")}'); s(4, fam if pieno == 'Regular' else f'{fam} {pieno}')
    s(6, f'{ps}-{pieno.replace(" ","")}')
    if not rib: s(16, fam); s(17, pieno)
    o = t['OS/2']; o.usWeightClass = peso; o.fsType = 0
    o.fsSelection = (o.fsSelection & ~0b1100001) | (1 if cor else 0) | (32 if peso == 700 else 0) | (64 if pieno == 'Regular' else 0)
    t['head'].macStyle = (1 if peso == 700 else 0) | (2 if cor else 0)
    if 'STAT' in t: del t['STAT']

cat = {}
def aggiungi(k, v, t, fam, licenza):
    f = io.BytesIO(); t.save(f); dati = f.getvalue(); n = t['name']; c = t.getBestCmap(); h = t['hhea']; o = t['OS/2']
    g = lambda i: n.getDebugName(i)
    fid = f'{k}-{v}'
    ampi = ''.join(a for a, s in (('greco','αβγΩ'),('politonico','ἀῷἸῆὶ'),('cirillico','абвЯ'),('slavo','ѣѵѿ'),('ebraico','אבגש')) if all(ord(x) in c for x in s) for a in [a + ' '])
    cat.setdefault(k, dict(nome=fam, licenza=licenza, scritture=ampi.strip(), var={}))['var'][v] = dict(
        id=fid, fam=g(1), stile=g(2), tfam=g(16) or g(1), tstile=g(17) or g(2), ps=g(6), peso=o.usWeightClass, cor=int(o.fsSelection & 1),
        upm=t['head'].unitsPerEm, asc=h.ascent, desc=-h.descent, gap=h.lineGap, wasc=o.usWinAscent, wdesc=o.usWinDescent,
        cap=capo(t, o), xh=getattr(o, 'sxHeight', 0) or 450*t['head'].unitsPerEm//1000, kb=len(dati)//1024)
    with open(os.path.join(OUT, fid + '.js'), 'w') as fo:
        fo.write(f'CARATTERE("{fid}","' + base64.b64encode(gzip.compress(dati, 9, mtime=0)).decode() + '");\n')

for k, (fam, cart, var) in FAM.items():
    lic = [f for f in os.listdir(f'{TOR}/{cart}') if f.endswith('.txt')][0]
    shutil.copy(f'{TOR}/{cart}/{lic}', f'{LIC}/{k}-{lic}')
    testo = open(f'{TOR}/{cart}/{lic}', errors='replace').read()
    for v, (peso, cor) in var.items():
        t = TTFont(f'{TOR}/{cart}/{cart}-{peso}{"-italic" if cor else ""}.ttf')
        orig = (t['name'].getDebugName(1), t['name'].getDebugName(2))
        giusto = (fam, PESI[peso] if peso != 400 and not cor else ('Regular' if not cor else ('Italic' if peso == 400 else PESI[peso] + ' Italic')))
        if k in ('baskerville', 'playfair'): nomina(t, fam, peso, cor)   # nome riservato e file modificato: qui portano un nome nostro
        elif orig != giusto and 'with Reserved Font Name' not in testo.split('-----')[0] or k in ('spectral',) and orig != giusto: nomina(t, fam, peso, cor)
        elif orig != giusto: print('ATTENZIONE nome riservato, non cambiato:', k, v, orig)
        aggiungi(k, v, t, fam, 'Apache 2.0' if lic.startswith('LICENSE') else 'OFL 1.1')
for k, (fam, pref, var) in PLX.items():
    for v, (peso, cor) in var.items():
        st = ('' if peso == 400 and cor else PESI[peso]) + ('Italic' if cor else '')
        f = (glob.glob(f'{PLEX}/{pref}-{st}.ttf') + glob.glob(f'{PLEX}/{pref}-{st}.otf'))[0]
        aggiungi(k, v, TTFont(f), fam, 'OFL 1.1')
for v, (peso, cor) in JO.items():
    t = TTFont(JOSTI if cor else JOST); t.flavor = None
    t = instancer.instantiateVariableFont(t, {'wght': peso}, inplace=False); nomina(t, 'Jost', peso, cor)
    aggiungi('jost', v, t, 'Jost', 'OFL 1.1')
for v, st in (('r','Regular'),('sb','SemiBold')):
    t = TTFont(f'{SSANS}/SourceSans3-{st}.woff2'); t.flavor = None; nomina(t, 'Ciclostile Sans', 600 if v == 'sb' else 400, 0); aggiungi('ssans', v, t, 'Ciclostile Sans', 'OFL 1.1')
with open(os.path.join(OUT, 'catalogo.js'), 'w') as fo:
    fo.write('/* Generato da strumenti/prepara-font.py */\nconst CARATTERI = ' + json.dumps(cat, ensure_ascii=False, indent=0).replace('\n', '') + ';\n')
print(len(cat), 'famiglie,', sum(len(c['var']) for c in cat.values()), 'file')
