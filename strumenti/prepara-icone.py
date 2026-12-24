#!/usr/bin/env python3
"""Icone dipinte per le feste: per ognuna un file .js, il colore del fondo e la sagoma (tracciato in centesimi del lato)
che permette di togliere il fondo d'oro senza toccare la pittura.
uso: prepara-icone.py <app/immagini> <cartella figurine> <elenco.json: {chiave: [file, nome, "santo"|"scena"]}> [cartella prove]"""
import sys, json, base64, io, re, pathlib
import numpy as np, cv2
from PIL import Image

def sagoma(im, tipo, maschera=False):
    h, w = im.shape[:2]; lab = cv2.cvtColor(im, cv2.COLOR_RGB2LAB).astype(np.float32); m = max(3, w // 60)
    bordo = np.concatenate([lab[:m].reshape(-1, 3), lab[: h // 2, :m].reshape(-1, 3), lab[: h // 2, -m:].reshape(-1, 3)]); oro = np.median(bordo, axis=0)
    dist = np.sqrt((((lab - oro) * np.array([.55, 1, 1])) ** 2).sum(2)); liscia = cv2.GaussianBlur(dist, (0, 0), .8); vicino = (liscia < 13).astype(np.uint8)
    if tipo.startswith('santo'):        # le cornicette e i fili giallo chiaro
        giallo = ((lab[..., 0] > oro[0] + 4) & (np.abs(lab[..., 1] - 128) < 14) & (lab[..., 2] > 128 + 26)).astype(np.uint8); spesso = cv2.dilate(cv2.morphologyEx(giallo, cv2.MORPH_OPEN, np.ones((7, 7), np.uint8)), np.ones((3, 3), np.uint8)); vicino[(giallo == 1) & (spesso == 0)] = 1
    if tipo.startswith('santo'):        # le cornicette e i fili sottili non devono fermare il fondo
        lontano = cv2.morphologyEx(1 - vicino, cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (max(5, w // 90),) * 2)); vicino = (1 - lontano).astype(np.uint8)
    # il fondo e' cio' che si raggiunge dal bordo restando vicino all'oro
    n, et = cv2.connectedComponents(vicino, connectivity=4); tocca = set(et[0]) | set(et[: int(h * .9), 0]) | set(et[: int(h * .9), -1]); tocca.discard(0)
    fondo = np.isin(et, list(tocca)); fig_ = (~fondo).astype(np.uint8)
    # aureole: cerchi interi, anche se il filo e' sottile
    g = cv2.cvtColor(im, cv2.COLOR_RGB2GRAY); cerchi = []
    if tipo.startswith('santo'):
        quanti = int(tipo[5:] or 1); a, b = ((.15, .31) if quanti == 1 else (.15, .24) if quanti == 2 else (.1, .19))
        C = cv2.HoughCircles(cv2.medianBlur(g, 3), cv2.HOUGH_GRADIENT, 1, w * (.3 if quanti < 3 else .2), param1=90, param2=34 if quanti < 3 else 26, minRadius=int(w * a), maxRadius=int(w * b))
        if C is not None:
            for x, y, r in [c for c in C[0] if c[1] < h * .5][:quanti]:
                if y < h * .5: cerchi.append((float(x), float(y), float(r))); cv2.circle(fig_, (int(round(x)), int(round(y))), int(round(r + 1)), 1, -1)
    fig_ = cv2.morphologyEx(fig_, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8)); fig_ = cv2.morphologyEx(fig_, cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5)))
    n, et, st, _ = cv2.connectedComponentsWithStats(fig_, connectivity=4); tieni = [i for i in range(1, n) if st[i, 4] > w * h * .006]; fig_ = np.isin(et, tieni).astype(np.uint8)
    # buchi piccoli chiusi
    n, et, st, _ = cv2.connectedComponentsWithStats(1 - fig_, connectivity=4)
    for i in range(1, n):
        if st[i, 4] < w * h * .004: fig_[et == i] = 1
    fig_ = cv2.erode(cv2.copyMakeBorder(fig_, 8, 8, 8, 8, cv2.BORDER_REPLICATE), cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (3, 3)))[8:-8, 8:-8]
    G = cv2.resize(cv2.GaussianBlur(fig_.astype(np.float32), (0, 0), 1.1), (w * 3, h * 3), interpolation=cv2.INTER_CUBIC); B = (G > .5).astype(np.uint8)
    if maschera: return np.clip((cv2.resize(G, (w, h), interpolation=cv2.INTER_AREA) - .5) * 1.6 + .5, 0, 1), cerchi, oro
    cont, _ = cv2.findContours(B, cv2.RETR_CCOMP, cv2.CHAIN_APPROX_NONE); d = ''
    for c in cont:
        if cv2.contourArea(c) < w * h * 9 * .002: continue
        q = cv2.approxPolyDP(c, 1.5, True)[:, 0]; d += 'M' + 'L'.join('%.1f %.1f' % (x / (w * 3 - 1) * 1000, y / (h * 3 - 1) * 1000) for x, y in q) + 'Z'
    d = re.sub(r'(\d)\.0(?=[ LZ])', r'\1', d); rgb = cv2.cvtColor(np.uint8([[np.clip(oro, 0, 255)]]), cv2.COLOR_LAB2RGB)[0, 0]
    return d, '#%02x%02x%02x' % tuple(int(v) for v in rgb), float(fig_.mean()), [[round(x / w * 1000), round(y / h * 1000), round(r / w * 1000)] for x, y, r in cerchi]


def principale():
    out, fig, elenco = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2]), json.load(open(sys.argv[3])); prove = pathlib.Path(sys.argv[4]) if len(sys.argv) > 4 else None
    voci = {}
    for k, (f, nome, tipo) in elenco.items():
        p = [q for q in fig.glob(f + '*.webp')] if not f.startswith('js:') else None
        if p == []: print('MANCA', k, f); continue
        if p is None: dati = base64.b64decode(re.search(r'base64,([A-Za-z0-9+/=]+)', (out / (f[3:] + '.js')).read_text()).group(1))
        else: dati = p[0].read_bytes()
        im = np.array(Image.open(io.BytesIO(dati)).convert('RGB')); d, oro, area, cer = sagoma(im, tipo)
        if p is not None: (out / (k + '.js')).write_text('IMMAGINE("%s","data:image/webp;base64,%s");\n' % (k, base64.b64encode(dati).decode()))
        voci[k] = dict(n=nome, w=im.shape[1], h=im.shape[0], oro=oro, tipo=tipo, capo=cer, s=d); print(k, len(d), oro, round(area, 2), cer)
        if prove:
            from PIL import ImageDraw
            A = Image.new('L', (im.shape[1] * 2,) * 2, 0); dr = ImageDraw.Draw(A)
            for i, pezzo in enumerate(q for q in d.split('M') if q):
                P = [tuple(float(v) / 1000 * A.size[0] for v in xy.split()) for xy in pezzo.rstrip('Z').split('L')]; T = Image.new('L', A.size, 0); ImageDraw.Draw(T).polygon(P, fill=255); A = Image.fromarray(np.array(A) ^ np.array(T))
            R = Image.new('RGB', A.size, '#1d3557'); R.paste(Image.fromarray(im).resize(A.size), (0, 0), A); R.resize((300, 300), Image.LANCZOS).save(prove / (k + '.png'))
    json.dump(voci, open(sys.argv[3].replace('.json', '-esito.json'), 'w'), ensure_ascii=False)

if __name__ == '__main__': principale()
