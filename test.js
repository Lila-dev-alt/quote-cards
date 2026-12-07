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

const d1 = qc.generateDoodles(42, qc.AVOID.moment);
const d2 = qc.generateDoodles(42, qc.AVOID.moment);
assert(d1.length > 0 && d1.length === d2.length, "generateDoodles déterministe");
assert(d1.every((d, i) => d.x === d2[i].x && d.y === d2[i].y), "positions identiques pour un même seed");
assert(d1.every((d) => d.x >= 70 && d.x <= qc.W - 70 && d.y >= 250 && d.y <= qc.H - 180), "doodles dans les limites de la carte");
const coverRect = qc.AVOID.moment[0];
assert(d1.every((d) => !(d.x > coverRect.x - 40 && d.x < coverRect.x + coverRect.w + 40 && d.y > coverRect.y - 30 && d.y < coverRect.y + coverRect.h + 30)), "doodles hors de la zone couverture");

const themed = qc.resolveTheme("galaxie", "#ff0000");
assert(themed.accent === "#ff0000" && themed.bgMid === qc.THEMES.galaxie.bgMid, "resolveTheme surcharge l'accent seulement");
assert(qc.resolveTheme("galaxie").accent === qc.THEMES.galaxie.accent, "accent par défaut conservé");

// ---------- tags de genres déplaçables ----------
const cover = qc.momentCover();
assert(cover.x + cover.w / 2 === qc.W / 2, "couverture centrée");
assert(cover.w === 430 && cover.h === 620, "dimensions couverture");
const spots = qc.defaultTagPositions(cover);
assert(spots.length === 6, "6 positions de tags par défaut");
assert(spots.every((s) => s.align === "left" || s.align === "right"), "alignement left/right");
assert(spots.every((s) => s.x >= 60 && s.x <= qc.W - 60 && s.y >= cover.y && s.y <= cover.y + cover.h), "positions dans la zone couverture");

console.log("Tous les tests quote-cards passent ✅");
