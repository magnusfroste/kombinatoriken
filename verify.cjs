/* Kontrollerar Kombinatorikens data: unika kombinationer, rätt antal per nivå,
   alla smaker/strutar används, ingen dubblett av smak i samma runda.
   Kör: node verify.cjs */
const fs = require("fs");
const vm = require("vm");

const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync("public/data.js", "utf8"), ctx);
const D = ctx.window.KOMB;

let fel = 0;
function ok(villkor, text) {
  if (!villkor) { console.log("FEL: " + text); fel++; }
  else console.log("ok   " + text);
}

ok(D.RUNDOR.length === 15, "15 rundor");

const perNiva = { 1: 0, 2: 0, 3: 0 };
D.RUNDOR.forEach((r, i) => {
  perNiva[r.niva]++;
  const n = r.niva === 1 ? 6 : r.niva === 2 ? 8 : 12;
  const k = D.kombinationer(r);
  ok(k.length === n, `runda ${i + 1}: ${k.length} kombinationer (väntat ${n})`);
  ok(new Set(k).size === k.length, `runda ${i + 1}: inga dubbletter`);
  ok(new Set(r.smaker).size === r.smaker.length, `runda ${i + 1}: unika smaker`);
  r.smaker.forEach(s => ok(!!D.SMAKER[s], `runda ${i + 1}: smaken ${s} finns`));
  k.forEach(nyckel => {
    const delar = nyckel.split("|");
    ok(!!D.SMAKER[delar[0]], `  ${nyckel}: smak`);
    ok(!!D.STRUTAR[delar[1]], `  ${nyckel}: strut`);
    if (r.niva === 3) ok(!!D.STROSSEL[delar[2]], `  ${nyckel}: strössel`);
  });
});
ok(perNiva[1] === 5 && perNiva[2] === 5 && perNiva[3] === 5, "fem rundor per nivå");

/* Varje smak ska förekomma i minst en runda, annars ritas den aldrig. */
const anvanda = new Set();
D.RUNDOR.forEach(r => r.smaker.forEach(s => anvanda.add(s)));
Object.keys(D.SMAKER).forEach(s => ok(anvanda.has(s), `smaken ${s} används`));

/* Alla meningar som sägs ska ha en mp3-fil. */
const lines = fs.readFileSync("public/ljud/lines.js", "utf8");
const roster = [];
Object.values(D.NIVA_ROST).forEach(t => roster.push(t));
D.RUNDOR.forEach(r => roster.push(D.mening(r)));
[D.FEL_TEXT, D.DUBBEL_TEXT, D.NY_TEXT, D.ALLA_TEXT, D.SLUT_ROST, "Nivå 1 är klar.", "Nivå 2 är klar."]
  .forEach(t => roster.push(t));
roster.forEach(t => {
  ok(lines.includes(JSON.stringify(t)), `röst finns: ${t.slice(0, 40)}…`);
  const m = lines.match(new RegExp('"' + t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + '":\\s*"([^"]+)"'));
  if (m) ok(fs.existsSync("public/ljud/" + m[1] + ".mp3"), `  mp3 ${m[1]}.mp3`);
});

/* Ingen talsyntes någonstans i appens kod. */
["public/app.js", "public/data.js", "public/ljud/rosten.js"].forEach(f => {
  const s = fs.readFileSync(f, "utf8");
  ok(!/speechSynthesis/.test(s), `${f}: ingen speechSynthesis`);
});

console.log(fel === 0 ? "\nALLA KONTROLLER OK" : `\n${fel} FEL`);
process.exit(fel === 0 ? 0 : 1);
