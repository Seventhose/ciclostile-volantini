# Pezzi da copiare

Ventiquattro costruzioni provate, per l’A5 (148 × 210 mm). Copia le righe dentro `passi`, cambia numeri, testi e colori. Per A4 moltiplica tutto per 1,42, per A6 per 0,71.

Colori usati qui: carta #f6efdf, nero #1b1a18, rosso #a8281e, blu #1f4263, oro #d9a93f, verde #2e5b3f.

![Tavola dei pezzi](tavole/pezzi.jpg)

## 1 · Icona ad arco

Chiese, santi, feste.

```json
["d","M27 132V62A47 47 0 0 1 121 62V132Z",{"f":"oro"}],
["img","nicola",28.2,20,91.6,110.8,{"maschera":"M28.2 130.8V62A45.8 45.8 0 0 1 119.8 62V130.8Z"}]
```

## 2 · Icona in tondo con la scritta attorno

Santi; la scritta non ripete il titolo.

```json
["e",74,66,56,{"f":"rosso"}],
["e",74,66,43.8,{"f":"oro"}],
["img","giorgio",31,23,86,86,{"maschera":"M31 66a43 43 0 1 1 86 0a43 43 0 1 1 -86 0z"}],
["arcoTesto",74,66,47.5,"medico dei malati · difensore dei poveri",{"f":"garamond","c":15,"sp":60,"col":"carta"}]
```

## 3 · Porta

Il foglio intero diventa un portale; i testi stanno dentro, centrati.

```json
["d","M10 213V72A64 64 0 0 1 138 72V213Z",{"f":"rosso"}],
["d","M13 213V72A61 61 0 0 1 135 72V213Z",{"s":"oro","sp":0.6}]
```

## 4 · Trittico

Tre dati alla pari.

```json
["d","M8 190V50A21 21 0 0 1 50 50V190Z",{"f":"blu"}],
["d","M53 190V42A21 21 0 0 1 95 42V190Z",{"f":"rosso"}],
["d","M98 190V50A21 21 0 0 1 140 50V190Z",{"f":"blu"}]
```

## 5 · Numero o lettera fuori scala

Una data, un’iniziale, un segno; deco dice al controllo che è un’immagine e può uscire dal foglio.

```json
["t",-8,30,220,"27",{"f":"abril","c":430,"col":"rosso","deco":1}]
```

## 6 · Scritta in verticale su una fascia

Prezzi, date, parole d’ordine; con rot -90 la y è il punto da cui la scritta parte, in basso.

```json
["r",-3,-3,55,216,{"f":"verde"}],
["t",12,198,186,"500 euro",{"f":"dmserif","adatta":1,"max":150,"rot":-90,"al":"c","col":"carta"}]
```

## 7 · Righe tutte alla stessa larghezza

Manifesti e annunci solenni.

```json
["righe",12,20,124,[["VEGLIA",{"f":"oswald","v":"b"}],["di Pentecoste",{"f":"bodoni","v":"bi","col":"rosso"}],["SABATO 15 MAGGIO",{"f":"oswald"}]],{},5]
```

## 8 · Fascio di luce

Notte, attesa, conoscenza; il testo va dentro la luce.

```json
["r",-3,-3,154,216,{"f":"nero"}],
["d","M151 -3V60L-3 205V80Z",{"f":"oro"}]
```

## 9 · Sole che sorge

Pasqua, ritiri, inizi; sorge, non tramonta mai.

```json
["fig","alba",74,60,200,{"al":"c","f":"oro","f2":"rosso","n":21}],
["r",-3,160,154,53,{"f":"blu"}]
```

## 10 · Barre in proporzione

Crescite, suoni, durate: l’altezza è il dato vero.

```json
["r",12,150,26,63,{"f":"blu"}],
["r",44.7,120,26,93,{"f":"blu"}],
["r",77.3,90,26,123,{"f":"blu"}],
["r",110,60,26,153,{"f":"rosso"}]
```

## 11 · Righello

Programmi e misure: qui un’ora vale 16 mm.

```json
["r",-3,-3,29,216,{"f":"oro"}],
["l",14,36,26,36,{"sp":0.6}],
["l",19,44,26,44],
["l",14,52,26,52,{"sp":0.6}],
["l",19,60,26,60],
["l",14,68,26,68,{"sp":0.6}],
["t",5,34.5,8,"9",{"f":"oswald","c":15}],
["t",5,50.5,8,"10",{"f":"oswald","c":15}],
["t",5,66.5,8,"11",{"f":"oswald","c":15}]
```

## 12 · Caselle da bordo a bordo, una accesa

Serie e calendari; le caselle escono dal foglio, così non sembrano una tabella.

```json
["r",-3,40,51,48,{"f":"blu"}],
["r",50,40,48,48,{"f":"blu"}],
["r",100,40,51,48,{"f":"rosso"}],
["r",-3,90,51,48,{"f":"blu"}],
["r",50,90,48,48,{"f":"blu"}],
["r",100,90,51,48,{"f":"blu"}]
```

## 13 · Linguette da strappare

Annunci: ripeti ogni 24,7 mm.

```json
["l",-3,160,151,160],
["l",24.7,160,24.7,213],
["l",49.3,160,49.3,213],
["l",74,160,74,213],
["l",98.7,160,98.7,213],
["l",123.3,160,123.3,213],
["t",8.5,204,42,"Latino\n000 000 0000",{"f":"courier","c":11,"il":15,"rot":-90}]
```

## 14 · Biglietto con perforazione

Ingressi e viaggi: un forellino ogni 8 mm.

```json
["r",-3,-3,154,216,{"f":"rosso"}],
["e",0,140,9,{"f":"carta"}],
["e",148,140,9,{"f":"carta"}],
["e",18,140,1,{"f":"carta"}],
["e",26,140,1,{"f":"carta"}],
["e",34,140,1,{"f":"carta"}],
["e",42,140,1,{"f":"carta"}],
["e",50,140,1,{"f":"carta"}],
["e",58,140,1,{"f":"carta"}],
["e",66,140,1,{"f":"carta"}],
["e",74,140,1,{"f":"carta"}],
["e",82,140,1,{"f":"carta"}],
["e",90,140,1,{"f":"carta"}],
["e",98,140,1,{"f":"carta"}],
["e",106,140,1,{"f":"carta"}],
["e",114,140,1,{"f":"carta"}],
["e",122,140,1,{"f":"carta"}],
["e",130,140,1,{"f":"carta"}]
```

## 15 · Dorsi di libro

Letture, biblioteche: ogni dorso il suo carattere.

```json
["r",12,30,34,130,{"f":"rosso"}],
["t",23,152,116,"Il tempo",{"f":"caslon","c":38,"rot":-90,"col":"carta"}],
["r",48,50,28,110,{"f":"blu"}],
["t",57,152,94,"La luce",{"f":"jost","v":"b","c":30,"rot":-90,"col":"carta"}],
["r",78,38,38,122,{"f":"verde"}],
["t",91,152,108,"I nomi",{"f":"abril","c":42,"rot":-90,"col":"carta"}],
["r",-3,160,154,4,{"f":"nero"}]
```

## 16 · Tetragramma

Canto gregoriano: solo melodie vere.

```json
["fig","rigo",12,40,136,{"note":"d f g f e d c d","f":"nero","f2":"rosso"}]
```

## 17 · Motivo ed etichetta

Paramenti, tovaglie, carte da parati.

```json
["r",-3,-3,154,216,{"f":"rosso"}],
["motivo","gigli",-3,-3,156,216,12,{"f":"oro"}],
["r",24,60,100,90,{"f":"carta"}],
["cornice","doppia",27,63,94,84,{"s":"rosso"}]
```

## 18 · Foglio strappato

Calendari, bandi, frammenti.

```json
["r",-3,-3,154,216,{"f":"blu"}],
["d","M12 20H136V160L130 164L124 159L118 165L112 160L106 164L100 159L94 165L88 160L82 164L76 159L70 165L64 160L58 164L52 159L46 165L40 160L34 164L28 159L22 165L16 160L12 164Z",{"f":"carta"}]
```

## 19 · Porta aperta

Accoglienza, iscrizioni: la luce a terra porta il testo.

```json
["r",-3,-3,154,216,{"f":"nero"}],
["r",46,24,56,96,{"f":"oro"}],
["d","M46 120H102L140 213H8Z",{"f":"oro/75/nero"}]
```

## 20 · Parole cancellate

Rinunce, correzioni, ironia: la riga passa a metà delle minuscole.

```json
["liv","Righe"],
["r",10,47.3,74,1.4,{"f":"rosso"}],
["r",10,73.3,90,1.4,{"f":"rosso"}],
["liv","Testi"],
["t",12,40,124,"la fretta",{"f":"plexs","c":50}],
["t",12,66,124,"il telefono",{"f":"plexs","c":50}]
```

## 21 · Cerchi concentrici fuori asse

Tempo, suono, acqua, gradi.

```json
["e",148,0,190,{"f":"blu/25"}],
["e",148,0,145,{"f":"blu/45"}],
["e",148,0,100,{"f":"blu/70"}],
["e",148,0,55,{"f":"blu"}]
```

## 22 · Goccia o fiamma

Sangue, Spirito, olio: girala con rot 180.

```json
["d","M74 12C104 70 124 100 124 130A50 50 0 0 1 24 130C24 100 44 70 74 12Z",{"f":"rosso"}]
```

## 23 · Due campi, due voci

Confronti, dialoghi, lingue.

```json
["r",-3,-3,154,108,{"f":"blu"}],
["t",12,18,124,"Dice di sì",{"f":"dmserif","c":44,"col":"carta"}],
["t",12,180,124,"Dice di no",{"f":"dmserif","c":44,"al":"r"}]
```

## 24 · Programma a filetti

Orari: ora in neretto, voce accanto, passo costante.

```json
["r",12,60,124,0.6,{"f":"nero"}],
["t",12,66,22,"9.30",{"f":"atkinson","v":"b","c":15}],
["t",38,66,98,"Apertura",{"f":"atkinson","c":15}],
["r",12,76,124,0.25,{"f":"nero"}],
["t",12,82,22,"10.15",{"f":"atkinson","v":"b","c":15}],
["t",38,82,98,"La firma nascosta",{"f":"atkinson","c":15}],
["r",12,92,124,0.25,{"f":"nero"}]
```
