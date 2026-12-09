// Stampa le date non ancora passate (ora italiana), una per riga.
// Serve al controllo automatico di ogni sera: se l'elenco è cambiato, le pagine vanno rigenerate.
// Uso: node tools/stato-date.js
const fs = require('fs'), path = require('path');
global.document = { documentElement: { lang: 'it' } };
global.location = { pathname: '/', search: '', hash: '' };
const src = fs.readFileSync(path.join(__dirname, '..', 'data.js'), 'utf8');
const UPCOMING = new Function(src + '\nreturn UPCOMING;')();
process.stdout.write(UPCOMING.map((e) => e.id).join('\n') + '\n');
