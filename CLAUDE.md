# Ciclostile

Istruzioni per gli agenti che lavorano in questo repo. Che cosa fa l'app e come si usa: `README.md`.

- Lingua: italiano in messaggi, commenti, documentazione e commit.
- Dopo ogni modifica: la prova della parte toccata. Alla fine: `node strumenti/prova-tutto.mjs`.

## Com'è fatto

- L'app è in `app/`: HTML, CSS e JavaScript senza librerie. Si apre da file, su Linux e Windows. Quindi niente moduli ES, niente rete, tranne in `assistente.js`; e niente `innerHTML` o `eval`, perché apre file di altri.
- Un volantino è una scena in millimetri, a livelli. `motore.js` la prepara, `figure.js` ha i segni, `esporta.js` scrive i file, `ricetta.js` legge e scrive le ricette JSON.
- I modelli stanno in `app/modelli/<area>.js`, `<area>2.js` e `<area>3.js`.
- Le feste: dati in `app/feste/feste-or.js` e `feste-vo.js`, composizioni in `varianti-*.js`, date e testi in `app/js/feste.js`, pagina in `sezione-feste.js`.
- `elementi.js` ricava dai volantini le scene (disegno + posti dei testi) e gli oggetti riusabili: niente è copiato. Il passo `["el", codice, x, y, largo]` esiste solo nelle ricette in arrivo: `ELEMENTI.espandi` lo cambia nei passi veri prima di `daRicetta`. Gli oggetti senza volantino stanno in `app/materiali/disegni*.js`; quelli scartati a occhio in `strumenti/oggetti-scartati.txt`.
- `impianti.js`: composizioni con un oggetto a scelta, trattate da `elementi.js` come scene (`im-tondo/dg:zaino`). Un impianto nuovo si prova con `strumenti/prova-elementi.mjs`, che lo riempie con dodici oggetti diversi.
- L'assistente (`assistente.js`) manda le guide di `app/js/manuale.js`, generato da `strumenti/genera-manuale.mjs`. Le risposte passano sempre da `daRicetta`, che accetta solo i comandi noti.
- I calendari in `calendari/` sono un componente a parte, per i siti: `calendari/LEGGIMI.md`.
- `strumenti/portatile-windows.sh` fa lo zip portatile per Windows; i file di avvio sono in `strumenti/windows/`, in ASCII e con i fine riga di Windows.
- `strumenti/windows/eseguibile.ps1` mette quello zip in un solo `.exe` (`Ciclostile.cs`), solo su Windows. `strumenti/mac/app.sh` fa l'app e il `.dmg` (`Ciclostile.swift`, motore di Safari), solo su Mac. `.github/workflows/pacchetti.yml` li costruisce e li prova tutti a ogni modifica: una versione si pubblica con i file usciti da lì.
- `strumenti/appimage.sh` fa la AppImage in `dist/`; l'avvio è `strumenti/appimage/AppRun`. La versione è quella scritta in `connettore/ciclostile-mcp.mjs`.
- `connettore/ciclostile-mcp.mjs` è il server MCP. Scrive solo nella sua cartella di uscita.
- **Generati, da non toccare a mano:** `docs/2-ricetta.md`, `docs/4-pezzi.md`, `docs/5-idee-usate.md`, `docs/aree/`, `docs/ricette/`, `docs/tavole/`, `app/miniature/`, `app/js/manuale.js`, `calendari/modelli/elenco.js`, `app/materiali/oggetti.js`, `app/materiali/parole.js`. Le sorgenti sono `docs/2-ricetta.sorgente.md`, `docs/pezzi.json`, `strumenti/aree.mjs`, `strumenti/idee.mjs`, `strumenti/uso-caratteri.mjs`, `docs/parole-scene.tsv`.
- Dopo un modello nuovo o cambiato: `node strumenti/genera-docs.mjs`, `node strumenti/genera-manuale.mjs`, `node strumenti/genera-elementi.mjs` (e una riga in `docs/parole-scene.tsv`), poi `strumenti/miniature.sh <cartella temporanea> <id>`.
- `app/caratteri/*.js` e `app/immagini/*.js` sono file enormi in una riga sola: non leggerli. Si legge `catalogo.js`.

## Gusto

- Ogni volantino ha un'idea sua, presa dal vocabolario dell'argomento. Mai lo stesso schema con altri colori. Il metodo è in `docs/1-metodo.md`.
- Santi solo con le icone in `app/immagini`. Il sole sorge, non tramonta. Nei centri studi niente compassi, squadre, fili a piombo e croci.
- Nomi, luoghi e date degli esempi sono inventati: mai parrocchie, enti o persone vere.
- Corpo minimo 8 punti. Nessun testo riempitivo.
- Greco: titoli, date e orari in monotonico, inni in politonico.
