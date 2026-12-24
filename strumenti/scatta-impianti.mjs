// node scatta-impianti.mjs uscita.jpg [da] [quanti] [colonne] → tavola degli impianti, ognuno con un oggetto, e gli avvisi del controllo
import { apri } from './chrome.mjs'; import { fileURLToPath } from 'node:url'; import { dirname } from 'node:path';
/** gira nella pagina del banco */
async function tavola(da, n, col) {
  const g = document.createElement('div'); g.style.cssText = 'display:grid;grid-template-columns:repeat(' + col + ',1fr);gap:10px;width:1800px;padding:8px;font:13px sans-serif;background:#999'; document.body.replaceChildren(g); const E = [], B = OGGETTI.filter(o => !o[4] && /^dg:/.test(o[0])), I = MATERIALI.tutte().filter(v => v.g === 'icone' && v.p).map(v => [v.id]);
  for (const [i, m] of IMPIANTI.slice(da, da + n).entries()) { const L = (m.icona ? I : B).filter(o => IMPIANTI.ammesso(m, o[0])), id = m.id + '/' + L[(i * 53 + da * 7 + 5) % L.length][0]; try { const F = (await ELEMENTI.posti(id)).F; for (const a of controlla(F)) E.push(id + ': ' + a); const d = document.createElement('div'); d.innerHTML = svg(F).replace(/width="[\d.]+mm" height="[\d.]+mm"/, 'width="100%" style="display:block"'); d.append(id); g.append(d); } catch (e) { E.push(id + ' ' + e.message); } }
  return { E, h: document.body.scrollHeight };
}
const [file, da = 0, n = 99, col = 7] = process.argv.slice(2), b = await apri('file://' + dirname(fileURLToPath(import.meta.url)) + '/banco.html'); try {
  const { E, h } = await b.valuta('(' + tavola + ')(' + [+da, +n, +col] + ')'); console.log(E.join('\n') || 'nessun avviso'); await b.scatta(file, 1816, h);
} finally { await b.chiudi(); }
