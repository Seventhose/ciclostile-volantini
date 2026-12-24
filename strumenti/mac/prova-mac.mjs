// node prova-mac.mjs <cartella per le foto> → la parte che esiste solo sul Mac: salvare un file, ritrovare un lavoro dopo l'uscita, i calendari
import { apri } from './pilota.mjs'; import { existsSync, readFileSync, writeFileSync } from 'node:fs'; import { join } from 'node:path';
const foto = process.argv[2], sc = process.env.CICLOSTILE_SCARICA, aspetta = ms => new Promise(r => setTimeout(r, ms)); let male = 0; const ok = (n, v, x = '') => { console.log((v ? '✓ ' : '✗ ') + n + (v ? '' : '  ' + JSON.stringify(x))); if (!v) male++; };
const fino = async f => { for (let i = 0; i < 120; i++) { if (await f()) return true; await aspetta(100); } return false; };
let b = await apri('');
try {
  await b.valuta('location.hash="#or-03"'); ok('un volantino si apre', await fino(() => b.valuta('!!TAVOLO.S.F&&TAVOLO.S.doc.id==="or-03"')));
  const scarica = (n, t) => b.valuta('(()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([' + JSON.stringify(t) + ']));a.download=' + JSON.stringify(n) + ';document.body.append(a);a.click();a.remove()})()');
  await scarica('prova è.txt', 'uno'); ok('un file esportato arriva nella cartella', await fino(() => existsSync(join(sc, 'prova è.txt'))));
  writeFileSync(join(sc, 'prova è.txt'), 'vecchio'); await scarica('prova è.txt', 'due'); ok('e sostituisce quello vecchio', await fino(() => readFileSync(join(sc, 'prova è.txt'), 'utf8') === 'due'));
  // esce subito dopo la modifica, prima del salvataggio automatico
  await b.valuta('TAVOLO.cambia("nome",d=>{d.nome="Lavoro sul Mac"});ARCHIVIO.pref("tema","scuro")');
} finally { await b.chiudi(); }
b = await apri('');
try {
  await b.valuta('location.hash="#lavori"'); ok('uscendo subito, il lavoro resta', await fino(() => b.valuta('[...document.querySelectorAll(".lavoro .carta__nome")].some(e=>e.textContent==="Lavoro sul Mac")'))); ok('e anche le impostazioni', await b.valuta('ARCHIVIO.pref("tema")') === 'scuro'); await b.valuta('ARCHIVIO.pref("tema","chiaro");0');
  await b.valuta('(()=>{const a=document.createElement("a");a.href="file:///etc/hosts";document.body.append(a);a.click()})()'); await aspetta(500); ok('un indirizzo fuori dal programma non si apre', (await b.valuta('location.pathname')).endsWith('/app/index.html'));
  await b.menu('Calendari'); ok('il menu apre i calendari', await fino(() => b.valuta('document.querySelectorAll(".opera").length===38').catch(() => false))); await aspetta(1500); await b.scatta(join(foto, 'calendari.jpg'));
  await b.valuta('document.querySelector(".opera").click()'); ok('un calendario si apre', await fino(() => b.valuta('!!document.querySelector("calendario-ortodosso")'))); await aspetta(2500); await b.scatta(join(foto, 'calendario.jpg')); const e = await b.valuta('__errori'); ok('nessun errore nei calendari', !e.length, e);
} finally { await b.chiudi(); } process.exitCode = male ? 1 : 0;
