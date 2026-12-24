// node testi.mjs id…  → JSON con le misure di ogni testo (serve ai confronti automatici)
import { apri } from './chrome.mjs'; import { fileURLToPath } from 'node:url'; import { dirname } from 'node:path';
const qui = dirname(fileURLToPath(import.meta.url)), ids = process.argv.slice(2), b = await apri('file://' + qui + '/banco.html'); try {
  const tutti = await b.valuta('MODELLI.map(m=>m.id)'), sc = ids.flatMap(i => i.endsWith('-') ? tutti.filter(t => t.startsWith(i)) : i === 'tutti' ? tutti : [i]);
  console.log(JSON.stringify(await b.valuta('(async()=>{const R={};for(const id of ' + JSON.stringify(sc) + '){const F=await prepara(MODELLI.find(m=>m.id===id));R[id]={w:F.w,h:F.h,t:F.livelli.flatMap(l=>l.el).filter(e=>e.t==="t").map(e=>({f:e.par[0][0].f,c:e.c,il:e.il,al:e.al,sp:e.sp,rot:e.rot,n:e.righe.length,np:e.par.length,s:e.testo.slice(0,24),B:[Math.min(...e.righe.map(r=>r.x)),e.y,Math.max(...e.righe.map(r=>r.w)),e.fine-e.y],r1:[e.righe[0].x,e.righe[0].w],v:(v=>[v.asc/v.upm,v.desc/v.upm,v.gap/v.upm,v.wasc/v.upm,v.wdesc/v.upm])(voceFont(e.par[0][0].f))}))}}return R})()')));
} finally { await b.chiudi(); }
