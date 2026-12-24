// node scatta.mjs <uscita.jpg> <colonne> <larghezza px> id id id…   (id può essere un prefisso: vo-)
import { apri } from './chrome.mjs'; import { fileURLToPath } from 'node:url'; import { dirname } from 'node:path';
const qui = dirname(fileURLToPath(import.meta.url)), [out, col, larg, ...ids] = process.argv.slice(2);
const b = await apri('file://' + qui + '/banco.html'); try {
  const err = b.errori(); if (err.length) console.log('ERRORI', err.join('\n'));
  const tutti = await b.valuta('MODELLI.map(m=>m.id)'), sc = ids.flatMap(i => i.endsWith('-') ? tutti.filter(t => t.startsWith(i)) : [i]);
  const r = await b.valuta('foglio(' + JSON.stringify(sc) + ',' + col + ',' + larg + ')'); await b.scatta(out, r.w, r.h); console.log(JSON.stringify(r.E, null, 0).replace(/"\],"/g, '"],\n"'), r.w + 'x' + r.h);
} finally { await b.chiudi(); }
