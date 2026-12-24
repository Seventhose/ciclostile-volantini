# Calendari ortodossi dinamici

Trentotto calendari vivi in un solo componente: `<calendario-ortodosso>`. Si guardano aprendo `index.html` in questa cartella.

## Metterne uno in un sito

1. Prepara la cartella con il solo modello scelto:

```bash
node strumenti/pacchetto-calendario.mjs ~/calendario-sito griglia
```

2. Carica la cartella nel sito, per esempio in `wp-content/uploads/calendario/`.
3. In Etch aggiungi un elemento HTML con:

```html
<script src="/wp-content/uploads/calendario/calendario.js" defer></script>
<calendario-ortodosso modello="griglia" lingua="it" stile="nuovo"></calendario-ortodosso>
```

## Attributi

| Attributo | Che cosa fa |
|---|---|
| `modello` | Il calendario scelto: il nome sta nell'indirizzo della vetrina, dopo `#`. |
| `lingua` | `it`, `el`, `ro`, `uk`, `ru`. |
| `stile` | `nuovo` o `antico`. Senza, il russo usa l'antico e le altre lingue il nuovo. |
| `data` | Il giorno da cui partire, `2027-05-02`. Senza, è oggi. |
| `fonte` | L'indirizzo degli orari, per esempio `/wp-json/…` di un sito WordPress. La scheda del giorno mostra le celebrazioni. |
| `collegamento` | L'indirizzo della pagina del giorno, con `{data}` al posto della data. |

Quando si apre un giorno il componente manda l'evento `giorno` con `data`, `nome` e `festa`: con `preventDefault()` la scheda non si apre e il sito può fare altro.

## Aggiungere o correggere

- Santi del giorno: `dati/santi.tsv`. Feste mobili e vigilie: `dati/mobili.tsv`. Poi `node strumenti/genera-calendari.mjs`.
- Un modello nuovo: si parte da uno di `calendari/modelli`, poi `strumenti/miniature-calendari.sh`.
- Prova di tutto: `node strumenti/prova-calendari.mjs`.

## Da sapere

- La Pasqua e i digiuni sono confrontati con i dati di orthocal dal 1950 al 2100. Le regole del digiuno cambiano da una Chiesa all'altra: vale sempre quella della parrocchia.
- I nomi dei santi in ucraino, russo, rumeno e greco vanno riletti da chi parla la lingua.
- Nessun calendario è ancora stato montato sui siti veri.
