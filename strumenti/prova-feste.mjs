// node prova-feste.mjs [or|vo] [tutte|it|el|ro|uk|ru] [anno] → avvisi automatici su ogni festa in ogni composizione.
// Di serie le lingue si alternano (ogni festa le usa tutte); con «tutte» si prova ogni lingua in ogni composizione.
import { apri } from './chrome.mjs'; import { fileURLToPath } from 'node:url'; import { dirname } from 'node:path';
const A = process.argv.slice(2), gruppo = A.find(a => /^(or|vo)$/.test(a)), lingua = A.find(a => /^(tutte|it|el|ro|uk|ru)$/.test(a)), anno = +(A.find(a => /^\d{4}$/.test(a)) || 2027);
const b = await apri('file://' + dirname(fileURLToPath(import.meta.url)) + '/banco.html'); let n = 0, avvisi = 0; const tipi = {}; try {
  const lista = await b.valuta('FESTE.TUTTE.map(f=>[f.gruppo,f.id])');
  for (const [g, id] of lista) { if (gruppo && g !== gruppo) continue;
    const r = await b.valuta('(async()=>{const f=FESTE.TUTTE.find(x=>x.gruppo===' + JSON.stringify(g) + '&&x.id===' + JSON.stringify(id) + '),R=[],L=f.gruppo==="vo"?["it"]:["it","el","ro","uk","ru"],k=FESTE.TUTTE.indexOf(f);let n=0;for(const v of FESTE.VARIANTI[f.gruppo]){for(const l of ' + (lingua === 'tutte' ? 'L' : lingua ? '[' + JSON.stringify(lingua) + ']' : '[L[(v.n+k)%L.length]]') + '){const m=FESTE.modello(f,v,l,{anno:' + anno + '});n++;try{const F=await prepara(m,{});for(const a of controlla(F,v.min))R.push(m.id+" "+l+": "+a)}catch(e){R.push(m.id+" "+l+": ERRORE "+e.message)}}}return {n,R}})()');
    n += r.n; avvisi += r.R.length; for (const x of r.R) { console.log(x); const t = x.replace(/^\S+ \S+ /, '').replace(/[\d.]+|«.*$/g, '').trim(); tipi[t] = (tipi[t] || 0) + 1; } }
} finally { await b.chiudi(); }
console.log(n + ' volantini delle feste controllati, avvisi: ' + avvisi); for (const [t, k] of Object.entries(tipi).sort((a, b) => b[1] - a[1])) console.log('  ' + k + ' × ' + t); process.exitCode = avvisi ? 1 : 0;
