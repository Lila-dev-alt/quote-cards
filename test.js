const assert = require("assert");
const qc = require("./cards.js");

const ctx = {
  measureText: (s) => ({ width: s.length * 10 })
};

const lines = qc.wrapText(ctx, "Un Cosy Latté pour deux amoureux qui aiment lire ensemble tous les soirs d'hiver", 200, 2);
assert(lines.length <= 2, "max 2 lignes");
assert(lines[1] && lines[1].endsWith("…"), "ellipsis manquant sur débordement: " + JSON.stringify(lines));

const fits = qc.wrapText(ctx, "Un Cosy Latté pour deux amoureux", 200, 2);
assert(fits.length === 2 && !fits[1].endsWith("…"), "texte tenant sur 2 lignes non tronqué: " + JSON.stringify(fits));

const short = qc.wrapText(ctx, "Court", 200, 2);
assert(short.length === 1 && short[0] === "Court", "texte court inaltéré");

const empty = qc.wrapText(ctx, "", 200, 2);
assert(empty.length === 0, "texte vide -> aucune ligne");

const r1 = qc.mulberry32(42);
const r2 = qc.mulberry32(42);
for (let i = 0; i < 10; i++) assert(r1() === r2(), "mulberry32 non déterministe");

assert(qc.W === 1080 && qc.H === 1350, "dimensions post 4:5");

for (const [name, theme] of Object.entries(qc.THEMES)) {
  for (const key of ["bgTop", "bgMid", "bgBottom", "accent", "text", "doodle"]) {
    assert(theme[key], "thème " + name + ": clé manquante " + key);
  }
}

assert(qc.DOODLES.length === 4, "4 types de doodles attendus");

console.log("Tous les tests quote-cards passent ✅");
