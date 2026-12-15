// Shared Ligne-Claire ink-and-gouache illustration primitives so both plates share a cohesive,
// richly textured hand-printed storybook style with zero random drift between left and right panels.

export const INK = '#241e1c';

export function createSeededRng(seed) {
  let state = (seed >>> 0) || 0x9e3779b9;
  return function nextRandom() {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function beginInkStyle(ctx, lineWidth = 2) {
  ctx.strokeStyle = INK;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
}

export function drawInkRect(ctx, x, y, w, h, fill, radius = 0, lineWidth = 2) {
  ctx.beginPath();
  if (radius > 0) {
    ctx.roundRect(x, y, w, h, radius);
  } else {
    ctx.rect(x, y, w, h);
  }
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (lineWidth > 0) {
    beginInkStyle(ctx, lineWidth);
    ctx.stroke();
  }
}

export function drawInkCircle(ctx, cx, cy, r, fill, lineWidth = 2) {
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (lineWidth > 0) {
    beginInkStyle(ctx, lineWidth);
    ctx.stroke();
  }
}

export function drawInkEllipse(ctx, cx, cy, rx, ry, rotation, fill, lineWidth = 2) {
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx, ry, rotation, 0, Math.PI * 2);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (lineWidth > 0) {
    beginInkStyle(ctx, lineWidth);
    ctx.stroke();
  }
}

export function drawInkPolygon(ctx, points, fill, close = true, lineWidth = 2) {
  if (points.length < 2) return;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i += 1) {
    ctx.lineTo(points[i][0], points[i][1]);
  }
  if (close) ctx.closePath();
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (lineWidth > 0) {
    beginInkStyle(ctx, lineWidth);
    ctx.stroke();
  }
}

export function drawInkLine(ctx, x1, y1, x2, y2, lineWidth = 2, color = INK) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = 'round';
  ctx.stroke();
}

export function drawSoftGlow(ctx, cx, cy, innerR, outerR, innerColor, outerColor = 'rgba(255, 200, 90, 0)') {
  const grad = ctx.createRadialGradient(cx, cy, innerR, cx, cy, outerR);
  grad.addColorStop(0, innerColor);
  grad.addColorStop(1, outerColor);
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(cx, cy, outerR, 0, Math.PI * 2);
  ctx.fill();
}

export function drawLinearBackdrop(ctx, x, y, w, h, stops, vertical = true) {
  const grad = vertical
    ? ctx.createLinearGradient(x, y, x, y + h)
    : ctx.createLinearGradient(x, y, x + w, y);
  for (const [offset, color] of stops) {
    grad.addColorStop(offset, color);
  }
  ctx.fillStyle = grad;
  ctx.fillRect(x, y, w, h);
}

export function drawWindowArch(ctx, x, y, w, h, skyStops, frameColor = '#5d3e2a') {
  const archR = w / 2;
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x, y + h);
  ctx.lineTo(x, y + archR);
  ctx.arc(x + archR, y + archR, archR, Math.PI, 0);
  ctx.lineTo(x + w, y + h);
  ctx.closePath();
  ctx.save();
  ctx.clip();
  drawLinearBackdrop(ctx, x, y, w, h, skyStops, true);
  ctx.restore();
  ctx.lineWidth = 8;
  ctx.strokeStyle = frameColor;
  ctx.stroke();
  beginInkStyle(ctx, 2.4);
  ctx.stroke();
  ctx.restore();
}

export function drawClockDial(ctx, cx, cy, r, hourAngle, minuteAngle, faceColor = '#fbf3de', rimColor = '#d49f3a') {
  drawInkCircle(ctx, cx, cy, r + 5, rimColor, 2.2);
  drawInkCircle(ctx, cx, cy, r, faceColor, 1.8);
  for (let i = 0; i < 12; i += 1) {
    const a = (i * Math.PI) / 6;
    const inner = i % 3 === 0 ? r * 0.72 : r * 0.81;
    drawInkLine(
      ctx,
      cx + Math.cos(a) * inner,
      cy + Math.sin(a) * inner,
      cx + Math.cos(a) * (r * 0.91),
      cy + Math.sin(a) * (r * 0.91),
      i % 3 === 0 ? 2 : 1.2
    );
  }
  drawInkLine(
    ctx,
    cx,
    cy,
    cx + Math.cos(hourAngle) * (r * 0.52),
    cy + Math.sin(hourAngle) * (r * 0.52),
    2.6
  );
  drawInkLine(
    ctx,
    cx,
    cy,
    cx + Math.cos(minuteAngle) * (r * 0.74),
    cy + Math.sin(minuteAngle) * (r * 0.74),
    1.9
  );
  drawInkCircle(ctx, cx, cy, 2.8, '#c84339', 1.2);
}

export function drawPressureGauge(ctx, cx, cy, r, needleAngle, accentZone = '#e55c4f') {
  drawInkCircle(ctx, cx, cy, r + 4, '#c7973c', 2);
  drawInkCircle(ctx, cx, cy, r, '#f5eedc', 1.6);
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.76, Math.PI * 0.85, Math.PI * 2.15);
  ctx.strokeStyle = '#6c778b';
  ctx.lineWidth = 2.4;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.76, Math.PI * 1.75, Math.PI * 2.15);
  ctx.strokeStyle = accentZone;
  ctx.lineWidth = 3;
  ctx.stroke();
  drawInkLine(
    ctx,
    cx,
    cy,
    cx + Math.cos(needleAngle) * (r * 0.72),
    cy + Math.sin(needleAngle) * (r * 0.72),
    2.2,
    '#c9382e'
  );
  drawInkCircle(ctx, cx, cy, 3, '#2d2926', 1.2);
}

export function drawFoliageLeaf(ctx, x, y, length, width, angle, fill, veinColor = '#1e4a31') {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(length * 0.32, -width, length * 0.78, -width * 0.72, length, 0);
  ctx.bezierCurveTo(length * 0.78, width * 0.72, length * 0.32, width, 0, 0);
  ctx.fillStyle = fill;
  ctx.fill();
  beginInkStyle(ctx, 1.7);
  ctx.stroke();
  drawInkLine(ctx, 3, 0, length * 0.86, 0, 1.2, veinColor);
  ctx.restore();
}

export function drawFramedSign(ctx, x, y, w, h, bg, border, text, textColor = '#f9f0dc', fontSize = 14) {
  drawInkRect(ctx, x, y, w, h, border, 5, 2.2);
  drawInkRect(ctx, x + 4, y + 4, w - 8, h - 8, bg, 3, 1.4);
  ctx.save();
  ctx.fillStyle = textColor;
  ctx.font = `700 ${fontSize}px "Georgia", serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x + w / 2, y + h / 2 + 1);
  ctx.restore();
}

export function drawBookRow(ctx, startX, bottomY, books) {
  let cursor = startX;
  for (const book of books) {
    const { w, h, color, band } = book;
    drawInkRect(ctx, cursor, bottomY - h, w, h, color, 2, 1.8);
    if (band) {
      ctx.fillStyle = band;
      ctx.fillRect(cursor + 2, bottomY - h + 8, w - 4, 4);
      ctx.fillRect(cursor + 2, bottomY - 12, w - 4, 3);
    }
    cursor += w + 1;
  }
}

export function paintWarmPaperTexture(ctx, width, height, seed = 77) {
  const rng = createSeededRng(seed);
  ctx.save();
  for (let i = 0; i < 150; i += 1) {
    const px = rng() * width;
    const py = rng() * height;
    const r = 0.6 + rng() * 1.4;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 246, 224, 0.055)' : 'rgba(38, 26, 16, 0.045)';
    ctx.beginPath();
    ctx.arc(px, py, r, 0, Math.PI * 2);
    ctx.fill();
  }
  const edge = ctx.createRadialGradient(
    width * 0.5,
    height * 0.48,
    width * 0.34,
    width * 0.5,
    height * 0.5,
    width * 0.76
  );
  edge.addColorStop(0, 'rgba(0, 0, 0, 0)');
  edge.addColorStop(1, 'rgba(20, 14, 10, 0.16)');
  ctx.fillStyle = edge;
  ctx.fillRect(0, 0, width, height);
  ctx.restore();
}
