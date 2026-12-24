/* Calendari · vetrina delle proposte */
'use strict';
(async () => {
  const C = CALENDARIO, { h } = C.aiuti, sala = document.getElementById('sala'), filtri = document.getElementById('filtri'), testa = document.getElementById('testa');
  await Promise.all(C.FILE_MODELLI.map(f => new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'modelli/' + f; s.async = false; s.onload = ok; s.onerror = no; document.head.append(s); })));
  const M = Object.values(C.MODELLI), VISTE = { '': 'Tutti', mese: 'Mese', giorno: 'Giorno', settimana: 'Settimana', anno: 'Anno', stagione: 'Tempi dell’anno' }, TRAD = { '': 'Ogni tradizione', greca: 'Greca', italiana: 'Italiana', rumena: 'Rumena', russa: 'Russa', ucraina: 'Ucraina', comune: 'Comune' };
  const stato = { vista: '', tradizione: '', lingua: 'it', stile: 'nuovo', largo: 'schermo' }, voce = (t, su, f) => h('button', { type: 'button', class: 'filtri__voce', 'aria-pressed': String(su), onclick: f }, t), gruppo = (nome, k, voci, dopo) => h('fieldset', { class: 'filtri__gruppo', 'aria-label': nome }, Object.entries(voci).map(([v, t]) => voce(t, stato[k] === v, e => { stato[k] = v; dopo(e); })));
  function galleria() {
    testa.hidden = filtri.hidden = false; document.title = 'Calendari ortodossi'; const usate = k => o => Object.fromEntries(Object.entries(o).filter(([v]) => !v || M.some(m => m[k] === v)));
    filtri.replaceChildren(gruppo('Durata', 'vista', usate('vista')(VISTE), galleria), gruppo('Tradizione', 'tradizione', usate('tradizione')(TRAD), galleria));
    const L = M.filter(m => (!stato.vista || m.vista === stato.vista) && (!stato.tradizione || m.tradizione === stato.tradizione));
    sala.replaceChildren(h('ul', { class: 'sala' }, L.map(m => h('li', {}, h('a', { class: 'opera', href: '#' + m.id }, h('img', { class: 'opera__foto', src: 'miniature/' + m.id + '.webp', alt: '', width: 560, height: 420, loading: 'lazy' }), h('h2', { class: 'opera__nome' }, m.nome), h('p', { class: 'opera__genere' }, VISTE[m.vista] + ', tradizione ' + TRAD[m.tradizione].toLowerCase()), h('p', { class: 'opera__idea' }, m.idea))))));
  }
  function scena(m) {
    testa.hidden = filtri.hidden = true; document.title = m.nome + ' · Calendari ortodossi'; const cal = h('calendario-ortodosso', { modello: m.id, lingua: stato.lingua, stile: stato.stile, data: C.iso(C.oggi()) }), palco = h('div', { class: 'scena__palco' }, cal), codice = h('code', { class: 'scena__codice' }), scelte = h('div', { class: 'scena__scelte' }), i = M.indexOf(m), prima = M[(i + M.length - 1) % M.length], dopo = M[(i + 1) % M.length];
    const rifai = () => { cal.setAttribute('lingua', stato.lingua); cal.setAttribute('stile', stato.stile); palco.classList.toggle('scena__palco--telefono', stato.largo === 'telefono'); codice.textContent = '<script src="calendari/' + 'calendario.js" defer></' + 'script>\n<calendario-ortodosso modello="' + m.id + '" lingua="' + stato.lingua + '" stile="' + stato.stile + '"></calendario-ortodosso>'; scelte.replaceChildren(gruppo('Lingua', 'lingua', C.LINGUE, rifai), gruppo('Calendario', 'stile', { nuovo: 'Stile nuovo', antico: 'Stile antico' }, rifai), gruppo('Larghezza', 'largo', { schermo: 'Schermo', telefono: 'Telefono' }, rifai)); }; rifai();
    sala.replaceChildren(h('article', { class: 'scena' }, h('div', { class: 'scena__barra' }, h('a', { class: 'scena__torna', href: '#' }, 'Tutte le proposte'), scelte), palco, h('div', { class: 'scena__nota' }, h('h2', { class: 'scena__nome' }, m.nome), h('p', {}, m.idea), h('p', {}, 'Per metterlo in una pagina:'), codice, h('nav', { class: 'scena__vicini', 'aria-label': 'Altre proposte' }, h('a', { class: 'scena__vicino', href: '#' + prima.id }, prima.nome), h('a', { class: 'scena__vicino', href: '#' + dopo.id }, dopo.nome))))); scrollTo(0, 0);
  }
  const vai = () => { const m = C.MODELLI[decodeURIComponent(location.hash.slice(1))]; m ? scena(m) : galleria(); }; addEventListener('hashchange', vai); vai();
})();
