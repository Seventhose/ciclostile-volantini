/* Ciclostile · lettore TrueType minimo: cmap, hmtx, glyf (con composti) */
'use strict';
const _ttf = {};
function leggiTTF(id) {
  if (_ttf[id]) return _ttf[id]; const b = TTF[id], v = new DataView(b.buffer, b.byteOffset, b.byteLength), T = {}, u16 = o => v.getUint16(o), i16 = o => v.getInt16(o), u32 = o => v.getUint32(o);
  for (let i = 0, n = u16(4); i < n; i++) { const o = 12 + i * 16; T[String.fromCharCode(...b.slice(o, o + 4))] = { o: u32(o + 8), l: u32(o + 12) }; }
  const upm = u16(T.head.o + 18), lungo = i16(T.head.o + 50), nG = u16(T.maxp.o + 4), nH = u16(T.hhea.o + 34), M = new Map();
  let sub = 0; for (let i = 0, n = u16(T.cmap.o + 2); i < n; i++) { const o = T.cmap.o + 4 + i * 8, p = u16(o), e = u16(o + 2), s = T.cmap.o + u32(o + 4), f = u16(s); if ((f === 4 || f === 12) && (p === 0 || p === 3) && (!sub || f === 12)) sub = s; }
  if (u16(sub) === 4) { const n = u16(sub + 6) / 2, E = sub + 14, I = E + 2 * n + 2, D = I + 2 * n, R = D + 2 * n; for (let i = 0; i < n; i++) for (let c = u16(I + 2 * i), z = u16(E + 2 * i); c <= z && c < 65535; c++) { const r = u16(R + 2 * i); let g = r ? u16(R + 2 * i + r + 2 * (c - u16(I + 2 * i))) : c; if (!r || g) g = (g + u16(D + 2 * i)) & 65535; if (g) M.set(c, g); } }
  else for (let i = 0, n = u32(sub + 12); i < n; i++) { const o = sub + 16 + i * 12, a = u32(o), z = u32(o + 4), g = u32(o + 8); for (let c = a; c <= z; c++) M.set(c, g + c - a); }
  const loca = g => T.glyf.o + (lungo ? u32(T.loca.o + 4 * g) : 2 * u16(T.loca.o + 2 * g));
  function punti(g, liv = 0) {
    const o = loca(g); if (loca(g + 1) <= o || liv > 5) return []; let n = i16(o), q = o + 10; const C = [];
    if (n < 0) { let fl; do { fl = u16(q); const gi = u16(q + 2); q += 4; let dx, dy, a = 1, c = 0, d = 0, e = 1; if (fl & 1) { dx = i16(q); dy = i16(q + 2); q += 4; } else { dx = v.getInt8(q); dy = v.getInt8(q + 1); q += 2; } const F = () => { const r = i16(q) / 16384; q += 2; return r; }; if (fl & 8) a = e = F(); else if (fl & 64) { a = F(); e = F(); } else if (fl & 128) { a = F(); c = F(); d = F(); e = F(); } for (const k of punti(gi, liv + 1)) C.push(k.map(([x, y, s]) => [a * x + d * y + dx, c * x + e * y + dy, s])); } while (fl & 32); return C; }
    const fine = []; for (let i = 0; i < n; i++, q += 2) fine.push(u16(q)); q += 2 + u16(q); const np = fine.at(-1) + 1, fl = []; while (fl.length < np) { const f = b[q++]; fl.push(f); if (f & 8) for (let r = b[q++]; r--;) fl.push(f); }
    const asse = (bit, uguale) => { const A = []; let z = 0; for (const f of fl) { if (f & bit) z += f & uguale ? b[q++] : -b[q++]; else if (!(f & uguale)) { z += i16(q); q += 2; } A.push(z); } return A; }, X = asse(2, 16), Y = asse(4, 32); let k = 0; for (const e of fine) { const c = []; for (; k <= e; k++) c.push([X[k], Y[k], fl[k] & 1]); C.push(c); } return C;
  }
  const contorno = g => { const P = []; for (const c of punti(g)) { if (c.length < 2) continue; const m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 1]; let i0 = c.findIndex(p => p[2]), z = i0 < 0 ? [m(c[0], c.at(-1)), ...c] : [...c.slice(i0), ...c.slice(0, i0)]; z.push(z[0]); P.push(['M', z[0][0], z[0][1]]); let p = z[0]; for (let i = 1; i < z.length; i++) { if (z[i][2]) { P.push(['L', z[i][0], z[i][1]]); p = z[i]; } else { const q = z[i], e = z[i + 1][2] ? z[++i] : m(q, z[i + 1]); P.push(['C', p[0] + 2 / 3 * (q[0] - p[0]), p[1] + 2 / 3 * (q[1] - p[1]), e[0] + 2 / 3 * (q[0] - e[0]), e[1] + 2 / 3 * (q[1] - e[1]), e[0], e[1]]); p = e; } } P.push(['Z']); } return P; };
  return _ttf[id] = { upm, nG, T, b, lungo, loca, gid: c => M.get(c.codePointAt(0)) || 0, largh: g => u16(T.hmtx.o + 4 * Math.min(g, nH - 1)), contorno, composti: g => { const o = loca(g), r = []; if (loca(g + 1) <= o || i16(o) >= 0) return r; let q = o + 10, f; do { f = u16(q); r.push(u16(q + 2)); q += 4 + (f & 1 ? 4 : 2) + (f & 8 ? 2 : f & 64 ? 4 : f & 128 ? 8 : 0); } while (f & 32); return r; } };
}
