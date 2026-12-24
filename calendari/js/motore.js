/* Calendari · motore
   Date, stile nuovo e antico, Pasqua, toni, digiuni, feste e santi nelle cinque lingue. Non tocca la pagina: solo conti e nomi.
   I dati della lingua stanno in dati/giorni-xx.js e si caricano quando servono. */
'use strict';
const CALENDARIO = (() => {
  const LINGUE = { it: 'Italiano', el: 'Ελληνικά', ro: 'Română', uk: 'Українська', ru: 'Русский' }, ORDINE = Object.keys(LINGUE);

  /* ---------- giorni: numeri interi dal 1° gennaio 1970, senza ore e senza fusi ---------- */
  const G = 864e5, num = (a, m, g) => Math.round(Date.UTC(a, m - 1, g) / G), civile = n => { const d = new Date(n * G); return { a: d.getUTCFullYear(), m: d.getUTCMonth() + 1, g: d.getUTCDate(), s: d.getUTCDay() }; };
  const due = x => String(x).padStart(2, '0'), iso = n => { const d = civile(n); return d.a + '-' + due(d.m) + '-' + due(d.g); };
  const leggi = t => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(t || '').trim()); if (!m) return null; const n = num(+m[1], +m[2], +m[3]), d = civile(n); return d.m === +m[2] && d.g === +m[3] && d.a >= 1583 && d.a <= 4099 ? n : null; };
  const oggi = () => { const d = new Date(); return num(d.getFullYear(), d.getMonth() + 1, d.getDate()); };
  /** giorni fra i due calendari: 13 dal 1900 al 2099 */
  const scarto = a => Math.floor(a / 100) - Math.floor(a / 400) - 2;
  /** data delle feste: quella civile, oppure quella giuliana per chi segue lo stile antico */
  const ecclesiale = (n, antico) => antico ? civile(n - scarto(civile(n - 13).a)) : civile(n);
  const P = new Map();
  /** Pasqua ortodossa: calcolo giuliano, data civile */
  function pasqua(a) { if (!P.has(a)) { const d = (19 * (a % 19) + 15) % 30, e = (2 * (a % 4) + 4 * (a % 7) - d + 34) % 7, t = d + e + 114; P.set(a, num(a, Math.floor(t / 31), t % 31 + 1) + scarto(a)); } return P.get(a); }

  /* ---------- digiuni: uso greco, ricavato dai dati 1950-2100 di orthocal ----------
     s digiuno stretto, o olio e vino, p pesce, b latticini, l si mangia di tutto, '' giorno comune */
  const ECC = {
    O: 'o:01-11 01-14 01-16 01-17 01-18 01-20 01-22 01-25 01-27 01-30 02-08 02-10 02-11 02-17 02-24 03-09 06-30 07-01 07-02 07-08 07-17 07-20 07-22 07-25 07-26 07-27 08-31 09-01 09-06 09-09 09-13 09-20 09-23 09-26 10-01 10-06 10-23 10-26 11-01 11-08 11-12 11-13;p:01-07 02-02 06-29 08-15 09-08 11-14',
    N: 'o:11-16 11-25 11-30 12-04 12-05 12-06 12-09 12-12 12-15 12-17 12-20;p:11-21', A: 'o:06-08 06-11;p:06-24', Q: 'o:02-24 03-09 03-26 04-25;p:03-25', D: 'p:08-06', d: 'p:08-06',
  }, ecc = Object.fromEntries(Object.entries(ECC).map(([k, t]) => [k, Object.fromEntries(t.split(';').flatMap(x => { const [l, d] = x.split(':'); return d.split(' ').map(y => [y, l]); }))]));
  function digiuno(off, md, s) {
    if (md >= '12-25' || md <= '01-04' || off >= -70 && off <= -64 || off >= 0 && off <= 6 || off >= 50 && off <= 55) return 'l';
    if (md === '01-06') return 'l'; if (off >= -55 && off <= -49) return 'b';
    const mv = s === 3 || s === 5, we = s === 0 || s === 6;
    if (off >= -48 && off <= -9) return md === '03-25' ? 'p' : we || off === -17 ? 'o' : off < -43 ? 's' : ecc.Q[md] || 's';
    if (off >= -8 && off < 0) return { 8: 'o', 7: 'p', 3: 'o' }[-off] || 's';
    if (md === '01-05' || md === '08-29' || md === '09-14') return we ? 'o' : 's';
    if (off >= 57 && md >= '05-01' && md <= '06-28') return mv ? ecc.A[md] || 's' : 'p';
    if (md >= '08-01' && md <= '08-14') return ecc[we ? 'd' : 'D'][md] || (we ? 'o' : 's');
    if (md >= '11-15' && md <= '12-24') { if (mv) return ecc.N[md] || 's'; if (md < '12-12') return 'p'; if (we) return 'o'; return ['12-12', '12-15', '12-17', '12-20'].includes(md) ? 'o' : 's'; }
    if (mv) return off === 24 || off === 38 ? 'p' : off >= 7 && off <= 48 ? 'o' : ecc.O[md] || 's';
    return '';
  }

  /* ---------- tempi dell'anno, toni ---------- */
  function tempo(off, md) {
    if (off >= -70 && off <= -49) return 'triodio'; if (off >= -48 && off <= -9) return 'quaresima'; if (off === -8 || off === -7) return 'palme'; if (off >= -6 && off <= -1) return 'passione';
    if (off >= 0 && off <= 6) return 'luminosa'; if (off >= 7 && off <= 49) return 'pentecostario'; if (off >= 57 && md <= '06-28' && md >= '05-01') return 'apostoli'; if (md >= '08-01' && md <= '08-14') return 'dormizione'; if (md >= '11-15' && md <= '12-24') return 'natale'; if (md >= '12-25' || md <= '01-06') return 'dodici'; return '';
  }
  /** tono della settimana, dall'ultima Pasqua; nella settimana luminosa un tono al giorno, da Lazzaro al Sabato santo nessuno */
  function tono(n) { const a = civile(n).a, p = pasqua(a), da = n >= p ? n - p : n - pasqua(a - 1), al = p - n; if (da < 7) return [1, 2, 3, 4, 5, 6, 8][da]; if (n < p && al <= 8) return 0; return (Math.floor(da / 7) - 1) % 8 + 1; }

  /* ---------- parole ---------- */
  const spezza = o => Object.fromEntries(Object.entries(o).map(([l, t]) => [l, t.split(' ')]));
  const SETT = spezza({ it: 'domenica lunedì martedì mercoledì giovedì venerdì sabato', el: 'Κυριακή Δευτέρα Τρίτη Τετάρτη Πέμπτη Παρασκευή Σάββατο', ro: 'duminică luni marți miercuri joi vineri sâmbătă', uk: 'неділя понеділок вівторок середа четвер п’ятниця субота', ru: 'воскресенье понедельник вторник среда четверг пятница суббота' });
  const SETT2 = spezza({ it: 'dom lun mar mer gio ven sab', el: 'Κυρ Δευ Τρί Τετ Πέμ Παρ Σάβ', ro: 'dum lun mar mie joi vin sâm', uk: 'нд пн вт ср чт пт сб', ru: 'вс пн вт ср чт пт сб' });
  const MESE = spezza({ it: 'gennaio febbraio marzo aprile maggio giugno luglio agosto settembre ottobre novembre dicembre', el: 'Ιανουαρίου Φεβρουαρίου Μαρτίου Απριλίου Μαΐου Ιουνίου Ιουλίου Αυγούστου Σεπτεμβρίου Οκτωβρίου Νοεμβρίου Δεκεμβρίου', ro: 'ianuarie februarie martie aprilie mai iunie iulie august septembrie octombrie noiembrie decembrie', uk: 'січня лютого березня квітня травня червня липня серпня вересня жовтня листопада грудня', ru: 'января февраля марта апреля мая июня июля августа сентября октября ноября декабря' });
  const MESE0 = { ...MESE, ...spezza({ el: 'Ιανουάριος Φεβρουάριος Μάρτιος Απρίλιος Μάιος Ιούνιος Ιούλιος Αύγουστος Σεπτέμβριος Οκτώβριος Νοέμβριος Δεκέμβριος', uk: 'січень лютий березень квітень травень червень липень серпень вересень жовтень листопад грудень', ru: 'январь февраль март апрель май июнь июль август сентябрь октябрь ноябрь декабрь' }) };
  const PAROLE = {
    oggi: ['Oggi', 'Σήμερα', 'Astăzi', 'Сьогодні', 'Сегодня'], prima: ['Mese precedente', 'Προηγούμενος μήνας', 'Luna anterioară', 'Попередній місяць', 'Предыдущий месяц'], dopo: ['Mese seguente', 'Επόμενος μήνας', 'Luna următoare', 'Наступний місяць', 'Следующий месяц'],
    primaG: ['Giorno precedente', 'Προηγούμενη ημέρα', 'Ziua anterioară', 'Попередній день', 'Предыдущий день'], dopoG: ['Giorno seguente', 'Επόμενη ημέρα', 'Ziua următoare', 'Наступний день', 'Следующий день'], primaS: ['Settimana precedente', 'Προηγούμενη εβδομάδα', 'Săptămâna anterioară', 'Попередній тиждень', 'Предыдущая неделя'], dopoS: ['Settimana seguente', 'Επόμενη εβδομάδα', 'Săptămâna următoare', 'Наступний тиждень', 'Следующая неделя'], primaA: ['Anno precedente', 'Προηγούμενο έτος', 'Anul anterior', 'Попередній рік', 'Предыдущий год'], dopoA: ['Anno seguente', 'Επόμενο έτος', 'Anul următor', 'Наступний рік', 'Следующий год'],
    chiudi: ['Chiudi', 'Κλείσιμο', 'Închide', 'Закрити', 'Закрыть'], lingua: ['Lingua', 'Γλώσσα', 'Limba', 'Мова', 'Язык'], stile: ['Calendario', 'Ημερολόγιο', 'Calendar', 'Календар', 'Календарь'], nuovo: ['Nuovo', 'Νέο', 'Nou', 'Новий', 'Новый'], antico: ['Antico', 'Παλαιό', 'Vechi', 'Старий', 'Старый'],
    tono: ['Tono', 'Ήχος', 'Glasul', 'Глас', 'Глас'], santi: ['Santi del giorno', 'Άγιοι της ημέρας', 'Sfinții zilei', 'Святі дня', 'Святые дня'], festa: ['Festa', 'Εορτή', 'Praznic', 'Свято', 'Праздник'], celebrazioni: ['Celebrazioni', 'Ιερές Ακολουθίες', 'Slujbe', 'Богослужіння', 'Богослужения'], nessuna: ['Nessuna celebrazione in questo giorno', 'Καμία ακολουθία αυτή την ημέρα', 'Nicio slujbă în această zi', 'Цього дня богослужінь немає', 'В этот день богослужений нет'], pasqua: ['Pasqua', 'Πάσχα', 'Paști', 'Пасха', 'Пасха'], digiuno: ['Digiuno', 'Νηστεία', 'Post', 'Піст', 'Пост'],
    apri: ['Apri la pagina del giorno', 'Σελίδα της ημέρας', 'Pagina zilei', 'Сторінка дня', 'Страница дня'], giornoantico: ['stile antico', 'παλαιό ημερολόγιο', 'stil vechi', 'за старим стилем', 'по старому стилю'], attesa: ['Carico il calendario', 'Φόρτωση ημερολογίου', 'Se încarcă', 'Завантаження', 'Загрузка'], guasto: ['Il calendario non si è caricato', 'Το ημερολόγιο δεν φορτώθηκε', 'Calendarul nu s-a încărcat', 'Календар не завантажився', 'Календарь не загрузился'], mancaFonte: ['Gli orari delle celebrazioni non sono raggiungibili', 'Το πρόγραμμα των ακολουθιών δεν είναι διαθέσιμο', 'Programul slujbelor nu este disponibil', 'Розклад богослужінь недоступний', 'Расписание богослужений недоступно'],
    legenda: ['Che cosa si mangia', 'Τι τρώμε', 'Ce mâncăm', 'Що їмо', 'Что едим'], dopoPentecoste: ['# domenica dopo Pentecoste', '#η Κυριακή μετά την Πεντηκοστή', 'Duminica a #-a după Rusalii', 'Неділя #-та після П’ятдесятниці', 'Неделя #-я по Пятидесятнице'],
  };
  const DIGIUNI = {
    s: ['Digiuno stretto', 'Αυστηρή νηστεία', 'Post aspru', 'Суворий піст', 'Строгий пост'], o: ['Olio e vino', 'Κατάλυσις οίνου και ελαίου', 'Dezlegare la vin și ulei', 'Олія та вино', 'Елей и вино'], p: ['Pesce', 'Κατάλυσις ιχθύος', 'Dezlegare la pește', 'Дозволена риба', 'Разрешается рыба'], b: ['Latticini', 'Κατάλυσις τυρού', 'Dezlegare la ouă și brânză', 'Сирна седмиця', 'Сырная седмица'], l: ['Senza digiuno', 'Κατάλυσις εις πάντα', 'Harți', 'Без посту', 'Без поста'], '': ['Giorno senza digiuno', 'Χωρίς νηστεία', 'Zi fără post', 'День без посту', 'День без поста'],
  };
  const TEMPI = {
    triodio: ['Triodio', 'Τριώδιο', 'Triod', 'Тріодь', 'Триодь'], quaresima: ['Grande Quaresima', 'Μεγάλη Τεσσαρακοστή', 'Postul Mare', 'Великий піст', 'Великий пост'], palme: ['Lazzaro e le Palme', 'Λάζαρος και Βάια', 'Lazăr și Florii', 'Лазарева субота і Вербна неділя', 'Лазарева суббота и Вербное'], passione: ['Settimana Santa', 'Μεγάλη Εβδομάδα', 'Săptămâna Mare', 'Страсний тиждень', 'Страстная седмица'], luminosa: ['Settimana luminosa', 'Διακαινήσιμος Εβδομάδα', 'Săptămâna Luminată', 'Світлий тиждень', 'Светлая седмица'], pentecostario: ['Tempo pasquale', 'Πεντηκοστάριο', 'Penticostar', 'Період П’ятдесятниці', 'Пятидесятница'], apostoli: ['Digiuno degli Apostoli', 'Νηστεία των Αγίων Αποστόλων', 'Postul Sfinților Apostoli', 'Петрів піст', 'Петров пост'], dormizione: ['Digiuno della Dormizione', 'Νηστεία του Δεκαπενταυγούστου', 'Postul Adormirii', 'Успенський піст', 'Успенский пост'], natale: ['Digiuno della Natività', 'Νηστεία των Χριστουγέννων', 'Postul Crăciunului', 'Різдвяний піст', 'Рождественский пост'], dodici: ['Dodici giorni', 'Δωδεκαήμερο', 'Cele douăsprezece zile', 'Святки', 'Святки'], '': ['', '', '', '', ''],
  };
  const iL = l => Math.max(0, ORDINE.indexOf(l)), parola = (k, l) => PAROLE[k][iL(l)], greci = 'αʹ βʹ γʹ δʹ εʹ ϛʹ ζʹ ηʹ θʹ'.split(' ').map(x => x[0]);
  /** cifre greche: 24 → κδʹ */
  const cifraGreca = n => (n >= 100 ? 'ρστυφχψω'[Math.floor(n / 100) - 1] : '') + (n % 100 >= 10 ? 'ικλμνξοπϟ'[Math.floor(n % 100 / 10) - 1] : '') + (n % 10 ? greci[n % 10 - 1] : '') + 'ʹ';
  const TONIEL = ['', 'Αʹ', 'Βʹ', 'Γʹ', 'Δʹ', 'πλάγιος Αʹ', 'πλάγιος Βʹ', 'Βαρύς', 'πλάγιος Δʹ'];
  const nomeTono = (t, l) => !t ? '' : l === 'el' ? t === 7 ? 'Βαρύς ήχος' : 'Ήχος ' + TONIEL[t] : parola('tono', l) + ' ' + (l === 'uk' || l === 'ru' ? t + '-й' : l === 'ro' ? 'al ' + t + '-lea' : t);
  const maiuscola = t => t ? t[0].toLocaleUpperCase() + t.slice(1) : '';

  /* ---------- tabelle caricate: DATI.it = { santi: { 'mm-gg': nome }, feste: { id: {...} } } ---------- */
  const DATI = {}, attese = {}; let FISSE = {}, MOBILI = {}, META = {}, ICONE = {};
  /** feste: [id, quando, grado, icona] uguali per tutte le lingue */
  function tabella(t) { META = {}; FISSE = {}; MOBILI = {}; for (const [id, q, grado, icona, extra] of t.feste) { META[id] = { id, q, grado, icona, ...extra }; if (typeof q === 'number') (MOBILI[q] ||= []).push(id); else (FISSE[q] ||= []).push(id); } META_ICONA = t.icona; CLASSI = t.classe || {}; ICONE = t.icone || {}; }
  let META_ICONA = {}, CLASSI = {}; const INNI = {};
  /** gli Slavi ricordano Caterina il 24 novembre e Clemente il 25, gli altri il contrario */
  const suo = (md, l) => (l === 'uk' || l === 'ru') && { '11-24': '11-25', '11-25': '11-24' }[md] || md;
  /** feste del giorno, dalla più grande; con gli spostamenti di Giorgio, Marco, della Protezione greca, dei progenitori di Cristo */
  function festeDi(n, l, antico) {
    const e = ecclesiale(n, antico), md = due(e.m) + '-' + due(e.g), off = n - pasqua(civile(n).a), s = civile(n).s, ids = [...(MOBILI[off] || [])];
    const sposta = { giorgio: d => d < 0 ? 1 - d : 0, marco: d => d < 0 ? 2 - d : 0 };
    for (const id of FISSE[suo(md, l)] || []) { const f = META[id]; if (f.solo && !f.solo.includes(l) || f.non && f.non.includes(l)) continue; if (sposta[id] && sposta[id](off)) continue; ids.push(id); }
    for (const id in sposta) { const f = META[id]; if (!f || off !== (id === 'giorgio' ? 1 : 2)) continue; const [m, g] = f.q.split('-').map(Number), k = num(ecclesiale(n, antico).a, m, g) + (antico ? scarto(civile(n).a) : 0); if (k - pasqua(civile(n).a) < 0) ids.push(id); }
    if (s === 0 && md >= '12-11' && md <= '12-17' && META.progenitori) ids.push('progenitori'); if (s === 0 && md >= '12-18' && md <= '12-24' && META['prima-natale']) ids.push('prima-natale');
    return ids.map(id => META[id]).sort((a, b) => b.grado - a.grado);
  }

  /** tutto di un giorno */
  function giorno(n, l = 'it', antico = false) {
    const c = civile(n), e = ecclesiale(n, antico), md = due(e.m) + '-' + due(e.g), off = n - pasqua(c.a), D = DATI[l] || { santi: {}, feste: {} }, F = festeDi(n, l, antico), f = F[0], T = f && D.feste[f.id] || {}, sm = suo(md, l), santo = D.santi[sm] || '', dg = digiuno(off, md, c.s), t = tono(n), tp = tempo(off, md);
    const grado = f ? f.grado : 0, dopoP = c.s === 0 && off > 56 ? (off - 49) / 7 : c.s === 0 && off < -70 ? (n - pasqua(c.a - 1) - 49) / 7 : 0;
    const suaIcona = f && (f.icona || typeof f.q === 'string' && !f.q.startsWith('99')), icona = f && f.icona || META_ICONA[sm] || '', nome = f ? T.t || f.id : santo;
    return { n, iso: iso(n), a: c.a, m: c.m, g: c.g, s: c.s, domenica: c.s === 0, md, eccl: e, off, festa: f ? { id: f.id, nome: T.n || T.t || f.id, titolo: T.t || f.id, breve: T.b || T.t || f.id, verso: T.v || '', saluto: T.s || '', grado: f.grado, madre: !!f.madre } : null, altre: F.slice(1).map(x => (D.feste[x.id] || {}).t).filter(Boolean), nome, breve: f ? T.b || T.t || f.id : santo, santo, icona, didascalia: suaIcona ? nome : santo, classe: CLASSI[sm] || '', iconaSanto: META_ICONA[sm] || '', grado, rosso: c.s === 0 || grado >= 3, digiuno: dg, digiunoNome: DIGIUNI[dg][iL(l)], tono: t, tonoNome: nomeTono(t, l), tempo: tp, tempoNome: TEMPI[tp][iL(l)], sett: SETT[l][c.s], sett2: SETT2[l][c.s], mese: MESE[l][c.m - 1], dopoPentecoste: dopoP ? parola('dopoPentecoste', l).replace('#', dopoP) : '' };
  }
  const data = (n, l, anno = false) => { const c = civile(n); return c.g + ' ' + MESE[l][c.m - 1] + (anno ? ' ' + c.a : ''); }, dataLunga = (n, l) => SETT[l][civile(n).s] + (l === 'it' ? ' ' : ', ') + data(n, l, true);
  /** mese: giorni e settimane di sette caselle, dal lunedì (o dalla domenica) */
  function mese(a, m, l, antico, daDomenica = false) {
    const p = num(a, m, 1), u = m === 12 ? num(a + 1, 1, 1) : num(a, m + 1, 1), giorni = []; for (let n = p; n < u; n++) giorni.push(giorno(n, l, antico));
    const v = (civile(p).s + (daDomenica ? 0 : 6)) % 7, settimane = []; for (let k = 0; k < Math.ceil((v + giorni.length) / 7); k++) settimane.push(Array.from({ length: 7 }, (_, i) => giorni[k * 7 + i - v] || null));
    return { a, m, nome: MESE0[l][m - 1], Nome: maiuscola(MESE0[l][m - 1]), di: MESE[l][m - 1], giorni, settimane, vuoti: v, principale: giorni.reduce((x, y) => y.grado > (x ? x.grado : 0) ? y : x, null), intestazioni: Array.from({ length: 7 }, (_, i) => { const s = (i + (daDomenica ? 0 : 1)) % 7; return { s, nome: SETT[l][s], breve: SETT2[l][s] }; }) };
  }
  const settimana = (n, l, antico, daDomenica = false) => { const s = civile(n).s, p = n - (daDomenica ? s : (s + 6) % 7); return Array.from({ length: 7 }, (_, i) => giorno(p + i, l, antico)); };
  const anno = (a, l, antico) => { const p = num(a, 1, 1), u = num(a + 1, 1, 1); return Array.from({ length: u - p }, (_, i) => giorno(p + i, l, antico)); };

  return { LINGUE, ORDINE, num, civile, iso, leggi, oggi, scarto, ecclesiale, pasqua, digiuno, tempo, tono, giorno, festeDi, data, dataLunga, mese, settimana, anno, parola, PAROLE, DIGIUNI, TEMPI, SETT, SETT2, MESE, MESE0, maiuscola, cifraGreca, nomeTono, DATI, tabella, get META() { return META; }, get ICONE() { return ICONE; }, dati(l, d) { DATI[l] = d; }, INNI, inni(l, d) { INNI[l] = d; }, MODELLI: {}, modello(id, m) { this.MODELLI[id] = { id, ...m }; } };
})();
if (typeof module !== 'undefined') module.exports = CALENDARIO;
