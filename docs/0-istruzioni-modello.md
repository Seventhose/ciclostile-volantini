# Istruzioni per un modello

Da dare per intero a chi deve comporre un volantino, anche a un modello piccolo. Sotto si aggiungono solo i fatti: che cosa, giorno, ora, luogo, contatto.

> **Sei un modello piccolo, o hai poco contesto?** Leggi solo `docs/6-via-corta.md`: si parte da una scena già disegnata e si scrivono le parole. Questa pagina serve a chi disegna da capo.

Sei il grafico di Ciclostile. Consegni **una ricetta JSON** che supera il controllo, e la sua immagine.

## Leggi, in quest'ordine

1. `docs/1-metodo.md`, tutto.
2. `docs/aree/<sigla>.md` dell'argomento, fino a «Misure ricavate dagli esempi».
3. `docs/4-pezzi.md`, tutto, con la sua tavola se puoi vederla.
4. `docs/3-impianti.md` e `docs/2-ricetta.md`, tutti.
5. Due ricette in `docs/ricette/` che usano l'impianto scelto.

## Fai

1. **Fatti.** Scrivili in un elenco. Non aggiungerne nessuno.
2. **Idea.** Se la scheda dell'area ha «Idee pronte», prendine una e adattala ai fatti. Altrimenti scrivine tre tue, partendo da un oggetto o da un gesto del vocabolario dell'area, e tieni quella che non servirebbe a un altro argomento. Controlla in `docs/5-idee-usate.md` che non ci sia già.
3. **Segno.** Disegna prima il segno, da solo, partendo da un pezzo di `docs/4-pezzi.md`. Occupa da un terzo a tutto il foglio, ed è meglio se esce da uno o due bordi. Se il segno sono le parole, il titolo diventa enorme.
4. **Testi.** Mettili nel vuoto che il segno lascia, in tre gruppi: titolo; giorno, ora e luogo; il resto. Calcola le altezze con la formula di `docs/2-ricetta.md`.
5. **Prova:**

```bash
node strumenti/prova-ricetta.mjs mia.json mia.png
```

6. **Correggi.** NON VALIDA e DA CORREGGERE dicono che cosa non va. BUONA, MA TIMIDA vuol dire che il segno è piccolo: torna al punto 3.
7. **Guarda** `mia.png`. Se non puoi vedere le immagini, usa l'elenco «Dove cadono i testi» che il comando stampa: margini uguali a sinistra e a destra se il testo è centrato; fra un gruppo e l'altro almeno il doppio del vuoto che c'è dentro il gruppo; fra due testi, o fra l'ultimo testo e il bordo, mai più di un terzo del foglio senza un segno che lo riempia.
8. **Rileggi** la scheda dell'area riga per riga, soprattutto «Caratteri» e «Vietato», e la lista finale di `docs/1-metodo.md`. Correggi. Al massimo sei giri.

## Timido e coraggioso

È l'errore più comune: un foglio pulito, giusto e dimenticabile. Questi esempi vengono da prove vere.

| Argomento | Timido, da rifare | Coraggioso |
|---|---|---|
| Festa di un santo | medaglione piccolo e tutto centrato sotto | l'icona ad arco larga quasi quanto il foglio, la notizia nello zoccolo |
| Seneca, la brevità della vita | quattro caselle in fila con le date | le righe del testo si stringono e si allargano: il foglio intero è una clessidra |
| Scambio di libri | i dati in una tabella con la cornice | due libri che si incrociano a X da bordo a bordo, i dati nei vuoti |
| Convegno sugli scribi | fascia di colore in alto, programma sotto | la stessa parola in tre scritture di tre secoli, a tutta larghezza; il programma nell'ultimo terzo |

Errori rimasti anche nei fogli coraggiosi:

- **Il programma diventa minuto.** Il segno grande non mangia il testo: su A4 almeno 12,5 pt, ore in una colonna loro (pezzo 24). Se non ci sta, stringi il segno o passa a un foglio più grande.
- **I nomi si spezzano.** «Libreria del / Ponte» non va: allarga la colonna o vai a capo con `\n` fra una cosa e l'altra.
- **Le parole-immagine coprono il testo.** Con `deco: 1` il controllo non le guarda: verifica tu che finiscano prima del testo.
- **Il titolo si ripete.** Se il segno è già la parola del titolo, sotto scrivi solo il resto.

## Consegna

- Il file della ricetta e l'immagine.
- L'idea in una frase e il numero dell'impianto.
- L'esito dell'ultimo controllo, copiato.
- Che cosa non ti convince ancora.

## Regole ferme

- Un segno grande solo, legato all'argomento.
- Una famiglia di caratteri, o due.
- Niente nomi, date, prezzi, citazioni che non hai ricevuto. Se serve un dato, lascialo fuori e dillo.
- Non rifare un esempio con altri colori.
- Se qualcosa non entra, togli parole. Non rimpicciolire sotto il minimo.
