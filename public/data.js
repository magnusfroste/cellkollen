/* Cellkollen – data.js
 * Fakta om cellens delar (biologi åk 7–9, Lgr22 BI.7-9.2.1).
 * Varje uppgift: vilken cell (djur/vaxt), vilken del som är rätt, fråga, svar, fel och ledtråd.
 * Text och tal är samma meningar – appen säger exakt det som står.
 */
window.CELL = (function () {
  'use strict';

  /* Cellens delar. `namn` sägs och skrivs; `funktion` beskriver uppgiften. */
  var DELAR = {
    cellmembran: {
      namn: 'Cellmembran',
      funktion: 'Den tunna hinna som omger cellen. Den håller ihop cellen och släpper in och ut ämnen.',
      kort: 'omger cellen och släpper in och ut ämnen'
    },
    cellvägg: {
      namn: 'Cellvägg',
      funktion: 'Ett fast skal utanpå membranet som bara växtceller har. Det ger växten stöd och skydd.',
      kort: 'ger växtcellen stöd och skydd'
    },
    cytoplasma: {
      namn: 'Cytoplasma',
      funktion: 'Den geléartade vätskan inuti cellen där cellens delar ligger.',
      kort: 'är den geléartade vätskan runt cellens delar'
    },
    cellkärna: {
      namn: 'Cellkärna',
      funktion: 'Cellen styrs härifrån. Här förvaras arvsmassan, alltså DNA.',
      kort: 'styr cellen och förvarar arvsmassan'
    },
    mitokondrie: {
      namn: 'Mitokondrie',
      funktion: 'Här bildas energi genom cellandning.',
      kort: 'bildar energi genom cellandning'
    },
    ribosom: {
      namn: 'Ribosom',
      funktion: 'Här tillverkas cellens proteiner.',
      kort: 'tillverkar cellens proteiner'
    },
    kloroplast: {
      namn: 'Kloroplast',
      funktion: 'Gröna delar där fotosyntesen sker. Cellen gör socker av ljus, vatten och koldioxid.',
      kort: 'sker fotosyntesen – socker av ljus, vatten och koldioxid'
    },
    vacuol: {
      namn: 'Vacuol',
      funktion: 'En stor blåsa fylld av vatten som håller växten spänstig.',
      kort: 'är en blåsa med vatten som håller växten spänstig'
    }
  };

  /* Nivå 1 – djurens cell, namn -> peka.
     Nivå 2 – djurens cell, funktion -> peka.
     Nivå 3 – växtcellen. */
  var UPPGIFTER = [
    /* ---- nivå 1 ---- */
    { niva: 1, cell: 'djur', del: 'cellkärna', fraga: 'Var sitter cellkärnan?',
      svar: 'Rätt! Det här är cellkärnan.', fel: 'Inte den. Cellkärnan är cellens stora mitt.',
      hint: 'Cellen styrs från cellkärnan. Peka på den stora runda delen.' },
    { niva: 1, cell: 'djur', del: 'cellmembran', fraga: 'Var sitter cellmembranet?',
      svar: 'Rätt! Det här är cellmembranet.', fel: 'Inte den. Membranet ligger runt hela cellen.',
      hint: 'Membranet är hinnan som omger cellen. Peka på kanten.' },
    { niva: 1, cell: 'djur', del: 'cytoplasma', fraga: 'Var är cytoplasman?',
      svar: 'Rätt! Det här är cytoplasman.', fel: 'Inte den. Cytoplasman är vätskan runt delarna.',
      hint: 'Cytoplasman är vätskan inne i cellen. Peka på det mjuka fältet.' },
    { niva: 1, cell: 'djur', del: 'mitokondrie', fraga: 'Var sitter en mitokondrie?',
      svar: 'Rätt! Det här är en mitokondrie.', fel: 'Inte den. Mitokondrien ser ut som en liten böna.',
      hint: 'Mitokondrien är cellens kraftverk. Peka på den orangea bönan.' },
    { niva: 1, cell: 'djur', del: 'ribosom', fraga: 'Var sitter ribosomerna?',
      svar: 'Rätt! Det här är ribosomerna.', fel: 'Inte den. Ribosomerna är många små prickar tillsammans.',
      hint: 'Ribosomerna är små prickar. Peka på prickklungan.' },

    /* ---- nivå 2 ---- */
    { niva: 2, cell: 'djur', del: 'cellkärna', fraga: 'I vilken del förvaras arvsmassan?',
      svar: 'Rätt! Arvsmassan finns i cellkärnan.', fel: 'Inte den. Arvsmassan ligger i cellkärnan.',
      hint: 'Arvsmassan, DNA, finns i cellkärnan.' },
    { niva: 2, cell: 'djur', del: 'mitokondrie', fraga: 'I vilken del bildas energi genom cellandning?',
      svar: 'Rätt! Energin bildas i mitokondrien.', fel: 'Inte den. Cellandningen sker i mitokondrien.',
      hint: 'Cellandningen sker i mitokondrien – kraftverket.' },
    { niva: 2, cell: 'djur', del: 'cellmembran', fraga: 'Vilken del släpper in och ut ämnen?',
      svar: 'Rätt! Cellmembranet släpper in och ut ämnen.', fel: 'Inte den. Det är membranet som reglerar.',
      hint: 'Membranet är cellens dörr – det släpper in och ut ämnen.' },
    { niva: 2, cell: 'djur', del: 'ribosom', fraga: 'I vilken del tillverkas proteinerna?',
      svar: 'Rätt! Proteinerna tillverkas i ribosomerna.', fel: 'Inte den. Proteinerna görs i ribosomerna.',
      hint: 'Proteinerna byggs i ribosomerna.' },
    { niva: 2, cell: 'djur', del: 'cytoplasma', fraga: 'Vilken del är den geléartade vätskan runt delarna?',
      svar: 'Rätt! Det är cytoplasman.', fel: 'Inte den. Vätskan runt delarna är cytoplasman.',
      hint: 'Cytoplasman är vätskan som delarna ligger i.' },

    /* ---- nivå 3: växtcellen ---- */
    { niva: 3, cell: 'vaxt', del: 'cellvägg', fraga: 'Vilken del ger växtcellen stöd och skydd?',
      svar: 'Rätt! Cellväggen ger stöd och skydd.', fel: 'Inte den. Cellväggen är det yttersta fasta skalet.',
      hint: 'Cellväggen är skalet ytterst på växtcellen.' },
    { niva: 3, cell: 'vaxt', del: 'kloroplast', fraga: 'I vilken del sker fotosyntesen?',
      svar: 'Rätt! Fotosyntesen sker i kloroplasten.', fel: 'Inte den. Fotosyntesen sker i kloroplasten.',
      hint: 'Kloroplasten är grön och gör socker av ljus, vatten och koldioxid.' },
    { niva: 3, cell: 'vaxt', del: 'vacuol', fraga: 'Var är den stora blåsan med vatten?',
      svar: 'Rätt! Det här är vacuolen.', fel: 'Inte den. Vacuolen är den stora blåsan.',
      hint: 'Vacuolen är den stora blåsan som håller växten spänstig.' },
    { niva: 3, cell: 'vaxt', del: 'cellkärna', fraga: 'Var sitter cellkärnan i växtcellen?',
      svar: 'Rätt! Det här är cellkärnan.', fel: 'Inte den. Cellkärnan ligger vid sidan om vacuolen.',
      hint: 'Cellkärnan ligger vid sidan om den stora vacuolen.' },
    { niva: 3, cell: 'vaxt', del: 'cellmembran', fraga: 'Vilken del sitter innanför cellväggen och släpper in och ut ämnen?',
      svar: 'Rätt! Cellmembranet sitter innanför cellväggen.', fel: 'Inte den. Membranet är hinnan innanför skalet.',
      hint: 'Membranet är hinnan strax innanför cellväggen.' }
  ];

  var FRASER = [
    'Titta på cellen. Peka på rätt del.',
    'Nu handlar frågorna om vad delarna gör.',
    'Nu tittar vi på en växtcell.',
    'Nivå 1 klar.',
    'Nivå 2 klar.',
    'Alla tre nivåerna är klara.'
  ];

  return { DELAR: DELAR, UPPGIFTER: UPPGIFTER, FRASER: FRASER };
})();
