/* Ciclostile · figure: disegni vettoriali parametrici. Ogni figura restituisce {w,h,p:[{d,f,s,sp|mm,tondo}]}
   f/s: 1 = colore principale (o.f), 2 = o.f2, 3 = o.f3 … ; sp in unità della figura, mm = spessore fisso. */
'use strict';
const RD = Math.PI / 180, pol = (cx, cy, r, a) => [cx + r * Math.cos(a * RD), cy + r * Math.sin(a * RD)];
const S = {
  poli: (p, z = 1) => 'M' + p.map(q => q.map(N).join(' ')).join('L') + (z ? 'Z' : ''),
  cer: (x, y, r, inv = 0) => 'M' + [N(x - r), N(y)] + 'a' + [N(r), N(r), 0, 1, inv ? 0 : 1, N(2 * r), 0] + 'a' + [N(r), N(r), 0, 1, inv ? 0 : 1, N(-2 * r), 0] + 'z',
  ell: (x, y, a, b) => 'M' + [N(x - a), N(y)] + 'a' + [N(a), N(b), 0, 1, 1, N(2 * a), 0] + 'a' + [N(a), N(b), 0, 1, 1, N(-2 * a), 0] + 'z',
  ret: (x, y, w, h, inv = 0) => 'M' + [N(x), N(y)] + (inv ? 'v' + N(h) + 'h' + N(w) + 'v' + N(-h) + 'z' : 'h' + N(w) + 'v' + N(h) + 'h' + N(-w) + 'z'),
  lin: (...p) => 'M' + p.map(q => q.map(N).join(' ')).join('L'),
  arco: (cx, cy, r, a, b) => 'M' + pol(cx, cy, r, a).map(N) + 'A' + [N(r), N(r), 0, Math.abs(b - a) > 180 ? 1 : 0, b > a ? 1 : 0] + ' ' + pol(cx, cy, r, b).map(N),
  /** arco a sesto acuto pieno: k = raggio / luce */
  ogiva(x, y, w, h, k = 1) { const R = w * k, a = Math.sqrt(R * R - (R - w / 2) ** 2); return 'M' + [N(x), N(y + h)] + 'V' + N(y + a) + 'A' + [N(R), N(R), 0, 0, 1, N(x + w / 2), N(y)] + 'A' + [N(R), N(R), 0, 0, 1, N(x + w), N(y + a)] + 'V' + N(y + h) + 'Z'; },
  centina: (x, y, w, h) => 'M' + [N(x), N(y + h)] + 'V' + N(y + w / 2) + 'a' + [N(w / 2), N(w / 2), 0, 0, 1, N(w), 0] + 'V' + N(y + h) + 'Z',
  /** figura a n lobi */
  lobi(cx, cy, r, n, rot = -90, q = .5) { const rl = r * q, d = r - rl, a = 180 / n, z = d * Math.cos(a * RD) + Math.sqrt(Math.max(0, rl * rl - (d * Math.sin(a * RD)) ** 2)); let s = 'M' + pol(cx, cy, z, rot - a).map(N); for (let i = 0; i < n; i++) s += 'A' + [N(rl), N(rl), 0, 1 * (z < d * Math.cos(a * RD) + 1e-6 || n < 5), 1] + ' ' + pol(cx, cy, z, rot + a + i * 360 / n).map(N); return s + 'Z'; },
  stella(cx, cy, n, r1, r2, rot = -90) { const p = []; for (let i = 0; i < 2 * n; i++) p.push(pol(cx, cy, i % 2 ? r2 : r1, rot + i * 180 / n)); return S.poli(p); },
  foglia: (x, y, l, w, a, c = 0) => inStringa(muovi(tracciato('M0 0C' + [l * .25, -w + c, l * .7, -w * .8 + c, l, c * 1.2] + 'C' + [l * .72, w * .55 + c, l * .3, w * .75 + c * .4, 0, 0] + 'Z'), { rot: a, x, y })),
  gira: (d, a, cx = 0, cy = 0) => inStringa(muovi(tracciato(d), { rot: a, cx, cy, x: cx, y: cy })),
  sposta: (d, x, y, k = 1, kx = k) => inStringa(muovi(tracciato(d), { x, y, sx: kx, sy: k })),
  /** profilo destro (dall'alto in basso, sull'asse x=0) → sagoma simmetrica chiusa */
  specchio(d, X = 0) { const P = tracciato(d), v = [P[0].slice(1)], o = ['M' + v[0]]; for (const c of P.slice(1)) { v.push(c.slice(-2)); o.push(c[0] + c.slice(1)); } for (let i = P.length - 1; i > 0; i--) { const c = P[i], a = v[i - 1]; o.push(c[0] === 'C' ? 'C' + [-c[3], c[4], -c[1], c[2], -a[0], a[1]] : 'L' + [-a[0], a[1]]); } return S.sposta(o.join('') + 'Z', X, 0); },
};
const caso = s => () => (s = (s * 16807 + 11) % 2147483647) / 2147483647;
const raggi = (cx, cy, n, r1, r2, o = {}) => { let d = ''; const L = o.lung || [1], A = o.arco || 360, a0 = o.da ?? -90, m = A < 360 ? n - 1 : n; for (let i = 0; i < n; i++) { const a = a0 + i * A / m, R = r1 + (r2 - r1) * L[i % L.length], w = (o.largo || .5) * A / m / 2; if (o.onda && i % 2) { const u = r => (t => (t * 3.1416 * 3))((r - r1) / (R - r1)), P = []; for (let k = 0; k <= 12; k++) { const r = r1 + (R - r1) * k / 12; P.push([r, a + Math.sin(u(r)) * w * .55, w * (1 - k / 12)]); } d += S.poli([...P.map(q => pol(cx, cy, q[0], q[1] - q[2])), ...P.reverse().map(q => pol(cx, cy, q[0], q[1] + q[2]))]); } else d += S.poli(o.cuneo ? [pol(cx, cy, r1, a - w), pol(cx, cy, R, a - w), pol(cx, cy, R, a + w), pol(cx, cy, r1, a + w)] : [pol(cx, cy, r1, a - w), pol(cx, cy, R, a), pol(cx, cy, r1, a + w)]); } return d; };
const GIGLIO = ['M50 0C57 14 67 25 67 39C67 53 58 60 55.5 70H44.5C42 60 33 53 33 39C33 25 43 14 50 0Z', 'M41.5 70C41 58 35 47 23 43C11 39 1 46 2 57C3 66 13 69 17.5 62C18.5 60 17 57 14 57.5C15 53 23 53 27 58C30 62 30.5 66 30.5 70Z', 'M58.5 70C59 58 65 47 77 43C89 39 99 46 98 57C97 66 87 69 82.5 62C81.5 60 83 57 86 57.5C85 53 77 53 73 58C70 62 69.5 66 69.5 70Z', 'M27 72.5H73V79H27Z', 'M45 81.5H55C54.5 91 58 96 50 104C42 96 45.5 91 45 81.5Z', 'M31 81.5H42C41 90 37 96 27 95C32 92 33 87 31 81.5Z', 'M69 81.5H58C59 90 63 96 73 95C68 92 67 87 69 81.5Z'].join('');
/* palmetta greca (anthemion): petali a goccia con punta tonda e due volute alla base */
const PETALO = (l, w) => 'M0 0C' + [l * .34, -w * .25, l * .6, -w, l - w, -w] + 'A' + [w, w, 0, 0, 1, l - w, w] + 'C' + [l * .6, w, l * .34, w * .25, 0, 0] + 'Z';
const PALMETTA = [-74, -50, -25, 0, 25, 50, 74].map((a, i) => S.sposta(S.gira(PETALO([44, 56, 68, 78, 68, 56, 44][i], [6, 7, 8, 8.6, 8, 7, 6][i]), a - 90), 50 + Math.sin(a * RD) * 9, 80 - Math.cos(a * RD) * 3)).join('') + 'M50 78L56 86L50 94L44 86Z';
const ALTRA = d => S.sposta(d, 0, 0, 1, -1);

const FIGURE = {
  /* ---- segni ---- */
  croce({ tipo = 'latina' } = {}) {
    const R = (...a) => ({ d: S.ret(...a), f: 1 }), quattro = d => [0, 90, 180, 270].map(a => S.gira(d, a, 50, 50)).join('');
    const T = {
      latina: () => [66, 100, [{ d: 'M27 0H39V24H66V36H39V100H27V36H0V24H27Z', f: 1 }]],
      sottile: () => [60, 100, [{ d: 'M28 0H32V28H60V32H32V100H28V32H0V28H28Z', f: 1 }]],
      greca: () => [60, 60, [{ d: 'M23 0H37V23H60V37H37V60H23V37H0V23H23Z', f: 1 }]],
      patente: () => { const a = 5, b = 22; let s = 'M' + [50 - a, 50 - a]; for (let i = 0; i < 4; i++) s += inStringa(muovi(tracciato('M' + [-a, -a] + 'C' + [-a, -30, -b * .55, -44, -b, -50, b, -50, b, -50, b, -50, b * .55, -44, a, -30, a, -a]), { rot: i * 90, x: 50, y: 50 })).slice(1).replace(/^[^C]*/, ''); return [100, 100, [{ d: s + 'Z', f: 1 }]]; },
      maltese: () => [100, 100, [{ d: 'M50 50', f: 0 }, ...[0, 90, 180, 270].map(a => ({ d: S.gira('M48.5 48.5L30 0L50 11L70 0L51.5 48.5Z', a, 50, 50), f: 1 }))]],
      trifogliata: () => [100, 100, [{ d: 'M45 14H55V45H86V55H55V86H45V55H14V45H45Z', f: 1 }, ...[0, 90, 180, 270].flatMap(a => [[50, 7], [41.5, 14], [58.5, 14]].map(([x, y]) => ({ d: S.gira(S.cer(x, y, 6.6), a, 50, 50), f: 1 })))]],
      gigliata: () => [100, 100, [{ d: 'M46.5 20H53.5V46.5H80V53.5H53.5V80H46.5V53.5H20V46.5H46.5Z', f: 1 }, ...[0, 90, 180, 270].map(a => ({ d: S.gira(S.sposta(GIGLIO, 36, -2, .28), a, 50, 50), f: 1 }))]],
      gerusalemme: () => [100, 100, [{ d: 'M32 4H68V13H55V45H87V32H96V68H87V55H55V87H68V96H32V87H45V55H13V68H4V32H13V45H45V13H32Z', f: 1 }, ...[[27, 27], [73, 27], [27, 73], [73, 73]].map(([x, y]) => ({ d: S.sposta('M-3 -9H3V-3H9V3H3V9H-3V3H-9V-3H-3Z', x, y), f: 1 }))]],
      ortodossa: () => [64, 110, [R(28, 0, 8, 110), R(17, 14, 30, 7), R(0, 32, 64, 8), { d: 'M14 71L50 84V92L14 79Z', f: 1 }]],
      patriarcale: () => [64, 110, [R(28, 0, 8, 110), R(15, 16, 34, 8), R(0, 38, 64, 8)]],
      calvario: () => [80, 128, [{ d: 'M36 0H44V28H68V36H44V104H36V36H12V28H36Z', f: 1 }, R(24, 106, 32, 6), R(14, 114, 52, 6), R(4, 122, 72, 6)]],
      consacrazione: () => { const c = T.patente()[2][0].d; return [100, 100, [{ d: S.cer(50, 50, 50) + S.cer(50, 50, 45, 1), f: 1 }, { d: S.sposta(c, 12, 12, .76), f: 1 }]]; },
      celtica: () => [80, 110, [{ d: 'M32 0H48L46 34H78V46H46L49 110H31L34 46H2V34H34Z', f: 1 }, { d: S.cer(40, 40, 27) + S.cer(40, 40, 21, 1), f: 1 }]],
      tau: () => [70, 80, [{ d: 'M0 0H70V8C60 8 44 9 42 20V80H28V20C26 9 10 8 0 8Z', f: 1 }]],
      chirho: () => [90, 110, [{ d: S.lin([32, 4], [32, 106]), s: 1, sp: 8 }, { d: 'M32 8H46C70 8 70 44 46 44H32', s: 1, sp: 8 }, { d: S.lin([6, 38], [84, 98]), s: 1, sp: 8 }, { d: S.lin([84, 38], [6, 98]), s: 1, sp: 8 }]],
      ancora: () => [80, 110, [{ d: S.cer(40, 10, 10) + S.cer(40, 10, 5, 1), f: 1 }, R(36, 20, 8, 78), R(16, 30, 48, 7), { d: 'M4 70L0 90L10 86C16 100 28 109 40 110C52 109 64 100 70 86L80 90L76 70L60 80L66 84C60 94 50 99 40 100C30 99 20 94 14 84L20 80Z', f: 1 }]],
    };
    const [w, h, p] = T[tipo](); return { w, h, p };
  },
  giglio: () => ({ w: 100, h: 104, p: [{ d: GIGLIO, f: 1 }] }),
  stella: ({ n = 8, q = .42 } = {}) => ({ w: 100, h: 100, p: [{ d: S.stella(50, 50, n, 50, 50 * q), f: 1 }] }),
  rosa: ({ n = 5 } = {}) => ({ w: 100, h: 100, p: [{ d: S.lobi(50, 50, 48, n, -90, .4), f: 1 }, { d: S.lobi(50, 50, 28, n, -90 + 180 / n, .4), f: 2 }, { d: S.cer(50, 50, 9), f: 3 }] }),
  raggiera: ({ n = 48, r1 = 24, r2 = 50, onda = 1, lung = [1, .86, .94, .78], largo = .55 } = {}) => ({ w: 100, h: 100, p: [{ d: raggi(50, 50, n, r1, r2, { onda, lung, largo }), f: 1 }] }),
  /** sole che sorge: semicerchio e raggi verso l'alto (mai tramonto) */
  alba: ({ n = 19, r1 = 34, r2 = 100, cuneo = 1, largo = .5, lung } = {}) => ({ w: 200, h: 100, p: [{ d: raggi(100, 100, n, r1, r2, { arco: 180, da: -180, cuneo, largo, lung }), f: 1 }, { d: 'M' + [100 - r1 * .82, 100] + 'a' + [r1 * .82, r1 * .82, 0, 0, 1, r1 * 1.64, 0] + 'z', f: 2 }] }),
  pesce: () => ({ w: 110, h: 44, p: [{ d: 'M2 22C28 -8 74 -4 108 38M2 22C28 52 74 48 108 6', s: 1, sp: 4, tondo: 1 }] }),
  barca: () => ({ w: 120, h: 100, p: [{ d: 'M8 62C30 74 90 74 112 62C108 80 94 90 60 90C26 90 12 80 8 62Z', f: 1 }, { d: 'M57.5 4H62.5V66H57.5Z', f: 1 }, { d: 'M40 18H80V23H40Z', f: 1 }, { d: 'M0 94C10 90 20 98 30 94S50 90 60 94S80 98 90 94S110 90 120 94', s: 1, sp: 2.4, tondo: 1 }] }),
  grano({ n = 7 } = {}) { let d = '', a = ''; for (let i = 0; i < n; i++) { const y = 62 - i * 8; d += S.foglia(20, y, 15, 4.4, -58) + S.foglia(20, y, 15, 4.4, -122); a += S.lin([27, y - 11], [34, y - 27]) + S.lin([13, y - 11], [6, y - 27]); } return { w: 40, h: 120, p: [{ d: 'M20 60C20 80 21 100 18 120', s: 1, sp: 1.6 }, { d: d + S.foglia(20, 66 - n * 8, 15, 4.4, -90), f: 1 }, { d: a, s: 1, sp: .7 }] }; },
  uva() { const c = []; [[4, 0], [5, 1], [4, 2], [3, 3], [2, 4], [1, 5]].forEach(([n, r]) => { for (let i = 0; i < n; i++) c.push(S.cer(40 + (i - (n - 1) / 2) * 13, 40 + r * 11.4, 6)); }); return { w: 80, h: 106, p: [{ d: c.join(''), f: 1 }, { d: 'M40 34C38 24 44 14 52 8', s: 1, sp: 2.4 }, { d: 'M38 30C26 34 12 30 6 18C14 18 14 12 12 6C22 6 26 10 28 14C32 6 40 4 44 4C42 14 44 22 38 30Z', f: 2 }] }; },
  ramo({ n = 9, frutti = 1 } = {}) { let d = '', f = ''; for (let i = 0; i < n; i++) { const t = (i + .6) / n, x = 6 + t * 128, y = 34 - Math.sin(t * 2.6) * 20 + t * 6, s = i % 2 ? 1 : -1; d += S.foglia(x, y, 26 - 8 * t, 5, s * 42 - 14 + t * 20); if (frutti && i % 3 === 1) f += S.ell(x + 5, y - s * 7, 3.6, 4.4); } return { w: 150, h: 60, p: [{ d: 'M4 38C40 4 90 10 142 34', s: 1, sp: 1.4, tondo: 1 }, { d: d + S.foglia(138, 32, 14, 4, 22), f: 1 }, { d: f || 'M0 0', f: 2 }] }; },
  /* ---- oggetti torniti ---- */
  calice: () => ({ w: 60, h: 100, p: [{ d: S.specchio('M0 6H19C20 24 16 38 5 43L3.6 48C10 49.5 10 57 3.6 58.5L4 70C5 80 13 84 22 88L24 94H0', 30), f: 1 }, { d: S.ret(11.4, 14, 37.2, 1.1) + S.ret(24.4, 53, 11.2, 1.2) + S.ret(9, 88.6, 42, 1.1), f: 2 }] }),
  ostia: () => ({ w: 60, h: 130, p: [{ d: raggi(30, 24, 28, 15, 24, { lung: [1, .8] }), f: 1 }, { d: S.cer(30, 24, 13), f: 2 }, { d: S.sposta('M-1 -8H1V-3H6V-1H1V8H-1V-1H-6V-3H-1Z', 30, 24, .9), f: 1 }, ...FIGURE.calice().p.map(q => ({ ...q, d: S.sposta(q.d, 0, 36, .94) }))] }),
  ostensorio: () => ({ w: 110, h: 190, p: [{ d: raggi(55, 56, 56, 27, 54, { onda: 1, lung: [1, .84, .93, .78], largo: .6 }), f: 1 }, { d: S.cer(55, 56, 25) + S.cer(55, 56, 21, 1), f: 1 }, { d: S.cer(55, 56, 18.6), f: 2 }, { d: S.sposta('M-1 -9H1V-3.4H6.6V-1.4H1V9H-1V-1.4H-6.6V-3.4H-1Z', 55, 56), f: 1 }, { d: S.sposta('M-2 -7H2V-2H7V2H2V9H-2V2H-7V-2H-2Z', 55, 6, .62), f: 1 }, { d: S.specchio('M0 108H4L5 112H3C9 114 9 122 3 124L2.6 136C6 138 6 143 2.8 145L3.4 158C5 168 14 173 25 178L27 185H0', 55), f: 1 }] }),
  candeliere: ({ cera = 40 } = {}) => ({ w: 40, h: 104 + cera, p: [{ d: 'M20 0C24 6 24.6 9 24.6 11A4.6 4.6 0 0 1 15.4 11C15.4 9 16 6 20 0Z', f: 2 }, { d: S.ret(16.6, 18, 6.8, cera + 4), f: 3 }, { d: S.sposta(S.specchio('M0 0H8L9 3H4L4.4 9C8.6 10 8.6 17 4 18L3 40C3 46 7 47 7 51C7 55 3.6 56 3.8 60L4.6 72C6 78 12 79 15 82L16.4 86H0', 0), 20, 18 + cera), f: 1 }] }),
  candela: ({ cera = 70 } = {}) => ({ w: 24, h: 26 + cera, p: [{ d: 'M12 0C17 8 18 12 18 15A6 6 0 0 1 6 15C6 12 7 8 12 0Z', f: 2 }, { d: S.ret(11.5, 20, 1, 6), f: 1 }, { d: S.ret(5, 25, 14, cera), f: 1 }] }),
  lampada: () => ({ w: 60, h: 130, p: [{ d: S.lin([30, 0], [30, 14]) + S.lin([30, 14], [9, 74]) + S.lin([30, 14], [51, 74]) + S.lin([30, 14], [30, 58]), s: 1, sp: .9 }, { d: S.cer(30, 12, 3.4), f: 1 }, { d: 'M30 56C34 62 35 65 35 68A5 5 0 0 1 25 68C25 65 26 62 30 56Z', f: 2 }, { d: S.sposta(S.specchio('M0 0H23L24 4H21C21 18 14 26 6 29L4 33C6 35 5 39 2 41L0 48', 0), 30, 74), f: 1 }] }),
  turibolo: () => ({ w: 70, h: 150, p: [{ d: S.lin([35, 4], [12, 92]) + S.lin([35, 4], [58, 92]) + S.lin([35, 4], [35, 60]), s: 1, sp: .9 }, { d: S.cer(35, 5, 5) + S.cer(35, 5, 2.4, 1), f: 1 }, { d: S.sposta(S.specchio('M0 0H2L3 6C6 8 8 12 8 16H14C15 22 19 26 22 32H0', 0), 35, 58), f: 1 }, { d: S.sposta(S.specchio('M0 0H24C24 16 16 24 7 27L8 32C12 34 16 36 17 40H0', 0), 35, 93), f: 1 }] }),
  campana: () => ({ w: 60, h: 70, p: [{ d: S.specchio('M0 0H5V6C15 8 17 18 18 32C19 44 22 50 28 55L29 60H0', 30), f: 1 }, { d: S.cer(30, 64, 5), f: 1 }, { d: S.ret(10.6, 46, 38.8, 1.2) + S.ret(13, 14, 34, .01), f: 2 }] }),
  /* ---- libri ---- */
  libro: ({ righe = 7 } = {}) => { let r = ''; for (let i = 0; i < righe; i++) { const y = 17 + i * 5.4; r += 'M10 ' + y + 'C22 ' + (y - 3.6) + ' 36 ' + (y - 2.6) + ' 45 ' + (y + 3.6) + 'M90 ' + y + 'C78 ' + (y - 3.6) + ' 64 ' + (y - 2.6) + ' 55 ' + (y + 3.6); } return { w: 100, h: 66, p: [{ d: 'M50 14C40 5 18 3 3 9V55C18 49 40 51 50 60C60 51 82 49 97 55V9C82 3 60 5 50 14Z', f: 1 }, { d: r, s: 2, sp: .9 }, { d: S.lin([50, 14], [50, 60]), s: 2, sp: 1 }, { d: 'M3 59C18 53 40 55 50 64C60 55 82 53 97 59', s: 1, sp: 1.4 }] }; },
  dorsi({ n = 12, seme = 7, alt = 80 } = {}) { const c = caso(seme), p = []; let x = 0; for (let i = 0; i < n; i++) { const w = 5 + c() * 8, h = alt * (.68 + c() * .32), k = 1 + (c() * 3 | 0), y = alt - h; p.push({ d: S.ret(x, y, w, h), f: k }); p.push({ d: S.ret(x + 1.1, y + h * .12, w - 2.2, .8) + S.ret(x + 1.1, y + h * .16, w - 2.2, .8) + S.ret(x + 1.1, y + h * .82, w - 2.2, .8) + (c() > .5 ? S.ret(x + w * .28, y + h * .24, w * .44, h * .3) : ''), f: 4 }); x += w + .7; } return { w: x, h: alt, p }; },
  /* ---- architettura ---- */
  rosone({ n = 12, vetri } = {}) {
    const F = [], add = (d, k) => F.push([d, k]), g = 360 / n;
    for (let i = 0; i < n; i++) { const a = -90 + i * g, t = (r, m) => m / r / RD; const A = pol(100, 100, 27, a - g / 2 + t(27, 1.5)), B = pol(100, 100, 60, a - g / 2 + t(60, 2)), C = pol(100, 100, 60, a + g / 2 - t(60, 2)), D = pol(100, 100, 27, a + g / 2 - t(27, 1.5)), q = Math.hypot(B[0] - C[0], B[1] - C[1]) / 2; add('M' + A.map(N) + 'L' + B.map(N) + 'A' + [N(q), N(q), 0, 0, 1] + ' ' + C.map(N) + 'L' + D.map(N) + 'Z', i % 2); const z = pol(100, 100, 79, a + g / 2); add(S.lobi(...z, 230 / n * .52, n > 14 ? 3 : 4, a + g / 2, .52), 2); }
    for (let i = 0; i < 2 * n; i++) add(S.cer(...pol(100, 100, 92.2, -90 + (i + .5) * g / 2), 92 * Math.PI / n * .36), i % 2); for (let i = 0; i < 6; i++) add(S.cer(...pol(100, 100, 15, i * 60), 5.6), 0); add(S.cer(100, 100, 6), 2);
    const V = vetri ? F.map(([d, k]) => ({ d, f: vetri[k % vetri.length] })) : [{ d: S.cer(100, 100, 98), f: 2 }];
    return { w: 200, h: 200, p: [...V, { d: S.cer(100, 100, 100) + F.map(q => S.gira(q[0], 0)).join(''), f: 1 }] };
  },
  /** finestra gotica a traforo: luci, oculo polilobato */
  finestra({ luci = 2, lobi = 4, h = 170, vetri } = {}) {
    const W = 90, m = 7, u = (W - m) / luci - m, R = W, ah = Math.sqrt(R * R - (R - W / 2) ** 2), y0 = ah * .92, B = []; for (let i = 0; i < luci; i++) B.push(S.ogiva(m + i * (u + m), y0 - u * .1, u, h - y0 - m + u * .1, 1));
    const ro = luci > 2 ? 17 : 15.5; B.push(S.lobi(W / 2, ah * .56, ro, lobi, -90, .46)); if (luci > 2) B.push(S.lobi(W * .25, ah * .84, 6, 3, -90, .5), S.lobi(W * .75, ah * .84, 6, 3, -90, .5));
    const V = vetri ? B.map((d, i) => ({ d, f: vetri[i % vetri.length] })) : [{ d: S.ogiva(2, 3, W - 4, h - 3, 1), f: 2 }]; return { w: W, h, p: [...V, { d: S.ogiva(0, 0, W, h, 1) + B.join(''), f: 1 }] };
  },
  arcata({ n = 5, acuta = 0, h = 60, luce = 20, linee = 0 } = {}) {
    const P = [], g = 6, W = n * (luce + g) + g; let v = '', c = '', k = '';
    for (let i = 0; i < n; i++) { const x = g + i * (luce + g), y = 8; v += acuta ? S.ogiva(x, y, luce, h - y, 1) : S.centina(x, y, luce, h - y); if (linee) c += acuta ? S.ogiva(x - 2, y - 2.4, luce + 4, h - y + 2.4, 1) : S.centina(x - 2, y - 2, luce + 4, h - y + 2); }
    for (let i = 0; i <= n; i++) { const x = i * (luce + g), y = 8 + luce * (acuta ? .87 : .5); k += S.ret(x - .8, y - 1, g + 1.6, 2.6) + S.ret(x - .8, h - 3, g + 1.6, 3); }
    if (linee) return { w: W, h, p: [{ d: v + c, s: 1, sp: .7 }, { d: k, f: 1 }] };
    return { w: W, h, p: [{ d: S.ret(0, 0, W, h) + v, f: 1 }, { d: k, f: 1 }] };
  },
  portale({ giri = 5, h = 150 } = {}) { const p = []; for (let i = 0; i < giri; i++) { const x = i * 7; p.push({ d: 'M' + [x, h] + 'V' + 60 + 'A' + [60 - x, 60 - x, 0, 0, 1, 120 - x, 60] + 'V' + h, s: 1, sp: i ? .8 : 1.8 }); if (i) p.push({ d: S.ret(x - 5.4, 62, 3.8, h - 66) + S.ret(120 - x + 1.6, 62, 3.8, h - 66) + S.ret(x - 6.4, 57, 5.8, 4) + S.ret(120 - x + .6, 57, 5.8, 4) + S.ret(x - 6.4, h - 4, 5.8, 4) + S.ret(120 - x + .6, h - 4, 5.8, 4), f: 1 }); } const x = giri * 7 - 5; p.push({ d: S.ret(x, 60, 120 - 2 * x, 3), f: 1 }, { d: S.ret(x + 2, 66, 58 - x, h - 66) + S.ret(60, 66, 58 - x, h - 66), s: 1, sp: .8 }); return { w: 120, h, p }; },
  facciata({ rosa = 1 } = {}) {
    const p = [{ d: 'M10 170V74L40 60V46L90 12L140 46V60L170 74V170Z', f: 2, s: 1, sp: 1.6 }, { d: 'M40 60V170M140 60V170M10 160H170', s: 1, sp: 1.2 }]; let a = '';
    for (let i = 0; i < 10; i++) { const x = 41 + i * 4.9, y = 52 - i * 3.33; a += 'M' + [x, y] + 'v3a2.45 2.45 0 0 1 4.9 0v-6.3M' + [180 - x, y] + 'v3a2.45 2.45 0 0 0 -4.9 0v-6.3'; } for (let i = 0; i < 6; i++) { const x = 11 + i * 4.8, y = 79 - i * 2.24; a += 'M' + [x, y] + 'v3a2.4 2.4 0 0 1 4.8 0v-5.2M' + [180 - x, y] + 'v3a2.4 2.4 0 0 0 -4.8 0v-5.2'; }
    p.push({ d: a, s: 1, sp: .7 }); if (rosa) p.push(...FIGURE.rosone({ n: 10 }).p.map(q => ({ d: S.sposta(q.d, 70, 54, .2), f: q.f })));
    p.push(...FIGURE.portale({ giri: 4 }).p.map(q => ({ ...q, d: S.sposta(q.d, 66, 100, .4), sp: q.sp ? q.sp * .5 : 0 })), { d: S.centina(21, 100, 8, 34) + S.centina(151, 100, 8, 34), f: 1 }, { d: S.sposta('M-1 -9H1V-6H4V-4H1V2H-1V-4H-4V-6H-1Z', 90, 9), f: 1 }, { d: 'M4 170H176M0 174H180', s: 1, sp: 1.6 }); return { w: 180, h: 175, p };
  },
  /** chiesa bizantina a croce inscritta, prospetto */
  bizantina() {
    const p = [], cup = (x, y, r, t) => { p.push({ d: 'M' + [x - r, y] + 'v' + -t + 'C' + [x - r, y - t - r * .9, x - r * .45, y - t - r * 1.12, x, y - t - r * 1.2] + 'C' + [x + r * .45, y - t - r * 1.12, x + r, y - t - r * .9, x + r, y - t] + 'v' + t + 'z', f: 1 }, { d: S.ret(x - r - 1.6, y - t - 1, 2 * r + 3.2, 2), f: 1 }); const k = Math.max(3, r / 3.2 | 0); let f = ''; for (let i = 0; i < k; i++) f += S.centina(x - r + (i + .5) * 2 * r / k - r / k * .42, y - t + 3.4, r / k * .84, t - 6); p.push({ d: f, f: 2 }); const c = r * .34; p.push({ d: S.sposta('M-1 -11H1V-7H5V-5H1V1H-1V-5H-5V-7H-1Z', x, y - t - r * 1.2, c / 5), f: 1 }); };
    cup(50, 74, 12, 15); cup(150, 74, 12, 15); p.push({ d: 'M20 150V84H36C38 76 62 76 64 84V150ZM180 150V84H164C162 76 138 76 136 84V150Z', f: 1 }); cup(100, 60, 27, 24); p.push({ d: 'M58 150V72C64 52 136 52 142 72V150Z', f: 1 });
    p.push({ d: S.centina(78, 80, 12, 26) + S.centina(94, 74, 12, 32) + S.centina(110, 80, 12, 26) + S.centina(90, 116, 20, 34) + S.centina(66, 122, 12, 28) + S.centina(122, 122, 12, 28) + S.centina(28, 98, 7, 16) + S.centina(39, 98, 7, 16) + S.centina(50, 98, 7, 16) + S.centina(143, 98, 7, 16) + S.centina(154, 98, 7, 16) + S.centina(165, 98, 7, 16) + S.centina(36, 126, 12, 24) + S.centina(152, 126, 12, 24), f: 2 }, { d: S.ret(14, 150, 172, 4), f: 1 }); return { w: 200, h: 154, p };
  },
  russa({ basse = 1 } = {}) { const p = [], c = (x, y, r, t) => p.push({ d: S.ret(x - r * .62, y - t, r * 1.24, t), f: 1 }, { d: 'M' + [x - r * .62, y - t] + 'C' + [x - r * 1.5, y - t - r * .7, x - r * .9, y - t - r * 1.55, x, y - t - r * 2.5] + 'C' + [x + r * .9, y - t - r * 1.55, x + r * 1.5, y - t - r * .7, x + r * .62, y - t] + 'z', f: 3 }, { d: S.sposta('M-1 -20H1V-16H4V-14.4H1V-12H7V-10H1V-6L5 -4.6V-2.8L1 -4.2V2H-1V-5L-5 -6.4V-8.2L-1 -6.8V-10H-7V-12H-1V-14.4H-4V-16H-1Z', x, y - t - r * 2.4, r / 12), f: 3 }, { d: S.centina(x - r * .14, y - t * .8, r * .28, t * .6) + S.centina(x - r * .48, y - t * .8, r * .2, t * .6) + S.centina(x + r * .28, y - t * .8, r * .2, t * .6), f: 2 }); c(34, 110, 11, 24); c(126, 110, 11, 24); c(56, 100, 12, 26); c(104, 100, 12, 26); c(80, 92, 18, 34); p.push({ d: 'M14 170V112C14 100 38 100 38 112C38 100 66 100 66 112C66 98 94 98 94 112C94 100 122 100 122 112C122 100 146 100 146 112V170Z', f: 1 }, { d: [24, 52, 80, 108, 136].map(x => S.centina(x - 3, 122, 6, 20)).join('') + S.centina(72, 148, 16, 22), f: 2 }); return { w: 160, h: 170, p }; },
  pianta({ tipo = 'basilica' } = {}) {
    if (tipo === 'greca') { const p = [{ d: 'M54 118H24V44M24 34V20H52C52 8 72 8 72 20M88 20C88 0 112 0 112 20M128 20C128 8 148 8 148 20H176V34M176 44V118H146M136 118H112M88 118H64', s: 1, sp: 4.4 }, { d: 'M24 118V150H58M72 150H90M110 150H128M142 150H176V118', s: 1, sp: 4.4 }, { d: S.ret(66, 38, 11, 11) + S.ret(123, 38, 11, 11) + S.ret(66, 88, 11, 11) + S.ret(123, 88, 11, 11), f: 1 }, { d: S.cer(100, 68.5, 29), s: 1, sp: .8 }, { d: S.cer(47, 32, 10) + S.cer(153, 32, 10) + S.cer(47, 104, 10) + S.cer(153, 104, 10), s: 1, sp: .6 }, { d: S.lin([72, 38], [128, 38]), s: 1, sp: 1 }, { d: S.ret(95, 18, 10, 7), f: 1 }]; return { w: 200, h: 154, p }; }
    let c = ''; for (let i = 0; i < 11; i++) for (const y of [34, 48, 82, 96]) c += S.cer(44 + i * 12, y, 1.9); return { w: 236, h: 130, p: [{ d: 'M22 58V22H176V10H196V48M196 82V120H176V108H22V72', s: 1, sp: 4 }, { d: 'M196 48A17 17 0 0 1 196 82', s: 1, sp: 4 }, { d: c, f: 1 }, { d: S.ret(200, 61, 5, 8), f: 1 }, { d: 'M176 24V34M176 48V52M176 78V82M176 96V106', s: 1, sp: 3 }, { d: S.ret(2, 40, 18, 50), s: 1, sp: .8 }, { d: S.lin([8, 40], [8, 90]) + S.lin([14, 40], [14, 90]), s: 1, sp: .6 }, { d: S.lin([22, 65], [218, 65]), s: 1, sp: .35 }] };
  },
  /** altare della forma antica: mensa, gradini, tabernacolo, sei candelieri, croce */
  altare() {
    const p = [], cx = 120; [26, 46, 66, 174, 194, 214].forEach((x, i) => { const alto = [8, 4, 0, 0, 4, 8][i]; p.push(...FIGURE.candeliere({ cera: 30 }).p.map(q => ({ d: S.sposta(q.d, x - 20 * .42, 34 + alto, .42), f: q.f }))); });
    p.push({ d: S.sposta('M-2.4 0H2.4V20H16V25H2.4V78H-2.4V25H-16V20H-2.4Z', cx, 4), f: 1 }, { d: 'M100 118V92C100 86 108 82 120 78C132 82 140 86 140 92V118Z', f: 1 }, { d: S.centina(109, 92, 22, 26), f: 2 }, { d: S.sposta('M-1 -6H1V-2H5V0H1V7H-1V0H-5V-2H-1Z', cx, 107), f: 1 }, { d: S.ret(10, 90, 88, 5) + S.ret(142, 90, 88, 5) + S.ret(4, 97, 94, 6) + S.ret(142, 97, 94, 6), f: 1 }, { d: S.ret(34, 104, 20, 14) + S.ret(186, 104, 20, 14), f: 2, s: 1, sp: .9 }, { d: S.ret(0, 118, 240, 6), f: 1 }, { d: S.ret(8, 126, 224, 46), f: 3 }, { d: S.sposta(FIGURE.croce({ tipo: 'patente' }).p[0].d, 106, 134, .28), f: 2 }, { d: S.ret(-8, 174, 256, 5) + S.ret(-18, 181, 276, 5) + S.ret(-28, 188, 296, 5), f: 1 }); return { w: 240, h: 193, p };
  },
  colonna({ h = 200, scan = 7 } = {}) { let s = ''; for (let i = 1; i < scan; i++) { const t = i / scan; s += S.lin([17 + t * 26, 24], [14 + t * 32, h - 16]); } return { w: 60, h, p: [{ d: S.ret(4, 0, 52, 5), f: 1 }, { d: 'M8 6H52V12H8Z', f: 1 }, { d: 'M12 12a6.6 6.6 0 1 0 6.4 7.6a4 4 0 1 0 -5.4 1.6M48 12a6.6 6.6 0 1 1 -6.4 7.6a4 4 0 1 1 5.4 1.6', s: 1, sp: 1.6 }, { d: S.lin([17, 22], [14, h - 14]) + S.lin([43, 22], [46, h - 14]), s: 1, sp: 1.4 }, { d: s, s: 1, sp: .7 }, { d: S.ret(10, h - 14, 40, 4) + S.ret(7, h - 9, 46, 4) + S.ret(3, h - 4, 54, 4), f: 1 }] }; },
  canne({ n = 13, forma = 'V' } = {}) { let d = '', b = ''; for (let i = 0; i < n; i++) { const t = Math.abs(i - (n - 1) / 2) / ((n - 1) / 2), h = forma === 'V' ? 60 + 60 * t : 120 - 62 * t, x = i * 9, y = 124 - h; d += 'M' + [x, y] + 'h7.6V112L' + [x + 3.8, 130] + 'L' + [x, 112] + 'Z'; b += 'M' + [x + 1.6, 104] + 'L' + [x + 3.8, 95] + 'L' + [x + 6, 104] + 'Z'; } return { w: n * 9 - 1.4, h: 130, p: [{ d, f: 1 }, { d: b, f: 2 }] }; },
  /* ---- diagrammi ---- */
  cosmo({ orbite = 8 } = {}) { const p = []; let t = ''; const a = [20, 140, 255, 320, 75, 190, 285, 45, 110]; for (let i = 0; i < orbite; i++) { const r = 14 + i * 8.6; p.push({ d: S.cer(100, 100, r), s: 1, sp: .5 }, { d: S.cer(...pol(100, 100, r, a[i]), i === 3 ? 3.4 : 1.9), f: i === 3 ? 2 : 1 }); } const R = 14 + orbite * 8.6; p.push({ d: S.cer(100, 100, R) + S.cer(100, 100, R + 9) + S.cer(100, 100, R + 12), s: 1, sp: .7 }); for (let i = 0; i < 72; i++) t += S.lin(pol(100, 100, R + 9, i * 5), pol(100, 100, R + (i % 6 ? 12 : 0), i * 5)); p.push({ d: t, s: 1, sp: .5 }, { d: S.cer(100, 100, 5), f: 1 }); return { w: 200, h: 200, p }; },
  armilla() { const E = (a, b, r, k = .9) => ({ d: S.gira(S.ell(100, 92, a, b), r, 100, 92), s: 1, sp: k }); return { w: 200, h: 230, p: [E(80, 80, 0, 3), E(74, 74, 0, .8), E(80, 24, -23, 1.6), E(80, 30, -23, .8), E(73, 20, 23, 1), E(80, 8, 0, 1), { d: S.gira(S.ell(100, 46, 66, 18), -23, 100, 92) + S.gira(S.ell(100, 138, 66, 18), -23, 100, 92), s: 1, sp: .8 }, E(26, 80, -23, .9), { d: S.gira(S.lin([100, 2], [100, 182]), -23, 100, 92), s: 1, sp: 1.4 }, { d: S.cer(100, 92, 8), f: 2 }, { d: S.specchio('M0 172H6L7 178H3C8 181 8 188 3 190L3.4 206C5 214 20 217 30 222L32 228H0', 100), f: 1 }] }; },
  solido({ tipo = 'icosaedro', rx = 18, ry = 24 } = {}) {
    const f = (1 + Math.sqrt(5)) / 2, seg = a => a.flatMap(v => v ? [v, -v] : [0]), V = [], per = (a, b, c) => { for (const x of seg([a])) for (const y of seg([b])) for (const z of seg([c])) V.push([x, y, z], [z, x, y], [y, z, x]); };
    if (tipo === 'cubo') for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) V.push([x, y, z]); else if (tipo === 'tetraedro') V.push([1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]); else if (tipo === 'ottaedro') V.push([1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]); else if (tipo === 'icosaedro') per(0, 1, f); else { for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) V.push([x, y, z]); per(0, 1 / f, f); }
    const D = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]); let m = 9; for (const a of V) for (const b of V) if (a !== b) m = Math.min(m, D(a, b)); const ca = Math.cos(ry * RD), sa = Math.sin(ry * RD), cb = Math.cos(rx * RD), sb = Math.sin(rx * RD), n = Math.hypot(...V[0]);
    const Q = V.map(([x, y, z]) => { const X = x * ca + z * sa, Z = -x * sa + z * ca; return [50 + 48 * X / n, 50 - 48 * (y * cb - Z * sb) / n, y * sb + Z * cb]; }), A = [], B = []; for (let i = 0; i < V.length; i++) for (let j = i + 1; j < V.length; j++) if (D(V[i], V[j]) < m * 1.01) { const z = Q[i][2] + Q[j][2]; (z < -.12 * n ? B : A).push(S.lin(Q[i].slice(0, 2), Q[j].slice(0, 2))); }
    return { w: 100, h: 100, p: [{ d: B.join('') || 'M0 0', s: 2, sp: .5, tondo: 1 }, { d: A.join(''), s: 1, sp: 1.3, tondo: 1 }] };
  },
  /** labirinto classico a sette giri, costruito dal seme */
  labirinto() { const q = (x0, y0, x1, y1, r, v) => 'A' + [r, r, 0, 0, v, x1, y1]; let d = 'M0 2V-2M-2 0H2M-1 2V1H-2M1 2V1H2M-1 -2V-1H-2M1 -2V-1H2'; const L = [[0, 2], [-1, 2], [-2, 2], [-2, 1], [-2, 0], [-2, -1], [-2, -2], [-1, -2]], R = [[1, 2], [2, 2], [2, 1], [2, 0], [2, -1], [2, -2], [1, -2], [0, -2]]; for (let i = 0; i < 8; i++) { const r = i + .5, a = .5 - r, b = .5 + r, l = -2 - a, k = b - 2; let s = 'M'; s += i === 7 ? '-1 -2A1 1 0 0 0 -2 -3' : L[i].join(' '); if (l > 0) s += 'A' + [l, l, 0, 0, 0, a, 2]; s += 'A' + [r, r, 0, 0, 0, b, 2]; if (k > 0) s += 'A' + [k, k, 0, 0, 0, 2, 2 - k]; if (i === 6) s += 'A1 1 0 0 0 1 -2'; if (i === 7) s += 'A2 2 0 0 0 0 -2'; d += s; } const P = S.sposta(d, 72, 100, -10, 10); return { w: 160, h: 150, p: [{ d: P, s: 1, sp: 3, tondo: 1 }] }; },
  /** rigo di quattro linee con neumi quadrati; note: gradi alla latina (c d e f g h i j k) con chiave di do in quarta: 'g h g f_g h g_j k j' */
  rigo({ note = '', passo = 11, linee = 4, chiave = 1, w } = {}) {
    const y = c => 40 - ('abcdefghijklm'.indexOf(c) - 3) * 5, p = [], G = note.split(' '); let x = chiave ? 22 : 8, q = '', a = ''; const nota = (x, c) => { q += 'M' + [x - 4, y(c) - 3.6] + 'Q' + [x, y(c) - 5.4, x + 4, y(c) - 3.6] + 'V' + (y(c) + 3.6) + 'Q' + [x, y(c) + 1.8, x - 4, y(c) + 3.6] + 'Z'; };
    const xs = []; for (const g of G) { const m = g.split('_'); xs.push(x); if (g === '|') a += S.lin([x, 10], [x, 40]); else if (m.length === 1) nota(x, m[0]); else if (m[0] < m[1]) { nota(x, m[0]); nota(x, m[1]); a += S.lin([x + 3.6, y(m[0])], [x + 3.6, y(m[1])]); } else { nota(x, m[0]); nota(x + 8, m[1]); a += S.lin([x + 3.7, y(m[0])], [x + 3.7, y(m[1])]); x += 8; } x += passo * (g === '|' ? 1 : 1.5); }
    const W = w || x; let r = ''; for (let i = 0; i < linee; i++) r += S.lin([0, 10 + i * 10], [W, 10 + i * 10]); p.push({ d: r, s: 2, sp: .7 }); if (chiave) p.push({ d: 'M5 4H9V7.6H7.4V12.4H9V16H5C3 13 3 7 5 4Z', f: 1 }); p.push({ d: q || 'M0 0', f: 1 }, { d: a || 'M0 0', s: 1, sp: 1.1 }); return { w: W, h: 60, p, xs };
  },
  curve({ n = 14, seme = 5, w = 200, h = 200 } = {}) { const c = caso(seme), F = [1, 2, 3, 4].map(k => [k, (.4 + c()) * .16 / k, c() * 6.28, c() * .9 - .2]); let d = ''; for (let i = 1; i <= n; i++) { const R = i * Math.max(w, h) * .62 / n, P = []; for (let a = 0; a < 48; a++) { const t = a / 48 * 6.2832; let r = 1; for (const [k, m, f, z] of F) r += m * Math.sin(k * t + f + z * i * .35); P.push([w * .5 + R * r * Math.cos(t), h * .5 + R * r * Math.sin(t)]); } d += 'M' + P[0].map(N); for (let j = 0; j < 48; j++) { const g = k => P[(j + k + 48) % 48], [a, b, e, f] = [g(-1), g(0), g(1), g(2)]; d += 'C' + [b[0] + (e[0] - a[0]) / 6, b[1] + (e[1] - a[1]) / 6, e[0] - (f[0] - b[0]) / 6, e[1] - (f[1] - b[1]) / 6, ...e].map(N); } d += 'Z'; } return { w, h, p: [{ d, s: 1, sp: .5 }] }; },
  /** tessere di mosaico in arco o anello: tre toni */
  tessere({ r1 = 60, r2 = 100, da = -180, a = 180, passo = 6, seme = 3 } = {}) { const c = caso(seme), D = ['', '', '']; for (let r = r1; r < r2 - .1; r += passo) { const n = Math.round((r + passo / 2) * a * RD / passo), g = a / n, f = c(); for (let i = 0; i < n; i++) { const A = da + (i + (f > .5 ? .5 : 0)) * g, k = .07 * g, j = () => (c() - .5) * .5; if (f > .5 && i === n - 1 && a < 360) continue; D[c() < .6 ? 0 : c() < .6 ? 1 : 2] += S.poli([pol(100, 100, r + .4 + j() * .4, A + k), pol(100, 100, r + passo - .5 + j() * .4, A + k), pol(100, 100, r + passo - .5 + j() * .4, A + g - k), pol(100, 100, r + .4 + j() * .4, A + g - k)]); } } return { w: 200, h: a > 180 ? 200 : 100, p: D.map((d, i) => ({ d, f: i + 1 })) }; },
  /* ---- fregi ---- */
  fregio({ tipo = 'losanga' } = {}) {
    const v = 'M60 12C52 4 40 2 32 8C24 14 28 24 36 22C42 20 41 12 35 13M60 12C50 14 44 20 34 24C20 29 8 22 2 12', T = {
      losanga: () => [120, 12, [{ d: S.lin([0, 6], [50, 6]) + S.lin([70, 6], [120, 6]), s: 1, sp: .8 }, { d: 'M60 0L66 6L60 12L54 6Z', f: 1 }]],
      croce: () => [120, 16, [{ d: S.lin([0, 8], [48, 8]) + S.lin([72, 8], [120, 8]), s: 1, sp: .8 }, { d: S.sposta(FIGURE.croce({ tipo: 'patente' }).p[0].d, 52, 0, .16), f: 1 }]],
      voluta: () => [120, 30, [{ d: v + S.sposta(v, 120, 0, 1, -1), s: 1, sp: 1.3, tondo: 1 }, { d: 'M60 4L64 12L60 20L56 12Z', f: 1 }, { d: S.cer(2, 12, 1.8) + S.cer(118, 12, 1.8), f: 1 }]],
      palma: () => [100, 104, [{ d: PALMETTA, f: 1 }, { d: 'M46 90C40 104 20 106 14 94C10 84 24 78 28 87C29 91 25 93 23 90M54 90C60 104 80 106 86 94C90 84 76 78 72 87C71 91 75 93 77 90', s: 1, sp: 2.4, tondo: 1 }]],
      tre: () => [40, 30, [{ d: S.stella(20, 7, 5, 7, 2.6) + S.stella(8, 23, 5, 7, 2.6) + S.stella(32, 23, 5, 7, 2.6), f: 1 }]],
      foglie: () => [120, 18, [{ d: [1, -1].map(s => [0, 1, 2, 3].map(i => S.foglia(60 + s * (7 + i * 12), 9, 12, 3.4, s > 0 ? -26 : -154) + S.foglia(60 + s * (7 + i * 12), 9, 12, 3.4, s > 0 ? 26 : 154)).join('')).join(''), f: 1 }, { d: S.lin([8, 9], [112, 9]), s: 1, sp: .8 }, { d: S.cer(60, 9, 3.4), f: 1 }]],
      /* finalino a cuneo di fioroni, come nei frontespizi antichi */
      cuneo: () => { let d = ''; const f = S.lobi(0, 0, 4.6, 4, -45, .46); [6, 5, 4, 3, 2, 1].forEach((n, r) => { for (let i = 0; i < n; i++) d += S.sposta(f, 40 + (i - (n - 1) / 2) * 12, 6 + r * 9.4); }); return [80, 60, [{ d, f: 1 }]]; },
    }; const [w, h, p] = T[tipo](); return { w, h, p };
  },
  scudo: ({ tipo = 'sannitico' } = {}) => ({ w: 80, h: 100, p: [{ d: { sannitico: 'M0 0H80V80C80 92 48 90 40 100C32 90 0 92 0 80Z', gotico: 'M0 0H80V40C80 72 60 90 40 100C20 90 0 72 0 40Z', ovale: 'M40 0C64 0 80 22 80 50S64 100 40 100S0 78 0 50S16 0 40 0Z' }[tipo], f: 1, s: 2, sp: 2 }] }),
  nastro: () => ({ w: 200, h: 40, p: [{ d: 'M20 8L0 12L10 24L2 36L30 32V10Z M180 8L200 12L190 24L198 36L170 32V10Z', f: 2 }, { d: 'M20 4C60 -2 140 -2 180 4V30C140 24 60 24 20 30Z', f: 1 }] }),
};

/* ---- bande ripetute: modulo largo m, alto 10 ---- */
const BANDE = {
  greca: { m: 9, p: i => [{ d: S.lin([i * 9, 9], [i * 9 + 9, 9]) + S.lin([i * 9 + .5, 9], [i * 9 + .5, 1], [i * 9 + 7, 1], [i * 9 + 7, 6.4], [i * 9 + 3.2, 6.4], [i * 9 + 3.2, 3.6], [i * 9 + 4.8, 3.6]), s: 1, sp: 1.1 }] },
  treccia: { m: 12, p: i => { const x = i * 12, a = 'M' + [x, 1.6] + 'C' + [x + 5, 1.6, x + 7, 8.4, x + 12, 8.4], b = 'M' + [x, 8.4] + 'C' + [x + 5, 8.4, x + 7, 1.6, x + 12, 1.6], k = i % 2 ? [a, b] : [b, a]; return [{ d: k[0], s: 1, sp: 2.4 }, { d: k[1], s: 2, sp: 3.8 }, { d: k[1], s: 1, sp: 2.4 }, { d: S.cer(x + 12, 5, 1.1), f: 1 }]; } },
  onda: { m: 11, p: i => [{ d: S.sposta('M0 10C0 3 5.4 -.4 9.6 2C13 4.2 11.6 9 8.4 8.6C6.4 8.2 6.8 5.4 8.6 5.6C7 3.4 3.8 5.4 4.6 10Z', i * 11, 0), f: 1 }] },
  perle: { m: 12, p: i => [{ d: S.cer(i * 12 + 6, 5, 3.4), f: 1 }, { d: 'M' + [i * 12, 1.6] + 'l1.6 3.4l-1.6 3.4l-1.6 -3.4z', f: 1 }] },
  dentelli: { m: 6, p: i => [{ d: S.ret(i * 6 + 1, 2, 4, 6), f: 1 }] },
  foglie: { m: 9, p: i => [{ d: S.foglia(i * 9, 5, 10, 2.6, -28) + S.foglia(i * 9, 5, 10, 2.6, 28), f: 1 }] },
  corda: { m: 6, p: i => [{ d: 'M' + [i * 6 + .4, 8.4] + 'C' + [i * 6 + 2, 8.4, i * 6 + 5, 5, i * 6 + 6.6, 1.6] + 'h-1C' + [i * 6 + 4, 1.6, i * 6 + 1, 5, i * 6 - .6, 8.4] + 'z', f: 1 }] },
  quadrilobi: { m: 11, p: i => [{ d: S.lobi(i * 11 + 5.5, 5, 4.8, 4, -90, .48) + S.cer(i * 11 + 5.5, 5, 1.5, 1), f: 1 }, { d: S.cer(i * 11, 5, .8), f: 1 }] },
  croci: { m: 12, p: i => [{ d: S.sposta(FIGURE.croce({ tipo: 'patente' }).p[0].d, i * 12 + 1.6, .6, .088), f: 1 }, { d: 'M' + [i * 12, 3.6] + 'l1.4 1.4l-1.4 1.4l-1.4 -1.4z', f: 1 }] },
  cosmati: { m: 20, p: i => [{ d: S.cer(i * 20 + 10, 5, 4.8) + S.cer(i * 20 + 10, 5, 3.6, 1), f: 1 }, { d: S.cer(i * 20 + 10, 5, 2.9), f: 2 }, { d: [0, 1, 2, 3, 4, 5].map(k => S.poli([[i * 20 + 15.6 + (k % 3) * 3, 1.4 + (k > 2 ? 4 : 0)], [i * 20 + 18.2 + (k % 3) * 3, 1.4 + (k > 2 ? 4 : 0)], [i * 20 + 16.9 + (k % 3) * 3, 4.4 + (k > 2 ? 4 : 0)]])).join(''), f: 3 }] },
  tralcio: { m: 24, p: i => { const x = i * 24; return [{ d: 'M' + [x, 5] + 'C' + [x + 4, -1, x + 8, -1, x + 12, 5, x + 16, 11, x + 20, 11, x + 24, 5], s: 1, sp: .8 }, { d: 'M' + [x + 6, 1] + 'c-1 3 1 5.6 0 7.6c-1.6 -1 -3.4 -.6 -4.2 -2.4c1.4 0 1.4 -1 1 -2c1.4 .2 2 -1.4 3.2 -3.2z', f: 1 }, { d: [[17, 2.2], [19, 2.2], [21, 2.2], [18, 4], [20, 4], [19, 5.8]].map(q => S.cer(x + q[0], q[1], .95)).join(''), f: 1 }]; } },
  archetti: { m: 8, p: i => [{ d: 'M' + [i * 8, 1] + 'h8v8h-1V' + 6 + 'a3 3 0 0 0 -6 0v3h-1z', f: 1 }] },
  denti: { m: 6, p: i => [{ d: S.poli([[i * 6, 9], [i * 6 + 3, 1], [i * 6 + 6, 9]]), f: 1 }] },
  rombi: { m: 9, p: i => [{ d: S.poli([[i * 9, 5], [i * 9 + 4.5, 1], [i * 9 + 9, 5], [i * 9 + 4.5, 9]]) + S.poli([[i * 9 + 3, 5], [i * 9 + 4.5, 6.4], [i * 9 + 6, 5], [i * 9 + 4.5, 3.6]]), f: 1 }] },
};
/* ---- motivi a tappeto: passo unitario 10×10 (o rapporto k) ---- */
const MOTIVI = {
  gigli: { k: 1, p: (i, j) => [{ d: S.sposta(GIGLIO, (j % 2 ? 5 : 0) + 2.6, 2.4, .048), f: 1 }], sf: 1 },
  stelle: { k: 1, p: (i, j) => [{ d: S.stella(j % 2 ? 7.5 : 2.5, 5, 8, 2, .7), f: 1 }], sf: 1 },
  punti: { k: 1, p: () => [{ d: S.cer(5, 5, .8), f: 1 }] },
  croci: { k: 1, p: (i, j) => [{ d: S.sposta(FIGURE.croce({ tipo: 'greca' }).p[0].d, 3, 3, .068), f: 1 }] },
  polistavrion: { k: 1, p: (i, j) => (i + j) % 2 ? [{ d: S.cer(5, 5, 4.4) + S.cer(5, 5, 3.9, 1), f: 1 }, { d: S.sposta(FIGURE.croce({ tipo: 'patente' }).p[0].d, 2.4, 2.4, .052), f: 1 }] : [{ d: ['M1.6 1.6H4.2V2.5H2.5V4.2H1.6Z'].flatMap(d => [0, 90, 180, 270].map(a => S.gira(d, a, 5, 5))).join('') + S.stella(5, 5, 4, 1.4, .5), f: 1 }] },
  quadrilobi: { k: 1, p: () => [{ d: S.lobi(5, 5, 4.6, 4, -90, .5), s: 1, sp: .35 }, { d: S.stella(0, 0, 4, 1.2, .4), f: 1 }] },
  squame: { k: .5, p: (i, j) => { const x = j % 2 ? 5 : 0; return [{ d: 'M' + [x, 5] + 'a5 5 0 0 1 10 0M' + [x + 1.6, 5] + 'a3.4 3.4 0 0 1 6.8 0M' + [x + 3.2, 5] + 'a1.8 1.8 0 0 1 3.6 0', s: 1, sp: .35 }]; }, sf: 1 },
  losanghe: { k: 1, p: () => [{ d: 'M0 5L5 0L10 5L5 10Z', s: 1, sp: .28 }, { d: S.lobi(5, 5, 1.5, 4, -90, .5), f: 1 }] },
  damasco: { k: 1.5, p: (i, j) => { const x = j % 2 ? 5 : 0, d = 'M5 0C8 2.4 9.7 4.6 9.7 7.5C9.7 10.4 8 12.6 5 15C2 12.6 .3 10.4 .3 7.5C.3 4.6 2 2.4 5 0Z'; return [{ d: S.sposta(d, x, 0) + S.sposta('M5 1.6C2.8 3.4 1.5 5.2 1.5 7.5C1.5 9.8 2.8 11.6 5 13.4C7.2 11.6 8.5 9.8 8.5 7.5C8.5 5.2 7.2 3.4 5 1.6Z', x, 0), f: 1 }, { d: S.sposta(PALMETTA, x + 2.5, 3.2, .05) + S.sposta('M50 0C62 10 66 20 50 34C34 20 38 10 50 0Z', x + 2.5, 8.6, .05) + S.sposta('M50 0C62 10 66 20 50 34C34 20 38 10 50 0Z', x + 1.1, 9.2, .03) + S.sposta('M50 0C62 10 66 20 50 34C34 20 38 10 50 0Z', x + 5.9, 9.2, .03), f: 1 }]; }, sf: .5 },
  stelleCroci: { k: 1, p: (i, j) => [{ d: (() => { const a = 2.07, p = []; for (let q = 0; q < 8; q++) p.push(pol(5, 5, 5 * .99, q * 45), pol(5, 5, 3.83, q * 45 + 22.5)); return S.poli(p); })(), f: (i + j) % 2 ? 1 : 2 }] },
  cosmati: { k: 1, p: (i, j) => { const r = [[0, 0, 5, 0, 0, 5], [5, 0, 10, 0, 10, 5], [10, 5, 10, 10, 5, 10], [0, 5, 5, 10, 0, 10]].map(q => S.poli([[q[0], q[1]], [q[2], q[3]], [q[4], q[5]]])).join(''); return [{ d: r, f: (i + j) % 2 ? 1 : 3 }, { d: 'M5 1.6L8.4 5L5 8.4L1.6 5Z', f: 2 }]; } },
  righe: { k: 1, p: () => [{ d: S.lin([0, 5], [10, 5]), s: 1, sp: .3 }] },
  quadretti: { k: 1, p: () => [{ d: S.lin([0, 0], [10, 0]) + S.lin([0, 0], [0, 10]), s: 1, sp: .15 }] },
  tratteggio: { k: 1, p: () => [{ d: S.lin([0, 10], [10, 0]), s: 1, sp: .4 }] },
  rosette: { k: 1, p: (i, j) => [{ d: S.lobi(j % 2 ? 7.5 : 2.5, 5, 1.9, 6, 0, .36), f: 1 }], sf: 1 },
};
/* ---- cornici: ogni voce riceve il riquadro (x, y, w, h, X = destra, Y = fondo), i valori a sp, b sp2, g gap, r angolo,
   e disegna con z(tracciato, spessore, tondo) o pieno(tracciato); giro(k, f) chiama f con i lati rientrati di k. ornati.js ne aggiunge altre ---- */
const due = (C, f) => { for (const [k, t] of [[0, C.a], [C.g, C.b]]) C.z(C.giro(k, f), t); };
const CORNICI = {
  semplice: ({ z, x, y, w, h, a }) => z(S.ret(x, y, w, h), a),
  doppia: ({ z, x, y, w, h, a, b, g }) => { z(S.ret(x, y, w, h), a); z(S.ret(x + g, y + g, w - 2 * g, h - 2 * g), b); },
  oxford: ({ z, x, y, X, Y, a, b, g, o }) => { const e = o.fuori || 6; for (const [k, t] of [[0, a], [g, b]]) z(S.lin([x + k, y - e], [x + k, Y + e]) + S.lin([X - k, y - e], [X - k, Y + e]) + S.lin([x - e, y + k], [X + e, y + k]) + S.lin([x - e, Y - k], [X + e, Y - k]), t); },
  concava: C => { const r = C.r; due(C, (p, q, u, v) => 'M' + [p + r, q] + 'H' + (u - r) + 'A' + [r, r, 0, 0, 0, u, q + r] + 'V' + (v - r) + 'A' + [r, r, 0, 0, 0, u - r, v] + 'H' + (p + r) + 'A' + [r, r, 0, 0, 0, p, v - r] + 'V' + (q + r) + 'A' + [r, r, 0, 0, 0, p + r, q] + 'Z'); },
  smussata: C => { const r = C.r; due(C, (p, q, u, v) => S.poli([[p + r, q], [u - r, q], [u, q + r], [u, v - r], [u - r, v], [p + r, v], [p, v - r], [p, q + r]])); },
  gradini: C => { const r = C.r; due(C, (p, q, u, v) => S.poli([[p + r, q], [u - r, q], [u - r, q + r / 2], [u - r / 2, q + r / 2], [u - r / 2, q + r], [u, q + r], [u, v - r], [u - r / 2, v - r], [u - r / 2, v - r / 2], [u - r, v - r / 2], [u - r, v], [p + r, v], [p + r, v - r / 2], [p + r / 2, v - r / 2], [p + r / 2, v - r], [p, v - r], [p, q + r], [p + r / 2, q + r], [p + r / 2, q + r / 2], [p + r, q + r / 2]])); },
  orecchie: C => { const r = C.r; due(C, (p, q, u, v) => 'M' + [p + r, q] + 'H' + (u - r) + 'A' + [r, r, 0, 1, 1, u, q + r] + 'V' + (v - r) + 'A' + [r, r, 0, 1, 1, u - r, v] + 'H' + (p + r) + 'A' + [r, r, 0, 1, 1, p, v - r] + 'V' + (q + r) + 'A' + [r, r, 0, 1, 1, p + r, q] + 'Z'); },
};
/** unisce i pezzi per colore, così un motivo resta un solo tracciato per inchiostro */
const unisci = L => { const m = new Map(); for (const q of L) { const k = [q.f, q.s, q.sp, q.mm].join(); m.has(k) ? m.get(k).d += q.d : m.set(k, { ...q }); } return [...m.values()]; };
Object.assign(Foglio.prototype, {
  /** banda('greca', x, y, lunghezza, altezza, {f,f2,rot}) ; rot 90 = verticale verso il basso */
  banda(tipo, x, y, L, H, o = {}) {
    const B = BANDE[tipo], n = o.n || Math.max(1, Math.round(L / (B.m * H / 10))), kx = L / (n * B.m), ky = H / 10; let q = []; for (let i = 0; i < n; i++) q.push(...B.p(i)); if (tipo !== 'treccia') q = unisci(q);
    for (const e of q) { let T = muovi(tracciato(e.d), { sx: kx, sy: ky }); T = muovi(T, { rot: o.rot || 0, x, y }); const z = v => !v ? null : v === 1 ? (o.f || 'nero') : o['f' + v] || 'carta'; this.d(T, { f: z(e.f), s: z(e.s), sp: e.s ? e.sp * ky : 0, n: o.n_ || 'Banda ' + tipo, deco: 1 }); }
  },
  /** quattro bande attorno a un rettangolo, con quadrati d'angolo */
  bordo(tipo, x, y, w, h, H, o = {}) {
    const a = o.angolo ?? H; this.banda(tipo, x + a, y, w - 2 * a, H, o); this.banda(tipo, x + w, y + a, h - 2 * a, H, { ...o, rot: 90 }); this.banda(tipo, x + w - a, y + h, w - 2 * a, H, { ...o, rot: 180 }); this.banda(tipo, x, y + h - a, h - 2 * a, H, { ...o, rot: 270 });
    if (o.canto) for (const [i, j] of [[0, 0], [1, 0], [1, 1], [0, 1]]) this.fig(o.canto, x + i * (w - H) + H * .08, y + j * (h - H) + H * .08, H * .84, { f: o.f, tipo: o.cantoTipo, f2: o.f2, f3: o.f3 });
  },
  motivo(tipo, x, y, w, h, passo, o = {}) {
    const T = MOTIVI[tipo], k = passo / 10, ph = passo * T.k * (T.sf === .5 ? .5 : 1), nx = Math.round(w / passo), ny = Math.round(h / ph), q = []; for (let j = 0; j < ny; j++) for (let i = (T.sf && T.sf !== 1 || (T.sf === 1 && T.sfora)) && j % 2 ? 0 : 0; i < nx; i++) { if (T.sf === .5 && j % 2 && i === nx - 1 && !o.sborda) continue; for (const e of T.p(i, j)) q.push({ ...e, d: S.sposta(e.d, x + i * passo, y + j * ph, k) }); }
    const kx = o.esatto ? 1 : 1; for (const e of unisci(q)) { const z = v => !v ? null : v === 1 ? (o.f || 'nero') : o['f' + v] || o.f || 'nero'; this.d(e.d, { f: z(e.f), s: z(e.s), sp: e.s ? (o.sp || e.sp * k) : 0, n: 'Motivo ' + tipo, deco: 1 }); }
  },
  /** testo su arco: contorni veri dei caratteri (non modificabile come testo). a0 = angolo centrale in gradi, verso 1 = leggibile da fuori, -1 = in basso */
  arcoTesto(cx, cy, r, testo, st = {}) {
    st = { f: 'cinzel', v: 'r', c: 10, sp: 80, col: 'nero', a0: -90, verso: 1, ...st }; const id = st.f + '-' + variante(st.f, st.v); if (this.raccolta) return this.raccolta.add(id); const F = leggiTTF(id), k = st.c * PT / F.upm, L = [...testo].map(c => [c, F.largh(F.gid(c)) * k + st.sp / 1000 * st.c * PT]), T = L.reduce((a, q) => a + q[1], 0) - st.sp / 1000 * st.c * PT; let s = -T / 2, P = [];
    for (const [c, w] of L) { const lw = w - st.sp / 1000 * st.c * PT, a = st.a0 + st.verso * (s + lw / 2) / r / RD, [x, y] = pol(cx, cy, r, a); P.push(...muovi(F.contorno(F.gid(c)), { sx: k, sy: -k, cx: lw / k / 2, rot: a + 90 * st.verso, x, y })); s += w; }
    const e = this.d(P, { f: st.col, n: 'Testo su arco: ' + testo.slice(0, 30), deco: 1 }); e.arco = { c: st.c, testo };
  },
  /** cornice('doppia', x, y, largo, alto, {s, sp, sp2, gap, r}): il disegno sta in CORNICI */
  cornice(tipo, x, y, w, h, o = {}) {
    if (!Object.hasOwn(CORNICI, tipo)) throw new Error('cornice sconosciuta: ' + tipo);
    const s = o.s || 'nero', X = x + w, Y = y + h;
    CORNICI[tipo]({
      x, y, w, h, X, Y, o, g: o.gap || 1.4, a: o.sp || .7, b: o.sp2 || .25, r: o.r || 6,
      z: (d, sp, tondo) => this.d(d, { s, sp, f: null, n: 'Cornice', deco: 1, tondo }), pieno: d => this.d(d, { f: s, n: 'Cornice', deco: 1 }),
      giro: (k, f) => f(x + k, y + k, X - k, Y - k),
    });
  },
});
