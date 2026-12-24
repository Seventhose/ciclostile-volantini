#!/usr/bin/env python3
"""Trame dei calendari: oro in foglia, mosaico, affresco, pergamena, legno, lino, marmi, ottone. Disegnate da zero, si ripetono senza giunte.
uso: genera-trame.py <calendari/img/trame> [foglio di prova.jpg]"""
import sys, pathlib
import numpy as np, cv2
from PIL import Image
out = pathlib.Path(sys.argv[1]); out.mkdir(parents=True, exist_ok=True); R = np.random.default_rng(1054); FATTE = {}

def rumore(n, beta, ax=1., ay=1., m=None):
    """rumore frattale periodico: spettro 1/f^beta, ax e ay lo stirano"""
    m = m or n; f = np.fft.rfft2(R.standard_normal((n, m))); k = np.hypot(np.fft.fftfreq(n)[:, None] * n * ay, np.fft.rfftfreq(m)[None] * m * ax); k[0, 0] = 1; f /= k ** beta; f[0, 0] = 0
    a = np.fft.irfft2(f, (n, m)); a -= a.mean(); return a / a.std()
esa = lambda h: np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], np.float32)
def rampa(t, colori):
    t = np.clip(t, 0, 1) * (len(colori) - 1); i = np.minimum(t.astype(int), len(colori) - 2); f = (t - i)[..., None]; C = np.stack([esa(c) for c in colori]); return C[i] * (1 - f) + C[i + 1] * f
def mischia(a, b, k): return a * (1 - k[..., None]) + np.asarray(b, np.float32) * k[..., None]
def sfuma(a, s): p = 12; return cv2.GaussianBlur(np.pad(a.astype(np.float32), p, mode='wrap'), (0, 0), s)[p:-p, p:-p]
def salva(nome, a, q=78):
    im = Image.fromarray(np.clip(a + R.normal(0, .8, a.shape[:2])[..., None], 0, 255).astype(np.uint8), 'RGB'); im.save(out / (nome + '.webp'), quality=q, method=6); FATTE[nome] = im

# ---- oro in foglia: quadrati di foglia sovrapposti, graffi leggeri, il bolo rosso che traspare nelle giunte
def oro(nome, colori, n=768, lati=4):
    y, x = np.mgrid[0:n, 0:n].astype(np.float32); L = n / lati; ond = rumore(n, 1.5) * 1.5
    ix = np.zeros((n, n)); giun = np.zeros((n, n)); val = np.zeros((n, n))
    for asse, (u, v) in enumerate(((x, y), (y, x))):
        riga = (v // L).astype(int) % lati; sp = R.uniform(-.16, .16, (lati, 1)) * L; p = (u + ond + sp[riga, 0]) % n; q = p / L; c = np.floor(q).astype(int) % lati; d = np.minimum(q % 1, 1 - q % 1) * L
        if asse == 0: ix = c * 7 + riga * 13
        giun = np.maximum(giun, np.exp(-(d / 1.1) ** 2) * (.55 + .45 * np.clip(rumore(n, .9), -1, 1)))
    val = R.uniform(-1, 1, 97)[(ix.astype(int)) % 97]
    graffi = sum(rumore(n, .75, *a) for a in ((.06, 1.), (1., .05), (.35, .35))) / 3
    t = .54 + .085 * rumore(n, 1.7) + .035 * val + .022 * graffi + .022 * rumore(n, .8) + .10 * giun
    a = rampa(t, colori); bolo = np.clip((rumore(n, 1.1) - 1.9) * 1.6, 0, 1) * .5 + giun * np.clip(rumore(n, 1.0) - 1.0, 0, 1) * .5; salva(nome, mischia(a, esa('#8c4423'), np.clip(bolo, 0, .6)))
oro('oro', ['#6f4812', '#a87525', '#cf9c3a', '#e6bf62', '#f8e3a4'])
oro('oro-antico', ['#40270a', '#74501a', '#9d7229', '#bd9242', '#ddbb70'])
oro('argento', ['#4d5257', '#83898e', '#aeb4b8', '#cfd4d6', '#f2f4f4'])

# ---- mosaico: tessere a file, ognuna un po' girata e un po' inclinata; due luci diverse sulle stesse tessere (a e b)
def mosaico(nome, colori, rari=(), quota=.03, n=1024, k=46, fuga='#5b4a35', luce=.17):
    y, x = np.mgrid[0:n, 0:n].astype(np.float32); C = n / k; gx, gy = np.floor(x / C).astype(int), np.floor(y / C).astype(int); ond = R.uniform(-.09, .09, (k, 1)) * C
    jx, jy, an = R.uniform(-.09, .09, (k, k)) * C, R.uniform(-.09, .09, (k, k)) * C, R.normal(0, .07, (k, k)); lx, ly = R.uniform(.84, .98, (k, k)), R.uniform(.84, .98, (k, k)); sfal = (np.arange(k) % 2) * .42 * C
    meglio = np.full((n, n), 9., np.float32); ci = np.zeros((n, n), int); cj = np.zeros((n, n), int); U = np.zeros((n, n), np.float32); V = np.zeros((n, n), np.float32)
    for dj in (-1, 0, 1):
        for di in (-1, 0, 1):
            j = (gy + dj) % k; i0 = np.floor((x - sfal[j]) / C).astype(int) + di; i = i0 % k; cx = (i0 + .5) * C + sfal[j] + jx[j, i]; cy = (gy + dj + .5) * C + jy[j, i]; dx, dy = x - cx, y - cy; s, c = np.sin(an[j, i]), np.cos(an[j, i]); u, v = (dx * c + dy * s) / (C / 2 * lx[j, i]), (dy * c - dx * s) / (C / 2 * ly[j, i])
            d = (np.abs(u) ** 7 + np.abs(v) ** 7) ** (1 / 7); w = d < meglio; meglio[w] = d[w]; ci[w] = i[w]; cj[w] = j[w]; U[w] = u[w]; V[w] = v[w]
    P = np.stack([esa(c) for c in colori]); zona = (rumore(n, 1.6)[(np.arange(k) * C + C / 2).astype(int)][:, (np.arange(k) * C + C / 2).astype(int)]); s = np.clip((zona * .16 + R.normal(0, .23, (k, k)) + .5) * (len(P) - 1), 0, len(P) - 1); base = P[np.round(s).astype(int)] + R.normal(0, 5, (k, k, 1))
    if rari: Q = np.stack([esa(c) for c in rari]); m = R.random((k, k)) < quota; base[m] = Q[R.integers(0, len(Q), m.sum())]
    col = base[cj, ci]; bordo = np.clip((meglio - .86) / .12, 0, 1); lastra = rumore(n, 1.1) * 3
    for suff in 'ab':
        tx, ty, g = R.normal(0, .6, (k, k)), R.normal(0, .6, (k, k)), R.normal(0, 1, (k, k)); lu = 1 + luce * (.55 * g[cj, ci] + .5 * (tx[cj, ci] * U + ty[cj, ci] * V)) + .13 * np.clip(-(U + V) * .5, -1, 1) * (np.abs(meglio) > .6); a = col * lu[..., None] + lastra[..., None]; salva(nome + '-' + suff, mischia(a, esa(fuga) + rumore(n, .7)[..., None] * 6, bordo), 74)
mosaico('mosaico-oro', ['#8f6420', '#b5852f', '#cc9d40', '#dcb254', '#ebc970', '#f7e19b'], ['#9b4a2a', '#f8f0d8', '#7d7a3a'])
mosaico('mosaico-blu', ['#0c1a38', '#12264f', '#183266', '#1f4080', '#29529a', '#3a69b4'], ['#0f5a63', '#d9ae4d', '#5b7fc0'], .035, fuga='#0b1226')
mosaico('mosaico-verde', ['#1d3b22', '#2a522c', '#3a6a35', '#4f8040', '#6c9750'], ['#d9ae4d', '#b8433a', '#e9e2c6'], .05, fuga='#1a2415')
mosaico('mosaico-bianco', ['#cfc5ad', '#ddd4be', '#e8e0cd', '#f1ebdc', '#f8f4ea'], ['#c9a66a', '#a9b0a6'], .05, fuga='#9c907a', luce=.07)

# ---- pergamena, affresco, lino, legno, cuoio
n = 768; a = rampa(.62 + .13 * rumore(n, 1.8) + .03 * rumore(n, .9), ['#cdb185', '#dfc89f', '#ecdcb9', '#f5ebd1']); pori = sfuma(R.random((n, n)) > .9975, .9) * 3 * np.clip(rumore(n, 1.4) * .6 + .3, 0, 1); salva('pergamena', mischia(a, esa('#8a6a3e'), np.clip(pori, 0, .5)), 80)
c1, c2 = rumore(n, 1.55), rumore(n, 1.35); crepa = np.clip(1 - np.abs(c1) / .018, 0, 1) * (rumore(n, 1.7) > .55) * .5 + np.clip(1 - np.abs(c2) / .014, 0, 1) * (rumore(n, 1.7) > .9) * .4; v = 236 + 9 * rumore(n, 1.35) + 4 * rumore(n, .7); a = np.repeat(v[..., None], 3, 2) * (1 - .55 * sfuma(crepa, .7))[..., None]; salva('affresco', a, 80)
n = 384; y, x = np.mgrid[0:n, 0:n]; p = 6; su = ((x // (p // 2) + y // (p // 2)) % 2) == 0; fx, fy = np.repeat(R.normal(0, 1, n // 3), 3), np.repeat(R.normal(0, 1, n // 3), 3); v = np.where(su, np.abs(np.sin((y % 3 + .5) / 3 * np.pi)) * .5 + .5 + .05 * fy[y], np.abs(np.sin((x % 3 + .5) / 3 * np.pi)) * .5 + .44 + .05 * fx[x]); salva('lino', rampa(.25 + .62 * v + .03 * rumore(n, 1.2), ['#b7a583', '#d8caab', '#ece2cb', '#faf5e8']), 80)
def legno(nome, colori):
    n, m = 512, 1024; f = rumore(n, 1.7, 3.2, .5, m); y = np.arange(n)[:, None] / n; an = np.sin(2 * np.pi * (y * 11 + f * .5)); an = an + .5 * np.sin(2 * np.pi * (y * 26 + f * 1.2)); fi = rumore(n, .72, 1., .035, m); po = np.clip(rumore(n, .55, 1., .05, m) - 1.7, 0, 1); salva(nome, mischia(rampa(.48 + .10 * an + .09 * fi + .05 * rumore(n, 1.6, 1., 1., m), colori), esa(colori[0]) * .55, np.clip(po, 0, .7)), 76)
legno('noce', ['#1a0e08', '#2d1a0f', '#442818', '#5c3921', '#7a5130']); legno('cipresso', ['#6d4826', '#8f6437', '#ad7f4b', '#c69a62', '#ddb980'])
n = 512; g = R.random((n // 8, n // 8, 2)); y, x = np.mgrid[0:n, 0:n].astype(np.float32); d1 = np.full((n, n), 99., np.float32); d2 = d1.copy()
for dj in (-1, 0, 1):
    for di in (-1, 0, 1):
        i, j = (x // 8).astype(int) + di, (y // 8).astype(int) + dj; q = g[j % (n // 8), i % (n // 8)]; d = np.hypot(x - (i + q[..., 0]) * 8, y - (j + q[..., 1]) * 8); d2 = np.where(d < d1, d1, np.minimum(d2, d)); d1 = np.minimum(d1, d)
salva('cuoio', rampa(.36 + .05 * np.clip(d2 - d1, 0, 6) + .06 * rumore(n, 1.5), ['#1c0b09', '#3a1512', '#5a211b', '#7a3227', '#a04f3b']), 76)

# ---- marmi per i pavimenti e le colonne
def sposta(a, dx, dy): n, m = a.shape; y, x = np.mgrid[0:n, 0:m].astype(np.float32); return a[(np.round(y + dy).astype(int)) % n, (np.round(x + dx).astype(int)) % m]
def marmo(nome, colori, vene, forza=.75, n=768, fitto=1.):
    a = sposta(rumore(n, 1.55), 42 * rumore(n, 1.7), 42 * rumore(n, 1.7)); b = sposta(rumore(n, 1.3), 24 * rumore(n, 1.6), 24 * rumore(n, 1.6)); v = np.exp(-(np.abs(a) / (.05 * fitto)) ** .9) * np.clip(rumore(n, 1.6) * .5 + .55, 0, 1) + .5 * np.exp(-(np.abs(b) / (.035 * fitto))) * np.clip(rumore(n, 1.5), 0, 1); salva(nome, mischia(rampa(.6 + .15 * rumore(n, 1.6) + .03 * rumore(n, .8), colori), esa(vene), np.clip(v * forza, 0, .85)), 78)
marmo('marmo', ['#cfccc5', '#e0ddd6', '#eeebe4', '#f8f6f1'], '#8d9094', .62); marmo('verde-antico', ['#0f2a20', '#1c4232', '#2a5a44', '#3e765a'], '#b9d1bd', .5, fitto=.8); marmo('giallo-antico', ['#a9742a', '#c6923e', '#dbae5b', '#eccb86'], '#7a3a1c', .55); marmo('rosso-antico', ['#4d1412', '#6d1f1b', '#8a2e26', '#a5453a'], '#e2c3b4', .28, fitto=.7)
n = 512; P = rampa(.45 + .1 * rumore(n, 1.2) + .05 * rumore(n, .6), ['#2b0d18', '#451525', '#5f2033', '#7b3145']); m = np.zeros((n, n), np.float32)
for r, q, z in ((2.1, 900, .75), (1.2, 2600, .5)):
    for _ in range(q):
        cx, cy = R.integers(0, n, 2); e = (r * R.uniform(.6, 1.5), r * R.uniform(.5, 1.1)); T = np.zeros((17, 17), np.float32); cv2.ellipse(T, (8, 8), (max(1, round(e[0])), max(1, round(e[1]))), R.uniform(0, 180), 0, 360, z * R.uniform(.5, 1), -1); m[np.ix_((np.arange(17) + cy - 8) % n, (np.arange(17) + cx - 8) % n)] = np.maximum(m[np.ix_((np.arange(17) + cy - 8) % n, (np.arange(17) + cx - 8) % n)], T)
salva('porfido', mischia(P, esa('#d9a9a4'), sfuma(m, .6)), 76)

# ---- ottone delle lampade, smalto, carta
n = 512; salva('ottone', rampa(.5 + .1 * rumore(n, 1.7) + .07 * rumore(n, .6, 1., .03) + .02 * rumore(n, .5), ['#4d330e', '#87611f', '#b98d38', '#dcb562', '#f6e0a2']), 76)
salva('carta', rampa(.6 + .1 * rumore(n, 1.5) + .06 * rumore(n, .55), ['#ece4d3', '#f4eee0', '#faf6ec', '#fefcf6']), 78)
if len(sys.argv) > 2:
    W = 300; T = Image.new('RGB', (6 * (W + 6), (len(FATTE) + 5) // 6 * (W + 6)), '#777')
    for i, (k, im) in enumerate(FATTE.items()): T.paste(im.crop((0, 0, 2 * W, 2 * W)).resize((W, W), Image.LANCZOS) if min(im.size) >= 2 * W else im.crop((0, 0, W, W)), (i % 6 * (W + 6), i // 6 * (W + 6)))
    T.save(sys.argv[2], quality=88)
print(len(FATTE), 'trame:', ' '.join('%s %dk' % (k, (out / (k + '.webp')).stat().st_size // 1024) for k in FATTE))
