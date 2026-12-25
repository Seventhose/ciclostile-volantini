/* Ciclostile · archivio
   I lavori stanno nel browser (IndexedDB) e le preferenze in localStorage: niente esce dal computer. */
'use strict';
const ARCHIVIO = (() => {
  const CHIAVE = 'ciclostile:preferenze', BASE = { tema: 'auto', guide: true, griglia: false, calamita: true, sangue: false, dpi: 300, dati: { ente: '', luogo: '', indirizzo: '', telefono: '', email: '', sito: '' }, uso: {}, preferiti: {}, ia: { chi: 'claude', modelli: {}, ricorda: false, sforzo: 'alto' } };
  let P, porta; const memoria = new Map(), oggetto = x => x && typeof x === 'object' && !Array.isArray(x) ? x : {};
  const tutte = () => { if (P) return P; let j = {}; try { j = oggetto(JSON.parse(localStorage.getItem(CHIAVE))); } catch {} P = Object.fromEntries(Object.entries(BASE).map(([k, v]) => [k, typeof v === 'object' ? { ...v, ...oggetto(j[k]) } : typeof j[k] === typeof v ? j[k] : v])); return P; };
  /** pref('tema') legge, pref('tema', 'scuro') scrive */
  const pref = (k, v) => { const p = tutte(); if (v === undefined) return p[k]; p[k] = v; try { localStorage.setItem(CHIAVE, JSON.stringify(p)); } catch {} return v; };

  const apri = () => porta ||= new Promise(ok => { try { const r = indexedDB.open('ciclostile', 1); r.onupgradeneeded = () => r.result.createObjectStore('lavori', { keyPath: 'id' }); r.onsuccess = () => ok(r.result); r.onerror = r.onblocked = () => ok(null); } catch { ok(null); } });
  const giro = async (modo, f) => { const d = await apri(); if (!d) return undefined; return new Promise((ok, no) => { const t = d.transaction('lavori', modo), q = f(t.objectStore('lavori')); t.oncomplete = () => ok(q.result); t.onerror = t.onabort = () => no(t.error || new Error('archivio pieno')); }); };
  const elenco = async () => { const L = await apri() ? await giro('readonly', s => s.getAll()) : [...memoria.values()]; return L.sort((a, b) => b.quando - a.quando); };
  const leggi = async id => await apri() ? giro('readonly', s => s.get(id)) : memoria.get(id);
  const metti = async l => { if (await apri()) await giro('readwrite', s => s.put(l)); else memoria.set(l.id, l); return l; };
  const togli = async id => { if (await apri()) await giro('readwrite', s => s.delete(id)); else memoria.delete(id); };
  const nuovoId = () => 'l-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

  /* la chiave dei servizi IA: in memoria finché la finestra è aperta; su disco solo se l'utente lo chiede */
  const chiavi = {}, CK = 'ciclostile:chiavi';
  const suDisco = () => { try { return oggetto(JSON.parse(localStorage.getItem(CK))); } catch { return {}; } };
  const chiave = (chi, v) => {
    if (v === undefined) return chiavi[chi] ?? (tutte().ia.ricorda && typeof suDisco()[chi] === 'string' ? suDisco()[chi] : ''); chiavi[chi] = v; const D = suDisco(); if (tutte().ia.ricorda && v) D[chi] = v; else delete D[chi];
    try { if (Object.keys(D).length) localStorage.setItem(CK, JSON.stringify(D)); else localStorage.removeItem(CK); } catch {} return v;
  };
  const ricorda = si => { pref('ia', { ...tutte().ia, ricorda: !!si }); if (!si) { try { localStorage.removeItem(CK); } catch {} } else for (const [k, v] of Object.entries(chiavi)) if (v) chiave(k, v); };
  return { pref, elenco, leggi, metti, togli, nuovoId, chiave, ricorda };
})();
