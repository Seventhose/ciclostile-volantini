# La ricetta

Una ricetta è un file JSON con l'elenco dei passi per disegnare il volantino. Misure in **millimetri**, con y che cresce verso il basso. Corpi in **punti**. L'app la apre con «Apri un lavoro», e la esporta in tutti i formati.

```json
{{ESEMPIO}}
```

Questa ricetta è in [esempio.json](esempio.json).

## Campi

| Campo | Serve | Che cosa contiene |
|---|---|---|
| `id` | sì | sigla dell'area e numero: `fi-14` |
| `nome` | sì | nome breve |
| `area` | sì | una sigla: {{AREE}} |
| `idea` | sì | una frase: perché il foglio ha questa forma |
| `formato` | sì | {{FORMATI}} |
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

{{CARATTERI}}

Tutti con licenza libera SIL OFL. Tavola: [caratteri.jpg](tavole/caratteri.jpg).

## Icone dipinte

Le icone da 512 pixel sono ottime fino a 89 mm di larghezza e accettabili fino a 122: su A5 bastano per un'icona larga quasi quanto il foglio. Quelle grandi arrivano all'A3.

{{ICONE}}

## Figure

Tavola: [figure.jpg](tavole/figure.jpg). `f` è il colore principale, `f2` e `f3` gli altri.

Altezza divisa per larghezza, per sapere quanto spazio serve: {{PROPORZIONI}}.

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
