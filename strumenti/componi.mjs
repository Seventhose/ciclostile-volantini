// La via corta per comporre un volantino, adatta anche a un modello piccolo. Cinque comandi:
//   node componi.mjs cerca "mensa cena poveri" [argomento]     → le scene più vicine
//   node componi.mjs scena ca-12 [foto.png]                    → i posti da riempire, con le battute e un esempio
//   node componi.mjs impianti                                  → composizioni in cui l’oggetto lo scegli tu: im-tondo/dg:zaino
//   node componi.mjs oggetti "pentola pane"                    → pezzi di disegno da aggiungere
//   node componi.mjs fai mio.json uscita.png [pdf pptx idml…]  → compone, controlla e disegna; scrive anche uscita.json, la ricetta
import { apri } from './chrome.mjs'; import { fileURLToPath } from 'node:url'; import { dirname } from 'node:path'; import { readFileSync, writeFileSync } from 'node:fs';
const [cosa, a, c, ...altri] = process.argv.slice(2), J = JSON.stringify, dice = o => console.log(Array.isArray(o) ? o.map(x => Object.values(x).join(' · ')).join('\n') || 'Niente con queste parole: provane altre, più semplici.' : JSON.stringify(o, null, 1));
if (!['cerca', 'scena', 'oggetti', 'fai', 'impianti'].includes(cosa) || !a && cosa !== 'impianti') { console.log(readFileSync(fileURLToPath(import.meta.url), 'utf8').split('\nimport')[0].replace(/^\/\/ ?/gm, '')); process.exit(1); }
let j; if (cosa === 'fai') try { j = JSON.parse(readFileSync(a, 'utf8')); } catch (e) { console.log('NON VALIDO: il file non è un JSON corretto. ' + e.message); process.exit(1); }
const b = await apri('file://' + dirname(fileURLToPath(import.meta.url)) + '/banco.html'), foto = async (f, file, formato) => writeFileSync(file, Buffer.from(await b.valuta('(async()=>b64(await fai(' + f + ',' + J(formato) + ',{dpi:' + (formato === 'png' ? 110 : 300) + '})))()'), 'base64')); try {
  if (cosa === 'cerca') console.log(await b.valuta('ELEMENTI.trova(' + J(a) + ',' + J({ area: c }) + ')') + '\n\nCon «impianti» vedi tutte le composizioni con un oggetto a scelta.');
  else if (cosa === 'impianti') dice(await b.valuta('ELEMENTI.impianti()')); else if (cosa === 'oggetti') dice(await b.valuta('ELEMENTI.cercaOggetti(' + J(a) + ')'));
  else if (cosa === 'scena') { dice(await b.valuta('ELEMENTI.scena(' + J(a) + ')')); if (c) await foto('await prepara(daRicetta((await ELEMENTI.posti(' + J(a) + ')).r))', c, 'png'); }
  else { const r = await b.valuta('(async()=>{const c=await ELEMENTI.componi(' + J(j) + '),F=await prepara(daRicetta(c.ricetta));window.F_=F;return{...c,avvisi:controlla(F)}})()'), N = [...r.note, ...r.avvisi]; console.log(N.length ? 'DA CORREGGERE\n- ' + N.join('\n- ') : 'BUONO'); const base = (c || a).replace(/\.\w+$/, ''); if (c) await foto('F_', c, 'png'); for (const f of altri) await foto('F_', base + '.' + f, f); writeFileSync(base + '.ricetta.json', JSON.stringify({ ricetta: 1, ...r.ricetta }, null, 1)); if (N.length) process.exitCode = 1; }
} catch (e) { console.log('NON VALIDO: ' + String(e.message).split('\n')[0].replace(/^Error: /, '')); process.exitCode = 1; } finally { await b.chiudi(); }
