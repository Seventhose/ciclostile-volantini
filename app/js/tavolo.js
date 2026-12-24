/* Ciclostile · tavolo
   Il foglio aperto è una ricetta (vedi passi.js): ogni oggetto è un passo. Qui ci sono il disegno, la scelta e il trascinamento,
   le maniglie, la calamita, la scrittura sul foglio, la tastiera, annulla e ripeti. */
'use strict';
const TAVOLO = (() => {
  const { $, nuovo, svgEl: sv, simbolo, avvisa, tasto, presto } = UI, { c2, opz, metti, testi, stile } = PASSO;
  const S = { doc: null, F: null, id: null, da: null, sel: [], z: null, Z: 3, adatta: true, prima: [], dopo: [], ultima: '', quando: 0, gesto: 0, vivo: false, giro: 0, avvisi: [], box: new Map(), nodi: new Map(), scrive: null, toccato: false, spazio: false, appunti: null, salvato: true };
  const E = {}, ascolti = {}, su = (k, f) => (ascolti[k] ||= []).push(f), di = k => (ascolti[k] || []).forEach(f => f());
  const passo = i => S.doc.passi[i], vero = i => i >= 0 && passo(i) && passo(i)[0] !== 'liv', oggetti = () => S.doc.passi.flatMap((p, i) => p[0] === 'liv' || p[0] === 'fondo' ? [] : [i]), fermo = i => !!opz(passo(i)).fermo;
  const copia = x => JSON.parse(JSON.stringify(x)), sangue = () => ARCHIVIO.pref('sangue') ? SANGUE : 0;

  /* ---------- disegno: si rifà solo ciò che è cambiato, così le immagini non sfarfallano ---------- */
  const cifra = s => { let a = 5381; for (let i = 0; i < s.length; i++) a = a * 33 ^ s.charCodeAt(i); return (a >>> 0).toString(36); };
  function dipingi(F) {
    const vecchi = S.nodi, nuovi = new Map(), conta = new Map(), fila = [], manca = [];
    for (const l of F.livelli) for (const e of l.el) {
      const m = e.t === 'i' && e.M ? cifra(inStringa(e.M)) : '', s = e.t === 'i' ? null : svgEl(e, 0), k = s ? s.replace(/ data-t="\d+"/, '') : 'i|' + e.src + '|' + [e.x, e.y, e.w, e.h].map(N) + '|' + m, n = conta.get(k) || 0, K = k + '#' + n; conta.set(k, n + 1);
      const g = vecchi.get(K); if (!g) manca.push([fila.length, s || svgEl(e, m || '0')]); fila.push([K, g, e]);
    }
    if (manca.length) { const d = new DOMParser().parseFromString('<svg xmlns="' + UI.NS + '">' + manca.map(q => '<g>' + q[1] + '</g>').join('') + '</svg>', 'image/svg+xml').documentElement; [...d.children].forEach((g, j) => { fila[manca[j][0]][1] = document.importNode(g, true); }); }
    let qui = E.disegno.firstChild; for (const [K, g, e] of fila) { nuovi.set(K, g); if (e.q != null) g.setAttribute('data-q', e.q); else g.removeAttribute('data-q'); if (e.z != null) g.setAttribute('data-z', e.z); else g.removeAttribute('data-z'); g.removeAttribute('transform'); if (g === qui) qui = qui.nextSibling; else E.disegno.insertBefore(g, qui); }
    while (qui) { const x = qui.nextSibling; qui.remove(); qui = x; } S.nodi = nuovi; if (S.scrive) nascondi_(S.scrive);
  }
  async function disegna() {
    const n = ++S.giro; let F; try { F = await prepara(daRicetta(S.doc)); await document.fonts.ready; } catch (e) { if (n !== S.giro) return true; avvisa('Non riesco a disegnare: ' + e.message); return false; }
    if (n !== S.giro || !S.doc) return true; S.F = F; S.box = PASSO.scatole(F); dipingi(F); if (!S.vivo) inquadra(); cornici(); di('disegno'); controlli_(); return true;
  }
  const controlli_ = presto(() => { if (!S.F) return; S.avvisi = controlla(S.F); di('avvisi'); }, 220);
  let rinvio = 0; const fraPoco = () => { if (!rinvio) rinvio = requestAnimationFrame(() => { rinvio = 0; disegna(); }); };

  /* ---------- cambiamenti, annulla e ripeti ---------- */
  const foto = () => ({ d: JSON.stringify(S.doc), s: [...S.sel], z: S.z });
  /** ogni modifica passa di qui. La stessa chiave entro un secondo conta come una modifica sola */
  function cambia(chiave, f) {
    const ora = Date.now(), prima = foto(); if (f(S.doc) === false) return false; const unita = chiave && chiave === S.ultima && (S.vivo || ora - S.quando < 1100); if (!unita) { S.prima.push(prima); if (S.prima.length > 150) S.prima.shift(); }
    S.dopo.length = 0; S.ultima = chiave || ''; S.quando = ora; S.toccato = true; S.salvato = false; if (S.vivo) fraPoco(); else disegna().then(bene => { if (!bene) annulla(); }); salva(); di('storia'); return true;
  }
  function torna(da, a) { const f = da.pop(); if (!f) return; fineScrittura(); a.push(foto()); S.doc = JSON.parse(f.d); S.sel = f.s.filter(vero); S.z = f.z; S.ultima = ''; S.toccato = true; disegna(); salva(); di('scelta'); di('storia'); }
  const annulla = () => torna(S.prima, S.dopo), ripeti = () => torna(S.dopo, S.prima);

  /* ---------- lavori ---------- */
  const daBlob = b => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = no; r.readAsDataURL(b); });
  const miniatura = async F => daBlob(new Blob([await fai(F, 'jpg', { dpi: Math.round(300 / Math.max(F.w, F.h) * 25.4) })], { type: 'image/jpeg' }));
  async function registra() {
    if (!S.toccato || !S.doc) return; const doc = copia(S.doc), id = S.id ||= ARCHIVIO.nuovoId(); doc.immagini = FOTO.bagaglio(S.doc); if (location.hash !== '#lavoro/' + id) history.replaceState(null, '', '#lavoro/' + id);
    try { await ARCHIVIO.metti({ id, nome: doc.nome, area: doc.area, formato: doc.formato, da: S.da, quando: Date.now(), mini: await miniatura(S.F), doc }); if (S.id === id) { S.salvato = true; di('storia'); } } catch { avvisa('Il browser non riesce a conservare questo lavoro: usa «Salva una copia».'); }
  }
  const salva = presto(registra, 900);
  /** documento modificabile da un modello del campionario */
  async function documento(m) { const R = await ricettaDi(m); R.passi = PASSO.ordina(R.passi); if (R.lingue) { const F = await prepara(daRicetta(R)), it = []; for (const t of F.testi) it[t.i] = t.testo; R.lingue = { it, ...R.lingue }; R.lingua = 'it'; } return R; }
  async function apri(doc, o = {}) {
    await chiudi(); FOTO.accogli(doc.immagini); delete doc.immagini; doc.passi = PASSO.ordina(doc.passi); Object.assign(S, { doc, id: o.id || null, da: o.da || null, sel: [], z: null, prima: [], dopo: [], ultima: '', toccato: !!o.toccato, salvato: true, adatta: true, nodi: new Map(), avvisi: [] }); E.disegno.replaceChildren(); E.sopra.replaceChildren();
    const bene = await disegna(); di('scelta'); di('storia'); di('apri'); if (o.toccato) salva(); return bene;
  }
  async function chiudi() { fineScrittura(); if (S.doc && S.toccato && !S.salvato) await registra(); S.doc = S.F = null; S.sel = []; S.box = new Map(); }

  /* ---------- grandezza del foglio ---------- */
  function inquadra() {
    if (!S.F) return; const s = sangue(), W = S.F.w + 2 * s, H = S.F.h + 2 * s; if (S.adatta) { const m = E.piano.clientWidth < 700 ? 28 : 84; S.Z = Math.max(.5, Math.min((E.piano.clientWidth - m) / W, (E.piano.clientHeight - m) / H)); }
    E.disegno.setAttribute('viewBox', [-s, -s, W, H].join(' ')); E.foglio.style.width = W * S.Z + 'px'; E.foglio.style.height = H * S.Z + 'px'; E.foglio.classList.toggle('vivo--sangue', !!s); di('zoom');
  }
  function zoom(k, ev) { const v = typeof k === 'number' ? k : k === 'vero' ? 96 / 25.4 : null, r = E.disegno.getBoundingClientRect(), p = E.piano.getBoundingClientRect(), cx = ev ? ev.clientX : p.left + p.width / 2, cy = ev ? ev.clientY : p.top + p.height / 2, u = (cx - r.left) / r.width, t = (cy - r.top) / r.height; S.adatta = v == null; if (v) S.Z = Math.max(.4, Math.min(40, v)); inquadra(); cornici(); if (v) { const q = E.disegno.getBoundingClientRect(); E.piano.scrollLeft += q.left + u * q.width - cx; E.piano.scrollTop += q.top + t * q.height - cy; } }
  const mm = ev => { const r = E.disegno.getBoundingClientRect(), s = sangue(); return [(ev.clientX - r.left) / S.Z - s, (ev.clientY - r.top) / S.Z - s]; };

  /* ---------- scelta ---------- */
  const compagni = i => { const g = opz(passo(i)).gr; return g == null ? [i] : S.doc.passi.flatMap((p, j) => p[0] !== 'liv' && opz(p).gr === g ? [j] : []); };
  function scegli(L, z = null) { fineScrittura(); const n = [...new Set(L)].filter(vero).sort((a, b) => a - b); if (n.join() === S.sel.join() && z === S.z) return; S.sel = n; S.z = n.length === 1 ? z : null; S.ultima = ''; cornici(); di('scelta'); }
  const unione = L => { const B = L.map(i => S.box.get(i)).filter(Boolean); if (!B.length) return null; const x = Math.min(...B.map(b => b[0])), y = Math.min(...B.map(b => b[1])); return [x, y, Math.max(...B.map(b => b[0] + b[2])) - x, Math.max(...B.map(b => b[1] + b[3])) - y]; };
  /** che cosa c'è sotto il puntatore: prima i testi (basta il loro riquadro), poi le forme dipinte */
  function sotto(ev) {
    const [x, y] = mm(ev), T = [], buono = i => vero(i) && passo(i)[0] !== 'fondo' && !fermo(i); for (const [k, b] of S.box) if (typeof k === 'number' && buono(k) && PASSO.TESTUALI.includes(passo(k)[0]) && x > b[0] - 1 && x < b[0] + b[2] + 1 && y > b[1] - 1 && y < b[1] + b[3] + 1) T.push(k);
    T.sort((a, b) => S.box.get(a)[2] * S.box.get(a)[3] - S.box.get(b)[2] * S.box.get(b)[3]); const D = document.elementsFromPoint(ev.clientX, ev.clientY).map(e => e.closest?.('[data-q]')).filter(Boolean).map(g => +g.dataset.q).filter(buono);
    for (const [k, b] of S.box) if (typeof k === 'number' && buono(k) && passo(k)[0] === 'l' && !D.includes(k)) { const [, a, c, d, e] = passo(k), L = Math.hypot(d - a, e - c) || 1, t = Math.max(0, Math.min(1, ((x - a) * (d - a) + (y - c) * (e - c)) / L / L)); if (Math.hypot(x - a - t * (d - a), y - c - t * (e - c)) < 5 / S.Z) D.unshift(k); }
    const V = [...new Set([...T, ...D])]; if (ev.altKey && S.sel.length === 1) return V[(V.indexOf(S.sel[0]) + 1) % V.length]; return V[0];
  }
  const bloccoSotto = (i, ev) => { const [x, y] = mm(ev); let r = null, m = 1e9; for (const [k, b] of S.box) if (typeof k === 'string' && k.startsWith(i + ':') && x > b[0] - 2 && x < b[0] + b[2] + 2) { const d = Math.max(b[1] - y, y - b[1] - b[3], 0); if (d < m) { m = d; r = +k.split(':')[1]; } } return r; };

  /* ---------- cornici, maniglie e guide sopra il foglio ---------- */
  const posa = (e, b) => { const s = sangue(); Object.assign(e.style, { left: (b[0] + s) * S.Z + 'px', top: (b[1] + s) * S.Z + 'px', width: b[2] * S.Z + 'px', height: b[3] * S.Z + 'px' }); return e; };
  const VERSI = { no: [0, 0], n: [.5, 0], ne: [1, 0], e: [1, .5], se: [1, 1], s: [.5, 1], so: [0, 1], o: [0, .5] };
  const lati = p => { const k = p[0], g = (opz(p).rot || 0) % 180; if (k === 'l' || k === 'lungo') return []; const a = ['no', 'ne', 'se', 'so']; return PASSO.LIBERI.includes(k) && !g ? Object.keys(VERSI) : PASSO.TESTUALI.includes(k) && k !== 'arcoTesto' && !g ? [...a, 'e', 'o'] : a; };
  function cornici(diretto) {
    if (!S.F) return; const K = [], s = sangue(), linea = (v, q, c = '') => { const e = nuovo('div', { class: 'guida guida--' + v + c }); e.style[v === 'v' ? 'left' : 'top'] = (q + s) * S.Z + 'px'; return e; };
    if (s) K.push(posa(nuovo('div', { class: 'taglio' }), [0, 0, S.F.w, S.F.h])); for (const x of FORMATI[S.doc.formato]?.pieghe || []) K.push(linea('v', x, ' guida--piega')); if (ARCHIVIO.pref('griglia')) { const g = posa(nuovo('div', { class: 'griglia' }), [0, 0, S.F.w, S.F.h]); g.style.backgroundSize = 10 * S.Z + 'px ' + 10 * S.Z + 'px'; K.push(g); }
    for (const [v, q] of S.guide || []) K.push(linea(v, q)); if (S.lazo) K.push(posa(nuovo('div', { class: 'lazo' }), S.lazo));
    const U = diretto || unione(S.sel); if (U && !S.scrive) {
      if (!diretto && S.sel.length > 1) for (const i of S.sel) if (S.box.get(i)) K.push(posa(nuovo('div', { class: 'telaio telaio--uno' }), S.box.get(i))); const uno = S.sel.length === 1 ? passo(S.sel[0]) : null, t = posa(nuovo('div', { class: 'telaio' + (S.sel.some(fermo) ? ' telaio--fermo' : '') }), U); K.push(t);
      if (uno && S.z != null && S.box.get(S.sel[0] + ':' + S.z) && !diretto) K.push(posa(nuovo('div', { class: 'telaio telaio--blocco' }), S.box.get(S.sel[0] + ':' + S.z)));
      if (!S.sel.some(fermo)) {
        for (const m of uno ? lati(uno) : ['no', 'ne', 'se', 'so']) { const h = nuovo('span', { class: 'maniglia maniglia--' + m, 'data-m': m }); h.style.left = VERSI[m][0] * 100 + '%'; h.style.top = VERSI[m][1] * 100 + '%'; t.append(h); }
        if (uno && PASSO.GIRANO.includes(uno[0])) t.append(nuovo('span', { class: 'maniglia maniglia--gira', 'data-m': 'gira', title: 'Ruota' }, simbolo('gira'))); if (uno && (uno[0] === 'l' || uno[0] === 'lungo')) for (const m of ['1', '2']) { const h = nuovo('span', { class: 'maniglia maniglia--capo', 'data-m': m }), a = uno[m === '1' ? 1 : 3], b = uno[m === '1' ? 2 : 4]; h.style.left = (a - U[0]) * S.Z + 'px'; h.style.top = (b - U[1]) * S.Z + 'px'; t.append(h); }
      }
      if (!S.vivo) K.push(barretta(U));
    }
    E.sopra.replaceChildren(...K, ...(S.scrive ? [S.scrive.a] : []));
  }
  function barretta(U) {
    const i = S.sel[0], p = passo(i), uno = S.sel.length === 1, V = [], b = (s, t, f, o) => V.push(tasto('', f, { simbolo: s, titolo: t, tipo: 'nudo', ...o }));
    if (S.sel.some(fermo)) b('sblocca', 'Sblocca', () => blocca(false)); else { if (uno && testi(p).length) b('penna', 'Scrivi (Invio)', () => scriviQui(i, S.z ?? testi(p)[0].z)); if (uno && p[0] === 'img') b('immagini', 'Cambia immagine', () => di('immagine')); if (S.sel.length > 1) b(gruppoUnico() ? 'separa' : 'gruppo', gruppoUnico() ? 'Separa (Ctrl+Maiusc+G)' : 'Raggruppa (Ctrl+G)', () => gruppoUnico() ? sciogli() : raggruppa()); b('copia', 'Duplica (Ctrl+D)', duplica); b('su', 'Porta avanti (Ctrl+])', () => ordine(1)); b('inGiu', 'Porta dietro (Ctrl+[)', () => ordine(-1)); b('blocca', 'Blocca (Ctrl+L)', () => blocca(true)); b('elimina', 'Elimina (Canc)', elimina); }
    const e = nuovo('div', { class: 'barretta', role: 'toolbar', 'aria-label': 'Azioni sull’oggetto' }, V), s = sangue(), largo = V.length * 38 + 10, W = (S.F.w + 2 * s) * S.Z, x = Math.max(-30, Math.min(W + 30 - largo, (U[0] + U[2] / 2 + s) * S.Z - largo / 2)), alto = (U[1] + s) * S.Z; e.style.left = x + 'px'; e.style.top = (alto > 46 ? alto - 54 : Math.min((U[1] + U[3] + s) * S.Z + (uno && PASSO.GIRANO.includes(p[0]) ? 44 : 14), (S.F.h + 2 * s) * S.Z - 46)) + 'px'; return e;
  }

  /* ---------- gesti ---------- */
  function gesto(ev, muove, fine) {
    const x0 = ev.clientX, y0 = ev.clientY, id = ev.pointerId; let mosso = false; try { E.piano.setPointerCapture(id); } catch {}
    const m = e => { if (e.pointerId !== id || !mosso && Math.hypot(e.clientX - x0, e.clientY - y0) < 3) return; if (!mosso) { mosso = S.vivo = true; S.gesto++; } muove(e, (e.clientX - x0) / S.Z, (e.clientY - y0) / S.Z); };
    const f = e => { if (e.pointerId !== id) return; E.piano.removeEventListener('pointermove', m); E.piano.removeEventListener('pointerup', f); E.piano.removeEventListener('pointercancel', f); S.vivo = false; S.guide = S.lazo = null; fine(mosso, e); cornici(); };
    E.piano.addEventListener('pointermove', m); E.piano.addEventListener('pointerup', f); E.piano.addEventListener('pointercancel', f);
  }
  /** righe a cui la calamita aggancia: bordi, mezzerie, margini e gli altri oggetti */
  function righe() { const { w, h } = S.F, X = new Set([0, w / 2, w, 10, w - 10]), Y = new Set([0, h / 2, h, 10, h - 10]); for (const [k, b] of S.box) if (typeof k === 'number' && !S.sel.includes(k) && passo(k)[0] !== 'fondo' && passo(k)[0] !== 'motivo') { X.add(b[0]).add(b[0] + b[2] / 2).add(b[0] + b[2]); Y.add(b[1]).add(b[1] + b[3] / 2).add(b[1] + b[3]); } if (ARCHIVIO.pref('griglia')) { for (let i = 10; i < w; i += 10) X.add(i); for (let i = 10; i < h; i += 10) Y.add(i); } S.righe = [[...X], [...Y]]; }
  const attira = (V, asse, ev) => { if (!ARCHIVIO.pref('calamita') || ev.ctrlKey || ev.metaKey) return [0, null]; let m = 6 / S.Z, g = null, d = 0; for (const r of S.righe[asse]) for (const v of V) if (Math.abs(r - v) < m) { m = Math.abs(r - v); d = r - v; g = r; } return [d, g]; };
  const nodiDi = L => { const s = new Set(L.map(String)); return [...E.disegno.children].filter(g => s.has(g.dataset.q)); };

  function giu(ev) {
    if (!S.F || ev.target.closest('.barretta, .scrivi')) return; if (ev.button === 1 || S.spazio && ev.button === 0) { ev.preventDefault(); const l = E.piano.scrollLeft, t = E.piano.scrollTop, x = ev.clientX, y = ev.clientY; return gesto(ev, e => { E.piano.scrollLeft = l - e.clientX + x; E.piano.scrollTop = t - e.clientY + y; }, () => {}); }
    if (ev.button !== 0) return; if (document.activeElement !== E.piano) E.piano.focus({ preventScroll: true }); if (S.scrive) fineScrittura(); const m = ev.target.closest('.maniglia'); if (m) { ev.preventDefault(); return presa(ev, m.dataset.m); }
    const q = sotto(ev); if (q == null) { const [x, y] = mm(ev), prima = ev.shiftKey ? [...S.sel] : []; if (!ev.shiftKey) scegli([]); return gesto(ev, (e, dx, dy) => { S.lazo = [Math.min(x, x + dx), Math.min(y, y + dy), Math.abs(dx), Math.abs(dy)]; const [a, b, w, h] = S.lazo; S.sel = [...new Set([...prima, ...oggetti().filter(i => { const c = S.box.get(i); return c && !fermo(i) && c[0] >= a && c[1] >= b && c[0] + c[2] <= a + w && c[1] + c[3] <= b + h; })])]; cornici(); }, fatto => { if (fatto) di('scelta'); }); }
    const gia = S.sel.includes(q), G = ev.altKey ? [q] : compagni(q); if (ev.shiftKey) return scegli(gia ? S.sel.filter(i => !G.includes(i)) : [...S.sel, ...G]); const z0 = S.z; if (!gia) scegli(G);
    muoviTutti(ev, mosso => { if (mosso || !gia) return; if (S.sel.length > 1) scegli([q]); else if (PASSO.aBlocchi(passo(q))) { const z = bloccoSotto(q, ev); if (z !== z0) scegli([q], z); } });
  }
  function muoviTutti(ev, fine) {
    if (S.sel.some(fermo)) return; const U = unione(S.sel); if (!U) return; righe(); let nodi = nodiDi(S.sel), dx = 0, dy = 0, doppio = false;
    gesto(ev, (e, a, b) => {
      if (e.altKey && !doppio) doppio = true; if (e.shiftKey) { if (Math.abs(a) > Math.abs(b)) b = 0; else a = 0; } const [mx, gx] = attira([U[0] + a, U[0] + U[2] / 2 + a, U[0] + U[2] + a], 0, e), [my, gy] = attira([U[1] + b, U[1] + U[3] / 2 + b, U[1] + U[3] + b], 1, e); dx = a + mx; dy = b + my;
      S.guide = [...(gx != null ? [['v', gx]] : []), ...(gy != null ? [['o', gy]] : [])]; for (const n of nodi) n.setAttribute('transform', 'translate(' + N(dx) + ' ' + N(dy) + ')'); cornici([U[0] + dx, U[1] + dy, U[2], U[3]]);
    }, mosso => { for (const n of nodi) n.removeAttribute('transform'); if (mosso && (dx || dy)) { if (doppio) duplica(dx, dy); else cambia('', () => { for (const i of S.sel) PASSO.sposta(passo(i), dx, dy); }); } fine?.(mosso); });
  }
  function presa(ev, m) {
    const U = unione(S.sel), i = S.sel[0], base = S.sel.map(j => copia(passo(j))), F0 = S.F, chiave = 'presa' + ++S.gesto, rimetti = () => S.sel.forEach((j, n) => { S.doc.passi[j] = copia(base[n]); }); if (!U) return; righe();
    if (m === 'gira') { const c = [U[0] + U[2] / 2, U[1] + U[3] / 2], a0 = opz(base[0]).rot || 0, ang = e => { const [x, y] = mm(e); return Math.atan2(y - c[1], x - c[0]) * 180 / Math.PI; }, p0 = ang(ev); return gesto(ev, e => { let g = a0 + ang(e) - p0; const t = e.shiftKey ? 15 : 45, v = Math.round(g / t) * t; if (e.shiftKey || Math.abs(g - v) < 2.5) g = v; cambia(chiave, () => { rimetti(); PASSO.gira(passo(i), g, F0, i); }); }, () => disegna()); }
    if (m === '1' || m === '2') { const k = m === '1' ? 1 : 3; return gesto(ev, (e, dx, dy) => { let x = base[0][k] + dx, y = base[0][k + 1] + dy; const [mx, gx] = attira([x], 0, e), [my, gy] = attira([y], 1, e), ox = base[0][k === 1 ? 3 : 1], oy = base[0][k === 1 ? 4 : 2]; x += mx; y += my; if (e.shiftKey) { if (Math.abs(x - ox) > Math.abs(y - oy)) y = oy; else x = ox; } S.guide = [...(gx != null ? [['v', gx]] : []), ...(gy != null ? [['o', gy]] : [])]; cambia(chiave, () => { passo(i)[k] = c2(x); passo(i)[k + 1] = c2(y); }); }, () => disegna()); }
    const [vx, vy] = VERSI[m], angolo = m.length === 2;
    if (angolo) { const ax = U[0] + U[2] * (1 - vx), ay = U[1] + U[3] * (1 - vy), wx = U[2] * (vx ? 1 : -1), wy = U[3] * (vy ? 1 : -1), L = wx * wx + wy * wy || 1, nodi = nodiDi(S.sel); let k = 1; return gesto(ev, (e, dx, dy) => { k = Math.max(.04, Math.min(25, ((wx + dx) * wx + (wy + dy) * wy) / L)); const [mx, gx] = attira([ax + wx * k], 0, e), [my, gy] = attira([ay + wy * k], 1, e); S.guide = []; if (gx != null && Math.abs(wx) > 2) { k = (wx * k + mx) / wx; S.guide = [['v', gx]]; } else if (gy != null && Math.abs(wy) > 2) { k = (wy * k + my) / wy; S.guide = [['o', gy]]; } for (const n of nodi) n.setAttribute('transform', 'translate(' + N(ax * (1 - k)) + ' ' + N(ay * (1 - k)) + ') scale(' + k + ')'); cornici([Math.min(ax, ax + wx * k), Math.min(ay, ay + wy * k), Math.abs(wx * k), Math.abs(wy * k)]); }, mosso => { for (const n of nodi) n.removeAttribute('transform'); if (mosso) cambia('', () => { for (const j of S.sel) PASSO.scala(passo(j), k, ax, ay); }); }); }
    const testo = PASSO.TESTUALI.includes(base[0][0]), B = testo ? [base[0][1], U[1], base[0][3], U[3]] : PASSO.cassa(base[0]);
    gesto(ev, (e, dx, dy) => { let [x, y, w, h] = B; if (m === 'e') { const [d, g] = attira([x + w + dx], 0, e); w += dx + d; S.guide = g != null ? [['v', g]] : []; } if (m === 'o') { const [d, g] = attira([x + dx], 0, e); x += dx + d; w -= dx + d; S.guide = g != null ? [['v', g]] : []; } if (m === 's') { const [d, g] = attira([y + h + dy], 1, e); h += dy + d; S.guide = g != null ? [['o', g]] : []; } if (m === 'n') { const [d, g] = attira([y + dy], 1, e); y += dy + d; h -= dy + d; S.guide = g != null ? [['o', g]] : []; } cambia(chiave, () => { rimetti(); const p = passo(i); if (testo) { p[1] = c2(m === 'o' ? Math.min(x, B[0] + B[2] - 6) : x); p[3] = c2(Math.max(6, w)); } else PASSO.allarga(p, x, y, w, h); }); }, () => disegna());
  }

  /* ---------- scrivere sul foglio ---------- */
  const elTesto = (i, z) => PASSO.elementi(S.F).find(e => e.q === i && (e.z ?? null) === (z ?? null) && e.t === 't');
  const nascondi_ = s => { for (const g of E.disegno.children) g.classList.toggle('sotto-penna', !!s && +g.dataset.q === s.i && (g.dataset.z ?? null) === (s.z == null ? null : String(s.z))); };
  function scriviQui(i, z = null) {
    fineScrittura(); const p = passo(i), T = p && testi(p); if (!T?.length || fermo(i)) return; if (PASSO.aBlocchi(p) && !T.some(t => t.z === z)) z = T[0].z; S.sel = [i]; S.z = z; if (p[0] === 'arcoTesto') { di('scelta'); cornici(); return di('scrivi'); }
    const t = T.find(t => (t.z ?? null) === (z ?? null)), a = nuovo('textarea', { class: 'scrivi', spellcheck: 'false', 'aria-label': 'Testo sul foglio', value: t.testo, oninput: () => { cambia('testo:' + i + ':' + z, () => PASSO.scrivi(passo(i), z, a.value)); cresci(); }, onkeydown: e => { e.stopPropagation(); if (e.key === 'Escape') { e.preventDefault(); fineScrittura(); E.piano.focus(); } else if ((e.ctrlKey || e.metaKey) && /^[biz]$/i.test(e.key)) { e.preventDefault(); if (e.key.toLowerCase() === 'z') { fineScrittura(); annulla(); } else avvolgi(e.key.toLowerCase() === 'b' ? '*' : '_'); } }, onblur: () => setTimeout(() => { if (S.scrive?.a === a && !document.activeElement?.closest?.('.ispettore, .foglietto') && document.hasFocus()) fineScrittura(); }, 120) });
    const cresci = () => { a.style.height = 'auto'; a.style.height = a.scrollHeight + 'px'; }; S.scrive = { i, z, a, cresci }; vestiPenna(); nascondi_(S.scrive); cornici(); di('scelta'); a.focus({ preventScroll: true }); a.select(); cresci();
  }
  function vestiPenna() {
    const { i, z, a } = S.scrive || {}; if (!a) return; const e = elTesto(i, z); if (!e) return; const f = e.par[0][0].f, v = voceFont(f), c = e.c * PT * S.Z, il = e.il * PT * S.Z, s = sangue(), asc = v.asc / v.upm, desc = v.desc / v.upm, cima = e.y0 * S.Z - ((il - (asc + desc) * c) / 2 + asc * c);
    Object.assign(a.style, { left: (e.x + s) * S.Z + 'px', top: cima + s * S.Z + 'px', width: Math.max(e.w, 8) * S.Z + 'px', fontFamily: '"c-' + f + '"', fontSize: c + 'px', lineHeight: il + 'px', letterSpacing: (e.sp || 0) / 1000 * c + 'px', color: e.col, textAlign: { l: 'left', c: 'center', r: 'right', j: 'justify' }[e.al], textTransform: stile(passo(i), z).mai ? 'uppercase' : 'none', whiteSpace: e.unico ? 'pre' : 'pre-wrap', transformOrigin: '0 ' + (e.y * S.Z - cima) + 'px', transform: e.rot ? 'rotate(' + e.rot + 'deg)' : '' });
  }
  su('disegno', () => { if (S.scrive) { vestiPenna(); S.scrive.cresci(); } });
  function fineScrittura() { if (!S.scrive) return; const { i, z, a } = S.scrive; S.scrive = null; nascondi_(null); a.remove(); if (S.doc && !a.value.trim() && vero(i) && !PASSO.aBlocchi(passo(i))) { S.sel = [i]; elimina(); } else cornici(); }
  /** mette i segni di grassetto, corsivo o colore attorno alle parole scelte (o a tutto il testo) */
  function avvolgi(s, chiudi_ = s) { const a = S.scrive?.a || $('.ispettore .campo--testo textarea'); if (!a) return; let [x, y] = [a.selectionStart, a.selectionEnd]; if (x === y) [x, y] = [0, a.value.length]; const d = a.value.slice(x, y), gia = d.startsWith(s) && d.endsWith(chiudi_) && d.length > s.length + chiudi_.length; a.setRangeText(gia ? d.slice(s.length, d.length - chiudi_.length) : s + d + chiudi_, x, y, 'select'); a.dispatchEvent(new Event('input', { bubbles: true })); a.focus(); }

  /* ---------- comandi ---------- */
  const rifai = (refs, z = null) => { S.sel = refs.map(p => S.doc.passi.indexOf(p)).filter(i => i >= 0).sort((a, b) => a - b); S.z = z; };
  const nuovoGruppo = () => 'g' + (1 + Math.max(0, ...S.doc.passi.map(p => +String(opz(p).gr ?? '').slice(1) || 0)));
  const gruppoUnico = () => S.sel.length > 1 && S.sel.every(i => opz(passo(i)).gr != null && opz(passo(i)).gr === opz(passo(S.sel[0])).gr);
  const raggruppa = () => S.sel.length > 1 && cambia('', () => { const g = nuovoGruppo(); for (const i of S.sel) metti(passo(i), 'gr', g); }) && di('scelta'), sciogli = () => cambia('', () => { for (const i of S.sel) metti(passo(i), 'gr', undefined); }) && di('scelta');
  function elimina() { const L = S.sel.filter(i => !fermo(i)); if (!L.length) return; cambia('', d => { d.passi = PASSO.ordina(d.passi.filter((_, i) => !L.includes(i))); S.sel = []; S.z = null; }); di('scelta'); }
  function duplica(dx = 5, dy = 5) { if (typeof dx !== 'number') dx = dy = 5; if (!S.sel.length) return; cambia('', d => { const G = {}, n = []; for (const i of [...S.sel].reverse()) { const p = copia(passo(i)), g = opz(p).gr; if (g != null) metti(p, 'gr', G[g] ||= nuovoGruppo() + '0'); PASSO.sposta(p, dx, dy); d.passi.splice(i + 1, 0, p); n.push(p); } rifai(n); }); di('scelta'); }
  const copiaScelti = () => { if (S.sel.length) S.appunti = S.sel.map(i => ({ p: copia(passo(i)), t: PASSO.livelloDi(S.doc.passi, i) })); };
  function incolla() { if (!S.appunti) return; const n = S.appunti.map(({ p, t }) => { p = copia(p); PASSO.sposta(p, 5, 5); PASSO.suiColori(p, c => Object.hasOwn(S.doc.colori, c) || c[0] === '#' ? c : 'nero'); return [t, p]; }); inserisci(n); }
  /** n = elenco di [livello, passo]; ogni passo entra in cima al suo livello, che si crea se manca */
  function inserisci(n, dopo) { cambia('', d => { for (const [t, p] of n) { let f = d.passi.findIndex(q => q[0] === 'liv' && q[1] === t); if (f < 0) { const T = d.passi.findIndex(q => q[0] === 'liv' && q[1] === 'Testi'); f = t === 'Testi' || T < 0 ? d.passi.length : t === 'Fondo' ? 0 : T; d.passi.splice(f, 0, ['liv', t]); } let g = f + 1; while (g < d.passi.length && d.passi[g][0] !== 'liv') g++; d.passi.splice(g, 0, p); } dopo?.(d); d.passi = PASSO.ordina(d.passi); rifai(n.map(q => q[1])); }); di('scelta'); }
  /** aggiunge oggetti nuovi al centro della parte visibile (o dove indicato) e li sceglie. Testi in cima, il resto fra gli elementi */
  function aggiungi(passi, o = {}) {
    if (!S.F) return; const L = passi.map(copia), g = L.length > 1 && !o.sciolti ? nuovoGruppo() : null; if (g) for (const p of L) metti(p, 'gr', g); const coppie = L.map(p => [o.livello || (PASSO.TESTUALI.includes(p[0]) ? 'Testi' : 'Elementi'), p]);
    if (o.posto === 'fermo') return inserisci(coppie, o.dopo); prepara({ foglio: { w: S.F.w, h: S.F.h }, colori: S.doc.colori, formato: S.doc.formato, fn: p => L.forEach((q, i) => { p.passo = i; p[q[0]](...q.slice(1)); }) }).then(F => { const B = [...PASSO.scatole(F)].filter(q => typeof q[0] === 'number').map(q => q[1]); if (B.length) { const x = Math.min(...B.map(b => b[0])), y = Math.min(...B.map(b => b[1])), X = Math.max(...B.map(b => b[0] + b[2])), Y = Math.max(...B.map(b => b[1] + b[3])), c = o.centro || centroVisto(); for (const p of L) PASSO.sposta(p, c2(c[0] - (x + X) / 2), c2(c[1] - (y + Y) / 2)); } inserisci(coppie, o.dopo); if (o.scrivi && S.sel.length === 1) setTimeout(() => scriviQui(S.sel[0], S.z), 80); }).catch(e => avvisa('Non riesco ad aggiungerlo: ' + e.message));
  }
  const centroVisto = () => { const f = E.disegno.getBoundingClientRect(), p = E.piano.getBoundingClientRect(), s = sangue(), x = (Math.max(f.left, p.left) + Math.min(f.right, p.right)) / 2, y = (Math.max(f.top, p.top) + Math.min(f.bottom, p.bottom)) / 2; return [(x - f.left) / S.Z - s, (y - f.top) / S.Z - s]; };
  /** avanti o dietro di un posto; con tutto=true fino in cima o in fondo al livello */
  function ordine(v, tutto) { const refs = S.sel.map(passo); cambia('', d => { let mosso = false; for (const p of v > 0 ? [...refs].reverse() : refs) { for (;;) { const P = d.passi, i = P.indexOf(p), j = i + v, q = P[j]; if (!q || q[0] === 'fondo' || refs.includes(q)) break; if (q[0] === 'liv') { const altro = v > 0 ? q[1] : P.slice(0, j).findLast(x => x[0] === 'liv')?.[1]; if (tutto || altro == null || altro === 'Testi' || PASSO.livelloDi(P, i) === 'Testi') break; P.splice(i, 1); P.splice(j, 0, p); mosso = true; break; } P.splice(i, 1); P.splice(j, 0, p); mosso = true; if (!tutto) break; } } d.passi = PASSO.ordina(d.passi); rifai(refs, S.z); return mosso; }); di('scelta'); }
  const segna = (k, si, L = S.sel) => { cambia('', () => { for (const i of L) metti(passo(i), k, si ? 1 : undefined); }); di('scelta'); }, blocca = (si, L) => segna('fermo', si, L), nascondi = (si, L) => segna('via', si, L);
  const unita = () => { const V = new Map(); for (const i of S.sel) { const g = opz(passo(i)).gr ?? 's' + i; V.set(g, [...(V.get(g) || []), i]); } return [...V.values()].map(L => ({ L, b: unione(L) })).filter(u => u.b); };
  function allinea(lato) { const V = unita(), solo = V.length < 2, m = solo && V[0]?.L.every(i => PASSO.TESTUALI.includes(passo(i)[0])) ? 8 : 0, U = solo ? [m, m, S.F.w - 2 * m, S.F.h - 2 * m] : unione(S.sel), [a, k] = { sinistra: [0, 0], centro: [0, .5], destra: [0, 1], alto: [1, 0], mezzo: [1, .5], basso: [1, 1] }[lato]; cambia('', () => { for (const { L, b } of V) { const d = U[a] + U[a + 2] * k - b[a] - b[a + 2] * k; for (const i of L) PASSO.sposta(passo(i), a ? 0 : d, a ? d : 0); } }); }
  function distribuisci(a) { const V = unita().sort((p, q) => p.b[a] - q.b[a]); if (V.length < 3) return avvisa('Per distribuire servono almeno tre oggetti.'); const s = (V.at(-1).b[a] + V.at(-1).b[a + 2] - V[0].b[a] - V.reduce((t, v) => t + v.b[a + 2], 0)) / (V.length - 1); let x = V[0].b[a]; cambia('', () => { for (const { L, b } of V) { for (const i of L) PASSO.sposta(passo(i), a ? 0 : x - b[a], a ? x - b[a] : 0); x += b[a + 2] + s; } }); }
  function separaColonna() { const i = S.sel[0], n = PASSO.separa(passo(i), i, S.F); cambia('', d => { d.passi.splice(i, 1, ...n); rifai(n); }); di('scelta'); }
  /** cambia lingua: ogni testo ancora uguale all'originale passa alla traduzione; quelli riscritti a mano restano */
  const traduci = a => cambia('', d => { const L = d.lingue, M_ = new Map(); for (const v of Object.values(L)) v.forEach((t, i) => { if (t && !M_.has(t)) M_.set(t, i); }); for (const p of d.passi) for (const t of testi(p)) { const i = M_.get(t.testo); if (i != null && (L[a]?.[i] || L.it[i])) PASSO.scrivi(p, t.z, L[a]?.[i] || L.it[i]); } d.lingua = a; });

  /* ---------- tastiera ---------- */
  function tasti(e) {
    if (!S.doc || $('dialog[open]') || $('#officina')?.hidden) return; const t = e.target, scrivo = t.closest?.('input, textarea, select, [contenteditable]'), c = e.ctrlKey || e.metaKey, k = e.key.toLowerCase(), fai_ = f => { e.preventDefault(); f(); };
    if (c && k === 'z' && !(scrivo && t.type !== 'range' && t.type !== 'color')) return fai_(e.shiftKey ? ripeti : annulla); if (c && k === 'y' && !scrivo) return fai_(ripeti); if (c && k === 's') return fai_(() => di('copia')); if (scrivo) return;
    if (e.key === ' ' && !t.closest?.('button, summary')) { e.preventDefault(); S.spazio = true; E.piano.classList.add('piano--mano'); return; }
    if (c) { const T = { d: duplica, c: copiaScelti, x: () => { copiaScelti(); elimina(); }, a: () => scegli(oggetti().filter(i => !fermo(i))), g: e.shiftKey ? sciogli : raggruppa, l: () => blocca(!S.sel.every(fermo)), ']': () => ordine(1, e.shiftKey), '[': () => ordine(-1, e.shiftKey), '+': () => zoom(S.Z * 1.25), '=': () => zoom(S.Z * 1.25), '-': () => zoom(S.Z / 1.25), '0': () => zoom(null), '1': () => zoom('vero') }; if (T[k]) fai_(T[k]); return; }
    if (e.key === 'Escape') { if (S.sel.length) fai_(() => scegli([])); return; } if (!S.sel.length || t.closest?.('button, summary, [role=tab]')) return;
    if (e.key === 'Delete' || e.key === 'Backspace') return fai_(elimina); if (e.key === 'Enter' && S.sel.length === 1 && testi(passo(S.sel[0])).length) return fai_(() => scriviQui(S.sel[0], S.z)); const q = e.shiftKey ? 5 : .5, f = { ArrowLeft: [-q, 0], ArrowRight: [q, 0], ArrowUp: [0, -q], ArrowDown: [0, q] }[e.key]; if (f) fai_(() => cambia('frecce', () => { for (const i of S.sel) if (!fermo(i)) PASSO.sposta(passo(i), ...f); }));
  }
  async function accogliFile(F, centro) { for (const f of F) if (/^image\//.test(f.type)) try { const k = await FOTO.daFile(f), i = ICONE[k], w = Math.min(S.F.w * .5, S.F.h * .5 * i.w / i.h); aggiungi([['img', k, 0, 0, c2(w), c2(w * i.h / i.w), { n: i.n }]], { centro }); } catch (e) { avvisa(e.message); } }

  function monta(dove) {
    E.disegno = sv('svg', { class: 'vivo__disegno', role: 'img', 'aria-label': 'Volantino' }); E.sopra = nuovo('div', { class: 'vivo__sopra' }); E.foglio = nuovo('div', { class: 'vivo' }, E.disegno, E.sopra); E.piano = nuovo('div', { class: 'piano', tabindex: '0', role: 'region', 'aria-label': 'Foglio di lavoro' }, E.foglio); dove.append(E.piano);
    E.piano.addEventListener('pointerdown', giu); E.piano.addEventListener('dblclick', e => { if (e.target.closest('.barretta, .scrivi, .maniglia')) return; const q = sotto(e); if (q == null) return; if (testi(passo(q)).length) scriviQui(q, PASSO.aBlocchi(passo(q)) ? bloccoSotto(q, e) : null); else if (passo(q)[0] === 'img') { scegli([q]); di('immagine'); } else scegli([q]); });
    E.piano.addEventListener('wheel', e => { if (!e.ctrlKey && !e.metaKey) return; e.preventDefault(); zoom(S.Z * Math.exp(-e.deltaY * .0022), e); }, { passive: false }); new ResizeObserver(() => { if (S.F) { inquadra(); cornici(); } }).observe(E.piano);
    addEventListener('keydown', tasti); addEventListener('keyup', e => { if (e.key === ' ') { S.spazio = false; E.piano.classList.remove('piano--mano'); } }); addEventListener('beforeunload', e => { if (S.doc && S.toccato && !S.salvato) { registra(); e.preventDefault(); } });
    E.piano.addEventListener('dragover', e => { if ([...e.dataTransfer.types].includes('Files')) { e.preventDefault(); E.piano.classList.add('piano--accoglie'); } }); E.piano.addEventListener('dragleave', () => E.piano.classList.remove('piano--accoglie')); E.piano.addEventListener('drop', e => { e.preventDefault(); E.piano.classList.remove('piano--accoglie'); if (S.F) accogliFile(e.dataTransfer.files, mm(e)); });
    addEventListener('paste', e => { if (!S.doc || $('#officina')?.hidden || e.target.closest?.('input, textarea')) return; if (e.clipboardData?.files.length) accogliFile(e.clipboardData.files); else incolla(); });
  }
  return { S, su, di, monta, apri, chiudi, documento, disegna, cambia, annulla, ripeti, scegli, passo, oggetti, compagni, fermo, unione, scriviQui, fineScrittura, avvolgi, elimina, duplica, aggiungi, inserisci, ordine, blocca, nascondi, raggruppa, sciogli, gruppoUnico, allinea, distribuisci, separaColonna, traduci, zoom, inquadra, cornici, accogliFile, registra, copia, elTesto };
})();
