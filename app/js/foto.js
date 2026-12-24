/* Ciclostile · foto
   Le foto dell'utente entrano come soli pixel (si ridisegnano su tela) e si possono stampare in cinque modi:
   grigi, bicromia, manifesto (toni piatti), retino a punti, incisione a righe. Lo scontorno diventa un tracciato vero. */
'use strict';
const FOTO = (() => {
  const RE = /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+\/=]+$/, MODI = { naturale: 'Naturale', grigi: 'Bianco e nero', bicromia: 'Due colori', manifesto: 'Manifesto', retino: 'Retino a punti', incisione: 'Incisione a righe' };
  const tela = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; };
  const impronta = s => { let a = 5381, b = 52711; for (let i = 0; i < s.length; i += s.length > 2e5 ? 7 : 1) { const c = s.charCodeAt(i); a = a * 33 ^ c; b = b * 31 + c | 0; } return ((a >>> 0).toString(36) + (b >>> 0).toString(36)).slice(0, 12); };
  const apri = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error('questa immagine non si apre: prova con un file PNG o JPG')); i.src = src; });
  /** registra un'immagine fra quelle usabili nei passi: chiave corta, dati in IMMAGINI */
  const registra = (k, v) => { ICONE[k] = { n: v.n, w: v.w, h: v.h, mia: 1, da: v.da, tratta: v.tratta }; IMMAGINI[k] = v.d; return k; };
  /** file scelto dall'utente → {n, w, h, d}: al massimo 3000 px, solo pixel, niente dati nascosti */
  async function daFile(f) {
    if (!/^image\/(png|jpeg|webp|gif|avif|bmp)$/.test(f.type)) throw new Error('servono immagini PNG, JPG o WebP'); if (f.size > 60e6) throw new Error('immagine troppo grande: al massimo 60 MB');
    const b = await createImageBitmap(f).catch(() => { throw new Error('questa immagine non si apre: prova con un file PNG o JPG'); }), k = Math.min(1, 3000 / Math.max(b.width, b.height)), c = tela(b.width * k, b.height * k); c.getContext('2d').drawImage(b, 0, 0, c.width, c.height);
    const d = c.toDataURL(f.type === 'image/png' ? 'image/png' : 'image/jpeg', .9), v = { n: f.name.replace(/\.[^.]+$/, '').slice(0, 60) || 'Foto', w: c.width, h: c.height, d }; return registra('mia-' + impronta(d), v);
  }

  /** toni: matrice di luminanza 0–1 con livelli automatici, luce e contrasto */
  function toni(px, n, { luce = 0, forza = 0 }) {
    const L = new Float32Array(n), H = new Uint32Array(256); for (let i = 0; i < n; i++) { const v = (px[i * 4] * .299 + px[i * 4 + 1] * .587 + px[i * 4 + 2] * .114); L[i] = v; H[v | 0]++; } let a = 0, b = 255, s = 0; while (a < 254 && (s += H[a]) < n * .006) a++; s = 0; while (b > a + 1 && (s += H[b]) < n * .006) b--;
    const g = 1 + forza / 50, u = luce / 200; for (let i = 0; i < n; i++) { let v = Math.max(0, Math.min(1, (L[i] - a) / (b - a))); v = (v - .5) * g + .5 + u; L[i] = Math.max(0, Math.min(1, v)); } return L;
  }
  function sfuma(L, w, h, r) { if (r < 1) return L; const T = new Float32Array(L.length), giro = (A, B, n, m, sx, sy) => { for (let y = 0; y < m; y++) { let s = 0; const q = x => A[Math.max(0, Math.min(n - 1, x)) * sx + y * sy]; for (let x = -r; x <= r; x++) s += q(x); for (let x = 0; x < n; x++) { B[x * sx + y * sy] = s / (2 * r + 1); s += q(x + r + 1) - q(x - r); } } }; for (let i = 0; i < 2; i++) { giro(L, T, w, h, 1, w); giro(T, L, h, w, w, 1); } return L; }
  /** o: {modo, scuro, chiaro, medio, passo (mm a 100 mm di larghezza), luce, forza, livelli}: colori già in #rrggbb */
  async function stampa(src, o) {
    const im = await apri(src), W0 = im.naturalWidth, H0 = im.naturalHeight; if (o.modo === 'naturale' && !o.luce && !o.forza) return null;
    const linee = o.modo === 'retino' || o.modo === 'incisione', w = Math.round(linee ? 2000 : Math.min(1800, W0)), h = Math.round(H0 * w / W0), c = tela(w, h), x = c.getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'high'; x.drawImage(im, 0, 0, w, h); const D = x.getImageData(0, 0, w, h), p = D.data, n = w * h;
    if (o.modo === 'naturale') { const g = 1 + (o.forza || 0) / 50, u = (o.luce || 0) * 1.28; for (let i = 0; i < n * 4; i++) if (i % 4 !== 3) p[i] = (p[i] - 128) * g + 128 + u; }
    else {
      const L = toni(p, n, o), S = esa(o.scuro || '#111111'), C = esa(o.chiaro || '#ffffff'), metti = (i, q) => { p[i * 4] = S[0] + (C[0] - S[0]) * q; p[i * 4 + 1] = S[1] + (C[1] - S[1]) * q; p[i * 4 + 2] = S[2] + (C[2] - S[2]) * q; p[i * 4 + 3] = 255; };
      if (o.modo === 'grigi') for (let i = 0; i < n; i++) { p[i * 4] = p[i * 4 + 1] = p[i * 4 + 2] = L[i] * 255; }
      else if (o.modo === 'bicromia') for (let i = 0; i < n; i++) metti(i, L[i] * L[i] * (3 - 2 * L[i]));
      else if (o.modo === 'manifesto') { const k = Math.max(2, Math.min(5, o.livelli || 3)); sfuma(L, w, h, Math.round(w / 420)); for (let i = 0; i < n; i++) metti(i, Math.min(k - 1, Math.floor(L[i] * k)) / (k - 1)); }
      else {
        const passo = Math.max(5, w * (o.passo || 1.1) / 100); sfuma(L, w, h, Math.max(1, Math.round(passo / 6)));
        if (o.modo === 'retino') { const a = Math.PI / 4, ca = Math.cos(a), sa = Math.sin(a); for (let y = 0; y < h; y++) for (let X = 0; X < w; X++) { const i = y * w + X, u = (X * ca + y * sa) / passo, v = (-X * sa + y * ca) / passo, s = (Math.cos(2 * Math.PI * u) + Math.cos(2 * Math.PI * v)) / 4 + .5, d = (L[i] - s) * passo * .9 + .5; metti(i, Math.max(0, Math.min(1, d))); } }
        else for (let X = 0; X < w; X++) for (let y = 0; y < h; y++) { const i = y * w + X, onda = Math.sin(X / w * 9) * passo * .18 + (L[i] - .5) * passo * .9, t = (y + onda) / passo, f = Math.abs(t - Math.floor(t) - .5) * 2, q = 1 - Math.pow(L[i], .85) * .96, d = (f - q) * passo * .5 + .5; metti(i, L[i] < .08 ? 0 : Math.max(0, Math.min(1, d))); }
      }
    }
    x.putImageData(D, 0, 0); return { w, h, d: c.toDataURL(linee || o.modo === 'manifesto' ? 'image/png' : 'image/jpeg', .9) };
  }
  /** applica (o cambia) il trattamento a una foto dell'utente e dice la chiave nuova; colori: nomi della tavolozza */
  async function tratta(k, o, T) {
    const base = ICONE[k]?.da || k; if (!ICONE[base]?.mia) throw new Error('i trattamenti valgono per le foto tue: le icone dipinte restano dipinte'); const tinta = (c, r) => /^#/.test(T[c] || c) ? T[c] || c : r, vero = { ...o, scuro: tinta(o.scuro || 'nero', '#111111'), chiaro: tinta(o.chiaro || 'carta', '#ffffff') };
    if (o.modo === 'naturale' && !o.luce && !o.forza) return base; const id = 'mia-' + impronta(base + JSON.stringify(vero)); if (IMMAGINI[id]) return id; const r = await stampa(IMMAGINI[base], vero); return registra(id, { n: ICONE[base].n, w: r.w, h: r.h, d: r.d, da: base, tratta: { ...o } });
  }
  /** quando cambia la tavolozza le foto a due colori si ristampano con i colori nuovi */
  async function ricolora(doc) { for (const p of doc.passi) if (p[0] === 'img') { const i = ICONE[p[1]]; if (i?.tratta && !['naturale', 'grigi'].includes(i.tratta.modo)) p[1] = await tratta(p[1], i.tratta, doc.colori); } }

  /** immagini dell'utente usate da un documento, con gli originali delle trattate */
  function bagaglio(doc) { const o = {}; const su = k => { const i = ICONE[k]; if (!i?.mia || o[k]) return; o[k] = { n: i.n, w: i.w, h: i.h, d: IMMAGINI[k], ...(i.da ? { da: i.da, tratta: i.tratta } : null) }; if (i.da) su(i.da); }; for (const p of doc.passi) if (p[0] === 'img') su(p[1]); return o; }
  /** immagini lette da un file: passano solo se hanno la forma giusta */
  function accogli(j) { if (!j || typeof j !== 'object') return; for (const [k, v] of Object.entries(j)) { if (!/^mia-[a-z0-9]{4,20}$/.test(k) || Object.hasOwn(ICONE, k) || !v || typeof v.d !== 'string' || !RE.test(v.d) || !(v.w > 0 && v.h > 0)) continue; const t = v.tratta && typeof v.tratta === 'object' && Object.hasOwn(MODI, v.tratta.modo) ? Object.fromEntries(Object.entries(v.tratta).filter(([, q]) => ['string', 'number'].includes(typeof q)).map(([a, q]) => [a, typeof q === 'string' ? q.slice(0, 40) : q])) : undefined; registra(k, { n: String(v.n || 'Foto').slice(0, 60), w: +v.w, h: +v.h, d: v.d, da: /^mia-[a-z0-9]{4,20}$/.test(v.da) ? v.da : undefined, tratta: t }); } }

  /** scontorno: toglie il fondo uniforme partendo dai bordi e restituisce il contorno come tracciato in mm nel riquadro [x, y, w, h] */
  async function scontorna(k, [x, y, w, h], soglia = 28) {
    const im = await apri(IMMAGINI[k]), N_ = 420, ky = Math.max(w / im.naturalWidth, h / im.naturalHeight), sw = w / ky, sh = h / ky, W = Math.round(N_ * Math.min(1, w / h)), H = Math.round(W * h / w), c = tela(W, H), q = c.getContext('2d', { willReadFrequently: true });
    q.drawImage(im, (im.naturalWidth - sw) / 2, (im.naturalHeight - sh) / 2, sw, sh, 0, 0, W, H); const p = q.getImageData(0, 0, W, H).data, fuori = new Uint8Array(W * H), coda = [], d = (a, b) => Math.hypot(p[a * 4] - p[b * 4], p[a * 4 + 1] - p[b * 4 + 1], p[a * 4 + 2] - p[b * 4 + 2]);
    const semi = []; for (let X = 0; X < W; X++) semi.push(X); for (let Y = 0; Y < H * .7; Y++) semi.push(Y * W, Y * W + W - 1); const mezzo = [0, 1, 2].map(z => { const v = semi.map(i => p[i * 4 + z]).sort((a, b) => a - b); return v[v.length >> 1]; }), dm = i => Math.hypot(p[i * 4] - mezzo[0], p[i * 4 + 1] - mezzo[1], p[i * 4 + 2] - mezzo[2]);
    for (const s of semi) if (!fuori[s] && dm(s) < soglia * 2.2) { fuori[s] = 1; coda.push(s); } while (coda.length) { const i = coda.pop(), X = i % W, Y = i / W | 0; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const u = X + a, v = Y + b, j = v * W + u; if (u < 0 || v < 0 || u >= W || v >= H || fuori[j]) continue; if (d(i, j) < soglia * .55 && dm(j) < soglia * 2.6) { fuori[j] = 1; coda.push(j); } } }
    const M = new Float32Array(W * H); for (let i = 0; i < M.length; i++) M[i] = fuori[i] ? 0 : 1; sfuma(M, W, H, 2); const dentro = (a, b) => a >= 0 && b >= 0 && a < W && b < H && M[b * W + a] > .5, visti = new Uint8Array((W + 1) * (H + 1)); let bello = null;
    for (let Y = 0; Y < H; Y++) for (let X = 0; X < W; X++) { if (!dentro(X, Y) || dentro(X, Y - 1) || visti[Y * (W + 1) + X]) continue; const G = []; let a = X, b = Y, v = 0, giri = 0; do { G.push([a, b]); if (v === 0) visti[b * (W + 1) + a] = 1; [a, b] = [a + [1, 0, -1, 0][v], b + [0, 1, 0, -1][v]]; const s = [[0, -1], [0, 0], [-1, 0], [-1, -1]], qui = i => dentro(a + s[i][0], b + s[i][1]); v = v === 0 ? qui(0) ? 3 : qui(1) ? 0 : 1 : v === 1 ? qui(1) ? 0 : qui(2) ? 1 : 2 : v === 2 ? qui(2) ? 1 : qui(3) ? 2 : 3 : qui(3) ? 2 : qui(0) ? 3 : 0; } while ((a !== X || b !== Y) && ++giri < 40000); if (!bello || G.length > bello.length) bello = G; }
    if (!bello || bello.length < 60) throw new Error('non trovo una figura staccata dal fondo: serve una foto con lo sfondo uniforme'); const E = semplice(bello, 1.1); if (E.length < 5) throw new Error('lo sfondo non è abbastanza uniforme');
    const X = v => N(x + v / W * w), Y = v => N(y + v / H * h), m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], ini = m(E.at(-1), E[0]); let s = 'M' + X(ini[0]) + ' ' + Y(ini[1]); E.forEach((e, i) => { const z = m(e, E[(i + 1) % E.length]); s += 'Q' + X(e[0]) + ' ' + Y(e[1]) + ' ' + X(z[0]) + ' ' + Y(z[1]); }); return s + 'Z';
  }
  function semplice(P, t) { const giu = (a, b) => { let m = 0, k = -1; const [x1, y1] = P[a], [x2, y2] = P[b], L = Math.hypot(x2 - x1, y2 - y1) || 1; for (let i = a + 1; i < b; i++) { const d = L < 1.5 ? Math.hypot(P[i][0] - x1, P[i][1] - y1) : Math.abs((x2 - x1) * (y1 - P[i][1]) - (x1 - P[i][0]) * (y2 - y1)) / L; if (d > m) { m = d; k = i; } } return m > t ? [...giu(a, k).slice(0, -1), ...giu(k, b)] : [P[a], P[b]]; }; return giu(0, P.length - 1).slice(0, -1); }
  /** maschere pronte per le foto: tracciati in mm nel riquadro */
  const FORME = { nessuna: 'Rettangolo', cerchio: 'Ovale', arco: 'Arco a tutto sesto', ogiva: 'Arco a punta', tonda: 'Angoli tondi', rombo: 'Rombo', diagonale: 'Taglio in diagonale', esagono: 'Esagono' };
  const forma = (f, [x, y, w, h]) => { const r = Math.min(w, h) * .08, X = v => N(x + v * w), Y = v => N(y + v * h), s = Math.min(w / 2, h * .9); return ({ cerchio: () => 'M' + X(0) + ' ' + Y(.5) + 'A' + [N(w / 2), N(h / 2), 0, 1, 1, X(1), Y(.5)] + 'A' + [N(w / 2), N(h / 2), 0, 1, 1, X(0), Y(.5)] + 'Z', arco: () => 'M' + X(0) + ' ' + Y(1) + 'V' + N(y + s) + 'A' + [N(w / 2), N(s), 0, 0, 1, X(1), N(y + s)] + 'V' + Y(1) + 'Z', ogiva: () => 'M' + X(0) + ' ' + Y(1) + 'V' + N(y + h * .42) + 'Q' + X(.04) + ' ' + Y(.14) + ' ' + X(.5) + ' ' + Y(0) + 'Q' + X(.96) + ' ' + Y(.14) + ' ' + X(1) + ' ' + N(y + h * .42) + 'V' + Y(1) + 'Z', tonda: () => 'M' + N(x + r) + ' ' + Y(0) + 'H' + N(x + w - r) + 'A' + [r, r, 0, 0, 1, X(1), N(y + r)] + 'V' + N(y + h - r) + 'A' + [r, r, 0, 0, 1, N(x + w - r), Y(1)] + 'H' + N(x + r) + 'A' + [r, r, 0, 0, 1, X(0), N(y + h - r)] + 'V' + N(y + r) + 'A' + [r, r, 0, 0, 1, N(x + r), Y(0)] + 'Z', rombo: () => 'M' + X(.5) + ' ' + Y(0) + 'L' + X(1) + ' ' + Y(.5) + 'L' + X(.5) + ' ' + Y(1) + 'L' + X(0) + ' ' + Y(.5) + 'Z', diagonale: () => 'M' + X(0) + ' ' + Y(0) + 'H' + X(1) + 'L' + X(.8) + ' ' + Y(1) + 'H' + X(0) + 'Z', esagono: () => 'M' + X(.25) + ' ' + Y(0) + 'H' + X(.75) + 'L' + X(1) + ' ' + Y(.5) + 'L' + X(.75) + ' ' + Y(1) + 'H' + X(.25) + 'L' + X(0) + ' ' + Y(.5) + 'Z' }[f] || (() => undefined))(); };
  return { MODI, FORME, RE, daFile, registra, tratta, stampa, ricolora, bagaglio, accogli, scontorna, forma };
})();
