# La via corta

Per chi ha poco contesto o poca esperienza: **parti da una scena già riuscita e scrivi solo le parole**. Il disegno, i colori, i caratteri e le misure sono già giusti. Bastano quattro mosse.

## 1 · Cerca la scena

```bash
node strumenti/componi.mjs cerca "mensa cena poveri"
```

Cerca **l'oggetto o il gesto**, non solo l'argomento: per un corso di latino vanno bene «latino», ma anche «topo», «chiave», «bue». Provane due o tre. Scegli la scena in cui il disegno **dice già la tua notizia**. Se devi spiegarlo, è la scena sbagliata.

**Se c'è un disegno che si chiama come la tua notizia, i risultati cominciano da lì.** Guardalo prima delle scene: per le elezioni l'urna del voto batte una scena che parla d'altro. Per la **festa di un santo** si usa solo la sua icona, mai una scena con l'icona di un altro.

**Se nessuna scena dice la notizia, non ripiegare su una vicina.** Ogni oggetto trovato è già messo in tre impianti: `im-tondo/dg:cavallo-scacchi` è un disco di colore con un cavallo degli scacchi. Si usano come le altre scene. Gli impianti sono cinquantuno:

```bash
node strumenti/componi.mjs impianti
```

Scegli l'impianto per quello che dice, non a caso:

| La notizia è… | Impianto |
|---|---|
| una cosa che cresce, un percorso, un traguardo | `im-crescendo` `im-gradini` `im-percorso` `im-podio` |
| uno fra tanti, tutti insieme | `im-diverso` `im-orbita` `im-pila` `im-pioggia` |
| un confronto, un incontro, uno scambio | `im-carta` `im-cerniera` `im-altalena` |
| una sorpresa, un invito, un dono | `im-busta` `im-scatola` `im-affaccio` |
| guardare meglio, studiare, leggere | `im-lente` `im-libro` `im-museo` `im-quadro` |
| conservare, ricordare | `im-barattolo` `im-polaroid` `im-memoria` |
| una festa, una sagra, una cena | `im-festone` `im-raggi` `im-tovaglia` |
| uno spettacolo, un ingresso | `im-palco` `im-biglietto` |
| un avviso, una voce, un suono | `im-fumetto` `im-onde` |
| una data da non dimenticare | `im-foglietto` |
| un'attesa | `im-finestra` |
| raccoglimento, chiesa, liturgia | `im-silenzio` `im-arco` |
| per il telefono o i social | `im-telefono` `im-quadrato` |
| da muro, si legge da lontano | `im-manifesto` `im-gigante` |

Le icone dipinte hanno i loro cinque: `im-icona/icona:nicola`, `im-icona-tonda`, `im-icona-santino`, `im-icona-storia` (telefono), `im-icona-manifesto` (bacheca). Un oggetto sacro non si capovolge, non si ripete e non va su un cartellino: il programma lo rifiuta. Colori e caratteri cambiano da soli con l'oggetto.

## 2 · Leggi i posti

```bash
node strumenti/componi.mjs scena ca-12 foto.png
```

`foto.png` è la scena com'era: guardala, il titolo nasce da lì. Sono obbligatori solo `titolo` e `quando`; se la scena è un elenco, riempilo tutto o cambia scena.

Ogni posto ha un nome (`titolo`, `quando`, `dove`, `testo`…), quante battute ci stanno in tutto (non per riga), su quante righe, e l'esempio di prima. I nomi dei posti cambiano da scena a scena: usa solo quelli che leggi qui.

## 3 · Scrivi le parole

```json
{
 "scena": "ca-12",
 "nome": "Cena del giovedì",
 "idea": "Una frase: perché questo disegno dice questa notizia",
 "testi": {
  "titolo": "Un posto\nin più",
  "quando": "*Giovedì 18 marzo 2027*\nore 20",
  "testo": "Si cucina insieme dalle 18."
 }
}
```

- **Il titolo gioca col disegno.** Guarda com'è fatto quello d'esempio: non annuncia («Cena di solidarietà»), dice qualcosa che con quel disegno diventa vero. Da due a cinque parole.
- **Usa solo i fatti ricevuti.** Niente nomi, date, prezzi o luoghi inventati. Un posto che non ti serve si lascia fuori: sparisce da solo.
- **Non copiare gli esempi**: nomi, date e luoghi lì dentro sono finti, e il titolo d'esempio vale solo per quella notizia: scrivine uno tuo.
- **Copia i fatti lettera per lettera**: giorno, preposizioni, numeri, nomi. «Dagli 8 ai 14 anni» resta così.
- Metti tutti i fatti ricevuti che ci stanno, prima giorno, ora e luogo.
- Rispetta le battute. `\n` va a capo dove va a capo l'esempio. `*così*` è neretto.
- Giorno, ora e luogo sono sempre in un posto grande, mai fra le etichette.

Se vuoi cambiare vestito:

| Campo | Che cosa fa | Esempio |
|---|---|---|
| `tavolozza` | altri colori: il nome di una tavolozza, o il codice di un volantino di cui vuoi le tinte | `"cs-57"` |
| `caratteri` | un'altra coppia di caratteri | `"Introibo"` |
| `formato` | un altro foglio | `"A4"` |
| `aggiungi` | oggetti in più: codice, x, y, larghezza in mm | `[["mu-06:*", 100, 20, 30]]` |

Il vestito d'origine è quasi sempre il migliore: cambialo solo per un motivo.

### Come si trova il titolo

È la parte che fa la differenza. Guarda il disegno e scegli una mossa:

| Mossa | Disegno | Titolo |
|---|---|---|
| Doppio senso | un pianoforte appeso alla gru | Piano, piano |
| Ordine a chi legge | la batteria all'uno per cento, per un ritiro | Ricaricati tu |
| Domanda | la paperella nella vasca, per il coro | Canti solo in bagno? |
| Il numero lo dà il disegno | un polpo, per spostare le sedie | Ci servono otto mani |
| Parla l'oggetto o chi lo usa | il bradipo appeso, per la porta della camera | Non ora |
| Il conto alla rovescia | cinque fiammiferi, due già bruciati | Ancora tre giorni |
| Il difetto detto con orgoglio | un libro che faceva da zeppa | Teneva la porta |
| Una parola sola | (nessun disegno, solo lettere) | Boh. |

Prova sempre: togli il disegno. Se il titolo funziona uguale, è un titolo qualunque: riscrivilo. Togli il titolo: se il disegno dice già tutto, accorcialo.

**Feste, preghiera, lutto, malattia: niente giochi.** Il titolo è il nome della cosa, semplice: «Vespro di San Nicola», «Memoria dei defunti».

## 4 · Componi e guarda

```bash
node strumenti/componi.mjs fai mio.json mio.png
```

Accanto all'immagine nasce `mio.ricetta.json`: è il volantino da riaprire nell'app.

`BUONO` vuol dire che testi, margini, contrasti e date tornano. `DA CORREGGERE` dice quale posto accorciare. Poi guarda l'immagine e chiediti: **si capisce la notizia in due secondi? Il titolo e il disegno dicono insieme una cosa che da soli non direbbero?** Se no, cambia titolo o scena.

Per i file da stampa aggiungi i formati in fondo: `pdf pptx idml psd`.

## Regole ferme

- Santi, Cristo e la Madre di Dio solo con le icone dipinte. Una scena scherzosa non va per un funerale, un lutto, una preghiera.
- Mai un disegno che con la notizia non c'entra, anche se è bello.
- Due volantini per lo stesso ente non usano la stessa scena.

## Gli oggetti dentro una ricetta

Chi scrive una ricetta intera (`2-ricetta.md`) può mettere un oggetto pronto con un passo solo: `["el", "ec-29:Moka", 40, 30, 70]` (codice, x, y, larghezza). Prende i colori del foglio; con `{"originali": 1}` tiene i suoi. Si cercano così:

```bash
node strumenti/componi.mjs oggetti "pentola pane"
```

Se un oggetto ha un bordo indicato (basso, destra…), nel disegno esce da lì: appoggialo allo stesso bordo.
