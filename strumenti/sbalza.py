#!/usr/bin/env python3
"""Dai rilievi in grigio alle lamine d'oro sbalzate, come le coperture metalliche delle icone. uso: sbalza.py <rilievi> <calendari/img> [foglio.jpg]"""
import sys, pathlib
import numpy as np, cv2
from PIL import Image
ril, img = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2]); R = np.random.default_rng(843); T = []
esa = lambda h: np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], np.float32)
def rampa(t, C): t = np.clip(t, 0, 1) * (len(C) - 1); i = np.minimum(t.astype(int), len(C) - 2); f = (t - i)[..., None]; C = np.stack([esa(c) for c in C]); return C[i] * (1 - f) + C[i + 1] * f
def rumore(n, b): f = np.fft.rfft2(R.standard_normal((n, n))); k = np.hypot(np.fft.fftfreq(n)[:, None] * n, np.fft.rfftfreq(n)[None] * n); k[0, 0] = 1; f /= k ** b; f[0, 0] = 0; a = np.fft.irfft2(f, (n, n)); return a / a.std()
for p in sorted(ril.glob('*.png')):
    g = cv2.imread(str(p), 0); n = g.shape[0]; h = np.zeros((n, n), np.float32)
    for soglia, alto, raggio in ((90, .55, 15), (178, .28, 11), (228, .30, 11)):   # tre quote, ognuna con lo spigolo arrotondato
        d = cv2.distanceTransform((g > soglia).astype(np.uint8), cv2.DIST_L2, 5); u = np.clip(d / raggio, 0, 1); h += alto * np.sqrt(np.clip(1 - (1 - u) ** 2, 0, 1))
    campo = (g < 40).astype(np.uint8); d = cv2.distanceTransform(campo, cv2.DIST_L2, 5); y, x = np.mgrid[0:n, 0:n]; r = 9; px = x + (y // r % 2) * r / 2; punti = np.clip(1 - np.hypot((px % r) - r / 2, (y % r) - r / 2) / 3.1, 0, 1) * np.clip((d - 5) / 6, 0, 1)
    h = cv2.GaussianBlur(h, (0, 0), 1.6) + .055 * cv2.GaussianBlur(punti.astype(np.float32), (0, 0), .8) + .012 * rumore(n, 1.5).astype(np.float32) + .05 * rumore(n, 2.2).astype(np.float32)
    gx, gy = cv2.Sobel(h, cv2.CV_32F, 1, 0, ksize=3) / 8 * 17, cv2.Sobel(h, cv2.CV_32F, 0, 1, ksize=3) / 8 * 17; z = 1 / np.sqrt(gx * gx + gy * gy + 1); N = np.stack([-gx * z, -gy * z, z], -1); L = np.array([-.52, -.62, .59]); L = L / np.linalg.norm(L); dif = np.clip((N * L).sum(-1), 0, 1); H = L + [0, 0, 1]; H = H / np.linalg.norm(H); sp = np.clip((N * H).sum(-1), 0, 1) ** 26
    rec = np.clip((cv2.GaussianBlur(h, (0, 0), 14) - h) * 1.5, 0, 1); t = .14 + .74 * dif - .42 * rec + .03 * rumore(n, 1.4); a = rampa(t, ['#2c1607', '#6b4212', '#a3722a', '#cf9f45', '#ecca7a', '#fbeab8']); a = a + (np.array([255, 244, 214]) - a) * np.clip(sp - .25, 0, 1)[..., None] * .8
    im = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)); im.resize((512, 512), Image.LANCZOS).save(img / 'icone' / ('lamina-' + p.stem + '.webp'), quality=84, method=6); im.resize((176, 176), Image.LANCZOS).save(img / 'piccole' / ('lamina-' + p.stem + '.webp'), quality=82, method=6); T.append(im.resize((420, 420), Image.LANCZOS))
if len(sys.argv) > 3:
    F = Image.new('RGB', (4 * 428, (len(T) + 3) // 4 * 428), '#222'); [F.paste(t, (i % 4 * 428, i // 4 * 428)) for i, t in enumerate(T)]; F.save(sys.argv[3], quality=88)
print(len(T), 'lamine')
