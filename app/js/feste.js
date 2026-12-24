/* Ciclostile · feste
   Una tabella di feste (nomi, versi, uffici in più lingue) incrociata con un insieme di composizioni.
   Ogni incrocio è un volantino come gli altri: si apre, si modifica, si esporta. Qui stanno le date, le parole comuni e gli aiuti per comporre in ogni lingua.
   Contenuti in feste/feste-or.js e feste/feste-vo.js; composizioni in feste/varianti-or.js, varianti-or2.js e varianti-vo.js. */
'use strict';
const FESTE = (() => {
  const L5 = ['it', 'el', 'ro', 'uk', 'ru'], LINGUE = { it: 'Italiano', el: 'Ελληνικά', ro: 'Română', uk: 'Українська', ru: 'Русский' }, NOMI = { it: 'italiano', el: 'greco', ro: 'rumeno', uk: 'ucraino', ru: 'russo' };
  const GRUPPI = { or: { n: 'Feste ortodosse', area: 'fo', lingue: L5 }, vo: { n: 'Feste, rito antico', area: 'fv', lingue: ['it'] } }, TUTTE = [], VARIANTI = { or: [], vo: [] };

  /* ---------- date ---------- */
  const GIORNO = 864e5, utc = (a, m, g) => new Date(Date.UTC(a, m - 1, g)), piu = (d, n) => new Date(+d + n * GIORNO), oggi = () => { const d = new Date(); return utc(d.getFullYear(), d.getMonth() + 1, d.getDate()); };
  /** Pasqua: antica = calcolo giuliano (tutte le Chiese ortodosse), altrimenti gregoriana */
  function pasqua(a, antica) {
    if (antica) { const d = (19 * (a % 19) + 15) % 30, e = (2 * (a % 4) + 4 * (a % 7) - d + 34) % 7, t = d + e + 114; return piu(utc(a, Math.floor(t / 31), t % 31 + 1), 13); }
    const g = a % 19, c = Math.floor(a / 100), h = (c - Math.floor(c / 4) - Math.floor((8 * c + 13) / 25) + 19 * g + 15) % 30, i = h - Math.floor(h / 28) * (1 - Math.floor(29 / (h + 1)) * Math.floor((21 - g) / 11)), j = (a + Math.floor(a / 4) + i + 2 - c + Math.floor(c / 4)) % 7, l = i - j, m = 3 + Math.floor((l + 40) / 44); return utc(a, m, l + 28 - 31 * Math.floor(m / 4));
  }
  const dom = d => d.getUTCDay();
  /** giorno della festa nell'anno a: q = [mese, giorno] fissa, numero = giorni dalla Pasqua, funzione(anno, Pasqua) → data */
  function nelAnno(f, a, l, vecchio) {
    const or = f.gruppo === 'or', P = pasqua(a, or); if (typeof f.q === 'number') return piu(P, f.q); if (typeof f.q === 'function') return f.q(a, P);
    let d = piu(utc(a, ...f.q), vecchio ? 13 : 0); if (f.sposta) d = f.sposta(d, vecchio ? pasqua(d.getUTCFullYear(), or) : P, l) || d; return d;
  }
  /** la prossima volta che cade (o quella dell'anno chiesto) */
  function quando(f, { lingua = 'it', anno, calendario = 'lingua', da } = {}) {
    const vecchio = f.gruppo === 'or' && Array.isArray(f.q) && (calendario === 'antico' || calendario === 'lingua' && lingua === 'ru'), y = anno || (da || oggi()).getUTCFullYear(), D = [y - 1, y, y + 1].map(a => nelAnno(f, a, lingua, vecchio));
    return { d: anno ? D.find(d => d.getUTCFullYear() === anno) || D[1] : D.find(d => d >= (da || oggi())) || D[2], vecchio };
  }

  /* ---------- parole comuni, nell'ordine italiano, greco, rumeno, ucraino, russo ---------- */
  const SETT = { it: 'domenica lunedì martedì mercoledì giovedì venerdì sabato', el: 'Κυριακή Δευτέρα Τρίτη Τετάρτη Πέμπτη Παρασκευή Σάββατο', ro: 'duminică luni marți miercuri joi vineri sâmbătă', uk: 'неділя понеділок вівторок середа четвер п’ятниця субота', ru: 'воскресенье понедельник вторник среда четверг пятница суббота' };
  const MESE = { it: 'gennaio febbraio marzo aprile maggio giugno luglio agosto settembre ottobre novembre dicembre', el: 'Ιανουαρίου Φεβρουαρίου Μαρτίου Απριλίου Μαΐου Ιουνίου Ιουλίου Αυγούστου Σεπτεμβρίου Οκτωβρίου Νοεμβρίου Δεκεμβρίου', ro: 'ianuarie februarie martie aprilie mai iunie iulie august septembrie octombrie noiembrie decembrie', uk: 'січня лютого березня квітня травня червня липня серпня вересня жовтня листопада грудня', ru: 'января февраля марта апреля мая июня июля августа сентября октября ноября декабря' };
  const MESE0 = { ...MESE, el: 'Ιανουάριος Φεβρουάριος Μάρτιος Απρίλιος Μάιος Ιούνιος Ιούλιος Αύγουστος Σεπτέμβριος Οκτώβριος Νοέμβριος Δεκέμβριος', uk: 'січень лютий березень квітень травень червень липень серпень вересень жовтень листопад грудень', ru: 'январь февраль март апрель май июнь июль август сентябрь октябрь ноябрь декабрь' };
  const INIZ = { it: 'L M M G V S D', el: 'Δ Τ Τ Π Π Σ Κ', ro: 'L M M J V S D', uk: 'П В С Ч П С Н', ru: 'П В С Ч П С В' };
  /** uffici: nome in cinque lingue */
  const UFFICI = {
    vespro: ['Grande Vespro', 'Μέγας Εσπερινός', 'Vecernia Mare', 'Велика вечірня', 'Великая вечерня'], veglia: ['Grande Veglia', 'Ιερά Αγρυπνία', 'Privegherea Mare', 'Всенічне бдіння', 'Всенощное бдение'], orthros: ['Mattutino', 'Όρθρος', 'Utrenia', 'Утреня', 'Утреня'], liturgia: ['Divina Liturgia', 'Θεία Λειτουργία', 'Sfânta Liturghie', 'Божественна літургія', 'Божественная литургия'],
    basilio: ['Liturgia di san Basilio', 'Θεία Λειτουργία του Μεγάλου Βασιλείου', 'Liturghia Sfântului Vasile cel Mare', 'Літургія святого Василія Великого', 'Литургия святителя Василия Великого'], doni: ['Liturgia dei Doni Presantificati', 'Προηγιασμένη Θεία Λειτουργία', 'Liturghia Darurilor mai înainte sfințite', 'Літургія Передосвячених Дарів', 'Литургия Преждеосвященных Даров'], ore: ['Grandi Ore', 'Μεγάλες Ώρες', 'Ceasurile Împărătești', 'Царські часи', 'Царские часы'],
    acque: ['Benedizione delle acque', 'Μέγας Αγιασμός', 'Sfințirea cea Mare a apei', 'Велике освячення води', 'Великое освящение воды'], rami: ['Benedizione delle palme', 'Ευλογία των βαΐων', 'Binecuvântarea stâlpărilor', 'Освячення верби', 'Освящение ваий'], candele: ['Benedizione delle candele', 'Ευλογία των κεριών', 'Sfințirea lumânărilor', 'Освячення свічок', 'Освящение свечей'], frutti: ['Benedizione dell’uva e dei frutti', 'Ευλογία των σταφυλών', 'Binecuvântarea strugurilor', 'Освячення плодів', 'Освящение плодов'], pani: ['Benedizione dei pani', 'Αρτοκλασία', 'Litia și binecuvântarea pâinilor', 'Благословення хлібів', 'Благословение хлебов'],
    epitafio: ['Lamenti e processione dell’Epitafio', 'Επιτάφιος Θρήνος και περιφορά του Επιταφίου', 'Prohodul Domnului și procesiunea', 'Чин поховання і обхід з плащаницею', 'Чин погребения и крестный ход с Плащаницей'], sepolcro: ['Vespro della Deposizione', 'Εσπερινός της Αποκαθηλώσεως', 'Vecernia Scoaterii Sfântului Aer', 'Винесення плащаниці', 'Вынос Плащаницы'], mezzanotte: ['Ufficio di mezzanotte', 'Μεσονυκτικό', 'Miezonoptica', 'Полуношниця', 'Полунощница'], luce: ['Annuncio della Risurrezione', 'Τελετή της Αναστάσεως', 'Slujba Învierii', 'Хресний хід і пасхальна утреня', 'Крестный ход и пасхальная утреня'], pasqua: ['Divina Liturgia di Pasqua', 'Αναστάσιμη Θεία Λειτουργία', 'Liturghia Pascală', 'Пасхальна літургія', 'Пасхальная литургия'], amore: ['Vespro dell’Amore', 'Εσπερινός της Αγάπης', 'Vecernia Pascală', 'Пасхальна вечірня', 'Пасхальная вечерня'], ginocchia: ['Vespro della Genuflessione', 'Εσπερινός της Γονυκλισίας', 'Vecernia plecării genunchilor', 'Вечірня з колінопреклонними молитвами', 'Вечерня с коленопреклонными молитвами'],
    dormizione: ['Lamenti alla Madre di Dio', 'Εγκώμια της Θεοτόκου', 'Prohodul Maicii Domnului', 'Чин поховання Богородиці', 'Чин погребения Богородицы'], processione: ['Processione con l’icona', 'Λιτάνευση της ιερής εικόνας', 'Procesiune cu icoana', 'Хресний хід з іконою', 'Крестный ход с иконой'], canone: ['Grande Canone di sant’Andrea', 'Μέγας Κανών', 'Canonul cel Mare', 'Великий канон Андрія Критського', 'Великий канон Андрея Критского'], acatisto: ['Inno Akàthistos', 'Ακάθιστος Ύμνος', 'Imnul Acatist', 'Акафіст', 'Акафист'], cena: ['Pranzo insieme', 'Τράπεζα της αγάπης', 'Agapă frățească', 'Братська трапеза', 'Братская трапеза'],
  };
  const PAROLE = {
    programma: ['Programma delle celebrazioni', 'Πρόγραμμα Ιερών Ακολουθιών', 'Programul slujbelor', 'Розклад богослужінь', 'Расписание богослужений'], invito: ['Vi aspettiamo', 'Σας περιμένουμε', 'Vă așteptăm cu drag', 'Чекаємо на вас', 'Ждём вас'], tutti: ['Tutti sono benvenuti', 'Όλοι είστε καλοδεχούμενοι', 'Toți sunt bineveniți', 'Раді всім', 'Рады всем'], festa: ['Buona festa', 'Χρόνια πολλά', 'La mulți ani', 'Зі святом', 'С праздником'], patrono: ['Festa patronale', 'Ιερά Πανήγυρις', 'Hramul parohiei', 'Храмове свято', 'Престольный праздник'], tropario: ['Tropario', 'Απολυτίκιο', 'Troparul', 'Тропар', 'Тропарь'], versetto: ['Versetto', 'Στίχος', 'Stih', 'Стих', 'Стих'],
    libretto: ['Testi per i fedeli', 'Ακολουθία της εορτής', 'Slujba sărbătorii', 'Служба свята', 'Служба праздника'], dove: ['Dove', 'Πού', 'Unde', 'Де', 'Где'], quando: ['Quando', 'Πότε', 'Când', 'Коли', 'Когда'], poi: ['Dopo la Liturgia restiamo insieme per un rinfresco', 'Μετά τη Θεία Λειτουργία ακολουθεί κέρασμα', 'După Sfânta Liturghie rămânem împreună la o agapă', 'Після літургії запрошуємо на частування', 'После литургии приглашаем на угощение'], confessioni: ['Confessioni mezz’ora prima della Liturgia', 'Εξομολόγηση μισή ώρα πριν από τη Λειτουργία', 'Spovedanie cu o jumătate de oră înainte de Liturghie', 'Сповідь за пів години до літургії', 'Исповедь за полчаса до литургии'], avviso: ['Avviso', 'Ανακοίνωση', 'Anunț', 'Оголошення', 'Объявление'], auguri: ['Auguri dalla nostra parrocchia', 'Ευχές από την ενορία μας', 'Urări din partea parohiei noastre', 'Вітання від нашої парафії', 'Поздравления от нашего прихода'], anno: ['anno del Signore', 'Έτος Κυρίου', 'Anul Domnului', 'рік Божий', 'лета Господня'], vecchio: ['calendario antico', 'παλαιό ημερολόγιο', 'stil vechi', 'за старим стилем', 'по старому стилю'],
  };
  const ENTE = ['Parrocchia ortodossa di San Nicola', 'Ορθόδοξη Ενορία Αγίου Νικολάου', 'Parohia ortodoxă „Sfântul Nicolae”', 'Православна парафія Святого Миколая', 'Православный приход Святителя Николая'], ENTEVO = 'Rettoria di San Girolamo';
  /** schemi di uffici: [giorni dalla festa, ora, nome] */
  const SCHEMI = {
    festa: [[-1, '18.00', 'vespro'], [0, '9.00', 'orthros'], [0, '10.30', 'liturgia']], veglia: [[-1, '18.30', 'veglia'], [0, '9.30', 'orthros'], [0, '10.30', 'liturgia']], santo: [[-1, '18.30', 'vespro'], [0, '9.00', 'orthros'], [0, '10.00', 'liturgia']], sera: [[0, '18.30', 'vespro'], [0, '19.30', 'liturgia']],
    natale: [[-1, '9.00', 'ore'], [-1, '17.30', 'veglia'], [0, '10.30', 'liturgia']], teofania: [[-1, '9.00', 'basilio'], [-1, '11.00', 'acque'], [0, '10.00', 'liturgia'], [0, '11.30', 'acque']], candele: [[-1, '18.30', 'vespro'], [0, '18.00', 'liturgia'], [0, '19.15', 'candele']], palme: [[-1, '18.00', 'vespro'], [0, '10.00', 'liturgia'], [0, '11.30', 'rami']], venerdi: [[0, '9.00', 'ore'], [0, '16.00', 'sepolcro'], [0, '20.00', 'epitafio']], pasqua: [[-1, '23.00', 'mezzanotte'], [0, '0.00', 'luce'], [0, '1.00', 'pasqua'], [0, '11.00', 'amore']], pentecoste: [[-1, '18.00', 'vespro'], [0, '10.00', 'liturgia'], [0, '11.30', 'ginocchia']], frutti: [[-1, '18.30', 'vespro'], [0, '10.00', 'liturgia'], [0, '11.15', 'frutti']], dormizione: [[-1, '18.30', 'vespro'], [-1, '19.30', 'dormizione'], [0, '10.00', 'liturgia']], quaresima: [[-1, '18.00', 'vespro'], [0, '9.00', 'orthros'], [0, '10.30', 'basilio']], patrono: [[-1, '18.00', 'vespro'], [-1, '19.00', 'pani'], [0, '10.00', 'liturgia'], [0, '11.30', 'processione']], canone: [[-3, '18.30', 'canone'], [-1, '18.00', 'vespro'], [0, '10.30', 'basilio']], doni: [[-1, '18.30', 'vespro'], [0, '18.00', 'doni']],
  };
  /** rito antico: solo italiano, con le parole degli avvisi sacri */
  const UFFICIVO = { letta: 'Messa letta', cantata: 'Messa cantata', solenne: 'Messa solenne', vespri: 'Vespri', primi: 'Primi Vespri', secondi: 'Secondi Vespri', rosario: 'Santo Rosario', confessioni: 'Confessioni', benedizione: 'Benedizione eucaristica', mattutino: 'Mattutino cantato', notte: 'Messa della notte', aurora: 'Messa dell’aurora', giorno: 'Messa del giorno', ceneri: 'Imposizione delle Ceneri e Messa', crucis: 'Via Crucis', rami: 'Benedizione delle palme e processione', cena: 'Messa nella Cena del Signore', adorazione: 'Adorazione al Sepolcro', tenebre: 'Ufficio delle Tenebre', passione: 'Azione liturgica della Passione', veglia: 'Veglia pasquale', processione: 'Processione', corpus: 'Processione con il Santissimo', candele: 'Benedizione delle candele e processione', litanie: 'Litanie dei santi e processione', tedeum: 'Te Deum di ringraziamento', creator: 'Canto del Veni Creator', consacrazione: 'Consacrazione a Cristo Re e benedizione', riparazione: 'Atto di riparazione e benedizione', requiem: 'Messa da Requiem', assoluzione: 'Assoluzione al tumulo', cimitero: 'Benedizione delle tombe', gola: 'Benedizione della gola', gesso: 'Benedizione dell’acqua e del gesso', pane: 'Benedizione del pane', fiaccole: 'Processione con le fiaccole', litaniemaria: 'Litanie e benedizione' };
  const SCHEMIVO = {
    prima: [[-1, '18.00', 'primi'], [0, '8.00', 'letta'], [0, '10.30', 'solenne'], [0, '17.30', 'secondi']], domenica: [[0, '8.00', 'letta'], [0, '10.30', 'cantata'], [0, '17.30', 'vespri']], sera: [[0, '17.45', 'rosario'], [0, '18.30', 'cantata']], santo: [[0, '7.30', 'letta'], [0, '18.30', 'cantata']], natale: [[-1, '23.00', 'mattutino'], [-1, '24.00', 'notte'], [0, '8.30', 'aurora'], [0, '10.30', 'giorno'], [0, '17.30', 'vespri']], anno: [[-1, '18.00', 'tedeum'], [0, '10.30', 'cantata'], [0, '17.30', 'creator']], epifania: [[-1, '18.00', 'gesso'], [0, '8.00', 'letta'], [0, '10.30', 'solenne'], [0, '17.30', 'secondi']],
    candele: [[0, '18.00', 'candele'], [0, '18.30', 'cantata']], gola: [[0, '18.00', 'gola'], [0, '18.30', 'letta']], ceneri: [[0, '7.30', 'ceneri'], [0, '18.30', 'ceneri'], [0, '20.30', 'crucis']], quaresima: [[0, '8.00', 'letta'], [0, '10.30', 'cantata'], [0, '17.00', 'crucis']], palme: [[0, '8.00', 'letta'], [0, '10.00', 'rami'], [0, '10.45', 'cantata']], giovedi: [[0, '18.00', 'cena'], [0, '19.30', 'adorazione'], [0, '21.30', 'tenebre']], venerdi: [[0, '9.00', 'tenebre'], [0, '15.00', 'passione'], [0, '20.30', 'crucis']], sabato: [[0, '9.00', 'tenebre'], [0, '22.30', 'veglia']], pasqua: [[0, '8.00', 'letta'], [0, '10.30', 'solenne'], [0, '17.30', 'vespri']],
    rogazioni: [[0, '6.45', 'litanie'], [0, '7.30', 'letta']], corpus: [[0, '18.00', 'solenne'], [0, '19.15', 'corpus'], [0, '20.15', 'benedizione']], cuore: [[0, '17.45', 'rosario'], [0, '18.30', 'cantata'], [0, '19.30', 'riparazione']], cristore: [[0, '8.00', 'letta'], [0, '10.30', 'solenne'], [0, '17.00', 'consacrazione']], defunti: [[0, '7.30', 'letta'], [0, '10.30', 'requiem'], [0, '11.30', 'assoluzione'], [0, '15.30', 'cimitero']], maria: [[0, '17.45', 'rosario'], [0, '18.30', 'cantata'], [0, '19.30', 'litaniemaria']], fiaccole: [[0, '18.00', 'rosario'], [0, '18.30', 'cantata'], [0, '20.45', 'fiaccole']], pane: [[0, '18.30', 'cantata'], [0, '19.30', 'pane']],
  };
  const PAROLEVO = { programma: 'Orario delle celebrazioni', invito: 'I fedeli sono invitati', tutti: 'Libretti latino e italiano all’ingresso', festa: 'Buona festa', patrono: 'Festa patronale', tropario: 'Introito', versetto: 'Versetto', libretto: 'Testi della Messa, latino e italiano', dove: 'Dove', quando: 'Quando', poi: 'Confessioni mezz’ora prima di ogni Messa', confessioni: 'Confessioni mezz’ora prima di ogni Messa', avviso: 'Avviso sacro', auguri: 'Con gli auguri della Rettoria', anno: 'Anno', vecchio: '', epistola: 'Epistola', vangelo: 'Vangelo', introito: 'Introito', messale: 'Messale romano del 1962' };
  const CLASSI = { I: 'Festa di I classe', II: 'Festa di II classe', III: 'Festa di III classe', dom1: 'Domenica di I classe', dom2: 'Domenica di II classe', feria1: 'Feria di I classe', memoria: 'Commemorazione', votiva: 'Messa votiva' }, PARAMENTI = { bianco: ['Paramenti bianchi', '#f3ecdb'], rosso: ['Paramenti rossi', '#a3202b'], verde: ['Paramenti verdi', '#23694a'], viola: ['Paramenti violacei', '#54306e'], nero: ['Paramenti neri', '#1a1718'], rosa: ['Paramenti rosacei', '#d58a96'] };

  /* ---------- colori: per ogni aria tre vestiti, chiaro, scuro, vivo; carta, testo, uno, due, tre ---------- */
  const TINTE = {
    notte: [['#f7f2e6', '#17233b', '#1f4a86', '#b98a2a', '#8f2f2a'], ['#14213a', '#f7efdc', '#e6b44c', '#86a9d4', '#d9785a'], ['#1d4f91', '#ffffff', '#f7d27a', '#0f2a52', '#dfe6ee']],
    porpora: [['#f8f1e7', '#2b1216', '#8a1c2c', '#b9862a', '#3b5268'], ['#3d0f1b', '#f9ecd9', '#e8b650', '#d9a09a', '#9db2c2'], ['#971d2c', '#fffaf0', '#f6cf74', '#4a0c17', '#f0dcc4']],
    bosco: [['#f4f2e4', '#14271d', '#1f6a45', '#b3862a', '#8a3324'], ['#0f2e23', '#f3eeda', '#e0b852', '#8fbd9e', '#dd8a5c'], ['#1a6446', '#fdfaf0', '#f3d377', '#0b3023', '#dbe3c6']],
    avorio: [['#fbf6ea', '#2a2018', '#94451b', '#b1842f', '#3f5a4c'], ['#2c211a', '#f8ecd6', '#e5ae50', '#cf9a75', '#a3bba7'], ['#8a3d18', '#fff7e6', '#f6cb70', '#45200c', '#f1ddb8']],
    celeste: [['#f3f6f3', '#152a35', '#1f617f', '#b98a2f', '#93403a'], ['#10303f', '#f0f5ee', '#e8c163', '#96c8d5', '#e09a7a'], ['#22698a', '#ffffff', '#ffdf86', '#0c303f', '#dcebe9']],
    vino: [['#f7f0ea', '#28141f', '#6d1f43', '#b28733', '#44604f'], ['#2f1220', '#f7e9df', '#e3b259', '#cf93a8', '#9ebaa6'], ['#74204a', '#fff8f2', '#f4cb7b', '#3a0c22', '#eed9d3']],
    oliva: [['#f6f3e3', '#23240f', '#5e6420', '#a9782a', '#7c2f25'], ['#26290f', '#f5f0d8', '#e2bd5b', '#b3bb78', '#dd8c62'], ['#5c6320', '#fffdf0', '#f8dc85', '#2c300c', '#e5e4c2']],
    rame: [['#f9f1e6', '#2c1a10', '#a03c1a', '#b4822d', '#2f5560'], ['#33190f', '#fbecd9', '#efb458', '#de9a72', '#93b8bf'], ['#a63d18', '#fffaf2', '#ffd98a', '#521a07', '#f5dcc3']],
    neve: [['#ffffff', '#1a1c20', '#a32020', '#b08a3a', '#2d4a63'], ['#22262c', '#f6f4ee', '#e3bd66', '#aab6c4', '#de8671'], ['#b02222', '#ffffff', '#ffe0a0', '#5a0d0d', '#f6dedb']],
    lutto: [['#f2efe8', '#161514', '#5b1a1a', '#927a48', '#4a4f55'], ['#151413', '#efe8da', '#c9a45a', '#8f8a80', '#b4604f'], ['#4a1218', '#f8ede0', '#e0b868', '#230609', '#d8cabb']],
    mare: [['#f2f5f1', '#0f2a2e', '#0f6066', '#b98b30', '#96432f'], ['#0b2d33', '#eef4ec', '#e9c162', '#83c0bd', '#e29574'], ['#0f6a70', '#ffffff', '#ffe08c', '#06353a', '#d5e9e4']],
    giacinto: [['#f5f2f1', '#241d33', '#4d3a7a', '#b0873a', '#7a3040'], ['#231b36', '#f3edf0', '#e4bb62', '#b3a2d6', '#dd8f86'], ['#51407f', '#ffffff', '#fbda84', '#2a1f47', '#e3dcec']],
  };

  /* ---------- il pacchetto di testi e segni che ogni composizione riceve ---------- */
  const alta = s => s.charAt(0).toLocaleUpperCase() + s.slice(1), ore = { it: h => 'ore ' + h, el: h => 'ώρα ' + h.replace('.', ':'), ro: h => 'ora ' + h.replace('.', ':'), uk: h => (/^11/.test(h) ? 'об ' : 'о ') + h.replace('.', ':'), ru: h => 'в ' + h.replace('.', ':') };
  function dataIn(d, l) {
    const g = d.getUTCDate(), s = SETT[l].split(' ')[dom(d)], m = MESE[l].split(' ')[d.getUTCMonth()], n = g === 1 && l === 'it' ? '1°' : g === 1 && l === 'el' ? '1η' : '' + g, corta = n + ' ' + m, giorno = alta(s) + (l === 'it' || l === 'el' ? ' ' : ', ') + corta;
    return { d, g, n, s: alta(s), m, mese: MESE0[l].split(' ')[d.getUTCMonth()], a: d.getUTCFullYear(), corta, giorno, piena: giorno + ' ' + d.getUTCFullYear(), num: String(g).padStart(2, '0') + '.' + String(d.getUTCMonth() + 1).padStart(2, '0') };
  }
  function pacchetto(f, l, o = {}) {
    const i = Math.max(0, L5.indexOf(l)), di = a => Array.isArray(a) ? a[i] ?? a[0] : a, vo = f.gruppo === 'vo', w = vo ? PAROLEVO : Object.fromEntries(Object.entries(PAROLE).map(([k, a]) => [k, a[i]])), { d, vecchio } = quando(f, { ...o, lingua: l }), D = o.dati || {}, US = vo ? UFFICIVO : UFFICI;
    const uffici = (Array.isArray(f.u) ? f.u : vo ? SCHEMIVO[f.u || 'santo'] : SCHEMI[f.u || 'festa']).map(([n, h, k]) => { const x = dataIn(piu(d, n), l); return { n, giorno: x.giorno, data: x, ora: ore[l](h), h: l === 'it' ? h : h.replace('.', ':'), nome: US[k] ? di(US[k]) : di(k) }; });
    return { l, f, w, icona: f.icona && ICONE[f.icona] ? f.icona : null, nome: di(f.nome), titolo: di(f.titolo), breve: di(f.breve), verso: di(f.verso), canto: di(f.canto) || di(f.verso), fonte: di(f.fonte) || '', saluto: di(f.saluto) || w.festa, data: dataIn(d, l), vecchia: vecchio ? alta(dataIn(piu(d, -13), l).corta) + ' ' + w.vecchio : '', uffici, giorni: uffici.reduce((G, u) => { const g = G.at(-1); if (g && g.n === u.n) g.voci.push(u); else G.push({ n: u.n, giorno: u.giorno, data: u.data, voci: [u] }); return G; }, []),
      ente: D.ente || (vo ? ENTEVO : ENTE[i]), indirizzo: [D.indirizzo, D.luogo].filter(Boolean).join(', ') || 'Via del Porto 14, Castelmora', contatto: [D.telefono, D.sito || D.email].filter(Boolean).join(', ') || (vo ? '000 000 0000, sangirolamo.example' : '000 000 0000, sannicola.example'),
      ...(vo ? { versoIt: f.versoIt || '', cantoIt: f.cantoIt || '', grado: CLASSI[f.classe] || '', paramenti: (PARAMENTI[f.colore] || PARAMENTI.bianco)[0], tessuto: (PARAMENTI[f.colore] || PARAMENTI.bianco)[1], colore: f.colore || 'bianco', epistola: f.epistola || '', vangelo: f.vangelo || '', stazione: f.stazione || '', segni: f.segni || [f.segno || ['croce', { tipo: 'greca' }]] } : {}),
      segno: f.segno || f.segni?.[0] || ['croce', { tipo: 'greca' }], banda: f.banda || 'girali', motivo: f.motivo || 'croci', cornice: f.cornice || 'doppia', slava: l === 'uk' || l === 'ru', in: k => pacchetto(f, k, o), mese: (x = d) => griglia(x), iniziali: INIZ[l].split(' '), uno: a => di(a) };
  }
  /** giorni del mese in settimane che cominciano di lunedì */
  function griglia(d) { const a = d.getUTCFullYear(), m = d.getUTCMonth(), v = (dom(utc(a, m + 1, 1)) + 6) % 7, n = new Date(Date.UTC(a, m + 1, 0)).getUTCDate(), G = []; for (let i = 0; i < v; i++) G.push(null); for (let g = 1; g <= n; g++) G.push(g); while (G.length % 7) G.push(null); return Array.from({ length: G.length / 7 }, (_, r) => G.slice(r * 7, r * 7 + 7)); }

  /* ---------- aiuti per comporre: misurano il testo vero, così ogni lingua ha il suo corpo e i suoi a capo ---------- */
  const alt = (K, F) => ((K.righe.length - 1) * K.il + F.cap / F.upm * K.c) * PT, capo = (p, s, st) => voceFont(p.componi(s, 1e4, { ...st, c: 10, intero: 1 }).par[0][0].f), stile = st => ({ f: 'garamond', v: 'r', al: 'l', ...st });
  const Q = {
    /** corpo più grande con cui il testo sta in w × h; il = interlinea in proporzione */
    entra(p, s, w, h, st = {}, max = 40, min = 8) { st = stile(st); if (p.raccolta) return min; const F = capo(p, s, st), sta = c => { const K = p.componi(s, w, { ...st, c, il: c * (st.il || 1.24) }); return alt(K, F) <= h && K.righe.every(r => r.w <= w + .05); }; if (sta(max)) return max; let a = min, b = max; for (let i = 0; i < 9; i++) { const c = (a + b) / 2; if (sta(c)) a = c; else b = c; } return Math.floor(a * 10) / 10; },
    /** testo che riempie un riquadro; o.v: 'm' in mezzo, 'b' in basso. Restituisce corpo, cima e fondo veri */
    testo(p, x, y, w, h, s, st = {}, o = {}) { const il = st.il || 1.24, c = o.c || Q.entra(p, s, w, h, st, o.max || 14, o.min || 8), S = { ...stile(st), c, il: c * il }; let H = 0; if (!p.raccolta) { const K = p.componi(s, w, S); H = alt(K, capo(p, s, S)); } const y0 = o.v === 'm' ? y + (h - H) / 2 : o.v === 'b' ? y + h - H : y; p.t(x, y0, w, s, S); return { c, y: y0, fine: y0 + H, h: H }; },
    /** titolo: sceglie da solo quante righe fare (o.righe [da, a]) e dove andare a capo, per avere il corpo più grande */
    titolo(p, x, y, w, h, s, st = {}, o = {}) {
      st = stile(st); const ilk = st.il || 1.02, max = o.max || 120, [da, a] = o.righe || [1, 4]; let M = { c: o.min || 10, righe: [s] };
      if (!p.raccolta) {
        const F = capo(p, s, st), k = F.cap / F.upm, P = s.split(' '), lar = {}, L = (i, j) => lar[i + '-' + j] ??= p.componi(P.slice(i, j).join(' '), 1e4, { ...st, c: 100, intero: 1 }).righe[0].w; M = { c: 0, voto: 0 };
        const prova = (i, n, tagli, brutti) => { if (n === 1) { chiudi([...tagli, P.length], brutti); return; } for (let j = i + 1; j <= P.length - n + 1; j++) prova(j, n - 1, [...tagli, j], brutti + (P[j - 1].length <= 3 && !/\d/.test(P[j - 1]) ? 1 : 0)); };   // una riga non finisce con «di», «San», «του»
        const chiudi = (T, brutti) => { const n = T.length, R = T.map((t, i) => L(T[i - 1] || 0, t)), c = Math.min(max, w / Math.max(...R) * 99.6, h / PT / ((n - 1) * ilk + k)), voto = c * (1 - .15 * brutti) * (n > 1 && Math.min(...R) < Math.max(...R) * .3 ? .9 : 1); if (voto > M.voto * 1.04) M = { c, voto, righe: T.map((t, i) => P.slice(T[i - 1] || 0, t).join(' ')), k }; };
        for (let n = Math.min(da, P.length); n <= Math.min(a, P.length); n++) prova(0, n, [], 0);
      }
      const c = Math.floor(M.c * 10) / 10, n = M.righe.length, H = ((n - 1) * ilk + (M.k || .7)) * c * PT, y0 = o.v === 'm' ? y + (h - H) / 2 : o.v === 'b' ? y + h - H : y; p.t(x, y0, w, M.righe.join('\n'), { ...st, c, il: c * ilk, n: o.n || 'Titolo' }); return { c, y: y0, fine: y0 + H, h: H, n };
    },
    /** testo con il capolettera: la prima lettera alta o.righe righe, le prime righe rientrate, il resto a giustezza piena */
    capolettera(p, x, y, w, h, s, st = {}, o = {}) {
      st = stile(st); const n = o.righe || 3, il = st.il || 1.24, [, prima, resto] = s.match(/^([«„“"]?\P{M}\p{M}*)([^]*)$/u), S0 = stile({ f: o.f || st.f, v: o.v || 'b', col: o.col || 'uno' }), gap = o.gap || 2; if (p.raccolta) { p.t(x, y, w, prima, S0); return p.t(x, y, w, resto, st); }
      const F = capo(p, resto, st), F0 = capo(p, prima, S0), k = F.cap / F.upm, k0 = F0.cap / F0.upm; let M = null;
      const prova = c => { const c0 = ((n - 1) * il + k) * c / k0, wi = p.componi(prima, 1e4, { ...S0, c: c0, intero: 1 }).righe[0].w + gap, R = p.componi(resto, w - wi, { ...st, c, il: c * il }).righe, testa = R.slice(0, n).map(r => r.runs.map(q => q.s).join('').trim()).join(' '), coda = resto.slice(testa.length + (resto.length - resto.trimStart().length)).trim(), m = coda ? p.componi(coda, w, { ...st, c, il: c * il }).righe.length : 0; return { c, c0, wi, testa: resto.startsWith(' ') ? ' ' + testa : testa, coda, m, H: ((Math.max(n, Math.min(R.length, n) + m) - 1) * il + k) * c * PT }; };
      let a = o.min || 9, b = o.max || 16; for (let i = 0; i < 9; i++) { const c = (a + b) / 2; if (prova(c).H <= h) a = c; else b = c; } M = prova(Math.floor(a * 10) / 10);
      const y0 = o.vert === 'm' ? y + (h - M.H) / 2 : y; p.t(x, y0, M.wi, prima, { ...S0, c: M.c0, il: M.c0, n: 'Capolettera' }); p.t(x + M.wi, y0, w - M.wi, M.testa.trim(), { ...st, c: M.c, il: M.c * il }); if (M.coda) p.t(x, y0 + n * il * M.c * PT, w, M.coda, { ...st, c: M.c, il: M.c * il }); return { c: M.c, y: y0, fine: y0 + M.H, h: M.H };
    },
    disegni: {},
    /** tracciati pronti, in mm */
    arco: (x, y, w, h, k = 1) => 'M' + N(x) + ' ' + N(y + h) + 'V' + N(y + w / 2 * k) + 'A' + N(w / 2) + ' ' + N(w / 2 * k) + ' 0 0 1 ' + N(x + w) + ' ' + N(y + w / 2 * k) + 'V' + N(y + h) + 'Z',
    cerchio: (cx, cy, r) => 'M' + N(cx - r) + ' ' + N(cy) + 'A' + N(r) + ' ' + N(r) + ' 0 1 1 ' + N(cx + r) + ' ' + N(cy) + 'A' + N(r) + ' ' + N(r) + ' 0 1 1 ' + N(cx - r) + ' ' + N(cy) + 'Z', riquadro: (x, y, w, h) => 'M' + N(x) + ' ' + N(y) + 'H' + N(x + w) + 'V' + N(y + h) + 'H' + N(x) + 'Z',
    /** la figura dipinta senza il suo fondo d'oro: piedi in basso a y = base, centrata su cx. Senza icona disegna il segno della festa in un disco */
    figura(p, q, cx, base, w, o = {}) {
      if (!q.icona) { const x = cx - w / 2, y = base - w; if (Q.disegni[q.f.disegno]) { Q.disegni[q.f.disegno](p, q, x, y, w, { a: 'uno', b: 'carta', c: 'due', ...o }); return { x, y, w, h: w, capo: null }; } return Q.emblema(p, q, cx, base - w * .46, w * .42, o); } const I = ICONE[q.icona]; w = Math.min(w, I.w / 512 * 122); const x = cx - w / 2, y = base - w; p.img(q.icona, x, y, w, w, { maschera: I.s.replace(/([\d.]+) ([\d.]+)/g, (_, a, b) => N(x + a * w / 1000) + ' ' + N(y + b * w / 1000)), n: q.nome }); const [c] = I.capo || []; return { x, y, w, h: w, capo: c ? [x + c[0] * w / 1000, y + c[1] * w / 1000, c[2] * w / 1000] : null };
    },
    /** icona in un tondo, inquadrata sul volto; per le scene, la scena intera */
    tondo(p, q, cx, cy, r, o = {}) {
      if (!q.icona) { if (Q.disegni[q.f.disegno]) { p.e(cx, cy, r, { f: o.a || 'uno', n: 'Disco' }); p.e(cx, cy, r * .955, { s: o.c || 'due', sp: r * .014, n: 'Filo' }); const L = r * (Q.disegni[q.f.disegno].tondo || 1.36); Q.disegni[q.f.disegno](p, q, cx - L / 2, cy - L / 2, L, { a: o.b || 'carta', b: o.a || 'uno', c: o.c || 'due' }); if (o.s) p.e(cx, cy, r, { s: o.s, sp: o.sp || .6, n: 'Filo' }); return { cx, cy, r }; } return Q.emblema(p, q, cx, cy, r, o); } const I = ICONE[q.icona], [c] = I.capo || [], solo = c && I.capo.length === 1; p.e(cx, cy, r, { f: I.oro, n: 'Fondo d’oro' }); let w = 2 * r, x = cx - r, y = cy - r;
      if (solo) { w = Math.min(r * .8 / (c[2] / 1000), I.w / 512 * 122); x = cx - c[0] * w / 1000; y = cy - c[1] * w / 1000 + r * .1; } p.img(q.icona, x, y, w, w, { maschera: Q.taglio(cx, cy, r, y), n: q.nome }); if (o.s) p.e(cx, cy, r, { s: o.s, sp: o.sp || .6, n: 'Filo' }); return { cx, cy, r };
    },
    /** cerchio tagliato in alto dove finisce l'immagine */
    taglio(cx, cy, r, y) { if (y <= cy - r + .05) return Q.cerchio(cx, cy, r); const d = cy - y, m = Math.sqrt(Math.max(0, r * r - d * d)); return 'M' + N(cx - m) + ' ' + N(y) + 'H' + N(cx + m) + 'A' + N(r) + ' ' + N(r) + ' 0 ' + (d > 0 ? 1 : 0) + ' 1 ' + N(cx - m) + ' ' + N(y) + 'Z'; },
    /** icona dentro una forma (arco o riquadro): il fondo d'oro continua sopra i santi, le scene riempiono la forma */
    nicchia(p, q, x, y, w, h, o = {}) {
      const P = o.forma === 'riquadro' ? Q.riquadro(x, y, w, h) : Q.arco(x, y, w, h, o.k); if (!q.icona) { p.d(P, { f: o.f || 'due/30', n: 'Nicchia' }); if (Q.disegni[q.f.disegno]) { const L = Math.min(w * .92, h * .8); Q.disegni[q.f.disegno](p, q, x + (w - L) / 2, y + h - L, L, { a: 'uno', b: o.f || 'due/30', c: 'due', dentro: 1, ...o }); } else Q.emblema(p, q, x + w / 2, y + h * .54, Math.min(w, h) * .36, o); } else {
        const I = ICONE[q.icona], scena = I.tipo === 'scena'; p.d(P, { f: I.oro, n: 'Fondo d’oro' }); const L = scena ? Math.max(w, h) : Math.min(w * (o.largo || 1.06), I.w / 512 * 122), ix = x + (w - L) / 2, iy = scena ? y + (h - L) / 2 : y + h - L; p.img(q.icona, ix, iy, L, L, { maschera: scena ? P : Q.tagliato(x, y, w, h, Math.max(y, iy), o.forma === 'riquadro' ? 0 : o.k ?? 1), n: q.nome }); }
      if (o.s) p.d(P, { s: o.s, sp: o.sp || .6, n: 'Filo' }); return P;
    },
    /** arco (o riquadro, k = 0) tagliato dall'alto all'altezza t */
    tagliato(x, y, w, h, t, k) { const r = w / 2, spalla = y + r * k; if (t <= y + .05) return k ? Q.arco(x, y, w, h, k) : Q.riquadro(x, y, w, h); if (t >= spalla) return Q.riquadro(x, t, w, y + h - t); const m = r * Math.sqrt(Math.max(0, 1 - ((spalla - t) / (r * k)) ** 2)), cx = x + r; return 'M' + N(x) + ' ' + N(y + h) + 'V' + N(spalla) + 'A' + N(r) + ' ' + N(r * k) + ' 0 0 1 ' + N(cx - m) + ' ' + N(t) + 'H' + N(cx + m) + 'A' + N(r) + ' ' + N(r * k) + ' 0 0 1 ' + N(x + w) + ' ' + N(spalla) + 'V' + N(y + h) + 'Z'; },
    /** segno della festa in un disco ornato: per le feste senza icona */
    emblema(p, q, cx, cy, r, o = {}) {
      const A = o.a || 'uno', B = o.b || 'carta', C = o.c || 'due'; p.e(cx, cy, r, { f: C, n: 'Disco' }); p.e(cx, cy, r * .955, { f: A, n: 'Disco' }); p.e(cx, cy, r * .87, { s: C, sp: r * .012, n: 'Filo' }); for (let i = 0; i < 48; i++) { const a = i * Math.PI / 24; p.e(cx + Math.cos(a) * r * .912, cy + Math.sin(a) * r * .912, r * (i % 4 ? .009 : .02), { f: C, n: 'Perla' }); }
      Q.segno(p, q, cx, cy, r * 1.08, { f: B, f2: C, f3: B }); return { cx, cy, r, capo: [cx, cy, r] };
    },
    /** segno della festa, centrato nel punto, dentro un quadrato di lato l */
    segno(p, q, cx, cy, l, o = {}) { const [n, s = {}] = q.segno, F = FIGURE[n]({ ...s }), k = Math.min(l / F.w, l / F.h), w = F.w * k, h = F.h * k; return p.fig(n, cx - w / 2, cy - h / 2, w, { ...s, f: 'uno', f2: 'due', ...o }); },
    /** chiesa del posto: cupole slave o bizantine */
    chiesa(p, q, cx, base, w, o = {}) { const n = q.slava ? 'russa' : 'bizantina', F = FIGURE[n]({}); if (o.alta) w = Math.min(w, o.alta * F.w / F.h); return p.fig(n, cx - w / 2, base - F.h * w / F.w, w, o); },
    /** righe degli uffici: giorno in evidenza, ora e nome. Restituisce la y finale */
    uffici(p, q, x, y, w, o = {}) {
      const c = o.c || 12, f = o.f || 'garamond', cg = o.cg || c * 1.04, passo = o.passo || c * .62, wo = o.wo || c * 1.18; for (const G of q.giorni) { y = p.t(x, y, w, G.giorno, { f, v: o.vg || 'b', c: cg, col: o.colg || 'uno', n: 'Data', al: o.al }) + (o.sotto || c * .3); for (const u of G.voci) { if (o.al === 'c') y = p.t(x, y, w, u.ora + (q.l === 'it' || q.l === 'el' ? ', ' : ', ') + u.nome, { f, v: o.v, c, il: c * 1.2, al: 'c', col: o.col }) + passo * .72; else { p.t(x, y, wo, u.h, { f, v: o.vo || 'b', c, col: o.colo || o.col }); y = p.t(x + wo, y, w - wo, u.nome, { f, v: o.v, c, il: c * 1.16, col: o.col }) + passo * .72; } } y += passo * (o.fra ?? .55); } return y - passo * (o.fra ?? .55) - passo * .72;
    },
  };

  /* ---------- registri ---------- */
  /** FESTA(gruppo, id, {q, titolo, …}): i testi sono elenchi nell'ordine it, el, ro, uk, ru */
  const FESTA = (gruppo, id, f) => { TUTTE.push({ ...f, id, gruppo }); };
  /** VARIANTE(gruppo, nome, formato, idea, {tono: 0 chiaro, 1 scuro, 2 vivo; tinta: quale aria della festa}, (p, q, Q) => …) */
  const VARIANTE = (gruppo, nome, formato, idea, o, fn) => { VARIANTI[gruppo].push({ nome, formato, idea, ...o, fn, n: VARIANTI[gruppo].length + 1 }); };
  const due = n => String(n).padStart(2, '0');
  function modello(f, v, l = 'it', o = {}) {
    const G = GRUPPI[f.gruppo], arie = f.tinte || ['notte'], [carta, nero, uno, d2, tre] = TINTE[arie[(v.tinta || 0) % arie.length]][v.tono || 0], q = pacchetto(f, l, o), id = G.area + '-' + f.id + '-' + due(v.n);
    return { id, nome: (Array.isArray(f.breve) ? f.breve[0] : f.breve) + ', ' + v.nome.toLowerCase(), area: G.area, idea: v.idea, formato: v.formato, colori: { carta, nero, uno, due: d2, tre, oro: q.icona ? ICONE[q.icona].oro : '#d8aa42' }, anno: q.data.a, min: v.min, festa: f.id, variante: v.n, lingua: l, fn: p => v.fn(p, q, Q), perLingua: (k, x = {}) => modello(f, v, k, { ...o, ...x }) };
  }
  const trova = (id, l, o) => { const m = String(id).match(/^(fo|fv)-([a-z0-9-]+)-(\d\d)$/); if (!m) return null; const f = TUTTE.find(x => GRUPPI[x.gruppo].area === m[1] && x.id === m[2]), v = f && VARIANTI[f.gruppo][+m[3] - 1]; return v ? modello(f, v, l || 'it', o) : null; };
  const quanti = () => TUTTE.reduce((a, f) => a + VARIANTI[f.gruppo].length, 0);
  return { GRUPPI, LINGUE, NOMI, L5, TUTTE, VARIANTI, TINTE, PAROLE, UFFICI, SCHEMI, UFFICIVO, SCHEMIVO, CLASSI, PARAMENTI, Q, FESTA, VARIANTE, pasqua, quando, dataIn, pacchetto, modello, trova, quanti, piu, utc };
})();
const { FESTA, VARIANTE } = FESTE;
