#!/usr/bin/env python3
"""Ricava app/materiali/segni.js dalle raccolte libere già sul computer. Niente rete.

  python3 strumenti/prepara-segni.py [--phosphor drawings.tsv]

Due fonti:
- Phosphor (MIT): una riga per disegno, colonna 3 = a filo, colonna 5 = pieno. Con * dopo il nome si prende quello a filo.
- caratteri: Noto Sans Symbols e Symbols 2 (OFL), DejaVu Sans, e quelli di app/caratteri (OFL).
Ogni segno è tagliato sull'inchiostro e portato a 100 unità sul lato lungo, con due decimali.
Per aggiungere un segno: una riga nell'elenco giusto, poi si rilancia lo script. I segni disegnati a mano stanno in app/js/ornati.js.
"""
import argparse, base64, glob, gzip, io, os, re, shutil, sys
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.transformPen import TransformPen
from fontTools.svgLib.path import parse_path

RADICE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
CARATTERI = {'N1': '/usr/share/fonts/truetype/noto/NotoSansSymbols-Regular.ttf', 'N2': '/usr/share/fonts/truetype/noto/NotoSansSymbols2-Regular.ttf', 'DejaVu': '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'}

# disegno Phosphor | nome | nome leggibile | parole chiave
PHOSPHOR = """
[natura]
mountains | montagne | Montagne | escursione ritiro natura
island | isola | Isola | mare vacanza
sun | sole | Sole | giorno estate mattino
sunhorizon | sole-nascente | Sole nascente | alba mattino oriente
moon | luna | Luna | notte sera
moonstars | notte | Notte | sera veglia stelle luna
tree | albero | Albero | bosco parco creato
treeevergreen | abete | Abete | bosco Natale montagna
treepalm | palmizio | Palmizio | oasi mare terra santa
leaf | foglia | Foglia | creato ecologia autunno
plant | germoglio | Germoglio | crescita vita primavera
pottedplant | vaso-pianta | Pianta in vaso | casa giardino
flower | fiore | Fiore | primavera giardino
flowerlotus | ninfea | Ninfea | acqua oriente
flowertulip | tulipano | Tulipano | primavera giardino
cactus | cactus | Cactus | deserto quaresima
grains | spighe | Spighe | grano raccolto pane
acorn | ghianda | Ghianda | bosco autunno
drop | goccia | Goccia | acqua battesimo sangue dono
waves* | onde | Onde | mare acqua
fire | fiamma | Fiamma | fuoco Pentecoste spirito
planet | pianeta | Pianeta | astronomia cosmo
cloud | nuvola | Nuvola | cielo tempo
cloudsun | sereno | Sole e nuvola | tempo variabile
cloudrain | pioggia | Pioggia | maltempo in caso di pioggia
snowflake* | neve | Neve | inverno freddo
wind | vento | Vento | aria spirito
rainbow | arcobaleno | Arcobaleno | cielo alleanza pace
lightning | fulmine | Fulmine | temporale energia
umbrella | ombrello | Ombrello | pioggia maltempo
thermometersimple | termometro | Termometro | temperatura febbre
[libri]
bookbookmark | volume | Volume | libro lettura biblioteca
bookopentext | libro-aperto | Libro aperto | lettura studio testo
books | libri | Libri | biblioteca scaffale
bookmarksimple | segnalibro | Segnalibro | lettura libro
pen | penna | Penna | scrivere firma
pennib | pennino | Pennino | scrivere lettera editoria
feather | piuma | Piuma | scrivere poesia leggero
article | articolo | Articolo | rivista saggio stampa
files | fogli | Fogli | documenti atti dispense
folderopen | cartella | Cartella | documenti archivio
archive | archivio | Archivio | scatola documenti
clipboardtext | modulo | Modulo | iscrizione questionario
listchecks | elenco | Elenco | programma cose da portare
signature* | firma | Firma | petizione contratto adesione
stamp | timbro | Timbro | segreteria ufficio visto
scroll | rotolo | Rotolo | pergamena decreto testo antico
[sapere]
graduationcap | tocco | Tocco accademico | laurea università studi
student | studente | Studente | scuola università corso
chalkboardteacher | lezione | Lezione | scuola maestro corso
chalkboardsimple | lavagna | Lavagna | scuola aula lezione
notebook | quaderno | Quaderno | appunti compiti scuola
pencilsimple | matita | Matita | scrivere disegno scuola
pencilruler | matita-righello | Matita e righello | disegno compiti
ruler | righello | Righello | misura geometria scuola
eraser | gomma | Gomma | cancellare scuola
exam | esame | Esame | prova voto compito
calculator | calcolatrice | Calcolatrice | conti matematica
flask | ampolla | Ampolla | chimica scienza esperimento
microscope | microscopio | Microscopio | scienza ricerca
atom* | atomo | Atomo | fisica scienza
brain | mente | Mente | psicologia pensiero filosofia
lightbulb | lampadina | Lampadina | idea proposta
puzzlepiece | tassello | Tassello | gioco insieme bambini
magnifyingglass | lente | Lente | ricerca studio indagine
eyeglasses | occhiali | Occhiali | lettura studio
translate* | traduzione | Traduzione | lingue greco latino
projectorscreen | telo | Telo di proiezione | film diapositive conferenza
presentationchart | presentazione | Presentazione | dati relazione conferenza
certificate | attestato | Attestato | corso diploma crediti
palette | tavolozza | Tavolozza | pittura mostra laboratorio
paintbrush | pennello | Pennello | pittura laboratorio
camera | fotocamera | Fotocamera | fotografia mostra
image | quadro | Immagine | fotografia mostra quadro
filmslate | ciak | Ciak | cinema film proiezione
filmstrip | pellicola | Pellicola | cinema film rassegna
masksad | maschera-triste | Maschera tragica | teatro dramma
maskhappy | maschera-lieta | Maschera comica | teatro commedia
stethoscope | stetoscopio | Stetoscopio | medico visita
heartbeat | battito | Battito | cardiologia salute
firstaidkit | pronto-soccorso | Pronto soccorso | cura cassetta medica
bandaids | cerotti | Cerotti | ferita cura
pill | pastiglia | Pastiglia | farmaco cura
tooth | dente | Dente | dentista
[musica]
musicnote | nota | Nota | canto musica
musicnotes | note | Note | canto coro musica
pianokeys | tastiera | Tastiera | pianoforte organo concerto
guitar | chitarra | Chitarra | canto giovani
metronome | metronomo | Metronomo | tempo studio musica
microphone | microfono | Microfono | voce registrazione canto
headphones | cuffie | Cuffie | ascolto audio
vinylrecord | disco | Disco | musica ascolto
speakerhigh | altoparlante | Altoparlante | audio suono
waveform* | onda-sonora | Onda sonora | audio voce registrazione
[luoghi]
house | casa | Casa | abitazione famiglia indirizzo
church | chiesetta | Chiesa | parrocchia luogo messa
synagogue | sinagoga | Sinagoga | ebraismo dialogo tempio
mosque | moschea | Moschea | islam dialogo
building | palazzo | Palazzo | edificio sede ufficio
buildings | palazzi | Palazzi | quartiere sede uffici
city | citta | Città | quartiere case periferia
hospital | ospedale | Ospedale | malati cura visita
bank | museo | Museo | istituzione tempio colonne accademia
barn | fienile | Fienile | campagna stalla presepe
farm | cascina | Cascina | campagna agriturismo
storefront | bottega | Bottega | negozio mercato banco
castleturret | torrione | Torre | castello rocca visita
door | porta | Porta | ingresso accoglienza
dooropen | porta-aperta | Porta aperta | ingresso giornata aperta accoglienza
park | parco | Parco | giardino panchina albero
mappin | segnaposto | Segnaposto | luogo indirizzo dove
mappinarea | segnaposto-zona | Segnaposto con zona | luogo ritrovo dove
signpost | indicazioni | Cartello di indicazione | strada sentiero direzione
globe | globo | Globo | mondo missione lingue sito
globehemisphereeast | terra | Terra | mondo missione pianeta
globestand | mappamondo | Mappamondo | geografia scuola mondo
flag | bandiera | Bandiera | tappa arrivo nazione
stairs* | scala | Scala | gradini salita
lettercirclep | parcheggio | Parcheggio | auto sosta
wheelchair | sedia-rotelle | Sedia a rotelle | accessibile disabili
wheelchairmotion | accessibile | Accessibile | disabili ingresso senza gradini
elevator | ascensore | Ascensore | piano salire accesso
toilet | bagno | Bagno | servizi igienici
earslash* | sordita | Sordità | udito lingua dei segni
[tempo]
clock | orologio | Orologio | ora orario quando
alarm | sveglia | Sveglia | ora mattino orario
timer | cronometro | Cronometro | durata tempo
watch | orologio-polso | Orologio da polso | ora orario
calendarblank | calendario | Calendario | data giorno quando
calendardots | calendario-mese | Calendario del mese | date programma mese
calendarcheck | data-fissata | Data fissata | appuntamento iscrizione conferma
calendarstar | festa | Giorno di festa | data solennità ricorrenza
bell | campanella | Campanella | avviso scuola richiamo
bellringing | campanella-suona | Campanella che suona | avviso richiamo scuola
[contatti]
phone | telefono | Telefono | chiamare numero contatto
phonecall | chiamata | Chiamata | telefono contatto ascolto
devicemobile | cellulare | Cellulare | telefono messaggio contatto
envelope | busta | Busta | posta lettera email invito
envelopeopen | lettera-aperta | Lettera aperta | posta invito email
paperplanetilt | aeroplanino | Aeroplanino di carta | inviare messaggio posta
mailbox | cassetta-posta | Cassetta della posta | lettere recapito
at | chiocciola | Chiocciola | email indirizzo posta
chatcircle | fumetto | Fumetto | parola messaggio dialogo
chatcircletext | messaggio | Messaggio | scrivere testo contatto
chatscircle | dialogo | Dialogo | conversazione incontro dibattito
megaphone | megafono | Megafono | annuncio avviso raduno
identificationcard | tesserino | Tesserino | iscrizione tessera nome
addressbook | rubrica | Rubrica | contatti segreteria indirizzi
link* | collegamento | Collegamento | sito indirizzo catena
wifihigh* | wifi | Wi-Fi | rete internet
printer | stampante | Stampante | stampa copie tipografia
laptop | portatile | Computer portatile | lavoro online corso
monitor | schermo | Schermo | computer online diretta
videocamera | videocamera | Videocamera | ripresa diretta filmato
broadcast | diretta | Diretta | trasmissione radio segnale
radio | radio | Radio | ascolto trasmissione
television | televisore | Televisore | trasmissione diretta
newspaper | giornale | Giornale | notizie stampa bollettino
pushpin | puntina | Puntina | avviso bacheca appunto
[viaggio]
tent | tenda | Tenda | campo scout campeggio
maptrifold | mappa | Mappa | cartina itinerario
compass | bussola | Bussola | orientamento cammino direzione
roadhorizon | strada | Strada | cammino viaggio
path | percorso | Percorso | itinerario tappe cammino
airplane | aereo | Aereo | volo viaggio partenza
train | treno | Treno | stazione viaggio
bus | pullman | Pullman | autobus gita pellegrinaggio
car | automobile | Automobile | strada passaggio
van | furgone | Furgone | trasporto raccolta
bicycle | bicicletta | Bicicletta | gita strada
boat | traghetto | Nave | mare crociera viaggio
sailboat | vela | Barca a vela | mare vento
tram | tram | Tram | città trasporto
subway | metropolitana | Metropolitana | città trasporto
backpack | zaino | Zaino | cammino scuola scout
suitcaserolling | trolley | Valigia con ruote | viaggio partenza bagaglio
boot | scarpone | Scarpone | escursione montagna cammino
footprints | orme | Orme | cammino passi pellegrinaggio
personsimplewalk | cammino | Persona che cammina | a piedi pellegrinaggio
personsimplehike | pellegrino | Pellegrino | cammino escursione bastone
campfire | falo | Falò | campo fuoco scout
binoculars | binocolo | Binocolo | osservare natura
ticket | biglietto | Biglietto | ingresso posto teatro
lifebuoy | salvagente | Salvagente | aiuto soccorso mare
ambulance | ambulanza | Ambulanza | soccorso malati
[cibo]
forkknife | posate | Posate | pranzo cena mensa ristoro
bowlfood | ciotola | Ciotola | cibo mensa pranzo
bowlsteam | minestra | Minestra calda | mensa cena zuppa
cookingpot | pentola | Pentola | cucina mensa
chefhat | cappello-cuoco | Cappello da cuoco | cucina corso pranzo
bread | pane | Pane | forno mensa colazione
cheese | formaggio | Formaggio | degustazione cibo
egg | uovo | Uovo | Pasqua cibo
carrot | carota | Carota | orto verdura
orangeslice | spicchio | Spicchio d’arancia | frutta agrumi
cherries | ciliegie | Ciliegie | frutta estate
pizza | pizza | Pizza | cena serata giovani
cookie | biscotto | Biscotto | merenda dolci
cake | torta | Torta | compleanno festa dolci
icecream | gelato | Gelato | estate merenda
coffee | caffe | Caffè | pausa colazione bar
teabag | te | Tè | pausa merenda
wine | vino | Bicchiere di vino | degustazione cena
beerstein | boccale | Boccale | festa birra
cheers | brindisi | Brindisi | festa auguri rinfresco
picnictable* | tavolo-aperto | Tavolo all’aperto | scampagnata merenda
[casa]
bed | letto | Letto | alloggio notte ospitalità
babycarriage | passeggino | Passeggino | bambini famiglia
key | chiave | Chiave | casa accesso
lock | lucchetto | Lucchetto | chiuso riservato
lamp | lume | Lume | lampada lettura casa
lamppendant | lampadario | Lampada a sospensione | luce tavola casa
armchair | poltrona | Poltrona | salotto ascolto
chair | sedia | Sedia | posto posti sala
broom | scopa | Scopa | pulizie volontari
coathanger | gruccia | Gruccia | vestiti raccolta
tshirt | maglietta | Maglietta | vestiti raccolta squadra
sock | calza | Calza | vestiti befana
basket | cesta | Cesta | raccolta spesa
shoppingbag | sporta | Sporta | spesa mercatino
package | pacco | Pacco | raccolta alimenti spedizione
gift | dono | Dono | regalo Natale
briefcase | borsa-lavoro | Borsa da lavoro | ufficio professione
gavel | martelletto | Martelletto | tribunale diritto asta
hammer | martello | Martello | lavoro artigiano
wrench | chiave-inglese | Chiave inglese | riparazioni officina
gear | ingranaggio | Ingranaggio | tecnica officina
hardhat | casco | Casco | cantiere lavori
shovel | vanga | Vanga | orto giardino lavori
scissors | forbici | Forbici | sartoria taglio
needle | ago | Ago | cucito sartoria
yarn | gomitolo | Gomitolo | maglia cucito
coins | monete | Monete | offerte quota
piggybank | salvadanaio | Salvadanaio | risparmio offerta
receipt | scontrino | Ricevuta | quota pagamento fattura
balloon | palloncino | Palloncino | festa bambini
[gesti]
user | persona | Persona | relatore iscritto
users | persone | Due persone | coppia incontro
usersthree | gruppo | Gruppo | comunità assemblea insieme
ear* | orecchio | Orecchio | ascolto udito
eye | occhio | Occhio | vista sguardo visita
baby | neonato | Neonato | bambini battesimo famiglia
personarmsspread | accoglienza | Persona a braccia aperte | accoglienza gioia
heart | cuore | Cuore | amore carità
handheart | mano-cuore | Mano col cuore | carità dono volontari
handshake | stretta-mano | Stretta di mano | accordo incontro pace
handcoins | offerta | Offerta | colletta donazione monete
handpalm | mano-aperta | Mano aperta | alt saluto giuramento
handwaving | saluto | Saluto | ciao benvenuto
handsclapping | applauso | Applauso | concerto festa
thumbsup | pollice | Pollice in su | sì adesione
smiley | sorriso | Sorriso | gioia bambini
soccerball | pallone | Pallone | torneo oratorio sport
[animali]
bird | uccellino | Uccellino | cielo creato canto
fish | pesce-intero | Pesce | mare tavola venerdì
dog | cane | Cane | fedeltà animale
cat | gatto | Gatto | animale casa
cow | bue | Bue | animale presepe campagna
rabbit | coniglio | Coniglio | animale campagna
butterfly | farfalla | Farfalla | primavera rinascita
pawprint | zampa | Zampa | animali benedizione
[segni]
info | informazioni | Informazioni | avviso segreteria
question | domanda | Domanda | dubbio aiuto risposta
cigaretteslash | vietato-fumare | Vietato fumare | divieto
prohibit | divieto | Divieto | vietato chiuso
warning | attenzione | Attenzione | avviso pericolo
checkcircle | confermato | Confermato | sì fatto valido
xcircle | annullato | Annullato | no chiuso sospeso
crown | corona | Corona | re regalità
crowncross | corona-croce | Corona con croce | re regalità
trophy | coppa | Coppa | torneo premio gara
medal | medaglia | Medaglia | premio merito
target | bersaglio | Bersaglio | obiettivo scopo
infinity* | infinito | Infinito | eternità matematica
[frecce]
signin | ingresso | Ingresso | entrata porta
signout | uscita | Uscita | porta
arrowright | freccia-destra | Freccia a destra | direzione avanti
arrowleft | freccia-sinistra | Freccia a sinistra | direzione indietro
arrowup | freccia-su | Freccia in su | direzione
arrowdown | freccia-giu | Freccia in giù | direzione
arrowbenddownright | freccia-svolta | Freccia che svolta | direzione
arrowuupleft | freccia-ritorno | Freccia di ritorno | indietro risposta
arrowsclockwise | ciclo | Ciclo | ripetere ogni settimana
arrowfatright | freccia-larga | Freccia larga | direzione
arrowcircleright | freccia-tonda | Freccia nel cerchio | direzione avanti
[forme]
confetti | scoppio | Coriandoli | festa carnevale
sparkle | scintilla | Scintilla | novità luce
"""

# carattere codice | nome | nome leggibile | parole chiave
GLIFI = """
[croci]
N1 2625 | croce-ansata | Croce ansata | copta Egitto vita
cardo-r 2629 | croce-potente | Croce potenziata | croce Terra Santa
N1 2670 | croce-siriaca | Croce siriaca | oriente Siria
N1 2671 | croce-siriaca-ornata | Croce siriaca orientale | oriente Siria Assiria
N2 2719 | croce-contorno | Croce greca a contorno | cornice doppia
N2 271b | croce-aperta | Croce a centro aperto | bracci
N2 271c | croce-scacchi | Croce a cinque quadri | scacchi tessere
N2 2722 | croce-gocce | Croce a gocce | petali lievi
N2 2723 | croce-globi | Croce con globi | petali perle
N2 2724 | croce-petali | Croce a petali | fiore quattro
N2 2725 | croce-fiorita | Croce fiorita | trifogli
N1 1f546 | croce-vuota | Croce latina a filo | contorno
N1 271e | croce-ombra | Croce con ombra | rilievo
N1 271f | croce-bordo | Croce nella croce | contorno doppia
N2 1f542 | croce-pomata | Croce pomata | globi
N2 1f540 | croce-cerchio | Croce nel cerchio | tipico consacrazione festa
N2 1f541 | croce-mezzotondo | Croce sul mezzo cerchio | tipico festa
N1 26e8 | scudo-croce | Scudo con croce | ordine cavalieri
cardo-r 2020 | obelo | Obelo | nota morto croce filologia
cardo-r 2021 | obelo-doppio | Obelo doppio | nota richiamo filologia
fell-r e01c | croce-stampa | Croce da stampa antica | patente torchio messale
cardo-r 2627 | monogramma | Monogramma di Cristo | chi rho cristogramma
[liturgia]
N1 26ad | fedi | Fedi intrecciate | matrimonio nozze anelli
[natura]
N2 2618 | trifoglio | Trifoglio | Trinità Patrizio
DejaVu 273f | fiore-cinque | Fiore a cinque petali | rosetta
DejaVu 2740 | fiore-cinque-filo | Fiore a cinque petali, a filo | rosetta
N2 2741 | fiore-otto | Fiore a otto petali | rosetta margherita
N2 273e | fiore-sei | Fiore a sei petali | rosetta
N2 2743 | girandola | Fiore a girandola | rosetta petali
N2 2744 | fiocco-neve | Fiocco di neve | inverno Natale
N2 2746 | cristallo-neve | Cristallo di neve | inverno Natale
N2 2604 | cometa | Cometa | Natale stella coda
N1 263d | falce-luna | Falce di luna | notte mese
N2 263c | sole-raggi | Sole a raggi | giorno luce
[libri]
N2 270d | mano-scrive | Mano che scrive | penna lettera firma
N2 1f58b | stilografica | Stilografica | penna scrivere firma
N2 270f | matita-lato | Matita distesa | scrivere disegno
[sapere]
N1 2695 | esculapio | Bastone di Esculapio | medico medicina
N1 1f54f | coppa-igea | Coppa di Igea | farmacia farmacista
[musica]
N1 266d | bemolle | Bemolle | alterazione canto
N1 266e | bequadro | Bequadro | alterazione canto
N1 266f | diesis | Diesis | alterazione canto
N1 2669 | semiminima | Semiminima | nota figura
N1 266c | semicrome | Semicrome | note figura
[luoghi]
N1 26f2 | fontana | Fontana | acqua piazza
[tempo]
N2 1f570 | orologio-camino | Orologio da camino | ora casa antico
[viaggio]
N1 2638 | timone | Timone | nave guida
[casa]
N2 1f5dd | chiave-antica | Chiave antica | serratura casa Pietro
N2 1f6ce | campanello | Campanello da banco | accoglienza portineria albergo
N2 2702 | forbici-taglio | Forbici per la linea di taglio | tagliando ritagliare
[gesti]
fell-i 261c | mano-antica-sinistra | Mano antica a sinistra | indice torchio avviso
fell-r 261e | mano-antica-destra | Mano antica a destra | indice torchio avviso
garamond-r 261c | manicula-sinistra | Manicula a sinistra | indice nota
garamond-r 261e | manicula-destra | Manicula a destra | indice nota
garamond-r 261d | mano-in-alto | Mano che indica in alto | indice nota
cormorant-r 261c | mano-polsino-sinistra | Mano col polsino a sinistra | indice avviso manifesto
cormorant-r 261e | mano-polsino-destra | Mano col polsino a destra | indice avviso manifesto
N2 261a | mano-piena-sinistra | Mano piena a sinistra | indice avviso
N2 261b | mano-piena-destra | Mano piena a destra | indice avviso
N2 261f | mano-in-basso | Mano che indica in basso | indice avviso
garamond-r 270b | mano-levata | Mano levata | saluto giuramento
[animali]
N2 1f54a | colomba-ulivo | Colomba con l’ulivo | pace Noè spirito
[segni]
N1 2721 | stella-davide | Stella di Davide | ebraismo dialogo
N1 262a | mezzaluna-stella | Mezzaluna e stella | islam dialogo
cardo-r 2e0e | coronide | Coronide | fine canto papiro greco filologia
N2 1f670 | et | Et calligrafico | e commerciale congiunzione
garamond-r 26 | e-commerciale | E commerciale | et congiunzione
baskerville-i 26 | e-baskerville | E commerciale rotonda | et Baskerville congiunzione
alegreya-i 26 | e-alegreya | E commerciale vivace | et congiunzione
garamond-r a7 | paragrafo | Segno di paragrafo | sezione articolo legge
garamond-r b6 | capoverso | Capoverso | piede di mosca
N2 2761 | capoverso-ricciolo | Capoverso con ricciolo | piede di mosca
N2 1f676 | virgolette-aperte | Virgolette aperte | citazione
N2 1f677 | virgolette-chiuse | Virgolette chiuse | citazione
N2 1f679 | punto-esclarrogativo | Punto esclarrogativo | domanda stupore interrobang
N2 2762 | esclamativo-ornato | Esclamativo ornato | attenzione
N2 2763 | esclamativo-cuore | Esclamativo a cuore | attenzione amore
N2 2713 | visto-mano | Visto a mano | sì fatto spunta
N2 2717 | crocetta-mano | Crocetta a mano | no scelta voto
N2 2610 | casella | Casella vuota | modulo scelta
N2 2611 | casella-segnata | Casella segnata | modulo scelta fatto
[fregi]
garamond-r 2766 | edera | Foglia d’edera | hedera fiorone fine
garamond-r 2767 | edera-destra | Foglia d’edera a destra | hedera fiorone
garamond-r 2619 | edera-sinistra | Foglia d’edera a sinistra | hedera fiorone
garamond-r e001 | edera-tralcio-sinistra | Edera col tralcio, a sinistra | fiorone viticcio
garamond-r e002 | edera-tralcio-destra | Edera col tralcio, a destra | fiorone viticcio
cardo-r 2766 | foglia-rampicante | Foglia rampicante | hedera fiorone
cardo-r 2767 | foglia-rampicante-lato | Foglia rampicante di lato | hedera fiorone
fell-i e047 | edera-antica | Edera da stampa antica | hedera torchio
N2 2766 | cuore-fiorito | Cuore fiorito | fiorone foglia
N2 2767 | cuore-fiorito-lato | Cuore fiorito di lato | fiorone foglia
DejaVu 2766 | fiorone-pieno | Fiorone pieno | foglia hedera
N2 1f3f5 | rosetta | Rosetta | araldica fiore tondo
N2 1f3f6 | rosetta-piena | Rosetta piena | araldica fiore tondo
N1 269c | giglio-filo | Giglio a filo | Firenze araldica
N2 2756 | quattro-losanghe | Quattro losanghe | fregio punto
N2 1f668 | intreccio | Intreccio a petali | nodo quadro
N2 1f669 | intreccio-pieno | Intreccio a petali, pieno | nodo quadro
N2 1f66a | petali-quadro | Quattro petali | quadro nodo
N2 1f66b | petali-quadro-pieno | Quattro petali, pieno | quadro nodo
N2 1f650 | voluta-angolo | Voluta d’angolo | ricciolo svolazzo
N2 1f652 | voluta-angolo-specchio | Voluta d’angolo, a specchio | ricciolo svolazzo
N2 1f658 | svolazzo-sinistra | Svolazzo a sinistra | calligrafia ricciolo
N2 1f65a | svolazzo-destra | Svolazzo a destra | calligrafia ricciolo
N2 1f65c | svolazzo-pieno-sinistra | Svolazzo pieno a sinistra | calligrafia ricciolo
N2 1f65e | svolazzo-pieno-destra | Svolazzo pieno a destra | calligrafia ricciolo
N2 1f660 | girale-sinistra | Girale a sinistra | foglia tralcio ricciolo
N2 1f662 | girale-destra | Girale a destra | foglia tralcio ricciolo
cardo-r 2e2d | cinque-punti | Cinque punti | quinconce segno di stacco
cardo-r 2e2a | tre-punti | Tre punti | stacco segno
[frecce]
N2 27b3 | freccia-impennata | Freccia impennata | dardo arco
N2 27b5 | freccia-piume | Freccia con le piume | dardo arco
N2 27b8 | freccia-piume-piene | Freccia con le piume piene | dardo arco
N2 27ba | freccia-goccia | Freccia a goccia | direzione fregio
N2 27bb | freccia-foglia | Freccia a foglia | direzione fregio
N2 27a4 | freccia-punta | Punta di freccia | direzione elenco
N2 27a2 | freccia-punta-filo | Punta di freccia luce e ombra | direzione elenco
N2 27a6 | freccia-curva-destra | Freccia curva verso destra | direzione svolta
N2 279b | freccia-sottile | Freccia sottile | direzione
N2 27a0 | freccia-scia | Freccia con la scia | direzione veloce
N2 27b2 | freccia-tondo | Freccia nel tondo | direzione
N2 27be | freccia-doppio-filo | Freccia a doppio filo | direzione
N2 27ad | freccia-ombra | Freccia con ombra | direzione rilievo
N2 2b5a | freccia-uncino | Freccia a uncino | svolta ritorno mano
[forme]
N2 273b | asterisco-gocce | Asterisco a gocce | rosetta
N2 273d | asterisco-fuso | Asterisco a fusi | rosetta
N2 274b | asterisco-otto | Asterisco a otto gocce | rosetta
N2 2748 | rosetta-otto | Rosetta a otto punte | scintilla
N2 2749 | rosetta-globi | Rosetta con globi | perle
N2 2747 | rosetta-raggi | Rosetta a raggi | scintilla
N2 2731 | asterisco | Asterisco | nota richiamo
N2 2733 | asterisco-fine | Asterisco sottile | nota richiamo
N2 2606 | stella-vuota | Stella a filo | cinque punte
N2 272a | stella-tonda | Stella nel cerchio | cinque punte bollo
N2 272d | stella-doppia | Stella doppia | cinque punte contorno
N2 272f | stella-taglio | Stella sfaccettata | cinque punte rilievo
N2 2730 | stella-ombra | Stella con ombra | cinque punte rilievo
N2 2726 | stella-quattro | Stella a quattro punte | scintilla
N2 2727 | stella-quattro-filo | Stella a quattro punte, a filo | scintilla
N2 1f7c7 | stella-quattro-taglio | Stella a quattro punte sfaccettata | rosa dei venti
DejaVu 2735 | stella-otto-taglio | Stella a otto punte sfaccettata | rosa dei venti
N2 1f7d4 | stella-dodici-taglio | Stella a dodici punte sfaccettata | rosa dei venti
N2 2739 | stella-dodici | Stella a dodici punte | scoppio bollo
N2 1f7cc | stella-sei | Stella a sei punte | esagramma
N2 1f7d3 | bollo | Bollo dentato | prezzo novità sigillo
N2 273a | stella-raggi | Stella a raggi | scoppio sole
N2 2742 | stella-cerchio-otto | Stella a otto punte nel cerchio | rosone
N2 265a | scacco-re | Re degli scacchi | gioco strategia
N2 265b | scacco-regina | Regina degli scacchi | gioco strategia
N2 265c | scacco-torre | Torre degli scacchi | gioco strategia
N2 265d | scacco-alfiere | Alfiere degli scacchi | gioco strategia vescovo
N2 265e | scacco-cavallo | Cavallo degli scacchi | gioco strategia
N2 265f | scacco-pedone | Pedone degli scacchi | gioco strategia
"""


def righe(testo):
    cat = ''
    for r in testo.strip().splitlines():
        if r[0] == '[':
            cat = r.strip('[]')
            continue
        fonte, nome, leggibile, chiavi = [q.strip() for q in r.split(' | ')]
        yield fonte, nome, leggibile, cat, chiavi


NUM = re.compile(r'[a-zA-Z]|-?(?:\d*\.\d+|\d+\.?)(?:e-?\d+)?')
QUANTI = dict(M=2, L=2, H=1, V=1, C=6, S=4, Q=4, A=7, Z=0)


def assoluto(d):
    """tracciato SVG -> [(comando maiuscolo, valori assoluti)]"""
    tk, o, i, x, y, sx, sy, c = NUM.findall(d), [], 0, 0, 0, 0, 0, ''
    while i < len(tk):
        if tk[i].isalpha():
            c = tk[i]
            i += 1
        C, rel = c.upper(), c.islower()
        n = QUANTI[C]
        v = [float(q) for q in tk[i:i + n]]
        i += n
        if C == 'Z':
            o.append(('Z', []))
            x, y = sx, sy
            continue
        if rel:
            if C == 'H': v[0] += x
            elif C == 'V': v[0] += y
            elif C == 'A': v[5] += x; v[6] += y
            else: v = [q + (y if j % 2 else x) for j, q in enumerate(v)]
        if C == 'H': x = v[0]
        elif C == 'V': y = v[0]
        else: x, y = v[-2:]
        if C == 'M':
            sx, sy = x, y
            c = 'l' if rel else 'L'
        o.append((C, v))
    return o


def cifra(v):
    v = round(v, 2)
    s = ('%.2f' % v).rstrip('0').rstrip('.')
    s = s.replace('0.', '.', 1) if re.match(r'-?0\.', s) else s
    return '0' if s in ('-0', '', '-') else s


def scrivi(P, k, ox, oy):
    """comandi relativi, corretti a ogni passo: l'arrotondamento non si accumula"""
    o, x, y, sx, sy = '', 0, 0, 0, 0
    for C, v in P:
        if C == 'Z':
            o += 'z'
            x, y = sx, sy
            continue
        if C == 'A':
            e, f = (v[5] - ox) * k, (v[6] - oy) * k
            r = [v[0] * k, v[1] * k, v[2], v[3], v[4], e - x, f - y]
        elif C == 'H': r = [(v[0] - ox) * k - x]
        elif C == 'V': r = [(v[0] - oy) * k - y]
        else: r = [((q - oy) * k - y) if j % 2 else ((q - ox) * k - x) for j, q in enumerate(v)]
        s = [cifra(q) for q in r]
        if C == 'M':
            x, y = round((v[0] - ox) * k, 2), round((v[1] - oy) * k, 2)
            sx, sy = x, y
            o += 'M' + unisci([cifra(x), cifra(y)])
            continue
        if C == 'H': x += float(s[0])
        elif C == 'V': y += float(s[0])
        else: x += float(s[-2]); y += float(s[-1])
        o += C.lower() + unisci(s)
    return o


def unisci(s):
    o = s[0]
    for q in s[1:]:
        o += q if q[0] == '-' else ' ' + q
    return o


def riquadro(d):
    b = BoundsPen(None)
    parse_path(d, b)
    return b.bounds


# segni con contorni che si sovrappongono: la regola pari-dispari li bucherebbe, quindi ogni contorno esterno coi suoi fori diventa un pezzo a parte
SOVRAPPOSTI = {'mano-polsino-sinistra', 'mano-polsino-destra'}


def pezzi(P):
    contorni = []
    for c in P:
        if c[0] == 'M': contorni.append([])
        contorni[-1].append(c)
    punti = []
    for K in contorni:
        q = []
        for C, v in K:
            if C == 'H': q.append((v[0], q[-1][1]))
            elif C == 'V': q.append((q[-1][0], v[0]))
            elif C != 'Z': q += list(zip(v[::2], v[1::2]))[0 if C in 'ML' else -1:]
        punti.append(q)
    area = [sum(a[0] * b[1] - b[0] * a[1] for a, b in zip(q, q[1:] + q[:1])) for q in punti]
    verso = 1 if max(area, key=abs) > 0 else -1
    fuori = sorted((i for i, a in enumerate(area) if a * verso > 0), key=lambda i: abs(area[i]))

    def dentro(p, q):
        r = False
        for a, b in zip(q, q[1:] + q[:1]):
            if (a[1] > p[1]) != (b[1] > p[1]) and p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0]: r = not r
        return r
    gruppi = {i: [contorni[i]] for i in fuori}
    for i, a in enumerate(area):
        if a * verso <= 0: gruppi[next((j for j in fuori if dentro(punti[i][0], punti[j])), fuori[-1])].append(contorni[i])
    return [[c for K in g for c in K] for g in gruppi.values()]


def carattere(nome):
    if nome in CARATTERI:
        return TTFont(CARATTERI[nome])
    b = re.search(r'["\']([A-Za-z0-9+/=]{1000,})["\']', open(os.path.join(RADICE, 'app/caratteri', nome + '.js')).read()).group(1)
    return TTFont(io.BytesIO(gzip.decompress(base64.b64decode(b))))


def main():
    a = argparse.ArgumentParser()
    a.add_argument('--phosphor', default='')
    tsv = a.parse_args().phosphor
    if not tsv: sys.exit('manca la raccolta Phosphor: --phosphor drawings.tsv')
    disegni, fuori, visti = {r[0]: r for r in (l.rstrip('\n').split('\t') for l in open(tsv))}, [], set()

    def aggiungi(nome, leggibile, cat, chiavi, d):
        if nome in visti: sys.exit('nome doppio: ' + nome)
        visti.add(nome)
        x0, y0, x1, y1 = riquadro(d)
        k = 100 / max(x1 - x0, y1 - y0)
        P = assoluto(d)
        tratti = ', '.join("[1, '%s']" % scrivi(t, k, x0, y0) for t in (pezzi(P) if nome in SOVRAPPOSTI else [P]))
        q = lambda s: "'" + s.replace("'", "\\'") + "'"
        fuori.append('SEGNO(%s, { n: %s, c: %s, k: %s, w: %s, h: %s, p: [%s] });' % (q(nome), q(leggibile), q(cat), q(chiavi), cifra((x1 - x0) * k), cifra((y1 - y0) * k), tratti))

    fuori.append('/* pittogrammi: Phosphor Icons, licenza MIT (materiali/licenze/phosphor-MIT.txt) */')
    for fonte, *r in righe(PHOSPHOR):
        aggiungi(*r, disegni[fonte.rstrip('*')][2 if fonte.endswith('*') else 4])
    np = len(visti)
    fuori.append('/* segni tipografici: Noto Sans Symbols e Symbols 2, DejaVu Sans e i caratteri di Ciclostile (materiali/licenze/, caratteri/licenze/) */')
    aperti = {}
    for fonte, *r in righe(GLIFI):
        f, cod = fonte.split()
        if f not in aperti:
            F = carattere(f)
            aperti[f] = (F.getBestCmap(), F.getGlyphSet())
        mappa, glifi = aperti[f]
        pen = SVGPathPen(glifi, ntos=lambda v: repr(round(v, 3)))
        glifi[mappa[int(cod, 16)]].draw(TransformPen(pen, (1, 0, 0, -1, 0, 0)))
        aggiungi(*r, pen.getCommands())
    testo = "/* Ciclostile · segni: generato da strumenti/prepara-segni.py, da non toccare a mano */\n'use strict';\n" + '\n'.join(fuori) + '\n'
    os.makedirs(os.path.join(RADICE, 'app/materiali/licenze'), exist_ok=True)
    open(os.path.join(RADICE, 'app/materiali/segni.js'), 'w', encoding='utf-8').write(testo)
    lic = os.path.join(os.path.dirname(tsv), 'LICENSE')
    if os.path.exists(lic): shutil.copyfile(lic, os.path.join(RADICE, 'app/materiali/licenze/phosphor-MIT.txt'))
    print('%d pittogrammi, %d segni tipografici, %d KB' % (np, len(visti) - np, len(testo.encode()) >> 10))


main()
