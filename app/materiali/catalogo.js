/* Ciclostile · catalogo dei materiali: nome leggibile (n), categoria (c) e parole chiave (k) di ogni figura, banda, motivo e cornice.
   Le figure con più tipi hanno una voce per tipo, 'croce:latina'. Si carica dopo ornati.js e prima di segni.js.
   Righe: nome | nome leggibile | parole chiave */
'use strict';
const SEGNI = {}, INFO = { fig: {}, banda: {}, motivo: {}, cornice: {} };
/** registra un segno vettoriale: SEGNO('nome', { n, c, k, w, h, p: [[colore, tracciato], …] }) */
const SEGNO = (nome, s) => {
  if (Object.hasOwn(FIGURE, nome)) throw new Error('segno doppio: ' + nome);
  SEGNI[nome] = s; INFO.fig[nome] = { n: s.n, c: s.c, k: s.k }; FIGURE[nome] = () => ({ w: s.w, h: s.h, p: s.p.map(([f, d]) => ({ d, f })) });
};
const _schede = (dove, gruppi) => { for (const [c, testo] of Object.entries(gruppi)) for (const r of testo.trim().split('\n')) { const [nome, n, k] = r.split('|').map(q => q.trim()); INFO[dove][nome] = { n, c, k }; } };

_schede('fig', {
  croci: `
croce:latina | Croce latina | cristiana chiesa
croce:sottile | Croce sottile | latina lutto fine
croce:greca | Croce greca | bracci uguali soccorso
croce:patente | Croce patente | consacrazione antica
croce:maltese | Croce di Malta | ordine cavalieri otto punte
croce:trifogliata | Croce trifogliata | trinità bottoni
croce:gigliata | Croce gigliata | giglio domenicani
croce:gerusalemme | Croce di Gerusalemme | terra santa pellegrinaggio sepolcro
croce:ortodossa | Croce ortodossa | russa slava tre bracci
croce:patriarcale | Croce patriarcale | lorena doppia arcivescovo
croce:calvario | Croce del Calvario | gradini passione
croce:consacrazione | Croce di consacrazione | cerchio dedicazione
croce:celtica | Croce celtica | irlanda cerchio
croce:tau | Tau | francescano assisi
croce:chirho | Chi Rho | cristogramma monogramma
croce:ancora | Croce ad àncora | speranza mare`,
  liturgia: `
calice | Calice | messa vino eucaristia
ostia | Calice con l’ostia | messa eucaristia corpus domini
ostensorio | Ostensorio | adorazione eucaristia corpus domini
candeliere | Candeliere | altare cera luce
candela | Candela | luce preghiera veglia
lampada | Lampada pensile | santuario olio luce
turibolo | Turibolo | incenso fumo
campana | Campana | suono richiamo festa
altare | Altare | messa candelieri tabernacolo
mitra-latina | Mitra latina | vescovo cresima cattedrale
mitra-bizantina | Mitra bizantina | vescovo ortodosso corona
pastorale-latino | Pastorale latino | vescovo abate bastone
pastorale-bizantino | Pastorale bizantino | vescovo ortodosso serpenti
chiavi-incrociate | Chiavi incrociate | pietro papa roma
corona-spine | Corona di spine | passione quaresima venerdì santo
stella-betlemme | Stella di Betlemme | natale epifania magi
cero-pasquale | Cero pasquale | pasqua veglia battesimo
candelabro | Candelabro a sette bracci | menorah tempio ebraismo
navicella | Navicella dell’incenso | turibolo cucchiaino
secchiello | Secchiello e aspersorio | acqua santa benedizione
acquasantiera | Acquasantiera | acqua santa ingresso
leggio | Leggio con messale | letture libro liturgia
reliquiario | Reliquiario | reliquie cassetta santi
stola | Stola | sacerdote confessione
casula | Pianeta liturgica | sacerdote paramento messa
ambone | Ambone | letture predica vangelo
cattedra | Cattedra | vescovo trono insegnamento`,
  architettura: `
rosone | Rosone | cattedrale vetrata gotico
finestra | Finestra gotica | bifora vetrata traforo
arcata | Arcata | portico chiostro archi
portale | Portale | ingresso romanico chiesa
facciata | Facciata romanica | chiesa pieve
bizantina | Chiesa bizantina | cupola ortodossa
russa | Chiesa russa | cupole cipolla ortodossa
pianta | Pianta di chiesa | basilica navate disegno
colonna | Colonna ionica | tempio antico capitello
battistero | Battistero | battesimo ottagono
tempio | Tempio greco | antico filosofia museo colonne
busto | Busto su colonna | antico museo filosofo scultura
ponte | Ponte di pietra | incontro ecumenismo fiume
pozzo | Pozzo | acqua samaritana sete
faro | Faro | mare luce guida porto
mulino | Mulino a vento | farina grano campagna`,
  natura: `
raggiera | Raggiera | sole luce gloria
alba | Sole che sorge | oriente mattino pasqua
grano | Spiga di grano | pane messe eucaristia
uva | Grappolo d’uva | vino vendemmia eucaristia
ramo | Ramo d’olivo | pace palme
rosa | Rosa | fiore maria
cosmo | Cosmo a orbite | cielo pianeti tolomeo
melagrana | Melagrana | frutto abbondanza chiesa
palma | Ramo di palma | palme martiri domenica
ulivo | Ramo d’ulivo con olive | pace orto olio
albero-radici | Albero con radici | tradizione origine vita famiglia
conchiglia | Conchiglia | pellegrino santiago battesimo mare`,
  animali: `
pesce | Pesce, simbolo cristiano | ichthys cristiani simbolo
colomba | Colomba in volo | spirito santo pace pentecoste
civetta | Civetta | atena sapienza filosofia notte`,
  viaggio: `
barca | Barca con croce | chiesa mare pietro
valigia | Valigia con cinghie | partenza viaggio migranti
bisaccia | Bisaccia e bastone | pellegrino cammino zucca`,
  libri: `
libro | Libro aperto con righe | lettura studio vangelo
dorsi | Dorsi di libri | biblioteca scaffale collana
sigillo | Sigillo di ceralacca | lettera documento cera
pergamena | Pergamena arrotolata | documento diploma decreto
calamaio | Calamaio e penna | scrivere lettere autore`,
  sapere: `
armilla | Sfera armillare | astronomia cielo cosmo
solido | Solido platonico | geometria platone poliedro
labirinto | Labirinto | cammino ricerca chartres
curve | Curve di livello | onde mappa contemplazione
lucerna | Lucerna antica | olio luce sapienza
torcia | Torcia | fuoco luce sapere
bilancia | Bilancia | giustizia diritto morale
microfono-tavolo | Microfono da tavolo | convegno relatore conferenza`,
  musica: `
canne | Canne d’organo | concerto chiesa
rigo | Rigo gregoriano | neumi canto tetragramma`,
  tempo: `
clessidra | Clessidra | ora sabbia memoria`,
  cibo: `
forno | Forno a legna | pane pizza fuoco
tavola | Tavola imbandita | pranzo cena convivio`,
  casa: `
sedia-vuota | Sedia vuota | assenza posto attesa lutto`,
  fregi: `
giglio | Giglio | firenze araldica purezza
nastro | Nastro | titolo cartiglio
scudo | Scudo | stemma araldica
fregio:losanga | Fregio con losanga | separatore filetto
fregio:croce | Fregio con croce | separatore filetto
fregio:voluta | Fregio a volute | separatore riccioli
fregio:palma | Fregio a palmetta | greco antico
fregio:tre | Tre stelle | separatore asterischi
fregio:foglie | Fregio di foglie | separatore alloro
fregio:cuneo | Finalino a cuneo | frontespizio fioroni libro antico`,
  forme: `
stella | Stella | punte cielo
tessere | Arco di tessere | mosaico colori`,
});
_schede('banda', {
  classico: `
greca | Greca | antico meandro
onda | Onda ricorrente | mare antico
perle | Perle e losanghe | fila
dentelli | Dentelli | cornicione
foglie | Foglie | alloro ramo
greca-specchio | Greca a specchio | meandro antico
greca-quadri | Greca con quadri | meandro antico
meandro | Meandro | onda quadra antico
meandro-doppio | Meandro doppio | onda quadra
alloro | Alloro con bacche | corona laurea
ulivi | Ulivo con olive | ramo pace
spighe | Spighe | grano pane
girali | Girali | tralcio volute riccioli
ovoli | Ovoli | modanatura tempio
kyma | Kyma a foglie | modanatura tempio
astragalo | Astragalo | perle fusarole modanatura
palmette | Palmette | greco antico
palmette-alterne | Palmette alterne | greco antico
onda-corrente | Onda corrente | cane corrente mare
onde-sottili | Onde sottili | acqua mare`,
  sacro: `
treccia | Treccia a due capi | mosaico intreccio
quadrilobi | Quadrilobi | gotico
croci | Croci | patente chiesa
cosmati | Tondi cosmateschi | pavimento marmo
tralcio | Tralcio di vite | uva eucaristia
archetti | Archetti pensili | romanico
treccia-tre | Treccia a tre capi | intreccio mosaico
treccia-quattro | Treccia a quattro capi | intreccio longobardo
treccia-fitta | Treccia fitta | intreccio longobardo stuoia
rombi-intrecciati | Rombi intrecciati | nodo mosaico
anelli | Anelli intrecciati | nodo catena
tralcio-edera | Tralcio d’edera | foglie rampicante
zigzag | Zig-zag romanico | chevron normanno
archi-intrecciati | Archi intrecciati | romanico normanno
billette | Billette | romanico scacchi
cosmati-stelle | Stelle cosmatesche | pavimento marmo
cosmati-triangoli | Triangoli cosmateschi | pavimento marmo
cosmati-tondi | Dischi cosmateschi | pavimento marmo
merli | Merli guelfi | castello mura
merli-ghibellini | Merli ghibellini | castello mura`,
  stoffa: `
corda | Corda | cima intreccio
cordone | Cordone fra due fili | corda francescano
ricamo-rombi | Ricamo a rombi | punto croce slavo
ricamo-stelle | Ricamo a stelle | punto croce balcanico
ricamo-abeti | Ricamo ad abeti | punto croce Natale nord
ricamo-rose | Ricamo a rose | punto croce slavo
ricamo-croci | Ricamo a croci | punto croce ucraina`,
  geometrico: `
denti | Denti di sega | triangoli
rombi | Rombi | losanghe
scaletta | Scaletta | gradoni piramide
catena | Catena | maglie anelli
zigzag-triplo | Zig-zag a tre fili | chevron
scacchi | Scacchi | quadri
scacchi-tre | Scacchi a tre file | quadri
spina | Spina | pesce frecce direzione`,
  tipografico: `
filetti-tre | Tre filetti | sottile grosso
filetto-perle | Filetto con perle | punti linee
filetto-losanghe | Filetto con losanghe | separatore linea
punti | Punti | puntini fila
punti-linee | Punti e linee | tratti morse
asterischi | Asterischi | stelle fila
fioroni | Fioroni | fiori foglie`,
  moderno: `
barre-ritmo | Barre a ritmo | musica onda sonora
semicerchi | Semicerchi alterni | tondi
triangoli-alterni | Triangoli alterni | punte
quarti | Quarti di cerchio | foglie curve
forme | Cerchio, quadro, triangolo | bauhaus
diagonali | Diagonali | righe nastro
archi-moderni | Archi con punti | ponti arcobaleno`,
});
_schede('motivo', {
  classico: `
gigli | Gigli | araldica firenze
squame | Squame | onde archi
damasco | Damasco | palmetta tappezzeria
scacchi | Scacchi | pavimento quadri
scacchi-tondi | Scacchi con tondi | pavimento marmo
triangoli-romani | Triangoli romani | pavimento opus sectile
cubi | Cubi | pavimento rombi prospettiva
opus-quadri | Quadri con losanga | pavimento opus sectile
ottagoni | Ottagoni e quadrelli | pavimento piastrelle
canestro | Canestro | intreccio pavimento
mattoni | Mattoni a filo | muro
mattoni-pieni | Mattoni pieni | muro
spina-pesce | Spina di pesce | pavimento parquet
parquet | Parquet a quadri | pavimento legno
tetti | Tegole | tetto coppi
scaglie | Scaglie | pesce foglie
onde-giapponesi | Onde giapponesi | mare archi seigaiha`,
  sacro: `
stelle | Stelle | cielo volta notte
croci | Croci greche | chiesa
polistavrion | Polistavrion | paramento vescovo ortodosso croci
quadrilobi | Quadrilobi | gotico
stelleCroci | Stelle e croci | piastrelle oriente
cosmati | Cosmatesco | pavimento marmo
quinconce | Quinconce | cosmatesco dischi pavimento
opus-stelle | Stelle di marmo | cosmatesco pavimento
vetrata-rombi | Vetrata a rombi | piombo vetri
vetrata-rulli | Vetrata a rulli | piombo tondi vetri
vetrata-gotica | Vetrata gotica | quadrilobi piombo
croci-patenti | Croci patenti | paramento chiesa
croci-cerchi | Croci nei cerchi | paramento bizantino`,
  stoffa: `
broccato | Broccato a gigli | paramento seta
melograni | Broccato a melagrane | paramento seta
ermellino | Ermellino | araldica pelliccia
vaio | Vaio | araldica campanelle
scozzese | Scozzese | tartan quadri
gessato | Gessato | righe verticali
pied-de-poule | Pied-de-poule | tessuto lana
foglia-canapa | Foglia di canapa | giappone stelle asanoha`,
  geometrico: `
losanghe | Losanghe | rombi
esagoni | Nido d’ape | esagoni celle
esagoni-pieni | Esagoni pieni | nido ape celle
stelle-otto | Stelle a otto punte intrecciate | oriente
stelle-dodici | Stelle a dodici punte intrecciate | oriente
stelle-sei | Stelle a sei punte intrecciate | oriente
arabesco | Reticolo arabo | oriente stelle
cerchi-intrecciati | Cerchi intrecciati | petali
graticcio | Graticcio | reticolo nodi
reticolo-doppio | Reticolo doppio | rombi
griglia-punti | Griglia con punti | quadretti nodi`,
  tipografico: `
punti | Punti | puntini
righe | Righe | quaderno
quadretti | Quadretti | quaderno griglia
tratteggio | Tratteggio | diagonali
rosette | Rosette | fiori
marmorizzata | Carta marmorizzata | sguardia pettine
rametti | Rametti | foglie sguardia
fiorellini | Fiorellini | sguardia primavera
pois | Pois | punti tondi
gocce | Gocce | pioggia
pergolato | Pergolato | foglie reticolo
spighette | Spighette | grano
piu-alterni | Più e punti | crocette`,
  moderno: `
onde | Onde a filo | acqua mare
zigzag | Zig-zag | chevron
terrazzo | Terrazzo | graniglia veneziana
coriandoli | Coriandoli | festa carnevale
topografica | Linee topografiche | mappa montagna sentiero
archetti | Curve a caso | labirinto nastro
quarti | Quarti di cerchio | bauhaus
mezzi-tondi | Mezzi tondi | colline
triangoli-sparsi | Triangoli sparsi | mosaico
raggi | Raggi | sole girandola
trattini | Trattini | tessuto alternato`,
});
_schede('cornice', {
  classico: `
doppia | Doppio filetto | grosso sottile
oxford | Oxford | incrociata libro
concava | Angoli concavi | biglietto elegante
gradini | Angoli a gradini | scaletta
angoli-voluta | Angoli a voluta | riccioli
angoli-fioriti | Angoli fioriti | fiori foglie nozze
angoli-gigli | Angoli con gigli | araldica
angoli-tondi | Angoli tondi | quarti di cerchio
greca | Angoli a greca | antico
nodo | Nodo agli angoli | intreccio
nastro | Nastro agli angoli | fascia
targa | Targa romana | iscrizione anse lapide
cartiglio | Cartiglio barocco | volute conchiglia
certificato | Certificato | arabescato diploma attestato
edicola | Edicola | tempio frontone colonne
pergamena | Pergamena | rotolo documento`,
  sacro: `
arco | Arco tondo | finestra nicchia
ogiva | Arco a sesto acuto | gotico finestra
trifora | Trifora | archi finestra trittico
mandorla | Mandorla | gloria icona
quadrilobo | Quadrilobo | gotico formella`,
  geometrico: `
smussata | Angoli smussati | ottagono
orecchie | Angoli a orecchia | tondi
stondata | Angoli stondati | tondi
tonda | Tonda | cerchio medaglia
ovale | Ovale | medaglione ritratto
esagonale | Esagonale | sei lati
merlata | Merlata | castello
perle | Perle | punti fila`,
  tipografico: `
semplice | Filetto semplice | linea
tripla | Tre filetti | sottile grosso
filetti | Cinque filetti | linee sottili
titolo | Aperta in alto per il titolo | interrotta
testa-piede | Filetti in testa e al piede | linee orizzontali
tratteggiata | Tratteggiata | tagliando ritaglio
punteggiata | Punteggiata | puntini
francobollo | Francobollo | dentellata posta
biglietto | Biglietto | tacche ingresso teatro
etichetta | Etichetta | cartellino foro prezzo`,
  moderno: `
sfalsata | Doppia sfalsata | fuori registro
ombra | Con ombra | rilievo
angoli | Solo angoli | fotografia
angoli-doppi | Solo angoli, doppi | losanghe
mirino | Crocini | segni di taglio
parentesi | Parentesi quadre | lati
graticcio | Angoli a graticcio | oriente quadri
deco | Angoli déco | ventaglio anni venti
liberty | Angoli liberty | curve floreale`,
});
