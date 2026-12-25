# Ciclostile

Volantini pronti da modificare e stampare: 1000 modelli in 20 argomenti, più 3.240 per le feste ortodosse e del rito antico. Nella cartella `calendari/` ci sono anche trentotto calendari ortodossi per i siti.

## Aprire l'app

- **Dovunque:** doppio clic su `app/index.html`. Funziona senza rete e senza installare niente.
- **Windows:** `Ciclostile.bat` la apre in una finestra sua, con Edge o Chrome.
- **Windows, un file solo:** `Ciclostile-…-windows.exe`, anche su una chiavetta. Al primo avvio crea accanto a sé la cartella `Ciclostile-Dati`, col programma e i lavori salvati: spostali insieme.
- **Windows, zip portatile:** lo stesso, ma da estrarre. I lavori restano nella cartella `Dati`.
- **Mac:** `Ciclostile-…-mac.dmg`, da trascinare in Applicazioni. Serve macOS 12 o più recente. L'app non è registrata presso Apple: la prima volta si apre da Impostazioni di Sistema, «Privacy e sicurezza», «Apri comunque».
- **Linux:** `ciclostile.sh` fa lo stesso. Con `./ciclostile.sh --menu` si aggiunge al menu delle applicazioni.
- **Linux, un file solo:** la AppImage.

I file pronti sono nelle [versioni pubblicate](https://github.com/Seventhose/ciclostile-volantini/releases).

### AppImage

Si rende eseguibile e si apre con un doppio clic. Vuole un browser già presente: Chrome, Chromium, Edge, Brave o Firefox, anche in versione Snap o Flatpak. Funziona su computer x86-64.

Al primo avvio copia il programma (circa 85 MB) in una cartella che il browser può leggere, di solito `~/.local/share/ciclostile`. I volantini salvati restano nel browser: se cambi browser, portali con «Salva lavoro».

| Opzione | Che cosa fa |
|---|---|
| `--calendari` | apre la vetrina dei calendari |
| `--menu` | aggiunge Ciclostile al menu delle applicazioni |
| `--connettore` | avvia il connettore per Claude, Codex e Gemini; vuole Node 22 e Chrome |
| `--versione` | dice la versione |

L'app pesa 33 MB, quasi tutti caratteri, icone e miniature. Il programma è di circa 700 KB, senza librerie. I calendari sono a parte, altri 33 MB.

## Usarla

**La via corta.** Scrivi in una riga che cosa succede, quando e dove, come lo diresti a un amico, e premi «Crea». Escono dodici volantini finiti, senza rete e senza intelligenza artificiale. Correggi i testi una volta sola e cambiano tutti; «Altre proposte» ne fa altri dodici. Se manca l'anno o il giorno, l'app li aggiunge e te lo dice; se la data e il giorno non vanno d'accordo, avvisa.

**La via lunga.**

1. Scegli un volantino. A sinistra ci sono gli argomenti, in alto la ricerca, il formato, il colore e i preferiti.
2. In «Scritte» cambi le parole come in un modulo. Negli altri pannelli: colori, immagini, misura, livelli, codice QR e, dove c'è, la lingua. Il lavoro resta in memoria nel browser.
3. Leggi i controlli: corpi troppo piccoli, margini, contrasti, sovrapposizioni, giorni della settimana sbagliati.
4. Esporta, copia l'immagine da incollare in un messaggio, oppure «Stampa in casa»: più copie su un A4 o un A3, con i segni di taglio.

**Codice QR.** Apre un sito, una mappa, WhatsApp, il telefono, un'email, un appuntamento nel calendario o un bonifico. Si calcola nell'app, senza servizi esterni. Provalo con il telefono prima di stampare.

In «Lavori» c'è la copia di sicurezza: un file solo con tutti i lavori, da riaprire con «Apri» anche su un altro computer. Le immagini si caricano dal computer e restano lì. L'assistente, se lo usi con una chiave, manda al servizio scelto la tua richiesta, il foglio che gli chiedi di guardare e le immagini di prova.

## Feste

Nella pagina «Feste» si sceglie la festa, la lingua e l'anno: date e giorni si calcolano da soli.

- **Ortodosse:** 65 feste, 40 composizioni ciascuna, in italiano, greco, rumeno, ucraino e russo, con calendario nuovo o antico.
- **Rito antico:** 64 feste, 10 composizioni ciascuna.

Nome della parrocchia, luogo e contatti si scrivono una volta sola nelle impostazioni.

## Assistente

In «Crea», «Scrivi meglio con l'IA» propone titoli e parole con una richiesta minuscola, adatta anche a un modello piccolo. In «Scritte» lo stesso tasto accorcia, riscrive, corregge o traduce un testo solo. Se la risposta contiene numeri che non hai scritto tu, l'app non la usa.

L'assistente intero compone volantini nuovi partendo dalle guide in `docs/` e dagli esempi più vicini alla richiesta. Lavora in tre modi:

- **Con una chiave** di Claude, ChatGPT o Gemini. La chiave resta in memoria finché l'app è aperta; si salva nel browser solo con «Ricorda la chiave». Il consumo si paga al servizio scelto.
- **Sul computer**, con Ollama o LM Studio e un modello già scaricato: gratis, senza chiave, niente esce dalla macchina. In LM Studio serve la voce «Enable CORS»; in Ollama la variabile `OLLAMA_ORIGINS`. Provato con un servizio finto, non ancora con un modello vero.
- **Senza chiave:** l'app prepara la richiesta da copiare nella chat che usi e legge la risposta incollata.

È l'unica parte dell'app che usa la rete, e solo quando la avvii.

Per usare Ciclostile da Claude Desktop, Claude Code, Codex o Gemini CLI c'è il connettore `connettore/ciclostile-mcp.mjs`: vuole Node e Chrome, e scrive i file nella cartella `~/Ciclostile` senza sovrascriverne.

```bash
claude mcp add ciclostile -- node <cartella di Ciclostile>/connettore/ciclostile-mcp.mjs
```

## Calendari

Si guardano aprendo `calendari/index.html`. Come metterne uno in un sito: `calendari/LEGGIMI.md`.

## Esportare

| Formato | A che cosa serve | Livelli | Caratteri |
|---|---|---|---|
| PDF | tipografia, con 3 mm di abbondanza | sì | incorporati |
| PowerPoint (.pptx) | PowerPoint, LibreOffice, Canva | un gruppo per livello | incorporati |
| InDesign (.idml) | InDesign, che poi salva il .indd | sì | nella cartella «Document fonts» del pacchetto |
| Photoshop (.psd) | Photoshop, Canva | gruppi e livelli, testi modificabili | da installare dal pacchetto |
| SVG | Illustrator, Inkscape | gruppi | incorporati |
| PNG, JPG | web e messaggi | no | no |
| Pacchetto (.zip) | tutto insieme, con i caratteri e le istruzioni | | |

Tre limiti dei formati, non dell'app:

- Il file `.indd` lo può scrivere solo InDesign. Nel pacchetto c'è `apri-in-indesign.jsx`, che apre l'`.idml` e salva il `.indd` da solo.
- Photoshop non sa incorporare i caratteri: si installano dalla cartella del pacchetto.
- Canva riconosce i caratteri per nome. Quelli che non ha si caricano nel kit del marchio.

Le scritte in tondo escono come disegno, non come testo.

## Far comporre un modello piccolo

Ogni volantino è anche una **scena**: il disegno resta, le parole si cambiano. Il modello cerca una scena, legge i posti da riempire, scrive i testi; l'app adatta i corpi, controlla margini, contrasti e date, e disegna. La guida è una pagina sola, `docs/6-via-corta.md`.

```bash
node strumenti/componi.mjs cerca "cena mensa pentola"
```

```bash
node strumenti/componi.mjs scena ca-12 foto.png
```

```bash
node strumenti/componi.mjs fai mio.json mio.png pdf pptx
```

Quando nessuna scena dice la notizia ci sono cinquantuno **impianti** con un oggetto a scelta: `im-tondo/dg:zaino` è un disco di colore con uno zaino, `im-icona/icona:nicola` un’icona dipinta in una nicchia. Gli oggetti sacri non si capovolgono, non si ripetono e non vanno su un cartellino: il programma lo rifiuta. Colori e caratteri li decide l'oggetto.

Con `componi.mjs oggetti "parole"` si cercano i 1.433 oggetti disegnati, i segni, le icone dipinte e gli ornati da aggiungere a un foglio. Le stesse mosse ci sono nel connettore (`scene`, `scena`, `componi`, `oggetti`) e nell'assistente dell'app, alla voce «Da una scena pronta».

## Fare volantini nuovi

La documentazione è in `docs/`. Un volantino è una ricetta JSON, che anche un modello piccolo può scrivere:

| File | Contenuto |
|---|---|
| `0-istruzioni-modello.md` | da dare al modello, con i fatti in fondo |
| `1-metodo.md` | passi, misure, testi, divieti, lista finale |
| `2-ricetta.md` | tutti i comandi, caratteri, icone, figure |
| `3-impianti.md` | venticinque scheletri con le misure |
| `4-pezzi.md` | ventiquattro costruzioni da copiare |
| `5-idee-usate.md` | le idee già prese |
| `6-via-corta.md` | comporre da una scena pronta: la strada per i modelli piccoli |
| `parole-scene.tsv` | le parole con cui si trova ogni scena |
| `aree/` | una scheda per argomento: vocabolario, colori, caratteri, divieti, idee pronte, esempi misurati |
| `ricette/` | le ricette dei 1000 volantini |

```bash
node strumenti/prova-ricetta.mjs mia.json mia.png
```

Dopo aver cambiato un modello o un carattere: `node strumenti/genera-docs.mjs` rifà schede, ricette e tavole; `node strumenti/genera-elementi.mjs` rifà gli indici di scene e oggetti; `node strumenti/genera-indice.mjs` rifà l'elenco leggero della prima pagina; `strumenti/miniature.sh <cartella temporanea>` rifà le miniature; `node strumenti/controlla.mjs` controlla tutti i volantini. `2-ricetta.md` e le schede in `aree/` sono generate: si modificano `docs/2-ricetta.sorgente.md`, `strumenti/aree.mjs` e `strumenti/idee.mjs`.

## Prove

```bash
node strumenti/prova-tutto.mjs
```

Controlla i volantini, le ricette, le scene ricomposte una per una, l'app usata davvero, le feste, l'assistente con servizi finti, il connettore e i calendari. Servono Node 22 e Chrome; con un altro programma: `CHROME=/percorso node strumenti/prova-tutto.mjs`. Ogni prova funziona anche da sola, per esempio `node strumenti/prova-app.mjs`.

## Licenze

- **Volantini, disegni, calendari e guide:** [Creative Commons Attribuzione 4.0](LICENSE-CC-BY-4.0.txt) (CC BY 4.0). Si possono usare, modificare e stampare, anche per lavoro, citando l'autore. Per esempio: «Ciclostile, di Seventhose, CC BY 4.0», con un cenno alle modifiche.
- **Programma:** [MIT](LICENSE).
- **Parti di altri autori e testi liturgici tradizionali:** non rientrano in queste licenze. Sono elencati in [CREDITI.md](CREDITI.md).

Nomi, luoghi e date dei volantini sono inventati.
