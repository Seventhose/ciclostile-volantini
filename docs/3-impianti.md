# Impianti

Un impianto è lo scheletro del foglio. Qui ce ne sono venticinque, con le misure in millimetri per l'**A5 (148 × 210)**. Per A4 moltiplica per 1,42, per A3 per 2, per A6 per 0,71. Le ricette citate si aprono in `docs/ricette/`.

| # | Impianto | Quando | Misure su A5 | Esempi |
|---|---|---|---|---|
| 1 | Frontespizio centrato | feste, epigrafi, titoli latini | asse x 74; titolo y 24-62; segno y 72-128; fatti y 140-176; calce y 188-196 | vo-01, af-05, at-02 |
| 2 | Righe a tutta giustezza | annunci solenni, manifesti | comando `righe` da x 12, largo 124; vuoti di 2-3; sotto tabella con filetti ogni 26 | vo-04, cs-03 |
| 3 | Campo grande e zoccolo | un'immagine e poche notizie | campo da 0 a 128, zoccolo da 128 a 210; testo a x 12 da y 140 | or-03, ec-07, co-09 |
| 4 | Filo che divide | lutto, rigore | verticale a x 31, orizzontale a y 58, spessi 0,8; testo nel quarto grande da x 40 | vo-03, at-01 |
| 5 | Griglia di caselle | serie numerate | 3 o 4 colonne, larghe (124 − vuoti) / n, vuoti 2-3; una casella in colore | vo-07, te-10, ct-02, mo-03, la-02 |
| 6 | Porta | chiesa, ingresso, festa | arco x 10-138, y 8-188, raggio 64; tutto dentro, centrato, testi larghi al massimo 116 | or-21, vo-06 |
| 7 | Trittico | tre dati alla pari | tre arcate larghe 40, 50 e 40, vuoti di 3; quella al centro più alta di 6-9 | or-24, vo-02, te-06 |
| 8 | Medaglione | santo, simbolo, sigillo | cerchio al centro x 74, y 62, raggio 43; anello di 10 con testo in tondo; titolo a y 123 | or-22, te-12, or-11 |
| 9 | Immagine al vivo in testa | immagine larga e bella | da −3 a 85 (40%) o a 140 (67%), filo di 1,2, testi centrati sotto | or-16, or-23 |
| 10 | Immagine a destra | testo a didascalia | campo pieno da 0 a 139; immagine da x 62 al bordo, y 12-127; testo x 9, largo 50 | or-19 |
| 11 | Foglio con immagine | immagine preziosa e intera | immagine larga 94, alta 125, y 6,5; titolo a y 138 su una riga | or-14, or-18 |
| 12 | Segno fuori scala | una lettera, un punto, una virgoletta | corpo 350-600 pt, tagliato su uno o due bordi; testi piccoli nel vuoto | fi-13, te-05, la-03, co-06 |
| 13 | Numero in verticale | data o importo | cifra ruotata o impilata, alta quanto il foglio; colonna di 50-60 accanto | co-02, cs-09 |
| 14 | Campi di colore | confronti, lingue | due, tre o quattro campi pieni al vivo; ogni testo a 12 dal bordo del suo campo | te-04, fi-09, co-05 |
| 15 | Diagonale | manifesto, luce | fascia o fascio inclinato di 14-30 gradi; testi paralleli o fuori dal fascio | fi-05, fi-11 |
| 16 | Etichetta e voce | programma, quaestio, dizionario | etichette x 12, larghe 26, a destra; voci da x 46, larghe 90; passo 20-28 | te-01, vo-10, fi-08, fi-10 |
| 17 | Margine numerato | edizioni, commenti | numeri a x 12, testo da x 26, largo 110; apparato sotto un filetto di 40 | af-01, at-04 |
| 18 | Diagramma e legenda | concetti, mappe, piante | disegno 124 × 110 in alto; legenda in due colonne da y 140 | fi-02, te-02, at-06, af-09, co-04, or-08, mo-04 |
| 19 | Oggetto vero | biglietto, scheda, linguette | l'oggetto occupa tutto il foglio nel suo formato vero (DL, A6, Q) | cs-04, co-11, cs-11, pr-08, co-08, vo-13 |
| 20 | Orizzonte | scena, notte, mare | linea a y 120-150, figure appoggiate sopra; titolo nel cielo, a y 20-60 | ec-03, vo-12, mo-02, ri-01, cs-10 |
| 21 | Anelli | tempo, gradi, musica | centro fuori asse o fuori dal foglio, passo 5-9; testo dove gli anelli finiscono | ec-07, af-08, ri-02, mu-03 |
| 22 | Testo che agisce | filosofia, spiritualità | il testo è coperto, cancellato, sbiadito: è lui l'immagine | fi-01, te-09, ri-03, te-08 |
| 23 | Motivo ed etichetta | paramenti, tovaglie | `motivo` a tutto foglio, etichetta chiara 100 × 90 al centro | vo-11, ca-02 |
| 24 | Scala | gradi, ore, tempo | elementi con misura proporzionale al dato vero (1 ora = 16) | or-09, or-07, co-10 |
| 25 | Tabella | sessioni e aule | testata alta 40; prima colonna 18, le altre uguali; colore uguale tema | co-01, co-07 |

## Come scegliere

1. Conta i dati. Fino a cinque: impianti 1, 3, 6, 8, 9, 11, 12. Da sei a dodici: 5, 7, 16, 18. Di più: 24, 25.
2. Guarda l'immagine che hai. Un'icona grande: 9, 10, 11. Un'icona piccola: 6, 7, 8. Nessuna: 12, 14, 18, 22.
3. Scarta gli impianti usati negli ultimi tre volantini.
