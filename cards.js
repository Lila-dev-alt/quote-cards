(function (root) {
  "use strict";

  const THEMES = {
    chocolat: {
      bgTop: "#33201a",
      bgMid: "#4a2c2a",
      bgBottom: "#3a2119",
      accent: "#e0aa6a",
      text: "#ffffff",
      muted: "rgba(255, 235, 210, 0.72)",
      faint: "rgba(255, 235, 210, 0.22)",
      doodle: "255, 240, 220",
      starCount: 22
    },
    galaxie: {
      bgTop: "#1d1430",
      bgMid: "#2a1e3f",
      bgBottom: "#221838",
      accent: "#e6c37a",
      text: "#ffffff",
      muted: "rgba(240, 232, 255, 0.72)",
      faint: "rgba(240, 232, 255, 0.22)",
      doodle: "245, 238, 255",
      starCount: 70
    }
  };

  const W = 1080;
  const H = 1350;
  const FONT_CURSIVE = '"Dreaming Outloud Sans Alt", "Dreaming Outloud Sans", "Caveat", cursive';
  const FONT_SERIF = '"Playfair Display", Georgia, serif';

  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function wrapText(ctx, text, maxWidth, maxLines) {
    if (!text) return [];
    const words = String(text).trim().split(/\s+/);
    const lines = [];
    let line = "";
    for (const word of words) {
      const attempt = line ? line + " " + word : word;
      if (ctx.measureText(attempt).width <= maxWidth || !line) {
        line = attempt;
      } else {
        lines.push(line);
        line = word;
        if (lines.length === maxLines) break;
      }
    }
    if (lines.length < maxLines && line) lines.push(line);
    if (lines.length === maxLines) {
      const consumed = lines.join(" ").split(" ").length;
      if (consumed < words.length) {
        let last = lines[maxLines - 1];
        while (ctx.measureText(last + "…").width > maxWidth && last.includes(" ")) {
          last = last.slice(0, last.lastIndexOf(" "));
        }
        lines[maxLines - 1] = last + "…";
      }
    }
    return lines;
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function star5(ctx, x, y, r) {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const rad = i % 2 === 0 ? r : r * 0.42;
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const px = x + rad * Math.cos(a);
      const py = y + rad * Math.sin(a);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
  }

  function moon(ctx, x, y, r) {
    ctx.beginPath();
    ctx.arc(x, y, r, Math.PI * 0.35, Math.PI * 1.65);
    ctx.bezierCurveTo(x + r * 0.55, y + r * 0.75, x + r * 0.55, y - r * 0.75, x + r * Math.cos(Math.PI * 0.35), y + r * Math.sin(Math.PI * 0.35));
    ctx.fill();
  }

  function heart(ctx, x, y, r) {
    ctx.beginPath();
    ctx.moveTo(x, y + r * 0.75);
    ctx.bezierCurveTo(x - r * 1.3, y - r * 0.35, x - r * 0.55, y - r * 1.1, x, y - r * 0.35);
    ctx.bezierCurveTo(x + r * 0.55, y - r * 1.1, x + r * 1.3, y - r * 0.35, x, y + r * 0.75);
    ctx.fill();
  }

  function flower(ctx, x, y, r) {
    for (let i = 0; i < 5; i++) {
      const a = (i * 2 * Math.PI) / 5 - Math.PI / 2;
      ctx.beginPath();
      ctx.arc(x + r * Math.cos(a), y + r * Math.sin(a), r * 0.55, 0, 2 * Math.PI);
      ctx.fill();
    }
    ctx.beginPath();
    ctx.arc(x, y, r * 0.4, 0, 2 * Math.PI);
    ctx.fill();
  }

  const DOODLES = [star5, moon, heart, flower];

  function drawDoodle(ctx, kind, x, y, size, color, alpha, outline) {
    ctx.save();
    ctx.globalAlpha = alpha;
    if (outline) {
      ctx.strokeStyle = "rgba(" + color + ", 0.9)";
      ctx.lineWidth = 2.5;
      ctx.fillStyle = "rgba(0,0,0,0)";
    } else {
      ctx.fillStyle = "rgba(" + color + ", 0.9)";
    }
    DOODLES[kind % DOODLES.length](ctx, x, y, size);
    ctx.restore();
  }

  function drawBackground(ctx, theme, seed) {
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, theme.bgTop);
    grad.addColorStop(0.5, theme.bgMid);
    grad.addColorStop(1, theme.bgBottom);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    const rand = mulberry32(seed);
    for (let i = 0; i < theme.starCount; i++) {
      const x = rand() * W;
      const y = rand() * H;
      const size = 1.5 + rand() * 4;
      const alpha = 0.15 + rand() * 0.55;
      ctx.fillStyle = "rgba(255, 255, 255, " + alpha + ")";
      ctx.beginPath();
      ctx.arc(x, y, size / 2, 0, 2 * Math.PI);
      ctx.fill();
    }
  }

  function drawGoldenLine(ctx, y, theme) {
    const half = 190;
    const cx = W / 2;
    ctx.strokeStyle = theme.accent;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(cx - half, y);
    ctx.lineTo(cx + half, y);
    ctx.stroke();
    ctx.fillStyle = theme.accent;
    star5(ctx, cx - half - 28, y - 2, 11);
    star5(ctx, cx + half + 28, y - 2, 11);
  }

  function drawLabel(ctx, text, y, theme) {
    ctx.fillStyle = theme.text;
    ctx.font = "700 84px " + FONT_CURSIVE;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, W / 2, y);
    ctx.textAlign = "left";
    drawGoldenLine(ctx, y + 74, theme);
  }

  function drawSpacedText(ctx, text, cx, y, spacing) {
    const chars = Array.from(text);
    let total = 0;
    for (const c of chars) total += ctx.measureText(c).width + spacing;
    total -= spacing;
    let x = cx - total / 2;
    for (const c of chars) {
      ctx.fillText(c, x, y);
      x += ctx.measureText(c).width + spacing;
    }
    return total;
  }

  function drawWatermark(ctx, text, theme) {
    if (!text) return;
    ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
    ctx.font = "38px " + FONT_CURSIVE;
    ctx.textBaseline = "middle";
    drawSpacedText(ctx, text, W / 2, H - 66, 6);
  }

  function drawCover(ctx, img, x, y, w, h, theme, placeholderText) {
    ctx.save();
    ctx.shadowColor = "rgba(0,0,0,0.5)";
    ctx.shadowBlur = 30;
    ctx.shadowOffsetY = 12;
    roundRect(ctx, x, y, w, h, 10);
    ctx.fillStyle = "rgba(0,0,0,0.35)";
    ctx.fill();
    ctx.restore();

    if (img) {
      ctx.save();
      roundRect(ctx, x, y, w, h, 10);
      ctx.clip();
      const scale = Math.max(w / img.width, h / img.height);
      const dw = img.width * scale;
      const dh = img.height * scale;
      ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
      ctx.restore();
    } else {
      ctx.save();
      roundRect(ctx, x, y, w, h, 10);
      ctx.clip();
      ctx.fillStyle = "rgba(255,255,255,0.07)";
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = theme.muted;
      ctx.font = "28px " + FONT_SERIF;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const lines = wrapText(ctx, placeholderText || "couverture", w - 40, 2);
      let yy = y + h / 2 - (lines.length - 1) * 18;
      for (const line of lines) {
        ctx.fillText(line, x + w / 2, yy);
        yy += 36;
      }
      ctx.textAlign = "left";
      ctx.restore();
    }

    ctx.strokeStyle = theme.accent;
    ctx.lineWidth = 3;
    roundRect(ctx, x, y, w, h, 10);
    ctx.stroke();
  }

  function defaultTagPositions(cover) {
    return [
      { x: 150, y: cover.y + 30, align: "left" },
      { x: W - 150, y: cover.y + 30, align: "right" },
      { x: 110, y: cover.y + cover.h * 0.45, align: "left" },
      { x: W - 110, y: cover.y + cover.h * 0.45, align: "right" },
      { x: 150, y: cover.y + cover.h - 26, align: "left" },
      { x: W - 150, y: cover.y + cover.h - 26, align: "right" }
    ];
  }

  function momentCover() {
    const coverW = 430;
    const coverH = 620;
    return { x: (W - coverW) / 2, y: 290, w: coverW, h: coverH };
  }

  function drawGenreTags(ctx, tags, cover, theme, positions) {
    const defaults = defaultTagPositions(cover);
    const spots = (positions && positions.length ? positions : defaults);
    ctx.font = "600 42px " + FONT_CURSIVE;
    ctx.textBaseline = "middle";
    for (let i = 0; i < tags.length && i < 6; i++) {
      const spot = spots[i] || defaults[i];
      const doodleSize = 14;
      const dx = spot.align === "left" ? spot.x + 10 : spot.x - 10;
      drawDoodle(ctx, i, dx, spot.y, doodleSize, theme.doodle, 0.9, true);
      const textX = spot.align === "left" ? spot.x + 36 : spot.x - 36;
      ctx.fillStyle = theme.text;
      ctx.font = "600 42px " + FONT_CURSIVE;
      if (spot.align === "left") {
        ctx.textAlign = "left";
        ctx.fillText(tags[i], textX, spot.y);
      } else {
        ctx.textAlign = "right";
        ctx.fillText(tags[i], textX, spot.y);
      }
      ctx.textAlign = "left";
    }
  }

  function generateDoodles(seed, avoidRects) {
    const rects = avoidRects || [];
    const rand = mulberry32(seed);
    const count = 8 + Math.floor(rand() * 5);
    const out = [];
    let attempts = 0;
    while (out.length < count && attempts < 120) {
      attempts++;
      const x = 70 + rand() * (W - 140);
      const y = 250 + rand() * (H - 430);
      const blocked = rects.some(
        (r) => x > r.x - 40 && x < r.x + r.w + 40 && y > r.y - 30 && y < r.y + r.h + 30
      );
      if (blocked) continue;
      out.push({
        kind: Math.floor(rand() * DOODLES.length),
        x,
        y,
        size: 9 + rand() * 9,
        alpha: 0.35 + rand() * 0.3,
        outline: rand() > 0.5
      });
    }
    return out;
  }

  function drawDoodles(ctx, doodles, theme) {
    for (const d of doodles || []) {
      drawDoodle(ctx, d.kind, d.x, d.y, d.size, theme.doodle, d.alpha, d.outline);
    }
  }

  const AVOID = {
    moment: [
      { x: (W - 430) / 2 - 40, y: 260, w: 510, h: 690 },
      { x: 230, y: 940, w: 620, h: 330 }
    ],
    futures: []
  };

  function drawMomentCard(ctx, data, theme, seed) {
    const cover = momentCover();

    drawDoodles(ctx, data.doodles, theme);
    drawCover(ctx, data.coverImg, cover.x, cover.y, cover.w, cover.h, theme, data.title || "couverture");
    drawGenreTags(ctx, data.genres || [], cover, theme, data.tagPositions);

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    let titleY = 982;
    const titleLines = wrapText(ctx, data.title || "Titre du livre", W - 220, 2);
    ctx.fillStyle = theme.text;
    ctx.font = "600 58px " + FONT_SERIF;
    for (const line of titleLines) {
      ctx.fillText(line, W / 2, titleY);
      titleY += 70;
    }

    let y = titleY - 8;
    if (data.author) {
      ctx.fillStyle = theme.accent;
      ctx.font = "44px " + FONT_CURSIVE;
      ctx.fillText(data.author, W / 2, y);
      y += 58;
    }

    if (data.pages > 0 && data.page > 0) {
      const pct = Math.min(100, Math.round((data.page / data.pages) * 100));
      const barW = W - 400;
      const barX = (W - barW) / 2;
      ctx.fillStyle = "rgba(255,255,255,0.14)";
      roundRect(ctx, barX, y, barW, 12, 6);
      ctx.fill();
      ctx.fillStyle = theme.accent;
      roundRect(ctx, barX, y, Math.max(12, (barW * pct) / 100), 12, 6);
      ctx.fill();

      ctx.fillStyle = theme.muted;
      ctx.font = "30px " + FONT_SERIF;
      ctx.fillText("Page " + data.page + " sur " + data.pages + "  ·  " + pct + " %", W / 2, y + 50);
    }
    ctx.textAlign = "left";
  }

  function gridFor(n) {
    if (n <= 3) return { cols: Math.max(1, n), rows: 1 };
    if (n === 4) return { cols: 2, rows: 2 };
    return { cols: 3, rows: Math.ceil(n / 3) };
  }

  function drawFutureCard(ctx, data, theme, seed) {
    const books = (data.books || []).filter((b) => b.title || b.img || b.author);
    const n = Math.max(1, Math.min(6, books.length));
    const { cols, rows } = gridFor(n);
    const margin = 100;
    const gapX = 44;
    const gapY = 92;
    const cellW = (W - 2 * margin - (cols - 1) * gapX) / cols;
    const gridH = H - 330 - 190;
    const coverH = Math.min((gridH - (rows - 1) * gapY) / rows, cellW * 1.55);
    const coverW = coverH / 1.55;
    const gridW = cols * coverW + (cols - 1) * gapX;
    const startX = (W - gridW) / 2;
    const startY = 296;

    drawDoodles(ctx, data.doodles, theme);

    for (let i = 0; i < books.length; i++) {
      const b = books[i];
      const row = Math.floor(i / cols);
      const inRow = Math.min(cols, n - row * cols);
      const rowW = inRow * coverW + (inRow - 1) * gapX;
      const x0 = (W - rowW) / 2;
      const col = i % cols;
      const x = x0 + col * (coverW + gapX);
      const y = startY + row * (coverH + gapY);

      drawCover(ctx, b.img, x, y, coverW, coverH, theme, b.title || "couverture");

      if (b.title) {
        ctx.fillStyle = theme.text;
        ctx.font = "600 34px " + FONT_SERIF;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        const lines = wrapText(ctx, b.title, coverW + 40, 1);
        ctx.fillText(lines[0] || b.title, x + coverW / 2, y + coverH + 34);
        if (b.author) {
          ctx.fillStyle = theme.muted;
          ctx.font = "30px " + FONT_CURSIVE;
          ctx.fillText(b.author, x + coverW / 2, y + coverH + 72);
        }
        ctx.textAlign = "left";
      }
    }

    if (rows > 1) {
      ctx.fillStyle = theme.accent;
      const gy = startY + coverH + gapY / 2; // eslint-disable-line
      const usedCols = Math.min(cols, books.length - cols);
      const rowW = usedCols * coverW + (usedCols - 1) * gapX;
      for (let k = 0; k < 3; k++) {
        const sx = (W - rowW) / 2 - 60 + k * ((rowW + 120) / 2);
        star5(ctx, sx, gy, k === 1 ? 13 : 9);
      }
    }
  }

  function render(canvas, data) {
    const theme = resolveTheme(data.theme, data.accent);
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, W, H);

    const seed = data.seed || 77;
    drawBackground(ctx, theme, seed * 3 + 11);
    drawLabel(ctx, data.label || (data.type === "futures" ? "Futures lectures" : "Lecture du moment"), 168, theme);
    if (data.type === "futures") drawFutureCard(ctx, data, theme, seed);
    else drawMomentCard(ctx, data, theme, seed);

    drawWatermark(ctx, data.watermark, theme);
  }

  function resolveTheme(themeName, accent) {
    const base = THEMES[themeName] || THEMES.chocolat;
    if (!accent) return base;
    return Object.assign({}, base, { accent });
  }

  const api = { THEMES, W, H, FONT_CURSIVE, FONT_SERIF, mulberry32, wrapText, roundRect, render, DOODLES, generateDoodles, drawDoodles, AVOID, resolveTheme, defaultTagPositions, momentCover };

  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.quoteCards = api;
})(typeof self !== "undefined" ? self : this);
