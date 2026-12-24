/* Feste del rito romano antico, calendario e testi del Messale del 1962 (rubriche del 1960).
   q quando: [mese, giorno], oppure giorni dalla Pasqua, oppure funzione (anno, Pasqua). sposta: trasferimento quando il giorno è impedito.
   verso e canto in latino con gli accenti ritmici; versoIt e cantoIt traduzioni letterali. u schema degli uffici (FESTE.SCHEMIVO).
   saluto (facoltativo) prende il posto di «Buona festa» dove stonerebbe. */
'use strict';
(() => {
const { utc, piu } = FESTE;
/** la prima domenica da quel giorno in poi, quel giorno compreso */
const domenicaDa = d => piu(d, (7 - d.getUTCDay()) % 7), avvento = a => domenicaDa(utc(a, 11, 27));
/** giorni fra la Pasqua e la data */
const daPasqua = (d, P) => Math.round((d - P) / 864e5);

/* ---------- Avvento e tempo di Natale ---------- */
FESTA('vo', 'avvento', { q: a => avvento(a), classe: 'dom1', colore: 'viola', tinte: ['giacinto', 'notte', 'avorio'], disegno: 'candele', segni: [['candela'], ['lampada'], ['alba']], banda: 'archetti', motivo: 'stelle', cornice: 'doppia', u: 'domenica', k: 'attesa corona candele novena dicembre novembre', saluto: 'Buon Avvento',
  nome: 'Dominica prima Adventus', titolo: 'Prima domenica di Avvento', breve: 'Avvento',
  verso: 'Osténde nobis, Dómine, misericórdiam tuam', versoIt: 'Mostraci, Signore, la tua misericordia',
  canto: 'Ad te levávi ánimam meam: Deus meus, in te confído, non erubéscam: neque irrídeant me inimíci mei: étenim univérsi, qui te exspéctant, non confundéntur.', cantoIt: 'A te ho levato l’anima mia: Dio mio, in te confido, che io non debba arrossire; né ridano di me i miei nemici: poiché tutti quelli che ti aspettano non saranno confusi.', fonte: 'Introito, Sal 24, 1-3',
  epistola: 'Rm 13, 11-14', vangelo: 'Lc 21, 25-33', stazione: 'Stazione a Santa Maria Maggiore' });
FESTA('vo', 'nicola', { q: [12, 6], classe: 'III', colore: 'bianco', tinte: ['mare', 'avorio', 'porpora'], disegno: 'tiara', segni: [['mitra-latina'], ['barca'], ['pastorale-latino']], banda: 'onda-corrente', motivo: 'squame', cornice: 'concava', u: 'santo', k: 'mira bari marinai bambini doni dicembre',
  nome: 'S. Nicolai Episcopi et Confessoris', titolo: 'San Nicola vescovo', breve: 'San Nicola',
  verso: 'Invéni David servum meum, óleo sancto meo unxi eum', versoIt: 'Ho trovato Davide mio servo, l’ho unto con il mio olio santo',
  canto: 'Státuit ei Dóminus testaméntum pacis, et príncipem fecit eum: ut sit illi sacerdótii dígnitas in ætérnum.', cantoIt: 'Il Signore stabilì con lui un’alleanza di pace e lo fece principe, perché la dignità del sacerdozio sia sua in eterno.', fonte: 'Introito, Ecli 45, 30',
  epistola: 'Eb 13, 7-17', vangelo: 'Mt 25, 14-23' });
FESTA('vo', 'immacolata', { q: [12, 8], classe: 'I', colore: 'bianco', tinte: ['celeste', 'neve', 'notte'], disegno: 'maria', segni: [['giglio'], ['stella-dodici'], ['rosa']], banda: 'girali', motivo: 'gigli', cornice: 'angoli-gigli', u: 'prima', k: 'madonna vergine dogma dicembre',
  nome: 'In Conceptione Immaculata Beatæ Mariæ Virginis', titolo: 'Immacolata Concezione di Maria', breve: 'Immacolata',
  verso: 'Tota pulchra es, María: et mácula originális non est in te', versoIt: 'Tutta bella sei, Maria, e la macchia originale non è in te',
  canto: 'Gaudens gaudébo in Dómino, et exsultábit ánima mea in Deo meo: quia índuit me vestiméntis salútis: et induménto justítiæ circúmdedit me, quasi sponsam ornátam monílibus suis.', cantoIt: 'Con gioia gioirò nel Signore, e l’anima mia esulterà nel mio Dio: perché mi ha rivestita delle vesti della salvezza e mi ha avvolta nel manto della giustizia, come una sposa ornata dei suoi gioielli.', fonte: 'Introito, Is 61, 10',
  epistola: 'Pro 8, 22-35', vangelo: 'Lc 1, 26-28' });
FESTA('vo', 'lucia', { q: [12, 13], classe: 'III', colore: 'rosso', tinte: ['porpora', 'notte', 'rame'], disegno: 'lampada', segni: [['lucerna'], ['palma'], ['lampada']], banda: 'palmette', motivo: 'losanghe', cornice: 'perle', u: 'santo', k: 'siracusa occhi vista luce dicembre',
  nome: 'S. Luciæ Virginis et Martyris', titolo: 'Santa Lucia vergine e martire', breve: 'Santa Lucia',
  verso: 'In tua patiéntia possedísti ánimam tuam, Lúcia', versoIt: 'Nella tua pazienza hai posseduto la tua anima, Lucia',
  canto: 'Dilexísti justítiam, et odísti iniquitátem: proptérea unxit te Deus, Deus tuus, óleo lætítiæ præ consórtibus tuis.', cantoIt: 'Hai amato la giustizia e odiato l’iniquità: perciò Dio, il tuo Dio, ti ha unta con olio di letizia più delle tue compagne.', fonte: 'Introito, Sal 44, 8',
  epistola: '2 Cor 10, 17-18; 11, 1-2', vangelo: 'Mt 13, 44-52' });
FESTA('vo', 'gaudete', { q: a => piu(avvento(a), 14), classe: 'dom1', colore: 'rosa', tinte: ['vino', 'avorio', 'giacinto'], disegno: 'candele', segni: [['candeliere'], ['rosa'], ['campana']], banda: 'fioroni', motivo: 'rosette', cornice: 'angoli-fioriti', u: 'domenica', k: 'gioia rosaceo candela dicembre', saluto: 'Buon Avvento',
  nome: 'Dominica tertia Adventus', titolo: 'Terza domenica di Avvento', breve: 'Gaudete',
  verso: 'Gaudéte in Dómino semper: íterum dico, gaudéte', versoIt: 'Rallegratevi sempre nel Signore: ve lo ripeto, rallegratevi',
  canto: 'Gaudéte in Dómino semper: íterum dico, gaudéte. Modéstia vestra nota sit ómnibus homínibus: Dóminus enim prope est. Nihil sollíciti sitis: sed in omni oratióne petitiónes vestræ innotéscant apud Deum.', cantoIt: 'Rallegratevi sempre nel Signore: ve lo ripeto, rallegratevi. La vostra modestia sia nota a tutti gli uomini: il Signore infatti è vicino. Non siate in ansia per nulla, ma in ogni preghiera le vostre richieste siano note presso Dio.', fonte: 'Introito, Fil 4, 4-6',
  epistola: 'Fil 4, 4-7', vangelo: 'Gv 1, 19-28', stazione: 'Stazione a San Pietro' });
FESTA('vo', 'natale', { q: [12, 25], classe: 'I', colore: 'bianco', tinte: ['notte', 'porpora', 'bosco'], disegno: 'culla', segni: [['stella-betlemme'], ['cometa'], ['campana']], banda: 'cosmati-stelle', motivo: 'stelle', cornice: 'gradini', u: 'natale', k: 'presepe betlemme bambino mezzanotte dicembre', saluto: 'Santo Natale',
  nome: 'In Nativitate Domini', titolo: 'Natale del Signore', breve: 'Natale',
  verso: 'Verbum caro factum est, et habitávit in nobis', versoIt: 'Il Verbo si è fatto carne, e abitò fra noi',
  canto: 'Puer natus est nobis, et fílius datus est nobis: cujus impérium super húmerum ejus: et vocábitur nomen ejus magni consílii Angelus.', cantoIt: 'Un bambino è nato per noi, un figlio ci è stato dato: il comando è sulla sua spalla, e il suo nome sarà Angelo del gran consiglio.', fonte: 'Introito della Messa del giorno, Is 9, 6',
  epistola: 'Eb 1, 1-12', vangelo: 'Gv 1, 1-14', stazione: 'Stazione a Santa Maria Maggiore' });
FESTA('vo', 'stefano', { q: [12, 26], classe: 'II', colore: 'rosso', tinte: ['porpora', 'neve', 'bosco'], disegno: 'martirio', segni: [['palma'], ['corona'], ['libro']], banda: 'alloro', motivo: 'croci-patenti', cornice: 'oxford', u: 'domenica', k: 'primo martire diacono pietre lapidazione dicembre',
  nome: 'S. Stephani Protomartyris', titolo: 'Santo Stefano protomartire', breve: 'Stefano',
  verso: 'Vídeo cælos apértos, et Jesum stantem a dextris virtútis Dei', versoIt: 'Vedo i cieli aperti, e Gesù in piedi alla destra della potenza di Dio',
  canto: 'Sedérunt príncipes, et advérsum me loquebántur: et iníqui persecúti sunt me: ádjuva me, Dómine, Deus meus, quia servus tuus exercebátur in tuis justificatiónibus.', cantoIt: 'Sedettero i principi e parlavano contro di me, e gli iniqui mi hanno perseguitato: aiutami, Signore, Dio mio, perché il tuo servo si esercitava nei tuoi precetti.', fonte: 'Introito, Sal 118, 23.86',
  epistola: 'At 6, 8-10; 7, 54-59', vangelo: 'Mt 23, 34-39', stazione: 'Stazione a Santo Stefano Rotondo' });
FESTA('vo', 'giovanni-evangelista', { q: [12, 27], classe: 'II', colore: 'bianco', tinte: ['avorio', 'notte', 'rame'], disegno: 'calice', segni: [['calice'], ['libro'], ['calamaio']], banda: 'tralcio', motivo: 'melograni', cornice: 'angoli-voluta', u: 'santo', k: 'apostolo aquila patmos vino discepolo amato dicembre',
  nome: 'S. Joannis Apostoli et Evangelistæ', titolo: 'San Giovanni evangelista', breve: 'Giovanni',
  verso: 'Hic est discípulus ille, qui testimónium pérhibet de his', versoIt: 'È questo il discepolo che rende testimonianza di queste cose',
  canto: 'In médio Ecclésiæ apéruit os ejus: et implévit eum Dóminus spíritu sapiéntiæ et intelléctus: stolam glóriæ índuit eum.', cantoIt: 'In mezzo alla Chiesa gli aprì la bocca, e il Signore lo riempì dello spirito di sapienza e di intelletto: lo rivestì con la veste della gloria.', fonte: 'Introito, Ecli 15, 5',
  epistola: 'Ecli 15, 1-6', vangelo: 'Gv 21, 19-24', stazione: 'Stazione a Santa Maria Maggiore' });
FESTA('vo', 'innocenti', { q: [12, 28], classe: 'II', colore: 'rosso', tinte: ['rame', 'neve', 'vino'], disegno: 'martirio', segni: [['fiore-otto'], ['palma'], ['corona']], banda: 'foglie', motivo: 'fiorellini', cornice: 'stondata', u: 'santo', k: 'bambini betlemme erode strage dicembre',
  nome: 'Ss. Innocentium Martyrum', titolo: 'Santi Innocenti martiri', breve: 'Innocenti',
  verso: 'Salvéte, flores Mártyrum', versoIt: 'Salve, fiori dei martiri',
  canto: 'Ex ore infántium, Deus, et lacténtium perfecísti laudem propter inimícos tuos.', cantoIt: 'Dalla bocca dei bambini e dei lattanti, o Dio, hai tratto una lode perfetta contro i tuoi nemici.', fonte: 'Introito, Sal 8, 3',
  epistola: 'Ap 14, 1-5', vangelo: 'Mt 2, 13-18', stazione: 'Stazione a San Paolo fuori le mura' });
FESTA('vo', 'circoncisione', { q: [1, 1], classe: 'I', colore: 'bianco', tinte: ['neve', 'notte', 'porpora'], disegno: 'ihs', segni: [['monogramma'], ['stella-betlemme'], ['clessidra']], banda: 'greca', motivo: 'quinconce', cornice: 'tripla', u: 'anno', k: 'capodanno anno nuovo te deum veni creator gennaio', saluto: 'Buon anno',
  nome: 'In Octava Nativitatis Domini', titolo: 'Ottava del Natale', breve: 'Circoncisione',
  verso: 'O admirábile commércium', versoIt: 'O scambio meraviglioso',
  canto: 'Puer natus est nobis, et fílius datus est nobis: cujus impérium super húmerum ejus: et vocábitur nomen ejus magni consílii Angelus.', cantoIt: 'Un bambino è nato per noi, un figlio ci è stato dato: il comando è sulla sua spalla, e il suo nome sarà Angelo del gran consiglio.', fonte: 'Introito, Is 9, 6',
  epistola: 'Tt 2, 11-15', vangelo: 'Lc 2, 21', stazione: 'Stazione a Santa Maria in Trastevere' });
FESTA('vo', 'nome-di-gesu', { q: a => { const d = domenicaDa(utc(a, 1, 2)); return d.getUTCDate() <= 5 ? d : utc(a, 1, 2); }, classe: 'II', colore: 'bianco', tinte: ['avorio', 'porpora', 'celeste'], disegno: 'ihs', segni: [['raggiera'], ['croce', { tipo: 'chirho' }], ['corona-croce']], banda: 'perle', motivo: 'croci-cerchi', cornice: 'angoli-tondi', u: 'domenica', k: 'ihs bernardino monogramma litanie gennaio',
  nome: 'Sanctissimi Nominis Jesu', titolo: 'Santissimo Nome di Gesù', breve: 'Santo Nome',
  verso: 'Jesu, dulcis memória', versoIt: 'O Gesù, dolce a ricordarsi',
  canto: 'In nómine Jesu omne genu flectátur, cæléstium, terréstrium et infernórum: et omnis lingua confiteátur, quia Dóminus Jesus Christus in glória est Dei Patris.', cantoIt: 'Nel nome di Gesù si pieghi ogni ginocchio, in cielo, in terra e negli inferi, e ogni lingua confessi che il Signore Gesù Cristo è nella gloria di Dio Padre.', fonte: 'Introito, Fil 2, 10-11',
  epistola: 'At 4, 8-12', vangelo: 'Lc 2, 21' });
FESTA('vo', 'epifania', { q: [1, 6], classe: 'I', colore: 'bianco', tinte: ['notte', 'porpora', 'avorio'], disegno: 'stella', segni: [['corona'], ['stella-betlemme'], ['turibolo']], banda: 'ricamo-stelle', motivo: 'stelle', cornice: 'doppia', u: 'epifania', k: 'magi oro incenso mirra gennaio',
  nome: 'In Epiphania Domini', titolo: 'Epifania del Signore', breve: 'Epifania',
  verso: 'Vídimus stellam ejus in Oriénte', versoIt: 'Abbiamo visto la sua stella in Oriente',
  canto: 'Ecce advénit Dominátor Dóminus: et regnum in manu ejus et potéstas et impérium.', cantoIt: 'Ecco, viene il Signore, il Dominatore: ha in mano il regno, la potenza e l’impero.', fonte: 'Introito, Mal 3; 1 Par 29',
  epistola: 'Is 60, 1-6', vangelo: 'Mt 2, 1-12', stazione: 'Stazione a San Pietro' });
FESTA('vo', 'sacra-famiglia', { q: a => domenicaDa(utc(a, 1, 7)), classe: 'II', colore: 'bianco', tinte: ['oliva', 'avorio', 'celeste'], disegno: 'giglio', segni: [['giglio'], ['lucerna'], ['rosa']], banda: 'ulivi', motivo: 'canestro', cornice: 'nodo', u: 'domenica', k: 'giuseppe maria genitori figli casa gennaio',
  nome: 'Sanctæ Familiæ Jesu, Mariæ, Joseph', titolo: 'Sacra Famiglia di Nazareth', breve: 'Sacra Famiglia',
  verso: 'Et erat súbditus illis', versoIt: 'Ed era loro sottomesso',
  canto: 'Exsúltet gáudio pater Justi, gáudeat Pater tuus et Mater tua, et exsúltet quæ génuit te.', cantoIt: 'Esulti di gioia il padre del Giusto, gioiscano tuo Padre e tua Madre, ed esulti colei che ti ha generato.', fonte: 'Introito, Pro 23, 24-25',
  epistola: 'Col 3, 12-17', vangelo: 'Lc 2, 42-52' });

/* ---------- da sant’Antonio abate alla Quaresima ---------- */
FESTA('vo', 'antonio-abate', { q: [1, 17], classe: 'III', colore: 'bianco', tinte: ['avorio', 'rame', 'bosco'], disegno: 'croce-tau', segni: [['croce', { tipo: 'tau' }], ['campana'], ['torcia']], banda: 'corda', motivo: 'graticcio', cornice: 'semplice', u: 'santo', k: 'animali fuoco falò deserto egitto monaco eremita gennaio',
  nome: 'S. Antonii Abbatis', titolo: 'Sant’Antonio abate', breve: 'Antonio abate',
  verso: 'Sint lumbi vestri præcíncti, et lucérnæ ardéntes', versoIt: 'Siano cinti i vostri fianchi, e accese le lucerne',
  canto: 'Os justi meditábitur sapiéntiam, et lingua ejus loquétur judícium: lex Dei ejus in corde ipsíus.', cantoIt: 'La bocca del giusto mediterà la sapienza, e la sua lingua parlerà con giustizia: la legge del suo Dio è nel suo cuore.', fonte: 'Introito, Sal 36, 30-31',
  epistola: 'Ecli 45, 1-6', vangelo: 'Lc 12, 35-40' });
FESTA('vo', 'agnese', { q: [1, 21], classe: 'III', colore: 'rosso', tinte: ['porpora', 'neve', 'oliva'], disegno: 'martirio', segni: [['palma'], ['lampada'], ['giglio']], banda: 'quadrilobi', motivo: 'quadrilobi', cornice: 'orecchie', u: 'santo', k: 'agnello roma nomentana gennaio',
  nome: 'S. Agnetis Virginis et Martyris', titolo: 'Sant’Agnese vergine e martire', breve: 'Sant’Agnese',
  verso: 'Ecce sponsus venit, exíte óbviam ei', versoIt: 'Ecco, viene lo sposo, andategli incontro',
  canto: 'Me exspectavérunt peccatóres, ut pérderent me: testimónia tua, Dómine, intelléxi: omnis consummatiónis vidi finem: latum mandátum tuum nimis.', cantoIt: 'I peccatori mi hanno aspettata per perdermi: ho compreso le tue testimonianze, Signore. Di ogni cosa perfetta ho visto la fine: il tuo comandamento è vasto senza misura.', fonte: 'Introito, Sal 118, 95-96',
  epistola: 'Ecli 51, 1-8.12', vangelo: 'Mt 25, 1-13' });
FESTA('vo', 'purificazione', { q: [2, 2], classe: 'II', colore: 'bianco', tinte: ['neve', 'celeste', 'avorio'], disegno: 'candele', segni: [['candela'], ['colomba'], ['lucerna']], banda: 'filetto-perle', motivo: 'opus-stelle', cornice: 'filetti', u: 'candele', k: 'simeone presentazione tempio madonna ceri febbraio',
  nome: 'In Purificatione Beatæ Mariæ Virginis', titolo: 'Purificazione di Maria Vergine', breve: 'Candelora',
  verso: 'Lumen ad revelatiónem géntium', versoIt: 'Luce per illuminare le genti',
  canto: 'Suscépimus, Deus, misericórdiam tuam in médio templi tui: secúndum nomen tuum, Deus, ita et laus tua in fines terræ: justítia plena est déxtera tua.', cantoIt: 'Abbiamo accolto, o Dio, la tua misericordia in mezzo al tuo tempio: come il tuo nome, o Dio, così la tua lode giunge ai confini della terra; di giustizia è piena la tua destra.', fonte: 'Introito, Sal 47, 10-11',
  epistola: 'Mal 3, 1-4', vangelo: 'Lc 2, 22-32' });
FESTA('vo', 'biagio', { q: [2, 3], classe: 'memoria', colore: 'rosso', tinte: ['rame', 'avorio', 'bosco'], disegno: 'candele', segni: [['candeliere'], ['mitra-latina'], ['palma']], banda: 'treccia', motivo: 'reticolo-doppio', cornice: 'smussata', u: 'gola', k: 'gola candele incrociate sebaste febbraio',
  nome: 'S. Blasii Episcopi et Martyris', titolo: 'San Biagio vescovo e martire', breve: 'San Biagio',
  verso: 'Qui consolátur nos in omni tribulatióne nostra', versoIt: 'Egli ci consola in ogni nostra tribolazione',
  canto: 'Sacerdótes Dei, benedícite Dóminum: sancti et húmiles corde, laudáte Deum.', cantoIt: 'Sacerdoti di Dio, benedite il Signore: santi e umili di cuore, lodate Dio.', fonte: 'Introito, Dn 3, 84.87',
  epistola: '2 Cor 1, 3-7', vangelo: 'Mt 16, 24-27' });
FESTA('vo', 'lourdes', { q: [2, 11], classe: 'III', colore: 'bianco', tinte: ['celeste', 'neve', 'mare'], disegno: 'maria', segni: [['rosa'], ['candela'], ['conchiglia']], banda: 'onde-sottili', motivo: 'rosette', cornice: 'concava', u: 'fiaccole', k: 'madonna bernadette grotta malati fiaccolata pellegrinaggio febbraio',
  nome: 'In Apparitione Beatæ Mariæ Virginis Immaculatæ', titolo: 'Apparizione dell’Immacolata a Lourdes', breve: 'Lourdes',
  verso: 'Flores apparuérunt in terra nostra', versoIt: 'I fiori sono apparsi nella nostra terra',
  canto: 'Vidi civitátem sanctam, Jerúsalem novam, descendéntem de cælo a Deo, parátam sicut sponsam ornátam viro suo.', cantoIt: 'Vidi la città santa, la nuova Gerusalemme, che scendeva dal cielo, da Dio, preparata come una sposa ornata per il suo sposo.', fonte: 'Introito, Ap 21, 2',
  epistola: 'Ap 11, 19; 12, 1.10', vangelo: 'Lc 1, 26-31' });
FESTA('vo', 'settuagesima', { q: -63, classe: 'dom2', colore: 'viola', tinte: ['vino', 'oliva', 'giacinto'], disegno: 'croce-passione', segni: [['uva'], ['clessidra'], ['croce', { tipo: 'calvario' }]], banda: 'tralcio', motivo: 'pergolato', cornice: 'oxford', u: 'domenica', k: 'alleluia vigna operai quaresima carnevale', saluto: 'Buona domenica',
  nome: 'Dominica in Septuagesima', titolo: 'Domenica di Settuagesima', breve: 'Settuagesima',
  verso: 'Ite et vos in víneam meam', versoIt: 'Andate anche voi nella mia vigna',
  canto: 'Circumdedérunt me gémitus mortis, dolóres inférni circumdedérunt me: et in tribulatióne mea invocávi Dóminum, et exaudívit de templo sancto suo vocem meam.', cantoIt: 'Mi circondarono gemiti di morte, i dolori dell’inferno mi circondarono: nella mia tribolazione invocai il Signore, e dal suo santo tempio egli esaudì la mia voce.', fonte: 'Introito, Sal 17, 5-7',
  epistola: '1 Cor 9, 24-27; 10, 1-5', vangelo: 'Mt 20, 1-16', stazione: 'Stazione a San Lorenzo fuori le mura' });
FESTA('vo', 'ceneri', { q: -46, classe: 'feria1', colore: 'viola', tinte: ['giacinto', 'lutto', 'vino'], disegno: 'cenere', segni: [['croce', { tipo: 'sottile' }], ['ramo'], ['secchiello']], banda: 'filetti-tre', motivo: 'tratteggio', cornice: 'semplice', u: 'ceneri', k: 'quaresima digiuno astinenza penitenza', saluto: 'Santa Quaresima',
  nome: 'Feria IV Cinerum', titolo: 'Mercoledì delle Ceneri', breve: 'Ceneri',
  verso: 'Meménto, homo, quia pulvis es, et in púlverem revertéris', versoIt: 'Ricordati, uomo, che sei polvere, e in polvere ritornerai',
  canto: 'Miseréris ómnium, Dómine, et nihil odísti eórum quæ fecísti, dissímulans peccáta hóminum propter pæniténtiam et parcens illis: quia tu es Dóminus, Deus noster.', cantoIt: 'Di tutti hai misericordia, Signore, e nulla odi di ciò che hai fatto: dissimuli i peccati degli uomini in vista della penitenza e perdoni loro, perché tu sei il Signore, Dio nostro.', fonte: 'Introito, Sap 11, 24-27',
  epistola: 'Gl 2, 12-19', vangelo: 'Mt 6, 16-21', stazione: 'Stazione a Santa Sabina' });
FESTA('vo', 'tommaso', { q: [3, 7], classe: 'III', colore: 'bianco', tinte: ['notte', 'avorio', 'oliva'], disegno: 'libro', segni: [['libro'], ['raggiera'], ['calamaio']], banda: 'cosmati', motivo: 'cosmati', cornice: 'certificato', u: 'santo', k: 'dottore angelico domenicano teologia studio scuole somma marzo',
  nome: 'S. Thomæ de Aquino Confessoris et Ecclesiæ Doctoris', titolo: 'San Tommaso d’Aquino', breve: 'San Tommaso',
  verso: 'Invocávi, et venit in me spíritus sapiéntiæ', versoIt: 'Ho invocato, e venne in me lo spirito di sapienza',
  canto: 'In médio Ecclésiæ apéruit os ejus: et implévit eum Dóminus spíritu sapiéntiæ et intelléctus: stolam glóriæ índuit eum.', cantoIt: 'In mezzo alla Chiesa gli aprì la bocca, e il Signore lo riempì dello spirito di sapienza e di intelletto: lo rivestì con la veste della gloria.', fonte: 'Introito, Ecli 15, 5',
  epistola: 'Sap 7, 7-14', vangelo: 'Mt 5, 13-19' });
/* San Giuseppe: di domenica passa al lunedì. In Settimana santa va dopo l’Ottava di Pasqua: il lunedì (P + 8) è preso dall’Annunciazione, in quegli anni sempre impedita, quindi martedì (P + 9). */
FESTA('vo', 'giuseppe', { q: [3, 19], sposta: (d, P) => { const n = daPasqua(d, P); return n >= -7 && n <= 7 ? piu(P, 9) : d.getUTCDay() === 0 ? piu(d, 1) : d; }, classe: 'I', colore: 'bianco', tinte: ['oliva', 'rame', 'notte'], disegno: 'giglio', segni: [['giglio'], ['albero-radici'], ['lampada']], banda: 'palmette-alterne', motivo: 'rametti', cornice: 'angoli-voluta', u: 'sera', k: 'papà padre falegname patrono chiesa nazareth marzo',
  nome: 'S. Joseph Sponsi Beatæ Mariæ Virginis, Confessoris', titolo: 'San Giuseppe sposo di Maria', breve: 'San Giuseppe',
  verso: 'Joseph, fili David, noli timére', versoIt: 'Giuseppe, figlio di Davide, non temere',
  canto: 'Justus ut palma florébit: sicut cedrus Líbani multiplicábitur: plantátus in domo Dómini, in átriis domus Dei nostri.', cantoIt: 'Il giusto fiorirà come palma, crescerà come cedro del Libano: piantato nella casa del Signore, negli atri della casa del nostro Dio.', fonte: 'Introito, Sal 91, 13-14',
  epistola: 'Ecli 45, 1-6', vangelo: 'Mt 1, 18-21' });
FESTA('vo', 'benedetto', { q: [3, 21], classe: 'III', colore: 'bianco', tinte: ['neve', 'lutto', 'bosco'], disegno: 'libro', segni: [['pastorale-latino'], ['libro'], ['croce', { tipo: 'patente' }]], banda: 'archi-intrecciati', motivo: 'mattoni', cornice: 'tripla', u: 'santo', k: 'norcia montecassino subiaco monaci regola europa marzo',
  nome: 'S. Benedicti Abbatis', titolo: 'San Benedetto abate', breve: 'Benedetto',
  verso: 'Ecce nos relíquimus ómnia, et secúti sumus te', versoIt: 'Ecco, noi abbiamo lasciato tutto e ti abbiamo seguito',
  canto: 'Os justi meditábitur sapiéntiam, et lingua ejus loquétur judícium: lex Dei ejus in corde ipsíus.', cantoIt: 'La bocca del giusto mediterà la sapienza, e la sua lingua parlerà con giustizia: la legge del suo Dio è nel suo cuore.', fonte: 'Introito, Sal 36, 30-31',
  epistola: 'Ecli 45, 1-6', vangelo: 'Mt 19, 27-29' });
FESTA('vo', 'laetare', { q: -21, classe: 'dom1', colore: 'rosa', tinte: ['vino', 'rame', 'celeste'], disegno: 'rosa', segni: [['rosa'], ['grano'], ['pesce']], banda: 'ricamo-rose', motivo: 'rosette', cornice: 'angoli-fioriti', u: 'quaresima', k: 'letare laetare gioia rosaceo pani pesci mezza quaresima', saluto: 'Buona domenica',
  nome: 'Dominica quarta in Quadragesima', titolo: 'Quarta domenica di Quaresima', breve: 'Lætare',
  verso: 'Lætátus sum in his, quæ dicta sunt mihi', versoIt: 'Mi sono rallegrato per ciò che mi è stato detto',
  canto: 'Lætáre, Jerúsalem: et convéntum fácite, omnes qui dilígitis eam: gaudéte cum lætítia, qui in tristítia fuístis: ut exsultétis, et satiémini ab ubéribus consolatiónis vestræ.', cantoIt: 'Rallegrati, Gerusalemme, e radunatevi, voi tutti che l’amate: gioite con letizia, voi che foste nella tristezza, per esultare e saziarvi al seno della vostra consolazione.', fonte: 'Introito, Is 66, 10-11',
  epistola: 'Gal 4, 22-31', vangelo: 'Gv 6, 1-15', stazione: 'Stazione a Santa Croce in Gerusalemme' });
/* Annunciazione: dalle Palme alla domenica in Albis passa al lunedì dopo (P + 8); in un’altra domenica di Quaresima, al lunedì. */
FESTA('vo', 'annunciazione', { q: [3, 25], sposta: (d, P) => { const n = daPasqua(d, P); return n >= -7 && n <= 7 ? piu(P, 8) : d.getUTCDay() === 0 ? piu(d, 1) : d; }, classe: 'I', colore: 'bianco', tinte: ['celeste', 'avorio', 'porpora'], disegno: 'maria', segni: [['giglio'], ['colomba'], ['libro']], banda: 'girali', motivo: 'damasco', cornice: 'angoli-gigli', u: 'maria', k: 'madonna gabriele angelo incarnazione nazareth marzo',
  nome: 'In Annuntiatione Beatæ Mariæ Virginis', titolo: 'Annunciazione di Maria Vergine', breve: 'Annunziata',
  verso: 'Ave, María, grátia plena: Dóminus tecum', versoIt: 'Ave, Maria, piena di grazia: il Signore è con te',
  canto: 'Vultum tuum deprecabúntur omnes dívites plebis: adducéntur Regi vírgines post eam: próximæ ejus adducéntur tibi in lætítia et exsultatióne.', cantoIt: 'Tutti i ricchi del popolo supplicheranno il tuo volto: dietro a lei saranno condotte al Re le vergini; le sue compagne saranno condotte a te in letizia ed esultanza.', fonte: 'Introito, Sal 44, 13.15-16',
  epistola: 'Is 7, 10-15', vangelo: 'Lc 1, 26-38' });

/* ---------- Passione e Pasqua ---------- */
FESTA('vo', 'passione', { q: -14, classe: 'dom1', colore: 'viola', tinte: ['giacinto', 'porpora', 'lutto'], disegno: 'croce-passione', segni: [['croce', { tipo: 'calvario' }], ['corona-spine'], ['candeliere']], banda: 'croci', motivo: 'losanghe', cornice: 'doppia', u: 'quaresima', k: 'quaresima croci velate immagini coperte vexilla', saluto: 'Buona domenica',
  nome: 'Dominica prima Passionis', titolo: 'Prima domenica di Passione', breve: 'Passione',
  verso: 'Vexílla Regis pródeunt: fulget Crucis mystérium', versoIt: 'Avanzano i vessilli del Re: risplende il mistero della Croce',
  canto: 'Júdica me, Deus, et discérne causam meam de gente non sancta: ab hómine iníquo et dolóso éripe me: quia tu es Deus meus et fortitúdo mea.', cantoIt: 'Fammi giustizia, o Dio, e separa la mia causa da gente non santa: dall’uomo iniquo e ingannatore liberami, perché tu sei il mio Dio e la mia fortezza.', fonte: 'Introito, Sal 42, 1-2',
  epistola: 'Eb 9, 11-15', vangelo: 'Gv 8, 46-59', stazione: 'Stazione a San Pietro' });
FESTA('vo', 'palme', { q: -7, classe: 'dom1', colore: 'viola', tinte: ['vino', 'bosco', 'oliva'], disegno: 'palme', segni: [['palma'], ['ulivo'], ['croce', { tipo: 'latina' }]], banda: 'foglie', motivo: 'rametti', cornice: 'angoli-doppi', u: 'palme', k: 'ulivo rami gerusalemme settimana santa osanna', saluto: 'Santa Settimana',
  nome: 'Dominica secunda Passionis seu in Palmis', titolo: 'Domenica delle Palme', breve: 'Palme',
  verso: 'Hosánna fílio David: benedíctus, qui venit in nómine Dómini', versoIt: 'Osanna al figlio di Davide: benedetto colui che viene nel nome del Signore',
  canto: 'Dómine, ne longe fácias auxílium tuum a me, ad defensiónem meam áspice: líbera me de ore leónis, et a córnibus unicórnium humilitátem meam.', cantoIt: 'Signore, non allontanare da me il tuo aiuto, guarda alla mia difesa: salvami dalla bocca del leone, e dalle corna degli unicorni salva la mia umiltà.', fonte: 'Introito, Sal 21, 20.22',
  epistola: 'Fil 2, 5-11', vangelo: 'Mt 26, 36-75; 27, 1-60', stazione: 'Stazione a San Giovanni in Laterano' });
FESTA('vo', 'giovedi-santo', { q: -3, classe: 'feria1', colore: 'bianco', tinte: ['avorio', 'porpora', 'notte'], disegno: 'calice', segni: [['ostia'], ['grano'], ['uva']], banda: 'spighe', motivo: 'spighette', cornice: 'orecchie', u: 'giovedi', k: 'ultima lavanda dei piedi sepolcro eucaristia sacerdozio triduo', saluto: 'Santo Triduo',
  nome: 'Feria V in Cena Domini', titolo: 'Messa nella Cena del Signore', breve: 'Giovedì santo',
  verso: 'Ubi cáritas et amor, Deus ibi est', versoIt: 'Dove sono carità e amore, lì c’è Dio',
  canto: 'Nos autem gloriári opórtet in Cruce Dómini nostri Jesu Christi: in quo est salus, vita et resurréctio nostra: per quem salváti et liberáti sumus.', cantoIt: 'Noi dobbiamo gloriarci nella Croce del Signore nostro Gesù Cristo: in lui è la salvezza, la vita e la risurrezione nostra; per mezzo di lui siamo stati salvati e liberati.', fonte: 'Introito, Gal 6, 14',
  epistola: '1 Cor 11, 20-32', vangelo: 'Gv 13, 1-15', stazione: 'Stazione a San Giovanni in Laterano' });
FESTA('vo', 'venerdi-santo', { q: -2, classe: 'feria1', colore: 'nero', tinte: ['lutto', 'porpora', 'giacinto'], disegno: 'croce-passione', segni: [['corona-spine'], ['croce', { tipo: 'latina' }], ['croce', { tipo: 'calvario' }]], banda: 'filetti-tre', motivo: 'croci', cornice: 'semplice', u: 'venerdi', k: 'croce adorazione digiuno via crucis triduo improperi', saluto: 'Santo Triduo',
  nome: 'Feria VI in Passione et Morte Domini', titolo: 'Passione e morte del Signore', breve: 'Venerdì santo',
  verso: 'Ecce lignum Crucis, in quo salus mundi pepéndit', versoIt: 'Ecco il legno della Croce, a cui fu appesa la salvezza del mondo',
  canto: 'Pópule meus, quid feci tibi? aut in quo contristávi te? respónde mihi. Quia edúxi te de terra Ægýpti: parásti Crucem Salvatóri tuo.', cantoIt: 'Popolo mio, che cosa ti ho fatto, o in che cosa ti ho contristato? Rispondimi. Perché ti ho fatto uscire dalla terra d’Egitto, tu hai preparato la Croce al tuo Salvatore.', fonte: 'Improperi, Mi 6, 3-4',
  epistola: 'Os 6, 1-6; Es 12, 1-11', vangelo: 'Gv 18, 1-40; 19, 1-42', stazione: 'Stazione a Santa Croce in Gerusalemme' });
FESTA('vo', 'sabato-santo', { q: -1, classe: 'feria1', colore: 'bianco', tinte: ['notte', 'rame', 'avorio'], disegno: 'cero', segni: [['cero-pasquale'], ['candela'], ['turibolo']], banda: 'cosmati-tondi', motivo: 'stelle', cornice: 'gradini', u: 'sabato', k: 'fuoco nuovo exsultet preconio acqua battesimale notte triduo', saluto: 'Santa Pasqua',
  nome: 'Sabbato Sancto', titolo: 'Veglia pasquale', breve: 'Sabato santo',
  verso: 'Lumen Christi. Deo grátias', versoIt: 'La luce di Cristo. Rendiamo grazie a Dio',
  canto: 'Exsúltet jam Angélica turba cælórum: exsúltent divína mystéria: et pro tanti Regis victória tuba ínsonet salutáris.', cantoIt: 'Esulti ormai la schiera angelica dei cieli, esultino i divini misteri, e per la vittoria di un Re così grande risuoni la tromba della salvezza.', fonte: 'Preconio pasquale',
  epistola: 'Col 3, 1-4', vangelo: 'Mt 28, 1-7', stazione: 'Stazione a San Giovanni in Laterano' });
FESTA('vo', 'pasqua', { q: 0, classe: 'dom1', colore: 'bianco', tinte: ['neve', 'porpora', 'bosco'], disegno: 'cero', segni: [['alba'], ['cero-pasquale'], ['campana']], banda: 'alloro', motivo: 'raggi', cornice: 'angoli-voluta', u: 'pasqua', k: 'resurrezione sepolcro vuoto alleluia aprile marzo', saluto: 'Santa Pasqua',
  nome: 'Dominica Resurrectionis', titolo: 'Domenica di Risurrezione', breve: 'Pasqua',
  verso: 'Hæc dies, quam fecit Dóminus: exsultémus et lætémur in ea', versoIt: 'Questo è il giorno che ha fatto il Signore: esultiamo e rallegriamoci in esso',
  canto: 'Resurréxi, et adhuc tecum sum, allelúja: posuísti super me manum tuam, allelúja: mirábilis facta est sciéntia tua, allelúja, allelúja.', cantoIt: 'Sono risorto, e sono ancora con te, alleluia: hai posto su di me la tua mano, alleluia: mirabile è divenuta la tua scienza, alleluia, alleluia.', fonte: 'Introito, Sal 138, 18.5-6',
  epistola: '1 Cor 5, 7-8', vangelo: 'Mc 16, 1-7', stazione: 'Stazione a Santa Maria Maggiore' });
FESTA('vo', 'in-albis', { q: 7, classe: 'dom1', colore: 'bianco', tinte: ['avorio', 'celeste', 'rame'], disegno: 'ihs', segni: [['monogramma'], ['battistero'], ['cero-pasquale']], banda: 'billette', motivo: 'ottagoni', cornice: 'stondata', u: 'domenica', k: 'ottava pasqua tommaso apostolo battezzati vesti bianche quasimodo', saluto: 'Santa Pasqua',
  nome: 'Dominica in Albis in Octava Paschæ', titolo: 'Domenica in Albis', breve: 'In Albis',
  verso: 'Dóminus meus et Deus meus', versoIt: 'Signore mio e Dio mio',
  canto: 'Quasi modo géniti infántes, allelúja: rationábiles, sine dolo lac concupíscite, allelúja, allelúja, allelúja.', cantoIt: 'Come bambini appena nati, alleluia, ragionevoli, desiderate il latte senza inganno, alleluia, alleluia, alleluia.', fonte: 'Introito, 1 Pt 2, 2',
  epistola: '1 Gv 5, 4-10', vangelo: 'Gv 20, 19-31', stazione: 'Stazione a San Pancrazio' });
FESTA('vo', 'pio-quinto', { q: [5, 5], classe: 'III', colore: 'bianco', tinte: ['oliva', 'porpora', 'notte'], disegno: 'tiara', segni: [['leggio'], ['chiavi-incrociate'], ['croce', { tipo: 'gigliata' }]], banda: 'cosmati-triangoli', motivo: 'broccato', cornice: 'certificato', u: 'santo', k: 'messale quo primum lepanto domenicano pontefice maggio',
  nome: 'S. Pii V Papæ et Confessoris', titolo: 'San Pio V papa', breve: 'San Pio V',
  verso: 'Tibi dabo claves regni cælórum', versoIt: 'A te darò le chiavi del regno dei cieli',
  canto: 'Si díligis me, Simon Petre, pasce agnos meos, pasce oves meas, allelúja, allelúja.', cantoIt: 'Se mi ami, Simon Pietro, pasci i miei agnelli, pasci le mie pecore, alleluia, alleluia.', fonte: 'Introito, Gv 21, 15-17',
  epistola: '1 Pt 5, 1-4.10-11', vangelo: 'Mt 16, 13-19' });
FESTA('vo', 'rogazioni', { q: 36, classe: 'votiva', colore: 'viola', tinte: ['giacinto', 'bosco', 'oliva'], disegno: 'grano', segni: [['grano'], ['secchiello'], ['uva']], banda: 'spighe', motivo: 'spighette', cornice: 'nodo', u: 'rogazioni', k: 'campi raccolto benedizione campagna santi processione maggio', saluto: 'Dio benedica i campi',
  nome: 'In Litaniis minoribus', titolo: 'Litanie minori o Rogazioni', breve: 'Rogazioni',
  verso: 'Pétite, et dábitur vobis: quǽrite, et inveniétis', versoIt: 'Chiedete, e vi sarà dato: cercate, e troverete',
  canto: 'Exaudívit de templo sancto suo vocem meam, allelúja: et clamor meus in conspéctu ejus, introívit in aures ejus, allelúja, allelúja.', cantoIt: 'Dal suo santo tempio ha esaudito la mia voce, alleluia: e il mio grido davanti a lui è giunto alle sue orecchie, alleluia, alleluia.', fonte: 'Introito, Sal 17, 7',
  epistola: 'Gc 5, 16-20', vangelo: 'Lc 11, 5-13', stazione: 'Stazione a Santa Maria Maggiore' });
FESTA('vo', 'ascensione', { q: 39, classe: 'I', colore: 'bianco', tinte: ['neve', 'celeste', 'notte'], disegno: 'ascensione', segni: [['raggiera'], ['cero-pasquale'], ['corona']], banda: 'archetti', motivo: 'scaglie', cornice: 'concava', u: 'sera', k: 'cielo monte ulivi quaranta giorni giovedì maggio',
  nome: 'In Ascensione Domini', titolo: 'Ascensione del Signore', breve: 'Ascensione',
  verso: 'Ascéndit Deus in jubilatióne, et Dóminus in voce tubæ', versoIt: 'È asceso Dio nel giubilo, e il Signore al suono della tromba',
  canto: 'Viri Galilǽi, quid admirámini aspiciéntes in cælum? allelúja: quemádmodum vidístis eum ascendéntem in cælum, ita véniet, allelúja, allelúja, allelúja.', cantoIt: 'Uomini di Galilea, perché vi stupite guardando il cielo? Alleluia: come lo avete visto salire al cielo, così verrà, alleluia, alleluia, alleluia.', fonte: 'Introito, At 1, 11',
  epistola: 'At 1, 1-11', vangelo: 'Mc 16, 14-20', stazione: 'Stazione a San Pietro' });
FESTA('vo', 'pentecoste', { q: 49, classe: 'dom1', colore: 'rosso', tinte: ['rame', 'porpora', 'neve'], disegno: 'spirito', segni: [['colomba'], ['torcia'], ['raggiera']], banda: 'palmette', motivo: 'gocce', cornice: 'doppia', u: 'prima', k: 'spirito santo fuoco lingue cenacolo apostoli veni creator maggio giugno',
  nome: 'Dominica Pentecostes', titolo: 'Domenica di Pentecoste', breve: 'Pentecoste',
  verso: 'Veni, Sancte Spíritus, et emítte cǽlitus lucis tuæ rádium', versoIt: 'Vieni, Spirito Santo, e manda dal cielo un raggio della tua luce',
  canto: 'Spíritus Dómini replévit orbem terrárum, allelúja: et hoc quod cóntinet ómnia, sciéntiam habet vocis, allelúja, allelúja, allelúja.', cantoIt: 'Lo Spirito del Signore ha riempito l’universo, alleluia: e ciò che tutto contiene conosce ogni voce, alleluia, alleluia, alleluia.', fonte: 'Introito, Sap 1, 7',
  epistola: 'At 2, 1-11', vangelo: 'Gv 14, 23-31', stazione: 'Stazione a San Pietro' });
FESTA('vo', 'trinita', { q: 56, classe: 'I', colore: 'bianco', tinte: ['notte', 'oliva', 'neve'], disegno: 'trinita', segni: [['croce', { tipo: 'trifogliata' }], ['trifoglio'], ['raggiera']], banda: 'treccia-tre', motivo: 'triangoli-romani', cornice: 'tripla', u: 'prima', k: 'padre figlio spirito santo dogma tre persone giugno maggio',
  nome: 'In festo Sanctissimæ Trinitatis', titolo: 'Santissima Trinità', breve: 'Trinità',
  verso: 'O altitúdo divitiárum sapiéntiæ et sciéntiæ Dei', versoIt: 'O profondità delle ricchezze della sapienza e della scienza di Dio',
  canto: 'Benedícta sit sancta Trínitas atque indivísa Unitas: confitébimur ei, quia fecit nobíscum misericórdiam suam.', cantoIt: 'Benedetta sia la santa Trinità e l’indivisa Unità: a lei daremo lode, perché ha usato con noi la sua misericordia.', fonte: 'Introito, Tb 12, 6',
  epistola: 'Rm 11, 33-36', vangelo: 'Mt 28, 18-20' });
FESTA('vo', 'corpus-domini', { q: 60, classe: 'I', colore: 'bianco', tinte: ['avorio', 'porpora', 'bosco'], disegno: 'ostensorio', segni: [['ostensorio'], ['grano'], ['turibolo']], banda: 'tralcio', motivo: 'damasco', cornice: 'angoli-fioriti', u: 'corpus', k: 'eucaristia processione infiorata orvieto bolsena giovedì giugno',
  nome: 'In festo Sanctissimi Corporis Christi', titolo: 'Santissimo Corpo di Cristo', breve: 'Corpus Domini',
  verso: 'Ecce panis Angelórum, factus cibus viatórum', versoIt: 'Ecco il pane degli angeli, divenuto cibo dei pellegrini',
  canto: 'Cibávit eos ex ádipe fruménti, allelúja: et de petra, melle saturávit eos, allelúja, allelúja, allelúja.', cantoIt: 'Li ha nutriti con fior di frumento, alleluia: e con miele dalla roccia li ha saziati, alleluia, alleluia, alleluia.', fonte: 'Introito, Sal 80, 17',
  epistola: '1 Cor 11, 23-29', vangelo: 'Gv 6, 56-59' });
FESTA('vo', 'sacro-cuore', { q: 68, classe: 'I', colore: 'bianco', tinte: ['neve', 'porpora', 'rame'], disegno: 'sacro-cuore', segni: [['corona-spine'], ['ostensorio'], ['croce', { tipo: 'latina' }]], banda: 'anelli', motivo: 'melograni', cornice: 'orecchie', u: 'cuore', k: 'riparazione primo venerdì margherita alacoque paray giugno',
  nome: 'Sacratissimi Cordis Jesu', titolo: 'Sacratissimo Cuore di Gesù', breve: 'Sacro Cuore',
  verso: 'Díscite a me, quia mitis sum et húmilis Corde', versoIt: 'Imparate da me, che sono mite e umile di Cuore',
  canto: 'Cogitatiónes Cordis ejus in generatióne et generatiónem: ut éruat a morte ánimas eórum et alat eos in fame.', cantoIt: 'I pensieri del suo Cuore di generazione in generazione: strappare dalla morte le loro anime e nutrirli nella fame.', fonte: 'Introito, Sal 32, 11.19',
  epistola: 'Ef 3, 8-19', vangelo: 'Gv 19, 31-37' });

/* ---------- estate ---------- */
FESTA('vo', 'antonio-di-padova', { q: [6, 13], classe: 'III', colore: 'bianco', tinte: ['oliva', 'avorio', 'celeste'], disegno: 'giglio', segni: [['giglio'], ['libro'], ['grano']], banda: 'cordone', motivo: 'gigli', cornice: 'angoli-gigli', u: 'pane', k: 'francescano lisbona predicatore miracoli poveri giugno',
  nome: 'S. Antonii de Padua Confessoris et Ecclesiæ Doctoris', titolo: 'Sant’Antonio di Padova', breve: 'Sant’Antonio',
  verso: 'Sic lúceat lux vestra coram homínibus', versoIt: 'Così risplenda la vostra luce davanti agli uomini',
  canto: 'In médio Ecclésiæ apéruit os ejus: et implévit eum Dóminus spíritu sapiéntiæ et intelléctus: stolam glóriæ índuit eum.', cantoIt: 'In mezzo alla Chiesa gli aprì la bocca, e il Signore lo riempì dello spirito di sapienza e di intelletto: lo rivestì con la veste della gloria.', fonte: 'Introito, Ecli 15, 5',
  epistola: '2 Tm 4, 1-8', vangelo: 'Mt 5, 13-19' });
FESTA('vo', 'battista', { q: [6, 24], classe: 'I', colore: 'bianco', tinte: ['mare', 'rame', 'avorio'], disegno: 'acqua', segni: [['conchiglia'], ['lucerna'], ['battistero']], banda: 'onda', motivo: 'onde', cornice: 'smussata', u: 'sera', k: 'precursore zaccaria elisabetta giordano falò patrono giugno',
  nome: 'In Nativitate S. Joannis Baptistæ', titolo: 'Natività di san Giovanni Battista', breve: 'Battista',
  verso: 'Fuit homo missus a Deo, cui nomen erat Joánnes', versoIt: 'Ci fu un uomo mandato da Dio, che si chiamava Giovanni',
  canto: 'De ventre matris meæ vocávit me Dóminus nómine meo: et pósuit os meum ut gládium acútum: sub teguménto manus suæ protéxit me, et pósuit me quasi sagíttam eléctam.', cantoIt: 'Dal grembo di mia madre il Signore mi ha chiamato per nome: ha reso la mia bocca come spada affilata, mi ha protetto sotto il riparo della sua mano, mi ha posto come freccia scelta.', fonte: 'Introito, Is 49, 1-2',
  epistola: 'Is 49, 1-3.5-7', vangelo: 'Lc 1, 57-68' });
FESTA('vo', 'pietro-paolo', { q: [6, 29], classe: 'I', colore: 'rosso', tinte: ['porpora', 'avorio', 'mare'], disegno: 'tiara', segni: [['chiavi-incrociate'], ['barca'], ['libro']], banda: 'cosmati-tondi', motivo: 'quinconce', cornice: 'oxford', u: 'prima', k: 'roma chiavi spada papa patroni giugno',
  nome: 'Ss. Petri et Pauli Apostolorum', titolo: 'Santi Pietro e Paolo apostoli', breve: 'Pietro e Paolo',
  verso: 'Tu es Petrus, et super hanc petram ædificábo Ecclésiam meam', versoIt: 'Tu sei Pietro, e su questa pietra edificherò la mia Chiesa',
  canto: 'Nunc scio vere, quia misit Dóminus Angelum suum: et erípuit me de manu Heródis et de omni exspectatióne plebis Judæórum.', cantoIt: 'Ora so davvero che il Signore ha mandato il suo Angelo e mi ha strappato dalla mano di Erode e da tutto ciò che il popolo dei Giudei si aspettava.', fonte: 'Introito, At 12, 11',
  epistola: 'At 12, 1-11', vangelo: 'Mt 16, 13-19' });
FESTA('vo', 'preziosissimo-sangue', { q: [7, 1], classe: 'I', colore: 'rosso', tinte: ['rame', 'porpora', 'lutto'], disegno: 'calice', segni: [['calice'], ['uva'], ['croce', { tipo: 'latina' }]], banda: 'catena', motivo: 'gocce', cornice: 'angoli-doppi', u: 'sera', k: 'redenzione costato gaspare del bufalo luglio',
  nome: 'Pretiosissimi Sanguinis Domini Nostri Jesu Christi', titolo: 'Preziosissimo Sangue del Signore', breve: 'Prezioso Sangue',
  verso: 'Contínuo exívit sanguis et aqua', versoIt: 'E subito ne uscì sangue e acqua',
  canto: 'Redemísti nos, Dómine, in sánguine tuo, ex omni tribu et lingua et pópulo et natióne: et fecísti nos Deo nostro regnum.', cantoIt: 'Ci hai redenti, Signore, nel tuo sangue, da ogni tribù e lingua e popolo e nazione: e ci hai fatti regno per il nostro Dio.', fonte: 'Introito, Ap 5, 9-10',
  epistola: 'Eb 9, 11-15', vangelo: 'Gv 19, 30-35' });
FESTA('vo', 'carmine', { q: [7, 16], classe: 'memoria', colore: 'bianco', tinte: ['avorio', 'celeste', 'rame'], disegno: 'maria', segni: [['stella'], ['uva'], ['rosa']], banda: 'tralcio-edera', motivo: 'stelle', cornice: 'nastro', u: 'maria', k: 'madonna carmelo scapolare abitino carmelitani elia luglio',
  nome: 'Beatæ Mariæ Virginis de Monte Carmelo', titolo: 'Beata Vergine del Carmine', breve: 'Carmine',
  verso: 'Ego quasi vitis fructificávi suavitátem odóris', versoIt: 'Come vite ho dato frutti di soave profumo',
  canto: 'Gaudeámus omnes in Dómino, diem festum celebrántes sub honóre beátæ Maríæ Vírginis: de cujus solemnitáte gaudent Angeli et colláudant Fílium Dei.', cantoIt: 'Rallegriamoci tutti nel Signore, celebrando il giorno di festa in onore della beata Vergine Maria: della sua solennità gioiscono gli Angeli e lodano insieme il Figlio di Dio.', fonte: 'Introito',
  epistola: 'Ecli 24, 23-31', vangelo: 'Lc 11, 27-28' });
FESTA('vo', 'anna', { q: [7, 26], classe: 'II', colore: 'bianco', tinte: ['oliva', 'vino', 'avorio'], disegno: 'giglio', segni: [['libro'], ['melagrana'], ['giglio']], banda: 'ricamo-rombi', motivo: 'pergolato', cornice: 'angoli-tondi', u: 'sera', k: 'nonna gioacchino mamme partorienti luglio',
  nome: 'S. Annæ Matris Beatæ Mariæ Virginis', titolo: 'Sant’Anna madre di Maria', breve: 'Sant’Anna',
  verso: 'Mulíerem fortem quis invéniet?', versoIt: 'Una donna forte, chi la troverà?',
  canto: 'Gaudeámus omnes in Dómino, diem festum celebrántes sub honóre beátæ Annæ: de cujus solemnitáte gaudent Angeli et colláudant Fílium Dei.', cantoIt: 'Rallegriamoci tutti nel Signore, celebrando il giorno di festa in onore della beata Anna: della sua solennità gioiscono gli Angeli e lodano insieme il Figlio di Dio.', fonte: 'Introito',
  epistola: 'Pro 31, 10-31', vangelo: 'Mt 13, 44-52' });
FESTA('vo', 'domenico', { q: [8, 4], classe: 'III', colore: 'bianco', tinte: ['notte', 'neve', 'lutto'], disegno: 'stella', segni: [['stella'], ['torcia'], ['croce', { tipo: 'gigliata' }]], banda: 'scacchi', motivo: 'scacchi', cornice: 'doppia', u: 'santo', k: 'predicatori domenicani guzman bologna rosario agosto',
  nome: 'S. Dominici Confessoris', titolo: 'San Domenico confessore', breve: 'San Domenico',
  verso: 'Prǽdica verbum, insta opportúne, importúne', versoIt: 'Predica la parola, insisti a tempo e fuori tempo',
  canto: 'Os justi meditábitur sapiéntiam, et lingua ejus loquétur judícium: lex Dei ejus in corde ipsíus.', cantoIt: 'La bocca del giusto mediterà la sapienza, e la sua lingua parlerà con giustizia: la legge del suo Dio è nel suo cuore.', fonte: 'Introito, Sal 36, 30-31',
  epistola: '2 Tm 4, 1-8', vangelo: 'Lc 12, 35-40' });
FESTA('vo', 'trasfigurazione', { q: [8, 6], classe: 'II', colore: 'bianco', tinte: ['neve', 'notte', 'oliva'], disegno: 'ascensione', segni: [['raggiera'], ['alba'], ['lucerna']], banda: 'denti', motivo: 'opus-stelle', cornice: 'gradini', u: 'sera', k: 'tabor monte luce mosè elia agosto',
  nome: 'In Transfiguratione Domini Nostri Jesu Christi', titolo: 'Trasfigurazione del Signore', breve: 'Trasfigurazione',
  verso: 'Candor est lucis ætérnæ, spéculum sine mácula', versoIt: 'È splendore di luce eterna, specchio senza macchia',
  canto: 'Illuxérunt coruscatiónes tuæ orbi terræ: commóta est et contrémuit terra.', cantoIt: 'I tuoi lampi illuminarono il mondo: la terra si scosse e tremò.', fonte: 'Introito, Sal 76, 19',
  epistola: '2 Pt 1, 16-19', vangelo: 'Mt 17, 1-9' });
FESTA('vo', 'lorenzo', { q: [8, 10], classe: 'II', colore: 'rosso', tinte: ['rame', 'notte', 'porpora'], disegno: 'martirio', segni: [['reliquiario'], ['palma'], ['turibolo']], banda: 'dentelli', motivo: 'losanghe', cornice: 'filetti', u: 'sera', k: 'diacono graticola roma stelle cadenti poveri tesori agosto',
  nome: 'S. Laurentii Martyris', titolo: 'San Lorenzo martire', breve: 'San Lorenzo',
  verso: 'Levíta Lauréntius bonum opus operátus est', versoIt: 'Il levita Lorenzo ha compiuto un’opera buona',
  canto: 'Conféssio et pulchritúdo in conspéctu ejus: sánctitas et magnificéntia in sanctificatióne ejus.', cantoIt: 'Lode e bellezza sono al suo cospetto: santità e magnificenza nel suo santuario.', fonte: 'Introito, Sal 95, 6',
  epistola: '2 Cor 9, 6-10', vangelo: 'Gv 12, 24-26' });
FESTA('vo', 'assunta', { q: [8, 15], classe: 'I', colore: 'bianco', tinte: ['celeste', 'notte', 'porpora'], disegno: 'corona', segni: [['corona'], ['stella-dodici'], ['giglio']], banda: 'girali', motivo: 'stelle', cornice: 'angoli-voluta', u: 'prima', k: 'madonna ferragosto cielo gloria agosto',
  nome: 'In Assumptione Beatæ Mariæ Virginis', titolo: 'Assunzione di Maria Vergine', breve: 'Assunta',
  verso: 'Assúmpta est María in cælum: gaudet exércitus Angelórum', versoIt: 'Maria è assunta in cielo: ne gioisce l’esercito degli Angeli',
  canto: 'Signum magnum appáruit in cælo: múlier amícta sole, et luna sub pédibus ejus, et in cápite ejus coróna stellárum duódecim.', cantoIt: 'Un grande segno apparve nel cielo: una donna vestita di sole, con la luna sotto i suoi piedi e sul suo capo una corona di dodici stelle.', fonte: 'Introito, Ap 12, 1',
  epistola: 'Gdt 13, 22-25; 15, 10', vangelo: 'Lc 1, 41-50' });
FESTA('vo', 'cuore-immacolato', { q: [8, 22], classe: 'II', colore: 'bianco', tinte: ['avorio', 'celeste', 'vino'], disegno: 'cuore-maria', segni: [['rosa'], ['giglio'], ['lampada']], banda: 'fioroni', motivo: 'fiorellini', cornice: 'orecchie', u: 'maria', k: 'madonna fatima consacrazione primi sabati agosto',
  nome: 'Immaculati Cordis Beatæ Mariæ Virginis', titolo: 'Cuore Immacolato di Maria', breve: 'Cuore Immacolato',
  verso: 'Magníficat ánima mea Dóminum', versoIt: 'L’anima mia magnifica il Signore',
  canto: 'Adeámus cum fidúcia ad thronum grátiæ, ut misericórdiam consequámur, et grátiam inveniámus in auxílio opportúno.', cantoIt: 'Accostiamoci con fiducia al trono della grazia, per ottenere misericordia e trovare grazia con un aiuto al tempo giusto.', fonte: 'Introito, Eb 4, 16',
  epistola: 'Ecli 24, 23-31', vangelo: 'Gv 19, 25-27' });

/* ---------- settembre, ottobre, novembre ---------- */
FESTA('vo', 'pio-decimo', { q: [9, 3], classe: 'III', colore: 'bianco', tinte: ['neve', 'avorio', 'mare'], disegno: 'tiara', segni: [['ostia'], ['chiavi-incrociate'], ['rigo', { note: 'd d_h h g_f g' }]], banda: 'greca-quadri', motivo: 'vetrata-rombi', cornice: 'certificato', u: 'santo', k: 'sarto riese catechismo prima comunione gregoriano pontefice settembre',
  nome: 'S. Pii X Papæ et Confessoris', titolo: 'San Pio X papa', breve: 'San Pio X',
  verso: 'Facti sumus párvuli in médio vestrum', versoIt: 'Ci siamo fatti piccoli in mezzo a voi',
  canto: 'Dómine, tu ómnia nosti, tu scis quia amo te. Dixit ei: Pasce oves meas.', cantoIt: 'Signore, tu sai tutto, tu sai che io ti amo. Gli disse: Pasci le mie pecore.', fonte: 'Vangelo, Gv 21, 17',
  epistola: '1 Ts 2, 2-8', vangelo: 'Gv 21, 15-17' });
FESTA('vo', 'nativita-maria', { q: [9, 8], classe: 'II', colore: 'bianco', tinte: ['celeste', 'avorio', 'oliva'], disegno: 'rosa', segni: [['rosa'], ['alba'], ['stella']], banda: 'ricamo-rose', motivo: 'gigli', cornice: 'angoli-fioriti', u: 'maria', k: 'madonna nascita bambina gioacchino anna settembre',
  nome: 'In Nativitate Beatæ Mariæ Virginis', titolo: 'Natività di Maria Vergine', breve: 'Natività',
  verso: 'Natívitas est hódie sanctæ Maríæ Vírginis', versoIt: 'Oggi è la nascita della santa Vergine Maria',
  canto: 'Salve, sancta Parens, eníxa puérpera Regem: qui cælum terrámque regit in sǽcula sæculórum.', cantoIt: 'Salve, santa Madre: tu hai dato alla luce il Re che governa il cielo e la terra nei secoli dei secoli.', fonte: 'Introito, Sedulio',
  epistola: 'Pro 8, 22-35', vangelo: 'Mt 1, 1-16' });
FESTA('vo', 'croce', { q: [9, 14], classe: 'II', colore: 'rosso', tinte: ['porpora', 'rame', 'notte'], disegno: 'croce-gloriosa', segni: [['croce', { tipo: 'gerusalemme' }], ['croce', { tipo: 'patente' }], ['raggiera']], banda: 'croci', motivo: 'croci-patenti', cornice: 'nodo', u: 'sera', k: 'elena costantino eraclio gerusalemme legno settembre',
  nome: 'In Exaltatione Sanctæ Crucis', titolo: 'Esaltazione della Santa Croce', breve: 'Santa Croce',
  verso: 'Dulce lignum, dulces clavos, dúlcia ferens póndera', versoIt: 'Dolce legno, che porti dolci chiodi e un dolce peso',
  canto: 'Nos autem gloriári opórtet in Cruce Dómini nostri Jesu Christi: in quo est salus, vita et resurréctio nostra: per quem salváti et liberáti sumus.', cantoIt: 'Noi dobbiamo gloriarci nella Croce del Signore nostro Gesù Cristo: in lui è la salvezza, la vita e la risurrezione nostra; per mezzo di lui siamo stati salvati e liberati.', fonte: 'Introito, Gal 6, 14',
  epistola: 'Fil 2, 5-11', vangelo: 'Gv 12, 31-36' });
FESTA('vo', 'sette-dolori', { q: [9, 15], classe: 'II', colore: 'bianco', tinte: ['notte', 'giacinto', 'lutto'], disegno: 'sette-dolori', segni: [['corona-spine'], ['rosa'], ['croce', { tipo: 'calvario' }]], banda: 'filetto-losanghe', motivo: 'gocce', cornice: 'perle', u: 'maria', k: 'madonna spade stabat mater calvario settembre',
  nome: 'Septem Dolorum Beatæ Mariæ Virginis', titolo: 'Sette Dolori di Maria Vergine', breve: 'Addolorata',
  verso: 'Stabat Mater dolorósa juxta Crucem lacrimósa', versoIt: 'Stava la Madre addolorata, in lacrime presso la Croce',
  canto: 'Stabant juxta Crucem Jesu Mater ejus, et soror Matris ejus María Cléophæ, et Salóme et María Magdaléne.', cantoIt: 'Stavano presso la Croce di Gesù sua Madre, e la sorella di sua Madre, Maria di Cleofa, e Salome e Maria Maddalena.', fonte: 'Introito, Gv 19, 25',
  epistola: 'Gdt 13, 22-25', vangelo: 'Gv 19, 25-27' });
FESTA('vo', 'michele', { q: [9, 29], classe: 'I', colore: 'bianco', tinte: ['avorio', 'porpora', 'notte'], disegno: 'arcangelo', segni: [['bilancia'], ['scudo'], ['turibolo']], banda: 'merli', motivo: 'squame', cornice: 'smussata', u: 'sera', k: 'angeli gargano spada drago polizia settembre',
  nome: 'In Dedicatione S. Michaelis Archangeli', titolo: 'San Michele arcangelo', breve: 'San Michele',
  verso: 'Sancte Míchaël Archángele, defénde nos in prǽlio', versoIt: 'San Michele arcangelo, difendici nella battaglia',
  canto: 'Benedícite Dóminum, omnes Angeli ejus: poténtes virtúte, qui fácitis verbum ejus, ad audiéndam vocem sermónum ejus.', cantoIt: 'Benedite il Signore, voi tutti suoi Angeli, potenti nella forza, che eseguite la sua parola appena udite la voce dei suoi discorsi.', fonte: 'Introito, Sal 102, 20',
  epistola: 'Ap 1, 1-5', vangelo: 'Mt 18, 1-10' });
FESTA('vo', 'teresa', { q: [10, 3], classe: 'III', colore: 'bianco', tinte: ['neve', 'vino', 'celeste'], disegno: 'rosa', segni: [['rosa'], ['libro'], ['fiore-cinque']], banda: 'filetto-perle', motivo: 'rosette', cornice: 'stondata', u: 'santo', k: 'lisieux carmelitana petali piccola via missioni teresina ottobre',
  nome: 'S. Teresiæ a Jesu Infante Virginis', titolo: 'Santa Teresa di Gesù Bambino', breve: 'Santa Teresa',
  verso: 'Quasi rosa plantáta super rivos aquárum fructificáte', versoIt: 'Come rosa piantata lungo i corsi d’acqua, date frutto',
  canto: 'Veni de Líbano, sponsa mea, veni de Líbano, veni: vulnerásti cor meum, soror mea sponsa, vulnerásti cor meum.', cantoIt: 'Vieni dal Libano, mia sposa, vieni dal Libano, vieni: hai ferito il mio cuore, sorella mia sposa, hai ferito il mio cuore.', fonte: 'Introito, Ct 4, 8-9',
  epistola: 'Is 66, 12-14', vangelo: 'Mt 18, 1-4' });
FESTA('vo', 'francesco', { q: [10, 4], classe: 'III', colore: 'bianco', tinte: ['oliva', 'avorio', 'rame'], disegno: 'croce-tau', segni: [['croce', { tipo: 'tau' }], ['colomba-ulivo'], ['alba']], banda: 'cordone', motivo: 'rametti', cornice: 'semplice', u: 'sera', k: 'stimmate povertà patrono italia frati ottobre',
  nome: 'S. Francisci Confessoris', titolo: 'San Francesco d’Assisi', breve: 'Francesco',
  verso: 'Francíscus pauper et húmilis cælum dives ingréditur', versoIt: 'Francesco, povero e umile, entra ricco in cielo',
  canto: 'Mihi autem absit gloriári, nisi in Cruce Dómini nostri Jesu Christi: per quem mihi mundus crucifíxus est, et ego mundo.', cantoIt: 'Non sia mai che io mi glori, se non nella Croce del Signore nostro Gesù Cristo: per mezzo di lui il mondo è crocifisso per me, e io per il mondo.', fonte: 'Introito, Gal 6, 14',
  epistola: 'Gal 6, 14-18', vangelo: 'Mt 11, 25-30' });
FESTA('vo', 'rosario', { q: [10, 7], classe: 'II', colore: 'bianco', tinte: ['celeste', 'vino', 'avorio'], disegno: 'rosario', segni: [['rosa'], ['corona'], ['stella']], banda: 'perle', motivo: 'damasco', cornice: 'perle', u: 'maria', k: 'madonna pompei lepanto corona misteri supplica ottobre',
  nome: 'Beatæ Mariæ Virginis a Rosario', titolo: 'Beata Vergine del Rosario', breve: 'Rosario',
  verso: 'Regína sacratíssimi Rosárii, ora pro nobis', versoIt: 'Regina del sacratissimo Rosario, prega per noi',
  canto: 'Gaudeámus omnes in Dómino, diem festum celebrántes sub honóre beátæ Maríæ Vírginis: de cujus solemnitáte gaudent Angeli et colláudant Fílium Dei.', cantoIt: 'Rallegriamoci tutti nel Signore, celebrando il giorno di festa in onore della beata Vergine Maria: della sua solennità gioiscono gli Angeli e lodano insieme il Figlio di Dio.', fonte: 'Introito',
  epistola: 'Pro 8, 22-24.32-35', vangelo: 'Lc 1, 26-38' });
FESTA('vo', 'cristo-re', { q: a => domenicaDa(utc(a, 10, 25)), classe: 'I', colore: 'bianco', tinte: ['avorio', 'porpora', 'notte'], disegno: 'corona', segni: [['corona-croce'], ['croce', { tipo: 'patente' }], ['raggiera']], banda: 'meandro', motivo: 'broccato', cornice: 'angoli-gigli', u: 'cristore', k: 'regalità regno quas primas consacrazione ottobre',
  nome: 'Domini Nostri Jesu Christi Regis', titolo: 'Nostro Signore Gesù Cristo Re', breve: 'Cristo Re',
  verso: 'Potéstas ejus, potéstas ætérna, quæ non auferétur', versoIt: 'Il suo potere è un potere eterno, che non sarà tolto',
  canto: 'Dignus est Agnus, qui occísus est, accípere virtútem, et divinitátem, et sapiéntiam, et fortitúdinem, et honórem. Ipsi glória et impérium in sǽcula sæculórum.', cantoIt: 'Degno è l’Agnello che è stato ucciso di ricevere la potenza, la divinità, la sapienza, la fortezza e l’onore. A lui la gloria e l’impero nei secoli dei secoli.', fonte: 'Introito, Ap 5, 12; 1, 6',
  epistola: 'Col 1, 12-20', vangelo: 'Gv 18, 33-37' });
FESTA('vo', 'ognissanti', { q: [11, 1], classe: 'I', colore: 'bianco', tinte: ['neve', 'rame', 'bosco'], disegno: 'corona', segni: [['corona'], ['palma'], ['rosone']], banda: 'cosmati-stelle', motivo: 'vetrata-gotica', cornice: 'concava', u: 'prima', k: 'beatitudini paradiso novembre',
  nome: 'Omnium Sanctorum', titolo: 'Festa di tutti i Santi', breve: 'Ognissanti',
  verso: 'Beáti mundo corde: quóniam ipsi Deum vidébunt', versoIt: 'Beati i puri di cuore: perché essi vedranno Dio',
  canto: 'Gaudeámus omnes in Dómino, diem festum celebrántes sub honóre Sanctórum ómnium: de quorum solemnitáte gaudent Angeli et colláudant Fílium Dei.', cantoIt: 'Rallegriamoci tutti nel Signore, celebrando il giorno di festa in onore di tutti i Santi: della loro solennità gioiscono gli Angeli e lodano insieme il Figlio di Dio.', fonte: 'Introito',
  epistola: 'Ap 7, 2-12', vangelo: 'Mt 5, 1-12' });
FESTA('vo', 'defunti', { q: [11, 2], sposta: d => d.getUTCDay() === 0 ? piu(d, 1) : d, classe: 'I', colore: 'nero', tinte: ['lutto', 'giacinto', 'avorio'], disegno: 'requiem', segni: [['candeliere'], ['croce', { tipo: 'sottile' }], ['turibolo']], banda: 'filetti-tre', motivo: 'croci', cornice: 'doppia', u: 'defunti', k: 'morti cimitero suffragio tombe requiem purgatorio novembre', saluto: 'Preghiamo per i defunti',
  nome: 'In Commemoratione Omnium Fidelium Defunctorum', titolo: 'Commemorazione dei fedeli defunti', breve: 'Defunti',
  verso: 'Vita mutátur, non tóllitur', versoIt: 'La vita è mutata, non tolta',
  canto: 'Réquiem ætérnam dona eis, Dómine: et lux perpétua lúceat eis.', cantoIt: 'Dona loro, Signore, l’eterno riposo: e splenda ad essi la luce perpetua.', fonte: 'Introito, 4 Esd 2, 34-35',
  epistola: '1 Cor 15, 51-57', vangelo: 'Gv 5, 25-29' });
FESTA('vo', 'laterano', { q: [11, 9], classe: 'II', colore: 'bianco', tinte: ['notte', 'avorio', 'porpora'], disegno: 'portale', segni: [['facciata'], ['croce', { tipo: 'consacrazione' }], ['acquasantiera']], banda: 'archi-intrecciati', motivo: 'cosmati', cornice: 'greca', u: 'sera', k: 'san giovanni roma cattedrale madre delle chiese novembre',
  nome: 'In Dedicatione Archibasilicæ Sanctissimi Salvatoris', titolo: 'Dedicazione della Basilica Lateranense', breve: 'Laterano',
  verso: 'Locus iste a Deo factus est, inæstimábile sacraméntum', versoIt: 'Questo luogo è opera di Dio, mistero inestimabile',
  canto: 'Terríbilis est locus iste: hic domus Dei est et porta cæli: et vocábitur aula Dei.', cantoIt: 'Terribile è questo luogo: qui è la casa di Dio e la porta del cielo, e si chiamerà reggia di Dio.', fonte: 'Introito, Gn 28, 17',
  epistola: 'Ap 21, 2-5', vangelo: 'Lc 19, 1-10' });
FESTA('vo', 'martino', { q: [11, 11], classe: 'III', colore: 'bianco', tinte: ['oliva', 'porpora', 'rame'], disegno: 'libro', segni: [['pastorale-latino'], ['lucerna'], ['mitra-latina']], banda: 'zigzag', motivo: 'vaio', cornice: 'nastro', u: 'santo', k: 'mantello povero estate vino vescovo soldato novembre',
  nome: 'S. Martini Episcopi et Confessoris', titolo: 'San Martino di Tours', breve: 'San Martino',
  verso: 'Non recúso labórem: fiat volúntas tua', versoIt: 'Non rifiuto la fatica: sia fatta la tua volontà',
  canto: 'Státuit ei Dóminus testaméntum pacis, et príncipem fecit eum: ut sit illi sacerdótii dígnitas in ætérnum.', cantoIt: 'Il Signore stabilì con lui un’alleanza di pace e lo fece principe, perché la dignità del sacerdozio sia sua in eterno.', fonte: 'Introito, Ecli 45, 30',
  epistola: 'Ecli 44, 16-27; 45, 3-20', vangelo: 'Lc 11, 33-36' });
FESTA('vo', 'cecilia', { q: [11, 22], classe: 'III', colore: 'rosso', tinte: ['porpora', 'avorio', 'mare'], disegno: 'organo', segni: [['canne'], ['rigo', { note: 'd d_h h g_f g' }], ['palma']], banda: 'astragalo', motivo: 'melograni', cornice: 'angoli-voluta', u: 'santo', k: 'musica cantori coro patrona trastevere novembre',
  nome: 'S. Cæciliæ Virginis et Martyris', titolo: 'Santa Cecilia vergine e martire', breve: 'Cecilia',
  verso: 'Cantántibus órganis, Cæcília Dómino decantábat', versoIt: 'Al suono degli strumenti, Cecilia cantava al Signore',
  canto: 'Loquébar de testimóniis tuis in conspéctu regum, et non confundébar: et meditábar in mandátis tuis, quæ diléxi nimis.', cantoIt: 'Parlavo delle tue testimonianze davanti ai re, e non ne arrossivo: e meditavo i tuoi comandamenti, che ho molto amato.', fonte: 'Introito, Sal 118, 46-47',
  epistola: 'Ecli 51, 13-17', vangelo: 'Mt 25, 1-13' });
})();
