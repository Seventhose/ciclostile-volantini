# La ricetta

Una ricetta è un file JSON con l'elenco dei passi per disegnare il volantino. Misure in **millimetri**, con y che cresce verso il basso. Corpi in **punti**. L'app la apre con «Apri un lavoro», e la esporta in tutti i formati.

```json
{
 "id": "ca-05",
 "nome": "Doposcuola, il quaderno",
 "area": "ca",
 "idea": "Il volantino è una pagina di quaderno a righe con il margine rosso, perché ai volontari si chiede di stare accanto ai compiti",
 "formato": "A5",
 "colori": { "carta": "#fbfaf4", "nero": "#1d2b4a", "rosso": "#c2372b", "righe": "#a9c1d6" },
 "passi": [
  ["fondo", "carta"],
  ["liv", "Quaderno"],
  ["motivo", "righe", -3, 30, 154, 184, 8, { "f": "righe", "sp": 0.25 }],
  ["l", 30, -3, 30, 213, { "s": "rosso", "sp": 0.4 }],
  ["liv", "Testi"],
  ["t", 36, 45.9, 100, "Un’ora\ndi compiti", { "f": "fraunces", "v": "b", "c": 46, "il": 45.35, "n": "Titolo" }],
  ["t", 36, 86.1, 100, "Cerchiamo venti volontari per il doposcuola\ndelle elementari. Non serve essere maestri,\nserve avere pazienza.", { "f": "alegreya", "c": 14, "il": 22.68 }],
  ["t", 36, 117.9, 100, "*Martedì e giovedì, dalle 16 alle 18*\ndal 5 ottobre 2027 al 3 giugno 2028", { "f": "alegreya", "c": 15, "il": 22.68, "n": "Data" }],
  ["t", 36, 142.1, 100, "Oratorio di San Martino\nvicolo San Martino 1, Castelmora", { "f": "alegreya", "c": 14, "il": 22.68, "n": "Luogo" }],
  ["t", 36, 165.9, 100, "Si comincia con una riunione\nvenerdì 1 ottobre 2027, ore 18.30", { "f": "alegreya", "v": "i", "c": 15, "il": 22.68, "col": "rosso" }],
  ["t", 36, 190.1, 100, "Per dire di sì: Teresa, 000 000 0000", { "f": "alegreya", "c": 14, "n": "Contatto" }]
 ]
}
```

Questa ricetta è in [esempio.json](esempio.json).

## Campi

| Campo | Serve | Che cosa contiene |
|---|---|---|
| `id` | sì | sigla dell'area e numero: `fi-14` |
| `nome` | sì | nome breve |
| `area` | sì | una sigla: `vo` Cattolico, rito antico, `or` Ortodosso, `ec` Ecumenico, `fi` Filosofia, `te` Teologia, `at` Accademico teologico, `af` Accademico filosofico, `co` Convegni, `cs` Centro studi, `pr` Professionali, `mu` Musica sacra, `ed` Libri ed editoria, `pe` Pellegrinaggi, `ca` Carità, `ct` Catechesi, `mo` Mostre e musei, `ri` Ritiri, `la` Lingue antiche, `st` Stampati coordinati, `so` Post e storie |
| `idea` | sì | una frase: perché il foglio ha questa forma |
| `formato` | sì | `A6` 105×148, `A6o` 148×105, `A5` 148×210, `A5o` 210×148, `A4` 210×297, `A4o` 297×210, `DL` 99×210, `DLo` 210×99, `Q` 148×148, `A3` 297×420, `SB` 55×200, `BV` 85×55, `TE` 55×85, `PI` 297×210, `RU` 85×200, `PQ` 108×108, `PV` 108×135, `ST` 108×192 |
| `colori` | sì | nome → #rrggbb. `carta` è obbligatorio; `nero` è il colore dei testi senza `col` |
| `anno` | no | anno delle date senza anno (di serie 2027) |
| `passi` | sì | elenco dei comandi, disegnati in ordine |

## Livelli

Usa `["liv", "Nome"]` prima di ogni gruppo: diventa un livello in Photoshop, InDesign, PDF, e un gruppo in PowerPoint. I testi vanno nel livello `Testi`, che sta sempre sopra. Ordine tipico: Fondo, Campo, Immagine, Filetti, Testi.

## Comandi

| Comando | Argomenti | Opzioni |
|---|---|---|
| `fondo` | colore | copre il foglio e l'abbondanza |
| `liv` | nome | apre o riprende un livello |
| `r` | x, y, largo, alto | `f` riempimento, `s` filo, `sp` spessore in mm, `n` nome |
| `l` | x1, y1, x2, y2 | `s`, `sp` (di serie 0,25) |
| `e` | centro x, centro y, raggio | `ry` secondo raggio, `f`, `s`, `sp` |
| `d` | tracciato SVG (M L H V C S Q A Z) | `f`, `s`, `sp`, `x`, `y`, `sx` scala, `rot`, `tondo` |
| `fig` | nome, x, y, larghezza | `al:"c"` centra su x, `hmax` altezza massima, `f` `f2` `f3` colori, `tipo`, `rot` |
| `img` | icona, x, y, largo, alto | `maschera` tracciato in mm sul foglio (arco e cerchio pronti in [4-pezzi.md](4-pezzi.md), 1 e 2); l'icona riempie il riquadro e si taglia ai lati |
| `banda` | tipo, x, y, lunghezza, altezza | `f`, `f2`, `f3` |
| `bordo` | tipo, x, y, largo, alto, spessore | come `banda`, gira attorno al foglio |
| `motivo` | tipo, x, y, largo, alto, passo | `f`, `f2`, `sp` |
| `cornice` | tipo, x, y, largo, alto | `s`, `sp`, `sp2`, `gap` distanza, `r` angolo |
| `t` | x, y, largo, testo | vedi sotto |
| `righe` | x, y, largo, [[testo, opzioni], …], opzioni comuni, vuoto | ogni riga riempie la larghezza |
| `col` | x, y, largo, [blocchi], opzioni comuni, { h, v } | blocchi: [testo, opzioni], numero = vuoto in mm, { "filo": lunghezza } |
| `lungo` | x1, y1, x2, y2, testo | testo centrato lungo una linea |
| `arcoTesto` | centro x, centro y, raggio, testo | `f`, `c`, `sp`, `col`, `a0` angolo (−90 = in alto), `verso` 1 o −1. Esce come disegno, non come testo. Serve per una frase in più, mai per ripetere il titolo |

### Il comando t

`["t", x, y, largo, "testo", { opzioni }]`. La **y è la cima delle maiuscole** della prima riga, non la linea di base.

| Opzione | Valore |
|---|---|
| `f`, `v` | carattere e variante, dalle tabelle qui sotto |
| `c`, `il` | corpo e interlinea in punti (senza `il` vale 1,22 volte il corpo) |
| `al` | `l` sinistra, `c` centro, `r` destra, `j` giustificato |
| `col` | colore |
| `sp` | spazio fra le lettere in millesimi: 60-140 per le capitali, 0 per il resto |
| `adatta: 1`, `max` | allarga il testo fino a riempire la larghezza, senza superare `max` punti |
| `rot` | gradi, attorno all'angolo in alto a sinistra: −90 = si legge dal basso in alto |
| `n` | nome del testo: Titolo, Data, Luogo |
| `deco: 1` | parola usata come immagine: può uscire dal foglio e il controllo non la guarda |

**Dentro il testo:** `*grassetto*`, `_corsivo_`, `{rosso|parole colorate}`, `^apice^`, `\n` per andare a capo. Per scrivere un asterisco vero metti `\\` davanti.

**Quanto è alto un testo** di n righe: `0,353 × (il × (n − 1) + 0,68 × c)` mm. La y del testo dopo è y + altezza + vuoto. Esempi: una riga da 46 pt è alta 11 mm; una da 14 pt è alta 3,4 mm; tre righe da 13 pt con interlinea 18 sono alte 15,8 mm.

**Quanto è largo:** in media un carattere con grazie occupa 0,44 volte il corpo. Una riga di 30 battute a 14 pt è lunga circa 65 mm. Se non sei sicuro usa `adatta`.

### Colori

`"rosso"` è un colore della ricetta. `"rosso/30"` è lo stesso al 30% sulla carta. `"oro/40/blu"` è il 40% di oro sul blu. Va bene anche `"#a3231b"`.

## Caratteri

| `f` | Nome | Varianti `v` | Altri alfabeti | A che cosa serve | Minimo |
|---|---|---|---|---|---|
| `garamond` | EB Garamond | r, i, b, bi | greco politonico cirillico | liturgia, università, testi lunghi; l’unico serio in quattro alfabeti | 8 pt |
| `cormorant` | Cormorant Garamond | r, i, sb, sbi | cirillico | titoli fini e inviti; mai sotto i 13 pt | 13 pt |
| `cinzel` | Cinzel | r, b |  | capitali da iscrizione, titoli latini brevi | 9 pt |
| `cinzeldeco` | Cinzel Decorative | r, b |  | una sola iniziale o una sigla | 24 pt |
| `fell` | IM FELL Double Pica | r, i |  | sapore di stampa antica, latino | 9 pt |
| `fraktur` | UnifrakturMaguntia | r |  | una parola o un titolo breve; mai date | 18 pt |
| `cardo` | Cardo | r, i, b | greco politonico ebraico | filologia: greco antico, ebraico, latino | 8,5 pt |
| `alegreya` | Alegreya | r, i, b, bi | greco politonico cirillico | testi vivaci, parrocchia, greco e cirillico | 8,5 pt |
| `bodoni` | Bodoni Moda | r, i, b, bi |  | solennità e contrasto; mai per testi piccoli | 14 pt |
| `caslon` | Libre Caslon Text | r, i, b |  | libri, dialoghi, studi storici | 8,5 pt |
| `baskerville` | Ciclostile Baskerville | r, i |  | concerti, classici | 9 pt |
| `spectral` | Spectral | r, i, sb, b | cirillico | riviste, seminari, testi lunghi | 8,5 pt |
| `crimson` | Crimson Pro | r, i, sb, b |  | pagine di libro e dizionari | 8,5 pt |
| `sserif` | Source Serif 4 | r, i, sb, b | greco cirillico | filosofia e saggistica | 8,5 pt |
| `marcellus` | Marcellus | r |  | capitali e titoli leggeri, musei | 11 pt |
| `dmserif` | DM Serif Display | r, i |  | titoli rotondi e morbidi | 18 pt |
| `abril` | Abril Fatface | r |  | titoli neri da manifesto | 18 pt |
| `fraunces` | Fraunces | r, i, b, bk |  | caldo e un po’ buffo: caffè, mense, tavole | 9 pt |
| `vibes` | Great Vibes | r | cirillico | una firma o due parole | 24 pt |
| `oswald` | Oswald | r, b | cirillico | titoli stretti e forti | 11 pt |
| `bebas` | Bebas Neue | r |  | numeri e titoli altissimi, solo maiuscole | 18 pt |
| `archivo` | Archivo Black | r |  | manifesti politici e numeri enormi | 9 pt |
| `atkinson` | Atkinson Hyperlegible | r, i, b |  | massima leggibilità: orari, avvisi agli anziani | 8 pt |
| `nunito` | Nunito | r, b, bk | cirillico | bambini e porte aperte | 9 pt |
| `courier` | Courier Prime | r, i, b |  | dattiloscritto, scontrini, annunci | 9 pt |
| `elite` | Special Elite | r |  | scheda di biblioteca battuta a macchina | 10 pt |
| `plex` | IBM Plex Sans | l, r, i, sb, b | greco cirillico | avvisi e interfacce, neutro | 8,5 pt |
| `plexc` | IBM Plex Sans Condensed | r, sb, b |  | tabelle e didascalie strette | 8,5 pt |
| `plexm` | IBM Plex Mono | r, i, b | cirillico | logica, scadenze, codici | 8,5 pt |
| `plexs` | IBM Plex Serif | l, r, i, sb, b | cirillico | testi asciutti con grazie | 8,5 pt |
| `jost` | Jost | l, r, i, m, b | cirillico | geometrico, modernismo, orari | 8,5 pt |
| `ssans` | Ciclostile Sans | r, sb |  | programmi e note, molto leggibile | 8 pt |
| `display` | Noto Serif Display | r, i, b, bi | greco politonico cirillico | titoli classici con forte contrasto, anche in greco e cirillico; mai sotto i 14 pt | 14 pt |
| `literata` | Literata | r, i, sb, b | greco politonico cirillico | libri e testi lunghi in greco e cirillico | 8,5 pt |
| `playfair` | Ciclostile Didone | r, i, b, bi | cirillico | titoli da rivista, inviti; mai sotto i 14 pt | 14 pt |

Varianti: `l` chiaro, `r` normale, `i` corsivo, `m` medio, `sb` semigrassetto, `b` grassetto, `bk` nerissimo; con la `i` in fondo, lo stesso in corsivo.

Tutti con licenza libera SIL OFL. Tavola: [caratteri.jpg](tavole/caratteri.jpg).

## Icone dipinte

Le icone da 512 pixel sono ottime fino a 89 mm di larghezza e accettabili fino a 122: su A5 bastano per un'icona larga quasi quanto il foglio. Quelle grandi arrivano all'A3.

| Icona | Soggetto | Pixel | Ottima fino a | Accettabile fino a |
|---|---|---|---|---|
| `anastasi` | Anastasi | 512 × 512 | 89 mm | 122 mm |
| `natale` | Natività | 512 × 512 | 89 mm | 122 mm |
| `teofania` | Teofania | 512 × 512 | 89 mm | 122 mm |
| `nicola` | San Nicola | 512 × 512 | 89 mm | 122 mm |
| `trasfigurazione` | Trasfigurazione | 512 × 512 | 89 mm | 122 mm |
| `dormizione` | Dormizione | 512 × 512 | 89 mm | 122 mm |
| `climaco` | San Giovanni Climaco | 512 × 512 | 89 mm | 122 mm |
| `giorgio` | San Giorgio | 512 × 512 | 89 mm | 122 mm |
| `ambrogio` | Sant’Ambrogio | 512 × 512 | 89 mm | 122 mm |
| `pietropaolo` | Santi Pietro e Paolo | 512 × 512 | 89 mm | 122 mm |
| `gerarchi` | Tre santi Gerarchi | 512 × 512 | 89 mm | 122 mm |
| `croce` | Esaltazione della Croce | 512 × 512 | 89 mm | 122 mm |
| `annunciazione` | Annunciazione | 512 × 512 | 89 mm | 122 mm |
| `cirillo` | Santi Cirillo e Metodio | 512 × 512 | 89 mm | 122 mm |
| `benedetto` | San Benedetto | 512 × 512 | 89 mm | 122 mm |
| `ingresso` | Ingresso al Tempio | 512 × 512 | 89 mm | 122 mm |
| `elena` | Santi Costantino ed Elena | 512 × 512 | 89 mm | 122 mm |
| `panteleimone` | San Panteleimone | 512 × 512 | 89 mm | 122 mm |
| `demetrio` | San Demetrio | 512 × 512 | 89 mm | 122 mm |
| `arcangeli` | Arcangeli | 512 × 512 | 89 mm | 122 mm |
| `barbara` | Santa Barbara | 512 × 512 | 89 mm | 122 mm |
| `caterina` | Santa Caterina | 512 × 512 | 89 mm | 122 mm |
| `natale-tavola` | Natività, tavola intera | 1275 × 1700 | 223 mm | 305 mm |
| `natale-quadra` | Natività, tavola quadrata | 1600 × 1600 | 280 mm | 383 mm |
| `natale-grotta` | Natività, la grotta | 1900 × 1069 | 332 mm | 455 mm |
| `natale-alta` | Natività, solo la grotta, verticale | 1275 × 1700 | 223 mm | 305 mm |
| `natale-larga` | Natività, orizzontale | 1600 × 900 | 280 mm | 383 mm |
| `ipapante` | Incontro del Signore | 512 × 512 | 89 mm | 122 mm |
| `circoncisione` | Circoncisione del Signore | 512 × 512 | 89 mm | 122 mm |
| `basilio` | San Basilio | 512 × 512 | 89 mm | 122 mm |
| `antonio-grande` | Sant’Antonio il Grande | 512 × 512 | 89 mm | 122 mm |
| `atanasio` | Santi Atanasio e Cirillo | 512 × 512 | 89 mm | 122 mm |
| `precursore` | San Giovanni il Precursore | 512 × 512 | 89 mm | 122 mm |
| `crisostomo` | San Giovanni Crisostomo | 512 × 512 | 89 mm | 122 mm |
| `saba` | San Saba | 512 × 512 | 89 mm | 122 mm |
| `spiridione` | San Spiridione | 512 × 512 | 89 mm | 122 mm |
| `eleuterio` | Sant’Eleuterio | 512 × 512 | 89 mm | 122 mm |
| `stefano` | Santo Stefano | 512 × 512 | 89 mm | 122 mm |
| `andrea` | Sant’Andrea | 512 × 512 | 89 mm | 122 mm |
| `teologo` | San Giovanni il Teologo | 512 × 512 | 89 mm | 122 mm |
| `elia` | Sant’Elia | 512 × 512 | 89 mm | 122 mm |
| `maddalena` | Santa Maria Maddalena | 512 × 512 | 89 mm | 122 mm |
| `paraskevi` | Santa Paraskevi | 512 × 512 | 89 mm | 122 mm |
| `nettario` | San Nettario | 512 × 512 | 89 mm | 122 mm |
| `tommaso` | San Tommaso | 512 × 512 | 89 mm | 122 mm |
| `egiziaca` | Santa Maria Egiziaca | 512 × 512 | 89 mm | 122 mm |
| `nascita-precursore` | Natività del Precursore | 512 × 512 | 89 mm | 122 mm |
| `decollazione` | Decollazione del Precursore | 512 × 512 | 89 mm | 122 mm |
| `croce-angeli` | La Croce e gli angeli | 512 × 512 | 89 mm | 122 mm |
| `indizione` | San Simeone lo Stilita | 512 × 512 | 89 mm | 122 mm |
| `nascita-madre` | Natività della Madre di Dio | 512 × 512 | 89 mm | 122 mm |
| `odigitria` | La Madre di Dio | 512 × 512 | 89 mm | 122 mm |
| `concezione` | Concezione di sant’Anna | 512 × 512 | 89 mm | 122 mm |
| `gioacchino-anna` | Santi Gioacchino e Anna | 512 × 512 | 89 mm | 122 mm |
| `dodici` | I dodici Apostoli | 512 × 512 | 89 mm | 122 mm |
| `cosma-damiano` | Santi Cosma e Damiano | 512 × 512 | 89 mm | 122 mm |
| `marina` | Santa Marina | 512 × 512 | 89 mm | 122 mm |
| `ciriaca` | Santa Ciriaca | 512 × 512 | 89 mm | 122 mm |
| `tecla` | Santa Tecla | 512 × 512 | 89 mm | 122 mm |
| `minas` | San Mena | 512 × 512 | 89 mm | 122 mm |
| `eufemia` | Sant’Eufemia | 512 × 512 | 89 mm | 122 mm |
| `luca` | San Luca | 512 × 512 | 89 mm | 122 mm |
| `giacomo` | San Giacomo | 512 × 512 | 89 mm | 122 mm |
| `teodoro-tirone` | San Teodoro Tirone | 512 × 512 | 89 mm | 122 mm |
| `quaranta` | I quaranta Martiri | 512 × 512 | 89 mm | 122 mm |
| `giovanni-russo` | San Giovanni il Russo | 512 × 512 | 89 mm | 122 mm |
| `sebastiano` | San Sebastiano | 512 × 512 | 89 mm | 122 mm |
| `agata` | Sant’Agata | 512 × 512 | 89 mm | 122 mm |
| `anastasia` | Sant’Anastasia | 512 × 512 | 89 mm | 122 mm |
| `silvestro` | San Silvestro | 512 × 512 | 89 mm | 122 mm |
| `irene` | Santa Irene | 512 × 512 | 89 mm | 122 mm |
| `macrina` | Santa Macrina | 512 × 512 | 89 mm | 122 mm |
| `dionigi` | San Dionigi l’Areopagita | 512 × 512 | 89 mm | 122 mm |
| `cintura` | La Cintura della Madre di Dio | 512 × 512 | 89 mm | 122 mm |
| `gabriele` | Arcangelo Gabriele | 512 × 512 | 89 mm | 122 mm |
| `michele` | L’arcangelo Michele a Cone | 512 × 512 | 89 mm | 122 mm |
| `stilita-daniele` | San Daniele lo Stilita | 512 × 512 | 89 mm | 122 mm |
| `efrem` | Sant’Efrem il Siro | 512 × 512 | 89 mm | 122 mm |
| `massimo` | San Massimo il Confessore | 512 × 512 | 89 mm | 122 mm |
| `fozio` | San Fozio | 512 × 512 | 89 mm | 122 mm |
| `onofrio` | Sant’Onofrio | 512 × 512 | 89 mm | 122 mm |
| `trifone` | San Trifone | 512 × 512 | 89 mm | 122 mm |
| `caralampo` | San Caralampo | 512 × 512 | 89 mm | 122 mm |
| `biagio` | San Biagio | 512 × 512 | 89 mm | 122 mm |
| `gregorio-teologo` | San Gregorio il Teologo | 512 × 512 | 89 mm | 122 mm |
| `isaia` | Isaia | 512 × 512 | 89 mm | 122 mm |
| `filippo` | San Filippo | 512 × 512 | 89 mm | 122 mm |
| `matteo` | San Matteo | 512 × 512 | 89 mm | 122 mm |
| `marco` | San Marco | 512 × 512 | 89 mm | 122 mm |
| `leone` | San Leone Magno | 512 × 512 | 89 mm | 122 mm |
| `apollinare` | Sant’Apollinare | 512 × 512 | 89 mm | 122 mm |
| `gennaro` | San Gennaro | 512 × 512 | 89 mm | 122 mm |
| `lorenzo` | San Lorenzo | 512 × 512 | 89 mm | 122 mm |
| `pancrazio` | San Pancrazio | 512 × 512 | 89 mm | 122 mm |

Tavola: [icone.jpg](tavole/icone.jpg).

## Figure

Tavola: [figure.jpg](tavole/figure.jpg). `f` è il colore principale, `f2` e `f3` gli altri.

Altezza divisa per larghezza, per sapere quanto spazio serve: `croce` 1,52, `giglio` 1,04, `stella` 1, `rosa` 1, `raggiera` 1, `alba` 0,5, `pesce` 0,4, `barca` 0,83, `grano` 3, `uva` 1,32, `ramo` 0,4, `calice` 1,67, `ostia` 2,17, `ostensorio` 1,73, `candeliere` 3,6, `candela` 4, `lampada` 2,17, `turibolo` 2,14, `campana` 1,17, `libro` 0,66, `dorsi` 0,72, `rosone` 1, `finestra` 1,89, `arcata` 0,44, `portale` 1,25, `facciata` 0,97, `bizantina` 0,77, `russa` 1,06, `pianta` 0,55, `altare` 0,8, `colonna` 3,33, `canne` 1,12, `cosmo` 1, `armilla` 1,15, `solido` 1, `labirinto` 0,94, `rigo` 1,56, `curve` 1, `tessere` 0,5, `fregio` 0,1, `scudo` 1,25, `nastro` 0,2, `mitra-latina` 1,38, `mitra-bizantina` 1,21, `pastorale-latino` 2,84, `pastorale-bizantino` 2,5, `chiavi-incrociate` 1,04, `colomba` 0,81, `corona-spine` 1, `stella-betlemme` 1,6, `cero-pasquale` 3,38, `candelabro` 1,07, `navicella` 0,8, `secchiello` 1,17, `acquasantiera` 1,4, `leggio` 1,42, `reliquiario` 0,8, `stola` 1,56, `casula` 1,3, `ambone` 0,99, `battistero` 1,19, `melagrana` 1,05, `palma` 1,61, `ulivo` 1,32, `conchiglia` 0,76, `albero-radici` 1,15, `sigillo` 1, `pergamena` 1,25, `calamaio` 1,15, `lucerna` 0,69, `torcia` 3,03, `clessidra` 1,56, `bilancia` 0,94, `civetta` 1,3, `tempio` 0,8, `busto` 2,11, `microfono-tavolo` 1,27, `cattedra` 1,6, `sedia-vuota` 1,56, `tavola` 0,68, `valigia` 0,8, `bisaccia` 1,64, `ponte` 0,47, `pozzo` 1,15, `faro` 1,06, `mulino` 1,11, `forno` 0,96, `montagne` 0,7, `isola` 0,93, `sole` 1, `sole-nascente` 0,73, `luna` 1, `notte` 0,96, `albero` 1, `abete` 1,15, `palmizio` 0,89, `foglia` 1,04, `germoglio` 0,8, `vaso-pianta` 1,04, `fiore` 1,09, `ninfea` 0,73, `tulipano` 1,27, `cactus` 0,93, `spighe` 1,22, `ghianda` 1,15, `goccia` 1,27, `onde` 0,83, `fiamma` 1,23, `pianeta` 0,8, `nuvola` 0,73, `sereno` 0,89, `pioggia` 1,12, `neve` 1, `vento` 0,79, `arcobaleno` 0,6, `fulmine` 1,36, `ombrello` 0,93, `termometro` 2,14, `volume` 1,18, `libro-aperto` 0,86, `libri` 1,04, `segnalibro` 1,39, `penna` 1, `pennino` 1, `piuma` 1,04, `articolo` 0,85, `fogli` 1,18, `cartella` 0,75, `archivio` 0,71, `modulo` 1,23, `elenco` 1, `firma` 0,93, `timbro` 1,12, `rotolo` 0,86, `tocco` 0,88, `studente` 0,96, `lezione` 0,85, `lavagna` 0,7, `quaderno` 1, `matita` 1, `matita-righello` 1,04, `righello` 1, `gomma` 0,92, `esame` 0,88, `calcolatrice` 1,18, `ampolla` 1,04, `microscopio` 1, `atomo` 1, `mente` 0,84, `lampadina` 1,27, `tassello` 0,96, `lente` 1, `occhiali` 0,81, `traduzione` 0,89, `telo` 1,08, `presentazione` 1,04, `attestato` 0,86, `tavolozza` 0,96, `pennello` 0,89, `fotocamera` 0,88, `quadro` 0,85, `ciak` 0,96, `pellicola` 0,85, `maschera-triste` 1,08, `maschera-lieta` 1,08, `stetoscopio` 1,04, `battito` 0,86, `pronto-soccorso` 0,92, `cerotti` 1, `pastiglia` 1, `dente` 1,08, `nota` 1,14, `note` 1,08, `tastiera` 1, `chitarra` 1, `metronomo` 1,09, `microfono` 1,45, `cuffie` 0,88, `disco` 1, `altoparlante` 0,9, `onda-sonora` 1,18, `casa` 1,04, `chiesetta` 1,04, `sinagoga` 1,04, `moschea` 0,83, `palazzo` 1, `palazzi` 0,87, `citta` 0,8, `ospedale` 0,83, `museo` 0,8, `fienile` 0,8, `cascina` 0,89, `bottega` 0,92, `torrione` 1,04, `porta` 0,93, `porta-aperta` 0,93, `parco` 0,82, `segnaposto` 1,27, `segnaposto-zona` 0,96, `indicazioni` 0,93, `globo` 1, `terra` 1, `mappamondo` 1,17, `bandiera` 1,04, `scala` 1,18, `parcheggio` 1, `sedia-rotelle` 1, `accessibile` 1,28, `ascensore` 1, `bagno` 1,12, `sordita` 1,27, `orologio` 1, `sveglia` 0,93, `cronometro` 1,17, `orologio-polso` 1,4, `calendario` 1,08, `calendario-mese` 1,08, `data-fissata` 1,08, `festa` 1,08, `campanella` 1,08, `campanella-suona` 1,08, `telefono` 1, `chiamata` 1, `cellulare` 1,56, `busta` 0,77, `lettera-aperta` 0,92, `aeroplanino` 1, `cassetta-posta` 0,96, `chiocciola` 1, `fumetto` 1, `messaggio` 1, `dialogo` 0,93, `megafono` 0,92, `tesserino` 0,85, `rubrica` 1,04, `collegamento` 0,86, `wifi` 0,75, `stampante` 0,86, `portatile` 0,75, `schermo` 0,92, `videocamera` 0,6, `diretta` 0,72, `radio` 0,92, `televisore` 0,96, `giornale` 0,71, `puntina` 1, `tenda` 0,63, `mappa` 0,92, `bussola` 1, `strada` 0,64, `percorso` 0,88, `aereo` 1, `treno` 1,27, `pullman` 0,8, `automobile` 0,77, `furgone` 0,7, `bicicletta` 0,59, `traghetto` 1,08, `vela` 0,93, `tram` 1,36, `metropolitana` 1, `zaino` 1,27, `trolley` 1,55, `scarpone` 0,79, `orme` 1,17, `cammino` 1,27, `pellegrino` 1,37, `falo` 1,08, `binocolo` 0,79, `biglietto` 0,71, `salvagente` 1, `ambulanza` 0,7, `posate` 1,09, `ciotola` 0,96, `minestra` 1, `pentola` 0,81, `cappello-cuoco` 0,89, `pane` 0,76, `formaggio` 0,75, `uovo` 1,27, `carota` 1, `spicchio` 0,53, `ciliegie` 0,9, `pizza` 0,96, `biscotto` 1, `torta` 1,08, `gelato` 1,21, `caffe` 0,93, `te` 1,17, `vino` 1,4, `boccale` 1,04, `brindisi` 1,05, `tavolo-aperto` 0,56, `letto` 0,73, `passeggino` 0,9, `chiave` 1, `lucchetto` 1,12, `lume` 0,8, `lampadario` 0,96, `poltrona` 0,82, `sedia` 1,08, `scopa` 1,04, `gruccia` 0,7, `maglietta` 0,75, `calza` 1,32, `cesta` 0,89, `sporta` 0,85, `pacco` 1,08, `dono` 0,96, `borsa-lavoro` 0,92, `martelletto` 1, `martello` 0,93, `chiave-inglese` 1, `ingranaggio` 1, `casco` 0,82, `vanga` 1, `forbici` 0,81, `ago` 1, `gomitolo` 0,97, `monete` 0,73, `salvadanaio` 0,77, `scontrino` 0,85, `palloncino` 1,27, `persona` 0,96, `persone` 0,64, `gruppo` 0,73, `orecchio` 1,27, `occhio` 0,67, `neonato` 1, `accoglienza` 1,16, `cuore` 0,86, `mano-cuore` 0,77, `stretta-mano` 0,69, `offerta` 0,8, `mano-aperta` 1,27, `saluto` 1,04, `applauso` 1,14, `pollice` 0,89, `sorriso` 1, `pallone` 1, `uccellino` 0,9, `pesce-intero` 1, `cane` 0,89, `gatto` 0,96, `bue` 0,9, `coniglio` 1,32, `farfalla` 0,83, `zampa` 0,86, `informazioni` 1, `domanda` 1, `vietato-fumare` 0,93, `divieto` 1, `attenzione` 0,89, `confermato` 1, `annullato` 1, `corona` 0,77, `corona-croce` 1, `coppa` 0,8, `medaglia` 1,36, `bersaglio` 1, `infinito` 0,47, `ingresso` 1, `uscita` 1, `freccia-destra` 0,83, `freccia-sinistra` 0,83, `freccia-su` 1,2, `freccia-giu` 1,2, `freccia-svolta` 0,77, `freccia-ritorno` 0,85, `ciclo` 0,98, `freccia-larga` 1, `freccia-tonda` 1, `scoppio` 1, `scintilla` 1, `croce-ansata` 1,66, `croce-potente` 1, `croce-siriaca` 1,26, `croce-siriaca-ornata` 1,26, `croce-contorno` 1, `croce-aperta` 1, `croce-scacchi` 1, `croce-gocce` 1, `croce-globi` 1, `croce-petali` 1, `croce-fiorita` 1, `croce-vuota` 1,43, `croce-ombra` 1,4, `croce-bordo` 1,46, `croce-pomata` 1, `croce-cerchio` 1, `croce-mezzotondo` 0,89, `scudo-croce` 1,2, `obelo` 1,94, `obelo-doppio` 1,94, `croce-stampa` 0,99, `monogramma` 1,14, `fedi` 0,67, `trifoglio` 0,94, `fiore-cinque` 0,97, `fiore-cinque-filo` 0,97, `fiore-otto` 1, `fiore-sei` 1,1, `girandola` 1,15, `fiocco-neve` 1,14, `cristallo-neve` 1,14, `cometa` 1,17, `falce-luna` 1,51, `sole-raggi` 1, `mano-scrive` 0,68, `stilografica` 1, `matita-lato` 0,49, `esculapio` 2,09, `coppa-igea` 1,22, `bemolle` 2,49, `bequadro` 2,42, `diesis` 1,82, `semiminima` 3,27, `semicrome` 1,31, `fontana` 1,01, `orologio-camino` 0,62, `timone` 1, `chiave-antica` 0,5, `campanello` 0,89, `forbici-taglio` 0,6, `mano-antica-sinistra` 0,57, `mano-antica-destra` 0,57, `manicula-sinistra` 0,61, `manicula-destra` 0,61, `mano-in-alto` 1,63, `mano-polsino-sinistra` 0,48, `mano-polsino-destra` 0,48, `mano-piena-sinistra` 0,51, `mano-piena-destra` 0,51, `mano-in-basso` 1,88, `mano-levata` 1,35, `colomba-ulivo` 0,78, `stella-davide` 1,15, `mezzaluna-stella` 1,01, `coronide` 1,31, `et` 0,79, `e-commerciale` 0,88, `e-baskerville` 0,93, `e-alegreya` 1,05, `paragrafo` 2,45, `capoverso` 1,81, `capoverso-ricciolo` 1,45, `virgolette-aperte` 0,8, `virgolette-chiuse` 0,8, `punto-esclarrogativo` 1,23, `esclamativo-ornato` 1,67, `esclamativo-cuore` 1,31, `visto-mano` 1,06, `crocetta-mano` 1,31, `casella` 1, `casella-segnata` 1, `edera` 1,79, `edera-destra` 0,56, `edera-sinistra` 0,56, `edera-tralcio-sinistra` 0,67, `edera-tralcio-destra` 0,67, `foglia-rampicante` 1,38, `foglia-rampicante-lato` 0,62, `edera-antica` 1,69, `cuore-fiorito` 1,21, `cuore-fiorito-lato` 0,57, `fiorone-pieno` 1,03, `rosetta` 1, `rosetta-piena` 1, `giglio-filo` 1,18, `quattro-losanghe` 1, `intreccio` 1, `intreccio-pieno` 1, `petali-quadro` 1, `petali-quadro-pieno` 1, `voluta-angolo` 1,07, `voluta-angolo-specchio` 0,93, `svolazzo-sinistra` 0,69, `svolazzo-destra` 0,69, `svolazzo-pieno-sinistra` 0,75, `svolazzo-pieno-destra` 0,75, `girale-sinistra` 0,69, `girale-destra` 0,69, `cinque-punti` 1, `tre-punti` 0,87, `freccia-impennata` 0,44, `freccia-piume` 0,42, `freccia-piume-piene` 0,43, `freccia-goccia` 0,59, `freccia-foglia` 0,58, `freccia-punta` 0,79, `freccia-punta-filo` 0,65, `freccia-curva-destra` 0,64, `freccia-sottile` 0,44, `freccia-scia` 0,64, `freccia-tondo` 1, `freccia-doppio-filo` 0,58, `freccia-ombra` 0,99, `freccia-uncino` 1,25, `asterisco-gocce` 1,11, `asterisco-fuso` 1,13, `asterisco-otto` 1, `rosetta-otto` 1, `rosetta-globi` 1,11, `rosetta-raggi` 1, `asterisco` 1,03, `asterisco-fine` 1, `stella-vuota` 0,97, `stella-tonda` 1, `stella-doppia` 0,97, `stella-taglio` 0,97, `stella-ombra` 0,89, `stella-quattro` 1, `stella-quattro-filo` 1, `stella-quattro-taglio` 1, `stella-otto-taglio` 1, `stella-dodici-taglio` 1, `stella-dodici` 1, `stella-sei` 1,15, `bollo` 1, `stella-raggi` 1, `stella-cerchio-otto` 1, `scacco-re` 1,32, `scacco-regina` 1,07, `scacco-torre` 1,11, `scacco-alfiere` 1,14, `scacco-cavallo` 1,13, `scacco-pedone` 1,2.

| Figura | Opzioni |
|---|---|
| `croce` | `tipo`: latina, sottile, greca, patente, maltese, trifogliata, gigliata, gerusalemme, ortodossa, patriarcale, calvario, consacrazione, celtica, tau, chirho, ancora |
| `fregio` | `tipo`: losanga, croce, voluta, palma, tre, foglie, cuneo |
| `stella`, `rosa` | `n` punte o petali; `q` profondità della stella |
| `raggiera`, `alba` | `n` raggi, `r1` `r2` raggi interno ed esterno; l'alba è il sole che **sorge** |
| `grano`, `ramo` | `n` chicchi o foglie; il ramo è orizzontale |
| `candela`, `candeliere` | `cera` altezza della candela |
| `libro`, `dorsi` | `righe`; `n` dorsi, `seme` per cambiarli |
| `rosone`, `finestra`, `arcata`, `portale` | `n` petali; `luci`, `lobi`, `h`; `n`, `acuta`; `giri` |
| `facciata`, `bizantina`, `russa`, `altare`, `colonna` | `rosa`; `basse`; `h`, `scan` |
| `pianta` | `tipo`: basilica (orizzontale) o greca |
| `canne`, `cosmo`, `armilla`, `labirinto` | `n`, `forma`: V o A; `orbite` |
| `solido` | `tipo`: tetraedro, cubo, ottaedro, dodecaedro, icosaedro; `rx`, `ry` rotazione |
| `rigo` | `note`: lettere da a a m, una per nota, separate da spazi; `linee`, `chiave` |
| `curve`, `tessere` | `n`, `seme`; `r1`, `r2`, `passo` |
| `scudo` | `tipo`: sannitico, gotico, ovale |
| `giglio`, `pesce`, `barca`, `uva`, `calice`, `ostia`, `ostensorio`, `lampada`, `turibolo`, `campana`, `nastro` | nessuna |

## Fasce, motivi, cornici

Tavola: [ornati.jpg](tavole/ornati.jpg).

- `banda` e `bordo`: greca, treccia, onda, perle, dentelli, foglie, corda, quadrilobi, croci, cosmati, tralcio, archetti, denti, rombi.
- `motivo`: gigli, stelle, punti, croci, polistavrion, quadrilobi, squame, losanghe, damasco, stelleCroci, cosmati, righe, quadretti, tratteggio, rosette. Passo tipico su A5: 8-14 mm.
- `cornice`: semplice, doppia, oxford, concava, smussata, gradini, orecchie.
