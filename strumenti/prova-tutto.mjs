// node prova-tutto.mjs → tutte le prove, una dopo l'altra. Serve Chrome (o CHROME=/percorso)
import { spawnSync } from 'node:child_process'; import { fileURLToPath } from 'node:url'; import { dirname, join } from 'node:path';
const qui = dirname(fileURLToPath(import.meta.url)), PROVE = ['controlla', 'giro-ricette', 'prova-elementi', 'prova-app', 'prova-feste', 'prova-assistente', 'prova-locale', 'prova-connettore', 'prova-calendari', 'prova-pacchetto']; let male = 0;
for (const p of PROVE) { const t = Date.now(), r = spawnSync(process.execPath, [join(qui, p + '.mjs')], { encoding: 'utf8', maxBuffer: 1 << 26 }); if (r.status !== 0) male++; console.log((r.status === 0 ? '✓ ' : '✗ ') + p + '  ' + Math.round((Date.now() - t) / 1000) + ' s'); if (r.status !== 0) console.log((r.stdout + r.stderr).slice(-3000)); }
console.log(PROVE.length - male + ' ✓, ' + male + ' ✗'); process.exitCode = male ? 1 : 0;
