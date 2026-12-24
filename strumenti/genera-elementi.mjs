// node genera-elementi.mjs → app/materiali/oggetti.js: l'indice dei pezzi di disegno che si possono mettere altrove. I disegni restano nei volantini.
import { apri } from './chrome.mjs'; import { fileURLToPath } from 'node:url'; import { dirname } from 'node:path'; import { writeFileSync, readFileSync, existsSync } from 'node:fs';
const qui = dirname(fileURLToPath(import.meta.url)), scarti = qui + '/oggetti-scartati.txt', NO = new Set(existsSync(scarti) ? readFileSync(scarti, 'utf8').split('\n').map(s => s.trim()).filter(s => s && s[0] !== '#') : []);
/** gira nella pagina: ogni livello che è un oggetto solo, e «*» = il segno intero quando è fatto di più livelli */
async function raccogli() {
  const O = [], SOLO = /^(Fondo|Filetti|Filetto|Testi|Campi|Campo|Zoccolo|Fascia|Fasce|Cornice|Bordo|Griglia|Riquadro|Riquadri|Testata|Tabella|Righe|Strisce|Icona|Icone|Firme)$/;
  const misura = (E, F) => { const S = E.map(e => { const [x, y, w, h] = scatola(e.P), s = e.sp / 2; return [x - s, y - s, x + w + s, y + h + s]; }), x = Math.min(...S.map(s => s[0])), y = Math.min(...S.map(s => s[1])), X = Math.max(...S.map(s => s[2])), Y = Math.max(...S.map(s => s[3])), B = [x < .5 && 'sinistra', y < .5 && 'alto', X > F.w - .5 && 'destra', Y > F.h - .5 && 'basso'].filter(Boolean); return !F.libero && B.length > 1 || X - x < 8 || Y - y < 8 || (X - x) * (Y - y) > .8 * F.w * F.h ? null : [+(X - x).toFixed(1), +(Y - y).toFixed(1), B[0] || '']; };
  for (const m of DISEGNI) { const F = await prepara(m), q = misura(F.livelli.flatMap(l => l.el).filter(e => e.n !== 'Fondo'), { w: 1e4, h: 1e4, libero: 1 }); if (!q) throw new Error('disegno troppo piccolo: ' + m.id); O.push(['dg:' + m.id.slice(3), m.nome, q[0], q[1], '', m.k]); }
  for (const m of MODELLI) {
    const r = await ricettaDi(m), F = await prepara(daRicetta(r)), testi = new Set(r.passi.flatMap((p, i) => PASSO.testi(p).length ? [i] : [])), L = F.livelli.map(l => [l.nome, l.el.filter(e => !testi.has(e.q) && e.n !== 'Fondo')]).filter(l => l[1].length);
    for (const [n, E] of L) { if (SOLO.test(n) || E.length > 400 || E.some(e => e.t === 'i') || E.length < 3 && E.every(e => e.ret || e.P.length < 3)) continue; const q = misura(E, F); if (q) O.push([m.id + ':' + n, n, ...q, m.nome]); }
    const D = L.filter(l => l[0] !== 'Filetti'), E = D.flatMap(l => l[1]); if (D.length < 2 || E.length > 600 || E.some(e => e.t === 'i')) continue; const q = misura(E, F); if (q) O.push([m.id + ':*', m.nome, ...q, D.map(l => l[0]).join(' ')]);
  } return O;
}
/** docs/parole-scene.tsv: codice, tabulazione, parole con cui cercare la scena. Scritto a parte, si corregge a mano */
const tsv = qui + '/../docs/parole-scene.tsv', PAR = Object.fromEntries((existsSync(tsv) ? readFileSync(tsv, 'utf8') : '').split('\n').map(r => r.split('\t')).filter(r => r[1]));
const b = await apri('file://' + qui + '/banco.html'); try {
  const L = await b.valuta('(' + raccogli + ')()'), T = L.filter(o => !NO.has(o[0])); writeFileSync(qui + '/../app/materiali/oggetti.js', '/* Scritto da strumenti/genera-elementi.mjs: non si modifica a mano. [codice, nome, largo, alto, bordo a cui appoggiarlo, parole] */\n\'use strict\';\nOGGETTI.push(\n' + T.map(o => JSON.stringify(o)).join(',\n') + '\n);\n'); console.log('oggetti:', T.length, 'di cui segni interi:', T.filter(o => o[0].endsWith('*')).length, 'scartati:', L.length - T.length);
  const N = await b.valuta('(async()=>{const o={};for(const m of MODELLI)o[m.id]=(await ELEMENTI.posti(m.id)).P.filter(p=>p.ruolo!=="etichetta"&&p.ruolo!=="disegno").length;return o})()'), id = Object.keys(N), senza = id.filter(k => !PAR[k]);
  writeFileSync(qui + '/../app/materiali/parole.js', '/* Scritto da strumenti/genera-elementi.mjs a partire da docs/parole-scene.tsv: non si modifica a mano */\n\'use strict\';\nObject.assign(POSTI, ' + JSON.stringify(N) + ');\nObject.assign(PAROLE, {\n' + id.filter(k => PAR[k]).map(k => JSON.stringify(k) + ':' + JSON.stringify(PAR[k])).join(',\n') + '\n});\n'); console.log('scene:', id.length, senza.length ? 'senza parole: ' + senza.length + ' (' + senza.slice(0, 12).join(' ') + (senza.length > 12 ? '…' : '') + ')' : 'tutte con le parole');
} finally { await b.chiudi(); }
