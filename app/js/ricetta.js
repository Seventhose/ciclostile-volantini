/* Ciclostile · ricette
   Un modello si può scrivere anche come elenco di passi in JSON: è il formato più facile da imitare e da controllare.
   ricettaDi(modello) → JSON · daRicetta(JSON) → modello · schedaDi(foglio) → misure lette dal disegno */
'use strict';
const _st = 'f v c il al col sp adatta max mai rot n intero b deco';
/** per ogni comando: tipi dei valori obbligatori (s testo, n numero, a elenco) e opzioni ammesse */
const FIRME = {
  fondo: ['s'], liv: ['s'], r: ['nnnn', 'f s sp n deco rot'], l: ['nnnn', 's sp n tondo deco'], e: ['nnn', 'ry f s sp n deco rot'], d: ['s', 'f s sp x y sx rot cx cy n tondo deco'],
  fig: ['snnn', 'al hmax rot n f f2 f3 sp tipo q r1 r2 largo passo seme note w h cera righe luci lobi luce acuta linee giri rosa basse scan forma orbite rx ry chiave onda lung frutti vetri cuneo da a alt'],
  img: ['snnnn', 'maschera n taglio'], banda: ['snnnn', 'f f2 f3 n rot'], bordo: ['snnnnn', 'f f2 f3 n angolo canto'], motivo: ['snnnnn', 'f f2 f3 sp sborda esatto'], cornice: ['snnnn', 's sp sp2 gap r n'],
  arcoTesto: ['nnns', 'f v c sp col a0 verso n'], t: ['nnns', _st], righe: ['nnna', _st + ' gap'], col: ['nnna', _st], lungo: ['nnnns', _st],
};
const PASSI = Object.keys(FIRME), TIPI = { croce: 'latina sottile greca patente maltese trifogliata gigliata gerusalemme ortodossa patriarcale calvario consacrazione celtica tau chirho ancora', fregio: 'losanga croce voluta palma tre foglie cuneo', pianta: 'basilica greca', solido: 'tetraedro cubo ottaedro dodecaedro icosaedro', scudo: 'sannitico gotico ovale' };
const CORNICI_ = Object.keys(CORNICI), NUMERI = new Set('c il sp max rot b x y sx cx cy ry hmax gap sp2 r a0 verso adatta intero'.split(' ')), haQui = (o, k) => typeof k === 'string' && Object.hasOwn(o, k);
const _tracc = s => s.replace(/([a-zA-Z])([^a-zA-Z]*)/g, (_, c, q) => c + q.replace(/-?\d+\.\d{3,}/g, n => +(+n).toFixed(c < 'a' ? 2 : 3)));   // solo nei tracciati: nei testi «4.000 €» resta com'è. I comandi relativi si sommano: un decimale in più
const _corto = v => typeof v === 'number' ? +v.toFixed(2) : Array.isArray(v) ? v.map(_corto) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).filter(q => q[1] !== undefined).map(([k, x]) => [k, k === 'maschera' && typeof x === 'string' ? _tracc(x) : _corto(x)])) : v;
async function ricettaDi(m) {
  await prepara(m); const passi = [], F = new Foglio({ ...m, fn() {} }); F.livelli = []; F.liv('Fondo');
  m.fn(new Proxy(F, { get: (o, k) => typeof o[k] !== 'function' ? o[k] : PASSI.includes(k) ? (...a) => { const b = _corto(a); if (k === 'd' && typeof b[0] === 'string') b[0] = _tracc(b[0]); passi.push([k, ...b]); return o[k](...a); } : o[k].bind(o) }));
  const { id, nome, area, idea, formato, colori, min, anno, lingue } = m; return JSON.parse(JSON.stringify({ id, nome, area, idea, formato, colori, min, anno, lingue, passi }));
}
/** segni del costruttore, ammessi ovunque: gr gruppo, fermo bloccato, via nascosto */
const SEMPRE = new Set(['gr', 'fermo', 'via']);
/** i nomi più vicini a uno sbagliato: gli elenchi interi sono troppo lunghi da leggere */
function _simili(n, L) {
  if (L.length < 40) return 'Ci sono: ' + L.join(', '); const g = s => { const o = new Set(); for (let i = 0; i < s.length - 1; i++) o.add(s.slice(i, i + 2)); return o; }, A = g(' ' + n.toLowerCase());
  return 'I più vicini fra ' + L.length + ': ' + L.map(x => { const B = g(' ' + x); let c = 0; for (const q of A) if (B.has(q)) c++; return [x, 2 * c / (A.size + B.size) + (x.includes(n) || n.includes(x) ? .5 : 0)]; }).sort((a, b) => b[1] - a[1]).slice(0, 14).map(q => q[0]).join(', ');
}
/** controlla un passo e dice tutto quello che non va, in parole semplici */
function _verifica(p, i) {
  if (!Array.isArray(p) || !haQui(FIRME, p[0])) return ['passo ' + (i + 1) + ': comando sconosciuto ' + JSON.stringify(p?.[0]) + ' (ci sono: ' + PASSI.join(', ') + ')'];
  const [k, ...a] = p, E = [], no = s => E.push('passo ' + (i + 1) + ' (' + k + '): ' + s), [firma, opz = ''] = FIRME[k], ok = new Set(opz.split(' ')), CHE = { n: 'un numero', s: 'un testo fra virgolette', a: 'un elenco fra parentesi quadre' };
  [...firma].forEach((t, j) => { const v = a[j]; if (!(t === 'n' ? typeof v === 'number' && isFinite(v) : t === 's' ? typeof v === 'string' : Array.isArray(v))) no('il valore ' + (j + 1) + ' deve essere ' + CHE[t] + ', non ' + String(JSON.stringify(v)).slice(0, 40)); });
  const guarda = (o, base) => {
    if (o == null) return; if (typeof o !== 'object' || Array.isArray(o)) return no('le opzioni vanno fra parentesi graffe'); for (const [z, v] of Object.entries(o)) { if (SEMPRE.has(z) && typeof v !== 'object') continue; if (!ok.has(z)) no(opz ? 'opzione sconosciuta «' + z + '» (ci sono: ' + opz.replace(/ /g, ', ') + ')' : 'questo comando non ha opzioni'); else if (NUMERI.has(z) && !(typeof v === 'number' && isFinite(v)) && typeof v !== 'boolean') no('«' + z + '» deve essere un numero'); }
    if (o.al && !['l', 'c', 'r', 'j'].includes(o.al)) no('«al» può essere l, c, r, j'); const S = { ...base, ...o }; if (ok.has('v') && S.f) { if (!haQui(CARATTERI, S.f)) no('carattere sconosciuto «' + S.f + '» (ci sono: ' + Object.keys(CARATTERI).join(', ') + ')'); else if (S.v && !haQui(CARATTERI[S.f].var, S.v)) no('il carattere ' + S.f + ' non ha la variante «' + S.v + '» (ci sono: ' + Object.keys(CARATTERI[S.f].var).join(', ') + ')'); }
  };
  if (E.length) return E; const T = { fig: FIGURE, banda: BANDE, bordo: BANDE, motivo: MOTIVI, cornice: CORNICI }[k]; if (T && !haQui(T, a[0])) no('«' + a[0] + '» non esiste. ' + _simili(a[0], Object.keys(T)));
  if (k === 'img' && !haQui(ICONE, a[0]) && !/^data:image\//.test(a[0])) no('icona sconosciuta «' + a[0].slice(0, 30) + '» (ci sono: ' + Object.keys(ICONE).join(', ') + ')'); if (k === 'fig' && a[4]?.tipo && haQui(TIPI, a[0]) && !TIPI[a[0]].split(' ').includes(a[4].tipo)) no('tipo «' + a[4].tipo + '» sconosciuto (ci sono: ' + TIPI[a[0]].replace(/ /g, ', ') + ')');
  if (k === 'motivo' && !(a[5] >= 1)) no('il passo deve essere almeno 1 mm'); if ((k === 'banda' || k === 'bordo') && !(a[a.length > firma.length ? firma.length - 1 : a.length - 1] >= .5)) no('la fascia deve essere alta almeno 0,5 mm');
  guarda(a[firma.length]); if (k === 'righe' || k === 'col') a[3].forEach((b, n) => { if (typeof b === 'string' && k === 'righe' || typeof b === 'number' && k === 'col') return; if (Array.isArray(b)) { if (typeof b[0] !== 'string') no('il blocco ' + (n + 1) + ' deve cominciare con un testo'); guarda(b[1], a[4]); } else if (k === 'righe' || !b || typeof b !== 'object' || !(b.filo || b.fig)) no('il blocco ' + (n + 1) + ' non si capisce: usa [testo, {opzioni}]' + (k === 'col' ? ', un numero per il vuoto, oppure {"filo": lunghezza}' : '')); });
  return E;
}
function daRicetta(j) {
  const E = [], no = s => E.push(s); if (!j || typeof j !== 'object' || !Array.isArray(j.passi)) throw new Error('manca l’elenco «passi»'); if (!haQui(FORMATI, j.formato)) no('formato sconosciuto ' + j.formato + ' (ci sono: ' + Object.keys(FORMATI).join(', ') + ')');
  if (!j.colori || typeof j.colori !== 'object') no('mancano i colori'); else { for (const [k, v] of Object.entries(j.colori)) if (!/^[a-z0-9]+$/i.test(k) || !/^#[0-9a-f]{6}$/i.test(v)) no('colore «' + k + '» scritto male: nome senza accenti né spazi, valore #rrggbb'); if (!j.colori.carta) no('serve sempre il colore «carta»'); }
  j.passi.forEach((p, i) => E.push(..._verifica(p, i))); if (E.length) throw new Error(E.slice(0, 12).join('\n- '));
  const lingue = j.lingue && typeof j.lingue === 'object' ? Object.fromEntries(Object.entries(j.lingue).filter(([k, v]) => /^[a-z]{2}$/.test(k) && Array.isArray(v)).map(([k, v]) => [k, v.map(t => typeof t === 'string' ? t : null)])) : undefined;
  return { id: String(j.id || 'mio-01').replace(/[^a-z0-9-]/gi, ''), nome: String(j.nome || 'Senza nome'), area: String(j.area || 'mio'), idea: String(j.idea || ''), formato: j.formato, colori: { ...j.colori }, min: +j.min || undefined, anno: +j.anno || undefined, lingue, fn: p => j.passi.forEach(([k, ...a], i) => { if (a[FIRME[k][0].length]?.via) return; p.passo = i; try { p[k](...a); } catch (e) { throw new Error('passo ' + (i + 1) + ' (' + k + '): ' + e.message); } }) };
}
/** consigli, non errori: quanto si estende il segno (figure, forme, immagini, parole enormi) e se la scritta in tondo ripete un testo */
function consigli(F) {
  const C = [], S = Math.min(F.w, F.h) / 148, piana = s => s.replace(/\{[^|{}]*\|/g, '').toLowerCase().replace(/[^\p{L}\d]+/gu, ' ').trim(), el = F.livelli.flatMap(l => l.el), T = el.filter(e => e.t === 't'), grande = Math.max(...T.map(e => e.c)) / S; let segno = 0;
  for (const l of F.livelli) { const B = l.el.filter(e => e.t !== 't' && e.n !== 'Fondo').map(e => e.t === 'i' ? [e.x, e.y, e.w, e.h] : scatola(e.P)); if (!B.length) continue; const x = Math.max(0, Math.min(...B.map(b => b[0]))), y = Math.max(0, Math.min(...B.map(b => b[1]))), X = Math.min(F.w, Math.max(...B.map(b => b[0] + b[2]))), Y = Math.min(F.h, Math.max(...B.map(b => b[1] + b[3]))); segno = Math.max(segno, Math.round(100 * (X - x) * (Y - y) / F.w / F.h)); }
  if (segno < 30 && grande < 58) C.push('il segno è piccolo: occupa il ' + segno + '% del foglio. Portalo almeno a un terzo, fallo uscire da un bordo o riempi un campo di colore; oppure fai del titolo l’immagine');
  const lunghi = T.filter(e => !e.deco && !e.rot), tot = lunghi.reduce((a, e) => a + e.testo.length, 0), serve = { A6: 9.5, A6o: 9.5, DL: 9.5, DLo: 9.5, A4: 12.5, A4o: 10.5, A3: 18 }[F.misura || F.m.formato] || 10.5, minuti = lunghi.filter(e => e.c < serve).reduce((a, e) => a + e.testo.length, 0);
  if (minuti > tot * .6) C.push('il testo corrente è minuto: per questo formato servono almeno ' + String(serve).replace('.', ',') + ' pt. Togli parole o dai più spazio');
  for (const e of el) if (e.arco) { const a = piana(e.arco.testo); for (const t of T) { const b = piana(t.testo); if (b.length > 9 && (a.includes(b) || b.includes(a))) C.push('la scritta in tondo ripete «' + t.testo.slice(0, 40) + '»: dille un’altra cosa'); } } return { C: [...new Set(C)], segno, grande };
}
/** dove cade ogni testo, in mm: serve a chi non può guardare l'immagine */
function ingombri(F) {
  const L = []; for (const l of F.livelli) for (const e of l.el) if (e.t === 't' && !e.deco) { const X = [], Y = []; for (const r of e.righe) { const h = e.c * PT * .7; let P = [['M', r.x, r.y - h], ['L', r.x + r.w, r.y], ['L', r.x + r.w, r.y - h], ['L', r.x, r.y]]; if (e.rot) P = muovi(P, { rot: e.rot, cx: e.x, cy: e.y, x: e.x, y: e.y }); for (const [, x, y] of P) { X.push(x); Y.push(y); } } L.push({ n: e.n, testo: e.testo.replace(/\{[^|{}]*\||[*_^}]/g, '').replace(/\n/g, ' / ').slice(0, 34), x1: N(Math.min(...X)), x2: N(Math.max(...X)), y1: N(Math.min(...Y)), y2: N(Math.max(...Y)), c: N(e.c) }); }
  return L.sort((a, b) => a.y1 - b.y1 || a.x1 - b.x1);
}
/** misure vere del disegno: caratteri, corpi, interlinee, colori, quanta parte del foglio è occupata da ogni immagine */
function schedaDi(F) {
  const T = [], I = [], nomi = Object.fromEntries(Object.entries(F.tinte).map(([k, v]) => [v.toLowerCase(), k])), co = h => nomi[h.toLowerCase()] || h;
  for (const l of F.livelli) for (const e of l.el) { if (e.t === 't') { const v = voceFont(e.par[0][0].f); T.push({ ruolo: e.n, testo: e.testo.replace(/\n/g, ' / ').slice(0, 60), carattere: v.tfam + (v.tstile === 'Regular' ? '' : ' ' + v.tstile), corpo: N(e.c), interlinea: N(e.il), spazio: e.sp || 0, colore: co(e.col), allinea: { l: 'sinistra', c: 'centro', r: 'destra', j: 'giustificato' }[e.al], x: N(e.x), y: N(e.y), largo: N(e.w), righe: e.righe.length }); } else if (e.t === 'i') I.push({ nome: e.n, icona: e.src.slice(0, 20), x: N(e.x), y: N(e.y), largo: N(e.w), alto: N(e.h), parte: Math.round(100 * e.w * e.h / F.w / F.h) }); }
  return { T, I };
}
