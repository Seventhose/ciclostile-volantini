// node prova-dati.mjs scrivi|leggi <cartella del programma> <cartella dei dati> → salva un lavoro nella cartella Dati, oppure controlla che ci sia ancora dopo averla spostata
import { apri } from '../chrome.mjs'; import { join } from 'node:path'; import { pathToFileURL } from 'node:url';
const [, , cosa, cartella, dati] = process.argv, NOME = 'Lavoro sulla chiavetta', aspetta = ms => new Promise(r => setTimeout(r, ms));
const b = await apri(pathToFileURL(join(cartella, 'app', 'index.html')).href, { larg: 1440, alt: 900, dati: join(dati, 'msedge') }); let bene = false;
const fino = async f => { for (let i = 0; i < 120; i++) { if (await b.valuta(f)) return true; await aspetta(100); } return false; };
try {
  if (cosa === 'scrivi') { await b.valuta('location.hash="#or-03"'); await fino('!!TAVOLO.S.F&&TAVOLO.S.doc.id==="or-03"'); await b.valuta('TAVOLO.cambia("nome",d=>{d.nome=' + JSON.stringify(NOME) + '});ARCHIVIO.pref("tema","scuro")'); await aspetta(2000); }
  await b.valuta('location.hash="#lavori"'); bene = await fino('[...document.querySelectorAll(".lavoro .carta__nome")].some(e=>e.textContent===' + JSON.stringify(NOME) + ')&&ARCHIVIO.pref("tema")==="scuro"');
  if (!bene) console.log('  ' + JSON.stringify(await b.valuta('({nomi:[...document.querySelectorAll(".lavoro .carta__nome")].map(e=>e.textContent),tema:ARCHIVIO.pref("tema"),dove:location.href})')));
} finally { await aspetta(1500); await b.chiudi(); }
console.log((bene ? '✓ ' : '✗ ') + (cosa === 'scrivi' ? 'il lavoro si salva nella cartella Dati' : 'riaperto, il lavoro e le impostazioni ci sono ancora')); process.exitCode = bene ? 0 : 1;
