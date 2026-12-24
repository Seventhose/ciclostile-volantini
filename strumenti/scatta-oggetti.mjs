// node scatta-oggetti.mjs uscita.jpg [da] [quanti] [colonne] → tavola degli oggetti, col codice sotto
// node scatta-oggetti.mjs uscita.jpg disegni 1 [colonne] [id id…] → i disegni di app/materiali/disegni1.js anche prima di rifare l'indice, con gli avvisi
import { apri } from './chrome.mjs'; import { fileURLToPath } from 'node:url'; import { dirname } from 'node:path';
/** gira nella pagina del banco */
async function tavola(da, n, col, solo) {
  if (da === 'disegni') { OGGETTI.length = 0; for (const m of DISEGNI) if (!solo.length || solo.includes(m.id.slice(3))) { const F = await prepara(m), S = F.livelli.flatMap(l => l.el).filter(e => e.n !== 'Fondo').map(e => scatola(e.P || [['M', 0, 0]])); OGGETTI.push(['dg:' + m.id.slice(3), m.nome, Math.max(...S.map(s => s[0] + s[2])) - Math.min(...S.map(s => s[0])), Math.max(...S.map(s => s[1] + s[3])) - Math.min(...S.map(s => s[1])), '', m.k]); } da = 0; n = 999; }
  const g = document.createElement('div'); g.style.cssText = 'display:grid;grid-template-columns:repeat(' + col + ',1fr);gap:6px;width:1800px;padding:6px;font:11px sans-serif;background:#fff'; document.body.replaceChildren(g); const E = [];
  for (const o of OGGETTI.slice(da, da + n)) try {
    const z = await ELEMENTI.pezzo(o[0]), r = await ELEMENTI.espandi({ formato: 'A5', colori: z.colori, passi: [['el', o[0], 2, 2, 96 * Math.min(1, o[2] / o[3]), { originali: 1 }]] }), F = await prepara(daRicetta(r)); F.w = F.h = 100;
    const d = document.createElement('div'), i = document.createElement('div'); i.style.background = z.colori.carta; i.innerHTML = svg(F).replace('width="100mm" height="100mm"', 'width="100%" style="display:block"'); d.append(i, o[0].slice(0, 24)); g.append(d);
  } catch (e) { E.push(o[0] + ' ' + e.message); }
  return { E, h: document.body.scrollHeight };
}
const [file, da = 0, n = 150, col = 15, ...solo] = process.argv.slice(2), b = await apri('file://' + dirname(fileURLToPath(import.meta.url)) + '/banco.html'); try {
  const { E, h } = await b.valuta('(' + tavola + ')(' + [da === 'disegni' ? '"disegni"' : +da, +n, +col, JSON.stringify(solo)] + ')'); if (E.length) console.log(E.join('\n')); await b.scatta(file, 1812, h);
} finally { await b.chiudi(); }
