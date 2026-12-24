# Come si fa un volantino

Metodo in otto passi. Vale per una persona e per un modello di qualunque grandezza. Si segue in ordine.

## Gli otto passi

1. **Raccogli i fatti.** Chi, che cosa, giorno, ora, luogo, via, contatto. Se un fatto manca, chiedilo o lascialo fuori. Non inventare mai nomi, date, citazioni.
2. **Apri la scheda dell'area** in `docs/aree/`. Leggi vocabolario, colori, caratteri, vietato.
3. **Scrivi l'idea in una frase.** La forma è: «Il volantino è fatto come *oggetto*, perché *motivo*». L'oggetto appartiene al mondo dell'argomento: una scheda di catalogo, una porta, un listino, una scala.
4. **Scegli l'impianto** in `docs/3-impianti.md`. Se ne fai più di uno, cambia impianto ogni volta.
5. **Scegli i colori.** `carta`, `nero` e un colore di segno. Al massimo altri due.
6. **Scegli i caratteri.** Una famiglia, o due. Mai più di tre.
7. **Scrivi la ricetta** (formato in `docs/2-ricetta.md`). Parti da una ricetta vicina in `docs/ricette/` e cambiala.
8. **Prova e correggi:** `node strumenti/prova-ricetta.mjs mia.json mia.png`. Ripeti finché esce BUONA. Poi guarda l'immagine con la lista in fondo.

## L'idea è buona se

- Si capisce l'argomento anche senza leggere, guardando la sagoma in bianco e nero.
- Non andrebbe bene per un altro argomento.
- Si dice in una frase senza usare «elegante», «moderno», «suggestivo».
- Usa **un** segno grande, non cinque piccoli.

## Misure

| Formato | mm | Margine dei testi | Titolo | Giorno e ora | Testo | Minimo | Parole |
|---|---|---|---|---|---|---|---|
| A6 | 105 × 148 | 9 | 24-40 pt | 14-20 | 10,5-12 | 8 | 45 |
| A5 | 148 × 210 | 12 | 34-60 | 16-24 | 12-15 | 8,2 | 80 |
| A4 | 210 × 297 | 14 | 48-90 | 22-34 | 15-20 | 9 | 120 |
| A3 | 297 × 420 | 18 | 67-125 | 34-58 | 21-30 | 13 | 120 |
| DL, striscia | 99 × 210 | 9 | 22-40 | 13-18 | 10,5-12 | 8 | 70 |
| Q, quadrato | 148 × 148 | 12 | 34-60 | 16-22 | 12-15 | 8,2 | 50 |

Una parola sola, usata come immagine, può salire da 100 a 500 pt ed essere tagliata dal bordo.

- **Rapporto fra i corpi:** ogni livello è almeno 1,3 volte quello sotto. Titolo e testo distano almeno 2,5 volte. Al massimo sette corpi in tutto, meglio quattro.
- **Interlinea:** titoli da 1,0 a 1,15 volte il corpo; testi da 1,3 a 1,4.
- **Larghezza della riga:** da 30 a 60 battute.
- **Vuoti:** fra due gruppi lo spazio è almeno il doppio di quello dentro il gruppo. In A5: 2,5-4 mm dentro, 8-14 mm fuori.
- **Bordi:** nessun testo a meno di 5 mm dal taglio. Fondi e immagini al vivo escono di 3 mm.
- **Contrasto:** almeno 4,5 sotto i 17 pt, almeno 3 sopra.
- **Allineamento:** uno solo per foglio, o due se l'idea lo chiede. Centrato per liturgia ed epigrafi, a sinistra per tutto il resto.

## Scrivere i testi

- Ordine: che cosa, quando, dove, poi il resto. Il giorno della settimana c'è sempre.
- Data: «Giovedì 27 maggio 2027, ore 19». Con i minuti: «ore 18.30». Intervallo: «dalle 9 alle 13»; in tabella «9-13».
- Controlla il giorno della settimana: il programma lo fa da solo e avvisa.
- Virgolette «…», apostrofo ’, accenti veri: È, perché, città.
- Vai a capo per senso con `\n`. Nessuna riga con una parola sola, a meno che sia voluto.
- Frasi corte. Via «si invita la cittadinanza», «evento imperdibile», «vi aspettiamo numerosi».
- Punto esclamativo solo negli annunci liturgici (Cristo nasce, glorificatelo!).

## Vietato sempre

- Sfumature, ombre, bagliori, vetri, finti rilievi, trame di carta.
- Fondo crema con titolo sottile e tanto spazio, scelto perché «sta bene»: serve un'idea.
- Icone di telefono, calendario e puntina davanti ai dati.
- Cerchi e macchie decorative, reti di puntini, onde astratte, stelline.
- Titolo tutto maiuscolo lungo più di tre parole.
- Bodoni e caratteri molto contrastati sotto i 14 pt.
- Testo sopra un'immagine senza un campo pieno sotto.
- Lo stesso impianto dell'ultimo volantino con altri colori.

## Se il controllo protesta

| Avviso | Che cosa fare |
|---|---|
| corpo sotto il minimo | Togli parole, non rimpicciolire. |
| riga più larga della colonna | Allarga `w`, vai a capo con `\n`, oppure togli `intero`. |
| testo a meno di 5 mm dal taglio | Sposta `x` o `y`, o accorcia il testo. |
| testi sovrapposti | Aumenta la `y` del secondo: vedi la formula in `2-ricetta.md`. |
| testi troppo vicini | Lascia almeno un terzo del corpo fra una riga e il testo dopo. |
| contrasto troppo basso | Scurisci il testo o schiarisci il fondo; non aggiungere contorni. |
| testo coperto da una forma | La forma sta in un livello sopra: disegnala prima. |
| data sbagliata | Il giorno della settimana non corrisponde. Correggi il fatto, non l'avviso. |
| segno assente nel font | Cambia carattere: garamond per romeno e ucraino, cardo per ebraico. |
| colonna troppo alta | Togli righe o riduci gli spazi numerici della colonna. |
| immagine poco definita | Stringi l'immagine alla misura indicata. |
| troppi corpi, troppi caratteri | Unisci i livelli simili: 13 e 13,5 pt diventano 13. |
| NON VALIDA, passo n | Il messaggio dice il passo, il comando e i valori ammessi. |

## Lista finale, guardando l'immagine

- [ ] A un metro di distanza leggo il titolo. A braccio teso leggo giorno e ora.
- [ ] C'è un solo punto in cui l'occhio va per primo.
- [ ] Il segno grande è legato all'argomento, e a nessun altro.
- [ ] I gruppi sono staccati bene; niente galleggia a metà strada.
- [ ] Margini uguali a sinistra e a destra; in basso un po' di più.
- [ ] Niente di ciò che è in «Vietato» nella scheda dell'area.
- [ ] Nomi, date, vie e citazioni sono veri.
