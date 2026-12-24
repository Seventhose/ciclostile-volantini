/* Ciclostile · materiali
   Registro di tutto ciò che si può aggiungere a un foglio: segni, ornati, cornici, fondi, cartellini, blocchi di testo, tavolozze, coppie di caratteri.
   I materiali nominano i colori per parte (carta, nero, uno, due, tre): entrando nel foglio prendono i colori del volantino. */
'use strict';
/** MATERIALE({id, n nome, c gruppo, k parole, w, h, p: passi}) in mm, pensato per un foglio largo 148 */
const PRONTI = [], MATERIALE = m => PRONTI.push(m);
/** {n nome, c: [carta, nero, uno, due, tre], a aria} */
const TAVOLOZZE = [];
/** {n nome, t: [famiglia, variante] titoli, s: sottotitoli, x: testo, a aria} */
const COPPIE = [];
const MATERIALI = (() => {
  const { piano } = UI, GRUPPI = { segni: 'Segni e figure', oggetti: 'Oggetti disegnati', forme: 'Forme', bande: 'Bande e fregi', motivi: 'Motivi', cornici: 'Cornici', cartellini: 'Cartellini e timbri', testi: 'Blocchi di testo', sfondi: 'Fondi', icone: 'Icone dipinte', tavolozze: 'Tavolozze', coppie: 'Coppie di caratteri' };
  const maiusc = s => s ? s[0].toUpperCase() + s.slice(1) : s, info = (g, k) => (typeof INFO === 'object' && INFO[g]?.[k]) || {};
  const FORME = [
    ['Rettangolo', 'quadrato riquadro campo', 40, 28, [['r', 0, 0, 40, 28, { f: 'uno' }]]], ['Rettangolo vuoto', 'bordo riquadro', 40, 28, [['r', 0, 0, 40, 28, { s: 'uno', sp: .7 }]]], ['Cerchio', 'tondo disco bollo', 36, 36, [['e', 18, 18, 18, { f: 'uno' }]]], ['Cerchio vuoto', 'anello tondo', 36, 36, [['e', 18, 18, 17.5, { s: 'uno', sp: .7 }]]],
    ['Linea', 'filetto riga', 60, 4, [['l', 0, 2, 60, 2, { s: 'nero', sp: .4 }]]], ['Linea spessa', 'filetto barra', 60, 4, [['l', 0, 2, 60, 2, { s: 'uno', sp: 2 }]]], ['Doppio filetto', 'linee riga', 60, 4, [['l', 0, 1, 60, 1, { s: 'nero', sp: .8 }], ['l', 0, 2.6, 60, 2.6, { s: 'nero', sp: .25 }]]], ['Linea a punti', 'puntini righe', 60, 4, [['d', Array.from({ length: 21 }, (_, i) => 'M' + i * 3 + ' 2h.01').join(''), { s: 'nero', sp: 1, tondo: 1 }]]],
    ['Triangolo', 'punta', 36, 32, [['d', 'M18 0L36 32L0 32Z', { f: 'uno' }]]], ['Rombo', 'losanga', 32, 40, [['d', 'M16 0L32 20L16 40L0 20Z', { f: 'uno' }]]], ['Arco', 'porta finestra nicchia', 32, 46, [['d', 'M0 46V16A16 16 0 0 1 32 16V46Z', { f: 'uno' }]]], ['Arco a punta', 'gotico ogiva finestra', 32, 50, [['d', 'M0 50V22Q2 8 16 0Q30 8 32 22V50Z', { f: 'uno' }]]],
    ['Mezzaluna di cerchio', 'semicerchio arco', 44, 22, [['d', 'M0 22A22 22 0 0 1 44 22Z', { f: 'uno' }]]], ['Quarto di cerchio', 'angolo spicchio', 34, 34, [['d', 'M0 0A34 34 0 0 1 34 34H0Z', { f: 'uno' }]]], ['Pillola', 'capsula etichetta tondo', 46, 16, [['d', 'M8 0H38A8 8 0 0 1 38 16H8A8 8 0 0 1 8 0Z', { f: 'uno' }]]], ['Rettangolo smussato', 'angoli tondi riquadro', 42, 30, [['d', 'M4 0H38A4 4 0 0 1 42 4V26A4 4 0 0 1 38 30H4A4 4 0 0 1 0 26V4A4 4 0 0 1 4 0Z', { f: 'uno' }]]],
    ['Esagono', 'sei lati cella', 40, 34.6, [['d', 'M10 0H30L40 17.3L30 34.6H10L0 17.3Z', { f: 'uno' }]]], ['Parallelogramma', 'inclinato diagonale', 46, 26, [['d', 'M10 0H46L36 26H0Z', { f: 'uno' }]]], ['Freccia lunga', 'direzione indica', 50, 16, [['d', 'M0 6H36V0L50 8L36 16V10H0Z', { f: 'uno' }]]], ['Fumetto', 'dialogo voce parola', 46, 34, [['d', 'M4 0H42A4 4 0 0 1 46 4V22A4 4 0 0 1 42 26H20L10 34V26H4A4 4 0 0 1 0 22V4A4 4 0 0 1 4 0Z', { f: 'uno' }]]],
    ['Croce piena', 'più somma', 34, 34, [['d', 'M12 0H22V12H34V22H22V34H12V22H0V12H12Z', { f: 'uno' }]]], ['Quadrifoglio', 'gotico quadrilobo', 40, 40, [['d', 'M10 10A10 10 0 0 1 30 10A10 10 0 0 1 30 30A10 10 0 0 1 10 30A10 10 0 0 1 10 10Z', { f: 'uno' }]]], ['Quadrato ruotato e quadrato', 'stella otto punte', 40, 40, [['d', 'M20 0L25.9 5.9H34.1V14.1L40 20L34.1 25.9V34.1H25.9L20 40L14.1 34.1H5.9V25.9L0 20L5.9 14.1V5.9H14.1Z', { f: 'uno' }]]], ['Fascia diagonale', 'taglio striscia', 60, 34, [['d', 'M0 22L60 0V12L0 34Z', { f: 'uno' }]]]];

  let voci; /** tutte le voci in un elenco solo: {id, g gruppo, c categoria, n nome, t testo cercabile, r proporzione, passi, w, h} */
  function tutte() {
    if (voci) return voci; const L = [], su = v => { v.t = piano([v.n, v.k, v.c, GRUPPI[v.g]].filter(Boolean).join(' ')); L.push(v); };
    for (const n of Object.keys(FIGURE)) { const tipi = Object.hasOwn(TIPI, n) ? TIPI[n].split(' ') : [null]; for (const tipo of tipi) { let f; try { f = FIGURE[n](tipo ? { tipo } : {}); } catch { continue; } const i = info('fig', n + (tipo ? ':' + tipo : '')), base = info('fig', n), w = 44, h = PASSO.c2(44 * f.h / f.w); su({ id: 'fig:' + n + (tipo ? ':' + tipo : ''), g: 'segni', c: i.c || base.c || 'segni', n: i.n || (base.n || maiusc(n)) + (tipo ? ' ' + tipo : ''), k: (i.k || base.k || '') + ' ' + n, w, h, p: [['fig', n, 0, 0, w, { ...(tipo ? { tipo } : null), f: 'uno', f2: 'due', f3: 'tre' }]] }); } }
    FORME.forEach(([n, k, w, h, p], i) => su({ id: 'forma:' + i, g: 'forme', c: 'forme', n, k, w, h, p }));
    for (const n of Object.keys(BANDE)) su({ id: 'banda:' + n, g: 'bande', c: info('banda', n).c || 'classico', n: info('banda', n).n || maiusc(n), k: info('banda', n).k || n, w: 90, h: 9, p: [['banda', n, 0, 0, 90, 9, { f: 'uno', f2: 'due' }]] });
    for (const n of Object.keys(MOTIVI)) su({ id: 'motivo:' + n, g: 'motivi', c: info('motivo', n).c || 'geometrico', n: info('motivo', n).n || maiusc(n), k: info('motivo', n).k || n, w: 60, h: 60, p: [['motivo', n, 0, 0, 60, 60, 12, { f: 'uno', f2: 'due' }]], fondo: 1 });
    for (const n of CORNICI_) su({ id: 'cornice:' + n, g: 'cornici', c: info('cornice', n).c || 'classico', n: info('cornice', n).n || maiusc(n), k: info('cornice', n).k || n, w: 60, h: 80, p: [['cornice', n, 3, 3, 54, 74, { s: 'uno' }]], cornice: 1 });
    for (const [el, n, w0, h0, , k] of OGGETTI) { const q = Math.min(1, 80 / w0, 90 / h0); su({ id: 'og:' + el, el, g: 'oggetti', c: el.startsWith('dg:') ? 'Senza volantino' : AREE[el.slice(0, 2)] || '', n, k: k + ' ' + (PAROLE[el.slice(0, el.indexOf(':'))] || ''), w: PASSO.c2(w0 * q), h: PASSO.c2(h0 * q) }); }
    for (const m of PRONTI) su({ ...m, g: m.c, c: m.s || '' });
    for (const [k, v] of Object.entries(ICONE)) if (!v.mia) su({ id: 'icona:' + k, g: 'icone', c: 'icone', n: v.n, k: 'icona santo festa', w: 60, h: PASSO.c2(60 * v.h / v.w), p: [['img', k, 0, 0, 60, PASSO.c2(60 * v.h / v.w), { n: v.n }]] });
    return voci = L;
  }
  const cerca = (q, gruppi) => { const P = piano(q || '').split(/\s+/).filter(Boolean); return tutte().filter(v => (!gruppi || gruppi.includes(v.g)) && P.every(x => v.t.includes(x))); };
  const conteggio = () => { const o = {}; for (const v of tutte()) o[v.g] = (o[v.g] || 0) + 1; o.tavolozze = TAVOLOZZE.length; o.coppie = COPPIE.length; return o; };

  const parti = doc => { const r = PASSO.ruoli(doc), C = doc.colori; return Object.fromEntries(Object.entries(r).map(([k, n]) => [k, C[n]])); };
  const NEUTRI = { carta: '#ffffff', nero: '#1d2625', uno: '#0b7274', due: '#c98a2b', tre: '#a3483a' };
  /** le scritte dei pezzi pronti usano «uno» scurito, così si leggono sempre: dove «uno» basta da solo, torna schietto */
  const schietti = (L, uno, carta) => { const k = contrasto(uno, carta); return JSON.parse(JSON.stringify(L).replace(/uno\/(62|80)\/nero/g, (t, q) => k >= (q === '80' ? 3 : 4.5) ? 'uno' : t)); };
  /** gli oggetti stanno dentro i volantini: i loro passi si ricavano quando servono, vestiti con le cinque parti */
  const piena = async v => v.p ? v : { ...v, p: (await ELEMENTI.espandi({ formato: 'A5', colori: NEUTRI, passi: [['el', v.el, 0, 0, v.w]] })).passi.filter(p => p[0] !== 'liv') };
  /** disegno vero di un gruppo di passi: lo stesso motore del foglio */
  async function mini(passi, C, w, h) { if (C.uno && C.carta) passi = schietti(passi, C.uno, C.carta); const F = await prepara({ foglio: { w, h }, formato: 'A5', colori: C, fn: p => passi.forEach(([k, ...a]) => p[k](...a)) }), d = document.importNode(new DOMParser().parseFromString(svg(F), 'image/svg+xml').documentElement, true); d.removeAttribute('width'); d.removeAttribute('height'); d.setAttribute('aria-hidden', 'true'); return d; }
  /** casella con anteprima, disegnata solo quando entra nella vista */
  function casella(v, C, su, o = {}) { const b = UI.nuovo('button', { type: 'button', class: 'casella casella--' + v.g, title: v.n, 'aria-label': v.n, 'data-materiale': v.id, onclick: () => su(v) }, UI.nuovo('span', { class: 'casella__vista' }), o.nome ? UI.nuovo('span', { class: 'casella__nome' }, v.n) : null); b.firstChild.style.background = C.carta; return UI.pigro(b, async () => { try { b.firstChild.replaceChildren(await mini((await piena(v)).p, C, v.w, v.h)); } catch { b.hidden = true; } }); }

  /** passi della voce pronti per il documento: colori presi dalle parti, misura adatta al foglio */
  function perFoglio(v, doc) {
    const f = FORMATI[doc.formato], R = PASSO.ruoli(doc), L = schietti(v.p, doc.colori[R.uno], doc.colori[R.carta]), k = f.w / 148;
    if (v.g === 'sfondi') { const d = { formato: 'A5', passi: L }; PASSO.formato(d, doc.formato); } else if (v.g === 'motivi') L[0] = ['motivo', v.id.slice(7), -3, -3, f.w + 6, f.h + 6, PASSO.c2(12 * k), { f: 'uno/22', f2: 'due/30' }]; else if (v.g === 'cornici') L[0] = ['cornice', v.id.slice(8), PASSO.c2(7 * k), PASSO.c2(7 * k), PASSO.c2(f.w - 14 * k), PASSO.c2(f.h - 14 * k), { s: 'uno' }]; else if (v.g === 'icone') { const q = Math.min(f.w * .6 / v.w, f.h * .5 / v.h); for (const p of L) PASSO.scala(p, q); } else for (const p of L) PASSO.scala(p, k * Math.min(1, f.w * .9 / k / v.w, f.h * .8 / k / v.h));
    const fatto = new Set(Object.keys(doc.colori)), dentro = c => R[c] && !(fatto.has(c) && !['carta', 'nero', 'uno', 'due', 'tre'].includes(c)) ? R[c] : fatto.has(c) || c[0] === '#' ? c : R.nero; for (const p of L) PASSO.suiColori(p, dentro); return L;
  }
  async function metti(v) { v = await piena(v); const doc = TAVOLO.S.doc; if (!doc) return; const L = perFoglio(v, doc); if (v.g === 'sfondi') return sfondo(L); TAVOLO.aggiungi(L, v.g === 'motivi' || v.g === 'cornici' ? { posto: 'fermo', livello: 'Fondo' } : {}); }
  /** un fondo composto prende il posto di quello messo prima */
  function sfondo(L) { TAVOLO.cambia('', d => { d.passi = d.passi.filter(p => p[0] === 'liv' || PASSO.opz(p).gr !== 'fondo'); const f = L.find(p => p[0] === 'fondo'), r = L.filter(p => p[0] !== 'fondo'); if (f) tinta(d, f[1]); for (const p of r) PASSO.metti(p, 'gr', 'fondo'); let i = d.passi.findIndex(p => p[0] === 'fondo'); d.passi.splice(i + 1, 0, ...r); d.passi = PASSO.ordina(d.passi); }); TAVOLO.scegli([]); }
  const tinta = (d, c) => { const f = d.passi.find(p => p[0] === 'fondo'); if (f) f[1] = c; else { const i = d.passi.findIndex(p => p[0] === 'liv' && p[1] === 'Fondo'); if (i < 0) d.passi.unshift(['liv', 'Fondo'], ['fondo', c]); else d.passi.splice(i + 1, 0, ['fondo', c]); } };
  return { GRUPPI, tutte, cerca, conteggio, parti, NEUTRI, mini, casella, perFoglio, metti, sfondo, tinta };
})();
