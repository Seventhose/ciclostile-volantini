// node controlla.mjs [id…]  → avvisi automatici su tutti i modelli (corpi, margini, contrasti, date, segni mancanti)
import { apri } from './chrome.mjs'; import { fileURLToPath } from 'node:url'; import { dirname } from 'node:path';
const b = await apri('file://' + dirname(fileURLToPath(import.meta.url)) + '/banco.html'); try {
  const e = b.errori(); if (e.length) console.log('ERRORI', e.join('\n'));
  const r = await b.valuta('(async()=>{const R={};let n=0;for(const m of MODELLI){for(const lingua of [undefined,...Object.keys(m.lingue||{})]){try{const F=await prepara(m,{lingua}),a=controlla(F);n++;if(a.length)R[m.id+(lingua?" "+lingua:"")]=a}catch(e){R[m.id]=["ERRORE "+e.message]}}}return{n,R}})()'); console.log(r.n + ' volantini controllati (lingue comprese), con avvisi: ' + Object.keys(r.R).length); for (const [k, a] of Object.entries(r.R)) console.log(k, a.join(' | ')); if (e.length || Object.keys(r.R).length) process.exitCode = 1;
} finally { await b.chiudi(); }
