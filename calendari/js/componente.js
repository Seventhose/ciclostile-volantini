/* Calendari · componente
   <calendario-ortodosso modello="minei" lingua="it" stile="nuovo" data="2026-12-25" fonte="https://…/wp-json/or-cel/v1" collegamento="https://…/giorno/{data}/">
   Ogni modello disegna con gli aiuti del contesto c. I testi entrano sempre come testo, mai come HTML. */
'use strict';
(() => {
  const C = CALENDARIO, qui = document.currentScript?.src || location.href, BASE = new URL(/\/js\/componente\.js/.test(qui) ? '..' : '.', qui).href, SVG = 'http://www.w3.org/2000/svg';
  const url = p => new URL(p, BASE).href, script = {};
  const carica = p => script[p] ||= new Promise((ok, no) => { const s = document.createElement('script'); s.src = url(p); s.onload = ok; s.onerror = () => { delete script[p]; s.remove(); no(new Error(p)); }; document.head.append(s); });
  /** carica tabelle e nomi della lingua, una volta sola */
  C.pronta = async l => { await carica('dati/base.js'); await carica('dati/giorni-' + l + '.js'); }; C.canti = l => carica('dati/inni-' + l + '.js').then(() => C.INNI[l] || {}); C.url = url;

  /* ---------- caratteri ---------- */
  const FAM = { garamond: ['Cal Garamond', { r: [400], i: [400, 'italic'], b: [700] }], display: ['Cal Display', { r: [400], i: [400, 'italic'], b: [700] }], alegreya: ['Cal Alegreya', { r: [400], b: [700] }], plex: ['Cal Testo', { r: [400], sb: [600] }] };
  const GAMME = { latino: 'U+20-17F,U+218-21B,U+2010-2027,U+2030-203A,U+2116,U+2190-2192,U+2212,U+2720,U+2626', greco: 'U+370-3FF,U+1F00-1FFF,U+2B9,U+2C8', cirillico: 'U+400-49F,U+4D9' }, messi = new Set();
  function carattere(k) { if (messi.has(k) || !FAM[k]) return; messi.add(k); const [nome, V] = FAM[k]; for (const v in V) for (const g in GAMME) document.fonts.add(new FontFace(nome, 'url("' + url('caratteri/' + k + '-' + v + '-' + g + '.woff2') + '") format("woff2")', { weight: String(V[v][0]), style: V[v][1] || 'normal', unicodeRange: GAMME[g], display: 'swap' })); }

  /* ---------- costruire nodi ---------- */
  function metti(e, p, figli, svg) {
    for (const [k, v] of Object.entries(p || {})) { if (v == null || v === false) continue; if (k === 'style') for (const [a, b] of Object.entries(v)) e.style.setProperty(a, b); else if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (k === 'class') e.setAttribute('class', v); else if (k === 'hidden' || k === 'inert' || k === 'disabled') e[k] = true; else e.setAttribute(k, v === true ? '' : v); }
    for (const f of figli.flat(9)) if (f != null && f !== false && f !== '') e.append(f.nodeType ? f : document.createTextNode(String(f))); return e;
  }
  const h = (t, p, ...f) => metti(document.createElement(t), p, f), s = (t, p, ...f) => metti(document.createElementNS(SVG, t), p, f);
  const freccia = v => s('svg', { viewBox: '0 0 24 24', width: 24, height: 24, 'aria-hidden': 'true', fill: 'none', stroke: 'currentColor', 'stroke-width': 1.6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, s('path', { d: v < 0 ? 'M14.5 5.5 8 12l6.5 6.5' : 'M9.5 5.5 16 12l-6.5 6.5' }));
  const foglia = new Map(), css = t => { if (!foglia.has(t)) { const f = new CSSStyleSheet(); f.replaceSync(t); foglia.set(t, f); } return foglia.get(t); };

  const COMUNE = ':host{display:block;container-type:inline-size;font-size:1rem;line-height:1.35;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:border-box}'
    + 'button{font:inherit;color:inherit;background:none;border:0;padding:0;margin:0;cursor:pointer;-webkit-tap-highlight-color:transparent}h2,h3,p,ol,ul,dl,dd,figure{margin:0;padding:0}ol,ul{list-style:none}img,svg{display:block}[hidden]{display:none!important}'
    + ':focus-visible{outline:3px solid var(--fuoco,currentColor);outline-offset:3px;border-radius:3px}.solo-voce{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}'
    + '.freccia{display:inline-grid;place-items:center;width:44px;height:44px;border-radius:50%}.freccia svg{width:26px;height:26px}.oggi{min-height:44px;padding:0 14px}'
    + '.tondo{background:#d8a842;position:relative;display:block;overflow:hidden;border-radius:50%;aspect-ratio:1}.tondo__foto{position:absolute;width:calc(100%*var(--z,1));height:auto;left:calc(50% - 100%*var(--z,1)*var(--cx,.5));top:calc(var(--py,50%) - 100%*var(--z,1)*var(--cy,.5));max-width:none}'
    + '@media (prefers-reduced-motion:no-preference){.cal{animation:cal-entra .45s ease-out both}}@keyframes cal-entra{from{opacity:0}to{opacity:1}}'
    + '.attesa{padding:3rem 1rem;text-align:center;font:1.125rem/1.4 "Cal Garamond","EB Garamond",Georgia,serif}'
    // scheda del giorno
    + '.scheda{--c:var(--scheda-carta,#fbf6ea);--i:var(--scheda-inchiostro,#2a211b);--a:var(--scheda-accento,#9b2318);--o:var(--scheda-oro,#b98a36);width:min(860px,calc(100vw - 24px));max-height:calc(100dvh - 24px);padding:0;border:0;color:var(--i);background:var(--c);font:1.125rem/1.45 "Cal Garamond","EB Garamond",Georgia,serif;box-shadow:0 30px 90px rgb(0 0 0/.55);overflow:auto;container-type:inline-size}.scheda::backdrop{background:rgb(12 9 7/.72)}'
    + '.scheda__corpo{display:grid;gap:0}.scheda__figura{position:relative;background:#d6a63f;overflow:hidden}.scheda__foto{width:100%;height:100%;object-fit:cover;aspect-ratio:1}.scheda__testo{padding:22px 22px 26px}.scheda__data{color:var(--a);font-size:1.125rem}.scheda__antica{opacity:.75;font-size:1rem}.scheda__nome{font:700 clamp(1.7rem,6cqi,2.5rem)/1.08 "Cal Garamond","EB Garamond",Georgia,serif;margin:.35em 0 .3em;text-wrap:balance}.scheda__altre{font-size:1.0625rem}.scheda__verso{margin:.9em 0;padding-left:.9em;border-left:3px solid var(--o);font-style:italic;font-size:1.25rem;line-height:1.35}'
    + '.scheda__fatti{display:flex;flex-wrap:wrap;gap:4px 18px;margin-top:.8em;padding-top:.7em;border-top:1px solid var(--o)}.scheda__fatti dt{display:inline;opacity:.7}.scheda__fatti dt::after{content:" "}.scheda__fatti dd{display:inline;font-weight:700}.scheda__sezione{font:700 1.1875rem/1.2 "Cal Garamond","EB Garamond",Georgia,serif;color:var(--a);margin:1.1em 0 .35em}.scheda__ufficio{display:grid;grid-template-columns:4.2em 1fr;gap:.2em .6em;padding:.35em 0;border-top:1px solid color-mix(in srgb,var(--o) 45%,transparent)}.scheda__ora{font-weight:700}.scheda__nota{font-size:1rem;opacity:.8}.scheda__inno{white-space:pre-line}'
    + '.scheda__tasti{position:sticky;top:0;z-index:2;display:flex;justify-content:space-between;align-items:center;padding:4px 6px;background:var(--c);border-bottom:1px solid color-mix(in srgb,var(--o) 45%,transparent)}.scheda__collega{display:inline-flex;align-items:center;min-height:44px;color:var(--a)}@container (min-width:620px){.scheda__corpo{grid-template-columns:minmax(0,5fr) minmax(0,6fr)}.scheda__testo{padding:30px 34px 34px}.scheda__foto{aspect-ratio:auto}}';

  const VISTE = { mese: ['prima', 'dopo'], giorno: ['primaG', 'dopoG'], settimana: ['primaS', 'dopoS'], anno: ['primaA', 'dopoA'], stagione: ['primaA', 'dopoA'] };
  class Calendario extends HTMLElement {
    static observedAttributes = ['modello', 'lingua', 'stile', 'data', 'fonte', 'collegamento'];
    #r = this.attachShadow({ mode: 'open' }); #palco = h('div', { class: 'palco' }); #n = null; #giro = 0; #vivi = []; #fonte = new Map(); #foglio = null;
    connectedCallback() { if (!this.#palco.isConnected) this.#r.append(this.#palco); this.disegna(); }
    disconnectedCallback() { this.#spegni(); }
    attributeChangedCallback(k, a, b) { if (a === b) return; if (k === 'data') this.#n = C.leggi(b); if (k === 'fonte') this.#fonte.clear(); if (this.isConnected) this.disegna(); }
    get lingua() { const l = this.getAttribute('lingua') || document.documentElement.lang.slice(0, 2); return C.LINGUE[l] ? l : 'it'; }
    get antico() { const v = this.getAttribute('stile'); return v === 'antico' || v !== 'nuovo' && this.lingua === 'ru'; }
    get giorno() { return this.#n ?? C.oggi(); }
    get modello() { return C.MODELLI[this.getAttribute('modello')]; }
    #spegni() { for (const f of this.#vivi.splice(0)) f(); }
    /** porta il calendario a un giorno; fuoco = rimette lì il cursore della tastiera */
    vai(n, fuoco) { if (n < C.num(1900, 1, 1) || n >= C.num(2100, 1, 1)) return; this.#n = n; this.disegna(fuoco); this.dispatchEvent(new CustomEvent('cambio', { detail: { data: C.iso(n) }, bubbles: true, composed: true })); }
    passa(v) { const c = C.civile(this.giorno), k = this.modello.vista; if (k === 'giorno') return this.vai(this.giorno + v); if (k === 'settimana') return this.vai(this.giorno + 7 * v); if (k !== 'mese') return this.vai(C.num(c.a + v, c.m, Math.min(c.g, 28))); const m = c.m - 1 + v, a = c.a + Math.floor(m / 12); this.vai(C.num(a, (m + 12) % 12 + 1, 1)); }
    async disegna(fuoco) {
      const m = this.modello, l = this.lingua, giro = ++this.#giro; if (!m) return; for (const k of ['garamond', ...(m.caratteri || [])]) carattere(k);
      this.#r.adoptedStyleSheets = [css(COMUNE), css(m.css || '')]; if (!this.#palco.firstChild) this.#palco.append(h('p', { class: 'attesa', role: 'status' }, C.parola('attesa', l)));
      try { await C.pronta(l); } catch { this.#palco.replaceChildren(h('p', { class: 'attesa', role: 'alert' }, C.parola('guasto', l))); return; }
      if (giro !== this.#giro) return; this.#spegni(); const c = this.#contesto(m, l), nodo = m.disegna(c); this.#palco.lang = l; this.#palco.replaceChildren(h('div', { class: 'cal', 'data-vista': m.vista, 'data-lingua': l, onkeydown: e => this.#tasti(e) }, nodo), h('p', { class: 'solo-voce', role: 'status' }, fuoco ? '' : c.titoloVista));
      const F = [...this.#r.querySelectorAll('[data-n]')], q = F.find(e => +e.dataset.n === this.giorno) || F.find(e => !e.disabled); if (q) q.tabIndex = 0; if (fuoco) q?.focus({ preventScroll: true }); for (const f of c.dopo) { const via = f(); if (typeof via === 'function') this.#vivi.push(via); } if (this.getAttribute('fonte')) this.#segna(c);
    }
    #tasti(e) { const t = e.target.closest?.('[data-n]'); if (!t || e.altKey || e.ctrlKey || e.metaKey) return; const d = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key]; if (!d) return; e.preventDefault(); const n = +t.dataset.n + d, q = this.#r.querySelector('.cal [data-n="' + n + '"]'); if (q) { t.tabIndex = -1; q.tabIndex = 0; q.focus(); } else this.vai(n, true); }
    #contesto(m, l) {
      const io = this, a = this.antico, n = this.giorno, c0 = C.civile(n), oggi = C.oggi(), dopo = [], pigro = f => { let v; return () => v ??= f(); }, moto = !matchMedia('(prefers-reduced-motion: reduce)').matches;
      const mese = pigro(() => C.mese(c0.a, c0.m, l, a, m.daDomenica)), settimana = pigro(() => C.settimana(n, l, a, m.daDomenica)), anno = pigro(() => C.anno(c0.a, l, a));
      const etichetta = d => [C.dataLunga(d.n, l), d.n === oggi && C.parola('oggi', l), d.nome, d.didascalia !== d.nome && d.didascalia, d.digiuno && d.digiunoNome].filter(Boolean).join('. ');
      const img = (id, taglio = 'piccola', p = {}) => { const lam = id.startsWith('lamina-'), dir = { piccola: 'piccole', grande: 'icone', sagoma: lam ? 'icone' : 'sagome', sagomina: lam ? 'piccole' : 'sagomine' }[taglio]; return h('img', { src: url('img/' + dir + '/' + encodeURIComponent(id) + '.webp'), alt: '', loading: 'lazy', decoding: 'async', draggable: 'false', ...p, class: (p.class || '') + (lam ? ' e-lamina' : '') }); };
      const c = {
        l, lingua: l, antico: a, n, oggi, dopo, moto, h, s, C, img, url, etichetta, titoloVista: '', get mese() { return mese(); }, get settimana() { return settimana(); }, get anno() { return anno(); }, a: c0.a, m: c0.m, giorno: k => C.giorno(k, l, a), d: C.giorno(n, l, a), pasqua: C.pasqua(c0.a), parola: k => C.parola(k, l), trama: k => 'url("' + url('img/trame/' + k + '.webp') + '")', file: p => url('img/' + p),
        /** icona tonda centrata sul volto */
        tondo(id, o = {}) { const t = C.ICONE[id] || ['scena'], uno = t[0] === 'santo' && t.length > 3, z = uno ? (o.testa || .37) / t[3] : o.zoom || 1.02; return h('span', { class: 'tondo ' + (o.class || '') }, img(id, o.taglio || (z > 1.2 && o.grande ? 'grande' : 'piccola'), { class: 'tondo__foto', style: { '--z': z.toFixed(3), '--cx': uno ? t[1] : .5, '--cy': uno ? t[2] : .5, '--py': uno ? o.py || '45%' : '50%' } })); },
        tipo: id => (C.ICONE[id] || ['scena'])[0], centro: id => (C.ICONE[id] || []).slice(1),
        /** bottone di un giorno: apre la scheda, si raggiunge con le frecce */
        casella(d, p = {}, ...f) { return h('button', { type: 'button', tabindex: -1, 'data-n': d.n, 'aria-label': etichetta(d), 'aria-current': d.n === oggi ? 'date' : null, 'data-oggi': d.n === oggi, 'data-domenica': d.domenica, 'data-rosso': d.rosso, 'data-grado': d.grado, 'data-digiuno': d.digiuno || null, 'data-passato': d.n < oggi, onclick: () => io.apri(d.n), ...p }, ...f); },
        frecce: (v, classe = '') => h('button', { type: 'button', class: 'freccia ' + classe, 'aria-label': C.parola((VISTE[m.vista] || VISTE.mese)[v < 0 ? 0 : 1], l), onclick: () => io.passa(v) }, freccia(v)),
        tastoOggi: (classe = '') => h('button', { type: 'button', class: 'oggi ' + classe, onclick: () => io.vai(oggi) }, C.parola('oggi', l)), vai: k => io.vai(k), apri: k => io.apri(k),
        /** luce di candela che segue il puntatore: scrive --lx e --ly sul nodo */
        luce(e) { if (!moto || !matchMedia('(hover: hover)').matches) return e; let q = 0; e.addEventListener('pointermove', v => { if (q) return; q = requestAnimationFrame(() => { q = 0; const r = e.getBoundingClientRect(); e.style.setProperty('--lx', ((v.clientX - r.left) / r.width * 100).toFixed(1) + '%'); e.style.setProperty('--ly', ((v.clientY - r.top) / r.height * 100).toFixed(1) + '%'); }); }); return e; },
        /** ornati come sfondo CSS ripetuto: colori di riserva uno, due, tre */
        fascia: (k, uno, due = uno, tre = due) => ornato(C.ORNATI?.fasce[k], uno, due, tre), motivo: (k, uno, due = uno, tre = due) => ornato(C.ORNATI?.motivi[k], uno, due, tre),
        segno(k, p = {}, uno = 'currentColor', due = uno, tre = due) { const g = C.ORNATI?.segni[k]; if (!g) throw new Error('segno non preparato: ' + k); return s('svg', { viewBox: '0 0 ' + g.w + ' ' + g.h, 'aria-hidden': 'true', ...p }, g.p.map(q => tratto(q, [uno, due, tre]))); },
      }; const cap = C.maiuscola; c.titoloVista = m.vista === 'mese' ? c.mese.Nome + ' ' + c0.a : m.vista === 'giorno' ? C.dataLunga(n, l) : String(c0.a); c.cap = cap; return c;
    }

    /* ---------- celebrazioni dal sito: dati esterni, usati solo come testo ---------- */
    async #celebrazioni(a, m) {
      const f = this.getAttribute('fonte'); if (!f) return null; const u = new URL(f.replace(/\/?$/, '/') + 'mese', location.href); if (u.protocol !== 'https:' && u.origin !== location.origin) throw new Error('fonte non sicura'); u.searchParams.set('anno', a); u.searchParams.set('mese', m); u.searchParams.set('stile', this.antico ? 'vecchio' : 'nuovo'); const k = u.href;
      if (!this.#fonte.has(k)) this.#fonte.set(k, fetch(u, { credentials: 'omit', headers: { Accept: 'application/json' } }).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).then(j => { const M = new Map(), t = x => typeof x === 'string' ? x.slice(0, 300) : ''; for (const g of Array.isArray(j?.giorni) ? j.giorni.slice(0, 62) : []) { const n = C.leggi(g?.data); if (n == null) continue; M.set(n, (Array.isArray(g.celebrazioni) ? g.celebrazioni.slice(0, 40) : []).map(q => ({ ora: t(q?.ora), titolo: t(q?.titolo) || t(q?.tipo_nome), luogo: t(q?.luogo), lingua: t(q?.lingua), nota: t(q?.nota), stato: t(q?.stato) })).filter(q => q.titolo)); } return M; }).catch(e => { this.#fonte.delete(k); throw e; }));
      return this.#fonte.get(k);
    }
    async #segna(c) { try { const M = await this.#celebrazioni(c.a, c.m); for (const e of this.#r.querySelectorAll('.cal [data-n]')) { const q = M?.get(+e.dataset.n); if (q?.length) e.dataset.celebrazioni = q.length; } } catch { /* la scheda del giorno lo dice */ } }

    /* ---------- scheda del giorno ---------- */
    apri(n) {
      const d = C.giorno(n, this.lingua, this.antico), ok = this.dispatchEvent(new CustomEvent('giorno', { detail: { data: d.iso, nome: d.nome, festa: d.festa?.id || null }, bubbles: true, composed: true, cancelable: true })); if (!ok) return;
      if (!this.#foglio) { this.#foglio = h('dialog', { class: 'scheda', onclick: e => { if (e.target === this.#foglio) this.#foglio.close(); }, onclose: () => { this.#r.querySelector('.cal [data-n="' + this.#foglio.dataset.giorno + '"]')?.focus(); } }); this.#r.append(this.#foglio); }
      const f = this.#foglio, st = getComputedStyle(this.#palco.querySelector('.cal > *') || this); for (const k of ['carta', 'inchiostro', 'accento', 'oro']) { const v = st.getPropertyValue('--scheda-' + k); if (v) f.style.setProperty('--scheda-' + k, v); }
      f.lang = this.lingua; f.dataset.giorno = n; f.setAttribute('aria-label', C.dataLunga(n, this.lingua)); f.replaceChildren(...this.#scheda(d)); if (!f.open) f.showModal(); f.scrollTop = 0;
    }
    #scheda(d) {
      const l = this.lingua, p = k => C.parola(k, l), id = d.icona || 'lamina-croce', e = d.eccl, corpo = h('div', { class: 'scheda__testo' }), giorni = v => h('button', { type: 'button', class: 'freccia', 'aria-label': p(v < 0 ? 'primaG' : 'dopoG'), onclick: () => this.apri(d.n + v) }, freccia(v));
      metti(corpo, null, [h('p', { class: 'scheda__data' }, C.dataLunga(d.n, l)), this.antico && h('p', { class: 'scheda__antica' }, e.g + ' ' + C.MESE[l][e.m - 1] + ', ' + p('giornoantico')), h('h2', { class: 'scheda__nome' }, d.festa?.nome || d.santo), d.festa && d.santo && d.santo !== d.nome && h('p', { class: 'scheda__altre' }, d.santo), d.altre.map(t => h('p', { class: 'scheda__altre' }, t)), d.festa?.verso && h('blockquote', { class: 'scheda__verso' }, d.festa.verso),
        h('dl', { class: 'scheda__fatti' }, d.tono > 0 && h('div', {}, h('dd', {}, d.tonoNome)), h('div', {}, h('dd', {}, d.digiunoNome)), d.tempoNome && h('div', {}, h('dd', {}, d.tempoNome)), d.dopoPentecoste && h('div', {}, h('dd', {}, d.dopoPentecoste)))]);
      const inno = h('div'), cel = h('div'); corpo.append(cel, inno); if (d.festa) C.canti(l).then(T => { if (T[d.festa.id] && inno.isConnected) inno.append(h('h3', { class: 'scheda__sezione' }, { it: 'Tropario', el: 'Απολυτίκιον', ro: 'Tropar', uk: 'Тропар', ru: 'Тропарь' }[l]), h('p', { class: 'scheda__inno' }, T[d.festa.id])); }, () => {});
      if (this.getAttribute('fonte')) this.#celebrazioni(d.a, d.m).then(M => { const Q = M?.get(d.n) || []; metti(cel, null, [h('h3', { class: 'scheda__sezione' }, p('celebrazioni')), Q.length ? h('ul', {}, Q.map(q => h('li', { class: 'scheda__ufficio' }, h('span', { class: 'scheda__ora' }, q.ora), h('span', {}, q.titolo, (q.luogo || q.nota || q.stato) && h('span', { class: 'scheda__nota' }, h('br'), [q.luogo, q.lingua, q.nota, q.stato].filter(Boolean).join(' · ')))))) : h('p', {}, p('nessuna'))]); }, () => cel.append(h('p', { role: 'status', class: 'scheda__nota' }, p('mancaFonte'))));
      const col = this.getAttribute('collegamento'); if (col) try { const u = new URL(col.replaceAll('{data}', d.iso), location.href); if (/^https?:$/.test(u.protocol)) corpo.append(h('a', { class: 'scheda__collega', href: u.href }, p('apri'))); } catch { /* indirizzo sbagliato: niente collegamento */ }
      return [h('div', { class: 'scheda__tasti' }, h('span', {}, giorni(-1), giorni(1)), h('button', { type: 'button', class: 'oggi', onclick: () => this.#foglio.close() }, p('chiudi'))), h('div', { class: 'scheda__corpo' }, h('figure', { class: 'scheda__figura' }, h('img', { class: 'scheda__foto', src: url('img/icone/' + encodeURIComponent(id) + '.webp'), alt: d.didascalia || d.nome, width: 512, height: 512 })), corpo)];
    }
  }
  const tratto = (q, K) => s('path', q.s ? { d: q.d, fill: 'none', stroke: K[q.s - 1], 'stroke-width': q.sp, 'stroke-linecap': q.tondo ? 'round' : null } : { d: q.d, fill: K[(q.f || 1) - 1], 'fill-rule': 'evenodd' });
  const cassa = new Map();
  function ornato(g, ...K) { if (!g) throw new Error('ornato non preparato'); const k = g.id + K.join(); if (!cassa.has(k)) { const v = s('svg', { viewBox: '0 0 ' + g.w + ' ' + g.h, width: g.w * 4, height: g.h * 4 }, g.p.map(q => tratto(q, K))); cassa.set(k, 'url("data:image/svg+xml,' + encodeURIComponent(new XMLSerializer().serializeToString(v)) + '")'); } return cassa.get(k); }
  C.aiuti = { h, s, carattere, freccia }; /* si accende quando tutto il file è letto: nel pacchetto per i siti i modelli stanno in fondo */ queueMicrotask(() => customElements.define('calendario-ortodosso', Calendario));
})();
