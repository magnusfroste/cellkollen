/* Cellkollen – app.js
 * Cellens delar, biologi åk 7–9 (Lgr22 BI.7-9.2.1). Allt ritas i kod; ingen bild, ingen CDN.
 * Eleven pekar på rätt del i cellen. Frågan står skriven och läses upp.
 */
(function () {
  'use strict';

  var P = { papper: '#FBF7EF', papper2: '#F2EBDC', black: '#2E2A26', accent: '#1F6FB2',
    guld: '#F2B01E', gron: '#3E8E5A', rod: '#C4453C', kotte: '#A9693C', kotteMörk: '#7E4B27' };

  var D = globalThis.CELL;
  var PER_NIVA = 5;

  var S = { niva: 1, i: 0, lage: 'start', ljud: true, stjarnor: [0, 0, 0], fel: 0, korig: false, q: null };

  var scen = document.getElementById('scen');
  var fragText = document.getElementById('fragText');
  var svarText = document.getElementById('svarText');
  var hud = document.getElementById('hud');
  var spel = document.getElementById('spel');
  var startskarm = document.getElementById('startskarm');
  var ruta = document.getElementById('ruta'), rutaText = document.getElementById('rutaText');
  var rutaSiffra = document.getElementById('rutaSiffra'), rutaKnapp = document.getElementById('rutaKnapp');
  var prickar = document.getElementById('prickar'), stjarnText = document.getElementById('stjarnText');
  var nivaKnapp = document.getElementById('nivaKnapp'), ljudKnapp = document.getElementById('ljud');
  var nastaKnapp = document.getElementById('nasta');

  var reducerad = false;
  try { reducerad = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}

  function spår(ev, data) {
    try { if (window.skolappar && window.skolappar.event) window.skolappar.event(ev, data); } catch (e) {}
  }

  /* ---------------- ljud ---------------- */
  var ac = null;
  function blip(frekvens, längd, typ) {
    if (!S.ljud) return;
    try {
      if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)();
      var o = ac.createOscillator(), g = ac.createGain();
      o.type = typ || 'sine'; o.frequency.value = frekvens;
      g.gain.setValueAtTime(0.0001, ac.currentTime);
      g.gain.exponentialRampToValueAtTime(0.16, ac.currentTime + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + (längd || 0.18));
      o.connect(g); g.connect(ac.destination);
      o.start(); o.stop(ac.currentTime + (längd || 0.18) + 0.02);
    } catch (e) {}
  }
  function tala(text) {
    if (!S.ljud || !text) return;
    try { window.__rost && window.__rost(text); } catch (e) {}
  }


  /* ---------------- cellen ritas i kod ---------------- */
  function prickarRing(cx, cy, r, n, frö) {
    // deterministiska prickar i en klunga
    var s = '';
    for (var k = 0; k < n; k++) {
      var a = (k * 2.399 + frö) % (Math.PI * 2);
      var rad = r * (0.28 + 0.68 * ((k * 0.618) % 1));
      var x = cx + Math.cos(a) * rad, y = cy + Math.sin(a) * rad * 0.92;
      s += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="9" fill="#8C5A2B" opacity=".8"/>';
    }
    return s;
  }

  function mitokondrie(x, y, rot) {
    return '<g class="del" data-del="mitokondrie" transform="translate(' + x + ',' + y + ') rotate(' + rot + ')">' +
      '<rect x="-88" y="-46" width="176" height="92" rx="46" fill="#E8A15A" stroke="#B9702F" stroke-width="5"/>' +
      '<path d="M-58 -30 l0 60 M-29 -22 l0 44 M0 -30 l0 60 M29 -22 l0 44 M58 -30 l0 60" stroke="#B9702F" stroke-width="4" fill="none" opacity=".6"/>' +
      '</g>';
  }

  function kloroplast(x, y, rot) {
    return '<g class="del" data-del="kloroplast" transform="translate(' + x + ',' + y + ') rotate(' + rot + ')">' +
      '<ellipse rx="54" ry="29" fill="#5FA96F" stroke="#2F6B43" stroke-width="5"/>' +
      '<ellipse rx="30" ry="13" fill="#2F6B43" opacity=".35"/>' +
      '</g>';
  }

  function karnaDel(cx, cy, r) {
    return '<g class="del" data-del="cellkärna">' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#B7A6D6" stroke="#6E56A0" stroke-width="6"/>' +
      '<circle cx="' + (cx + r * 0.2) + '" cy="' + (cy + r * 0.15) + '" r="' + (r * 0.32) + '" fill="#6E56A0"/>' +
      '</g>';
  }

  function djurCell() {
    var cx = 500, cy = 330, rx = 440, ry = 292;
    var e = 'cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '"';
    return '<ellipse class="del" data-del="cytoplasma" ' + e + ' fill="#F7F1E2"/>' +
      '<ellipse class="del" data-del="cellmembran" ' + e + ' fill="none" stroke="#C9A24B" stroke-width="18"/>' +
      '<ellipse class="hit" data-del="cellmembran" ' + e + ' fill="none" stroke="transparent" stroke-width="72" pointer-events="stroke"/>' +
      '<circle class="hit" data-del="ribosom" cx="300" cy="470" r="78" fill="transparent" pointer-events="all"/>' +
      '<g class="del" data-del="ribosom">' + prickarRing(300, 470, 74, 16, 0.9) + '</g>' +
      mitokondrie(740, 300, -16) + mitokondrie(700, 480, 14) +
      karnaDel(320, 260, 100);
  }

  function vaxtCell() {
    var cx = 500, cy = 330;
    var vägg = 'cx="' + cx + '" cy="' + cy + '" rx="470" ry="310"';
    var memb = 'cx="' + cx + '" cy="' + cy + '" rx="388" ry="244"';
    return '<ellipse class="del" data-del="cytoplasma" ' + memb + ' fill="#F7F1E2"/>' +
      '<ellipse class="del" data-del="cellmembran" ' + memb + ' fill="none" stroke="#C9A24B" stroke-width="14"/>' +
      '<ellipse class="hit" data-del="cellmembran" ' + memb + ' fill="none" stroke="transparent" stroke-width="60" pointer-events="stroke"/>' +
      '<ellipse class="del" data-del="cellvägg" ' + vägg + ' fill="none" stroke="#8B6B3E" stroke-width="30"/>' +
      '<ellipse class="hit" data-del="cellvägg" ' + vägg + ' fill="none" stroke="transparent" stroke-width="66" pointer-events="stroke"/>' +
      '<ellipse class="del" data-del="vacuol" cx="585" cy="330" rx="195" ry="140" fill="#CFE3F0" stroke="#7FA8C4" stroke-width="5"/>' +
      kloroplast(300, 490, -8) + kloroplast(730, 460, 20) + kloroplast(420, 150, 6) +
      karnaDel(235, 300, 82);
  }

  function ritaCell() {
    var cell = (S.q && S.q.cell === 'vaxt') ? vaxtCell() : djurCell();
    scen.innerHTML = '<svg viewBox="0 0 1000 660" preserveAspectRatio="xMidYMid meet" ' +
      'aria-label="En cell med sina delar">' + cell + '</svg>';
  }

  /* ---------------- uppgifter ---------------- */
  function rensa(f) {
    var el = scen.querySelectorAll('[data-del]');
    for (var k = 0; k < el.length; k++) el[k].classList.remove('puls', 'ratt', 'fel');
  }
  function markera(del, klass) {
    var el = scen.querySelectorAll('[data-del="' + del + '"]');
    for (var k = 0; k < el.length; k++) if (!el[k].classList.contains('hit')) el[k].classList.add(klass);
  }

  function peka(del) {
    if (S.lage !== 'spel' || S.korig || !del) return;
    if (del === S.q.del) {
      S.korig = true;
      S.stjarnor[S.niva - 1]++;
      stjarnText.textContent = S.stjarnor[S.niva - 1];
      ritarPrickar();
      markera(del, 'ratt');
      S.q.felAntal = S.q.felAntal || 0;
      var svar = S.q.svar + ' ' + D.DELAR[del].namn + ': ' + D.DELAR[del].funktion;
      svarText.textContent = svar;
      tala(svar);
      blip(880, 0.13); setTimeout(function () { blip(1180, 0.16); }, 110);
      nastaKnapp.hidden = false;
    } else {
      S.fel++;
      blip(190, 0.18, 'sawtooth');
      markera(del, 'fel');
      setTimeout(function () { markera(del, 'fel'); rensaFel(del); }, 600);
      if (S.fel >= 2) {
        svarText.textContent = S.q.hint;
        tala(S.q.hint); spår('hint');
        markera(S.q.del, 'puls');
      } else {
        svarText.textContent = S.q.fel;
        tala(S.q.fel);
      }
    }
  }
  function rensaFel(del) {
    var el = scen.querySelectorAll('[data-del="' + del + '"]');
    for (var k = 0; k < el.length; k++) el[k].classList.remove('fel');
  }

  function ritarPrickar() {
    prickar.innerHTML = '';
    for (var k = 0; k < PER_NIVA; k++) {
      var i = document.createElement('i');
      if (k < S.stjarnor[S.niva - 1]) i.className = 'klar';
      prickar.appendChild(i);
    }
  }

  var uppgifter = [];

  function visaUppgift() {
    S.q = uppgifter[S.i];
    S.q.felAntal = 0;
    S.fel = 0; S.korig = false;
    nastaKnapp.hidden = true;
    fragText.textContent = S.q.fraga;
    svarText.textContent = '';
    nivaKnapp.textContent = 'Nivå ' + S.niva;
    ritarPrickar();
    ritaCell();
    tala(S.q.fraga);
  }

  function startaNivå(n) {
    S.niva = n; S.i = 0;
    uppgifter = D.UPPGIFTER.filter(function (q) { return q.niva === n; });
    S.stjarnor[n - 1] = 0;
    S.lage = 'spel';
    startskarm.hidden = true; hud.hidden = false; spel.hidden = false; ruta.hidden = true;
    stjarnText.textContent = '0';
    visaUppgift();
    spår('level', n); spår('round_start');
    var fras = n === 1 ? D.FRASER[0] : (n === 2 ? D.FRASER[1] : D.FRASER[2]);
    setTimeout(function () { tala(fras); }, 900);
    blip(700, 0.12);
  }

  function nästa() {
    S.i++;
    if (S.i >= uppgifter.length) nivåKlar();
    else visaUppgift();
  }

  function nivåKlar() {
    S.lage = 'ruta';
    ruta.hidden = false;
    var st = S.stjarnor[S.niva - 1];
    var procent = Math.round(100 * st / uppgifter.length);
    spår('round_done', procent);
    if (S.niva < 3) {
      rutaText.textContent = 'Nivå ' + S.niva + ' klar.';
      rutaSiffra.textContent = st + ' av ' + uppgifter.length + ' stjärnor';
      rutaKnapp.setAttribute('aria-label', 'Nästa nivå');
      tala(D.FRASER[S.niva === 1 ? 3 : 4]);
    } else {
      var summa = S.stjarnor[0] + S.stjarnor[1] + S.stjarnor[2];
      rutaText.textContent = 'Alla tre nivåerna är klara.';
      rutaSiffra.textContent = summa + ' av 15 stjärnor';
      rutaKnapp.setAttribute('aria-label', 'Spela igen');
      tala(D.FRASER[5]);
    }
    blip(760, 0.13); setTimeout(function () { blip(1020, 0.16); }, 120);
  }

  function rutaKnappKlick() {
    if (S.niva < 3) startaNivå(S.niva + 1);
    else { S.stjarnor = [0, 0, 0]; startaNivå(1); }
  }

  /* ---------------- händelser ---------------- */
  scen.addEventListener('click', function (e) {
    var t = e.target;
    while (t && t !== scen && !(t.getAttribute && t.getAttribute('data-del'))) t = t.parentNode;
    var del = t && t.getAttribute ? t.getAttribute('data-del') : null;
    peka(del);
  });
  nastaKnapp.addEventListener('click', nästa);
  rutaKnapp.addEventListener('click', rutaKnappKlick);
  nivaKnapp.addEventListener('click', function () { startaNivå(S.niva % 3 + 1); });
  ljudKnapp.addEventListener('click', function () {
    S.ljud = !S.ljud;
    ljudKnapp.textContent = S.ljud ? '🔊' : '🔇';
    ljudKnapp.setAttribute('aria-pressed', S.ljud ? 'true' : 'false');
    ljudKnapp.setAttribute('aria-label', S.ljud ? 'Stäng av ljudet' : 'Sätt på ljudet');
    if (!S.ljud) { try { window.__rostStopp && window.__rostStopp(); } catch (e) {} spår('sound_off'); }
  });
  document.getElementById('spela').addEventListener('click', function () { blip(700, 0.12); startaNivå(1); });

  /* testkrok */
  window.__cell = { S: S, startaNivå: startaNivå, peka: peka, nästa: nästa, DELAR: D.DELAR, UPPGIFTER: D.UPPGIFTER };
})();
