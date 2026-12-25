/* Ciclostile · la sezione Feste: si sceglie la festa, la lingua, l'anno e il calendario; ogni composizione si disegna sul momento, già con i dati della parrocchia */
'use strict';
const SEZIONEFESTE = (() => {
  const { nuovo, simbolo, piano, presto, segmenti, scelta, pigro, interruttore } = UI, { pref } = ARCHIVIO, stato = { cerca: '' };
  const mie = () => ({ gruppo: 'or', lingua: 'it', anno: 0, calendario: 'nuovo', miei: true, ...pref('feste') }), metti = o => pref('feste', { ...mie(), ...o });
  const opzioni = (P = mie()) => ({ anno: P.anno || undefined, calendario: P.calendario, dati: P.miei ? pref('dati') : {} }), lingua = P => FESTE.GRUPPI[P.gruppo].lingue.includes(P.lingua) ? P.lingua : 'it';
  /** l'indirizzo di un volantino di festa porta con sé lingua, anno e calendario: si può mandare o tenere fra i preferiti */
  const via = (m, l, P) => '#' + m.id + '/' + l + (P.anno ? '/' + P.anno : '') + (P.calendario === 'antico' ? '/antico' : '');
  function foglio(m, href, nome, dati) {
    const f = FORMATI[m.formato], posto = nuovo('span', { class: 'carta__foglio carta__foglio--vivo', stile: { aspectRatio: f.w + '/' + f.h } });
    return pigro(nuovo('a', { class: 'carta' + (f.w >= f.h ? ' carta--bassa' : ''), href, title: m.idea }, nuovo('span', { class: 'carta__posto' }, posto), nuovo('span', { class: 'carta__nome' }, nome), nuovo('span', { class: 'carta__dati' }, dati)), async () => {
      const F = await prepara(m), s = document.importNode(new DOMParser().parseFromString(svg(F), 'image/svg+xml').documentElement, true); s.setAttribute('aria-hidden', 'true'); s.removeAttribute('width'); s.removeAttribute('height'); posto.replaceChildren(s);
    });
  }
  function comandi(rifai, conCerca) {
    const P = mie(), or = P.gruppo === 'or', y = new Date().getFullYear();
    return nuovo('div', { class: 'feste__barra' },
      conCerca ? segmenti('Tradizione', [['or', 'Ortodosse'], ['vo', 'Rito antico']], P.gruppo, v => { metti({ gruppo: v }); rifai(); }) : null,
      conCerca ? nuovo('label', { class: 'cerca' }, simbolo('cerca'), nuovo('input', { class: 'cerca__dato', type: 'search', placeholder: 'Cerca una festa', 'aria-label': 'Cerca una festa', autocomplete: 'off', value: stato.cerca, oninput: presto(e => { stato.cerca = e.target.value; rifai(1); }, 120) })) : null,
      or ? scelta('Lingua', lingua(P), Object.entries(FESTE.LINGUE), v => { metti({ lingua: v }); rifai(); }) : null,
      scelta('Anno', String(P.anno || ''), [['', 'La prossima volta'], ...[0, 1, 2, 3].map(k => [String(y + k), String(y + k)])], v => { metti({ anno: +v || 0 }); rifai(); }),
      or ? scelta('Calendario', P.calendario, [['nuovo', 'Nuovo'], ['antico', 'Antico, 13 giorni dopo']], v => { metti({ calendario: v }); rifai(); }) : null,
      pref('dati').ente ? interruttore('Con i miei dati', P.miei, v => { metti({ miei: v }); rifai(); }) : null);
  }
  const testa = (t, n, prima) => nuovo('header', { class: 'pagina__testa' }, prima || null, nuovo('h2', { class: 'pagina__titolo' }, t), nuovo('p', { class: 'pagina__nota' }, n));
  function elenco() {
    const radice = nuovo('div', { class: 'pagina feste' }), corpo = nuovo('div', {}), barra = nuovo('div', {});
    const fogli = () => {
      const P = mie(), l = lingua(P), o = opzioni(P), V = FESTE.VARIANTI[P.gruppo], A5 = V.filter(v => v.formato === 'A5'), T = FESTE.TUTTE.filter(f => f.gruppo === P.gruppo), parole = piano(stato.cerca).split(/\s+/).filter(Boolean);
      const L = T.map((f, i) => ({ f, i, m: FESTE.quando(f, { ...o, lingua: l }).d })).filter(({ f }) => { const s = piano([f.id, f.nome, f.titolo, f.breve].flat().join(' ')); return parole.every(x => s.includes(x)); }).sort((a, b) => a.m - b.m), mesi = new Map();
      for (const x of L) { const k = new Intl.DateTimeFormat('it', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(x.m); if (!mesi.has(k)) mesi.set(k, []); mesi.get(k).push(x); }
      corpo.replaceChildren(...(L.length ? [...mesi].map(([k, X]) => nuovo('section', { class: 'campionario__gruppo' }, nuovo('h3', { class: 'campionario__titolo' }, k[0].toUpperCase() + k.slice(1)), nuovo('div', { class: 'carte' }, X.map(({ f, i, m }) => { const q = FESTE.modello(f, A5[i % A5.length], l, o); return foglio(q, '#festa/' + f.gruppo + '/' + f.id, FESTE.pacchetto(f, l, o).titolo, FESTE.dataIn(m, 'it').giorno); })))) : [nuovo('p', { class: 'vuoto' }, 'Nessuna festa con queste parole.')]));
    };
    const tutto = soloFogli => { if (!soloFogli) { const P = mie(), V = FESTE.VARIANTI[P.gruppo].length, n = FESTE.TUTTE.filter(f => f.gruppo === P.gruppo).length; barra.replaceChildren(testa(FESTE.GRUPPI[P.gruppo].n, n + ' feste, ' + V + ' composizioni per ciascuna' + (P.gruppo === 'or' ? ' in cinque lingue' : '') + '. Date e orari si calcolano da soli: controllali con il calendario della parrocchia prima di stampare.'), comandi(tutto, 1)); } fogli(); };
    tutto(); radice.append(barra, corpo); return [radice];
  }
  function festa(g, id) {
    const f = FESTE.TUTTE.find(x => x.gruppo === g && x.id === id); if (!f) return elenco(); metti({ gruppo: g }); const radice = nuovo('div', { class: 'pagina feste' });
    const tutto = () => {
      const P = mie(), l = lingua(P), o = opzioni(P), q = FESTE.pacchetto(f, l, o), T = FESTE.TUTTE.filter(x => x.gruppo === g).map(x => ({ x, d: FESTE.quando(x, { ...o, lingua: l }).d })).sort((a, b) => a.d - b.d), k = T.findIndex(t => t.x === f), v = n => { const t = T[(k + n + T.length) % T.length]; return nuovo('a', { class: 'tasto tasto--nudo', href: '#festa/' + g + '/' + t.x.id }, FESTE.pacchetto(t.x, l, o).breve); };
      radice.replaceChildren(testa(q.titolo, [q.data.piena, q.vecchia, q.grado, q.verso].filter(Boolean).join('. '), nuovo('a', { class: 'feste__su', href: '#feste' }, simbolo('sinistra'), 'Tutte le feste')), comandi(tutto, 0), nuovo('div', { class: 'carte' }, FESTE.VARIANTI[g].map(z => { const m = FESTE.modello(f, z, l, o); return foglio(m, via(m, l, P), z.nome, FORMATI[z.formato].n); })), nuovo('nav', { class: 'feste__vicine', 'aria-label': 'Altre feste' }, v(-1), v(1)));
    }; tutto(); return [radice];
  }
  const pagina = h => { const m = String(h || '').match(/^festa\/(or|vo)\/([a-z0-9-]+)$/); return m ? festa(m[1], m[2]) : elenco(); };
  /** da indirizzo a modello: #fo-natale-07/el/2027/antico */
  function trova(h) { const m = String(h).match(/^((?:fo|fv)-[a-z0-9-]+-\d\d)(?:\/(it|el|ro|uk|ru))?(?:\/(\d{4}))?(\/antico)?$/); if (!m) return null; const P = mie(), q = FESTE.trova(m[1], m[2] || 'it', { anno: +m[3] || undefined, calendario: m[4] ? 'antico' : 'nuovo', dati: P.miei ? pref('dati') : {} }); return q && { modello: q, torna: '#festa/' + (m[1][1] === 'o' ? 'or' : 'vo') + '/' + q.festa }; }
  const quante = () => FESTE.TUTTE.reduce((t, f) => { t[f.gruppo] += FESTE.VARIANTI[f.gruppo].length; return t; }, { or: 0, vo: 0 });
  /** alcune composizioni di una festa, per le altre pagine */
  const assaggio = (f, n) => { const P = mie(), o = opzioni(P), l = FESTE.GRUPPI[f.gruppo].lingue.includes(P.lingua) ? P.lingua : 'it', V = FESTE.VARIANTI[f.gruppo]; return V.filter(z => z.formato === 'A5' || z.formato === 'A4').slice(0, n).map(z => { const m = FESTE.modello(f, z, l, o); return foglio(m, via(m, l, P), z.nome, FORMATI[z.formato].n); }); };
  /** le prossime feste, dalla più vicina */
  function inArrivo(n) { const P = mie(), l = lingua(P), o = { ...opzioni(P), anno: undefined }, A5 = FESTE.VARIANTI[P.gruppo].filter(v => v.formato === 'A5'), H = new Date(), h = Date.UTC(H.getFullYear(), H.getMonth(), H.getDate()); return FESTE.TUTTE.filter(f => f.gruppo === P.gruppo).map((f, i) => ({ f, i, d: FESTE.quando(f, { ...o, lingua: l }).d })).filter(x => +x.d >= h).sort((a, b) => a.d - b.d).slice(0, n).map(({ f, i, d }) => foglio(FESTE.modello(f, A5[(i * 7) % A5.length], l, o), '#festa/' + f.gruppo + '/' + f.id, FESTE.pacchetto(f, l, o).titolo, FESTE.dataIn(d, 'it').giorno)); }
  return { pagina, trova, quante, assaggio, inArrivo };
})();
