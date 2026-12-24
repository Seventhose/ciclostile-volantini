/* Ciclostile · passi
   Il volantino aperto nel costruttore è una ricetta: ogni oggetto sul foglio è un suo passo.
   Qui stanno le operazioni sui passi: leggere, spostare, ingrandire, cambiare stile, colori e formato. */
'use strict';
const PASSO = (() => {
  const c2 = v => Math.round(v * 100) / 100, c3 = v => Math.round(v * 1000) / 1000;
  /** indice dell'argomento x; y è il successivo */
  const POSTO = { r: 1, e: 1, l: 1, t: 1, righe: 1, col: 1, lungo: 1, arcoTesto: 1, fig: 2, img: 2, banda: 2, bordo: 2, motivo: 2, cornice: 2 };
  const LIBERI = ['r', 'e', 'img', 'motivo', 'cornice', 'bordo', 'banda'], TESTUALI = ['t', 'righe', 'col', 'lungo', 'arcoTesto'], GIRANO = ['r', 'e', 'd', 'fig', 't', 'banda'];
  const quanti = k => FIRME[k][0].length, muto = p => p[0] === 'liv' || p[0] === 'fondo', aBlocchi = p => p[0] === 'col' || p[0] === 'righe';
  const opz = p => (!muto(p) && p[quanti(p[0]) + 1]) || {};
  /** scrive un'opzione; undefined la toglie */
  const metti = (p, k, v) => { if (muto(p)) return; const i = quanti(p[0]) + 1, o = { ...p[i] }; if (v === undefined) delete o[k]; else o[k] = v; p[i] = o; };

  /* ---------- testi ---------- */
  const doveTesto = p => p[0] === 'lungo' ? 5 : 4;
  const testi = p => !TESTUALI.includes(p[0]) ? [] : !aBlocchi(p) ? [{ z: null, testo: p[doveTesto(p)] }] : p[4].map((b, z) => typeof b === 'string' ? { z, testo: b } : Array.isArray(b) ? { z, testo: b[0] } : null).filter(Boolean);
  const scrivi = (p, z, s) => { if (!aBlocchi(p)) p[doveTesto(p)] = s; else if (typeof p[4][z] === 'string') p[4][z] = s; else p[4][z] = [s, p[4][z][1] || {}]; };
  const stile = (p, z) => ({ ...opz(p), ...(aBlocchi(p) && z != null && Array.isArray(p[4][z]) ? p[4][z][1] : null) });
  const mettiStile = (p, z, k, v) => { if (!aBlocchi(p) || z == null) return metti(p, k, v); const b = p[4][z], [s, o] = typeof b === 'string' ? [b, {}] : b, n = { ...o }; if (v === undefined) delete n[k]; else n[k] = v; p[4][z] = [s, n]; };

  /* ---------- posto e misura ---------- */
  const conMaschera = (p, T) => { const m = opz(p).maschera; if (m) metti(p, 'maschera', inStringa(muovi(tracciato(m), T))); };
  function sposta(p, dx, dy) {
    const k = p[0], i = POSTO[k]; if (k === 'd') { const o = opz(p); metti(p, 'x', c2((o.x || 0) + dx)); return metti(p, 'y', c2((o.y || 0) + dy)); } if (!i) return;
    p[i] = c2(p[i] + dx); p[i + 1] = c2(p[i + 1] + dy); if (k === 'l' || k === 'lungo') { p[3] = c2(p[3] + dx); p[4] = c2(p[4] + dy); } if (k === 'img') conMaschera(p, { x: dx, y: dy });
  }
  const testoPer = (o, k, base) => { const n = { ...o }; if (n.c != null || base) n.c = c2((n.c ?? 10) * k); if (n.il >= 4) n.il = c2(n.il * k); if (n.max) n.max = c2(n.max * k); if (n.gap != null) n.gap = c2(n.gap * k); return n; };
  /** ingrandisce di k attorno al punto (ax, ay): cresce tutto, corpo e spessori compresi */
  function scala(p, k, ax = 0, ay = 0) {
    const n = p[0], i = POSTO[n], X = v => c2(ax + (v - ax) * k), Y = v => c2(ay + (v - ay) * k), o = opz(p), S = (ch, base) => { if (o[ch] != null || base) metti(p, ch, c3((o[ch] ?? base) * k)); };
    if (n === 'd') { metti(p, 'x', X(o.x || 0)); metti(p, 'y', Y(o.y || 0)); metti(p, 'sx', c3((o.sx || 1) * k)); if (o.s) S('sp', .25); return; } if (!i) return;
    p[i] = X(p[i]); p[i + 1] = Y(p[i + 1]); const D = (...q) => { for (const j of q) p[j] = c2(p[j] * k); }, stl = () => { p[quanti(n) + 1] = testoPer(o, k, 1); };
    if (n === 'l') { p[3] = X(p[3]); p[4] = Y(p[4]); S('sp', .25); }
    else if (n === 'lungo') { p[3] = X(p[3]); p[4] = Y(p[4]); stl(); }
    else if (n === 'r') { D(3, 4); if (o.s) S('sp', .25); }
    else if (n === 'e') { D(3); S('ry'); if (o.s) S('sp', .25); }
    else if (n === 't' || n === 'arcoTesto') { D(3); stl(); }
    else if (n === 'righe' || n === 'col') {
      D(3); stl(); p[4] = p[4].map(b => typeof b === 'number' ? c2(b * k) : Array.isArray(b) ? [b[0], testoPer(b[1], k)] : b && typeof b === 'object' ? Object.fromEntries(Object.entries(b).map(([q, v]) => [q, ['filo', 'w', 'sp', 'hmax'].includes(q) && !(q === 'sp' && b.fig) ? c3(v * k) : v])) : b);
      if (n === 'righe') p[6] = c2((p[6] ?? 2) * k); else if (p[6]?.h) p[6] = { ...p[6], h: c2(p[6].h * k) };
    }
    else if (n === 'fig') { D(4); S('hmax'); }
    else if (n === 'img') { D(4, 5); conMaschera(p, { sx: k, x: ax * (1 - k), y: ay * (1 - k) }); }
    else if (n === 'banda') D(4, 5);
    else if (n === 'bordo') { D(4, 5, 6); S('angolo'); }
    else if (n === 'motivo') { D(4, 5, 6); S('sp'); }
    else if (n === 'cornice') { D(4, 5); S('sp', .7); S('sp2', .25); S('gap', 1.4); S('r', 6); }
  }
  /** riquadro proprio dei passi che si allargano liberamente */
  const cassa = p => { const [k] = p; if (k === 'r') return p.slice(1, 5); if (k === 'e') { const q = opz(p).ry || p[3]; return [p[1] - p[3], p[2] - q, 2 * p[3], 2 * q]; } return LIBERI.includes(k) ? p.slice(2, 6) : null; };
  function allarga(p, x, y, w, h) {
    [x, y, w, h] = [x, y, Math.max(1, w), Math.max(k1(p), h)].map(c2); const k = p[0];
    if (k === 'r') p.splice(1, 4, x, y, w, h); else if (k === 'e') { p[1] = c2(x + w / 2); p[2] = c2(y + h / 2); p[3] = c2(w / 2); metti(p, 'ry', c2(h / 2)); }
    else if (LIBERI.includes(k)) { if (k === 'img') conMaschera(p, { cx: p[2], cy: p[3], sx: w / p[4], sy: h / p[5], x, y }); p.splice(2, 4, x, y, w, h); }
  }
  const k1 = p => p[0] === 'banda' ? .5 : 1;
  /** gira l'oggetto attorno al centro del suo riquadro b = [x, y, w, h], senza spostarlo */
  function gira(p, gradi, F, i) {
    gradi = ((Math.round(gradi * 10) / 10) % 360 + 360) % 360; const k = p[0], o = opz(p);
    if (k === 't') { const e = elementi(F).find(e => e.q === i && e.t === 't'); if (!e) return; const c = e.c * PT, cx = (Math.min(...e.righe.map(r => r.x)) + Math.max(...e.righe.map(r => r.x + r.w))) / 2 - e.x, cy = (e.y0 - c * .78 + e.fine + c * .24) / 2 - e.y, g = a => { const r = a * Math.PI / 180; return [cx * Math.cos(r) - cy * Math.sin(r), cx * Math.sin(r) + cy * Math.cos(r)]; }, A = g(o.rot || 0), B = g(gradi); p[1] = c2(p[1] + A[0] - B[0]); p[2] = c2(p[2] + A[1] - B[1]); }
    else if (k === 'd') { const P = tracciato(p[1]), [x, y, w, h] = scatola(P), C = muovi([['M', x + w / 2, y + h / 2]], o)[0]; metti(p, 'cx', c2(x + w / 2)); metti(p, 'cy', c2(y + h / 2)); metti(p, 'x', c2(C[1])); metti(p, 'y', c2(C[2])); }
    else if (k === 'banda') { const [x, y, L, H] = p.slice(2, 6), g = a => { const r = a * Math.PI / 180; return [L / 2 * Math.cos(r) - H / 2 * Math.sin(r), L / 2 * Math.sin(r) + H / 2 * Math.cos(r)]; }, A = g(o.rot || 0), B = g(gradi); p[2] = c2(x + A[0] - B[0]); p[3] = c2(y + A[1] - B[1]); }
    metti(p, 'rot', gradi || undefined);
  }

  /* ---------- letture dal disegno ---------- */
  const elementi = F => F.livelli.flatMap(l => l.el);
  const angoli = e => {
    if (e.t === 'p') { const [x, y, w, h] = scatola(e.P), s = e.sp / 2; return [x - s, y - s, x + w + s, y + h + s]; }
    if (e.t === 'i') { const [x, y, w, h] = e.M ? scatola(e.M) : [e.x, e.y, e.w, e.h]; return [x, y, x + w, y + h]; }
    const c = e.c * PT, R = e.righe.filter(r => r.w > 0), x = R.length ? Math.min(...R.map(r => r.x)) : e.x, X = R.length ? Math.max(...R.map(r => r.x + r.w)) : e.x + 4, y = e.y0 - c * .78, Y = e.fine + c * .24;
    if (!e.rot) return [x, y, X, Y]; const [a, b, w, h] = scatola(muovi([['M', x, y], ['L', X, y], ['L', X, Y], ['L', x, Y]], { rot: e.rot, cx: e.x, cy: e.y, x: e.x, y: e.y })); return [a, b, a + w, b + h];
  };
  /** Map: passo → [x, y, w, h] in mm; anche 'passo:blocco' */
  function scatole(F) {
    const M = new Map(), su = (k, a) => { const q = M.get(k); M.set(k, q ? [Math.min(q[0], a[0]), Math.min(q[1], a[1]), Math.max(q[2], a[2]), Math.max(q[3], a[3])] : a); };
    for (const e of elementi(F)) if (e.q != null) { const a = angoli(e); su(e.q, a); if (e.z != null) su(e.q + ':' + e.z, a); } for (const [k, a] of M) M.set(k, [a[0], a[1], a[2] - a[0], a[3] - a[1]]); return M;
  }

  /* ---------- colori ---------- */
  const nomeCol = (s, f) => typeof s !== 'string' || s[0] === '#' ? s : s.split('/').map((q, i) => i === 1 ? q : f(q)).join('/');
  /** applica f a ogni nome di colore di un passo */
  function suiColori(p, f) {
    const forma = o => { const n = { ...o }; for (const k of ['f', 'f2', 'f3', 's']) if (n[k] != null) n[k] = nomeCol(n[k], f); return n; }, scritta = o => o && o.col != null ? { ...o, col: nomeCol(o.col, f) } : o, dentro = s => s.replace(/\{([^{}|\n]*)\|/g, (_, c) => '{' + nomeCol(c, f) + '|');
    if (p[0] === 'fondo') p[1] = nomeCol(p[1], f); if (muto(p)) return; const i = quanti(p[0]) + 1;
    if (!TESTUALI.includes(p[0])) { if (p[i]) p[i] = forma(p[i]); return; } if (p[i]) p[i] = scritta(p[i]);
    if (aBlocchi(p)) p[4] = p[4].map(b => typeof b === 'string' ? dentro(b) : Array.isArray(b) ? [dentro(b[0]), scritta(b[1] || {})] : b && typeof b === 'object' ? forma(b) : b); else p[doveTesto(p)] = dentro(p[doveTesto(p)]);
  }
  const chiaro = h => { const L = lum(h); return L > .008856 ? 116 * Math.cbrt(L) - 16 : 903.3 * L; }, vivo = h => { const c = esa(h); return Math.max(...c) - Math.min(...c); };
  /** parti dei colori nel volantino: fondo, testo e i tre più vivi. Servono a vestire i materiali che si aggiungono */
  function ruoli(doc) {
    const C = doc.colori, uso = {}; let fondo = 'carta', scritte = {}; for (const p of doc.passi) { if (p[0] === 'fondo') fondo = nomeCol(p[1], x => x).split('/')[0]; const q = JSON.parse(JSON.stringify(p)); suiColori(q, c => { uso[c] = (uso[c] || 0) + 1; return c; }); for (const t of testi(p)) { const c = String(stile(p, t.z).col || 'nero').split('/')[0]; scritte[c] = (scritte[c] || 0) + t.testo.length; } }
    if (!C[fondo]) fondo = 'carta'; const F0 = C[fondo], N = Object.keys(C), testo = Object.entries(scritte).filter(([c]) => C[c] && contrasto(C[c], F0) >= 4.5).sort((a, b) => b[1] - a[1])[0]?.[0] || N.slice().sort((a, b) => contrasto(C[b], F0) - contrasto(C[a], F0))[0];
    const altri = N.filter(c => c !== fondo && c !== testo && contrasto(C[c], F0) > 1.6).sort((a, b) => vivo(C[b]) * (1 + Math.min(uso[b] || 0, 4) / 4) - vivo(C[a]) * (1 + Math.min(uso[a] || 0, 4) / 4)), uno = altri[0] || testo, due = altri[1] || uno;
    return { carta: fondo, nero: testo, uno, due, tre: altri[2] || due };
  }
  /** la tavolozza T (cinque esadecimali) messa ai nomi dei colori del volantino, per chiarezza: i contrasti restano */
  function veste(colori, T) {
    const D = Object.entries(colori).map(([k, h]) => ({ k, L: chiaro(h), v: vivo(h) })).sort((a, b) => b.L - a.L), P = T.map(h => ({ h, L: chiaro(h), v: vivo(h), n: 0 })).sort((a, b) => b.L - a.L), o = {};
    D.forEach((d, i) => { const q = i === 0 ? P[0] : i === D.length - 1 && D.length > 1 ? P.at(-1) : P.slice().sort((a, b) => Math.abs(a.L - d.L) + a.n * 14 + (a.v < 40 && d.v > 70 ? 16 : 0) - Math.abs(b.L - d.L) - b.n * 14 - (b.v < 40 && d.v > 70 ? 16 : 0))[0]; q.n++; o[d.k] = q.h; });
    return Object.fromEntries(Object.keys(colori).map(k => [k, o[k]]));
  }

  /* ---------- l'elenco dei passi ---------- */
  /** ogni livello una volta sola, con i suoi oggetti in fila; «Testi» per ultimo. Il disegno non cambia */
  function ordina(passi) {
    const L = new Map([['Fondo', []]]); let n = 'Fondo'; for (const p of passi) { if (p[0] === 'liv') { n = p[1]; if (!L.has(n)) L.set(n, []); } else L.get(n).push(p); } const T = L.get('Testi'); if (T) { L.delete('Testi'); L.set('Testi', T); }
    return [...L].filter(([, v]) => v.length).flatMap(([k, v]) => [['liv', k], ...v]);
  }
  const livelloDi = (passi, i) => { for (; i >= 0; i--) if (passi[i][0] === 'liv') return passi[i][1]; return 'Fondo'; };
  /** una colonna diventa testi liberi, ognuno al suo posto */
  function separa(p, i, F) {
    const o = [], fatti = new Set(), S = scatole(F); for (const e of elementi(F)) { if (e.q !== i || fatti.has(e.z)) continue; fatti.add(e.z); const b = p[4][e.z];
      if (e.t === 't') { const { gap, b: _b, ...st } = stile(p, e.z); if (p[0] === 'righe') { st.adatta ??= 1; st.al ??= 'c'; } o.push(['t', c2(e.x), c2(e.y), c2(e.w), testi(p).find(t => t.z === e.z).testo, { ...st, c: c2(e.c), il: c2(e.il) }]); }
      else if (b.filo) o.push(['l', c2(e.P[0][1]), c2(e.P[0][2]), c2(e.P[1][1]), c2(e.P[1][2]), { s: b.s || 'nero', sp: b.sp || .25 }]); else { const [x, y] = S.get(i + ':' + e.z), { fig, w, al, ...r } = b; o.push(['fig', fig, c2(x), c2(y), w, r]); } }
    return o;
  }
  /** cambia il formato del foglio: la serie A cresce intera; negli altri casi si centra e i fondi si stendono */
  function formato(doc, nuovo) {
    const a = FORMATI[doc.formato], b = FORMATI[nuovo], k = Math.min(b.w / a.w, b.h / a.h), ox = (b.w - a.w * k) / 2, oy = (b.h - a.h * k) / 2, lato = (v, A, B, o) => v <= 1 ? v : v >= A - 1 ? B + v - A : v * k + o;
    for (const p of doc.passi) { const q = cassa(p), largo = q && (q[2] > a.w * .75 || q[0] <= 1 && q[0] + q[2] >= a.w - 1), alto = q && (q[3] > a.h * .75 || q[1] <= 1 && q[1] + q[3] >= a.h - 1); scala(p, k, 0, 0); sposta(p, ox, oy); if (!q || p[0] === 'img' || !(largo || alto) && !(q[0] <= 0 || q[1] <= 0 || q[0] + q[2] >= a.w || q[1] + q[3] >= a.h)) continue;
      const bordo = p[0] === 'cornice' || p[0] === 'bordo', n = cassa(p), x0 = bordo && largo ? q[0] * k : lato(q[0], a.w, b.w, ox), x1 = bordo && largo ? b.w - (a.w - q[0] - q[2]) * k : lato(q[0] + q[2], a.w, b.w, ox), y0 = bordo && alto ? q[1] * k : lato(q[1], a.h, b.h, oy), y1 = bordo && alto ? b.h - (a.h - q[1] - q[3]) * k : lato(q[1] + q[3], a.h, b.h, oy);
      allarga(p, x0, y0, x1 - x0, y1 - y0); }
    doc.formato = nuovo;
  }

  /* ---------- caratteri ---------- */
  const varianteDi = (fam, v) => { const V = CARATTERI[fam].var; if (V[v]) return v; const cor = /i$/.test(v || ''), forte = /^(b|sb|bk|m)/.test(v || ''); return forte ? ['b', 'sb', 'bk', 'm'].find(z => V[z] && !cor) || (cor && ['bi', 'sbi'].find(z => V[z])) || 'r' : cor && V.i ? 'i' : 'r'; };
  /** due o tre caratteri per tutto il volantino: titoli, sottotitoli, testo */
  function abbina(doc, F, q) {
    const E = elementi(F).filter(e => e.t === 't' && e.q != null), M = Math.max(...E.map(e => e.c)); for (const e of E) { const p = doc.passi[e.q], v = stile(p, e.z).v || 'r', [f, w] = e.c >= M * .55 ? q.t : e.c >= M * .3 && q.s ? q.s : q.x; mettiStile(p, e.z, 'f', f); mettiStile(p, e.z, 'v', e.c >= M * .55 ? w : varianteDi(f, v === 'r' ? w : v)); }
  }

  return { c2, POSTO, LIBERI, TESTUALI, GIRANO, quanti, opz, metti, aBlocchi, testi, scrivi, stile, mettiStile, sposta, scala, cassa, allarga, gira, elementi, scatole, suiColori, ruoli, veste, ordina, livelloDi, separa, formato, varianteDi, abbina, chiaro, vivo };
})();
