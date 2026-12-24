/* Disegni per le feste che non hanno ancora un'icona dipinta: niente volti, solo i segni della festa.
   Ognuno riempie il riquadro (x, y, w, w). Colori: a principale, b fondo, c accento. */
'use strict';
Object.assign(FESTE.Q.disegni, (() => {
  const rad = g => g * Math.PI / 180;
  /** foglia di palma: nervatura curva e lamine a coppie, piede in (x, y), lunga l, inclinata di g gradi (0 = dritta in su) */
  function palma(x, y, l, g, curva = .22, passo = 26) {
    const a = rad(g), P = (t, s) => { const u = l * t, v = l * curva * t * t + s; return [x + u * Math.sin(a) + v * Math.cos(a), y - u * Math.cos(a) + v * Math.sin(a)]; }, n = v => v.map(N).join(' '); let d = '';
    for (const lato of [-1, 1]) for (let i = 0; i < passo; i++) { const t = .12 + .86 * i / passo, L = l * .3 * Math.sin(Math.PI * (t * .82 + .13)) ** .8, sp = l * .86 / passo * .82, dx = L * .78 / l; d += 'M' + n(P(t, 0)) + 'Q' + n(P(t + dx * .35, lato * L * .42)) + ' ' + n(P(t + dx, lato * L * .72)) + 'Q' + n(P(t + dx * .3 + sp / l, lato * L * .3)) + ' ' + n(P(t + sp / l, 0)) + 'Z'; }
    return d + 'M' + n(P(0, -l * .011)) + 'Q' + n(P(.5, -l * .004)) + ' ' + n(P(1, 0)) + 'Q' + n(P(.5, l * .004)) + ' ' + n(P(0, l * .011)) + 'Z';
  }
  const fiamma = (x, y, h) => 'M' + N(x) + ' ' + N(y) + 'C' + [x - h * .34, y - h * .1, x - h * .3, y - h * .44, x - h * .08, y - h * .66].map(N).join(' ') + 'C' + [x - h * .02, y - h * .78, x, y - h * .9, x + h * .02, y - h].map(N).join(' ') + 'C' + [x + h * .14, y - h * .78, x + h * .32, y - h * .58, x + h * .28, y - h * .3].map(N).join(' ') + 'C' + [x + h * .26, y - h * .12, x + h * .12, y - h * .02, x, y].map(N).join(' ') + 'Z';
  const mandorla = (cx, cy, r, h) => { const R = (r * r + h * h) / (2 * r); return 'M' + N(cx) + ' ' + N(cy - h) + 'A' + N(R) + ' ' + N(R) + ' 0 0 1 ' + N(cx) + ' ' + N(cy + h) + 'A' + N(R) + ' ' + N(R) + ' 0 0 1 ' + N(cx) + ' ' + N(cy - h) + 'Z'; };
  return {
    /** Palme: un ventaglio di rami legati */
    palme(p, q, x, y, w, C) {
      const cx = x + w / 2, b = y + w; for (const [g, l, c] of [[-60, .6, 'c'], [60, .6, 'c'], [-40, .74, 'a'], [40, .74, 'a'], [-19, .86, 'c'], [19, .86, 'c'], [0, .92, 'a']]) p.d(palma(cx, b, w * l * .97, g, g ? Math.sign(g) * .16 : .02), { f: C[c], n: 'Ramo di palma' });
      p.d('M' + [cx - w * .05, b - w * .13].map(N) + 'h' + N(w * .1) + 'l' + N(-w * .008) + ' ' + N(w * .05) + 'h' + N(-w * .084) + 'Z', { f: C.b, n: 'Legatura' }); p.d('M' + [cx - w * .043, b - w * .112].map(N) + 'h' + N(w * .086) + 'v' + N(w * .012) + 'h' + N(-w * .086) + 'Z', { f: C.a, n: 'Legatura' });
    },
    /** Pentecoste: dal cielo dodici raggi, su ognuno una lingua di fuoco */
    pentecoste(p, q, x, y, w, C) {
      const cx = x + w / 2, t = y + w * .02; for (let i = 0; i < 12; i++) { const a = rad(12 + 156 * i / 11), R = w * (.47 + .19 * Math.sin(a) ** 2 + (i % 2 ? .1 : 0)), X = cx - Math.cos(a) * R * .94, Y = t + Math.sin(a) * R + w * .04; p.l(cx - Math.cos(a) * w * .17, t + Math.sin(a) * w * .17, X + w * .004, Y - w * .19, { s: C.c, sp: w * .006, n: 'Raggio' }); p.d(fiamma(X, Y + w * .03, w * .23), { f: C.a, n: 'Lingua di fuoco' }); p.d(fiamma(X + w * .003, Y + w * .02, w * .12), { f: C.c, n: 'Lingua di fuoco' }); }
      for (const [r, c] of [[.17, 'a'], [.125, 'c'], [.08, 'a']]) p.d('M' + [cx - w * r, t].map(N) + 'A' + [w * r, w * r, 0, 0, 0, cx + w * r, t].map(N) + 'Z', { f: C[c], n: 'Cielo' });
      const B = y + w * .985; for (let i = 0; i < 12; i++) { const X = x + w * (.06 + .8 * i / 11); p.d(FESTE.Q.arco(X, B - w * .1, w * .08, w * .1), { s: C.a, sp: w * .006, n: 'Seggio' }); }
    },
    /** Ascensione: sul monte restano le orme, sopra si apre la mandorla di luce */
    ascensione(p, q, x, y, w, C) {
      const cx = x + w / 2, cy = y + w * .36; for (let i = 0; i < 32; i++) { const a = rad(i * 11.25 + 5.6), r1 = w * .3, r2 = w * (i % 2 ? .44 : .5); p.d('M' + [cx + Math.cos(a - .03) * r1 * .8, cy + Math.sin(a - .03) * r1].map(N) + 'L' + [cx + Math.cos(a) * r2 * .92, cy + Math.sin(a) * r2 * .74].map(N) + 'L' + [cx + Math.cos(a + .03) * r1 * .8, cy + Math.sin(a + .03) * r1].map(N) + 'Z', { f: C.c, n: 'Raggio' }); }
      for (const [k, c] of [[1, 'a'], [.8, 'c'], [.76, 'a'], [.52, 'c'], [.48, 'b']]) p.d(mandorla(cx, cy, w * .23 * k, w * .34 * k), { f: C[c], n: 'Mandorla' }); p.fig('stella', cx - w * .05, cy - w * .05, w * .1, { n: 'Stella', f: C.c });
      p.d('M' + [x, y + w].map(N) + 'C' + [x + w * .2, y + w * .93, x + w * .26, y + w * .8, x + w * .4, y + w * .79].map(N).join(' ') + 'C' + [x + w * .5, y + w * .785, x + w * .54, y + w * .785, x + w * .61, y + w * .79].map(N).join(' ') + 'C' + [x + w * .75, y + w * .8, x + w * .82, y + w * .93, x + w, y + w].map(N).join(' ') + 'Z', { f: C.a, n: 'Monte' });
      for (const s of [-1, 1]) { const X = cx + s * w * .035, Y = y + w * .865; p.e(X, Y, w * .017, { ry: w * .034, f: C.b, n: 'Orma' }); p.e(X + s * w * .001, Y + w * .05, w * .013, { ry: w * .016, f: C.b, n: 'Orma' }); }
      for (const [X, h] of [[.17, .13], [.27, .1], [.74, .1], [.84, .13]]) { const by = y + w * (X < .22 || X > .8 ? .965 : .9); p.r(x + w * X - w * .006, by - w * h * .5, w * .012, w * h * .5, { f: C.a, n: 'Tronco' }); p.e(x + w * X, by - w * h * .75, w * h * .3, { ry: w * h * .42, f: C.c, n: 'Ulivo' }); }
    },
    /** Venerdì santo: la Croce sul Golgota, con la lancia e la canna */
    golgota(p, q, x, y, w, C) {
      const cx = x + w / 2, b = y + w, s = w * .055; p.l(cx - w * .2, b - w * .1, cx - w * .085, y + w * .17, { s: C.c, sp: w * .009, n: 'Lancia' }); p.d('M' + [cx - w * .085 - w * .012, y + w * .18].map(N) + 'L' + [cx - w * .066, y + w * .075].map(N) + 'L' + [cx - w * .085 + w * .016, y + w * .186].map(N) + 'Z', { f: C.c, n: 'Lancia' }); p.l(cx + w * .2, b - w * .1, cx + w * .085, y + w * .17, { s: C.c, sp: w * .009, n: 'Canna' }); p.e(cx + w * .083, y + w * .145, w * .022, { ry: w * .03, f: C.c, n: 'Spugna' });
      p.r(cx - s / 2, y, s, w * .9, { f: C.a, n: 'Croce' }); p.r(cx - w * .095, y + w * .085, w * .19, s * .74, { f: C.a, n: 'Titolo della croce' }); p.r(cx - w * .27, y + w * .2, w * .54, s, { f: C.a, n: 'Croce' }); p.d('M' + [cx - w * .12, y + w * .555].map(N) + 'L' + [cx + w * .12, y + w * .635].map(N) + 'v' + N(s * .8) + 'L' + [cx - w * .12, y + w * .555 + s * .8].map(N) + 'Z', { f: C.a, n: 'Suppedaneo' });
      p.d('M' + [x, b].map(N) + 'L' + [x + w * .12, b - w * .06].map(N) + 'L' + [x + w * .2, b - w * .05].map(N) + 'L' + [x + w * .33, b - w * .155].map(N) + 'L' + [x + w * .45, b - w * .18].map(N) + 'L' + [x + w * .56, b - w * .175].map(N) + 'L' + [x + w * .68, b - w * .14].map(N) + 'L' + [x + w * .79, b - w * .055].map(N) + 'L' + [x + w * .9, b - w * .05].map(N) + 'L' + [x + w, b].map(N) + 'Z', { f: C.a, n: 'Golgota' }); p.d('M' + [cx - w * .06, b].map(N) + 'V' + N(b - w * .055) + 'A' + [w * .06, w * .055, 0, 0, 1, cx + w * .06, b - w * .055].map(N) + 'V' + N(b) + 'Z', { f: C.b, n: 'Grotta' });
    },
    /** Protezione: il velo della Madre di Dio steso sopra la chiesa */
    velo(p, q, x, y, w, C) {
      const n = q.slava ? 'russa' : 'bizantina', F = FIGURE[n]({}), W = Math.min(w * .6, w * .52 * F.w / F.h); FESTE.Q.chiesa(p, q, x + w / 2, y + w, W, { f: C.a, f2: C.c, f3: C.c });
      const o = (t, d) => { const X = x + w * t, Y = y + w * (.1 + .26 * Math.sin(Math.PI * t) ** .8 * -.55 + .22 + d); return [X, Y]; }; let su = '', giu = ''; for (let i = 0; i <= 40; i++) { const t = i / 40; su += (i ? 'L' : 'M') + o(t, -.075).map(N).join(' '); giu = 'L' + o(t, .075).map(N).join(' ') + giu; } p.d(su + giu + 'Z', { f: C.c, n: 'Velo' });
      for (const d of [-.056, .056]) { let r = ''; for (let i = 0; i <= 40; i++) r += (i ? 'L' : 'M') + o(i / 40, d).map(N).join(' '); p.d(r, { s: C.a, sp: w * .006, n: 'Orlo' }); } for (const t of [.12, .31, .5, .69, .88]) { const [X, Y] = o(t, 0); p.fig('croce', X - w * .03, Y - w * .03, w * .06, { tipo: 'greca', f: C.a, n: 'Croce' }); }
      for (const [t, l] of [[0, .3], [1, .3]]) { const [X, Y] = o(t, -.075), s = t ? -1 : 1; p.d('M' + [X, Y].map(N) + 'h' + N(s * w * .075) + 'l' + N(-s * w * .012) + ' ' + N(w * (l + .15)) + 'h' + N(-s * w * .075) + 'Z', { f: C.c, n: 'Velo' }); for (let i = 0; i < 6; i++) p.l(X + s * w * (.0 + i * .0125) - s * w * .009, Y + w * (l + .152), X + s * w * (.0 + i * .0125) - s * w * .012, Y + w * (l + .19), { s: C.c, sp: w * .005, n: 'Frangia' }); }
      for (const [a, b2, r] of [[.5, .02, .05], [.28, .06, .032], [.72, .06, .032]]) p.fig('stella', x + w * (a - r / 2), y + w * b2 - w * r / 2, w * r, { f: C.a, n: 'Stella' });
    },
    /** Sabato di Lazzaro: il sepolcro aperto e le bende sciolte */
    lazzaro(p, q, x, y, w, C) {
      const b = y + w; p.d('M' + [x, b].map(N) + 'L' + [x + w * .04, b - w * .34].map(N) + 'L' + [x + w * .15, b - w * .42].map(N) + 'L' + [x + w * .19, b - w * .66].map(N) + 'L' + [x + w * .33, b - w * .74].map(N) + 'L' + [x + w * .4, b - w * .93].map(N) + 'L' + [x + w * .58, b - w * .96].map(N) + 'L' + [x + w * .64, b - w * .8].map(N) + 'L' + [x + w * .79, b - w * .72].map(N) + 'L' + [x + w * .82, b - w * .46].map(N) + 'L' + [x + w * .95, b - w * .33].map(N) + 'L' + [x + w, b].map(N) + 'Z', { f: C.a, n: 'Roccia' });
      p.d(FESTE.Q.arco(x + w * .3, b - w * .66, w * .36, w * .66), { f: C.b, n: 'Sepolcro' }); p.e(x + w * .82, b - w * .17, w * .165, { f: C.c, n: 'Pietra rotolata' }); p.e(x + w * .82, b - w * .17, w * .12, { s: C.a, sp: w * .007, n: 'Pietra rotolata' });
      const nastro = (P, s, c) => p.d('M' + [x + w * P[0], b - w * P[1]].map(N).join(' ') + 'C' + P.slice(2).map((v, i) => N(i % 2 ? b - w * v : x + w * v)).join(' '), { s: c, sp: w * s, n: 'Bende' }); for (const P of [[.47, .43, .6, .4, .32, .3, .5, .245, .62, .21, .37, .15, .5, .1, .58, .07, .66, .07, .72, .012], [.5, .1, .4, .06, .24, .1, .12, .035]]) { nastro(P, .064, C.c); nastro(P, .05, C.b); nastro(P, .006, C.c); }
    },
    /** Domenica dell'Ortodossia: le icone tornano al loro posto */
    iconostasi(p, q, x, y, w, C) {
      const K = ['precursore', 'odigitria', 'anastasi', 'nicola', 'arcangeli', 'natale', 'annunciazione', 'teofania', 'trasfigurazione', 'dormizione'], b = y + w, a = w / 5.6, g = (w - a * 5) / 6; p.r(x, b - w * .985, w, w * .985, { f: C.a, n: 'Parete' }); p.banda(q.banda, x, b - w * .965, w, w * .045, { f: C.c, f2: C.b, f3: C.c });
      K.forEach((k, i) => { const X = x + g + (i % 5) * (a + g), alto = i < 5, h = alto ? a * 1.5 : a * 1.1, Y = alto ? b - w * .88 : b - w * .55, I = ICONE[k], P = alto ? FESTE.Q.arco(X, Y, a, h) : FESTE.Q.riquadro(X, Y, a, h); p.d(P, { f: I.oro, n: 'Fondo d’oro' }); p.img(k, X + a / 2 - h / 2, Y, h, h, { maschera: P, n: I.n }); p.d(P, { s: C.c, sp: w * .006, n: 'Filo' }); });
      p.r(x, b - w * .3, w, w * .012, { f: C.c, n: 'Trave' }); const L = w * .2, X0 = x + w / 2 - L / 2; p.d(FESTE.Q.arco(X0, b - w * .265, L, w * .265), { f: C.c, n: 'Porte sante' }); p.d(FESTE.Q.arco(X0 + w * .008, b - w * .257, L - w * .016, w * .257), { f: C.a, n: 'Porte sante' }); p.l(x + w / 2, b - w * .257, x + w / 2, b, { s: C.c, sp: w * .006, n: 'Porte sante' }); for (const s of [-1, 1]) p.fig('croce', x + w / 2 + s * w * .045 - w * .022, b - w * .16, w * .044, { tipo: 'greca', f: C.c, n: 'Croce' }); for (const X of [.03, .285, .625, .88]) p.d(FESTE.Q.arco(x + w * X, b - w * .25, w * .09, w * .22), { s: C.c, sp: w * .005, n: 'Riquadro' });
    },
    /** Tutti i santi: i volti nelle aureole, uno accanto all'altro */
    santi(p, q, x, y, w, C) {
      const K = ['pietropaolo', 'nicola', 'caterina', 'giorgio', 'barbara', 'antonio-grande', 'stefano', 'maddalena', 'crisostomo', 'demetrio', 'egiziaca', 'andrea', 'paraskevi', 'saba', 'marina', 'spiridione', 'benedetto', 'panteleimone', 'nettario'].filter(k => k !== 'pietropaolo'), r = w / 8.6; let i = 0; const righe = [3, 4, 5, 4, 2]; let cy = y + r * 1.02;
      for (const n of righe) { for (let j = 0; j < n; j++) { const k = K[i++ % K.length], I = ICONE[k], cx = x + w / 2 + (j - (n - 1) / 2) * r * 2.02, c = I.capo[0], W = r * .9 / (c[2] / 1000), iy = cy - c[1] * W / 1000 + r * .1; p.e(cx, cy, r, { f: I.oro, n: 'Aureola' }); p.img(k, cx - c[0] * W / 1000, iy, W, W, { maschera: FESTE.Q.taglio(cx, cy, r * .985, iy), n: I.n }); p.e(cx, cy, r * .985, { s: C.a, sp: w * .006, n: 'Aureola' }); } cy += r * 1.76; }
    },
  };
})());
