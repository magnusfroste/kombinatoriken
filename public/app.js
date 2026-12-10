/* Kombinatoriken – gör en glass av varje sort.
   Matematik åk 4–6: enkel kombinatorik i konkreta situationer (MA.4-6.4.2). */
(function () {
  "use strict";

  var D = window.KOMB;

  var S = {
    lage: "start",     // start | spela | klar | nivaklar | slut
    niva: 1,
    i: 0,
    stjarnor: 0,
    klara: 0,
    ljud: true,
    runda: null,
    hittade: [],       // nycklar "smak|strut[|strossel]"
    val: {},           // axel -> id
    felKlar: 0,
    star: false
  };

  var els = {};
  ["startskarm", "spela", "hud", "hudniva", "hudupg", "hudstjarnor", "fragrad", "bricka",
   "smakrad", "strutrad", "strosselrad", "klarknapp", "fblad", "nivaklar", "nivaklar-titel",
   "nivaklar-stjarnor", "slutskarm", "slut-stjarnor", "ljudknapp", "hjalpknapp"].forEach(function (id) {
    els[id] = document.getElementById(id);
  });

  /* ---------- rösten (alltid mp3 via ljud/rosten.js) ---------- */
  function sag(text) {
    if (!S.ljud || !text) return;
    if (!window.__rost(text)) console.warn("saknar mp3:", text);
  }

  function event(namn, varde) {
    if (window.skolappar && window.skolappar.event) {
      try { window.skolappar.event(namn, varde); } catch (e) { /* kodsnutten saknas lokalt */ }
    }
  }

  /* ---------- kotten ---------- */
  function kottSVG(humor) {
    humor = humor || "glad";
    var mun = humor === "tänker" ? "M40 70 L60 70"
      : humor === "förvånad" ? "M50 70 m-5 0 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0"
      : "M38 66 C44 74 56 74 62 66";
    return '<svg viewBox="0 0 100 104" aria-hidden="true">' +
      '<path d="M50 8 C20 8 8 30 8 58 C8 86 24 96 50 96 C76 96 92 86 92 58 C92 30 80 8 50 8 Z" fill="#a97142" stroke="#6b4423" stroke-width="3"/>' +
      '<path d="M28 34 L50 12 L72 34 Z" fill="#5b8c4a" stroke="#3e6134" stroke-width="2"/>' +
      '<circle cx="38" cy="46" r="7" fill="#fff" stroke="#6b4423" stroke-width="2"/>' +
      '<circle cx="62" cy="46" r="7" fill="#fff" stroke="#6b4423" stroke-width="2"/>' +
      '<circle cx="' + (humor === "tänker" ? 40 : 38) + '" cy="47" r="3" fill="#2b2b2b"/>' +
      '<circle cx="' + (humor === "tänker" ? 64 : 62) + '" cy="47" r="3" fill="#2b2b2b"/>' +
      '<path d="' + mun + '" fill="none" stroke="#6b4423" stroke-width="3" stroke-linecap="round"/>' +
      '</svg>';
  }

  /* ---------- glassen ritas i kod ---------- */
  function glassSVG(smak, strut, strossel, id) {
    var f = D.SMAKER[smak] || { farg: "#ccc", prick: "#eee" };
    var s = '<svg viewBox="0 0 100 130" aria-hidden="true">';
    if (strut === "bagare") {
      s += '<path d="M26 62 L74 62 L64 124 L36 124 Z" fill="#e8d9bd" stroke="#b89d72" stroke-width="3"/>';
      s += '<path d="M30 74 L70 74" stroke="#c9b48f" stroke-width="3"/>';
    } else {
      s += '<path d="M24 60 L76 60 L50 126 Z" fill="#e0b978" stroke="#a97f42" stroke-width="3"/>';
      s += '<path d="M32 68 L68 68 M38 82 L62 82 M44 96 L56 96" stroke="#c79b58" stroke-width="3"/>';
    }
    s += '<circle cx="50" cy="42" r="27" fill="' + f.farg + '" stroke="#8a6a4a" stroke-width="3"/>';
    s += '<circle cx="41" cy="33" r="4" fill="' + f.prick + '"/>';
    s += '<circle cx="58" cy="48" r="3.4" fill="' + f.prick + '"/>';
    s += '<circle cx="52" cy="30" r="2.6" fill="' + f.prick + '"/>';
    if (strossel === "strossel") {
      var str = ["#e0566f", "#f0d24a", "#5b6bb5", "#8fb46a"];
      var punkter = [[40, 28], [56, 24], [64, 40], [36, 46], [50, 54], [46, 38]];
      punkter.forEach(function (p, n) {
        s += '<rect x="' + p[0] + '" y="' + p[1] + '" width="7" height="3" rx="1.5" transform="rotate(' + (n * 37) + ' ' + p[0] + ' ' + p[1] + ')" fill="' + str[n % 4] + '"/>';
      });
    } else if (strossel === "choklad") {
      s += '<path d="M25 40 Q38 30 50 40 T75 40 L75 30 Q50 20 25 30 Z" fill="#5a3418" opacity=".9"/>';
      s += '<path d="M30 46 Q42 52 50 44 T70 46" stroke="#5a3418" stroke-width="5" fill="none" stroke-linecap="round"/>';
    }
    s += "</svg>";
    return s;
  }

  /* ---------- hud ---------- */
  function ritaHud() {
    els.hudniva.textContent = "Nivå " + S.niva;
    els.hudupg.textContent = (S.i + 1) + "/5";
    els.hudstjarnor.textContent = S.stjarnor + " ★";
  }

  /* ---------- skärmar ---------- */
  function visaStart() {
    S.lage = "start";
    els.startskarm.hidden = false;
    els.spela.hidden = true;
    els.nivaklar.hidden = true;
    els.slutskarm.hidden = true;
  }

  function starta() {
    S.niva = 1; S.i = 0; S.stjarnor = 0; S.klara = 0;
    els.startskarm.hidden = true;
    els.slutskarm.hidden = true;
    els.nivaklar.hidden = true;
    els.spela.hidden = false;
    event("round_start");
    event("level", 1);
    visaNiva(1);
  }

  function visaNiva(n) {
    S.niva = n; S.i = 0;
    ritaHud();
    visaRunda();
    sag(D.NIVA_ROST[n]);
    var n0 = n;
    setTimeout(function () {
      if (S.lage === "spela" && S.niva === n0 && S.i === 0) sag(D.mening(S.runda));
    }, 2800);
  }

  /* ---------- en runda ---------- */
  function visaRunda() {
    S.runda = D.runda(S.niva, S.i);
    S.hittade = [];
    S.val = {};
    S.felKlar = 0;
    S.star = true;
    S.lage = "spela";
    els.fblad.hidden = true;
    els.fblad.textContent = "";
    document.getElementById("nastarad").hidden = true;
    els.klarknapp.disabled = false;
    els.fragrad.textContent = "Gör en glass av varje sort";
    els.bricka.innerHTML = "";
    byggRader();
    ritaHud();
  }

  function knapp(axel, id, etikett, innehall) {
    var b = document.createElement("button");
    b.className = "val-knapp";
    b.type = "button";
    b.dataset.axel = axel;
    b.dataset.id = id;
    b.setAttribute("aria-label", etikett);
    b.innerHTML = innehall + "<span>" + etikett + "</span>";
    b.addEventListener("click", function () { valj(axel, id); });
    return b;
  }

  function byggRader() {
    var r = S.runda;
    els.smakrad.innerHTML = "";
    els.strutrad.innerHTML = "";
    els.strosselrad.innerHTML = "";

    r.smaker.forEach(function (k) {
      var f = D.SMAKER[k];
      var kula = '<svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="19" fill="' + f.farg + '" stroke="#8a6a4a" stroke-width="2.5"/><circle cx="16" cy="16" r="3" fill="' + f.prick + '"/><circle cx="27" cy="26" r="2.6" fill="' + f.prick + '"/></svg>';
      els.smakrad.appendChild(knapp("smak", k, f.namn, kula));
    });

    D.STRUTNYCKEL.forEach(function (k) {
      var s = '<svg viewBox="0 0 44 44" aria-hidden="true">';
      if (k === "bagare") {
        s += '<path d="M12 12 L32 12 L27 38 L17 38 Z" fill="#e8d9bd" stroke="#b89d72" stroke-width="2.5"/>';
      } else {
        s += '<path d="M11 11 L33 11 L22 38 Z" fill="#e0b978" stroke="#a97f42" stroke-width="2.5"/>';
        s += '<path d="M16 17 L28 17 M18 24 L26 24" stroke="#c79b58" stroke-width="2"/>';
      }
      s += "</svg>";
      els.strutrad.appendChild(knapp("strut", k, D.STRUTAR[k].namn, s));
    });

    if (S.niva === 3) {
      els.strosselrad.hidden = false;
      D.STROSSELNYCKEL.forEach(function (k) {
        var f = D.STROSSEL[k];
        var s = '<svg viewBox="0 0 44 44" aria-hidden="true">';
        if (k === "strossel") {
          [[12, 16], [24, 12], [31, 22], [16, 28], [26, 32], [20, 22]].forEach(function (p, n) {
            s += '<rect x="' + p[0] + '" y="' + p[1] + '" width="8" height="3.4" rx="1.7" transform="rotate(' + (n * 41) + ' ' + p[0] + ' ' + p[1] + ')" fill="' + ["#e0566f", "#f0d24a", "#5b6bb5", "#8fb46a"][n % 4] + '"/>';
          });
        } else {
          s += '<path d="M8 20 Q16 12 22 20 T36 20 L36 14 Q22 6 8 14 Z" fill="' + f.farg + '"/>';
          s += '<path d="M12 28 Q20 34 26 26 T34 28" stroke="' + f.farg + '" stroke-width="4" fill="none" stroke-linecap="round"/>';
        }
        s += "</svg>";
        els.strosselrad.appendChild(knapp("strossel", k, f.namn, s));
      });
    } else {
      els.strosselrad.hidden = true;
    }
  }

  function markeraVal() {
    document.querySelectorAll(".val-knapp").forEach(function (b) {
      b.classList.toggle("vald", S.val[b.dataset.axel] === b.dataset.id);
    });
  }

  function valj(axel, id) {
    if (S.lage !== "spela") return;
    S.val[axel] = id;
    markeraVal();
    var axlar = D.axlar(S.niva);
    var alla = axlar.every(function (a) { return !!S.val[a]; });
    if (alla) prova();
  }

  function prova() {
    var axlar = D.axlar(S.niva);
    var nyckel = axlar.map(function (a) { return S.val[a]; }).join("|");
    if (S.hittade.indexOf(nyckel) !== -1) {
      els.fblad.hidden = false;
      els.fblad.textContent = D.DUBBEL_TEXT;
      sag(D.DUBBEL_TEXT);
      return;
    }
    S.hittade.push(nyckel);
    els.fblad.hidden = false;
    els.fblad.textContent = D.NY_TEXT;
    sag(D.NY_TEXT);
    var d = document.createElement("div");
    d.className = "glass-mini ny";
    d.dataset.nyckel = nyckel;
    d.innerHTML = glassSVG(S.val.smak, S.val.strut, S.val.strossel);
    els.bricka.appendChild(d);
    ritaHud();
  }

  function klar() {
    if (S.lage !== "spela") return;
    var forvantat = D.kombinationer(S.runda);
    if (S.hittade.length >= forvantat.length) {
      S.lage = "klar";
      els.klarknapp.disabled = true;
      if (S.star) S.stjarnor += 1;
      ritaHud();
      els.fblad.hidden = false;
      els.fblad.textContent = D.ALLA_TEXT + " Det finns " + forvantat.length + " glassar.";
      sag(D.ALLA_TEXT);
      visaNasta();
    } else {
      S.felKlar += 1;
      S.star = false;
      els.fblad.hidden = false;
      els.fblad.textContent = D.FEL_TEXT;
      event("hint");
      sag(D.FEL_TEXT);
    }
  }

  /* Nästa: rösten får läsa klart tills eleven trycker. Ingen klocka går vidare. */
  function visaNasta() {
    document.getElementById("nastarad").hidden = false;
    document.getElementById("nasta").scrollIntoView({ block: "nearest" });
  }

  function nasta() {
    S.klara += 1;
    if (S.i < 4) {
      S.i += 1;
      visaRunda();
    } else {
      nivaKlar();
    }
  }

  function nivaKlar() {
    if (S.niva === 3) { visaSlut(); return; }
    var nastaNiva = S.niva + 1;
    S.lage = "nivaklar";
    els.nivaklar.hidden = false;
    document.getElementById("nivaklar-titel").textContent = "Nivå " + S.niva + " klar!";
    document.getElementById("nivaklar-stjarnor").textContent = S.stjarnor + " ★";
    event("level", nastaNiva);
    sag("Nivå " + S.niva + " är klar.");
    els.nivaklar.querySelector(".fortsatt").onclick = function () {
      els.nivaklar.hidden = true;
      visaNiva(nastaNiva);
    };
    els.nivaklar.querySelector(".fortsatt").focus();
  }

  function visaSlut() {
    S.lage = "slut";
    event("round_done", Math.round(S.klara / 15 * 100));
    els.slutskarm.hidden = false;
    document.getElementById("slut-stjarnor").textContent = S.stjarnor + " ★ av 15";
    document.getElementById("slut-kott").innerHTML = kottSVG("glad");
    sag(D.SLUT_ROST);
  }

  /* ---------- ljud och hjälp ---------- */
  function kopplaLjud() {
    els.ljudknapp.addEventListener("click", function () {
      S.ljud = !S.ljud;
      els.ljudknapp.textContent = S.ljud ? "🔊" : "🔇";
      els.ljudknapp.setAttribute("aria-label", S.ljud ? "Stäng av ljud" : "Slå på ljud");
      if (window.__rostStopp) window.__rostStopp();
      event(S.ljud ? "sound_on" : "sound_off");
      if (S.ljud) sag(D.mening(S.runda));
    });
  }

  function kopplaHjalp() {
    els.hjalpknapp.addEventListener("click", function () {
      event("hint");
      els.fragrad.classList.remove("blinkar");
      void els.fragrad.offsetWidth;
      els.fragrad.classList.add("blinkar");
      sag(D.mening(S.runda));
    });
  }

  /* ---------- start ---------- */
  function ladda() {
    document.getElementById("start-kott").innerHTML = kottSVG("glad");
    document.getElementById("nivaklar-kott").innerHTML = kottSVG("glad");
    els.startskarm.querySelector(".play").addEventListener("click", starta);
    els.klarknapp.addEventListener("click", klar);
    document.getElementById("nasta").addEventListener("click", function () {
      if (S.lage !== "klar") return;
      document.getElementById("nastarad").hidden = true;
      nasta();
    });
    els.slutskarm.querySelector(".replay").addEventListener("click", function () {
      els.slutskarm.hidden = true;
      starta();
    });
    kopplaLjud();
    kopplaHjalp();
    S.runda = D.RUNDOR[0];
    visaStart();

    window.__komb = {
      S: S,
      D: D,
      starta: starta,
      valj: valj,
      klar: klar,
      nasta: nasta,
      visaNiva: visaNiva,
      forvantade: function () { return D.kombinationer(S.runda); }
    };
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", ladda);
  } else {
    ladda();
  }
})();
