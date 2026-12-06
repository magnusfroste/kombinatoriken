/* Kombinatoriken – gör en glass av varje sort.
   Matematik åk 4–6: enkel kombinatorik i konkreta situationer (MA.4-6.4.2). */

window.KOMB = (function () {
  "use strict";

  var SMAKER = {
    jordgubb: { namn: "Jordgubb", farg: "#e0566f", prick: "#f7b3c0" },
    choklad:  { namn: "Choklad",  farg: "#7a4b2a", prick: "#a9764c" },
    vanilj:   { namn: "Vanilj",   farg: "#f2e3b3", prick: "#fff6dc" },
    blabar:   { namn: "Blåbär",   farg: "#5b6bb5", prick: "#93a0dc" },
    pistage:  { namn: "Pistage",  farg: "#8fb46a", prick: "#c2dc9c" },
    citron:   { namn: "Citron",   farg: "#f0d24a", prick: "#fff0a0" },
    hallon:   { namn: "Hallon",   farg: "#c23a5e", prick: "#ec93a8" },
    mint:     { namn: "Mint",     farg: "#7fc8b0", prick: "#c2ecdd" },
    apelsin:  { namn: "Apelsin",  farg: "#ef8b3c", prick: "#ffc489" },
    banan:    { namn: "Banan",    farg: "#f2d06b", prick: "#fff0b8" }
  };

  var STRUTAR = {
    vaffla: { namn: "Våffla" },
    bagare: { namn: "Bägare" }
  };

  var STROSSEL = {
    strossel: { namn: "Strössel", farg: "#e0566f" },
    choklad:  { namn: "Chokladsås", farg: "#5a3418" }
  };

  /* 15 rundor: 5 per nivå. Nivå 1 = 3 smaker × 2 strutar (6),
     nivå 2 = 4 smaker × 2 strutar (8), nivå 3 = 3 smaker × 2 strutar × 2 strössel (12). */
  var RUNDOR = [
    { niva: 1, smaker: ["jordgubb", "choklad", "vanilj"] },
    { niva: 1, smaker: ["blabar", "citron", "hallon"] },
    { niva: 1, smaker: ["pistage", "mint", "apelsin"] },
    { niva: 1, smaker: ["banan", "choklad", "hallon"] },
    { niva: 1, smaker: ["vanilj", "blabar", "apelsin"] },

    { niva: 2, smaker: ["jordgubb", "choklad", "vanilj", "mint"] },
    { niva: 2, smaker: ["citron", "hallon", "blabar", "pistage"] },
    { niva: 2, smaker: ["apelsin", "banan", "choklad", "mint"] },
    { niva: 2, smaker: ["vanilj", "jordgubb", "citron", "blabar"] },
    { niva: 2, smaker: ["hallon", "pistage", "banan", "apelsin"] },

    { niva: 3, smaker: ["jordgubb", "choklad", "vanilj"] },
    { niva: 3, smaker: ["blabar", "citron", "hallon"] },
    { niva: 3, smaker: ["pistage", "mint", "apelsin"] },
    { niva: 3, smaker: ["banan", "choklad", "jordgubb"] },
    { niva: 3, smaker: ["vanilj", "blabar", "hallon"] }
  ];

  var STRUTNYCKEL = ["vaffla", "bagare"];
  var STROSSELNYCKEL = ["strossel", "choklad"];

  function axlar(niva) {
    return niva === 3 ? ["smak", "strut", "strossel"] : ["smak", "strut"];
  }

  /* Alla unika kombinationer för en runda – räknade ur rundans egna listor. */
  function kombinationer(r) {
    var ut = [];
    var smaker = r.smaker;
    if (r.niva === 3) {
      smaker.forEach(function (s) {
        STRUTNYCKEL.forEach(function (st) {
          STROSSELNYCKEL.forEach(function (to) {
            ut.push(s + "|" + st + "|" + to);
          });
        });
      });
    } else {
      smaker.forEach(function (s) {
        STRUTNYCKEL.forEach(function (st) {
          ut.push(s + "|" + st);
        });
      });
    }
    return ut;
  }

  function runda(niva, i) {
    var lista = RUNDOR.filter(function (r) { return r.niva === niva; });
    return lista[i];
  }

  function mening(r) {
    var namn = r.smaker.map(function (k) { return SMAKER[k].namn.toLowerCase(); });
    var s = "Smakerna är " + namn.slice(0, -1).join(", ") + " och " + namn[namn.length - 1] + ".";
    if (r.niva === 3) s += " Varje glass ska också ha en strut och ett strössel.";
    return s;
  }

  return {
    SMAKER: SMAKER,
    STRUTAR: STRUTAR,
    STROSSEL: STROSSEL,
    STRUTNYCKEL: STRUTNYCKEL,
    STROSSELNYCKEL: STROSSELNYCKEL,
    RUNDOR: RUNDOR,
    axlar: axlar,
    kombinationer: kombinationer,
    runda: runda,
    mening: mening,
    NIVA_ROST: {
      1: "Nivå ett. Gör en glass av varje sort. Tryck på en smak och sedan på en strut.",
      2: "Nivå två. Nu finns det fyra smaker. Gör en glass av varje sort.",
      3: "Nivå tre. Nu ska varje glass ha en smak, en strut och ett strössel."
    },
    FEL_TEXT: "Det finns fler glassar kvar. Titta på raderna: varje smak kan ha båda strutarna.",
    DUBBEL_TEXT: "Den glassen har du redan.",
    NY_TEXT: "Ny glass!",
    ALLA_TEXT: "Rätt! Du hittade alla glassar.",
    SLUT_ROST: "Alla nivåer är klara! Du kan kombinationerna."
  };
})();
