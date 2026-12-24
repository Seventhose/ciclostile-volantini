// node prova-passi.mjs   le operazioni del costruttore su ogni oggetto di ogni volantino: riordinare, spostare, ingrandire, girare, cambiare formato
import { apri } from './chrome.mjs'; import { fileURLToPath } from 'node:url'; import { dirname } from 'node:path';
const qui = dirname(fileURLToPath(import.meta.url));

/** gira nella pagina */
async function prove() {
  const guai = [], conti = { oggetti: 0, spostati: 0, ingranditi: 0, girati: 0, separati: 0, formati: 0 }, copia = x => JSON.parse(JSON.stringify(x)), no = s => { if (guai.length < 60) guai.push(s); };
  const pulito = s => s.replace(/(id="|url\(#)[^")]*/g, '$1').replace(/ data-t="\d+"/g, ''), prep = d => prepara(daRicetta(d)), vicini = (a, b, t) => a && b && a.every((v, i) => Math.abs(v - b[i]) <= t);
  for (const m of MODELLI) {
    const R = await ricettaDi(m); delete R.lingue; const doc = copia(R); doc.passi = PASSO.ordina(doc.passi); const F = await prep(doc);
    if (pulito(svg(await prep(R))) !== pulito(svg(F))) no(m.id + ': riordinare cambia il disegno');
    const S = PASSO.scatole(F), W = F.w, H = F.h, visti = new Set();
    const mosso = copia(doc), grande = copia(doc), K = 1.3, A = [20, 30]; doc.passi.forEach((p, i) => { PASSO.sposta(mosso.passi[i], 7.5, -4.25); PASSO.scala(grande.passi[i], K, ...A); });
    const S1 = PASSO.scatole(await prep(mosso)), S2 = PASSO.scatole(await prep(grande));
    doc.passi.forEach((p, i) => {
      const b = S.get(i); if (!b || p[0] === 'fondo') return; conti.oggetti++; const nome = m.id + ' passo ' + (i + 1) + ' (' + p[0] + ')';
      if (vicini(S1.get(i), [b[0] + 7.5, b[1] - 4.25, b[2], b[3]], .06)) conti.spostati++; else no(nome + ' spostato male: ' + [b, S1.get(i)].map(q => q && q.map(PASSO.c2)).join(' → '));
      if (vicini(S2.get(i), [A[0] + (b[0] - A[0]) * K, A[1] + (b[1] - A[1]) * K, b[2] * K, b[3] * K], Math.max(.35, b[2] * .012, b[3] * .012))) conti.ingranditi++; else no(nome + ' ingrandito male: ' + [[A[0] + (b[0] - A[0]) * K, A[1] + (b[1] - A[1]) * K, b[2] * K, b[3] * K], S2.get(i)].map(q => q && q.map(PASSO.c2)).join(' ≠ '));
    });
    for (const [i, p] of doc.passi.entries()) {
      const b = S.get(i); if (!b) continue;
      if (PASSO.GIRANO.includes(p[0]) && !visti.has('g' + p[0])) { visti.add('g' + p[0]); const d = copia(doc), g0 = PASSO.opz(p).rot || 0; PASSO.gira(d.passi[i], g0 + 90, F, i); const c = PASSO.scatole(await prep(d)).get(i), C = q => [q[0] + q[2] / 2, q[1] + q[3] / 2], t = p[0] === 'fig' || p[0] === 'banda' ? Math.max(b[2], b[3]) * .3 + 1 : .4; if (vicini(C(b), C(c), t)) conti.girati++; else no(m.id + ' passo ' + (i + 1) + ' (' + p[0] + ') girato male: centro ' + [C(b), C(c)].map(q => q.map(PASSO.c2)).join(' → ')); }
      if (PASSO.aBlocchi(p) && !visti.has('s' + p[0])) { visti.add('s' + p[0]); const d = copia(doc), n = PASSO.separa(p, i, F); d.passi.splice(i, 1, ...n); const G = await prep(d), Z = PASSO.scatole(G), u = n.map((_, j) => Z.get(i + j)).filter(Boolean), t = [Math.min(...u.map(q => q[0])), Math.min(...u.map(q => q[1])), Math.max(...u.map(q => q[0] + q[2])), Math.max(...u.map(q => q[1] + q[3]))]; if (vicini(t, [b[0], b[1], b[0] + b[2], b[1] + b[3]], .8)) conti.separati++; else no(m.id + ' passo ' + (i + 1) + ' (' + p[0] + ') separato male: ' + b.map(PASSO.c2) + ' ≠ ' + t.map(PASSO.c2)); }
    }
    const altro = /^A\d$/.test(m.formato) ? 'Q' : m.formato === 'Q' ? 'A5' : 'A4', d = copia(doc); PASSO.formato(d, altro); try { const G = await prep(d), fuori = [...PASSO.scatole(G)].filter(([k, q]) => typeof k === 'number' && PASSO.TESTUALI.includes(d.passi[k][0]) && !PASSO.opz(d.passi[k]).deco && (q[0] < -1 || q[1] < -1 || q[0] + q[2] > G.w + 1 || q[1] + q[3] > G.h + 1)); if (fuori.length) no(m.id + ' in ' + altro + ': testi fuori dal foglio, passi ' + fuori.map(q => q[0] + 1)); else conti.formati++; } catch (e) { no(m.id + ' in ' + altro + ': ' + e.message.slice(0, 160)); }
  }
  return { conti, guai };
}

const b = await apri('file://' + qui + '/banco.html'); try {
  const r = await b.valuta('(' + prove + ')()'); console.log(Object.entries(r.conti).map(([k, v]) => k + ' ' + v).join(', ')); const e = [...b.errori(), ...r.guai]; if (e.length) { console.log(e.join('\n')); process.exitCode = 1; }
} finally { await b.chiudi(); }
