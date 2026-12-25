/* argomenti e file dei modelli: tre per area, uno per gruppo di lavoro */
const AREE = { vo: 'Cattolico, rito antico', or: 'Ortodosso', ec: 'Ecumenico', fi: 'Filosofia', te: 'Teologia', at: 'Accademico teologico', af: 'Accademico filosofico', co: 'Convegni', cs: 'Centro studi', pr: 'Professionali', mu: 'Musica sacra', ed: 'Libri ed editoria', pe: 'Pellegrinaggi', ca: 'Carità', ct: 'Catechesi', mo: 'Mostre e musei', ri: 'Ritiri', la: 'Lingue antiche', st: 'Stampati coordinati', so: 'Post e storie' };
const FILE_MODELLI = Object.keys(AREE).flatMap(k => [k, k + '2', k + '3']);
/* nell'app li carica CARICA dopo la prima pagina; le pagine degli strumenti li vogliono subito */
if (typeof CARICA === 'undefined') FILE_MODELLI.forEach(k => document.write('<script src="' + (window.BASE_MODELLI || 'modelli/') + k + '.js"><\/script>'));
