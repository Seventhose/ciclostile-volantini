// node giro-ricette.mjs   ogni ricetta in docs/ricette/, e ogni «Salva ricetta» dell'app, deve ridare il disegno del suo modello
import { apri } from './chrome.mjs'; import { fileURLToPath } from 'node:url'; import { dirname, join } from 'node:path'; import { readdirSync, readFileSync } from 'node:fs';
const qui = dirname(fileURLToPath(import.meta.url)), cartella = join(qui, '..', 'docs', 'ricette');
const scritte = Object.fromEntries(readdirSync(cartella).filter(f => f.endsWith('.json')).map(f => [f.slice(0, -5), JSON.parse(readFileSync(join(cartella, f), 'utf8'))]));

/** gira nella pagina: confronta i due disegni, prima la forma e poi i numeri (scarto ammesso 0,06). I nomi interni cambiano a ogni disegno e non contano */
async function giro() {
  const senzaNomi = s => s.replace(/(id="|url\(#)[^")]*/g, '$1');
  const numeri = /-?\d+(?:\.\d+)?(?:e-?\d+)?/g, guai = []; let n = 0;
  const scarto = (a, b) => {
    if (a.replace(numeri, '#') !== b.replace(numeri, '#')) return 'disegno diverso';
    const x = a.match(numeri) || [], y = b.match(numeri) || []; let d = 0; x.forEach((v, i) => { d = Math.max(d, Math.abs(v - y[i])); });
    return d > .06 ? 'scarto ' + d.toFixed(2) : '';
  };
  for (const m of MODELLI) {
    const A = senzaNomi(svg(await prepara(m)));
    for (const [da, r] of [['docs', SCRITTE[m.id]], ['app', await ricettaDi(m)]]) {
      n++; let g; try { g = r ? scarto(A, senzaNomi(svg(await prepara(daRicetta(r))))) : 'manca la ricetta'; } catch (e) { g = e.message.slice(0, 200); }
      if (g) guai.push(m.id + ' (' + da + '): ' + g);
    }
  }
  for (const id of Object.keys(SCRITTE)) if (!MODELLI.some(m => m.id === id)) guai.push(id + ': ricetta senza modello');
  return { n, guai };
}

const b = await apri('file://' + qui + '/banco.html'); try {
  await b.valuta('window.SCRITTE=' + JSON.stringify(scritte) + ';0'); const r = await b.valuta('(' + giro + ')()'), e = [...b.errori(), ...r.guai];
  console.log(r.n + ' ricette ridisegnate, con differenze: ' + r.guai.length); if (e.length) { console.log(e.join('\n')); process.exitCode = 1; }
} finally { await b.chiudi(); }
