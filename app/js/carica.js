/* Ciclostile · partenza
   La prima pagina si apre con poco: volantini, disegni, oggetti, feste e manuale arrivano subito dopo, mentre l'utente guarda già. Chi ne ha bisogno aspetta CARICA.resto(). */
'use strict';
const CARICA = (() => {
  const RESTO = ['materiali/segni', 'js/impianti', 'materiali/disegni1', 'materiali/disegni2', 'materiali/disegni3', 'materiali/disegni4', 'materiali/disegni5', 'materiali/disegni6', 'materiali/oggetti', 'materiali/parole', 'materiali/testi', 'materiali/sfondi', 'materiali/cartellini', 'feste/feste-or', 'feste/feste-vo', 'feste/disegni', 'feste/disegni-vo', 'feste/varianti-or', 'feste/varianti-or2', 'feste/varianti-vo', 'js/manuale'];
  const uno = nome => new Promise((ok, no) => { const s = document.createElement('script'); s.src = nome + '.js'; s.async = false; s.onload = ok; s.onerror = () => no(new Error('manca il file ' + nome + '.js nella cartella dell’app')); document.head.append(s); });
  let tutto; const stato = { fatto: false };
  /** carica una volta sola, nell'ordine scritto sopra */
  const resto = () => tutto ||= Promise.all([...FILE_MODELLI.map(k => 'modelli/' + k), ...RESTO].map(uno)).then(() => { stato.fatto = true; });
  return { resto, stato };
})();
