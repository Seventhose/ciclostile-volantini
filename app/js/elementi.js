/* Ciclostile · elementi
   Le parti già riuscite dei volantini, pronte da ricomporre anche per un modello piccolo.
   scena: il disegno intero di un volantino con i posti dei testi, ognuno con un nome · oggetto: un pezzo di disegno da mettere altrove · tinte: i colori di un volantino.
   Niente è copiato due volte: tutto si ricava al momento dai volantini. PAROLE e OGGETTI sono gli indici, scritti da strumenti/genera-elementi.mjs. */
'use strict';
/** codice → parole con cui cercare la scena: che cosa si vede, che cosa può dire */
const PAROLE = {};
/** codice → quanti posti ha la scena, etichette escluse */
const POSTI = {};
/** [codice, nome, larghezza, altezza, bordi toccati, parole] */
const OGGETTI = [];
/** oggetti disegnati apposta, senza volantino: DISEGNO('annaffiatoio', 'Annaffiatoio', 'parole per cercarlo', {colori}, p => {…}) su un foglio di 148 × 210 mm */
const DISEGNI = [], DISEGNO = (id, nome, k, colori, fn) => DISEGNI.push({ id: 'dg-' + id, nome, k, area: 'dg', formato: 'A5', colori: { carta: '#ffffff', ...colori }, fn });
const ELEMENTI = (() => {
  const { c2, testi, scrivi, stile, mettiStile, opz, metti, elementi, scatole, suiColori, scala, sposta } = PASSO, piano = s => String(s).normalize('NFD').replace(/\p{M}/gu, '').toLowerCase(), copia = o => JSON.parse(JSON.stringify(o));
  const nudo = s => String(s).replace(/\{[^{}|\n]*\|/g, '').replace(/[*_^}]/g, ''), leggi = new Map(), modello = id => { const m = MODELLI.find(x => x.id === id); if (!m) throw new Error('non c’è la scena ' + String(id).slice(0, 20) + ': cercala con le parole'); return m; };
  /** larghezza e altezza di un oggetto, per codice */
  const misura = id => { const v = OGGETTI.find(q => q[0] === id); if (v) return { largo: v[2], alto: v[3], bordo: v[4] }; const w = /^[a-z]{2}-\d+:/.test(id) ? null : MATERIALI.tutte().find(x => x.id === id && x.p); if (!w) throw new Error('oggetto sconosciuto: ' + String(id).slice(0, 40)); return { largo: w.w, alto: w.h, bordo: '' }; };
  /** «im-tondo/dg:zaino»: un impianto con il suo oggetto */
  const virtuale = id => { const j = IMPIANTI.ricetta(id, misura(id.slice(id.indexOf('/') + 1))), C = j.colori, su = C.su; C.velo = mescola(C.campo, C.carta, .22); C.ombra = mescola(C.campo, C.carta, .42); C.scritta = contrasto(C.nero, su) > contrasto(C.campo, su) ? C.nero : C.campo; return espandi(j); };
  const ricetta = async id => { id = String(id); if (!leggi.has(id)) { if (leggi.size > 60) leggi.clear(); leggi.set(id, /^im-[a-z-]+\/./.test(id) ? virtuale(id) : ricettaDi(modello(id))); } return copia(await leggi.get(id)); };

  /* ---------- i posti dei testi ---------- */
  const TEMPO = /\b(ore|dalle|alle|domenica|luned|marted|mercoled|gioved|venerd|sabato|gennaio|febbraio|marzo|aprile|maggio|giugno|luglio|agosto|settembre|ottobre|novembre|dicembre|ogni)\b|\d{1,2}[.:]\d{2}/i, POSTO = /\b([Vv]ia|[Vv]iale|[Pp]iazza|[Cc]orso|[Vv]icolo|[Ss]ala|[Cc]hiesa|[Aa]ula|[Bb]iblioteca|[Pp]arrocchia) (?:d\S+ )?[A-Z0-9]|Castelmora/, GIORNO = /(luned|marted|mercoled|gioved|venerd)ì|sabato|domenica|\d (gennaio|febbraio|marzo|aprile|maggio|giugno|luglio|agosto|settembre|ottobre|novembre|dicembre)/i, CONTATTO = /@|www|\b(tel|telefono|info|iscrizioni|prenotazioni|scrivi)\b|\b0{3} ?0{3}/i;
  function ruolo(e, s, n, M) {
    if (n === 'Titolo' || !n && e.c >= M * .6) return 'titolo'; if (/^(Sottotitolo|Testo|Contatti)$/.test(n || '')) return n.toLowerCase(); const corto = s.length < 90; if (/^(Data|Giorno|Ora|Orario)$/.test(n || '') || (GIORNO.test(s) || TEMPO.test(s) && s.length < 45) && corto) return s.split('\n').length > 3 && (s.match(/\d{1,2}[.:]\d{2}/g) || []).length > 2 ? 'programma' : 'quando';
    if (CONTATTO.test(s) && corto) return 'contatti'; if (n === 'Luogo' || POSTO.test(s) && corto) return 'dove'; if (s.length < 15 && e.c < M * .6) return 'etichetta'; return e.c >= M * .3 && s.length < 80 ? 'sottotitolo' : 'testo';
  }
  /** quante battute stanno nel posto, misurate sul testo di prima */
  function capienza(e) { const L = e.righe.filter(r => r.w > 0), n = L.reduce((a, r) => a + r.runs.reduce((b, q) => b + q.s.length, 0), 0), w = L.reduce((a, r) => a + r.w, 0); return e.unico || !n ? n : Math.max(n, Math.floor(e.w / (w / n) * e.righe.length * .93)); }
  async function posti(id) {
    const r = await ricetta(id), F = await prepara(daRicetta(r)), T = elementi(F).filter(e => e.t === 't' && e.q != null), vivi = T.filter(e => !e.deco), M = Math.max(1, ...vivi.map(e => e.c)), conta = {}, P = [];
    for (const e of T) { const p = r.passi[e.q], st = stile(p, e.z), s = testi(p).find(t => (t.z ?? null) === (e.z ?? null))?.testo ?? e.testo, k = e.deco ? 'disegno' : ruolo(e, nudo(s), st.n, M), n = conta[k] = (conta[k] || 0) + 1; P.push({ k: n > 1 ? k + n : k, ruolo: k, q: e.q, z: e.z ?? null, testo: s, max: capienza(e), righe: e.righe.length, c: c2(e.c), e }); }
    return { r, F, P };
  }
  /** la scena in parole: quello che un modello deve sapere per riempirla */
  async function scena(id) {
    const { r, P } = await posti(id); const E = P.filter(p => p.ruolo === 'etichetta'); return { scena: id, nome: r.nome, idea: r.idea, formato: r.formato, posti: Object.fromEntries(P.filter(p => p.ruolo !== 'disegno' && p.ruolo !== 'etichetta').map(p => [p.k, { battute: p.max, righe: p.righe, esempio: p.testo }])), ...(E.length ? { 'etichette facoltative, parolette sul disegno (nome del posto: esempio)': Object.fromEntries(E.map(p => [p.k, p.testo])) } : null), ...(P.some(p => p.ruolo === 'disegno') ? { 'parole che fanno parte del disegno, restano se non le cambi': Object.fromEntries(P.filter(p => p.ruolo === 'disegno').map(p => [p.k, p.testo])) } : null) };
  }

  /* ---------- comporre ---------- */
  const tavolozza = async t => { if (Array.isArray(t)) return t; const s = String(t); if (/^[a-z]{2}-\d+$/.test(s)) return Object.values(modello(s).colori); const T = TAVOLOZZE.find(x => piano(x.n) === piano(s)); if (!T) throw new Error('tavolozza sconosciuta: ' + s.slice(0, 40)); return T.c; };
  /** apostrofi e virgolette da tipografia; gli indirizzi restano com'erano */
  const tipo = s => s.replace(/(\p{L})'(?=\p{L}|\s|$)/gu, '$1’').replace(/(^|[\s(«])'(?=\d\d)/g, '$1’').replace(/"([^"\n]+)"/g, '«$1»').replace(/\.\.\./g, '…');
  /** toglie il testo z del passo p; vero se il passo non dice più niente */
  const via = (p, z) => { if (!PASSO.aBlocchi(p)) return true; p[4][z] = null; return !p[4].some(b => Array.isArray(b) || typeof b === 'string'); };
  /** adatta i testi nuovi ai posti: cala o cresce il corpo, mai sotto il minimo; chi ha lo stesso vestito cala insieme */
  function adatta(r, F, messi, cresce) {
    const C = {}, note = [], min = F.m.min || 8.5; for (const { p, s } of messi) {
      const e = p.e, st = { f: 'garamond', v: 'r', al: 'l', col: 'nero', ...stile(r.passi[p.q], p.z) }, il0 = e.il, alto = (e.righe.length - 1) * il0; if (r.passi[p.q][0] === 'righe') st.adatta ??= 1;
      if (e.unico && !st.intero) { const n = nudo(s).split('\n').length, più = n > e.righe.length, il = più && !(st.il >= 4) ? Math.min(st.il || 1.22, 1.06) : st.il, spazio = e.c * (e.righe.length > 1 ? alto / e.c + 1 : 1) * (cresce ? 1.25 : 1.04), tetto = c2(Math.min(e.c * (cresce ? 1.12 : 1), più ? spazio / ((n - 1) * (il < 4 ? il : 1.06) + 1) : 999) + .01), c = F.componi(s, e.w, { ...st, max: tetto }).c; mettiStile(r.passi[p.q], p.z, 'max', tetto); if (più && il !== st.il) mettiStile(r.passi[p.q], p.z, 'il', il); if (più && c < e.c * .62) { note.push(p.k + ': sta su ' + (e.righe.length > 1 ? e.righe.length + ' righe' : 'una riga') + ', non su ' + n); continue; } if (c < Math.max(min, e.c * .5)) note.push(p.k + ': troppo lungo, ' + (nudo(s).length > p.max ? nudo(s).length + ' battute dove ce ne stanno ' + p.max + ' in tutto' : 'una riga non ci sta: accorciala o mandala a capo')); continue; }
      const prova = k => { const K = F.componi(s, e.w, { ...st, c: e.c * k, il: il0 * k }); return (K.righe.length - 1) * il0 * k <= alto + il0 * .12 && K.righe.every(x => x.w <= e.w + .3); };
      const righe = nudo(s).split('\n').length, intera = q => F.componi(s, e.w, { ...st, c: e.c * q, il: il0 * q }).righe.length <= righe; let k = 1; const basso = Math.max(.7, min / e.c); if (['quando', 'dove', 'contatti'].includes(p.ruolo) && !intera(1)) for (let q = .97; q >= Math.max(.78, basso); q -= .03) if (intera(q) && prova(q)) { k = q; break; } while (!prova(k) && k > basso) k = Math.max(basso, k - .03); if (!prova(k)) note.push(p.k + ': troppo lungo, ' + (nudo(s).length > p.max ? nudo(s).length + ' battute dove ce ne stanno ' + p.max + ' in tutto' : 'una riga non ci sta: accorciala o mandala a capo')); else if (cresce && p.ruolo === 'titolo' && nudo(s).length < nudo(p.testo).length * .92) while (k >= 1 && k < 1.3 && prova(k + .04)) k += .04;
      const g = p.ruolo === 'titolo' ? p.k : [st.f, st.v, p.c].join(); (C[g] ||= []).push([p, k, il0]);
    }
    for (const L of Object.values(C)) { const k = Math.min(...L.map(x => x[1])); if (Math.abs(k - 1) > .001) for (const [p, , il] of L) { mettiStile(r.passi[p.q], p.z, 'c', c2(p.e.c * k)); mettiStile(r.passi[p.q], p.z, 'il', c2(il * k)); } } return note;
  }
  /** {scena, testi: {posto: testo}, nome, idea, formato, tavolozza, caratteri, aggiungi: [[oggetto, x, y, largo]]} → {ricetta, note} */
  async function componi(j) {
    if (!j || typeof j !== 'object') throw new Error('serve un oggetto con «scena» e «testi»'); if (j.impianto && j.oggetto) j = { ...j, scena: 'im-' + String(j.impianto).replace(/^im-/, '') + '/' + j.oggetto }; const { P, F } = await posti(j.scena), r = await ricetta(j.scena), note = [], T = j.testi && typeof j.testi === 'object' ? j.testi : {}, messi = [], butta = new Set();
    for (const k of Object.keys(T)) if (!P.some(p => p.k === k)) note.push('il posto «' + k.slice(0, 20) + '» non c’è: ci sono ' + P.map(p => p.k).join(', '));
    for (const p of P) { const s = typeof T[p.k] === 'string' ? tipo(T[p.k].trim()) : ''; if (s) { scrivi(r.passi[p.q], p.z, s); messi.push({ p, s }); } else if (p.ruolo !== 'disegno') { if (via(r.passi[p.q], p.z)) butta.add(p.q); if (['titolo', 'quando'].includes(p.k)) note.push('manca «' + p.k + '»'); } }
    const veri = P.filter(p => !['disegno', 'etichetta'].includes(p.ruolo)), pieni = messi.filter(m => veri.includes(m.p)).length; if (veri.length > 6 && pieni < veri.length * .45) note.push('questa scena ha ' + veri.length + ' posti e ne hai riempiti ' + pieni + ': righe e caselle resterebbero vuote. Riempine altri o scegli una scena più semplice'); const conData = messi.filter(m => GIORNO.test(nudo(m.s))), area = p => p.e.w * p.e.righe.length * p.e.il; if (conData.length && conData.every(m => m.p.ruolo === 'etichetta')) note.push('la data è solo in un’etichetta sul disegno: scrivila intera, col giorno, anche in un posto grande'); const file = {}; for (const p of P) if (p.ruolo !== 'disegno') (file[[Math.round(p.e.x), p.c]] ||= []).push(p); for (const L of Object.values(file)) { const v = L.filter(p => nudo(p.testo).trim() && !messi.some(m => m.p === p)); if (L.length > 3 && v.length > 1 && v.length < L.length) { note.push('un elenco del disegno resta a metà: riempi anche ' + v.slice(0, 8).map(p => p.k).join(', ') + ', o scegli un’altra scena'); break; } } const vuoto = veri.filter(p => !messi.some(m => m.p === p)).sort((a, b) => area(b) - area(a))[0]; if (vuoto && vuoto.ruolo !== 'titolo' && area(vuoto) > Math.max(...veri.filter(p => messi.some(m => m.p === p)).map(area), 1) * 1.15) note.push('il posto più grande, «' + vuoto.k + '», è vuoto e lascia un buco: riempilo o scegli un’altra scena'); if (!messi.length) throw new Error('nessun testo: scrivi almeno il titolo'); const F1 = await prepara(daRicetta({ ...r, passi: r.passi.map((p, i) => butta.has(i) ? ['liv', 'Testi'] : PASSO.aBlocchi(p) ? p.with(4, p[4].map(b => b ?? (p[0] === 'col' ? 0 : ' '))) : p) })); F1.m.min = F.m.min; const base = copia(r.passi), URTI = /sovrappost|troppo vicini|dal taglio|coperto/, prova = async cresce => { r.passi = copia(base); const N = adatta(r, F1, messi, cresce), R = pulita(); return [N, R, controlla(await prepara(daRicetta(R))).filter(a => URTI.test(a)).length]; };
    const pulita = () => ({ ...r, passi: r.passi.filter((p, i) => !butta.has(i)).map(p => PASSO.aBlocchi(p) ? p.with(4, p[4].filter(b => b !== null)) : p) }); let [N1, R1, u1] = await prova(true); if (u1) { const [N2, R2, u2] = await prova(false); if (u2 <= u1) [N1, R1] = [N2, R2]; } note.push(...N1); r.passi = R1.passi;
    if (Array.isArray(j.aggiungi)) { const i = r.passi.findIndex(p => PASSO.testi(p).length && !opz(p).deco); r.passi.splice(i < 0 ? r.passi.length : i, 0, ...j.aggiungi.slice(0, 12).map(a => ['el', ...a])); } const o = { ...await espandi(r), id: 'mio-01', nome: String(j.nome || nudo(messi.find(m => m.p.ruolo === 'titolo')?.s || r.nome).replace(/\s+/g, ' ')).slice(0, 80), idea: String(j.idea || r.idea) }; delete o.lingue;
    if (j.tavolozza) o.colori = PASSO.veste(o.colori, await tavolozza(j.tavolozza)); if (j.caratteri) { const q = COPPIE.find(x => piano(x.n) === piano(j.caratteri)); if (q) PASSO.abbina(o, await prepara(daRicetta(o)), q); else note.push('coppia di caratteri sconosciuta: ' + String(j.caratteri).slice(0, 30)); }
    if (j.formato && j.formato !== o.formato) { if (!Object.hasOwn(FORMATI, j.formato)) throw new Error('formato sconosciuto'); PASSO.formato(o, j.formato); } if (j.anno) o.anno = +j.anno || undefined; return { ricetta: o, note };
  }

  /* ---------- oggetti ---------- */
  /** i passi di un oggetto «volantino:livello» */
  async function pezzo(id) {
    if (/^dg:/.test(id)) { const m = DISEGNI.find(x => x.id === 'dg-' + id.slice(3)); if (!m) throw new Error('disegno sconosciuto: ' + String(id).slice(0, 40)); if (!leggi.has(m.id)) leggi.set(m.id, ricettaDi(m)); const r = copia(await leggi.get(m.id)); return { passi: r.passi.filter(p => p[0] !== 'liv' && p[0] !== 'fondo'), colori: r.colori }; }
    if (!/^[a-z]{2}-\d+:/.test(id)) { const v = MATERIALI.tutte().find(x => x.id === id && x.p); if (!v) throw new Error('oggetto sconosciuto: ' + String(id).slice(0, 40)); return { passi: copia(v.p), colori: { ...MATERIALI.NEUTRI }, parti: 1 }; }
    const [m, ...n] = String(id).split(':'), liv = n.join(':'), r = await ricetta(m), L = []; let q = 'Fondo'; for (const p of r.passi) { if (p[0] === 'liv') q = p[1]; else if ((liv === '*' ? q !== 'Filetti' && p[0] !== 'fondo' : q === liv) && !testi(p).length) L.push(p); } if (!L.length) throw new Error('oggetto sconosciuto: ' + String(id).slice(0, 40)); return { passi: L, colori: r.colori }; }
  /** gira un tracciato di altri g gradi attorno al punto (X, Y) del foglio: sposta il suo perno e somma gli angoli */
  const ruota = (p, g, X, Y) => { const o = opz(p), k = o.sx || 1, cx = o.cx || 0, cy = o.cy || 0, a = g * Math.PI / 180, x = (o.x || 0) + k * cx - X, y = (o.y || 0) + k * cy - Y; metti(p, 'x', c2(X + x * Math.cos(a) - y * Math.sin(a) - k * cx)); metti(p, 'y', c2(Y + x * Math.sin(a) + y * Math.cos(a) - k * cy)); metti(p, 'rot', ((o.rot || 0) + g) % 360); };
  /** nelle ricette ["el", "cs-57:Libro", x, y, largo, {originali: 1, rot}] diventa i passi veri, vestiti coi colori del foglio */
  async function espandi(j) {
    if (!Array.isArray(j?.passi) || !j.passi.some(p => p?.[0] === 'el')) return j; const o = { ...j, colori: { ...j.colori }, passi: [] }; if (j.passi.filter(p => p?.[0] === 'el').length > 40) throw new Error('troppi oggetti: al massimo 40'); let n = 0, ora = 'Fondo';
    for (const p of j.passi) {
      if (p?.[0] === 'liv') ora = p[1]; if (p?.[0] !== 'el') { o.passi.push(p); continue; } const [, id, x, y, w, op = {}] = p; if (![x, y, w].every(Number.isFinite) || w <= 0) throw new Error('el: servono x, y e larghezza in mm'); const v = OGGETTI.find(q => q[0] === id), z = await pezzo(id), L = z.passi, F = await prepara(daRicetta({ formato: 'A3', colori: z.colori, passi: L })), S = [...scatole(F).entries()].filter(e => typeof e[0] === 'number').map(e => e[1]), x0 = Math.min(...S.map(s => s[0])), y0 = Math.min(...S.map(s => s[1])), w0 = Math.max(...S.map(s => s[0] + s[2])) - x0;
      const usati = new Set(); for (const q of L) suiColori(q, c => (usati.add(c), c)); const mie = Object.fromEntries([...usati].filter(c => z.colori[c]).map(c => [c, z.colori[c]])), sotto = String(op.sotto || o.passi.find(q => q[0] === 'fondo')?.[1] || '').split('/')[0], T = Array.isArray(op.tinte) ? op.tinte.map(c => j.colori[c]).filter(Boolean) : [...new Set(Object.entries(j.colori).filter(([c]) => c !== sotto).map(q => q[1].toLowerCase()))].filter(h => h !== (j.colori[sotto] || '').toLowerCase()), gira = Number.isFinite(op.rot) && op.rot % 360 && L.every(q => q[0] === 'd'), h0 = Math.max(...S.map(s => s[1] + s[3])) - y0, R = z.parti && !op.tinte ? PASSO.ruoli({ ...j, passi: j.passi.filter(q => q[0] !== 'el') }) : null, tinte = R ? Object.fromEntries(Object.keys(mie).map(c => [c, j.colori[R[c]] || mie[c]])) : op.originali || !T.length || !op.tinte && T.length < Math.min(3, Object.keys(mie).length) ? mie : PASSO.veste(mie, T), nomi = {}; n++; for (const [c, h] of Object.entries(tinte)) { const uguale = Object.entries(o.colori).find(q => q[1].toLowerCase() === h.toLowerCase()); nomi[c] = uguale ? uguale[0] : 'el' + n + c; o.colori[nomi[c]] = h; }
      o.passi.push(['liv', (v?.[1] || id.split(':')[1]) + ' ' + n]); for (const q of L) { suiColori(q, c => nomi[c] || c); sposta(q, -x0, -y0); scala(q, w / w0); sposta(q, x, y); if (gira) ruota(q, op.rot, x + w / 2, y + h0 * w / w0 / 2); o.passi.push(q); } o.passi.push(['liv', ora]);
    } return o;
  }

  /* ---------- cercare ---------- */
  const VUOTE = new Set('il lo la i gli le un uno una di a da in con su per tra fra e o che del della dei delle degli al alla ai alle dal dalla nel nella sul sulla ore ed si non volantino serata incontro corso gita san santo santa sant'.split(' ')), radice = p => p.length < 4 ? p + '(?![a-z])' : p.length < 8 ? p.replace(/h?[aeio]{1,2}$/, '') + 'h?[aeiou]{0,2}(?![a-z])' : p.slice(0, -2), parole = s => [...new Set(piano(s).split(/[^\p{L}\d]+/u).filter(x => x.length > 2 && !VUOTE.has(x)).map(radice))];
  let indice; const voci = () => indice ||= MODELLI.map(m => ({ m, n: ' ' + piano(m.nome), k: ' ' + piano(PAROLE[m.id] || ''), i: ' ' + piano(m.idea) })), conf = (s, p) => new RegExp('(?<![a-z])' + p).test(s);
  function cerca(q, { area, formato, n = 12, soglia = 0 } = {}) {
    const V = voci(), P = parole(q || ''), peso = P.map(p => Math.log(V.length / (1 + V.filter(v => conf(v.n + v.k + v.i, p)).length)));
    return V.filter(v => (!area || v.m.area === area) && (!formato || v.m.formato === formato)).map(v => { let s = 0, c = 0; P.forEach((p, i) => { const x = Math.max(conf(v.k, p) ? 2.2 : 0, conf(v.n, p) ? 2 : 0, conf(v.i, p) ? 1 : 0); if (x) c++; s += x * peso[i]; }); return [s * (1 + c * .25) / (1 + Math.max(0, (POSTI[v.m.id] || 5) - 7) * .07), v.m]; }).filter(x => !P.length || x[0] > 0).sort((a, b) => b[0] - a[0]).filter((x, i, L) => x[0] >= L[0][0] * soglia).slice(0, n).map(([, m]) => ({ scena: m.id, nome: m.nome, idea: m.idea, formato: m.formato, area: m.area, ...(POSTI[m.id] ? { posti: POSTI[m.id] + (POSTI[m.id] === 1 ? ' posto' : ' posti') } : null) }));
  }
  /** prima i disegni a più colori, poi segni, icone dipinte, cartellini e ornati dei materiali */
  const ALTRI = ['segni', 'icone', 'cartellini', 'bande', 'cornici', 'motivi'];
  /** le prime parole di un oggetto lo dicono meglio delle ultime */
  const posto = (k, p) => { const L = piano(k || '').split(/\s+/), i = L.findIndex(w => conf(w, p)); return i < 0 ? 0 : (1 - i / L.length) * .8; };
  function cercaOggetti(q, n = 24) { const P = parole(q), T = [...OGGETTI, ...MATERIALI.tutte().filter(v => ALTRI.includes(v.g)).map(v => [v.id, v.n, v.w, v.h, '', v.k || '', 1])]; return T.map(o => { const t = ' ' + piano(o[1] + ' ' + (o[5] || '')); return [P.reduce((s, p) => s + (conf(' ' + piano(o[1]), p) ? /^icona:/.test(o[0]) ? 5 : 3 : conf(t, p) ? 1 + posto(o[5], p) : 0), 0) - (o[6] ? .5 : 0), o]; }).filter(x => x[0] > 0).sort((a, b) => b[0] - a[0]).slice(0, n).map(([, o]) => ({ oggetto: o[0], nome: o[1], largo: o[2], alto: o[3], ...(o[4] ? { bordo: o[4] } : null) })); }
  /** quando nessuna scena dice la notizia: gli oggetti trovati, ognuno in tre impianti */
  const ripiego = (q, n = 3) => cercaOggetti(q, 30).filter(o => !o.bordo).slice(0, n).map((o, i) => ({ oggetto: o.oggetto, nome: o.nome, proprio: /^(dg|fig|icona):/.test(o.oggetto) && parole(q).some(p => conf(' ' + piano(o.nome), p)), scene: (B => [0, 1, 2].map(k => B[(o.oggetto.length * 5 + i * 3 + k * (B.length > 7 ? 7 : 1)) % B.length].id + '/' + o.oggetto))(IMPIANTI.filter(m => IMPIANTI.ammesso(m, o.oggetto))) }));
  /** le stesse, in forma di scene fra cui scegliere */
  const conOggetto = (q, n) => ripiego(q, n).flatMap((o, i) => o.scene.slice(0, i < 2 ? 2 : 1).map(s => { const m = IMPIANTI.find(x => x.id === s.split('/')[0]); return { scena: s, nome: o.nome + ', ' + m.nome.toLowerCase(), idea: m.idea, formato: m.formato, area: 'im' }; })).slice(0, n);
  const impianti = () => IMPIANTI.map(m => ({ impianto: m.id, nome: m.nome, quando: m.idea, formato: m.formato }));
  /** la risposta alla ricerca, in parole: prima gli oggetti che si chiamano proprio come la richiesta, poi le scene pronte, poi gli altri oggetti */
  function trova(q, { area, formato } = {}) {
    const S = cerca(q, { area, formato, n: 8 }), R = ripiego(q, 4), riga = o => o.nome + ' → ' + o.scene.join('  '), A = R.filter(o => o.proprio), B = R.filter(o => !o.proprio), santo = A.some(o => /^icona:/.test(o.oggetto));
    return [A.length && 'Un disegno che dice proprio questo c’è: guarda prima questi, sono impianti e si usano come le scene.\n' + (santo ? 'Per la festa di un santo si usa solo la sua icona: una scena con l’icona di un altro è sbagliata.\n' : '') + A.map(riga).join('\n'),
      S.length && (A.length ? 'Scene già pronte, se una dice la notizia ancora meglio:\n' : 'Scene già pronte:\n') + S.map(x => Object.values(x).join(' · ')).join('\n'), B.length && 'Altri oggetti vicini, già messi in un impianto:\n' + B.map(riga).join('\n')].filter(Boolean).join('\n\n') || 'Niente con queste parole: provane altre, più semplici.';
  }
  return { posti, scena, componi, trova, ripiego, conOggetto, impianti, pezzo, espandi, cerca, cercaOggetti, nudo };
})();
