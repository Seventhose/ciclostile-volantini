/* Ciclostile · motore
   Ogni volantino è una scena a livelli in millimetri: rettangoli, tracciati, immagini e testi veri.
   Da questa scena escono anteprima SVG, PNG, PDF, PPTX, IDML e PSD. */
'use strict';
const PT = 25.4 / 72, SANGUE = 3;
const FORMATI = {
  A6: { w: 105, h: 148, n: 'A6 verticale' }, A6o: { w: 148, h: 105, n: 'A6 orizzontale' },
  A5: { w: 148, h: 210, n: 'A5 verticale' }, A5o: { w: 210, h: 148, n: 'A5 orizzontale' },
  A4: { w: 210, h: 297, n: 'A4 verticale' }, A4o: { w: 297, h: 210, n: 'A4 orizzontale' },
  DL: { w: 99, h: 210, n: 'Striscia 99×210' }, DLo: { w: 210, h: 99, n: 'Striscia 210×99' },
  Q: { w: 148, h: 148, n: 'Quadrato 148' }, A3: { w: 297, h: 420, n: 'A3 locandina' },
  SB: { w: 55, h: 200, n: 'Segnalibro 55×200' }, BV: { w: 85, h: 55, n: 'Biglietto 85×55' }, TE: { w: 55, h: 85, n: 'Tessera 55×85' },
  PI: { w: 297, h: 210, n: 'Pieghevole A4 a tre ante', pieghe: [99, 198] }, RU: { w: 85, h: 200, n: 'Roll-up 85×200 cm, scala 1:10' },
  PQ: { w: 108, h: 108, n: 'Post quadrato', px: 1080 }, PV: { w: 108, h: 135, n: 'Post verticale', px: 1080 }, ST: { w: 108, h: 192, n: 'Storia', px: 1080 },
};
const MODELLI = [];
/** Registra un modello: M('vo-01', 'Nome', {formato, stile, colori, font, …}, p => { … }) */
const _indice = new Map(), M = (id, nome, meta, fn) => { const m = Object.assign({ id, nome, fn, area: id.split('-')[0], formato: 'A5' }, meta), q = _indice.get(id); if (q) Object.assign(q, m); else MODELLI.push(m); };
/** la prima pagina parte da questo elenco leggero (modelli/indice.js); i volantini veri arrivano dopo e riempiono le stesse voci */
const INDICE = L => { for (const [id, nome, formato, idea, tinte] of L) { const q = { id, nome, formato, idea, area: id.split('-')[0], tinte_: tinte.split(' ') }; _indice.set(id, q); MODELLI.push(q); } };

/* ---------- colori ---------- */
const esa = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const daRgb = a => '#' + a.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
const mescola = (a, b, q) => { const A = esa(a), B = esa(b); return daRgb(A.map((v, i) => v * q + B[i] * (1 - q))); };
const lum = h => { const [r, g, b] = esa(h).map(v => (v /= 255) <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b; };
const contrasto = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };

/* ---------- font: un file .js per stile, si carica anche da file:// ---------- */
const TTF = {}, _attesa = {}, _pronto = {};
function CARATTERE(id, b64) { _attesa[id](b64); }
const caricaFont = ids => Promise.all([...new Set(ids)].map(id => _pronto[id] ||= new Promise((ok, no) => {
  _attesa[id] = async b64 => {
    try {
      const s = atob(b64), gz = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) gz[i] = s.charCodeAt(i);
      const buf = await new Response(new Blob([gz]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
      TTF[id] = new Uint8Array(buf);
      document.fonts.add(await new FontFace('c-' + id, buf).load()); ok();
    } catch (e) { no(e); }
  };
  const s = document.createElement('script'); s.src = (window.BASE_FONT || 'caratteri/') + id + '.js';
  s.onerror = () => no(new Error('font mancante: ' + id)); document.head.append(s);
})));
/* ---------- immagini: un file .js per icona ---------- */
const IMMAGINI = {}, _imm = {}; let _immOk = {};
function IMMAGINE(k, d) { IMMAGINI[k] = d; }
const caricaImmagini = ids => Promise.all([...new Set(ids)].filter(k => k && !IMMAGINI[k] && !/^(data|blob):/.test(k)).map(k => _immOk[k] ||= new Promise((ok, no) => { const s = document.createElement('script'); s.src = (window.BASE_IMMAGINI || 'immagini/') + k + '.js'; s.onload = ok; s.onerror = () => no(new Error('immagine mancante: ' + k)); document.head.append(s); })));
const voceFont = id => { const [k, v] = id.split('-'); return CARATTERI[k].var[v]; };
const variante = (fam, v, b, i) => {
  if (!CARATTERI[fam]) throw new Error('carattere sconosciuto: ' + fam); const V = CARATTERI[fam].var; let k = v || 'r';
  if (b) k = k === 'i' ? 'bi' : ['b', 'sb', 'bk'].find(z => V[z]) || k;
  if (i) k = { r: 'i', l: 'i', m: 'i', b: 'bi', sb: 'sbi' }[k] || k;
  return V[k] ? k : i && V.i ? 'i' : V[v] ? v : 'r';
};
/* alfabeti: se a una famiglia manca il greco o il cirillico, quel testo passa da solo alla parente che ce l'ha */
const PARENTI = {
  greco: { cormorant: 'display', cinzel: 'display', cinzeldeco: 'display:b', fell: 'garamond', fraktur: 'display:b', bodoni: 'display', caslon: 'literata', baskerville: 'literata', spectral: 'literata', crimson: 'literata', marcellus: 'display', dmserif: 'display:b', abril: 'display:b', fraunces: 'literata:b', vibes: 'garamond:i', oswald: 'plex:sb', bebas: 'plex:b', archivo: 'plex:b', plexs: 'literata', playfair: 'display' },
  cirillico: { cinzel: 'cormorant:sb', cinzeldeco: 'display:b', fell: 'garamond', cardo: 'garamond', fraktur: 'display:b', bodoni: 'display', caslon: 'literata', baskerville: 'literata', crimson: 'literata', marcellus: 'cormorant:sb', dmserif: 'playfair:b', abril: 'playfair:b', fraunces: 'literata:b', bebas: 'oswald:b', archivo: 'plex:b', courier: 'plexm', elite: 'plexm' },
};
/* singole lettere che mancano: ucraine in Jost, ș e ț in tre famiglie, la ǽ accentata del latino di chiesa in molte */
const SENZA = [
  [/[ІіЇїЄєҐґ]/u, { jost: 'plex' }], [/[ȘșȚț]/u, { elite: 'courier', fraktur: 'display:b', marcellus: 'cormorant:sb' }],
  [/[ǽǼ]/u, { atkinson: 'plex', bodoni: 'display', cinzel: 'cormorant:sb', cinzeldeco: 'display:b', courier: 'plexm', dmserif: 'display:b', fell: 'garamond', fraktur: 'display:b', jost: 'plex', playfair: 'display', ssans: 'plex', sserif: 'literata' }],
];
function parente(gw, v) { let [g, w] = gw.split(':'); const V = CARATTERI[g].var; w = !w || v === 'i' || v === 'bi' ? v || 'r' : w; return [g, V[w] ? w : [{ bk: 'b', sb: 'b', m: 'sb', sbi: 'bi', bi: 'i', l: 'r' }[w], { m: 'b', sbi: 'i' }[w], 'r'].find(k => V[k])]; }
function alfabeto(f, v, s) {
  const A = CARATTERI[f]?.scritture; if (A == null || !s) return [f, v]; for (const [re, m] of SENZA) if (m[f] && re.test(s)) return parente(m[f], v); const poli = /[ἀ-῾]/u.test(s), gr = poli || /\p{Script=Greek}/u.test(s), ci = /\p{Script=Cyrillic}/u.test(s); if (!gr && !ci) return [f, v];
  if ((!gr || A.includes('greco')) && (!poli || A.includes('politonico')) && (!ci || A.includes('cirillico'))) return [f, v];
  const g = PARENTI[gr ? 'greco' : 'cirillico'][f] || (ci || !poli ? 'plex' : 'literata'); return parente(poli && !CARATTERI[g.split(':')[0]].scritture.includes('politonico') ? 'literata' : g, v);
}
/** font usati da un modello: una passata a vuoto che non misura niente */
const fontDi = m => [...(m.font_ ||= (F => (m.img_ = [...F.usate], F.raccolta))(new Foglio(m, { raccolta: new Set() })))];

/* ---------- tracciati: stringa SVG → comandi assoluti M L C Z ---------- */
const N = v => Math.round(v * 1000) / 1000;
function tracciato(d) {
  const tk = d.match(/[a-zA-Z]|-?(?:\d*\.\d+|\d+\.?)(?:e-?\d+)?/g) || [], o = []; let i = 0, x = 0, y = 0, sx = 0, sy = 0, c = '', px, py;
  const n = () => +tk[i++], arco = (x1, y1, rx, ry, fi, fa, fs, x2, y2) => {
    if (!rx || !ry) return o.push(['L', x2, y2]); fi *= Math.PI / 180; rx = Math.abs(rx); ry = Math.abs(ry);
    const cf = Math.cos(fi), sf = Math.sin(fi), dx = (x1 - x2) / 2, dy = (y1 - y2) / 2, xp = cf * dx + sf * dy, yp = -sf * dx + cf * dy;
    const L = xp * xp / rx / rx + yp * yp / ry / ry; if (L > 1) { rx *= Math.sqrt(L); ry *= Math.sqrt(L); }
    const k = (fa === fs ? -1 : 1) * Math.sqrt(Math.max(0, (rx * rx * ry * ry - rx * rx * yp * yp - ry * ry * xp * xp) / (rx * rx * yp * yp + ry * ry * xp * xp)));
    const cxp = k * rx * yp / ry, cyp = -k * ry * xp / rx, cx = cf * cxp - sf * cyp + (x1 + x2) / 2, cy = sf * cxp + cf * cyp + (y1 + y2) / 2;
    let a = Math.atan2((yp - cyp) / ry, (xp - cxp) / rx), b = Math.atan2((-yp - cyp) / ry, (-xp - cxp) / rx), D = b - a;
    if (!fs && D > 0) D -= 2 * Math.PI; if (fs && D < 0) D += 2 * Math.PI;
    const q = Math.ceil(Math.abs(D) / (Math.PI / 2) - .02), s = D / q, t = 4 / 3 * Math.tan(s / 4);
    for (let j = 0; j < q; j++, a += s) {
      const P = (u, v) => [cx + cf * rx * u - sf * ry * v, cy + sf * rx * u + cf * ry * v], A = Math.cos(a), B = Math.sin(a), E = Math.cos(a + s), F = Math.sin(a + s);
      o.push(['C', ...P(A - t * B, B + t * A), ...P(E + t * F, F - t * E), ...P(E, F)]);
    }
  };
  while (i < tk.length) {
    if (tk[i].charCodeAt(0) > 64) c = tk[i++]; const r = c === c.toLowerCase(), C = c.toUpperCase(), ox = r ? x : 0, oy = r ? y : 0;
    if (C === 'M') { x = ox + n(); y = oy + n(); sx = x; sy = y; o.push(['M', x, y]); c = r ? 'l' : 'L'; }
    else if (C === 'L') { x = ox + n(); y = oy + n(); o.push(['L', x, y]); }
    else if (C === 'H') { x = ox + n(); o.push(['L', x, y]); }
    else if (C === 'V') { y = oy + n(); o.push(['L', x, y]); }
    else if (C === 'C') { const a = [ox + n(), oy + n(), ox + n(), oy + n(), ox + n(), oy + n()]; o.push(['C', ...a]); [, , px, py, x, y] = a; continue; }
    else if (C === 'S') { const l = o[o.length - 1], q = l[0] === 'C' ? [2 * x - l[3], 2 * y - l[4]] : [x, y], a = [ox + n(), oy + n(), ox + n(), oy + n()]; o.push(['C', ...q, ...a]); x = a[2]; y = a[3]; }
    else if (C === 'Q') { const a = ox + n(), b = oy + n(), e = ox + n(), f = oy + n(); o.push(['C', x + 2 / 3 * (a - x), y + 2 / 3 * (b - y), e + 2 / 3 * (a - e), f + 2 / 3 * (b - f), e, f]); x = e; y = f; }
    else if (C === 'A') { const a = [n(), n(), n(), n(), n()], e = ox + n(), f = oy + n(); arco(x, y, ...a, e, f); x = e; y = f; }
    else if (C === 'Z') { o.push(['Z']); x = sx; y = sy; }
    else throw new Error('tracciato: comando ' + c);
  }
  return o;
}
const muovi = (P, { x = 0, y = 0, sx = 1, sy = sx, rot = 0, cx = 0, cy = 0 } = {}) => {
  const a = rot * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a);
  return P.map(q => { const n = q.length, r = new Array(n); r[0] = q[0]; for (let i = 1; i < n; i += 2) { const X = (q[i] - cx) * sx, Y = (q[i + 1] - cy) * sy; r[i] = X * ca - Y * sa + x; r[i + 1] = X * sa + Y * ca + y; } return r; });
};
const inStringa = P => { let s = ''; for (const q of P) { s += q[0]; for (let i = 1; i < q.length; i++) s += (i > 1 ? ' ' : '') + N(q[i]); } return s; };
const scatola = P => { let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (const [, ...v] of P) for (let i = 0; i < v.length; i += 2) { a = Math.min(a, v[i]); c = Math.max(c, v[i]); b = Math.min(b, v[i + 1]); d = Math.max(d, v[i + 1]); } return [a, b, c - a, d - b]; };

/* ---------- testo ---------- */
const _cx = document.createElement('canvas').getContext('2d');
const lung = s => [...s].filter(c => !/\p{M}/u.test(c)).length;
function misura(s, fid, c, sp = 0) {            // larghezza in mm
  _cx.font = '100px "c-' + fid + '"'; _cx.letterSpacing = '0.001px'; _cx.fontKerning = 'normal';
  return (_cx.measureText(s).width / 100 + lung(s) * sp / 1000) * c * PT;
}
/** Segni nel testo: *grassetto* _corsivo_ {colore|testo} ^apice^ ; \ davanti a un segno lo scrive com'è */
function ricco(s, st, col) {
  const o = []; let b = 0, i = 0, a = 0, buf = '', cc = [col(st.col)];
  const via = () => { if (buf) { const [f, v] = alfabeto(st.f, st.v, buf); o.push({ s: buf, f: f + '-' + variante(f, v, b, i), col: cc.at(-1), a }); } buf = ''; };
  for (let k = 0; k < s.length; k++) {
    const h = s[k];
    if (h === '\\') buf += s[++k] ?? h; else if (h === '*') { via(); b ^= 1; } else if (h === '_') { via(); i ^= 1; } else if (h === '^') { via(); a ^= 1; }
    else if (h === '{' && /^\{[^{}|\n]*\|/.test(s.slice(k, k + 60))) { via(); const z = s.indexOf('|', k); cc.push(col(s.slice(k + 1, z))); k = z; } else if (h === '}' && cc.length > 1) { via(); cc.pop(); } else buf += h;
  }
  via(); return o.length ? o : [{ s: '', f: st.f + '-' + variante(st.f, st.v), col: cc[0], a: 0 }];
}
/** sillabazione italiana essenziale (punti di a capo possibili dentro una parola) */
function sillaba(p) {
  const V = 'aeiouàèéìòóùAEIOUÀÈÉÌÒÓÙ', v = c => V.includes(c), G = ['ch', 'gh', 'gn', 'gl', 'sc', 'qu', 'br', 'cr', 'dr', 'fr', 'gr', 'pr', 'tr', 'vr', 'bl', 'cl', 'fl', 'pl', 'st', 'sp', 'sf', 'sv', 'sb', 'sd', 'sm', 'sn', 'sl', 'sr', 'sg', 'str', 'scr', 'spr', 'sch', 'th', 'ph'], r = [];
  if (p.length < 6 || !/^[a-zàèéìòóù’']+$/i.test(p)) return r;
  for (let i = 1; i < p.length - 2; i++) {
    if (!v(p[i]) && v(p[i - 1])) { let j = i; while (j < p.length && !v(p[j])) j++; if (j >= p.length) break; const g = p.slice(i, j); let k = g.length === 1 || G.includes(g.toLowerCase()) ? i : i + 1; while (k < j - 1 && !G.includes(p.slice(k, j).toLowerCase())) k++; if (k > 2 && k < p.length - 2 && !/[’']/.test(p[k - 1])) r.push(k); i = j - 1; }
  }
  return r;
}

class Foglio {
  constructor(m, opz = {}) {
    const f = m.foglio || FORMATI[m.formato]; Object.assign(this, { m, opz, w: f.w, h: f.h, tinte: { ...m.colori, ...opz.colori }, livelli: [], testi: [], nt: 0, ni: 0, secco: 0, avvisi: [] });
    this.raccolta = opz.raccolta; this.usate = new Set(); this.carta = this.tinte.carta || '#ffffff'; this.liv('Fondo'); m.fn(this);
    const k = this.livelli.findIndex(l => l.nome === 'Testi'); if (k >= 0) this.livelli.push(...this.livelli.splice(k, 1)); this.livelli = this.livelli.filter(l => l.el.length);   // i testi stanno sempre sopra
  }
  /** colore: 'rosso' · 'rosso/30' (retino al 30% sulla carta) · 'oro/40/blu' (40% di oro sul blu) · '#hex' */
  c(k) {
    if (!k) return null; if (k[0] === '#' && !k.includes('/')) { if (!/^#[0-9a-f]{6}$/i.test(k)) throw new Error('colore scritto male: ' + k); return k; } const [a, q, b] = k.split('/'), A = a[0] === '#' ? a : this.tinte[a];
    if (!A) throw new Error('colore sconosciuto: ' + k + ' (ci sono: ' + Object.keys(this.tinte).join(', ') + ')'); return q ? mescola(A, b ? b[0] === '#' ? b : this.tinte[b] : this.carta, q / 100) : A;
  }
  liv(n) { this.L = this.livelli.find(l => l.nome === n); if (!this.L) this.livelli.push(this.L = { nome: n, el: [] }); return this; }
  /** ogni elemento ricorda il passo (q) e il blocco (z) della ricetta da cui nasce: serve al costruttore */
  su(e) { if (!this.secco) { if (this.passo != null) { e.q = this.passo; if (this.blocco != null) e.z = this.blocco; } this.L.el.push(e); } return e; }
  fondo(c) { const s = SANGUE; return this.r(-s, -s, this.w + 2 * s, this.h + 2 * s, { f: c, n: 'Fondo' }); }
  r(x, y, w, h, o = {}) { return this.d('M' + [x, y] + 'h' + w + 'v' + h + 'h' + -w + 'z', o.rot ? { ...o, cx: x + w / 2, cy: y + h / 2, x: x + w / 2, y: y + h / 2 } : { ...o, ret: [x, y, w, h] }); }
  l(x1, y1, x2, y2, o = {}) { return this.d('M' + [x1, y1] + 'L' + [x2, y2], { s: 'nero', sp: .25, ...o }); }
  e(cx, cy, r, o = {}) { const q = o.ry || r; return this.d('M' + [cx - r, cy] + 'a' + [r, q, 0, 1, 1, 2 * r, 0] + 'a' + [r, q, 0, 1, 1, -2 * r, 0] + 'z', o.rot ? { ...o, cx, cy, x: cx, y: cy } : { ...o, ell: [cx - r, cy - q, 2 * r, 2 * q] }); }
  /** tracciato libero; o: f riempimento, s filo, sp spessore mm, x,y,sx,rot trasformazione, n nome, tondo (estremi) */
  d(P, o = {}) {
    if (typeof P === 'string') P = tracciato(P); if (o.x || o.y || o.sx || o.rot) P = muovi(P, o);
    return this.su({ t: 'p', n: String(o.n ?? 'Forma'), P, f: this.c(o.f), s: this.c(o.s), sp: o.s ? (o.sp || .25) : 0, tondo: o.tondo ? 1 : 0, ret: o.rot ? null : o.ret, ell: o.rot || o.x || o.y || o.sx ? null : o.ell, deco: o.deco });
  }
  /** figura della libreria: fig('croce', x, y, larghezza, {tipo, f, f2, s…}); hmax limita l'altezza; al:'c' centra su x */
  fig(nome, x, y, w, o = {}) {
    if (!FIGURE[nome]) throw new Error('figura sconosciuta: ' + nome); const F = FIGURE[nome](o), k = o.hmax && F.h * w / F.w > o.hmax ? o.hmax / F.h : w / F.w, W = F.w * k, H = F.h * k, ox = o.al === 'c' ? x - W / 2 : o.al === 'r' ? x - W : x;
    for (const q of F.p) {
      const slot = v => v === 0 || v == null ? null : v === 1 ? (o.f || 'nero') : v[0] === '#' ? v : o['f' + v] || o.f || 'nero';
      let P = typeof q.d === 'string' ? tracciato(q.d) : q.d; P = o.rot ? muovi(muovi(P, { sx: k, cx: F.w / 2, cy: F.h / 2 }), { rot: o.rot, x: ox + W / 2, y: y + H / 2 }) : muovi(P, { sx: k, x: ox, y });
      this.d(P, { f: slot(q.f), s: slot(q.s), sp: q.s ? (q.mm || (q.sp || 1) * k * (o.sp || 1)) : 0, tondo: q.tondo, n: typeof o.n === 'string' ? o.n : nome, deco: 1 });
    }
    return { w: W, h: H, x: ox, y, fine: y + H };
  }
  /** immagine sostituibile; maschera = tracciato in mm (arco, cerchio…) */
  img(src, x, y, w, h, o = {}) { this.usate.add(src); src = this.opz.immagini?.[this.ni] || src; if (!this.secco) this.ni++; if (!ICONE[src] && !/^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+\/=]+$/.test(src)) throw new Error('immagine sconosciuta: ' + String(src).slice(0, 40)); return this.su({ t: 'i', n: String(o.n ?? 'Immagine'), src, x, y, w, h, M: o.maschera ? tracciato(o.maschera) : null, taglio: o.taglio }); }

  componi(testo, w, st) {
    const col = k => this.c(k || 'nero'); if (st.mai) testo = testo.replace(/[^{}|]+(?=[^{}]*(\{|$))|\|[^}]*/g, s => s.toLocaleUpperCase('it'));
    const par = [[]]; for (const q of ricco(testo, st, col)) q.s.split('\n').forEach((s, i) => { if (i) par.push([]); if (s) par.at(-1).push({ ...q, s }); });   // i segni valgono anche oltre l'a capo
    for (const r of par) if (!r.length) r.push({ s: '', f: st.f + '-' + variante(st.f, st.v), col: col(st.col), a: 0 }); let c = st.c || 10; const sp = st.sp || 0;
    const L = (rr, cc) => rr.reduce((a, r) => a + misura(r.s, r.f, r.a ? cc * .62 : cc, sp), 0) - sp / 1000 * cc * PT;
    if (st.adatta) c = Math.min(st.max || 400, w / Math.max(...par.map(p => L(p, 100))) * 100 * .998);
    const il = st.il == null ? c * 1.22 : st.il < 4 ? c * st.il : st.il, righe = [];
    for (const p of par) {
      if (st.adatta || st.intero || L(p, c) <= w + .05) { righe.push({ runs: p, w: L(p, c), fine: 1 }); continue; }
      const pz = []; for (const r of p) for (const s of r.s.split(/(?<= )/)) pz.push({ ...r, s });
      let riga = [], unisci = R => R.reduce((o, r) => { const u = o.at(-1); if (u && u.f === r.f && u.col === r.col && u.a === r.a) u.s += r.s; else o.push({ ...r }); return o; }, []);
      const netta = R => { const u = unisci(R); if (u.length) u.at(-1).s = u.at(-1).s.replace(/ +$/, ''); return u; };
      const chiudi = fine => { const u = netta(riga); righe.push({ runs: u, w: L(u, c), fine }); riga = []; };
      for (const z of pz) {
        if (riga.length && L(netta([...riga, z]), c) > w) {
          let fatto = 0; if (st.sill || st.al === 'j') { const nudo = z.s.trimEnd(), tagli = sillaba(nudo).reverse(); for (const k of tagli) { const a = { ...z, s: nudo.slice(0, k) + '-' }; if (L(netta([...riga, a]), c) <= w) { riga.push(a); chiudi(0); riga.push({ ...z, s: z.s.slice(k) }); fatto = 1; break; } } }
          if (!fatto) { chiudi(0); riga.push(z); }
        } else riga.push(z);
      }
      chiudi(1);
    }
    return { par, righe, c, il, sp };
  }
  /** testo: y è la cima delle maiuscole della prima riga (o la linea di base con b:1). Restituisce l'ultima linea di base.
      st: f famiglia, v variante, c corpo pt, il interlinea (<4 = fattore), sp spaziatura ‰, al l|c|r|j, col, adatta, max, mai, rot, n nome, deco */
  t(x, y, w, testo, st = {}) {
    st = { f: 'garamond', v: 'r', al: 'l', col: 'nero', ...st }; if (this.raccolta) { for (const q of ricco(testo, st, k => this.c(k || 'nero'))) this.raccolta.add(q.f); return y + 5; } const i = this.nt; if (!this.secco) this.nt++; if (this.opz.testi?.[i] != null && !this.secco) testo = this.opz.testi[i];
    const K = this.componi(testo, w, st), F = voceFont(K.par[0][0].f), cima = F.cap / F.upm * K.c * PT, y0 = st.b ? y : y + cima;
    K.righe.forEach((r, j) => {
      const sp1 = K.sp / 1000 * K.c * PT; r.y = y0 + j * K.il * PT; r.ws = 0;
      if (st.al === 'j' && !r.fine) { const n = r.runs.reduce((a, q) => a + q.s.split(' ').length - 1, 0); if (n) { r.ws = (w - r.w) / n; r.w = w; } }
      r.x = st.al === 'c' ? x + (w - r.w) / 2 : st.al === 'r' ? x + w - r.w : x; let X = r.x;
      for (const q of r.runs) { q.c = q.a ? K.c * .62 : K.c; q.x = X; q.dy = q.a ? -.33 * K.c * PT : 0; q.w = misura(q.s, q.f, q.c, K.sp) + (q.s.split(' ').length - 1) * r.ws; X += q.w; }
    });
    const fine = K.righe.at(-1).y;
    this.su({ t: 't', i, n: st.n ? String(st.n) : (K.c >= 20 ? 'Titolo' : K.c >= 13 ? 'Sottotitolo' : 'Testo'), x, y: y0 - cima, y0, w, testo, al: st.al, f: st.f, c: K.c, il: K.il, sp: K.sp, col: this.c(st.col), rot: +st.rot || 0, righe: K.righe, par: K.par, unico: st.adatta || st.intero, fine, deco: st.deco });
    if (!this.secco) this.testi.push({ i, testo, n: st.n }); return fine;
  }
  /** testo centrato lungo il segmento (x1,y1)-(x2,y2), a cavallo della linea */
  lungo(x1, y1, x2, y2, testo, st = {}) {
    const a = Math.atan2(y2 - y1, x2 - x1), L = Math.hypot(x2 - x1, y2 - y1), s = { f: 'garamond', v: 'r', c: 10, ...st }, F = voceFont(s.f + '-' + s.v), k = F.cap / F.upm * s.c * PT / 2, mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
    return this.t(mx - L / 2 * Math.cos(a) + k * Math.sin(a), my - L / 2 * Math.sin(a) - k * Math.cos(a), L, testo, { ...s, al: 'c', rot: a * 180 / Math.PI });
  }
  /** più righe, ognuna adattata alla stessa giustezza (manifesto tipografico) */
  righe(x, y, w, elenco, st = {}, gap = 2) { for (const [j, r] of elenco.entries()) { this.blocco = j; const [s, o] = Array.isArray(r) ? r : [r, {}]; y = this.t(x, y, w, s, { adatta: 1, al: 'c', ...st, ...o }) + (o.gap ?? gap); } this.blocco = null; return y - gap; }
  /** colonna in flusso: numeri = spazi in mm; [testo, stile]; {filo:lunghezza,s,sp}; {fig:nome,w,h,…}. o.h + o.v ('m' | 'b') per ancorare */
  col_(x, y, w, B, st) {
    for (const [j, b] of B.entries()) {
      this.blocco = j;
      if (typeof b === 'number') y += b; else if (Array.isArray(b)) y = this.t(x, y, w, b[0], { ...st, ...b[1] });
      else { const al = b.al || st.al || 'l', L = b.filo || b.w, X = al === 'c' ? x + (w - L) / 2 : al === 'r' ? x + w - L : x; if (b.filo) this.l(X, y, X + L, y, { s: b.s || 'nero', sp: b.sp || .25, n: 'Filetto' }); else y = this.fig(b.fig, X, y, b.w, { ...b, al: 'l' }).fine; }
    }
    this.blocco = null; return y;
  }
  col(x, y, w, B, st = {}, o = {}) {
    if (o.h) { this.secco++; const H = this.col_(x, 0, w, B, st); this.secco--; if (H > o.h + .2) this.avvisi.push('colonna troppo alta di ' + N(H - o.h) + ' mm: ' + JSON.stringify(B.find(Array.isArray)?.[0]).slice(0, 40)); y += o.v === 'b' ? o.h - H : o.v === 'm' ? (o.h - H) / 2 : 0; }
    return this.col_(x, y, w, B, st);
  }
}

/* ---------- SVG ---------- */
const XE = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function svgEl(e, k) {
  if (e.t === 'p') return '<path d="' + inStringa(e.P) + '" fill="' + (e.f || 'none') + '" fill-rule="evenodd"' + (e.s ? ' stroke="' + e.s + '" stroke-width="' + N(e.sp) + '"' + (e.tondo ? ' stroke-linecap="round" stroke-linejoin="round"' : '') : '') + '/>';
  if (e.t === 'i') { const id = 'm' + k, src = IMMAGINI[e.src] || e.src; return (e.M ? '<clipPath id="' + id + '"><path d="' + inStringa(e.M) + '"/></clipPath>' : '') + '<image href="' + src + '" x="' + N(e.x) + '" y="' + N(e.y) + '" width="' + N(e.w) + '" height="' + N(e.h) + '" preserveAspectRatio="xMidYMid slice"' + (e.M ? ' clip-path="url(#' + id + ')"' : '') + '/>'; }
  return '<g' + (e.rot ? ' transform="rotate(' + [e.rot, N(e.x), N(e.y)] + ')"' : '') + ' data-t="' + e.i + '">' + e.righe.map(r => '<text xml:space="preserve" style="white-space:pre;font-variant-ligatures:none">' + r.runs.map(q => '<tspan x="' + N(q.x) + '" y="' + N(r.y + q.dy) + '" font-family="c-' + q.f + '" font-size="' + N(q.c * PT) + '" fill="' + q.col + '"' + (e.sp ? ' letter-spacing="' + N(e.sp / 1000 * q.c * PT) + '"' : '') + (r.ws ? ' word-spacing="' + N(r.ws) + '"' : '') + '>' + XE(q.s) + '</tspan>').join('') + '</text>').join('') + '</g>';
}
let _nsvg = 0;
function svg(F, { sangue = 0, stile = '', passi = 0 } = {}) {
  const u = ++_nsvg, voce = (e, k) => passi && e.q != null ? '<g data-q="' + e.q + '"' + (e.z != null ? ' data-z="' + e.z + '"' : '') + '>' + svgEl(e, k) + '</g>' : svgEl(e, k); let k = 0;
  return '<svg xmlns="http://www.w3.org/2000/svg" width="' + (F.w + 2 * sangue) + 'mm" height="' + (F.h + 2 * sangue) + 'mm" viewBox="' + [-sangue, -sangue, F.w + 2 * sangue, F.h + 2 * sangue] + '">' + stile + F.livelli.map(l => '<g id="' + XE(l.nome) + '-' + u + '" data-livello="' + XE(l.nome) + '">' + l.el.map(e => voce(e, u + '-' + k++)).join('') + '</g>').join('') + '</svg>';
}
async function prepara(m, opz = {}) { if (typeof opz.lingua === 'string' && m.lingue?.[opz.lingua]) opz = { ...opz, testi: { ...m.lingue[opz.lingua], ...opz.testi } }; const ff = fontDi(m); await Promise.all([caricaFont(ff), caricaImmagini([...m.img_, ...Object.values(opz.immagini || {})])]); const F = new Foglio(m, opz); return opz.misura && opz.misura !== m.formato ? ridimensiona(F, opz.misura) : F; }
/** stesso volantino in un'altra misura della serie A: tutto cresce o cala insieme */
function ridimensiona(F, fm) {
  const f = FORMATI[fm], k = f.w / F.w, oy = (f.h - F.h * k) / 2, mv = P => P.map(([c, ...v]) => [c, ...v.map((q, i) => i % 2 ? q * k + oy : q * k)]), rr = R => R && [R[0] * k, R[1] * k + oy, R[2] * k, R[3] * k];
  for (const l of F.livelli) for (const e of l.el) {
    if (e.t === 'p') { e.P = mv(e.P); e.ret = rr(e.ret); e.ell = rr(e.ell); e.sp *= k; continue; }
    e.x *= k; e.y = e.y * k + oy; e.w *= k; if (e.t === 'i') { e.h *= k; if (e.M) e.M = mv(e.M); continue; }
    e.y0 = e.y0 * k + oy; e.fine = e.fine * k + oy; e.c *= k; e.il *= k; for (const r of e.righe) { r.x *= k; r.y = r.y * k + oy; r.w *= k; r.ws *= k; for (const q of r.runs) { q.x *= k; q.w *= k; q.c *= k; q.dy *= k; } }
  }
  F.w = f.w; F.h = f.h; F.misura = fm; return F;
}
const misureDi = m => { const o = m.formato.endsWith('o') ? 'o' : ''; return /^A\d/.test(m.formato) ? ['A6', 'A5', 'A4', 'A3'].map(a => a + o).filter(a => FORMATI[a]) : [m.formato]; };

/* ---------- controlli automatici ---------- */
const GIORNI = ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato'], MESI = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];
function controlla(F) {
  const A = [...F.avvisi], T = [], forme = [], dentro = (f, x, y) => f.t === 'i' ? (f.M ? _cx.isPointInPath(f.p2 ||= new Path2D(inStringa(f.M)), x, y) : x > f.x && x < f.x + f.w && y > f.y && y < f.y + f.h) : (f.f && _cx.isPointInPath(f.p2 ||= new Path2D(inStringa(f.P)), x, y, 'evenodd')) || (f.sp > 3 && (_cx.lineWidth = f.sp, _cx.isPointInStroke(f.p2 ||= new Path2D(inStringa(f.P)), x, y))); const min = F.m.min || 8;
  for (const l of F.livelli) for (const e of l.el) {
    if ((e.t === 'p' && (e.f || e.sp > 3)) || e.t === 'i') { forme.push(e); for (const q of T) if (q.b[2] > .5 && dentro(e, q.b[0] + q.b[2] / 2, q.b[1] + q.b[3] / 2)) A.push('testo coperto da una forma: «' + q.s + '»'); }
    if (e.arco) { const [, x, y] = e.P[0]; let s = null; for (const f of forme) if (f !== e && !f.arco && dentro(f, x, y)) s = f; const k = s?.f ? contrasto(e.f, s.f) : 9, q = e.arco.c >= 17 ? 3 : 4.5; if (k < q) A.push('contrasto ' + k.toFixed(1) + ' (serve ' + q + ') nella scritta in tondo: «' + e.arco.testo.slice(0, 34) + '»'); if (e.arco.c < min) A.push('scritta in tondo sotto ' + min + ' pt'); }
    if (e.t === 'i' && ICONE[e.src]) { const i = ICONE[e.src], k = Math.max(e.w / i.w, e.h / i.h), d = 25.4 / k; if (d < 105) A.push('immagine poco definita (' + Math.round(d) + ' punti per pollice, meglio 150): «' + e.n + '» rende bene fino a ' + Math.floor(e.w * d / 150) + ' mm di larghezza'); }
    if (e.t !== 't' || e.deco) continue; const s = e.testo.slice(0, 34).replace(/\n/g, ' ¶ ');
    if (e.c < min - .01) A.push('corpo ' + N(e.c) + ' pt sotto ' + min + ': «' + s + '»');
    if (typeof leggiTTF === 'function') for (const r of e.righe) for (const q of r.runs) for (const z of q.s) if (z.trim() && !leggiTTF(q.f).gid(z)) A.push('segno «' + z + '» assente nel font ' + q.f + ': «' + s + '»');
    for (const r of e.righe) {
      if (r.w > e.w + .6) A.push('riga più larga della colonna di ' + N(r.w - e.w) + ' mm: «' + s + '»');
      const k = F.c0, alt = e.c * PT * .7; let b = [r.x, r.y - alt, r.w, alt]; if (e.rot) { const P = muovi([['M', b[0], b[1]], ['L', b[0] + b[2], b[1] + b[3]], ['L', b[0] + b[2], b[1]], ['L', b[0], b[1] + b[3]]], { rot: e.rot, cx: e.x, cy: e.y, x: e.x, y: e.y }); b = scatola(P); }
      if (b[0] < 4.5 || b[1] < 4.5 || b[0] + b[2] > F.w - 4.5 || b[1] + b[3] > F.h - 4.5) A.push('testo a meno di 5 mm dal taglio: «' + s + '»');
      for (const q of T) if (q.e !== e && !(e.rot % 90) && !(q.e.rot % 90) && b[0] < q.b[0] + q.b[2] - .3 && q.b[0] < b[0] + b[2] - .3 && b[1] < q.b[1] + q.b[3] - .3 && q.b[1] < b[1] + b[3] - .3) A.push('testi sovrapposti: «' + s + '» e «' + q.s + '»');
      if (!e.rot) for (const q of T) if (q.e !== e && !q.e.rot && Math.min(b[0] + b[2], q.b[0] + q.b[2]) - Math.max(b[0], q.b[0]) > 3) { const [su, giu] = q.b[1] < b[1] ? [q, { b, e }] : [{ b, e }, q], v = giu.b[1] - su.b[1] - su.b[3], riga = (su.r || r).runs.map(z => z.s).join(''), scende = /[gjpqyçşţțβγζημξρφχψςруфцщд,;()]/.test(riga); if (v > -.3 && v < (scende ? .2 : riga === riga.toUpperCase() ? 0 : .09) * su.e.c * PT) A.push('testi troppo vicini, le righe si toccano: «' + s + '» e «' + q.s + '»'); }
      T.push({ b, e, s, r });
      const cx = b[0] + b[2] / 2, cy = b[1] + b[3] / 2; let sotto = null; for (const f of forme) if (!f.deco && dentro(f, cx, cy)) sotto = f;
      const fondo_ = sotto && (sotto.f && _cx.isPointInPath(sotto.p2, cx, cy, 'evenodd') && !(sotto.sp > 3 && (_cx.lineWidth = sotto.sp, _cx.isPointInStroke(sotto.p2, cx, cy))) ? sotto.f : sotto.s); if (fondo_) for (const q of r.runs) { const k2 = contrasto(q.col, fondo_), soglia = e.c >= 17 ? 3 : 4.5; if (q.s.trim() && k2 < soglia) A.push('contrasto ' + k2.toFixed(1) + ' (serve ' + soglia + '): «' + s + '»'); }
    }
    const re = /(domenica|lunedì|martedì|mercoledì|giovedì|venerdì|sabato)\s+(\d{1,2})[°º]?\s+(gennaio|febbraio|marzo|aprile|maggio|giugno|luglio|agosto|settembre|ottobre|novembre|dicembre)(?:\s+(\d{4}))?/gi; let z;
    const pulito = e.testo.replace(/[*_{}^]|[a-z]+\|/g, '').replace(/\n/g, ' '); while ((z = re.exec(pulito))) { const g = new Date(+(z[4] || F.m.anno || 2027), MESI.indexOf(z[3].toLowerCase()), +z[2]).getDay(); const vicino = !z[4] && F.m.festa && [-1, 1].some(k => GIORNI[new Date((F.m.anno || 2027) + k, MESI.indexOf(z[3].toLowerCase()), +z[2]).getDay()] === z[1].toLowerCase()); if (GIORNI[g] !== z[1].toLowerCase() && !vicino) A.push('data sbagliata: ' + z[0] + ' è ' + GIORNI[g]); }
  }
  return [...new Set(A)];
}
