// Pilota minimo di Chrome senza dipendenze (CDP su WebSocket)
import { spawn } from 'node:child_process'; import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'; import { tmpdir } from 'node:os'; import { join } from 'node:path';
export async function apri(url, { larg = 1600, alt = 1200, dati = '' } = {}) {
  const dir = dati || mkdtempSync(join(tmpdir(), 'ciclo-')), bin = process.env.CHROME || 'google-chrome';
  const p = spawn(bin, ['--headless=new', '--remote-debugging-port=0', '--user-data-dir=' + dir, '--no-first-run', '--hide-scrollbars', '--window-size=' + larg + ',' + alt, 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
  const ws = await new Promise((ok, no) => { let b = ''; p.stderr.on('data', d => { b += d; const m = b.match(/ws:\/\/\S+/); if (m) ok(m[0]); }); setTimeout(() => no(new Error('Chrome non parte: ' + b)), 20000).unref(); });
  const s = new WebSocket(ws); await new Promise(r => s.onopen = r); let n = 0; const att = new Map(), eventi = [];
  s.onmessage = m => { const d = JSON.parse(m.data); if (d.id) { const [ok, no] = att.get(d.id); att.delete(d.id); d.error ? no(new Error(d.error.message)) : ok(d.result); } else eventi.push(d); };
  const cmd = (method, params = {}, sessionId) => new Promise((ok, no) => { att.set(++n, [ok, no]); s.send(JSON.stringify({ id: n, method, params, sessionId })); });
  const { targetId } = await cmd('Target.createTarget', { url: 'about:blank' }), { sessionId } = await cmd('Target.attachToTarget', { targetId, flatten: true }), c = (m, q) => cmd(m, q, sessionId);
  await c('Page.enable'); await c('Runtime.enable'); await c('Emulation.setDeviceMetricsOverride', { width: larg, height: alt, deviceScaleFactor: 1, mobile: false }); await c('Page.navigate', { url });
  for (let i = 0; i < 100 && !eventi.some(e => e.method === 'Page.loadEventFired'); i++) await new Promise(r => setTimeout(r, 100));
  const valuta = async f => { const r = await c('Runtime.evaluate', { expression: f, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text); return r.result.value; };
  const errori = () => eventi.filter(e => e.method === 'Runtime.exceptionThrown').map(e => e.params.exceptionDetails.exception?.description || e.params.exceptionDetails.text);
  const scatta = async (file, w, h, q = 82) => { const r = await c('Page.captureScreenshot', { format: file.endsWith('.png') ? 'png' : 'jpeg', quality: file.endsWith('.png') ? undefined : q, clip: { x: 0, y: 0, width: w, height: h, scale: 1 }, captureBeyondViewport: true }); writeFileSync(file, Buffer.from(r.data, 'base64')); };
  return { valuta, scatta, errori, cmd: c, chiudi: async () => { const fine = new Promise(r => p.exitCode === null ? p.on('exit', r) : r()); try { await cmd('Browser.close'); } catch {} if (dati) await Promise.race([fine, new Promise(r => setTimeout(r, 10000))]); p.kill(); await new Promise(r => setTimeout(r, 200)); if (!dati) rmSync(dir, { recursive: true, force: true, maxRetries: 5 }); } };
}
