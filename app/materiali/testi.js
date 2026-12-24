/* Ciclostile · materiali: testi
   Blocchi di testo composti, in mm su un foglio largo 148. Nessun corpo sotto i 12 pt: sulla striscia da 99 mm diventano 8.
   Le scritte colorate sono «uno/62/nero» (piccole) e «uno/80/nero» (grandi): il colore vivo del foglio, scurito quanto basta per leggersi anche quando è chiaro. */
'use strict';

/* ---------- date ---------- */
MATERIALE({ id: 'te-data-grande', n: 'Data gigante', c: 'testi', s: 'date', k: 'giorno ora quando evento numero', w: 109.6, h: 44.6, p: [
  ['t', 0, 1.3, 56, '21', { f: 'bodoni', v: 'b', c: 124, col: 'uno/80/nero', adatta: 1, max: 124 }], ['l', 61, 1.3, 61, 32.3, { s: 'nero', sp: .3 }],
  ['col', 66, 1.3, 56, [['maggio 2028', { c: 25 }], 5, ['domenica, ore 17.30', { c: 16, col: 'uno/62/nero' }], 5, ['Sala del Pozzo', { v: 'i', c: 16 }]], { f: 'garamond' }] ] });
MATERIALE({ id: 'te-data-foglietto', n: 'Foglietto di calendario', c: 'testi', s: 'date', k: 'giorno mese strappo parete blocco', w: 58.4, h: 76.4, p: [
  ['r', .2, .2, 58, 76, { f: 'carta', s: 'nero', sp: .35 }], ['r', .2, .2, 58, 16, { f: 'uno/62/nero' }], ['e', 15.2, 4.2, 1.3, { f: 'carta' }], ['e', 43.2, 4.2, 1.3, { f: 'carta' }],
  ['d', 'M0 73.6H58M0 71.4H58', { s: 'nero/50', sp: .2, x: .2, y: .2 }], ['t', 4.2, 7.6, 50, 'OTTOBRE 2027', { f: 'oswald', c: 14, sp: 60, al: 'c', col: 'carta' }], ['t', 3.2, 23.2, 52, '7', { f: 'abril', c: 104, al: 'c' }],
  ['t', 4.2, 52.8, 50, 'giovedì', { f: 'abril', c: 20, al: 'c', col: 'uno/62/nero' }], ['t', 4.2, 62.2, 50, 'san Sergio e san Bacco', { f: 'garamond', v: 'i', c: 12.6, al: 'c' }] ] });
MATERIALE({ id: 'te-data-barra', n: 'Giorno e mese con la barra', c: 'testi', s: 'date', k: 'numeri diagonale moderna geometrica', w: 104, h: 52.1, p: [
  ['l', 34, 45.7, 58, 3.7, { s: 'uno', sp: 1.2 }], ['t', 0, 2.7, 44, '14', { f: 'jost', v: 'l', c: 96 }], ['t', 53, 20.3, 50, '10', { f: 'jost', v: 'l', c: 96 }],
  ['t', 0, 34.7, 34, 'giovedì,\nalle 20.45', { f: 'jost', c: 13, il: 18 }], ['t', 64, 4.7, 40, 'in biblioteca', { f: 'jost', c: 13, al: 'r' }] ] });
MATERIALE({ id: 'te-data-romana', n: 'Data in cifre romane', c: 'testi', s: 'date', k: 'latino epigrafe solenne liturgia', w: 118.7, h: 29.7, p: [
  ['l', .4, .4, 118.4, .4, { s: 'nero', sp: .7 }], ['l', .4, 2, 118.4, 2, { s: 'nero', sp: .2 }], ['t', 2.4, 7, 114, 'XXIV · XII · MMXXVII', { f: 'cinzel', al: 'c', col: 'uno/62/nero', adatta: 1, max: 28 }],
  ['t', 2.4, 18.4, 114, 'in Vigilia Nativitatis Domini, a mezzanotte', { f: 'garamond', v: 'i', c: 14, al: 'c' }], ['l', .4, 27.8, 118.4, 27.8, { s: 'nero', sp: .2 }], ['l', .4, 29.4, 118.4, 29.4, { s: 'nero', sp: .7 }] ] });
MATERIALE({ id: 'te-data-caselle', n: 'Quando, a che ora, dove', c: 'testi', s: 'date', k: 'tre caselle riga orario luogo', w: 127.2, h: 23.7, p: [
  ['l', .6, .6, 126.6, .6, { s: 'uno', sp: 1.2 }], ['l', 45.6, 4.6, 45.6, 23.6, { s: 'nero/40', sp: .25 }], ['l', 77.6, 4.6, 77.6, 23.6, { s: 'nero/40', sp: .25 }],
  ['t', .6, 5.2, 43, 'quando', { f: 'plex', c: 12, col: 'uno/62/nero' }], ['t', .6, 12.2, 43, 'venerdì\n12 novembre 2027', { f: 'plex', v: 'sb', c: 13.4, il: 18.6 }],
  ['t', 49.6, 5.2, 26, 'a che ora', { f: 'plex', c: 12, col: 'uno/62/nero' }], ['t', 49.6, 12.2, 26, '18.15', { f: 'plex', v: 'sb', c: 25 }], ['t', 81.6, 5.2, 45, 'dove', { f: 'plex', c: 12, col: 'uno/62/nero' }],
  ['t', 81.6, 12.2, 45, 'Archivio civico,\nsala al primo piano', { f: 'plex', v: 'sb', c: 13.4, il: 18.6 }] ] });
MATERIALE({ id: 'te-conto-rovescia', n: 'Conto alla rovescia', c: 'testi', s: 'date', k: 'mancano giorni attesa avvento tacche', w: 118, h: 41.2, p: [
  ['d', 'M0.6 0v11M3.6 0v7M6.6 0v7M9.6 0v7M12.6 0v7M15.6 0v7M18.6 0v7M21.6 0v7M24.6 0v7M27.6 0v7M30.6 0v11M33.6 0v7M36.6 0v7M39.6 0v7M42.6 0v7M45.6 0v7M48.6 0v7M51.6 0v7M54.6 0v7M57.6 0v7M60.6 0v11M63.6 0v7M66.6 0v7M69.6 0v7M72.6 0v7M75.6 0v7M78.6 0v7M81.6 0v7M84.6 0v7M87.6 0v7M90.6 0v11M93.6 0v7M96.6 0v7M99.6 0v7M102.6 0v7M105.6 0v7M108.6 0v7M111.6 0v7M114.6 0v7M117.6 0v7', { s: 'nero/40', sp: .6, x: .1, y: .7 }],
  ['d', 'M0.6 0v11M3.6 0v7M6.6 0v7M9.6 0v7M12.6 0v7M15.6 0v7M18.6 0v7M21.6 0v7M24.6 0v7M27.6 0v7M30.6 0v11M33.6 0v7', { s: 'uno', sp: 1.4, x: .1, y: .7 }],
  ['t', .1, 17.7, 46, '28', { f: 'spectral', v: 'b', c: 74, col: 'uno/80/nero' }], ['t', 42.1, 18.1, 76, 'giorni alla festa', { f: 'spectral', v: 'sb', c: 23 }],
  ['t', 42.1, 28.7, 76, 'si comincia giovedì 30 settembre 2027,\ncon i vespri delle 18', { f: 'spectral', c: 12.4, il: 17.4 }] ] });
MATERIALE({ id: 'te-mese', n: 'Mese col giorno segnato', c: 'testi', s: 'date', k: 'calendario griglia settimana cerchio', w: 84.3, h: 59.9, p: [
  ['e', 66.2, 49.3, 5.6, { f: 'uno/62/nero' }], ['l', .2, 20.5, 84.2, 20.5, { s: 'nero', sp: .3 }], ['t', .2, .9, 60, 'Ottobre', { f: 'sserif', v: 'sb', c: 23 }], ['t', 54.2, 2.5, 30, '2027', { f: 'sserif', c: 17, al: 'r' }],
  ['t', .2, 13.5, 12, 'l', { f: 'sserif', v: 'i', c: 13, al: 'c', col: 'nero' }], ['t', 12.2, 13.5, 12, 'm', { f: 'sserif', v: 'i', c: 13, al: 'c', col: 'nero' }],
  ['t', 24.2, 13.5, 12, 'm', { f: 'sserif', v: 'i', c: 13, al: 'c', col: 'nero' }], ['t', 36.2, 13.5, 12, 'g', { f: 'sserif', v: 'i', c: 13, al: 'c', col: 'nero' }],
  ['t', 48.2, 13.5, 12, 'v', { f: 'sserif', v: 'i', c: 13, al: 'c', col: 'nero' }], ['t', 60.2, 13.5, 12, 's', { f: 'sserif', v: 'i', c: 13, al: 'c', col: 'nero' }],
  ['t', 72.2, 13.5, 12, 'd', { f: 'sserif', v: 'i', c: 13, al: 'c', col: 'uno/62/nero' }], ['t', 48.2, 24.5, 12, '1', { f: 'sserif', v: 'r', c: 13, al: 'c', col: 'nero' }],
  ['t', 60.2, 24.5, 12, '2', { f: 'sserif', v: 'r', c: 13, al: 'c', col: 'nero' }], ['t', 72.2, 24.5, 12, '3', { f: 'sserif', v: 'r', c: 13, al: 'c', col: 'uno/62/nero' }],
  ['t', .2, 32.3, 12, '4', { f: 'sserif', v: 'r', c: 13, al: 'c', col: 'nero' }], ['t', 12.2, 32.3, 12, '5', { f: 'sserif', v: 'r', c: 13, al: 'c', col: 'nero' }],
  ['t', 24.2, 32.3, 12, '6', { f: 'sserif', v: 'r', c: 13, al: 'c', col: 'nero' }], ['t', 36.2, 32.3, 12, '7', { f: 'sserif', v: 'r', c: 13, al: 'c', col: 'nero' }],
  ['t', 48.2, 32.3, 12, '8', { f: 'sserif', v: 'r', c: 13, al: 'c', col: 'nero' }], ['t', 60.2, 32.3, 12, '9', { f: 'sserif', v: 'r', c: 13, al: 'c', col: 'nero' }],
  ['t', 72.2, 32.3, 12, '10', { f: 'sserif', v: 'r', c: 13, al: 'c', col: 'uno/62/nero' }], ['t', .2, 40.1, 12, '11', { f: 'sserif', v: 'r', c: 13, al: 'c', col: 'nero' }],
  ['t', 12.2, 40.1, 12, '12', { f: 'sserif', v: 'r', c: 13, al: 'c', col: 'nero' }], ['t', 24.2, 40.1, 12, '13', { f: 'sserif', v: 'r', c: 13, al: 'c', col: 'nero' }],
  ['t', 36.2, 40.1, 12, '14', { f: 'sserif', v: 'r', c: 13, al: 'c', col: 'nero' }], ['t', 48.2, 40.1, 12, '15', { f: 'sserif', v: 'r', c: 13, al: 'c', col: 'nero' }],
  ['t', 60.2, 40.1, 12, '16', { f: 'sserif', v: 'r', c: 13, al: 'c', col: 'nero' }], ['t', 72.2, 40.1, 12, '17', { f: 'sserif', v: 'r', c: 13, al: 'c', col: 'uno/62/nero' }],
  ['t', .2, 47.9, 12, '18', { f: 'sserif', v: 'r', c: 13, al: 'c', col: 'nero' }], ['t', 12.2, 47.9, 12, '19', { f: 'sserif', v: 'r', c: 13, al: 'c', col: 'nero' }],
  ['t', 24.2, 47.9, 12, '20', { f: 'sserif', v: 'r', c: 13, al: 'c', col: 'nero' }], ['t', 36.2, 47.9, 12, '21', { f: 'sserif', v: 'r', c: 13, al: 'c', col: 'nero' }],
  ['t', 48.2, 47.9, 12, '22', { f: 'sserif', v: 'r', c: 13, al: 'c', col: 'nero' }], ['t', 60.2, 47.7, 12, '23', { f: 'sserif', v: 'b', c: 14, al: 'c', col: 'carta' }],
  ['t', 72.2, 47.9, 12, '24', { f: 'sserif', v: 'r', c: 13, al: 'c', col: 'uno/62/nero' }], ['t', .2, 55.7, 12, '25', { f: 'sserif', v: 'r', c: 13, al: 'c', col: 'nero' }],
  ['t', 12.2, 55.7, 12, '26', { f: 'sserif', v: 'r', c: 13, al: 'c', col: 'nero' }], ['t', 24.2, 55.7, 12, '27', { f: 'sserif', v: 'r', c: 13, al: 'c', col: 'nero' }],
  ['t', 36.2, 55.7, 12, '28', { f: 'sserif', v: 'r', c: 13, al: 'c', col: 'nero' }], ['t', 48.2, 55.7, 12, '29', { f: 'sserif', v: 'r', c: 13, al: 'c', col: 'nero' }],
  ['t', 60.2, 55.7, 12, '30', { f: 'sserif', v: 'r', c: 13, al: 'c', col: 'nero' }], ['t', 72.2, 55.7, 12, '31', { f: 'sserif', v: 'r', c: 13, al: 'c', col: 'uno/62/nero' }] ] });
MATERIALE({ id: 'te-data-di-lato', n: 'Mese in verticale', c: 'testi', s: 'date', k: 'giorno numero alto stretto manifesto', w: 95.9, h: 59.5, p: [
  ['t', -.4, 58.9, 55, 'novembre', { f: 'oswald', v: 'b', c: 38, rot: -90, col: 'uno/80/nero', adatta: 1, max: 40 }], ['t', 16.6, 3.9, 50, '25', { f: 'bebas', c: 138 }], ['l', 16.6, 42.5, 95.6, 42.5, { s: 'nero', sp: .6 }],
  ['t', 16.6, 46.3, 79, 'giovedì, dalle 9 alle 17', { f: 'oswald', v: 'b', c: 16 }], ['t', 16.6, 54.3, 79, 'pausa pranzo alle 12.30', { f: 'oswald', c: 14 }], ['t', 63.6, 4.9, 32, '2027', { f: 'bebas', c: 34, al: 'r' }] ] });
MATERIALE({ id: 'te-tre-giorni-grandi', n: 'Tre giorni in fila', c: 'testi', s: 'date', k: 'convegno festival fine settimana numeri', w: 126.4, h: 54, p: [
  ['t', .2, 3.6, 38, '12', { f: 'dmserif', c: 84, col: 'nero' }], ['l', .2, 29.6, 38.2, 29.6, { s: 'nero', sp: .4 }], ['t', .2, 33.6, 38, 'venerdì', { f: 'garamond', v: 'b', c: 16 }],
  ['t', .2, 40.6, 38, 'dalle 15', { f: 'garamond', v: 'i', c: 14 }], ['t', 44.2, 3.6, 38, '13', { f: 'dmserif', c: 84, col: 'uno/80/nero' }], ['l', 44.2, 29.6, 82.2, 29.6, { s: 'nero', sp: .4 }],
  ['t', 44.2, 33.6, 38, 'sabato', { f: 'garamond', v: 'b', c: 16 }], ['t', 44.2, 40.6, 38, 'dalle 9.30', { f: 'garamond', v: 'i', c: 14 }], ['t', 88.2, 3.6, 38, '14', { f: 'dmserif', c: 84, col: 'nero' }],
  ['l', 88.2, 29.6, 126.2, 29.6, { s: 'nero', sp: .4 }], ['t', 88.2, 33.6, 38, 'domenica', { f: 'garamond', v: 'b', c: 16 }], ['t', 88.2, 40.6, 38, 'fino alle 13', { f: 'garamond', v: 'i', c: 14 }],
  ['t', .2, 49.6, 126, 'novembre 2027', { f: 'garamond', c: 14, al: 'r', col: 'uno/62/nero' }] ] });
MATERIALE({ id: 'te-orologio', n: 'Ora con l’orologio', c: 'testi', s: 'date', k: 'lancette quadrante appuntamento puntuale', w: 110.1, h: 41.7, p: [
  ['e', 20.8, 20.8, 20.4, { s: 'nero', sp: .9 }],
  ['d', 'M21.00 2.60L21.00 6.40M30.20 5.07L29.40 6.45M36.93 11.80L35.55 12.60M39.40 21.00L35.60 21.00M36.93 30.20L35.55 29.40M30.20 36.93L29.40 35.55M21.00 39.40L21.00 35.60M11.80 36.93L12.60 35.55M5.07 30.20L6.45 29.40M2.60 21.00L6.40 21.00M5.07 11.80L6.45 12.60M11.80 5.07L12.60 6.45', { s: 'nero', sp: .7, x: -.2, y: -.2 }],
  ['l', 20.8, 20.8, 20.8, 35.2, { s: 'uno', sp: 1, tondo: 1 }], ['l', 20.8, 20.8, 18, 31.4, { s: 'nero', sp: 1.8, tondo: 1 }], ['e', 20.8, 20.8, 1.8, { f: 'nero' }], ['t', 49.8, 2.8, 62, '18.30', { f: 'jost', v: 'b', c: 46 }],
  ['t', 49.8, 19.4, 62, 'mercoledì 19 gennaio 2028', { f: 'jost', c: 14, adatta: 1, max: 14.4 }], ['t', 49.8, 28.4, 62, 'le porte si aprono\nun quarto d’ora prima', { f: 'jost', v: 'i', c: 13, il: 18 }] ] });
MATERIALE({ id: 'te-data-lettere', n: 'Data scritta in lettere', c: 'testi', s: 'date', k: 'corsivo scala parole elegante serata', w: 100.7, h: 52.1, p: [
  ['t', .1, 2.4, 80, 'sabato', { f: 'cormorant', v: 'i', c: 44 }], ['t', 24.1, 16.4, 90, 'ventitré', { f: 'cormorant', v: 'sb', c: 62, col: 'uno/80/nero' }], ['t', 62.1, 34.4, 54, 'ottobre', { f: 'cormorant', v: 'i', c: 44 }],
  ['l', .1, 37, 54.1, 37, { s: 'nero', sp: .25 }], ['t', .1, 41, 56, 'duemilaventisette,\nalle nove di sera', { f: 'garamond', c: 14, il: 19 }] ] });
MATERIALE({ id: 'te-meridiana', n: 'Ore sulla meridiana', c: 'testi', s: 'date', k: 'sole orario giornata romani ventaglio', w: 92.4, h: 66, p: [
  ['e', 46.2, 2, 2, { f: 'uno' }],
  ['d', 'M56.29 4.85L23.96 15.36M57.40 6.86L31.36 28.71M59.37 8.39L44.47 38.95M62.00 9.00L62.00 43.00M64.63 8.39L79.53 38.95M66.60 6.86L92.64 28.71M67.71 4.85L100.04 15.36', { s: 'nero', sp: .3, x: -15.8, y: -1 }],
  ['l', 46.2, 8, 46.2, 42, { s: 'uno', sp: 1.4 }], ['t', -5.5, 14.6, 16, 'IX', { f: 'cinzel', v: 'r', c: 14, al: 'c', col: 'nero' }], ['t', 3, 30, 16, 'X', { f: 'cinzel', v: 'r', c: 14, al: 'c', col: 'nero' }],
  ['t', 18, 41.7, 16, 'XI', { f: 'cinzel', v: 'r', c: 14, al: 'c', col: 'nero' }], ['t', 38.2, 46.4, 16, 'XII', { f: 'cinzel', v: 'b', c: 14, al: 'c', col: 'uno/62/nero' }],
  ['t', 58.4, 41.7, 16, 'I', { f: 'cinzel', v: 'r', c: 14, al: 'c', col: 'nero' }], ['t', 73.4, 30, 16, 'II', { f: 'cinzel', v: 'r', c: 14, al: 'c', col: 'nero' }],
  ['t', 81.9, 14.6, 16, 'III', { f: 'cinzel', v: 'r', c: 14, al: 'c', col: 'nero' }], ['t', -15.8, 54.6, 124, 'a mezzogiorno si mangia insieme, nel chiostro', { f: 'garamond', v: 'i', c: 15, al: 'c' }],
  ['t', -15.8, 61.6, 124, 'domenica 11 giugno 2028', { f: 'garamond', v: 'b', c: 14, al: 'c' }] ] });

/* ---------- programma ---------- */
MATERIALE({ id: 'te-giornata', n: 'Orario di una giornata', c: 'testi', s: 'programma', k: 'convegno ore interventi scaletta filetti', w: 124.6, h: 60.2, p: [
  ['l', .3, .3, 124.3, .3, { s: 'nero', sp: .6 }], ['t', .3, 3.7, 18, '9.15', { f: 'sserif', v: 'b', c: 14, col: 'uno/62/nero' }], ['t', 24.3, 3.7, 100, '*Registrazione* e caffè', { f: 'sserif', c: 14 }],
  ['l', .3, 10.7, 124.3, 10.7, { s: 'nero/35', sp: .2 }], ['t', .3, 14.1, 18, '9.45', { f: 'sserif', v: 'b', c: 14, col: 'uno/62/nero' }], ['t', 24.3, 14.1, 100, '*Anna Ferri*, _I mercati del monastero_', { f: 'sserif', c: 14 }],
  ['l', .3, 21.1, 124.3, 21.1, { s: 'nero/35', sp: .2 }], ['t', .3, 24.5, 18, '11.00', { f: 'sserif', v: 'b', c: 14, col: 'uno/62/nero' }],
  ['t', 24.3, 24.5, 100, '*Elia Neri*, _Il grano, il sale, il debito_', { f: 'sserif', c: 14 }], ['l', .3, 31.5, 124.3, 31.5, { s: 'nero/35', sp: .2 }],
  ['t', .3, 34.9, 18, '12.30', { f: 'sserif', v: 'b', c: 14, col: 'uno/62/nero' }], ['t', 24.3, 34.9, 100, 'Pranzo nel refettorio', { f: 'sserif', c: 14 }], ['l', .3, 41.9, 124.3, 41.9, { s: 'nero/35', sp: .2 }],
  ['t', .3, 45.3, 18, '14.30', { f: 'sserif', v: 'b', c: 14, col: 'uno/62/nero' }], ['t', 24.3, 45.3, 100, '*Tavola rotonda* con gli archivisti', { f: 'sserif', c: 14 }], ['l', .3, 52.3, 124.3, 52.3, { s: 'nero/35', sp: .2 }],
  ['t', .3, 55.7, 18, '16.00', { f: 'sserif', v: 'b', c: 14, col: 'uno/62/nero' }], ['t', 24.3, 55.7, 100, 'Visita ai registri del Seicento', { f: 'sserif', c: 14 }] ] });
MATERIALE({ id: 'te-tabellone', n: 'Tabellone delle partenze', c: 'testi', s: 'programma', k: 'stazione treno orario viaggio binario nero', w: 128, h: 56, p: [
  ['r', 0, 0, 128, 56, { f: 'nero' }], ['r', 0, 0, 128, 11, { f: 'uno/62/nero' }], ['d', 'M5 22H123M5 33H123M5 44H123', { s: 'carta/30/nero', sp: .3 }], ['t', 5, 3.6, 70, 'Partenze', { f: 'plexc', v: 'b', c: 15, col: 'carta' }],
  ['t', 63, 3.6, 60, 'sabato 6 maggio 2028', { f: 'plexc', c: 14, al: 'r', col: 'carta' }], ['t', 5, 15.2, 24, '06.40', { f: 'plexm', v: 'b', c: 14, col: 'carta' }],
  ['t', 31, 15.2, 76, 'Castelmora, piazza', { f: 'plexm', c: 14, col: 'carta' }], ['t', 111, 15.2, 12, '1', { f: 'plexm', v: 'b', c: 14, al: 'r', col: 'carta' }],
  ['t', 5, 26.2, 24, '08.05', { f: 'plexm', v: 'b', c: 14, col: 'carta' }], ['t', 31, 26.2, 76, 'San Girolamo al Colle', { f: 'plexm', c: 14, col: 'carta' }],
  ['t', 111, 26.2, 12, '3', { f: 'plexm', v: 'b', c: 14, al: 'r', col: 'carta' }], ['t', 5, 37.2, 24, '12.50', { f: 'plexm', v: 'b', c: 14, col: 'carta' }], ['t', 31, 37.2, 76, 'Rifugio Bruno', { f: 'plexm', c: 14, col: 'carta' }],
  ['t', 111, 37.2, 12, '2', { f: 'plexm', v: 'b', c: 14, al: 'r', col: 'carta' }], ['t', 5, 48.2, 24, '18.20', { f: 'plexm', v: 'b', c: 14, col: 'carta' }],
  ['t', 31, 48.2, 76, 'ritorno in città', { f: 'plexm', c: 14, col: 'carta' }], ['t', 111, 48.2, 12, '1', { f: 'plexm', v: 'b', c: 14, al: 'r', col: 'carta' }] ] });
MATERIALE({ id: 'te-tre-colonne', n: 'Programma di tre giorni', c: 'testi', s: 'programma', k: 'festival convegno colonne giornate', w: 128, h: 64.4, p: [
  ['r', 0, 0, 40, 10, { f: 'uno/62/nero' }], ['t', 3, 3.4, 36, 'Giovedì 14', { f: 'alegreya', v: 'b', c: 15, col: 'carta' }], ['t', 0, 15, 40, '*15.30*\napertura', { f: 'alegreya', c: 14, il: 17.4 }],
  ['t', 0, 31.4, 40, '*16.00*\nAnna Ferri', { f: 'alegreya', c: 14, il: 17.4 }], ['t', 0, 47.8, 40, '*18.00*\nvisita alla\nbiblioteca', { f: 'alegreya', c: 14, il: 17.4 }], ['r', 44, 0, 40, 10, { f: 'uno/62/nero' }],
  ['t', 47, 3.4, 36, 'Venerdì 15', { f: 'alegreya', v: 'b', c: 15, col: 'carta' }], ['t', 44, 15, 40, '*9.30*\nElia Neri', { f: 'alegreya', c: 14, il: 17.4 }],
  ['t', 44, 31.4, 40, '*11.00*\nIrene Bassi', { f: 'alegreya', c: 14, il: 17.4 }], ['t', 44, 47.8, 40, '*15.00*\nlaboratorio\ndi legatura', { f: 'alegreya', c: 14, il: 17.4 }], ['r', 88, 0, 40, 10, { f: 'nero' }],
  ['t', 91, 3.4, 36, 'Sabato 16', { f: 'alegreya', v: 'b', c: 15, col: 'carta' }], ['t', 88, 15, 40, '*10.00*\npasseggiata', { f: 'alegreya', c: 14, il: 17.4 }],
  ['t', 88, 31.4, 40, '*12.30*\npranzo', { f: 'alegreya', c: 14, il: 17.4 }], ['t', 88, 47.8, 40, '*21.00*\nconcerto in\nSan Girolamo', { f: 'alegreya', c: 14, il: 17.4 }] ] });
MATERIALE({ id: 'te-linea-del-tempo', n: 'Linea del tempo', c: 'testi', s: 'programma', k: 'storia anni tappe verticale punti', w: 103.8, h: 72.4, p: [
  ['l', 20.9, 2, 20.9, 72, { s: 'uno', sp: .8 }], ['e', 20.9, 3, 2.6, { f: 'carta', s: 'uno', sp: .8 }], ['e', 20.9, 23, 2.6, { f: 'carta', s: 'uno', sp: .8 }], ['e', 20.9, 43, 2.6, { f: 'carta', s: 'uno', sp: .8 }],
  ['e', 20.9, 63, 2.6, { f: 'uno' }], ['t', -9.1, .4, 24, '1427', { f: 'caslon', v: 'b', c: 18, al: 'r', col: 'nero' }], ['t', 28.9, .6, 78, 'La pieve', { f: 'caslon', v: 'b', c: 15 }],
  ['t', 28.9, 7.8, 78, 'Una cappella di legno sul guado.', { f: 'caslon', c: 12.4 }], ['t', -9.1, 20.4, 24, '1681', { f: 'caslon', v: 'b', c: 18, al: 'r', col: 'nero' }],
  ['t', 28.9, 20.6, 78, 'La biblioteca', { f: 'caslon', v: 'b', c: 15 }], ['t', 28.9, 27.8, 78, 'Trecento volumi, sei leggii, un gatto.', { f: 'caslon', c: 12.4 }],
  ['t', -9.1, 40.4, 24, '1908', { f: 'caslon', v: 'b', c: 18, al: 'r', col: 'nero' }], ['t', 28.9, 40.6, 78, 'L’incendio', { f: 'caslon', v: 'b', c: 15 }],
  ['t', 28.9, 47.8, 78, 'Si salvano i registri e la campana.', { f: 'caslon', c: 12.4 }], ['t', -9.1, 60.4, 24, '2027', { f: 'caslon', v: 'b', c: 18, al: 'r', col: 'uno/62/nero' }],
  ['t', 28.9, 60.6, 78, 'La riapertura', { f: 'caslon', v: 'b', c: 15 }], ['t', 28.9, 67.8, 78, 'Venerdì 1 ottobre, alle 17.', { f: 'caslon', c: 12.4 }] ] });
MATERIALE({ id: 'te-ciclo', n: 'Ciclo di incontri', c: 'testi', s: 'programma', k: 'serie lezioni date mesi relatore conferenze', w: 93.4, h: 61, p: [
  ['t', -4, 1, 17, '7', { f: 'fraunces', v: 'b', c: 36, al: 'r', col: 'uno/80/nero' }], ['t', 16, 5.8, 14, 'ott', { f: 'fraunces', c: 14 }], ['t', 36, 1.6, 86, 'Che cos’è un confine', { f: 'fraunces', v: 'b', c: 16 }],
  ['t', 36, 8.4, 86, 'Irene Bassi', { f: 'fraunces', v: 'i', c: 13 }], ['t', -4, 17, 17, '4', { f: 'fraunces', v: 'b', c: 36, al: 'r', col: 'uno/80/nero' }], ['t', 16, 21.8, 14, 'nov', { f: 'fraunces', c: 14 }],
  ['t', 36, 17.6, 86, 'Il debito e il dono', { f: 'fraunces', v: 'b', c: 16 }], ['t', 36, 24.4, 86, 'Elia Neri', { f: 'fraunces', v: 'i', c: 13 }],
  ['t', -4, 33, 17, '2', { f: 'fraunces', v: 'b', c: 36, al: 'r', col: 'uno/80/nero' }], ['t', 16, 37.8, 14, 'dic', { f: 'fraunces', c: 14 }], ['t', 36, 33.6, 86, 'La città di notte', { f: 'fraunces', v: 'b', c: 16 }],
  ['t', 36, 40.4, 86, 'Marta Morandi', { f: 'fraunces', v: 'i', c: 13 }], ['t', -4, 49, 17, '13', { f: 'fraunces', v: 'b', c: 36, al: 'r', col: 'uno/80/nero' }], ['t', 16, 53.8, 14, 'gen', { f: 'fraunces', c: 14 }],
  ['t', 36, 49.6, 86, 'Parlare con gli assenti', { f: 'fraunces', v: 'b', c: 16 }], ['t', 36, 56.4, 86, 'Anna Ferri', { f: 'fraunces', v: 'i', c: 13 }] ] });
MATERIALE({ id: 'te-concerto', n: 'Programma del concerto', c: 'testi', s: 'programma', k: 'musica brani autori coro organo graffa', w: 118.6, h: 58.3, p: [
  ['d', 'M5 0Q1.4 0 2.6 11Q3.6 20 0 21.5Q3.6 23 2.6 32Q1.4 43 5 43', { s: 'nero', sp: .8, tondo: 1, x: .4, y: .4 }], ['l', 11.4, 49.4, 118.4, 49.4, { s: 'uno', sp: .4 }],
  ['t', 11.4, 53.8, 107, 'Coro del Chiostro, direttrice Marta Morandi', { f: 'baskerville', c: 12.6 }], ['t', 11.4, 1.4, 36, 'Palestrina', { f: 'baskerville', c: 14 }],
  ['t', 48.4, 1.2, 70, 'Sicut cervus', { f: 'baskerville', v: 'i', c: 16 }], ['t', 48.4, 8.2, 70, 'a quattro voci', { f: 'baskerville', c: 12 }], ['t', 11.4, 17, 36, 'Victoria', { f: 'baskerville', c: 14 }],
  ['t', 48.4, 16.8, 70, 'O magnum mysterium', { f: 'baskerville', v: 'i', c: 16 }], ['t', 48.4, 23.8, 70, 'a quattro voci', { f: 'baskerville', c: 12 }], ['t', 11.4, 32.6, 36, 'Bach', { f: 'baskerville', c: 14 }],
  ['t', 48.4, 32.4, 70, 'Jesu, meine Freude', { f: 'baskerville', v: 'i', c: 16 }], ['t', 48.4, 39.4, 70, 'a cinque voci', { f: 'baskerville', c: 12 }] ] });
MATERIALE({ id: 'te-messale', n: 'Pagina di messale', c: 'testi', s: 'programma', k: 'liturgia messa rubrica rosso capolettera orari', w: 112.4, h: 64.5, p: [
  ['r', .2, .1, 22, 22, { f: 'uno/62/nero' }], ['r', 1.6, 1.5, 19.2, 19.2, { s: 'carta', sp: .35 }], ['t', .2, 4.7, 22, 'D', { f: 'cinzel', v: 'b', c: 52, al: 'c', col: 'carta' }],
  ['t', 27.2, 1.1, 85, 'omenica delle Palme', { f: 'garamond', c: 25 }], ['t', 27.2, 11.1, 85, '{uno/62/nero|_Benedizione dei rami nel chiostro, poi\nprocessione e Messa cantata._}', { f: 'garamond', c: 13.4, il: 18 }],
  ['l', .2, 28.1, 112.2, 28.1, { s: 'uno', sp: .4 }], ['t', .2, 33.1, 18, '{uno/62/nero|9.30}', { f: 'garamond', v: 'b', c: 15 }], ['t', 22.2, 33.1, 90, 'Benedizione e processione', { f: 'garamond', c: 15 }],
  ['t', .2, 41.7, 18, '{uno/62/nero|10.00}', { f: 'garamond', v: 'b', c: 15 }], ['t', 22.2, 41.7, 90, 'Messa cantata, con la Passione', { f: 'garamond', c: 15 }],
  ['t', .2, 50.3, 18, '{uno/62/nero|18.00}', { f: 'garamond', v: 'b', c: 15 }], ['t', 22.2, 50.3, 90, 'Vespri e Compieta', { f: 'garamond', c: 15 }],
  ['t', .2, 60.1, 112, 'domenica 9 aprile 2028', { f: 'garamond', v: 'i', c: 14, al: 'r' }] ] });
MATERIALE({ id: 'te-due-sale', n: 'Due sale in parallelo', c: 'testi', s: 'programma', k: 'sessioni parallele convegno tabella aule', w: 126.3, h: 58.2, p: [
  ['r', .1, 0, 54, 9.6, { f: 'nero' }], ['r', 72.1, 0, 54, 9.6, { f: 'nero' }], ['d', 'M0 25.6H126M0 42.6H126', { s: 'nero/40', sp: .25, x: .1 }], ['t', 3.1, 3.2, 48, 'Sala del Pozzo', { f: 'plexc', v: 'b', c: 14, col: 'carta' }],
  ['t', 75.1, 3.2, 48, 'Aula magna', { f: 'plexc', v: 'b', c: 14, col: 'carta' }], ['t', 56.1, 15, 14, '10', { f: 'plexc', v: 'b', c: 21, al: 'c', col: 'uno/62/nero' }],
  ['t', .1, 13.6, 54, '*Bassi*\nCarte che mentono', { f: 'plexc', c: 13.4, il: 17.6 }], ['t', 72.1, 13.6, 54, '*Neri*\nIl prezzo del sale', { f: 'plexc', c: 13.4, il: 17.6 }],
  ['t', 56.1, 32, 14, '12', { f: 'plexc', v: 'b', c: 21, al: 'c', col: 'uno/62/nero' }], ['t', .1, 30.6, 54, '*Ferri*\nLeggere un registro', { f: 'plexc', c: 13.4, il: 17.6 }],
  ['t', 72.1, 30.6, 54, '*Morandi*\nMura, porte, dazi', { f: 'plexc', c: 13.4, il: 17.6 }], ['t', 56.1, 49, 14, '15', { f: 'plexc', v: 'b', c: 21, al: 'c', col: 'uno/62/nero' }],
  ['t', .1, 47.6, 54, '*Conti*\nTre mappe del 1681', { f: 'plexc', c: 13.4, il: 17.6 }], ['t', 72.1, 47.6, 54, '*Galli*\nChi pagava i ponti', { f: 'plexc', c: 13.4, il: 17.6 }] ] });
MATERIALE({ id: 'te-turni', n: 'Tabella dei turni', c: 'testi', s: 'programma', k: 'volontari griglia settimana mattina sera quadretti', w: 123, h: 48.5, p: [
  ['r', 35, 8.6, 16, 9, { f: 'uno' }], ['r', 53, 8.6, 16, 9, { f: 'uno' }], ['r', 89, 8.6, 16, 9, { f: 'uno' }], ['r', 35, 19.6, 16, 9, { f: 'uno' }], ['r', 71, 19.6, 16, 9, { f: 'uno' }], ['r', 107, 19.6, 16, 9, { f: 'uno' }],
  ['r', 53, 30.6, 16, 9, { f: 'uno' }], ['r', 71, 30.6, 16, 9, { f: 'uno' }], ['r', 107, 30.6, 16, 9, { f: 'uno' }], ['r', 71.2, 8.8, 15.6, 8.6, { s: 'nero/50', sp: .3 }], ['r', 107.2, 8.8, 15.6, 8.6, { s: 'nero/50', sp: .3 }],
  ['r', 53.2, 19.8, 15.6, 8.6, { s: 'nero/50', sp: .3 }], ['r', 89.2, 19.8, 15.6, 8.6, { s: 'nero/50', sp: .3 }], ['r', 35.2, 30.8, 15.6, 8.6, { s: 'nero/50', sp: .3 }], ['r', 89.2, 30.8, 15.6, 8.6, { s: 'nero/50', sp: .3 }],
  ['t', 35, .6, 16, 'lun', { f: 'ssans', v: 'sb', c: 14, al: 'c' }], ['t', 53, .6, 16, 'mar', { f: 'ssans', v: 'sb', c: 14, al: 'c' }], ['t', 71, .6, 16, 'mer', { f: 'ssans', v: 'sb', c: 14, al: 'c' }],
  ['t', 89, .6, 16, 'gio', { f: 'ssans', v: 'sb', c: 14, al: 'c' }], ['t', 107, .6, 16, 'ven', { f: 'ssans', v: 'sb', c: 14, al: 'c' }], ['t', 0, 11.4, 33, 'mattina', { f: 'ssans', c: 14 }],
  ['t', 0, 22.4, 33, 'pomeriggio', { f: 'ssans', c: 14 }], ['t', 0, 33.4, 33, 'sera', { f: 'ssans', c: 14 }], ['r', 0, 44, 4, 4, { f: 'uno' }], ['t', 7, 44.4, 110, 'coperto; gli altri aspettano un nome', { f: 'ssans', c: 13 }] ] });
MATERIALE({ id: 'te-ore-monastiche', n: 'Le ore del monastero', c: 'testi', s: 'programma', k: 'lodi vespri preghiera ritiro giornata monaci', w: 50.7, h: 73.2, p: [
  ['t', -25.9, 2.1, 92, 'Le ore', { f: 'cormorant', v: 'i', c: 38, al: 'c' }], ['fig', 'fregio', 20.1, 17.1, 40, { tipo: 'croce', al: 'c', f: 'uno' }],
  ['t', -25.9, 27.1, 40, '5.00', { f: 'garamond', c: 17, al: 'r', col: 'uno/62/nero' }], ['t', 21.1, 27.1, 45, 'Mattutino', { f: 'garamond', c: 17 }],
  ['t', -25.9, 37.3, 40, '7.00', { f: 'garamond', c: 17, al: 'r', col: 'uno/62/nero' }], ['t', 21.1, 37.3, 45, 'Lodi e Messa', { f: 'garamond', c: 17 }],
  ['t', -25.9, 47.5, 40, '12.15', { f: 'garamond', c: 17, al: 'r', col: 'uno/62/nero' }], ['t', 21.1, 47.5, 45, 'Sesta', { f: 'garamond', c: 17 }],
  ['t', -25.9, 57.7, 40, '18.30', { f: 'garamond', c: 17, al: 'r', col: 'uno/62/nero' }], ['t', 21.1, 57.7, 45, 'Vespri', { f: 'garamond', c: 17 }],
  ['t', -25.9, 67.9, 40, '20.45', { f: 'garamond', c: 17, al: 'r', col: 'uno/62/nero' }], ['t', 21.1, 67.9, 45, 'Compieta', { f: 'garamond', c: 17 }] ] });
MATERIALE({ id: 'te-ore-grandi', n: 'Tre ore in grande', c: 'testi', s: 'programma', k: 'festa sagra appuntamenti numeri giornata', w: 121, h: 69.5, p: [
  ['l', .5, .5, 120.5, .5, { s: 'uno', sp: 1 }], ['t', .5, 4.5, 34, '9', { f: 'archivo', c: 52 }], ['t', 42.5, 4.9, 78, 'Camminata', { f: 'archivo', c: 18 }],
  ['t', 42.5, 13.5, 78, 'dal ponte vecchio, sei chilometri', { f: 'plex', c: 13 }], ['l', .5, 24.5, 120.5, 24.5, { s: 'uno', sp: 1 }], ['t', .5, 28.5, 34, '13', { f: 'archivo', c: 52 }],
  ['t', 42.5, 28.9, 78, 'Tavola lunga', { f: 'archivo', c: 18 }], ['t', 42.5, 37.5, 78, 'ognuno porta un piatto e una sedia', { f: 'plex', c: 13 }], ['l', .5, 48.5, 120.5, 48.5, { s: 'uno', sp: 1 }],
  ['t', .5, 52.5, 34, '17', { f: 'archivo', c: 52 }], ['t', 42.5, 52.9, 78, 'Banda in piazza', { f: 'archivo', c: 18 }], ['t', 42.5, 61.5, 78, 'e poi si balla fino a sera', { f: 'plex', c: 13 }] ] });
MATERIALE({ id: 'te-lezioni', n: 'Piano delle lezioni', c: 'testi', s: 'programma', k: 'corso moduli numeri due colonne studio', w: 122.3, h: 60.8, p: [
  ['l', 60, .7, 60, 60.7, { s: 'nero/40', sp: .25 }], ['t', 0, .7, 15, 'I', { f: 'cardo', c: 22, col: 'uno/62/nero' }], ['t', 17, 1.1, 41, 'L’alfabeto', { f: 'cardo', v: 'b', c: 16 }],
  ['t', 17, 8.3, 41, 'venerdì 8 ottobre', { f: 'cardo', c: 12.4 }], ['t', 0, 22.7, 15, 'II', { f: 'cardo', c: 22, col: 'uno/62/nero' }], ['t', 17, 23.1, 41, 'I casi', { f: 'cardo', v: 'b', c: 16 }],
  ['t', 17, 30.3, 41, 'venerdì 15 ottobre', { f: 'cardo', c: 12.4 }], ['t', 0, 44.7, 15, 'III', { f: 'cardo', c: 22, col: 'uno/62/nero' }], ['t', 17, 45.1, 41, 'Il verbo', { f: 'cardo', v: 'b', c: 16 }],
  ['t', 17, 52.3, 41, 'venerdì 22 ottobre', { f: 'cardo', c: 12.4 }], ['t', 66, .7, 15, 'IV', { f: 'cardo', c: 22, col: 'uno/62/nero' }], ['t', 83, 1.1, 41, 'Le particelle', { f: 'cardo', v: 'b', c: 16 }],
  ['t', 83, 8.3, 41, 'venerdì 29 ottobre', { f: 'cardo', c: 12.4 }], ['t', 66, 22.7, 15, 'V', { f: 'cardo', c: 22, col: 'uno/62/nero' }], ['t', 83, 23.1, 41, 'Leggere Marco', { f: 'cardo', v: 'b', c: 16 }],
  ['t', 83, 30.3, 41, 'venerdì 5 novembre', { f: 'cardo', c: 12.4 }], ['t', 66, 44.7, 15, 'VI', { f: 'cardo', c: 22, col: 'uno/62/nero' }], ['t', 83, 45.1, 41, 'Leggere Luca', { f: 'cardo', v: 'b', c: 16 }],
  ['t', 83, 52.3, 41, 'venerdì 12 novembre', { f: 'cardo', c: 12.4 }] ] });

/* ---------- persone ---------- */
MATERIALE({ id: 'te-relatori', n: 'Elenco dei relatori', c: 'testi', s: 'persone', k: 'convegno nomi università chi parla', w: 66.8, h: 70.6, p: [
  ['t', 0, .6, 112, 'Parlano', { f: 'spectral', v: 'i', c: 15, col: 'uno/62/nero' }], ['t', 0, 10, 112, 'Irene Bassi', { f: 'spectral', v: 'b', c: 19 }],
  ['t', 0, 17.2, 112, 'storica, Università di Castelmora', { f: 'spectral', c: 13 }], ['t', 0, 26.4, 112, 'Elia Neri', { f: 'spectral', v: 'b', c: 19 }], ['t', 0, 33.6, 112, 'archivista, Archivio civico', { f: 'spectral', c: 13 }],
  ['t', 0, 42.8, 112, 'Anna Ferri', { f: 'spectral', v: 'b', c: 19 }], ['t', 0, 50, 112, 'restauratrice di libri', { f: 'spectral', c: 13 }], ['t', 0, 59.2, 112, 'Marta Morandi', { f: 'spectral', v: 'b', c: 19 }],
  ['t', 0, 66.4, 112, 'maestra di coro', { f: 'spectral', c: 13 }] ] });
MATERIALE({ id: 'te-relatori-due', n: 'Relatori su due colonne', c: 'testi', s: 'persone', k: 'nomi enti griglia convegno moderno', w: 126.7, h: 53.1, p: [
  ['l', .4, .4, 60.4, .4, { s: 'uno', sp: .7 }], ['t', .4, 4, 60, 'Bassi', { f: 'jost', v: 'b', c: 18 }], ['t', .4, 10.8, 34, 'Irene', { f: 'jost', c: 13 }], ['t', 26.4, 10.8, 34, 'Castelmora', { f: 'jost', c: 13, al: 'r' }],
  ['l', 66.4, .4, 126.4, .4, { s: 'uno', sp: .7 }], ['t', 66.4, 4, 60, 'Conti', { f: 'jost', v: 'b', c: 18 }], ['t', 66.4, 10.8, 34, 'Pietro', { f: 'jost', c: 13 }], ['t', 92.4, 10.8, 34, 'San Vito', { f: 'jost', c: 13, al: 'r' }],
  ['l', .4, 19.4, 60.4, 19.4, { s: 'uno', sp: .7 }], ['t', .4, 23, 60, 'Ferri', { f: 'jost', v: 'b', c: 18 }], ['t', .4, 29.8, 34, 'Anna', { f: 'jost', c: 13 }], ['t', 26.4, 29.8, 34, 'Castelmora', { f: 'jost', c: 13, al: 'r' }],
  ['l', 66.4, 19.4, 126.4, 19.4, { s: 'uno', sp: .7 }], ['t', 66.4, 23, 60, 'Galli', { f: 'jost', v: 'b', c: 18 }], ['t', 66.4, 29.8, 34, 'Teresa', { f: 'jost', c: 13 }],
  ['t', 92.4, 29.8, 34, 'Montalto', { f: 'jost', c: 13, al: 'r' }], ['l', .4, 38.4, 60.4, 38.4, { s: 'uno', sp: .7 }], ['t', .4, 42, 60, 'Morandi', { f: 'jost', v: 'b', c: 18 }], ['t', .4, 48.8, 34, 'Marta', { f: 'jost', c: 13 }],
  ['t', 26.4, 48.8, 34, 'Ripa Alta', { f: 'jost', c: 13, al: 'r' }], ['l', 66.4, 38.4, 126.4, 38.4, { s: 'uno', sp: .7 }], ['t', 66.4, 42, 60, 'Neri', { f: 'jost', v: 'b', c: 18 }],
  ['t', 66.4, 48.8, 34, 'Elia', { f: 'jost', c: 13 }], ['t', 92.4, 48.8, 34, 'Castelmora', { f: 'jost', c: 13, al: 'r' }] ] });
MATERIALE({ id: 'te-dialogo', n: 'Due voci in dialogo', c: 'testi', s: 'persone', k: 'conversazione incontro due nomi e commerciale', w: 107.7, h: 33.2, p: [
  ['t', 37.9, 1.2, 30, '&', { f: 'caslon', v: 'i', c: 66, col: 'uno/80/nero', al: 'c' }], ['t', -9.1, .2, 44, 'Anna\nFerri', { f: 'caslon', v: 'b', c: 26, il: 28, al: 'r' }],
  ['t', 70.9, .2, 44, 'Elia\nNeri', { f: 'caslon', v: 'b', c: 26, il: 28 }], ['t', -9.1, 23.2, 44, 'ha restaurato\nil registro del 1427', { f: 'caslon', v: 'i', c: 12, il: 16.4, al: 'r' }],
  ['t', 70.9, 23.2, 44, 'lo ha letto\nfino all’ultima riga', { f: 'caslon', v: 'i', c: 12, il: 16.4 }] ] });
MATERIALE({ id: 'te-cartellone', n: 'Cartellone di teatro', c: 'testi', s: 'persone', k: 'spettacolo attori righe piene manifesto compagnia', w: 116.9, h: 83.2, p: [
  ['righe', .5, -.3, 116, [['LA COMPAGNIA DEL MULINO', { f: 'oswald' }], ['presenta', { f: 'caslon', v: 'i', max: 17 }], ['L’eredità', { f: 'abril', col: 'uno/80/nero' }], ['commedia in tre atti e una cena', { f: 'caslon', v: 'i' }]], { al: 'c' }, 4.6],
  ['l', .5, 64.7, 116.5, 64.7, { s: 'nero', sp: .9 }], ['l', .5, 66.3, 116.5, 66.3, { s: 'nero', sp: .25 }], ['t', .5, 70.7, 116, 'Teresa Galli · Pietro Conti · Marta Morandi', { f: 'oswald', c: 14, al: 'c' }],
  ['t', .5, 78.3, 116, 'regia di Elia Neri', { f: 'caslon', v: 'i', c: 14, al: 'c' }] ] });
MATERIALE({ id: 'te-personaggi', n: 'Personaggi e interpreti', c: 'testi', s: 'persone', k: 'teatro attori ruoli puntini recita', w: 112, h: 44.2, p: [
  ['d', 'M47.0 3.0h.01M49.2 3.0h.01M51.4 3.0h.01M53.6 3.0h.01M55.8 3.0h.01M58.0 3.0h.01M60.2 3.0h.01M62.4 3.0h.01M64.6 3.0h.01M66.8 3.0h.01M69.0 3.0h.01M71.2 3.0h.01', { s: 'nero/60', sp: .5, tondo: 1, y: 1.2 }],
  ['t', 0, 1.2, 46, 'Il notaio', { f: 'crimson', v: 'i', c: 16 }], ['t', 75, 1.2, 37, 'Pietro Conti', { f: 'crimson', v: 'sb', c: 16, al: 'r' }],
  ['d', 'M47.0 12.6h.01M49.2 12.6h.01M51.4 12.6h.01M53.6 12.6h.01M55.8 12.6h.01M58.0 12.6h.01M60.2 12.6h.01M62.4 12.6h.01M64.6 12.6h.01M66.8 12.6h.01M69.0 12.6h.01M71.2 12.6h.01', { s: 'nero/60', sp: .5, tondo: 1, y: 1.2 }],
  ['t', 0, 10.8, 46, 'La vedova', { f: 'crimson', v: 'i', c: 16 }], ['t', 75, 10.8, 37, 'Teresa Galli', { f: 'crimson', v: 'sb', c: 16, al: 'r' }],
  ['d', 'M47.0 22.2h.01M49.2 22.2h.01M51.4 22.2h.01M53.6 22.2h.01M55.8 22.2h.01M58.0 22.2h.01M60.2 22.2h.01M62.4 22.2h.01M64.6 22.2h.01M66.8 22.2h.01M69.0 22.2h.01M71.2 22.2h.01', { s: 'nero/60', sp: .5, tondo: 1, y: 1.2 }],
  ['t', 0, 20.4, 46, 'Il figlio lontano', { f: 'crimson', v: 'i', c: 16 }], ['t', 75, 20.4, 37, 'Elia Neri', { f: 'crimson', v: 'sb', c: 16, al: 'r' }],
  ['d', 'M47.0 31.8h.01M49.2 31.8h.01M51.4 31.8h.01M53.6 31.8h.01M55.8 31.8h.01M58.0 31.8h.01M60.2 31.8h.01M62.4 31.8h.01M64.6 31.8h.01M66.8 31.8h.01M69.0 31.8h.01M71.2 31.8h.01', { s: 'nero/60', sp: .5, tondo: 1, y: 1.2 }],
  ['t', 0, 30, 46, 'La vicina', { f: 'crimson', v: 'i', c: 16 }], ['t', 75, 30, 37, 'Marta Morandi', { f: 'crimson', v: 'sb', c: 16, al: 'r' }],
  ['d', 'M47.0 41.4h.01M49.2 41.4h.01M51.4 41.4h.01M53.6 41.4h.01M55.8 41.4h.01M58.0 41.4h.01M60.2 41.4h.01M62.4 41.4h.01M64.6 41.4h.01M66.8 41.4h.01M69.0 41.4h.01M71.2 41.4h.01', { s: 'nero/60', sp: .5, tondo: 1, y: 1.2 }],
  ['t', 0, 39.6, 46, 'Il cane', { f: 'crimson', v: 'i', c: 16 }], ['t', 75, 39.6, 37, 'sé stesso', { f: 'crimson', v: 'sb', c: 16, al: 'r' }] ] });
MATERIALE({ id: 'te-chi-parla', n: 'Una persona, con le iniziali', c: 'testi', s: 'persone', k: 'biografia relatrice autore tondo profilo', w: 120.8, h: 38.5, p: [
  ['e', 19, 19.5, 19, { f: 'uno/62/nero' }], ['e', 19, 19.5, 17, { s: 'carta', sp: .35 }], ['t', 2, 14.1, 34, 'IB', { f: 'cormorant', v: 'sb', c: 50, al: 'c', col: 'carta' }],
  ['t', 45, 1.5, 77, 'Irene Bassi', { f: 'cormorant', v: 'sb', c: 28 }],
  ['t', 45, 13.9, 77, 'Insegna storia medievale a Castelmora. Ha scritto _Monasteri e mercati_ e cura l’edizione dei registri della pieve. Tiene le api.', { f: 'garamond', c: 13.4, il: 18 }] ] });
MATERIALE({ id: 'te-patrocinio', n: 'Con il patrocinio di', c: 'testi', s: 'persone', k: 'enti sostegno istituzioni ringraziamenti centro', w: 93.7, h: 41.1, p: [
  ['l', 36.9, .3, 56.9, .3, { s: 'uno', sp: .6 }], ['t', -11.1, 5.3, 116, 'con il patrocinio di', { f: 'garamond', v: 'i', c: 14, al: 'c' }],
  ['t', -11.1, 13.3, 116, 'Comune di Castelmora\nUniversità di Castelmora', { f: 'garamond', v: 'b', c: 15, il: 20, al: 'c' }], ['t', -11.1, 28.9, 116, 'e con l’aiuto di', { f: 'garamond', v: 'i', c: 14, al: 'c' }],
  ['t', -11.1, 36.7, 116, 'Forno Galli, Cartiera di Ripa Alta, sedici volontari', { f: 'garamond', c: 14, al: 'c' }] ] });
MATERIALE({ id: 'te-chi-fa-cosa', n: 'Chi fa che cosa', c: 'testi', s: 'persone', k: 'squadra ruoli incarichi referenti tabella', w: 72.9, h: 45.7, p: [
  ['l', 26.2, .4, 26.2, 45.4, { s: 'uno', sp: .7 }], ['t', -11.8, 1.8, 34, 'accoglienza', { f: 'alegreya', v: 'i', c: 15, al: 'r' }], ['t', 30.2, 1.8, 76, 'Teresa, Pietro', { f: 'alegreya', v: 'b', c: 15 }],
  ['t', -11.8, 13.4, 34, 'cucina', { f: 'alegreya', v: 'i', c: 15, al: 'r' }], ['t', 30.2, 13.4, 76, 'Marta con i ragazzi', { f: 'alegreya', v: 'b', c: 15 }],
  ['t', -11.8, 25, 34, 'suono e luci', { f: 'alegreya', v: 'i', c: 15, al: 'r' }], ['t', 30.2, 25, 76, 'Elia', { f: 'alegreya', v: 'b', c: 15 }], ['t', -11.8, 36.6, 34, 'pulizie', { f: 'alegreya', v: 'i', c: 15, al: 'r' }],
  ['t', 30.2, 36.6, 76, 'chi resta per ultimo', { f: 'alegreya', v: 'b', c: 15 }] ] });

/* ---------- contatti ---------- */
MATERIALE({ id: 'te-contatti-tre', n: 'Contatti su tre colonne', c: 'testi', s: 'contatti', k: 'piede telefono email indirizzo segreteria', w: 128.5, h: 21.7, p: [
  ['l', .3, .3, 128.3, .3, { s: 'nero', sp: .5 }], ['t', .3, 4.3, 42, 'Dove', { f: 'plexc', v: 'b', c: 14, col: 'uno/62/nero' }], ['t', .3, 11.3, 42, 'vicolo San Girolamo 6\nCastelmora', { f: 'plexc', c: 13, il: 17.4 }],
  ['t', 43.3, 4.3, 53, 'Scrivere', { f: 'plexc', v: 'b', c: 14, col: 'uno/62/nero' }], ['t', 43.3, 11.3, 53, 'info@castelmora.example\nrisponde Teresa', { f: 'plexc', c: 13, il: 17.4 }],
  ['t', 100.3, 4.3, 28, 'Chiamare', { f: 'plexc', v: 'b', c: 14, col: 'uno/62/nero' }], ['t', 100.3, 11.3, 28, '000 000 0148\nlun-ven, 9-13', { f: 'plexc', c: 13, il: 17.4 }] ] });
MATERIALE({ id: 'te-contatti-fascia', n: 'Contatti in una fascia', c: 'testi', s: 'contatti', k: 'piede riga barra colore sito telefono', w: 128, h: 13, p: [
  ['r', 0, 0, 128, 13, { f: 'nero' }], ['t', 5, 4.9, 44, 'Centro studi', { f: 'plexc', v: 'b', c: 14, col: 'carta' }], ['t', 40, 5, 46, 'castelmora.example', { f: 'plexc', c: 13, col: 'carta', al: 'c' }],
  ['t', 88, 5, 35, '000 000 0148', { f: 'plexc', c: 13, col: 'carta', al: 'r' }] ] });
MATERIALE({ id: 'te-contatti-cartolina', n: 'Indirizzo da cartolina', c: 'testi', s: 'contatti', k: 'posta spedire lettera righe francobollo', w: 110.1, h: 46.3, p: [
  ['l', 40, .2, 40, 46.2, { s: 'nero', sp: .3 }], ['d', 'M48 9H110M48 21H110M48 33H110M48 45H110', { s: 'nero/50', sp: .25, y: .2 }],
  ['t', 0, 1.2, 36, 'Scrivici\nuna\nlettera', { f: 'fell', v: 'i', c: 24, il: 28, col: 'uno/62/nero' }], ['t', 0, 38.2, 36, 'si risponde a mano', { f: 'fell', c: 12 }],
  ['t', 49, 4.2, 61, 'Biblioteca del Chiostro', { f: 'elite', c: 13 }], ['t', 49, 16.2, 61, 'vicolo San Girolamo 6', { f: 'elite', c: 13 }], ['t', 49, 28.2, 61, 'Castelmora', { f: 'elite', c: 13 }],
  ['t', 49, 40.2, 61, 'posta@chiostro.example', { f: 'elite', c: 12.4 }] ] });
MATERIALE({ id: 'te-orari-segreteria', n: 'Quando siamo aperti', c: 'testi', s: 'contatti', k: 'apertura segreteria giorni ufficio chiuso', w: 96.2, h: 54, p: [
  ['t', .1, .9, 96, 'Siamo aperti', { f: 'atkinson', v: 'b', c: 22 }], ['l', .1, 12.3, 96.1, 12.3, { s: 'nero/40', sp: .2 }], ['t', .1, 15.1, 38, 'lunedì', { f: 'atkinson', c: 14 }],
  ['t', 40.1, 15.1, 26, '9-13', { f: 'atkinson', v: 'b', c: 14 }], ['t', 70.1, 15.1, 26, 'chiuso', { f: 'atkinson', v: 'i', c: 14 }], ['l', .1, 20.9, 96.1, 20.9, { s: 'nero/40', sp: .2 }],
  ['t', .1, 23.7, 38, 'martedì', { f: 'atkinson', c: 14 }], ['t', 40.1, 23.7, 26, '9-13', { f: 'atkinson', v: 'b', c: 14 }], ['t', 70.1, 23.7, 26, '15-18', { f: 'atkinson', v: 'b', c: 14 }],
  ['l', .1, 29.5, 96.1, 29.5, { s: 'nero/40', sp: .2 }], ['t', .1, 32.3, 38, 'mercoledì', { f: 'atkinson', c: 14 }], ['t', 40.1, 32.3, 26, 'chiuso', { f: 'atkinson', v: 'i', c: 14 }],
  ['t', 70.1, 32.3, 26, '15-18', { f: 'atkinson', v: 'b', c: 14 }], ['l', .1, 38.1, 96.1, 38.1, { s: 'nero/40', sp: .2 }], ['t', .1, 40.9, 38, 'giovedì', { f: 'atkinson', c: 14 }],
  ['t', 40.1, 40.9, 26, '9-13', { f: 'atkinson', v: 'b', c: 14 }], ['t', 70.1, 40.9, 26, '15-18', { f: 'atkinson', v: 'b', c: 14 }], ['l', .1, 46.7, 96.1, 46.7, { s: 'nero/40', sp: .2 }],
  ['t', .1, 49.5, 38, 'venerdì', { f: 'atkinson', c: 14 }], ['t', 40.1, 49.5, 26, '9-12', { f: 'atkinson', v: 'b', c: 14 }], ['t', 70.1, 49.5, 26, 'chiuso', { f: 'atkinson', v: 'i', c: 14 }] ] });
MATERIALE({ id: 'te-telefono', n: 'Numero di telefono grande', c: 'testi', s: 'contatti', k: 'chiamare centralino prenotare aiuto cifre', w: 123.4, h: 35.1, p: [
  ['t', .7, .4, 122, 'chiama Teresa, risponde sempre', { f: 'nunito', c: 15 }], ['t', .7, 9, 122, '000 000 0148', { f: 'nunito', v: 'bk', col: 'uno/80/nero', adatta: 1, max: 54 }],
  ['l', .7, 26.8, 122.7, 26.8, { s: 'uno', sp: 1.4 }], ['t', .7, 30.8, 122, 'dalle 8 alle 20, anche la domenica', { f: 'nunito', c: 13 }] ] });
MATERIALE({ id: 'te-carta-intestata', n: 'Testata da carta intestata', c: 'testi', s: 'contatti', k: 'lettera ente intestazione ufficio sobria', w: 128.3, h: 19.4, p: [
  ['fig', 'lucerna', .2, -.3, 19, { f: 'uno', f2: 'due' }], ['t', 25.2, .7, 60, 'Centro studi\ndi Castelmora', { f: 'sserif', v: 'sb', c: 17, il: 21 }],
  ['t', 82.2, .9, 46, 'via Lunga 40\n000 000 0148\nstudi.example', { f: 'sserif', c: 12, il: 16.4, al: 'r' }], ['l', .2, 19.3, 128.2, 19.3, { s: 'nero', sp: .3 }] ] });
MATERIALE({ id: 'te-firma-ente', n: 'Firma dell’ente', c: 'testi', s: 'contatti', k: 'organizza promotore logo parrocchia piede', w: 72.6, h: 35.2, p: [
  ['fig', 'chiesetta', 36.3, 0, 13, { al: 'c', f: 'uno' }], ['t', -8.7, 17, 90, 'Parrocchia di San Girolamo', { f: 'garamond', v: 'b', c: 18, al: 'c' }],
  ['t', -8.7, 24.6, 90, 'piazza della Pieve, Castelmora', { f: 'garamond', c: 13.4, al: 'c' }], ['t', -8.7, 31, 90, 'sangirolamo.example', { f: 'garamond', v: 'i', c: 13.4, al: 'c' }] ] });
MATERIALE({ id: 'te-firma-mano', n: 'Firma a mano', c: 'testi', s: 'contatti', k: 'lettera presidente direttrice autografo saluti', w: 66.3, h: 34.8, p: [
  ['t', -5.9, 1, 78, 'La direttrice', { f: 'crimson', c: 14, al: 'c' }], ['t', -5.9, 10.6, 78, 'Irene Bassi', { f: 'vibes', c: 40, al: 'c', col: 'uno/80/nero' }], ['l', .1, 27, 66.1, 27, { s: 'nero', sp: .25 }],
  ['t', -5.9, 31, 78, 'Castelmora, 12 gennaio 2028', { f: 'crimson', v: 'i', c: 13, al: 'c' }] ] });

/* ---------- luogo ---------- */
MATERIALE({ id: 'te-dove-siamo', n: 'Dove siamo, con la piantina', c: 'testi', s: 'luogo', k: 'mappa strade piazza fiume arrivare', w: 116.7, h: 60.4, p: [
  ['r', 1.2, 1.2, 60, 58, { f: 'uno/15' }], ['d', 'M0 44Q18 36 30 44Q44 53 60 43V51Q44 61 30 52Q18 44 0 52z', { f: 'tre/45', x: 1.2, y: 1.2 }],
  ['d', 'M0 14L60 24M22 0L15 58M44 0L40 58M0 32L42 35', { s: 'carta', sp: 2.4, x: 1.2, y: 1.2 }], ['r', 25.8, 22.2, 13.4, 10, { f: 'uno/45' }],
  ['d', 'M31 26C27.6 21 24 18.6 24 14.6A7 7 0 0 1 38 14.6C38 18.6 34.4 21 31 26z', { f: 'nero', x: 1.2, y: 1.2 }], ['e', 32.2, 15.8, 2.6, { f: 'carta' }], ['t', 68.2, 2.2, 59, 'Dove siamo', { f: 'plexs', v: 'b', c: 21 }],
  ['t', 68.2, 14.2, 59, 'Sala del Pozzo\nvicolo San Girolamo 6\nCastelmora', { f: 'plexs', c: 13.4, il: 18.6 }],
  ['t', 68.2, 37.2, 59, 'Dal ponte vecchio si\nsale a sinistra: è il\nportone verde.', { f: 'plexs', v: 'i', c: 13, il: 18 }] ] });
MATERIALE({ id: 'te-come-arrivare', n: 'Come arrivare', c: 'testi', s: 'luogo', k: 'treno auto piedi parcheggio trasporti segni', w: 100.3, h: 46, p: [
  ['fig', 'cammino', 6, 0, 12, { al: 'c', hmax: 12, f: 'uno' }], ['t', 20, .8, 102, 'A piedi', { f: 'ssans', v: 'sb', c: 16 }], ['t', 20, 7.6, 102, 'dieci minuti dalla piazza, tutta in piano', { f: 'ssans', c: 13.4 }],
  ['fig', 'treno', 6, 17, 12, { al: 'c', hmax: 12, f: 'uno' }], ['t', 20, 17.8, 102, 'In treno', { f: 'ssans', v: 'sb', c: 16 }], ['t', 20, 24.6, 102, 'fermata Castelmora, poi navetta alle 8.40', { f: 'ssans', c: 13.4 }],
  ['fig', 'parcheggio', 6, 34, 12, { al: 'c', hmax: 12, f: 'uno' }], ['t', 20, 34.8, 102, 'In auto', { f: 'ssans', v: 'sb', c: 16 }], ['t', 20, 41.6, 102, 'si lascia al mulino, sotto i tigli', { f: 'ssans', c: 13.4 }] ] });
MATERIALE({ id: 'te-fermate', n: 'Fermate della linea', c: 'testi', s: 'luogo', k: 'autobus metropolitana percorso capolinea navetta', w: 126, h: 38.3, p: [
  ['l', 4, 26, 122, 26, { s: 'uno', sp: 2.6 }], ['e', 4, 26, 2.6, { f: 'carta', s: 'uno', sp: 1 }], ['e', 33, 26, 2.6, { f: 'carta', s: 'uno', sp: 1 }], ['e', 62, 26, 2.6, { f: 'carta', s: 'uno', sp: 1 }],
  ['e', 91, 26, 4, { f: 'carta', s: 'nero', sp: 1.6 }], ['e', 122, 26, 2.6, { f: 'carta', s: 'uno', sp: 1 }], ['r', 0, 0, 24, 10, { f: 'uno/62/nero' }],
  ['t', 1, 3.4, 22, 'linea 4', { f: 'jost', v: 'b', c: 14, al: 'c', col: 'carta' }], ['t', 28, 3.4, 98, 'una corsa ogni venti minuti', { f: 'jost', c: 14 }], ['t', 0, 34, 30, 'Stazione', { f: 'jost', v: 'r', c: 13, al: 'l' }],
  ['t', 18, 34, 30, 'Ponte', { f: 'jost', v: 'r', c: 13, al: 'c' }], ['t', 47, 34, 30, 'Mercato', { f: 'jost', v: 'r', c: 13, al: 'c' }], ['t', 76, 34, 30, 'Chiostro', { f: 'jost', v: 'b', c: 13, al: 'c' }],
  ['t', 102, 34, 24, 'Colle', { f: 'jost', v: 'r', c: 13, al: 'r' }], ['t', 71, 15.4, 40, 'si scende qui', { f: 'jost', v: 'i', c: 13, al: 'c', col: 'uno/62/nero' }] ] });
MATERIALE({ id: 'te-ingresso', n: 'Si entra di qua', c: 'testi', s: 'luogo', k: 'freccia direzione ingresso cortile porta', w: 112.4, h: 35.2, p: [
  ['d', 'M0 13H22V2L42 19L22 36V25H0z', { f: 'uno', y: -.8 }], ['t', 50, 1.2, 66, 'Si entra\ndal cortile', { f: 'dmserif', c: 29, il: 31 }],
  ['t', 50, 25.2, 66, 'il portone sulla piazza resta chiuso\nfino a marzo 2028', { f: 'ssans', c: 12.4, il: 17 }] ] });
MATERIALE({ id: 'te-tre-sedi', n: 'Tre sedi numerate', c: 'testi', s: 'luogo', k: 'luoghi indirizzi festival itinerario numeri', w: 126.2, h: 35.1, p: [
  ['e', 6, 6, 6, { f: 'uno/62/nero' }], ['t', 0, 2.8, 12, '1', { f: 'fraunces', v: 'b', c: 20, al: 'c', col: 'carta' }], ['t', 15, 1, 25, 'mostra', { f: 'fraunces', v: 'i', c: 13 }], ['l', 15, 8, 38, 8, { s: 'uno', sp: .4 }],
  ['t', 0, 16.4, 40, 'Biblioteca', { f: 'fraunces', v: 'b', c: 17 }], ['t', 0, 24.4, 40, 'via Lunga 40', { f: 'fraunces', c: 13, il: 18 }], ['e', 50, 6, 6, { f: 'uno/62/nero' }],
  ['t', 44, 2.8, 12, '2', { f: 'fraunces', v: 'b', c: 20, al: 'c', col: 'carta' }], ['t', 59, 1, 25, 'concerti', { f: 'fraunces', v: 'i', c: 13 }], ['l', 59, 8, 82, 8, { s: 'uno', sp: .4 }],
  ['t', 44, 16.4, 40, 'Chiostro', { f: 'fraunces', v: 'b', c: 17 }], ['t', 44, 24.4, 40, 'vicolo\nSan Girolamo 6', { f: 'fraunces', c: 13, il: 18 }], ['e', 94, 6, 6, { f: 'uno/62/nero' }],
  ['t', 88, 2.8, 12, '3', { f: 'fraunces', v: 'b', c: 20, al: 'c', col: 'carta' }], ['t', 103, 1, 25, 'pranzo', { f: 'fraunces', v: 'i', c: 13 }], ['l', 103, 8, 126, 8, { s: 'uno', sp: .4 }],
  ['t', 88, 16.4, 40, 'Mulino', { f: 'fraunces', v: 'b', c: 17 }], ['t', 88, 24.4, 40, 'strada\ndel Guado', { f: 'fraunces', c: 13, il: 18 }] ] });
MATERIALE({ id: 'te-indirizzo', n: 'Indirizzo in grande', c: 'testi', s: 'luogo', k: 'via numero civico piazza luogo strada', w: 118.3, h: 36.4, p: [
  ['t', 74.2, 2.3, 44, '40', { f: 'marcellus', c: 80, al: 'r', col: 'uno/80/nero' }], ['t', .2, 2.3, 72, 'via Lunga', { f: 'marcellus', c: 45 }], ['t', .2, 18.7, 74, 'Palazzo dei Notai, primo piano', { f: 'garamond', c: 15 }],
  ['l', .2, 27.7, 118.2, 27.7, { s: 'nero', sp: .3 }], ['t', .2, 31.7, 118, 'Castelmora, fra il ponte e la torre', { f: 'garamond', v: 'i', c: 15 }] ] });

/* ---------- citazioni ---------- */
MATERIALE({ id: 'te-citazione-virgolette', n: 'Citazione con le virgolette', c: 'testi', s: 'citazioni', k: 'frase autore motto grande caporali', w: 108.9, h: 51.8, p: [
  ['t', 0, 3.4, 28, '«', { f: 'abril', c: 120, col: 'uno/80/nero' }], ['t', 32, 1.4, 88, 'Un registro non mente:\ntace, e nel silenzio\nsi capisce tutto.', { f: 'caslon', v: 'i', c: 21, il: 28.6 }],
  ['l', 32, 35.4, 46, 35.4, { s: 'uno', sp: 1 }], ['t', 32, 40.4, 88, 'Elia Morandi', { f: 'caslon', v: 'b', c: 14 }], ['t', 32, 47.4, 88, 'lettera ad Anna Ferri, 1908', { f: 'caslon', c: 12.4 }] ] });
MATERIALE({ id: 'te-citazione-barra', n: 'Citazione con la barra', c: 'testi', s: 'citazioni', k: 'frase rientro moderna sottile autore', w: 109.1, h: 47, p: [
  ['r', 0, 0, 2.4, 47, { f: 'uno' }], ['t', 9, 1, 109, 'Chi restaura un libro\nimpara a fermarsi un attimo\nprima di averlo finito.', { f: 'plexs', v: 'l', c: 22, il: 30 }],
  ['t', 9, 42.4, 109, 'Anna Ferri, restauratrice', { f: 'plexs', v: 'sb', c: 13, col: 'uno/62/nero' }] ] });
MATERIALE({ id: 'te-citazione-epigrafe', n: 'Epigrafe centrata', c: 'testi', s: 'citazioni', k: 'latino frase fregio motto traduzione', w: 88.4, h: 49, p: [
  ['fig', 'fregio', 44.2, -.5, 44, { tipo: 'voluta', al: 'c', f: 'uno' }], ['t', -11.8, 12.5, 112, 'Nihil est in lapide\nquod non fuerit in manu', { f: 'fell', c: 23, il: 28, al: 'c' }],
  ['t', -11.8, 34.1, 112, 'Niente è nella pietra che non sia stato nella mano', { f: 'fell', v: 'i', c: 14, al: 'c', adatta: 1, max: 14.4 }], ['fig', 'fregio', 44.2, 42.5, 9, { tipo: 'tre', al: 'c', f: 'uno' }] ] });
MATERIALE({ id: 'te-citazione-piena', n: 'Citazione su campo pieno', c: 'testi', s: 'citazioni', k: 'frase riquadro nero colore forte', w: 122, h: 63, p: [
  ['r', 0, 0, 122, 54, { f: 'nero' }], ['d', 'M12 54H26L12 63z', { f: 'nero' }], ['t', 9, 9, 104, 'Il pane si divide\nprima di sapere\nquanti siamo.', { f: 'fraunces', v: 'b', c: 27, il: 33, col: 'carta' }],
  ['t', 9, 43.4, 104, 'detto in cucina, mensa di San Girolamo', { f: 'fraunces', c: 13, col: 'carta' }] ] });
MATERIALE({ id: 'te-versi', n: 'Versi numerati', c: 'testi', s: 'citazioni', k: 'poesia strofa lettura righe numeri', w: 84.1, h: 58.2, p: [
  ['t', 6.2, 1.5, 92, 'Guado', { f: 'crimson', v: 'sb', c: 20 }],
  ['t', 6.2, 12.9, 92, 'L’acqua qui è bassa, dice mia madre,\npasseresti anche tu con le scarpe.\nE intanto si alza la gonna,\nmi prende in braccio, conta\ni sassi uno per uno.', { f: 'crimson', c: 15.4, il: 22 }],
  ['t', -5.8, 44, 8, '5', { f: 'crimson', v: 'i', c: 13, al: 'r', col: 'uno/62/nero' }], ['l', 4.2, 12.5, 4.2, 47.5, { s: 'uno', sp: .3 }], ['t', 6.2, 54.5, 92, 'Teresa Galli, _Il lato basso_', { f: 'crimson', c: 13 }] ] });
MATERIALE({ id: 'te-glossa', n: 'Testo con la glossa', c: 'testi', s: 'citazioni', k: 'margine commento manoscritto studio note', w: 111.5, h: 56.3, p: [
  ['l', 38.8, .2, 38.8, 56.2, { s: 'uno', sp: .3 }], ['l', 40, .2, 40, 56.2, { s: 'uno', sp: .3 }], ['t', 45.8, 1.2, 79, 'In principio fu\nil mercato, e il\nmercato era presso\nle mura.', { f: 'cardo', c: 24, il: 32 }],
  ['t', -1.2, 2.2, 36, '{uno/62/nero|a} Chi scrive è un notaio, e si sente.', { f: 'cardo', v: 'i', c: 12.4, il: 16.4, al: 'r' }],
  ['t', -1.2, 26.2, 36, '{uno/62/nero|b} Le mura del 1240, non quelle che si vedono oggi.', { f: 'cardo', v: 'i', c: 12.4, il: 16.4, al: 'r' }] ] });
MATERIALE({ id: 'te-capolettera', n: 'Paragrafo col capolettera', c: 'testi', s: 'citazioni', k: 'introduzione testo colonna iniziale grande', w: 104.1, h: 46.5, p: [
  ['t', 0, 3.3, 26, 'N', { f: 'dmserif', c: 78, col: 'uno/80/nero' }], ['t', 28, 3.5, 88, 'el 1427 qualcuno annotò il\nprezzo del sale su un foglio già\nusato. Sul retro c’era una', { f: 'crimson', c: 16, il: 21.6 }],
  ['t', 0, 26.7, 116, 'preghiera. Per sei secoli si è letto un lato solo.\nQuest’autunno giriamo il foglio: cinque serate,\nun registro, e qualche conto che non torna.', { f: 'crimson', c: 16, il: 21.6 }] ] });

/* ---------- menu ---------- */
MATERIALE({ id: 'te-menu-cena', n: 'Menu della cena', c: 'testi', s: 'menu', k: 'ristorante portate vino centrato serata', w: 84.9, h: 81.8, p: [
  ['t', -9.5, 1.6, 104, 'Cena di San Girolamo', { f: 'cormorant', v: 'sbi', c: 30, al: 'c', col: 'uno/80/nero' }], ['fig', 'fregio', 42.5, 13.6, 34, { tipo: 'foglie', al: 'c', f: 'uno' }],
  ['col', -9.5, 22.6, 104, [['Crostini di fegatini e capperi'], 4.6, ['Zuppa di farro e cavolo nero'], 4.6, ['Coniglio alle olive'], 4.6, ['Cicoria saltata'], 4.6, ['Torta di pane, uvetta e noci'], 7, ['Rosso del Chiostro, acqua di fonte', { v: 'i', c: 14 }], 7, ['28 € con il vino, 14 € i ragazzi', { v: 'b', c: 15, col: 'uno/62/nero' }]], { f: 'garamond', c: 16.4, al: 'c' }] ] });
MATERIALE({ id: 'te-menu-settimana', n: 'Menu della settimana', c: 'testi', s: 'menu', k: 'mensa scuola giorni piatti tabella', w: 122.1, h: 54.3, p: [
  ['r', 0, 0, 17, 9.4, { f: 'uno/62/nero' }], ['l', 21, 9.4, 122, 9.4, { s: 'nero/35', sp: .2 }], ['t', 0, 3, 17, 'lun', { f: 'nunito', v: 'bk', c: 14, al: 'c', col: 'carta' }],
  ['t', 21, 2.6, 72, 'pasta e fagioli', { f: 'nunito', v: 'b', c: 15 }], ['t', 92, 2.8, 30, 'mela', { f: 'nunito', c: 14, al: 'r' }], ['r', 0, 11.2, 17, 9.4, { f: 'nero' }], ['l', 21, 20.6, 122, 20.6, { s: 'nero/35', sp: .2 }],
  ['t', 0, 14.2, 17, 'mar', { f: 'nunito', v: 'bk', c: 14, al: 'c', col: 'carta' }], ['t', 21, 13.8, 72, 'riso, uovo, spinaci', { f: 'nunito', v: 'b', c: 15 }], ['t', 92, 14, 30, 'pera', { f: 'nunito', c: 14, al: 'r' }],
  ['r', 0, 22.4, 17, 9.4, { f: 'uno/62/nero' }], ['l', 21, 31.8, 122, 31.8, { s: 'nero/35', sp: .2 }], ['t', 0, 25.4, 17, 'mer', { f: 'nunito', v: 'bk', c: 14, al: 'c', col: 'carta' }],
  ['t', 21, 25, 72, 'polenta e lenticchie', { f: 'nunito', v: 'b', c: 15 }], ['t', 92, 25.2, 30, 'arancia', { f: 'nunito', c: 14, al: 'r' }], ['r', 0, 33.6, 17, 9.4, { f: 'nero' }], ['l', 21, 43, 122, 43, { s: 'nero/35', sp: .2 }],
  ['t', 0, 36.6, 17, 'gio', { f: 'nunito', v: 'bk', c: 14, al: 'c', col: 'carta' }], ['t', 21, 36.2, 72, 'gnocchi al pomodoro', { f: 'nunito', v: 'b', c: 15 }], ['t', 92, 36.4, 30, 'budino', { f: 'nunito', c: 14, al: 'r' }],
  ['r', 0, 44.8, 17, 9.4, { f: 'uno/62/nero' }], ['l', 21, 54.2, 122, 54.2, { s: 'nero/35', sp: .2 }], ['t', 0, 47.8, 17, 'ven', { f: 'nunito', v: 'bk', c: 14, al: 'c', col: 'carta' }],
  ['t', 21, 47.4, 72, 'minestra e merluzzo', { f: 'nunito', v: 'b', c: 15 }], ['t', 92, 47.6, 30, 'mela', { f: 'nunito', c: 14, al: 'r' }] ] });
MATERIALE({ id: 'te-carta-caffe', n: 'Carta del caffè', c: 'testi', s: 'menu', k: 'bar listino bevande due colonne colazione', w: 122.3, h: 46.4, p: [
  ['fig', 'caffe', .2, 0, 13, { f: 'uno' }], ['t', 18.2, 2.4, 100, 'Caffè del Chiostro', { f: 'fraunces', v: 'b', c: 24 }], ['l', .2, 25, 56.2, 25, { s: 'uno', sp: .3 }], ['t', .2, 18, 40, 'espresso', { f: 'fraunces', c: 15 }],
  ['t', 36.2, 18, 20, '1,20', { f: 'fraunces', v: 'b', c: 15, al: 'r' }], ['l', .2, 35.6, 56.2, 35.6, { s: 'uno', sp: .3 }], ['t', .2, 28.6, 40, 'cappuccino', { f: 'fraunces', c: 15 }],
  ['t', 36.2, 28.6, 20, '1,70', { f: 'fraunces', v: 'b', c: 15, al: 'r' }], ['l', .2, 46.2, 56.2, 46.2, { s: 'uno', sp: .3 }], ['t', .2, 39.2, 40, 'tè in foglia', { f: 'fraunces', c: 15 }],
  ['t', 36.2, 39.2, 20, '2,50', { f: 'fraunces', v: 'b', c: 15, al: 'r' }], ['l', 66.2, 25, 122.2, 25, { s: 'uno', sp: .3 }], ['t', 66.2, 18, 40, 'cioccolata', { f: 'fraunces', c: 15 }],
  ['t', 102.2, 18, 20, '3,00', { f: 'fraunces', v: 'b', c: 15, al: 'r' }], ['l', 66.2, 35.6, 122.2, 35.6, { s: 'uno', sp: .3 }], ['t', 66.2, 28.6, 40, 'ciambella', { f: 'fraunces', c: 15 }],
  ['t', 102.2, 28.6, 20, '1,50', { f: 'fraunces', v: 'b', c: 15, al: 'r' }], ['l', 66.2, 46.2, 122.2, 46.2, { s: 'uno', sp: .3 }], ['t', 66.2, 39.2, 40, 'pane e burro', { f: 'fraunces', c: 15 }],
  ['t', 102.2, 39.2, 20, '2,00', { f: 'fraunces', v: 'b', c: 15, al: 'r' }] ] });

/* ---------- prezzi ---------- */
MATERIALE({ id: 'te-listino', n: 'Listino coi puntini', c: 'testi', s: 'prezzi', k: 'prezzi tariffe servizi elenco costo', w: 116, h: 46.6, p: [
  ['d', 'M97.0 3.1h.01M94.6 3.1h.01M92.2 3.1h.01M89.8 3.1h.01M87.4 3.1h.01M85.0 3.1h.01M82.6 3.1h.01M80.2 3.1h.01M77.8 3.1h.01M75.4 3.1h.01M73.0 3.1h.01M70.6 3.1h.01M68.2 3.1h.01M65.8 3.1h.01M63.4 3.1h.01M61.0 3.1h.01', { s: 'uno', sp: .55, tondo: 1, y: .6 }],
  ['t', 0, .6, 80, 'Rilegatura in tela', { f: 'sserif', c: 16 }], ['t', 98, .6, 18, '45 €', { f: 'sserif', v: 'b', c: 16, al: 'r' }],
  ['d', 'M97.0 13.3h.01M94.6 13.3h.01M92.2 13.3h.01M89.8 13.3h.01M87.4 13.3h.01M85.0 13.3h.01M82.6 13.3h.01M80.2 13.3h.01M77.8 13.3h.01M75.4 13.3h.01M73.0 13.3h.01M70.6 13.3h.01M68.2 13.3h.01M65.8 13.3h.01M63.4 13.3h.01', { s: 'uno', sp: .55, tondo: 1, y: .6 }],
  ['t', 0, 10.8, 80, 'Rilegatura in pelle', { f: 'sserif', c: 16 }], ['t', 98, 10.8, 18, '90 €', { f: 'sserif', v: 'b', c: 16, al: 'r' }],
  ['d', 'M97.0 23.5h.01M94.6 23.5h.01M92.2 23.5h.01M89.8 23.5h.01M87.4 23.5h.01M85.0 23.5h.01M82.6 23.5h.01M80.2 23.5h.01M77.8 23.5h.01M75.4 23.5h.01', { s: 'uno', sp: .55, tondo: 1, y: .6 }],
  ['t', 0, 21, 80, 'Rammendo di una pagina', { f: 'sserif', c: 16 }], ['t', 98, 21, 18, '6 €', { f: 'sserif', v: 'b', c: 16, al: 'r' }],
  ['d', 'M97.0 33.7h.01M94.6 33.7h.01M92.2 33.7h.01M89.8 33.7h.01M87.4 33.7h.01M85.0 33.7h.01M82.6 33.7h.01M80.2 33.7h.01M77.8 33.7h.01M75.4 33.7h.01M73.0 33.7h.01M70.6 33.7h.01M68.2 33.7h.01M65.8 33.7h.01M63.4 33.7h.01M61.0 33.7h.01', { s: 'uno', sp: .55, tondo: 1, y: .6 }],
  ['t', 0, 31.2, 80, 'Scatola su misura', { f: 'sserif', c: 16 }], ['t', 98, 31.2, 18, '38 €', { f: 'sserif', v: 'b', c: 16, al: 'r' }],
  ['d', 'M97.0 43.9h.01M94.6 43.9h.01M92.2 43.9h.01M89.8 43.9h.01M87.4 43.9h.01M85.0 43.9h.01M82.6 43.9h.01M80.2 43.9h.01M77.8 43.9h.01M75.4 43.9h.01M73.0 43.9h.01M70.6 43.9h.01M68.2 43.9h.01M65.8 43.9h.01M63.4 43.9h.01M61.0 43.9h.01M58.6 43.9h.01M56.2 43.9h.01M53.8 43.9h.01M51.4 43.9h.01M49.0 43.9h.01M46.6 43.9h.01M44.2 43.9h.01', { s: 'uno', sp: .55, tondo: 1, y: .6 }],
  ['t', 0, 41.4, 80, 'Un consiglio', { f: 'sserif', c: 16 }], ['t', 98, 41.4, 18, 'gratis', { f: 'sserif', v: 'b', c: 16, al: 'r' }] ] });
MATERIALE({ id: 'te-tre-quote', n: 'Tre quote a confronto', c: 'testi', s: 'prezzi', k: 'biglietti ridotto intero sostenitore colonne', w: 126.4, h: 50, p: [
  ['r', 43.2, 0, 40, 50, { f: 'uno/62/nero' }], ['r', .2, 4, 40, 42, { s: 'nero', sp: .4 }], ['r', 86.2, 4, 40, 42, { s: 'nero', sp: .4 }], ['t', 2.2, 10, 36, 'studenti', { f: 'jost', v: 'b', c: 15, al: 'c', col: 'nero' }],
  ['t', 2.2, 19.4, 36, '5 €', { f: 'jost', v: 'b', c: 40, al: 'c', col: 'nero' }], ['t', 1.2, 36, 38, 'con la tessera', { f: 'jost', c: 12.4, al: 'c', col: 'nero' }],
  ['t', 45.2, 10, 36, 'intero', { f: 'jost', v: 'b', c: 15, al: 'c', col: 'carta' }], ['t', 45.2, 19.4, 36, '12 €', { f: 'jost', v: 'b', c: 40, al: 'c', col: 'carta' }],
  ['t', 44.2, 36, 38, 'catalogo compreso', { f: 'jost', c: 12.4, al: 'c', col: 'carta' }], ['t', 88.2, 10, 36, 'sostenitore', { f: 'jost', v: 'b', c: 15, al: 'c', col: 'nero' }],
  ['t', 88.2, 19.4, 36, '30 €', { f: 'jost', v: 'b', c: 40, al: 'c', col: 'nero' }], ['t', 87.2, 36, 38, 'e il nostro grazie', { f: 'jost', c: 12.4, al: 'c', col: 'nero' }] ] });
MATERIALE({ id: 'te-ricevuta', n: 'Conto della spesa', c: 'testi', s: 'prezzi', k: 'scontrino ricevuta totale raccolta fondi macchina', w: 74.3, h: 90.3, p: [
  ['d', 'M0 0H74V90l-3.7 -3l-3.7 3l-3.7 -3l-3.7 3l-3.7 -3l-3.7 3l-3.7 -3l-3.7 3l-3.7 -3l-3.7 3l-3.7 -3l-3.7 3l-3.7 -3l-3.7 3l-3.7 -3l-3.7 3l-3.7 -3l-3.7 3l-3.7 -3l-3.7 3z', { f: 'carta', s: 'nero/50', sp: .25, x: .1, y: .1 }],
  ['d', 'M6 25H68M6 58H68', { s: 'nero', sp: .4, x: .1, y: .1 }], ['t', 5.1, 7.1, 64, 'TETTO DELLA PIEVE', { f: 'courier', v: 'b', c: 14, al: 'c', adatta: 1, max: 14.4 }],
  ['t', 5.1, 14.1, 64, 'preventivo\ndel 7 marzo 2028', { f: 'courier', c: 12, il: 16, al: 'c' }], ['t', 6.1, 30.1, 40, 'tegole\ntravi\nponteggio\nmani', { f: 'courier', c: 13, il: 19 }],
  ['t', 40.1, 30.1, 28, '2.400\n3.150\n1.900\ngratis', { f: 'courier', c: 13, il: 19, al: 'r' }], ['t', 6.1, 63.1, 30, 'TOTALE', { f: 'courier', v: 'b', c: 15 }],
  ['t', 34.1, 63.1, 34, '7.450 €', { f: 'courier', v: 'b', c: 17, al: 'r' }], ['t', 5.1, 73.1, 64, 'raccolti finora: 5.210', { f: 'courier', c: 12, al: 'c', adatta: 1, max: 12.4 }] ] });
MATERIALE({ id: 'te-quota', n: 'Quota: che cosa comprende', c: 'testi', s: 'prezzi', k: 'costo iscrizione viaggio compreso escluso', w: 110.9, h: 48.6, p: [
  ['t', 0, 2.5, 56, '340 €', { f: 'dmserif', c: 58, col: 'uno/80/nero', adatta: 1, max: 58 }], ['t', 0, 21.1, 54, 'a testa, in camera doppia', { f: 'garamond', v: 'i', c: 14 }], ['l', 61, 2.5, 61, 48.5, { s: 'nero', sp: .3 }],
  ['t', 67, 3.5, 55, 'comprende', { f: 'garamond', v: 'b', c: 14 }], ['t', 67, 10.3, 55, 'pullman, quattro notti,\ncolazioni e cene, guida', { f: 'garamond', c: 14, il: 18 }],
  ['t', 67, 28.5, 55, 'non comprende', { f: 'garamond', v: 'b', c: 14 }], ['t', 67, 35.3, 55, 'pranzi, musei e scarpe\nbuone', { f: 'garamond', c: 14, il: 18 }],
  ['t', 0, 30.5, 54, 'acconto di 80 € entro\nvenerdì 25 febbraio 2028', { f: 'garamond', c: 14, il: 18 }] ] });
MATERIALE({ id: 'te-offerta', n: 'Che cosa si fa con l’offerta', c: 'testi', s: 'prezzi', k: 'donazione raccolta fondi scala carità sostegno', w: 118, h: 57.9, p: [
  ['r', 0, 0, 26, 2.4, { f: 'uno/50' }], ['r', 0, 15.6, 46, 2.4, { f: 'uno/50' }], ['r', 0, 31.2, 72, 2.4, { f: 'uno/50' }], ['r', 0, 46.8, 118, 2.4, { f: 'uno' }], ['t', 0, 5.2, 26, '10 €', { f: 'alegreya', v: 'b', c: 19 }],
  ['t', 28, 6, 90, 'un pranzo alla mensa', { f: 'alegreya', c: 15 }], ['t', 0, 20.8, 26, '25 €', { f: 'alegreya', v: 'b', c: 19 }], ['t', 28, 21.6, 90, 'i libri di una bambina', { f: 'alegreya', c: 15 }],
  ['t', 0, 36.4, 26, '60 €', { f: 'alegreya', v: 'b', c: 19 }], ['t', 28, 37.2, 90, 'una settimana di riscaldamento', { f: 'alegreya', c: 15 }], ['t', 0, 52, 26, '150 €', { f: 'alegreya', v: 'b', c: 19 }],
  ['t', 28, 52.8, 90, 'un mese di doposcuola per tre', { f: 'alegreya', c: 15 }] ] });

/* ---------- moduli ---------- */
MATERIALE({ id: 'te-iscrizione', n: 'Modulo d’iscrizione', c: 'testi', s: 'moduli', k: 'compilare nome cognome righe scheda firma', w: 124.3, h: 64.5, p: [
  ['d', 'M0 18H124M0 31H58M66 31H124M0 44H124M66 58H124', { s: 'nero', sp: .25, x: .1, y: .5 }], ['t', .1, .5, 124, 'Mi iscrivo al corso di paleografia', { f: 'plexs', v: 'sb', c: 17 }],
  ['t', .1, 20.5, 124, 'nome e cognome', { f: 'plexs', c: 12 }], ['t', .1, 33.5, 58, 'nata o nato il', { f: 'plexs', c: 12 }], ['t', 66.1, 33.5, 58, 'telefono', { f: 'plexs', c: 12 }],
  ['t', .1, 46.5, 60, 'email', { f: 'plexs', c: 12 }], ['t', 66.1, 60.5, 58, 'firma', { f: 'plexs', c: 12 }], ['t', .1, 55.9, 62, '{uno/62/nero|entro il 30 settembre 2027}', { f: 'plexs', v: 'i', c: 12.6 }] ] });
MATERIALE({ id: 'te-tagliando', n: 'Tagliando da staccare', c: 'testi', s: 'moduli', k: 'forbici ritagliare tratteggio adesione cedola', w: 126.1, h: 45.1, p: [
  ['d', 'M12.0 3h2.4M16.1 3h2.4M20.2 3h2.4M24.3 3h2.4M28.4 3h2.4M32.5 3h2.4M36.6 3h2.4M40.7 3h2.4M44.8 3h2.4M48.9 3h2.4M53.0 3h2.4M57.1 3h2.4M61.2 3h2.4M65.3 3h2.4M69.4 3h2.4M73.5 3h2.4M77.6 3h2.4M81.7 3h2.4M85.8 3h2.4M89.9 3h2.4M94.0 3h2.4M98.1 3h2.4M102.2 3h2.4M106.3 3h2.4M110.4 3h2.4M114.5 3h2.4M118.6 3h2.4M122.7 3h2.4', { s: 'nero', sp: .4, x: .1, y: .1 }],
  ['fig', 'forbici', .1, .1, 8, { f: 'nero' }], ['d', 'M0 24H78M0 36H78', { s: 'nero', sp: .25, x: .1, y: .1 }], ['r', 86.1, 11.1, 40, 34, { f: 'uno/20' }],
  ['t', .1, 12.1, 80, 'Vengo alla cena, siamo in', { f: 'fraunces', v: 'b', c: 15 }], ['t', .1, 26.1, 78, 'nome', { f: 'fraunces', c: 12 }], ['t', .1, 38.1, 78, 'telefono', { f: 'fraunces', c: 12 }],
  ['t', 88.1, 15.5, 36, 'lascialo\nin sacrestia\nentro il\n3 dicembre', { f: 'fraunces', v: 'i', c: 14, il: 19, al: 'c' }] ] });
MATERIALE({ id: 'te-strappini', n: 'Strisce da strappare', c: 'testi', s: 'moduli', k: 'annuncio bacheca telefono linguette ripetizioni', w: 126.4, h: 62.3, p: [
  ['l', .2, 19.8, 126.2, 19.8, { s: 'nero', sp: .4 }],
  ['d', 'M14 18.8v2M14 22.4v2M14 26.0v2M14 29.6v2M14 33.2v2M14 36.8v2M14 40.4v2M14 44.0v2M14 47.6v2M14 51.2v2M14 54.8v2M14 58.4v2M28 18.8v2M28 22.4v2M28 26.0v2M28 29.6v2M28 33.2v2M28 36.8v2M28 40.4v2M28 44.0v2M28 47.6v2M28 51.2v2M28 54.8v2M28 58.4v2M42 18.8v2M42 22.4v2M42 26.0v2M42 29.6v2M42 33.2v2M42 36.8v2M42 40.4v2M42 44.0v2M42 47.6v2M42 51.2v2M42 54.8v2M42 58.4v2M56 18.8v2M56 22.4v2M56 26.0v2M56 29.6v2M56 33.2v2M56 36.8v2M56 40.4v2M56 44.0v2M56 47.6v2M56 51.2v2M56 54.8v2M56 58.4v2M70 18.8v2M70 22.4v2M70 26.0v2M70 29.6v2M70 33.2v2M70 36.8v2M70 40.4v2M70 44.0v2M70 47.6v2M70 51.2v2M70 54.8v2M70 58.4v2M84 18.8v2M84 22.4v2M84 26.0v2M84 29.6v2M84 33.2v2M84 36.8v2M84 40.4v2M84 44.0v2M84 47.6v2M84 51.2v2M84 54.8v2M84 58.4v2M98 18.8v2M98 22.4v2M98 26.0v2M98 29.6v2M98 33.2v2M98 36.8v2M98 40.4v2M98 44.0v2M98 47.6v2M98 51.2v2M98 54.8v2M98 58.4v2M112 18.8v2M112 22.4v2M112 26.0v2M112 29.6v2M112 33.2v2M112 36.8v2M112 40.4v2M112 44.0v2M112 47.6v2M112 51.2v2M112 54.8v2M112 58.4v2', { s: 'nero', sp: .3, x: .2, y: 1.8 }],
  ['t', .2, 1.8, 126, 'Ripetizioni di greco', { f: 'courier', v: 'b', c: 24, al: 'c', adatta: 1, max: 25 }], ['t', .2, 12.2, 126, 'prima lezione gratis, chiedere di Pietro', { f: 'courier', c: 13, al: 'c' }],
  ['t', 5.8, 59.8, 38, '000 000 0148', { f: 'courier', c: 13, rot: -90 }], ['t', 19.8, 59.8, 38, '000 000 0148', { f: 'courier', c: 13, rot: -90 }], ['t', 33.8, 59.8, 38, '000 000 0148', { f: 'courier', c: 13, rot: -90 }],
  ['t', 47.8, 59.8, 38, '000 000 0148', { f: 'courier', c: 13, rot: -90 }], ['t', 61.8, 59.8, 38, '000 000 0148', { f: 'courier', c: 13, rot: -90 }], ['t', 75.8, 59.8, 38, '000 000 0148', { f: 'courier', c: 13, rot: -90 }],
  ['t', 89.8, 59.8, 38, '000 000 0148', { f: 'courier', c: 13, rot: -90 }], ['t', 103.8, 59.8, 38, '000 000 0148', { f: 'courier', c: 13, rot: -90 }], ['t', 117.8, 59.8, 38, '000 000 0148', { f: 'courier', c: 13, rot: -90 }] ] });
MATERIALE({ id: 'te-caselle', n: 'Caselle da segnare', c: 'testi', s: 'moduli', k: 'scelta opzioni crocetta questionario spunta', w: 88.4, h: 49.2, p: [
  ['t', 0, .8, 112, 'Quando puoi dare una mano?', { f: 'ssans', v: 'sb', c: 18 }], ['r', .3, 12.2, 5.6, 5.6, { s: 'nero', sp: .5 }], ['d', 'M1.4 14.4L3 16.4L8 9.6', { s: 'uno', sp: 1.1, tondo: 1, y: .8 }],
  ['t', 11, 13.3, 101, 'sabato mattina, in cucina', { f: 'ssans', c: 14.6 }], ['r', .3, 22.6, 5.6, 5.6, { s: 'nero', sp: .5 }], ['t', 11, 23.7, 101, 'mercoledì pomeriggio, con i compiti', { f: 'ssans', c: 14.6 }],
  ['r', .3, 33, 5.6, 5.6, { s: 'nero', sp: .5 }], ['t', 11, 34.1, 101, 'una sera al mese, a montare le sedie', { f: 'ssans', c: 14.6 }], ['r', .3, 43.4, 5.6, 5.6, { s: 'nero', sp: .5 }],
  ['t', 11, 44.5, 101, 'quando serve: chiamatemi', { f: 'ssans', c: 14.6 }] ] });
MATERIALE({ id: 'te-cinque-mille', n: 'Riquadro del cinque per mille', c: 'testi', s: 'moduli', k: 'codice fiscale firma donazione dichiarazione caselle', w: 118.7, h: 50.7, p: [
  ['r', .4, .4, 118, 50, { s: 'uno', sp: .7 }], ['d', 'M8 19H78', { s: 'nero', sp: .25, x: .4, y: .4 }], ['r', 8.4, 33.4, 7, 9.6, { s: 'nero/60', sp: .3 }], ['r', 16.4, 33.4, 7, 9.6, { s: 'nero/60', sp: .3 }],
  ['r', 24.4, 33.4, 7, 9.6, { s: 'nero/60', sp: .3 }], ['r', 32.4, 33.4, 7, 9.6, { s: 'nero/60', sp: .3 }], ['r', 40.4, 33.4, 7, 9.6, { s: 'nero/60', sp: .3 }], ['r', 48.4, 33.4, 7, 9.6, { s: 'nero/60', sp: .3 }],
  ['r', 56.4, 33.4, 7, 9.6, { s: 'nero/60', sp: .3 }], ['r', 64.4, 33.4, 7, 9.6, { s: 'nero/60', sp: .3 }], ['r', 72.4, 33.4, 7, 9.6, { s: 'nero/60', sp: .3 }], ['r', 80.4, 33.4, 7, 9.6, { s: 'nero/60', sp: .3 }],
  ['r', 88.4, 33.4, 7, 9.6, { s: 'nero/60', sp: .3 }], ['t', 8.4, 6.4, 20, 'firma', { f: 'plexc', c: 12 }], ['t', 26.4, 7.4, 54, 'Teresa Galli', { f: 'vibes', c: 26 }],
  ['t', 8.4, 26.8, 100, 'codice fiscale del beneficiario', { f: 'plexc', c: 12 }], ['t', 8.4, 35.8, 7, '0', { f: 'plexm', v: 'b', c: 16, al: 'c' }], ['t', 16.4, 35.8, 7, '0', { f: 'plexm', v: 'b', c: 16, al: 'c' }],
  ['t', 24.4, 35.8, 7, '0', { f: 'plexm', v: 'b', c: 16, al: 'c' }], ['t', 32.4, 35.8, 7, '0', { f: 'plexm', v: 'b', c: 16, al: 'c' }], ['t', 40.4, 35.8, 7, '0', { f: 'plexm', v: 'b', c: 16, al: 'c' }],
  ['t', 48.4, 35.8, 7, '0', { f: 'plexm', v: 'b', c: 16, al: 'c' }], ['t', 56.4, 35.8, 7, '0', { f: 'plexm', v: 'b', c: 16, al: 'c' }], ['t', 64.4, 35.8, 7, '0', { f: 'plexm', v: 'b', c: 16, al: 'c' }],
  ['t', 72.4, 35.8, 7, '1', { f: 'plexm', v: 'b', c: 16, al: 'c' }], ['t', 80.4, 35.8, 7, '4', { f: 'plexm', v: 'b', c: 16, al: 'c' }], ['t', 88.4, 35.8, 7, '8', { f: 'plexm', v: 'b', c: 16, al: 'c' }],
  ['t', 84.4, 6.8, 28, 'non costa\nniente', { f: 'plexc', v: 'b', c: 14, il: 18, al: 'r', col: 'uno/62/nero' }] ] });
MATERIALE({ id: 'te-prenotazione', n: 'Scheda di prenotazione', c: 'testi', s: 'moduli', k: 'riquadri posti data turno tabella visita', w: 122.5, h: 48.5, p: [
  ['r', .3, .3, 122, 48, { s: 'nero', sp: .5 }], ['r', .3, .3, 122, 11, { f: 'nero' }], ['d', 'M0 29.5H122M61 11V29.5M40 29.5V48M81 29.5V48', { s: 'nero', sp: .3, x: .3, y: .3 }],
  ['t', 5.3, 4.1, 70, 'Visita alla biblioteca', { f: 'plexc', v: 'b', c: 15, col: 'carta' }], ['t', 80.3, 4.3, 37, 'scheda n. 26', { f: 'plexc', c: 13, al: 'r', col: 'carta' }],
  ['t', 4.3, 14.3, 54, 'nome del gruppo', { f: 'plexc', c: 12 }], ['t', 4.3, 21.3, 54, 'Liceo di Montalto', { f: 'elite', c: 14 }], ['t', 65.3, 14.3, 54, 'data', { f: 'plexc', c: 12 }],
  ['t', 65.3, 21.3, 54, '17 febbraio 2028', { f: 'elite', c: 14 }], ['t', 4.3, 32.7, 34, 'persone', { f: 'plexc', c: 12 }], ['t', 4.3, 39.7, 34, '24', { f: 'elite', c: 14 }], ['t', 44.3, 32.7, 34, 'turno', { f: 'plexc', c: 12 }],
  ['t', 44.3, 39.7, 34, '10.30', { f: 'elite', c: 14 }], ['t', 85.3, 32.7, 34, 'guida', { f: 'plexc', c: 12 }], ['t', 85.3, 39.7, 34, 'A. Ferri', { f: 'elite', c: 14 }] ] });
MATERIALE({ id: 'te-da-uno-a-cinque', n: 'Voto da uno a cinque', c: 'testi', s: 'moduli', k: 'questionario parere gradimento cerchi scala', w: 118, h: 37.9, p: [
  ['t', 0, .5, 118, 'Com’è andata la serata?', { f: 'nunito', v: 'bk', c: 20 }], ['e', 9, 20.5, 7.6, { s: 'nero', sp: .6 }], ['t', 1, 17.7, 16, '1', { f: 'nunito', v: 'b', c: 22, al: 'c', col: 'nero' }],
  ['e', 34, 20.5, 7.6, { s: 'nero', sp: .6 }], ['t', 26, 17.7, 16, '2', { f: 'nunito', v: 'b', c: 22, al: 'c', col: 'nero' }], ['e', 59, 20.5, 7.6, { s: 'nero', sp: .6 }],
  ['t', 51, 17.7, 16, '3', { f: 'nunito', v: 'b', c: 22, al: 'c', col: 'nero' }], ['e', 84, 20.5, 7.6, { f: 'uno/62/nero' }], ['t', 76, 17.7, 16, '4', { f: 'nunito', v: 'b', c: 22, al: 'c', col: 'carta' }],
  ['e', 109, 20.5, 7.6, { s: 'nero', sp: .6 }], ['t', 101, 17.7, 16, '5', { f: 'nunito', v: 'b', c: 22, al: 'c', col: 'nero' }], ['t', 0, 33.5, 50, 'ho guardato l’ora', { f: 'nunito', c: 13 }],
  ['t', 62, 33.5, 56, 'tornerei domani', { f: 'nunito', c: 13, al: 'r' }] ] });

/* ---------- titoli ---------- */
MATERIALE({ id: 'te-titolo-filetti', n: 'Sottotitolo fra due filetti', c: 'testi', s: 'titoli', k: 'linee separatore capitolo sezione', w: 122.5, h: 7.2, p: [
  ['l', .3, 3.3, 28.3, 3.3, { s: 'uno', sp: .5 }], ['l', 94.3, 3.3, 122.3, 3.3, { s: 'uno', sp: .5 }], ['t', 30.3, .9, 62, 'Seconda parte', { f: 'garamond', v: 'i', c: 20, al: 'c' }] ] });
MATERIALE({ id: 'te-titolo-convegno', n: 'Titolo del convegno', c: 'testi', s: 'titoli', k: 'studi accademico intestazione due punti giornata', w: 105.5, h: 53.5, p: [
  ['t', 0, .5, 122, 'convegno di studi, quarta edizione', { f: 'sserif', c: 13.6, col: 'uno/62/nero' }], ['t', 0, 9.1, 122, 'Pesi, misure,\nfiducia', { f: 'sserif', v: 'b', c: 46, il: 47 }],
  ['t', 0, 41.5, 122, 'Commercio e parola data nei registri\ndi Castelmora, 1240-1681', { f: 'sserif', v: 'i', c: 15, il: 20.4 }] ] });
MATERIALE({ id: 'te-titolo-messa', n: 'Intestazione per la Messa', c: 'testi', s: 'titoli', k: 'liturgia latino solenne croce rito festa', w: 115.3, h: 50.8, p: [
  ['fig', 'croce', 57.7, 0, 11, { tipo: 'patente', al: 'c', f: 'uno' }], ['t', -.3, 16, 116, 'In festo sancti Hieronymi', { f: 'garamond', v: 'i', c: 17, al: 'c' }],
  ['t', -.3, 25, 116, 'MISSA SOLEMNIS', { f: 'cinzel', al: 'c', col: 'uno/80/nero', adatta: 1, max: 40 }], ['t', -.3, 39, 116, 'giovedì 30 settembre 2027, ore 19\nchiesa di San Girolamo', { f: 'garamond', c: 15, il: 20, al: 'c' }] ] });
MATERIALE({ id: 'te-titolo-concerto', n: 'Titolo sul pentagramma', c: 'testi', s: 'titoli', k: 'musica coro concerto righe note', w: 124.3, h: 47.5, p: [
  ['d', 'M0 6H124M0 11H124M0 16H124M0 21H124M0 26H124', { s: 'nero/45', sp: .3, x: .2, y: .3 }], ['r', 6.2, 7.9, 70, 16.4, { f: 'carta' }], ['t', 8.2, 9.7, 68, 'Vespro', { f: 'baskerville', c: 54, adatta: 1, max: 56 }],
  ['e', 86.2, 23.9, 2.7, { ry: 2, f: 'uno/62/nero', rot: -20 }], ['e', 97.2, 18.9, 2.7, { ry: 2, f: 'uno/62/nero', rot: -20 }], ['e', 108.2, 13.9, 2.7, { ry: 2, f: 'uno/62/nero', rot: -20 }],
  ['e', 119.2, 8.9, 2.7, { ry: 2, f: 'uno/62/nero', rot: -20 }], ['d', 'M88.4 23V9M99.4 18V4M110.4 13V0', { s: 'uno', sp: .6, x: .2, y: .3 }],
  ['t', .2, 34.3, 124, 'per voci, due violini e organo', { f: 'baskerville', v: 'i', c: 16 }], ['t', .2, 42.7, 124, 'sabato 4 dicembre 2027, ore 20.45', { f: 'baskerville', c: 13.4 }] ] });
MATERIALE({ id: 'te-titolo-mostra', n: 'Titolo della mostra', c: 'testi', s: 'titoli', k: 'museo esposizione arte parola larga', w: 126, h: 42, p: [
  ['t', 0, 2.7, 126, 'CARTA', { f: 'marcellus', adatta: 1, max: 96, sp: 120 }], ['r', 0, 30.7, 20, 2, { f: 'uno' }], ['t', 26, 30.7, 60, 'Sei secoli di fogli,\nfiligrane e macchie', { f: 'marcellus', c: 14, il: 19 }],
  ['t', 84, 30.7, 42, '9 ottobre 2027\n30 gennaio 2028', { f: 'marcellus', c: 14, il: 19, al: 'r' }] ] });
MATERIALE({ id: 'te-titolo-corso', n: 'Titolo del corso', c: 'testi', s: 'titoli', k: 'lezioni scuola numero modulo etichetta', w: 116.8, h: 43, p: [
  ['r', .4, 0, 34, 9.4, { f: 'uno/62/nero' }], ['t', 2.4, 3.2, 30, 'corso 4', { f: 'plexm', v: 'b', c: 14, al: 'c', col: 'carta' }], ['t', 39.4, 3.4, 77, 'dieci sere, da ottobre', { f: 'plexm', c: 13 }],
  ['t', .4, 16, 116, 'Logica per\npersone distratte', { f: 'plex', v: 'b', c: 32, il: 36 }], ['l', .4, 42.6, 116.4, 42.6, { s: 'nero', sp: .8 }] ] });
MATERIALE({ id: 'te-titolo-cena', n: 'Titolo della cena', c: 'testi', s: 'titoli', k: 'pranzo festa tavola posate convivio cucina', w: 92.9, h: 41.7, p: [
  ['fig', 'posate', 0, 2, 22, { f: 'uno' }], ['t', 30, 1, 88, 'A tavola\ncon i vicini', { f: 'fraunces', v: 'bk', c: 34, il: 37 }],
  ['t', 30, 30.4, 88, 'porta un piatto, una sedia\ne qualcuno che non conosciamo', { f: 'fraunces', v: 'i', c: 14, il: 19 }] ] });
MATERIALE({ id: 'te-titolo-cammino', n: 'Titolo del pellegrinaggio', c: 'testi', s: 'titoli', k: 'viaggio percorso tappe piedi sentiero puntini', w: 124, h: 51.6, p: [
  ['d', 'M4.0 38.00h.01M7.5 38.90h.01M11.0 39.76h.01M14.5 40.52h.01M18.0 41.16h.01M21.5 41.63h.01M25.0 41.91h.01M28.5 42.00h.01M32.0 41.88h.01M35.5 41.56h.01M39.0 41.05h.01M42.5 40.39h.01M46.0 39.61h.01M49.5 38.74h.01M53.0 37.84h.01M56.5 36.94h.01M60.0 36.10h.01M63.5 35.36h.01M67.0 34.75h.01M70.5 34.31h.01M74.0 34.06h.01M77.5 34.01h.01M81.0 34.16h.01M84.5 34.52h.01M88.0 35.05h.01M91.5 35.74h.01M95.0 36.54h.01M98.5 37.41h.01M102.0 38.32h.01M105.5 39.21h.01M109.0 40.04h.01M112.5 40.76h.01M116.0 41.34h.01M119.5 41.75h.01', { s: 'uno', sp: 1, tondo: 1, y: 1.9 }],
  ['e', 4, 39.9, 2.4, { f: 'nero' }], ['fig', 'segnaposto', 118.6, 29.9, 9, { al: 'c', f: 'uno/62/nero' }], ['t', 0, 1.9, 124, 'A piedi fino\nal Colle', { f: 'alegreya', v: 'b', c: 37, il: 38 }],
  ['t', 0, 47.3, 60, 'Castelmora', { f: 'alegreya', c: 14 }], ['t', 64, 47.3, 60, '22 km, due giorni', { f: 'alegreya', v: 'i', c: 14, al: 'r' }] ] });
MATERIALE({ id: 'te-titolo-manifesto', n: 'Titolo da manifesto', c: 'testi', s: 'titoli', k: 'assemblea piazza forte maiuscolo righe piene', w: 118, h: 65.5, p: [
  ['righe', 0, 3.1, 118, [['LA PIAZZA', { col: 'uno/80/nero' }], ['NON È UN PARCHEGGIO', {  }], ['assemblea pubblica, giovedì 11 novembre, ore 20.30', { f: 'oswald' }]], { f: 'bebas' }, 4.4],
  ['r', 0, 63.1, 118, 2.4, { f: 'nero' }] ] });
MATERIALE({ id: 'te-titolo-dizionario', n: 'Voce di dizionario', c: 'testi', s: 'titoli', k: 'lemma definizione parola filosofia lingua', w: 113.9, h: 52.8, p: [
  ['t', 0, 3.2, 116, 'ospite', { f: 'crimson', v: 'b', c: 44 }], ['t', 50, 9.2, 66, '[ò-spi-te] _s. m. e f._', { f: 'plexs', c: 13 }],
  ['t', 0, 21.6, 116, '*1.* Chi accoglie in casa propria. *2.* Chi è accolto in casa d’altri. *3.* La stessa persona, vista da due porte diverse.', { f: 'crimson', c: 16, il: 22 }],
  ['t', 0, 48.2, 116, '{uno/62/nero|Cinque serate su una parola sola}', { f: 'crimson', v: 'i', c: 16 }] ] });
MATERIALE({ id: 'te-frontespizio', n: 'Frontespizio antico', c: 'testi', s: 'titoli', k: 'libro editore titolo stampa tipografo secolo', w: 98.4, h: 88.7, p: [
  ['t', -4.8, .7, 108, 'DISCORSO', { f: 'fell', al: 'c', adatta: 1, max: 48, sp: 60 }], ['t', -4.8, 17.7, 108, 'intorno alla maniera di', { f: 'fell', v: 'i', c: 17, al: 'c' }],
  ['t', -4.8, 26.7, 108, 'conservare i libri', { f: 'fell', c: 29, al: 'c', col: 'uno/80/nero' }], ['t', -4.8, 39.7, 108, 'dall’umido, da’ topi e da’ lettori', { f: 'fell', v: 'i', c: 17, al: 'c' }],
  ['fig', 'fregio', 49.2, 49.7, 20, { tipo: 'cuneo', al: 'c', f: 'nero' }], ['l', 9.2, 71.7, 89.2, 71.7, { s: 'nero', sp: .3 }], ['t', -4.8, 76.7, 108, 'In CASTELMORA, MDCLXXXI', { f: 'fell', c: 15, al: 'c' }],
  ['t', -4.8, 84.1, 108, 'presso gli eredi Morandi', { f: 'fell', v: 'i', c: 13.4, al: 'c' }] ] });
MATERIALE({ id: 'te-titolo-cinema', n: 'Titolo sulla pellicola', c: 'testi', s: 'titoli', k: 'film rassegna proiezione cinema fori', w: 126, h: 42, p: [
  ['d', 'M0 0H126V42H0zM3 2.4h4.4v3.6h-4.4zM3 36h4.4v3.6h-4.4zM12 2.4h4.4v3.6h-4.4zM12 36h4.4v3.6h-4.4zM21 2.4h4.4v3.6h-4.4zM21 36h4.4v3.6h-4.4zM30 2.4h4.4v3.6h-4.4zM30 36h4.4v3.6h-4.4zM39 2.4h4.4v3.6h-4.4zM39 36h4.4v3.6h-4.4zM48 2.4h4.4v3.6h-4.4zM48 36h4.4v3.6h-4.4zM57 2.4h4.4v3.6h-4.4zM57 36h4.4v3.6h-4.4zM66 2.4h4.4v3.6h-4.4zM66 36h4.4v3.6h-4.4zM75 2.4h4.4v3.6h-4.4zM75 36h4.4v3.6h-4.4zM84 2.4h4.4v3.6h-4.4zM84 36h4.4v3.6h-4.4zM93 2.4h4.4v3.6h-4.4zM93 36h4.4v3.6h-4.4zM102 2.4h4.4v3.6h-4.4zM102 36h4.4v3.6h-4.4zM111 2.4h4.4v3.6h-4.4zM111 36h4.4v3.6h-4.4zM120 2.4h4.4v3.6h-4.4zM120 36h4.4v3.6h-4.4z', { f: 'nero' }],
  ['t', 6, 11.4, 114, 'Film muti, piano vivo', { f: 'oswald', v: 'b', c: 31, col: 'carta', adatta: 1, max: 31 }], ['t', 6, 26.4, 114, 'ogni martedì di luglio 2028, alle 21.45', { f: 'oswald', c: 15, col: 'carta' }] ] });
MATERIALE({ id: 'te-testata', n: 'Testata di giornale', c: 'testi', s: 'titoli', k: 'bollettino notiziario parrocchia numero foglio', w: 129, h: 37.5, p: [
  ['l', .5, .2, 128.5, .2, { s: 'nero', sp: .3 }], ['t', .5, 3.2, 60, 'anno XII, numero 3', { f: 'caslon', c: 12 }], ['t', 64.5, 3.2, 64, 'domenica 5 marzo 2028', { f: 'caslon', c: 12, al: 'r' }],
  ['t', .5, 10.6, 128, 'La Voce del Guado', { f: 'fraktur', al: 'c', adatta: 1, max: 50 }], ['l', .5, 28.6, 128.5, 28.6, { s: 'nero', sp: 1 }], ['l', .5, 30.2, 128.5, 30.2, { s: 'nero', sp: .25 }],
  ['t', .5, 33.2, 128, 'si legge in dieci minuti, si discute per una settimana', { f: 'caslon', v: 'i', c: 12.4, al: 'c' }] ] });
MATERIALE({ id: 'te-titolo-ritiro', n: 'Titolo del ritiro', c: 'testi', s: 'titoli', k: 'silenzio preghiera eremo quiete spazio', w: 83.8, h: 49.9, p: [
  ['t', -14.1, 1, 112, 'tre giorni', { f: 'cormorant', v: 'i', c: 18, al: 'c', col: 'uno/62/nero' }], ['t', -14.1, 14, 112, 'senza parlare', { f: 'cormorant', c: 47, al: 'c' }], ['l', 41.8, 31, 41.8, 41, { s: 'uno', sp: .4 }],
  ['t', -14.1, 45, 112, 'eremo di Ripa Alta, 10-12 marzo 2028', { f: 'cormorant', v: 'sb', c: 16, al: 'c' }] ] });
MATERIALE({ id: 'te-titolo-bambini', n: 'Titolo a mattoncini', c: 'testi', s: 'titoli', k: 'bambini oratorio scuola gioco lettere colorate', w: 120.5, h: 36, p: [
  ['r', .6, .6, 22, 22, { f: 'uno/62/nero', rot: -3 }], ['r', 25, 3, 22, 22, { f: 'nero', rot: 2 }], ['r', 49.4, .6, 22, 22, { f: 'uno/62/nero', rot: -1.5 }], ['r', 73.8, 3, 22, 22, { f: 'nero', rot: 3 }],
  ['r', 98.2, .6, 22, 22, { f: 'uno/62/nero', rot: -2 }], ['t', .6, 6.6, 22, 'G', { f: 'nunito', v: 'bk', c: 42, al: 'c', col: 'carta' }], ['t', 25, 9, 22, 'I', { f: 'nunito', v: 'bk', c: 42, al: 'c', col: 'carta' }],
  ['t', 49.4, 6.6, 22, 'O', { f: 'nunito', v: 'bk', c: 42, al: 'c', col: 'carta' }], ['t', 73.8, 9, 22, 'C', { f: 'nunito', v: 'bk', c: 42, al: 'c', col: 'carta' }],
  ['t', 98.2, 6.6, 22, 'O', { f: 'nunito', v: 'bk', c: 42, al: 'c', col: 'carta' }], ['t', -.4, 31, 122, 'dai 6 agli 11 anni, ogni sabato alle 15', { f: 'nunito', v: 'b', c: 15, al: 'c' }] ] });
MATERIALE({ id: 'te-titolo-carita', n: 'Titolo per una raccolta', c: 'testi', s: 'titoli', k: 'aiuto cibo coperte banco solidarietà numero', w: 121.2, h: 44.9, p: [
  ['t', .6, 2.7, 44, '60', { f: 'archivo', col: 'uno/80/nero', adatta: 1, max: 84 }], ['t', 49.6, 2.7, 71, 'coperte prima\ndel freddo', { f: 'archivo', c: 23, il: 27 }], ['l', .6, 28.7, 120.6, 28.7, { s: 'nero', sp: 1.2 }],
  ['t', .6, 33.7, 120, 'Ne abbiamo ventidue. Si portano in canonica,\npulite, entro sabato 20 novembre 2027.', { f: 'plex', c: 13.6, il: 19 }] ] });
MATERIALE({ id: 'te-titolo-filosofia', n: 'Titolo in forma di domanda', c: 'testi', s: 'titoli', k: 'filosofia caffè dibattito interrogativo pensiero', w: 118, h: 63.3, p: [
  ['t', 80, 1.9, 38, '?', { f: 'bodoni', v: 'b', c: 176, al: 'r', col: 'uno/80/nero' }], ['t', 0, 3.9, 84, 'Si può\npromettere\nper un altro', { f: 'spectral', v: 'sb', c: 31, il: 35 }],
  ['t', 0, 43.5, 84, 'caffè filosofico, terzo incontro', { f: 'spectral', v: 'i', c: 14 }] ] });
MATERIALE({ id: 'te-titolo-ortodosso', n: 'Intestazione in due lingue', c: 'testi', s: 'titoli', k: 'greco italiano liturgia ortodossa bilingue divina', w: 117.9, h: 46.9, p: [
  ['banda', 'ricamo-croci', -.1, -.1, 118, 6, { f: 'uno', f2: 'due' }], ['t', -.1, 11.5, 118, 'Θεία Λειτουργία', { f: 'garamond', v: 'b', c: 31, al: 'c', col: 'uno/80/nero' }],
  ['t', -.1, 23.3, 118, 'Divina Liturgia', { f: 'garamond', c: 25, al: 'c' }], ['t', -.1, 33.9, 118, 'domenica 19 settembre 2027, ore 10', { f: 'garamond', c: 15, al: 'c' }],
  ['banda', 'ricamo-croci', -.1, 40.9, 118, 6, { f: 'uno', f2: 'due' }] ] });

/* ---------- elenchi ---------- */
MATERIALE({ id: 'te-elenco-numerato', n: 'Elenco coi numeri grandi', c: 'testi', s: 'elenchi', k: 'passi istruzioni tre punti come fare', w: 101.5, h: 63.6, p: [
  ['t', -3.7, .6, 20, '1', { f: 'bodoni', v: 'b', c: 60, al: 'c', col: 'uno/80/nero' }], ['t', 22.3, 2, 90, 'Scegli un registro', { f: 'spectral', v: 'b', c: 17 }],
  ['t', 22.3, 9.6, 90, 'Ce ne sono quaranta sul tavolo lungo.', { f: 'spectral', c: 13.4 }], ['t', -3.7, 21.6, 20, '2', { f: 'bodoni', v: 'b', c: 60, al: 'c', col: 'uno/80/nero' }],
  ['t', 22.3, 23, 90, 'Leggi una pagina', { f: 'spectral', v: 'b', c: 17 }], ['t', 22.3, 30.6, 90, 'Se la scrittura è difficile, chiedi a Elia.', { f: 'spectral', c: 13.4 }],
  ['t', -3.7, 42.6, 20, '3', { f: 'bodoni', v: 'b', c: 60, al: 'c', col: 'uno/80/nero' }], ['t', 22.3, 44, 90, 'Copia una riga', { f: 'spectral', v: 'b', c: 17 }],
  ['t', 22.3, 51.6, 90, 'Quella che racconteresti a cena.', { f: 'spectral', c: 13.4 }] ] });
MATERIALE({ id: 'te-domande', n: 'Domande e risposte', c: 'testi', s: 'elenchi', k: 'faq dubbi informazioni chiarimenti', w: 118.1, h: 60.1, p: [
  ['t', 0, .9, 12, 'D', { f: 'alegreya', v: 'b', c: 17, col: 'uno/62/nero' }], ['t', 12, .9, 106, 'Serve sapere il latino?', { f: 'alegreya', v: 'b', c: 17 }], ['t', 0, 9.5, 12, 'R', { f: 'alegreya', v: 'i', c: 15 }],
  ['t', 12, 9.5, 106, 'No. Serve una matita e un po’ di pazienza.', { f: 'alegreya', c: 15 }], ['l', 12, 17.9, 118, 17.9, { s: 'nero/35', sp: .2 }], ['t', 0, 23.9, 12, 'D', { f: 'alegreya', v: 'b', c: 17, col: 'uno/62/nero' }],
  ['t', 12, 23.9, 106, 'Si paga?', { f: 'alegreya', v: 'b', c: 17 }], ['t', 0, 32.5, 12, 'R', { f: 'alegreya', v: 'i', c: 15 }], ['t', 12, 32.5, 106, 'No. All’uscita c’è una cassetta, per il tetto.', { f: 'alegreya', c: 15 }],
  ['l', 12, 40.9, 118, 40.9, { s: 'nero/35', sp: .2 }], ['t', 0, 46.9, 12, 'D', { f: 'alegreya', v: 'b', c: 17, col: 'uno/62/nero' }], ['t', 12, 46.9, 106, 'E se piove?', { f: 'alegreya', v: 'b', c: 17 }],
  ['t', 0, 55.5, 12, 'R', { f: 'alegreya', v: 'i', c: 15 }], ['t', 12, 55.5, 106, 'Ci si sposta nel refettorio, stessa ora.', { f: 'alegreya', c: 15 }] ] });
MATERIALE({ id: 'te-da-portare', n: 'Che cosa portare', c: 'testi', s: 'elenchi', k: 'lista zaino spunta campo ritiro bagaglio', w: 100.9, h: 43.7, p: [
  ['t', 0, 1.1, 108, 'Nello zaino', { f: 'dmserif', c: 26 }], ['fig', 'visto-mano', 0, 15.3, 6, { f: 'uno' }], ['t', 10, 16.1, 42, 'sacco a pelo', { f: 'nunito', c: 16 }], ['fig', 'visto-mano', 0, 26.3, 6, { f: 'uno' }],
  ['t', 10, 27.1, 42, 'torcia', { f: 'nunito', c: 16 }], ['fig', 'visto-mano', 0, 37.3, 6, { f: 'uno' }], ['t', 10, 38.1, 42, 'borraccia', { f: 'nunito', c: 16 }], ['fig', 'visto-mano', 56, 15.3, 6, { f: 'uno' }],
  ['t', 66, 16.1, 42, 'un quaderno', { f: 'nunito', c: 16 }], ['fig', 'visto-mano', 56, 26.3, 6, { f: 'uno' }], ['t', 66, 27.1, 42, 'scarponi usati', { f: 'nunito', c: 16 }], ['fig', 'visto-mano', 56, 37.3, 6, { f: 'uno' }],
  ['t', 66, 38.1, 42, 'un maglione', { f: 'nunito', c: 16 }] ] });
MATERIALE({ id: 'te-si-no', n: 'Sì e no', c: 'testi', s: 'elenchi', k: 'permesso vietato regole due colonne confronto', w: 122.2, h: 50.3, p: [
  ['r', .1, 0, 58, 14, { f: 'uno/62/nero' }], ['r', 64.1, 0, 58, 14, { f: 'nero' }], ['t', 4.1, 4, 50, 'sì', { f: 'abril', c: 27, col: 'carta' }], ['t', 68.1, 4, 50, 'no', { f: 'abril', c: 27, col: 'carta' }],
  ['t', .1, 20, 58, 'matite', { f: 'sserif', c: 15 }], ['l', .1, 27, 58.1, 27, { s: 'nero/35', sp: .2 }], ['t', .1, 31.6, 58, 'fotografie senza flash', { f: 'sserif', c: 15 }], ['l', .1, 38.6, 58.1, 38.6, { s: 'nero/35', sp: .2 }],
  ['t', .1, 43.2, 58, 'domande a voce bassa', { f: 'sserif', c: 15 }], ['l', .1, 50.2, 58.1, 50.2, { s: 'nero/35', sp: .2 }], ['t', 64.1, 20, 58, 'penne', { f: 'sserif', c: 15 }],
  ['l', 64.1, 27, 122.1, 27, { s: 'nero/35', sp: .2 }], ['t', 64.1, 31.6, 58, 'borse sul tavolo', { f: 'sserif', c: 15 }], ['l', 64.1, 38.6, 122.1, 38.6, { s: 'nero/35', sp: .2 }],
  ['t', 64.1, 43.2, 58, 'mani umide', { f: 'sserif', c: 15 }], ['l', 64.1, 50.2, 122.1, 50.2, { s: 'nero/35', sp: .2 }] ] });
MATERIALE({ id: 'te-tre-motivi', n: 'Tre colonne con un titolo', c: 'testi', s: 'elenchi', k: 'motivi perché temi argomenti paragrafi', w: 127.8, h: 40.4, p: [
  ['fig', 'campana', 0, 0, 11, { hmax: 11, f: 'uno', f2: 'carta' }], ['t', 0, 15, 40, 'Ascoltare', { f: 'plexs', v: 'sb', c: 17 }], ['t', 0, 23.4, 40, 'Le voci di chi suonava a festa e a lutto.', { f: 'plexs', c: 13, il: 18 }],
  ['fig', 'libro-aperto', 44, 0, 11, { hmax: 11, f: 'uno', f2: 'carta' }], ['t', 44, 15, 40, 'Leggere', { f: 'plexs', v: 'sb', c: 17 }], ['t', 44, 23.4, 40, 'Un diario tenuto per quarant’anni.', { f: 'plexs', c: 13, il: 18 }],
  ['fig', 'cammino', 88, 0, 11, { hmax: 11, f: 'uno', f2: 'carta' }], ['t', 88, 15, 40, 'Camminare', { f: 'plexs', v: 'sb', c: 17 }], ['t', 88, 23.4, 40, 'Fino alla cella, con il campanaro.', { f: 'plexs', c: 13, il: 18 }] ] });

/* ---------- note ---------- */
MATERIALE({ id: 'te-note', n: 'Note a piè di foglio', c: 'testi', s: 'note', k: 'richiami apice fonti bibliografia filetto', w: 99.8, h: 20.1, p: [
  ['l', .2, .2, 34.2, .2, { s: 'nero', sp: .3 }],
  ['t', .2, 4.2, 124, '^1^ _Registro grande_, c. 14 verso, Archivio civico di Castelmora.\n^2^ Il prezzo del sale raddoppia fra il 1427 e il 1430.\n^3^ Così Ferri; Neri legge invece «sole».', { f: 'crimson', c: 12.4, il: 17.6 }] ] });
MATERIALE({ id: 'te-colophon', n: 'Colophon a calice', c: 'testi', s: 'note', k: 'stampa tipografia fine libro caratteri carta', w: 74.8, h: 50, p: [
  ['t', -10.6, .6, 96, 'Questo foglio è composto in Garamond\ne stampato a Castelmora nel mese\ndi settembre del 2027\nsu carta avanzata\nda un altro libro', { f: 'garamond', c: 14, il: 19.4, al: 'c' }],
  ['fig', 'edera', 37.4, 35.6, 8, { al: 'c', f: 'uno' }] ] });
MATERIALE({ id: 'te-se-piove', n: 'In caso di pioggia', c: 'testi', s: 'note', k: 'avviso maltempo ombrello spostamento riquadro', w: 118, h: 25, p: [
  ['r', 0, 0, 118, 25, { f: 'uno/20' }], ['fig', 'ombrello', 5, 5.4, 14, { f: 'nero' }], ['t', 26, 5.6, 87, 'Se piove', { f: 'ssans', v: 'sb', c: 17 }],
  ['t', 26, 13, 87, 'si sta sotto il portico, alla stessa ora.\nI cani restano invitati.', { f: 'ssans', c: 13, il: 17 }] ] });
MATERIALE({ id: 'te-avviso', n: 'Avviso alla porta', c: 'testi', s: 'note', k: 'cambio orario attenzione comunicazione urgente fascia', w: 118, h: 36.9, p: [
  ['r', 0, 0, 118, 12, { f: 'nero' }],
  ['d', 'M52.0 12l5 -12h2.6l-5 12zM57.6 12l5 -12h2.6l-5 12zM63.2 12l5 -12h2.6l-5 12zM68.8 12l5 -12h2.6l-5 12zM74.4 12l5 -12h2.6l-5 12zM80.0 12l5 -12h2.6l-5 12zM85.6 12l5 -12h2.6l-5 12zM91.2 12l5 -12h2.6l-5 12zM96.8 12l5 -12h2.6l-5 12zM102.4 12l5 -12h2.6l-5 12zM108.0 12l5 -12h2.6l-5 12z', { f: 'uno' }],
  ['t', 4, 4, 46, 'avviso', { f: 'plex', v: 'b', c: 18, col: 'carta' }], ['t', 0, 17.4, 118, 'La Messa delle 11 passa alle 10.30', { f: 'plex', v: 'sb', c: 18, adatta: 1, max: 18.6 }],
  ['t', 0, 26.6, 118, 'da domenica 31 ottobre 2027 a domenica 26 marzo 2028.\nLe altre restano dove sono.', { f: 'plex', c: 12.4, il: 17.6 }] ] });

/* ---------- inviti ---------- */
MATERIALE({ id: 'te-invito', n: 'Invito formale', c: 'testi', s: 'inviti', k: 'inaugurazione onore presenza cerimonia elegante', w: 102.6, h: 68.1, p: [
  ['t', -4.7, 1, 112, 'Il presidente e i soci\ndel Centro studi di Castelmora', { f: 'cormorant', v: 'i', c: 18, il: 23, al: 'c' }], ['t', -4.7, 19.4, 112, 'hanno il piacere di invitarLa', { f: 'garamond', c: 14, al: 'c' }],
  ['t', -4.7, 29, 112, 'all’apertura della sala di lettura', { f: 'cormorant', v: 'sb', c: 24, al: 'c', col: 'uno/62/nero', adatta: 1, max: 24 }], ['l', 43.3, 42, 59.3, 42, { s: 'uno', sp: .5 }],
  ['t', -4.7, 47, 112, 'sabato 25 marzo 2028, alle ore undici', { f: 'garamond', c: 15, al: 'c' }], ['t', -4.7, 54.4, 112, 'via Lunga 40', { f: 'garamond', c: 15, al: 'c' }],
  ['t', -4.7, 64, 112, 'è gradita una risposta', { f: 'garamond', v: 'i', c: 13, al: 'c' }] ] });
MATERIALE({ id: 'te-lettera', n: 'Invito in forma di lettera', c: 'testi', s: 'inviti', k: 'caro vicino dattiloscritto messaggio cassetta posta', w: 116, h: 64.2, p: [
  ['t', 0, .4, 116, 'Castelmora, 2 dicembre 2027', { f: 'elite', c: 13, al: 'r' }], ['t', 0, 12.4, 116, 'Cari vicini del terzo piano,', { f: 'elite', c: 15 }],
  ['t', 0, 22.4, 116, 'domenica 12 dicembre alle 16 mettiamo un\ntavolo in cortile e sopra ci mettiamo il tè.\nVoi mettete le sedie. I bambini del secondo\nhanno promesso di non suonare la tromba.', { f: 'elite', c: 13.4, il: 20 }],
  ['t', 0, 54.4, 116, 'Teresa e Pietro', { f: 'vibes', c: 28, col: 'uno/62/nero' }] ] });
MATERIALE({ id: 'te-nozze', n: 'Invito di nozze', c: 'testi', s: 'inviti', k: 'matrimonio sposi nomi famiglia calligrafico', w: 112.3, h: 69.8, p: [
  ['t', .2, .5, 112, 'Marta', { f: 'vibes', c: 50 }], ['t', .2, 20.5, 112, 'e', { f: 'garamond', v: 'i', c: 22, al: 'c', col: 'uno/62/nero' }], ['t', .2, 27.5, 112, 'Pietro', { f: 'vibes', c: 50, al: 'r' }],
  ['l', .2, 25.5, 48.2, 25.5, { s: 'uno', sp: .3 }], ['l', 64.2, 25.5, 112.2, 25.5, { s: 'uno', sp: .3 }],
  ['t', .2, 50.5, 112, 'si sposano sabato 10 giugno 2028\nalle 11, nella pieve di San Girolamo.\nPoi si mangia sotto i tigli.', { f: 'garamond', c: 15, il: 20.6, al: 'c' }] ] });
MATERIALE({ id: 'te-invito-parola', n: 'Invito in una parola', c: 'testi', s: 'inviti', k: 'vieni grande breve moderno giovani', w: 112.3, h: 50.4, p: [
  ['t', 0, 2.9, 122, 'Vieni?', { f: 'jost', v: 'b', adatta: 1, max: 104, col: 'uno/80/nero' }],
  ['t', 0, 38.9, 122, 'Il coro prova il mercoledì alle 21. Non facciamo\nprovini: ci si siede e si canta.', { f: 'jost', c: 14, il: 19.4 }] ] });
