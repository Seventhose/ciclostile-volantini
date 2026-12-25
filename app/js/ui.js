/* Ciclostile · pezzi dell'interfaccia: elementi, simboli, campi, finestre. Solo DOM: mai innerHTML. */
'use strict';
const UI = (() => {
  const NS = 'http://www.w3.org/2000/svg', $ = (s, d = document) => d.querySelector(s);
  /** nuovo('p', {class, onclick, stile:{…}}, …figli); un valore true mette l'attributo, null e false lo saltano */
  function nuovo(tag, a = {}, ...figli) {
    const e = document.createElement(tag); let valore;
    for (const [k, v] of Object.entries(a)) {
      if (v == null || v === false) continue;
      if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (k === 'value') valore = v; else if (k === 'stile') { for (const [p, q] of Object.entries(v)) if (q != null) e.style.setProperty(p, q); } else e.setAttribute(k, v === true ? '' : v);
    }
    e.append(...figli.flat().filter(x => x != null && x !== false)); if (valore !== undefined) e.value = valore; return e;
  }
  const svgEl_ = (tag, a = {}, ...f) => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(a)) if (v != null) e.setAttribute(k, v); e.append(...f); return e; };
  const simbolo = n => svgEl_('svg', { class: 'simbolo', viewBox: '0 0 256 256', 'aria-hidden': 'true', focusable: 'false' }, svgEl_('path', { d: SIMBOLI[n] || SIMBOLI.cerchio }));
  const piano = s => String(s).normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
  const arro = (v, d = 2) => { const k = 10 ** d; return Math.round((+v || 0) * k) / k; };
  const presto = (f, ms = 60) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => f(...a), ms); }; };

  /* ---------- avvisi ---------- */
  let orologio; const avvisa = (testo, ms = 5000, azione) => {
    const a = $('#avviso'), t = String(testo); clearTimeout(orologio);
    a.replaceChildren(nuovo('span', { class: 'avviso__testo' }, t.length > 260 ? t.slice(0, 250).replace(/\s+\S*$/, '') + '…' : t), azione ? tasto(azione[0], () => { a.hidden = true; azione[1](); }, { tipo: 'chiaro' }) : ''); a.hidden = !t; if (ms) orologio = setTimeout(() => { a.hidden = true; }, ms);
  };

  /* ---------- pulsanti ---------- */
  const tasto = (testo, su, o = {}) => nuovo('button', { type: 'button', class: 'tasto' + (o.tipo ? ' tasto--' + o.tipo : '') + (testo ? '' : ' tasto--solo') + (o.classe ? ' ' + o.classe : ''), title: o.titolo, 'aria-label': testo ? o.voce : o.titolo, 'aria-pressed': o.premuto == null ? null : String(!!o.premuto), disabled: !!o.spento, id: o.id, onclick: su }, o.simbolo ? simbolo(o.simbolo) : null, testo ? nuovo('span', { class: 'tasto__testo' }, testo) : null);
  const segmenti = (nome, voci, valore, su) => { const g = nuovo('div', { class: 'segmenti', role: 'group', 'aria-label': nome }); for (const [v, t, s] of voci) { const b = nuovo('button', { type: 'button', class: 'segmenti__voce', title: t, 'aria-label': s ? t : null, 'aria-pressed': String(v === valore), onclick: () => { for (const x of g.children) x.setAttribute('aria-pressed', String(x === b)); su(v); } }, s ? simbolo(s) : t); g.append(b); } return g; };

  /* ---------- campi ---------- */
  const campo = (nome, dato, o = {}) => nuovo(o.gruppo ? 'div' : 'label', { class: 'campo' + (o.classe ? ' campo--' + o.classe : ''), role: o.gruppo ? 'group' : null, 'aria-label': o.gruppo ? nome : null }, nome ? nuovo('span', { class: 'campo__nome' }, nome) : null, dato);
  function numero(nome, v, su, { min, max, passo = .5, unita, dec = 2 } = {}) {
    const d = nuovo('input', { class: 'campo__dato', type: 'number', step: passo, min, max, inputmode: 'decimal', value: arro(v, dec) });
    d.addEventListener('input', () => { const n = parseFloat(d.value); if (isFinite(n) && !(n < min) && !(n > max)) su(n); }); return campo(nome, nuovo('span', { class: 'campo__riga' }, d, unita ? nuovo('span', { class: 'campo__unita', 'aria-hidden': 'true' }, unita) : null), { classe: 'numero' });
  }
  const cursore = (nome, v, su, { min = 0, max = 100, passo = 1, dice = x => x } = {}) => { const o = nuovo('output', { class: 'campo__letto' }, String(dice(v))), d = nuovo('input', { class: 'cursore', type: 'range', min, max, step: passo, value: v, 'aria-label': nome, oninput: () => { o.textContent = dice(+d.value); su(+d.value); } }); return nuovo('div', { class: 'campo campo--cursore' }, nuovo('span', { class: 'campo__nome' }, nome, o), d); };
  const scelta = (nome, valore, voci, su) => campo(nome, nuovo('select', { class: 'campo__dato', onchange: e => su(e.target.value), value: valore }, voci.map(v => Array.isArray(v[1]) ? nuovo('optgroup', { label: v[0] }, v[1].map(([k, n]) => nuovo('option', { value: k }, n))) : nuovo('option', { value: v[0] }, v[1]))));
  const testo = (nome, valore, su, o = {}) => campo(nome, nuovo(o.righe ? 'textarea' : 'input', { class: 'campo__dato', rows: o.righe, type: o.righe ? null : o.tipo || 'text', autocomplete: 'off', spellcheck: o.nudo ? 'false' : null, placeholder: o.esempio, maxlength: o.max, value: valore ?? '', oninput: e => su(e.target.value) }));
  const interruttore = (nome, v, su, nota) => { const d = nuovo('input', { class: 'interruttore__dato', type: 'checkbox', role: 'switch', onchange: () => su(d.checked) }); d.checked = !!v; return nuovo('label', { class: 'interruttore' }, nuovo('span', { class: 'interruttore__nome' }, nome, nota ? nuovo('small', { class: 'interruttore__nota' }, nota) : null), d); };

  /** colore scritto come nella ricetta: 'rosso', 'rosso/30', '#112233'. T = tavolozza del volantino, carta = nome del fondo */
  function colore(nome, valore, T, su, o = {}) {
    const [base, q] = String(valore || '').split('/'), vero = (n, t) => { try { const h = T[n] || n; return t ? mescola(h, T.carta, t / 100) : h; } catch { return '#888888'; } }, G = nuovo('div', { class: 'tinte' });
    const pallino = (v, h, t) => nuovo('button', { type: 'button', class: 'tinta', title: t, 'aria-label': t, 'aria-pressed': String(v === (valore || null)), stile: { '--tinta': h }, onclick: () => su(v) });
    if (o.nullo) G.append(nuovo('button', { type: 'button', class: 'tinta tinta--nulla', title: 'Nessuno', 'aria-label': 'Nessuno', 'aria-pressed': String(!valore), onclick: () => su(undefined) })); for (const [k, h] of Object.entries(T)) G.append(pallino(k, h, k));
    if (o.nuovo) G.append(nuovo('label', { class: 'tinta tinta--nuova', title: 'Aggiungi un colore' }, simbolo('piu'), nuovo('input', { class: 'tinta__campo', type: 'color', 'aria-label': 'Aggiungi un colore', value: vero(base || 'nero'), onchange: e => o.nuovo(e.target.value) })));
    const R = T[base] && base !== 'carta' ? nuovo('div', { class: 'tinte tinte--retini' }, [null, 80, 60, 40, 25, 12].map(t => pallino(t ? base + '/' + t : base, vero(base, t), base + (t ? ' al ' + t + '%' : ' pieno')))) : null;
    return campo(nome, nuovo('div', { class: 'campo__colori' }, G, R), { gruppo: 1 });
  }

  /* ---------- finestre e menu ---------- */
  function finestra(titolo, corpo, o = {}) {
    const d = nuovo('dialog', { class: 'finestra' + (o.larga ? ' finestra--larga' : ''), 'aria-label': titolo }); d.append(nuovo('header', { class: 'finestra__testa' }, nuovo('h2', { class: 'finestra__titolo' }, titolo), tasto('', () => d.close(), { simbolo: 'chiudi', titolo: 'Chiudi', tipo: 'nudo' })), nuovo('div', { class: 'finestra__corpo' }, corpo), o.piede ? nuovo('footer', { class: 'finestra__piede' }, o.piede(d)) : '');
    d.addEventListener('close', () => { d.remove(); o.chiusa?.(); }); d.addEventListener('pointerdown', e => { if (e.target === d) { const r = d.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close(); } }); document.body.append(d); d.showModal(); return d;
  }
  const chiedi = (titolo, testo, si, tipo = 'pieno') => new Promise(ok => { let r = false; finestra(titolo, [nuovo('p', {}, testo)], { chiusa: () => ok(r), piede: d => [tasto('Annulla', () => d.close()), tasto(si, () => { r = true; d.close(); }, { tipo })] }); });
  /** foglietto agganciato a un pulsante: si apre al clic, si chiude con Esc o cliccando fuori */
  function foglietto(ancora, corpo, classe = '') {
    $('.foglietto')?.remove(); const f = nuovo('div', { class: 'foglietto' + (classe ? ' foglietto--' + classe : ''), popover: 'auto' }, corpo); f.addEventListener('toggle', e => { if (e.newState === 'closed') f.remove(); }); document.body.append(f); f.showPopover();
    const a = ancora.getBoundingClientRect(), r = f.getBoundingClientRect(), x = Math.max(8, Math.min(innerWidth - r.width - 8, a.right - r.width > 8 && a.left + r.width > innerWidth - 8 ? a.right - r.width : a.left)), y = a.bottom + 8 + r.height > innerHeight - 8 && a.top - r.height - 8 > 8 ? a.top - r.height - 8 : Math.min(a.bottom + 8, Math.max(8, innerHeight - r.height - 8)); f.style.left = x + 'px'; f.style.top = y + 'px'; return f;
  }
  const chiudiFoglietto = () => $('.foglietto')?.hidePopover();
  const gruppo = (titolo, ...f) => nuovo('section', { class: 'gruppo' }, titolo ? nuovo('h3', { class: 'gruppo__titolo' }, titolo) : null, ...f);
  const fila = (...f) => nuovo('div', { class: 'fila' }, ...f);

  /** disegna solo ciò che entra nella vista */
  const attesa_ = []; let operai = 0; /* tre alla volta e mai più di 14 ms di fila: la pagina resta pronta ai clic anche su un computer lento */
  async function operaio() { operai++; let t = performance.now(); while (attesa_.length) { const e = attesa_.shift(), f = e.fai_; e.fai_ = null; if (!e.isConnected) { e.fai_ = f; vista.observe(e); continue; } try { await f?.(e); } catch (x) { console.warn(x); } if (performance.now() - t > 14) { await new Promise(r => setTimeout(r, 0)); t = performance.now(); } } operai--; }
  const vista = new IntersectionObserver(V => { for (const v of V) if (v.isIntersecting) { vista.unobserve(v.target); if (v.target.fai_) attesa_.push(v.target); } while (operai < 3 && attesa_.length > operai) operaio(); }, { rootMargin: '300px' });
  const pigro = (e, f) => { e.fai_ = f; vista.observe(e); return e; };
  function scarica(b, nome) { const u = URL.createObjectURL(b), a = nuovo('a', { href: u, download: nome }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000); avvisa('Scaricato: ' + nome + ' (' + (b.size > 1e6 ? (b.size / 1048576).toFixed(1).replace('.', ',') + ' MB' : Math.max(1, Math.round(b.size / 1024)) + ' KB') + ')'); }
  const copiaTesto = async t => { try { await navigator.clipboard.writeText(t); return true; } catch { const a = nuovo('textarea', { class: 'nascosto', value: t }); document.body.append(a); a.select(); const ok = document.execCommand('copy'); a.remove(); return ok; } };
  return { $, NS, nuovo, svgEl: svgEl_, simbolo, piano, arro, presto, avvisa, tasto, segmenti, campo, numero, cursore, scelta, testo, interruttore, colore, finestra, chiedi, foglietto, chiudiFoglietto, gruppo, fila, pigro, scarica, copiaTesto };
})();
