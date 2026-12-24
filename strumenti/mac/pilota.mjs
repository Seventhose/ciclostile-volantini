// Prende il posto di chrome.mjs nelle prove sul Mac: gli stessi comandi, ma alla copia di prova dell'app (APP_PROVA=/percorso/eseguibile)
import { spawn } from 'node:child_process'; import { createInterface } from 'node:readline';
// WebKit segnala come errore un giro di misure rimandato al fotogramma dopo; da file, senza CICLOSTILE_DIAGNOSI, nasconde il testo di ogni errore: per questo prova.sh fa due giri
const innocuo = x => x.startsWith('ResizeObserver loop') || (!process.env.CICLOSTILE_DIAGNOSI && x.startsWith('Script error.'));
const aspetta = ms => new Promise(r => setTimeout(r, ms));
export async function apri(_, { larg = 1440, alt = 900 } = {}) {
  const p = spawn(process.env.APP_PROVA, [], { stdio: ['pipe', 'pipe', 'inherit'] }), att = new Map(); let n = 0, finito = false;
  const fine = new Promise(r => p.on('exit', (c, s) => { finito = true; for (const [, no] of att.values()) no(new Error('l’app si è chiusa: ' + (c ?? s))); r(); }));
  createInterface({ input: p.stdout }).on('line', l => { let d; try { d = JSON.parse(l); } catch { return; } const x = att.get(d.id); if (!x) return; att.delete(d.id); d.errore ? x[1](new Error(d.errore)) : x[0](d.v); });
  const di = (c, o = {}) => new Promise((ok, no) => { if (finito) return no(new Error('l’app è chiusa')); att.set(++n, [ok, no]); p.stdin.write(JSON.stringify({ id: n, c, ...o }) + '\n'); });
  // un'espressione torna il suo valore; più istruzioni di fila si eseguono e basta
  const valuta = async f => { let corpo; try { new Function('return (' + f + '\n)'); corpo = 'const r=await (' + f + '\n);return r===undefined?"null":JSON.stringify(r)'; } catch { corpo = f + '\n;return "null"'; } return JSON.parse(await di('js', { f: corpo }) ?? 'null'); };
  for (let i = 0; i < 100 && await di('carica'); i++) await aspetta(100);
  const m = await di('misura', { w: larg, h: alt }); if (m.w !== larg || m.h !== alt) console.log('  finestra ' + m.w + ' × ' + m.h); await aspetta(300); let errori = [];
  const cmd = async (q, o) => {
    if (q === 'Input.dispatchMouseEvent') return di('mouse', { type: o.type, x: o.x, y: o.y });
    if (q === 'Input.dispatchKeyEvent') return di('tasto', { type: o.type, key: o.key, mod: !!o.modifiers });
    if (q === 'Emulation.setDeviceMetricsOverride') return di('misura', { w: o.width, h: o.height });
    throw new Error('comando non previsto: ' + q);
  };
  const giro = setInterval(() => valuta('__errori').then(e => { errori = e.filter(x => !innocuo(x)); }, () => {}), 500);
  return { valuta, cmd, errori: () => errori, scatta: file => di('foto', { file }), menu: voce => di('menu', { voce }), chiudi: async () => { clearInterval(giro); if (!finito) p.stdin.end(); await Promise.race([fine, aspetta(8000)]); if (!finito) p.kill('SIGKILL'); } };
}
