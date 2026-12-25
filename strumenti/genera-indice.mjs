// node genera-indice.mjs [--prova] → scrive app/modelli/indice.js, l'elenco leggero con cui si apre la prima pagina. Con --prova dice solo se è aggiornato
import { apri } from './chrome.mjs'; import { fileURLToPath } from 'node:url'; import { dirname } from 'node:path'; import { existsSync, readFileSync, writeFileSync } from 'node:fs';
const qui = dirname(fileURLToPath(import.meta.url)), file = qui + '/../app/modelli/indice.js'; if (!existsSync(file)) writeFileSync(file, 'INDICE([]);\n');
const b = await apri('file://' + qui + '/../app/index.html'); try {
  const L = await b.valuta('CARICA.resto().then(()=>{const O=FILE_MODELLI.map(k=>k.slice(0,2)+(k[2]||1)),p=m=>Object.keys(AREE).indexOf(m.area);return MODELLI.map((m,i)=>[m,i]).sort((a,b)=>p(a[0])-p(b[0])||a[1]-b[1]).map(([m])=>[m.id,m.nome,m.formato,m.idea||"",APP.tinteVere(m).join(" ")])})');
  const s = '/* scritto da strumenti/genera-indice.mjs: non toccare a mano */\nINDICE([\n' + L.map(r => JSON.stringify(r)).join(',\n') + '\n]);\n';
  if (process.argv[2] === '--prova') { const bene = readFileSync(file, 'utf8') === s; console.log(bene ? '✓ indice dei volantini aggiornato, ' + L.length : '✗ indice vecchio: node strumenti/genera-indice.mjs'); process.exitCode = bene ? 0 : 1; } else { writeFileSync(file, s); console.log(L.length + ' volantini, ' + Math.round(s.length / 1024) + ' KB'); }
} finally { await b.chiudi(); }
