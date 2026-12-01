#!/usr/bin/env node
/* verify.cjs – kontrollerar Cellkollens data och ritning. Kör: node verify.cjs */
const fs = require('fs');
const path = require('path');

global.window = {};
require('./public/data.js');
const C = global.window.CELL;
const app = fs.readFileSync(path.join(__dirname, 'public', 'app.js'), 'utf8');
const html = fs.readFileSync(path.join(__dirname, 'public', 'index.html'), 'utf8');

const fel = [];
function ok(villkor, meddelande) { if (!villkor) fel.push(meddelande); }

const DJUR = ['cytoplasma', 'cellmembran', 'cellkärna', 'mitokondrie', 'ribosom'];
const VAXT = ['cytoplasma', 'cellmembran', 'cellvägg', 'cellkärna', 'kloroplast', 'vacuol'];

/* 1. varje del som används finns beskriven */
const delarNycklar = Object.keys(C.DELAR);
C.UPPGIFTER.forEach(q => {
  ok(delarNycklar.includes(q.del), `uppgift pekar på okänd del: ${q.del}`);
  ok(q.fraga && q.fraga.trim(), `tom fråga (nivå ${q.niva})`);
  ok(q.svar && q.fel && q.hint, `tom svar/fel/hint (nivå ${q.niva}, ${q.del})`);
});

/* 2. rätt del finns i den ritade cellen och ritas i koden */
const krav = c => (c === 'vaxt' ? VAXT : DJUR);
C.UPPGIFTER.forEach(q => {
  ok(krav(q.cell).includes(q.del), `${q.del} finns inte i ${q.cell}-cellen`);
  ok(app.includes('data-del="' + q.del + '"'), `${q.del} ritas inte i app.js`);
  const del = C.DELAR[q.del];
  ok(del.namn && del.funktion, `delen ${q.del} saknar namn/funktion`);
});

/* 3. varje nivå har fem uppgifter och samma del frågas inte två gånger i en nivå */
for (const n of [1, 2, 3]) {
  const u = C.UPPGIFTER.filter(q => q.niva === n);
  ok(u.length === 5, `nivå ${n} har ${u.length} uppgifter, inte 5`);
  const sedda = new Set(u.map(q => q.del));
  ok(sedda.size === u.length, `nivå ${n} frågar samma del flera gånger`);
}

/* 4. nivå 2 (funktionsfrågor) får inte avslöja delens namn */
const namn = delarNycklar.map(k => C.DELAR[k].namn.toLowerCase());
C.UPPGIFTER.filter(q => q.niva === 2).forEach(q => {
  const f = q.fraga.toLowerCase();
  namn.forEach(n => ok(!f.includes(n), `nivå 2-frågan avslöjar namnet "${n}": ${q.fraga}`));
});

/* 5. nivå 1 frågar efter namnet */
C.UPPGIFTER.filter(q => q.niva === 1).forEach(q => {
  ok(q.fraga.toLowerCase().includes(C.DELAR[q.del].namn.toLowerCase()),
     `nivå 1-frågan nämner inte ${C.DELAR[q.del].namn}: ${q.fraga}`);
});

/* 6. appen har ingen talsyntes och rätt kodsnutt */
ok(!/speechSynthesis/.test(app), 'app.js använder speechSynthesis');
ok(html.includes('ljud/rosten.js'), 'index.html saknar rosten.js');
ok(html.includes('https://www.skolappar.org/kotten.js'), 'index.html saknar kotten.js');

if (fel.length) {
  console.error('FEL:\n - ' + fel.join('\n - '));
  process.exit(1);
}
console.log(`OK: ${C.UPPGIFTER.length} uppgifter, ${delarNycklar.length} delar, ${C.FRASER.length} fraser, 0 fel`);
