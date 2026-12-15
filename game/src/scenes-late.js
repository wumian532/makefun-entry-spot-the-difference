// Cases 04–06 (Senior Detective to Master Archivist): denser symmetry, instrumentation,
// botanical camouflage, reflections, and cast shadows with 9 to 10 differences per plate.

import {
  beginInkStyle,
  createSeededRng,
  drawBookRow,
  drawFoliageLeaf,
  drawInkCircle,
  drawInkEllipse,
  drawInkLine,
  drawInkPolygon,
  drawInkRect,
  drawLinearBackdrop,
  drawPressureGauge,
  drawSoftGlow,
  paintWarmPaperTexture,
} from './art-style.js';

export function paintBotanicalConservatory(ctx, variant) {
  const W = 596;
  const H = 580;

  // Sun-drenched emerald glasshouse sky & arched wrought-iron dome ribs
  drawLinearBackdrop(ctx, 0, 0, W, 388, [
    [0, '#bfe6dc'],
    [0.5, '#d9f0e2'],
    [1, '#eef7e8'],
  ]);

  // Victorian iron conservatory ribs
  ctx.strokeStyle = '#385652';
  ctx.lineWidth = 4;
  for (const rx of [68, 178, 298, 418, 528]) {
    ctx.beginPath();
    ctx.moveTo(rx, 388);
    ctx.quadraticCurveTo(rx, 92, 298, 34);
    ctx.stroke();
  }
  drawInkLine(ctx, 0, 148, W, 148, 3, '#385652');
  drawInkLine(ctx, 0, 266, W, 266, 3, '#385652');

  // Stained-glass transom rosette at top center (cx: 298, cy: 88, r: 40)
  drawInkCircle(ctx, 298, 88, 42, '#2d4643', 2.2);
  for (let p = 0; p < 8; p += 1) {
    const a1 = (p * Math.PI) / 4 - Math.PI / 8 - Math.PI / 2;
    const a2 = a1 + Math.PI / 4;
    // DIFFERENCE 1: Top stained-glass rosette petal (warm amber gold vs amethyst violet) (cx: 298, cy: 62)
    let petalFill = p % 2 === 0 ? '#57b89c' : '#f2c66d';
    if (p === 0) {
      petalFill = variant === 0 ? '#f4a93b' : '#8a56b5';
    }
    ctx.beginPath();
    ctx.moveTo(298, 88);
    ctx.arc(298, 88, 38, a1, a2);
    ctx.closePath();
    ctx.fillStyle = petalFill;
    ctx.fill();
    beginInkStyle(ctx, 1.5);
    ctx.stroke();
  }
  drawInkCircle(ctx, 298, 88, 10, '#fff2c2', 1.6);

  // Hanging Terracotta Fern Baskets (left x=118, right x=478)
  for (const [bi, bx] of [[0, 118], [1, 478]]) {
    drawInkLine(ctx, bx, 82, bx - 18, 152, 1.8, '#8d6d34');
    drawInkLine(ctx, bx, 82, bx + 18, 152, 1.8, '#8d6d34');
    // DIFFERENCE 7: Right hanging fern basket center suspension chain present vs missing (cx: 478, cy: 118)
    if (bi === 0 || variant === 0) {
      drawInkLine(ctx, bx, 82, bx, 152, 1.8, '#8d6d34');
    }
    for (let f = -3; f <= 3; f += 1) {
      drawFoliageLeaf(ctx, bx + f * 5, 154, 34, 9, -Math.PI * 0.5 + f * 0.36, f % 2 === 0 ? '#3b9b68' : '#2c7d52');
    }
    drawInkPolygon(ctx, [[bx - 24, 152], [bx + 24, 152], [bx + 16, 180], [bx - 16, 180]], '#c56b46', true, 2);
  }

  // Brass Pillar Thermometer on left iron column (x: 54..74, y: 204..294)
  drawInkRect(ctx, 56, 206, 20, 82, '#e6cf99', 6, 1.8);
  drawInkCircle(ctx, 66, 274, 6, '#d63e36', 1.4);
  drawInkRect(ctx, 64, 216, 4, 54, '#f8f3e6', 2, 1);
  // DIFFERENCE 9: Mercury column reading high warm red vs low cool blue (cx: 66, cy: 244)
  if (variant === 0) {
    drawInkRect(ctx, 64, 224, 4, 46, '#d63e36', 1, 0);
  } else {
    drawInkRect(ctx, 64, 250, 4, 20, '#3678c4', 1, 0);
  }

  // Mosaic Stone Tile Floor (y: 388..580)
  drawInkRect(ctx, 0, 388, W, 192, '#dfd4be', 0, 2.2);
  for (let row = 0; row < 4; row += 1) {
    const ty = 414 + row * 44;
    drawInkLine(ctx, 0, ty, W, ty, 1.1, '#bfb298');
  }
  const tileCenters = [92, 196, 298, 400, 504];
  for (let ti = 0; ti < tileCenters.length; ti += 1) {
    const tx = tileCenters[ti];
    // DIFFERENCE 8: Left-center floor mosaic diamond inlay color (terracotta coral vs sage jade) (cx: 196, cy: 526)
    let inlay = ti % 2 === 0 ? '#5c9484' : '#c96f4b';
    if (ti === 1 && variant === 1) {
      inlay = '#5c9484';
    }
    drawInkPolygon(ctx, [[tx, 512], [tx + 18, 526], [tx, 540], [tx - 18, 526]], inlay, true, 1.5);
  }

  // Background tropical palms & bench
  for (let i = 0; i < 7; i += 1) {
    drawFoliageLeaf(ctx, 42 + i * 86, 388, 66, 16, -Math.PI * 0.5 + (i - 3) * 0.14, i % 2 === 0 ? '#317f57' : '#439c6d');
  }

  // Central Carved Stone Koi Fountain (cx: 298, cy: 422)
  drawInkEllipse(ctx, 298, 434, 118, 44, 0, '#9ba39e', 2.2);
  drawInkEllipse(ctx, 298, 430, 102, 35, 0, '#418a9e', 1.8);
  // Tiered center water spout
  drawInkRect(ctx, 288, 366, 20, 58, '#adb5b0', 3, 1.8);
  drawInkEllipse(ctx, 298, 366, 36, 12, 0, '#b9c0bc', 1.8);
  drawInkEllipse(ctx, 298, 364, 28, 8, 0, '#6bc0d4', 1.2);

  // Lily pads in fountain basin
  drawInkEllipse(ctx, 246, 436, 18, 9, 0.1, '#4ca866', 1.5);
  drawInkEllipse(ctx, 344, 442, 20, 10, -0.1, '#4ca866', 1.5);

  // DIFFERENCE 3: Pink lotus flower open on right lily pad vs tight green bud (cx: 344, cy: 434)
  if (variant === 0) {
    drawInkPolygon(ctx, [[334, 438], [338, 424], [344, 433], [350, 423], [355, 438]], '#f07aa3', true, 1.4);
    drawInkCircle(ctx, 344, 436, 4, '#ffd768', 1);
  } else {
    drawInkEllipse(ctx, 344, 434, 5, 8, 0, '#72bf6a', 1.4);
  }

  // DIFFERENCE 2: Orange Koi fish swimming left side of fountain vs right side near rim (cx: 244, cy: 418)
  if (variant === 0) {
    drawInkEllipse(ctx, 244, 416, 15, 6, -0.2, '#f06d34', 1.4);
    drawInkPolygon(ctx, [[229, 419], [220, 413], [222, 425]], '#fff3df', true, 1.2);
  } else {
    drawInkEllipse(ctx, 260, 415, 11, 4.5, 0.25, 'rgba(170, 232, 246, 0.55)', 0);
  }

  // Left Foreground Monstera Planter (x: 24..148, y: 360..546)
  drawInkPolygon(ctx, [[42, 466], [116, 466], [104, 542], [54, 542]], '#b85f3c', true, 2.2);
  drawInkRect(ctx, 36, 454, 86, 14, '#cb6e49', 4, 2);
  drawFoliageLeaf(ctx, 76, 456, 86, 26, -Math.PI * 0.68, '#236e48');
  drawFoliageLeaf(ctx, 82, 456, 92, 28, -Math.PI * 0.34, '#2f8a5b');

  // DIFFERENCE 4: Foreground Monstera leaf fenestration notches vs solid leaf (cx: 122, cy: 406)
  if (variant === 0) {
    drawInkCircle(ctx, 114, 414, 5.5, '#dfd4be', 1.3);
    drawInkCircle(ctx, 126, 400, 5.5, '#dfd4be', 1.3);
  }

  // Right Potting Stand, Flowering Orchid & Brass Watering Can (x: 436..572, y: 320..540)
  drawInkRect(ctx, 442, 412, 126, 16, '#6e4e34', 3, 2);
  drawInkLine(ctx, 454, 428, 448, 532, 5, '#593d27');
  drawInkLine(ctx, 556, 428, 562, 532, 5, '#593d27');

  // Potted Orchid on left side of stand (cx: 474, cy: 360)
  drawInkPolygon(ctx, [[456, 382], [492, 382], [486, 412], [462, 412]], '#c86c48', true, 1.8);
  ctx.beginPath();
  ctx.moveTo(474, 382);
  ctx.quadraticCurveTo(466, 336, 488, 308);
  ctx.strokeStyle = '#2d6e46';
  ctx.lineWidth = 3;
  ctx.stroke();
  drawInkCircle(ctx, 476, 336, 9, '#e785b5', 1.5);
  drawInkCircle(ctx, 488, 314, 9, '#efa0c7', 1.5);

  // DIFFERENCE 5: Blue Morpho Butterfly perched on orchid arch vs absent (cx: 458, cy: 316)
  if (variant === 0) {
    drawInkPolygon(ctx, [[468, 322], [446, 306], [450, 326]], '#3898e2', true, 1.5);
    drawInkPolygon(ctx, [[468, 322], [452, 334], [464, 336]], '#2472b8', true, 1.5);
  }

  // Brass Watering Can on right of potting bench (cx: 532, cy: 392)
  drawInkRect(ctx, 516, 376, 34, 36, '#dfb04b', 4, 2);
  ctx.beginPath();
  ctx.arc(550, 392, 12, -Math.PI * 0.5, Math.PI * 0.5);
  beginInkStyle(ctx, 2.4);
  ctx.stroke();
  drawInkLine(ctx, 516, 398, 492, 372, 4, '#dfb04b');

  // DIFFERENCE 6: Brass sprinkler rose head on watering can spout tip vs bare spout (cx: 490, cy: 370)
  if (variant === 0) {
    drawInkPolygon(ctx, [[494, 374], [480, 366], [488, 358]], '#f2c864', true, 1.7);
  }

  paintWarmPaperTexture(ctx, W, H, 404);
}

export const CONSERVATORY_CASE = {
  id: 'glasshouse-conservatory',
  number: 4,
  title: 'Glasshouse Conservatory',
  tier: 'TIER IV · SENIOR DETECTIVE',
  timeLimitSec: 120,
  painter: paintBotanicalConservatory,
  differences: [
    { id: 'rosette-petal', x: 298, y: 64, radius: 26, label: 'Stained-Glass Rosette Top', clue: 'Look up at the uppermost glass segment of the dome rosette.' },
    { id: 'basket-chain', x: 478, y: 118, radius: 27, label: 'Hanging Fern Center Chain', clue: 'Count the brass chains holding the right hanging terracotta basket.' },
    { id: 'pillar-thermometer', x: 66, y: 244, radius: 26, label: 'Greenhouse Thermometer Level', clue: 'Read the temperature gauge mounted on the left iron rib.' },
    { id: 'orchid-butterfly', x: 458, y: 320, radius: 26, label: 'Blue Morpho Butterfly', clue: 'Inspect the tall flowering orchid stem above the potting bench.' },
    { id: 'watering-rose', x: 492, y: 368, radius: 25, label: 'Watering Can Sprinkler Nozzle', clue: 'Check the tip of the brass watering can spout on the right.' },
    { id: 'koi-fish', x: 240, y: 416, radius: 26, label: 'Swimming Orange Koi', clue: 'Peer into the left side of the circular stone fountain basin.' },
    { id: 'lily-blossom', x: 344, y: 433, radius: 26, label: 'Fountain Lotus Blossom', clue: 'Compare the lily pad resting on the right side of the water.' },
    { id: 'monstera-notches', x: 120, y: 407, radius: 26, label: 'Monstera Leaf Fenestration', clue: 'Examine the broad tropical leaf arching out of the left planter.' },
    { id: 'mosaic-tile', x: 196, y: 526, radius: 26, label: 'Mosaic Floor Diamond Inlay', clue: 'Follow the repeating diamond stone tiles across the conservatory floor.' },
  ],
};

export function paintBathysphereBridge(ctx, variant) {
  const W = 596;
  const H = 580;

  // Riveted deep-teal submarine hull interior
  drawLinearBackdrop(ctx, 0, 0, W, H, [
    [0, '#1a323e'],
    [0.55, '#22414f'],
    [1, '#152832'],
  ]);
  // Bulkhead panel seams & rivets
  drawInkLine(ctx, 138, 0, 138, 412, 2.2, '#102028');
  drawInkLine(ctx, 458, 0, 458, 412, 2.2, '#102028');
  for (let ry = 36; ry < 400; ry += 48) {
    drawInkCircle(ctx, 128, ry, 3, '#547684', 1.2);
    drawInkCircle(ctx, 468, ry, 3, '#547684', 1.2);
  }

  // Overhead Copper Conduit Pipe & Periscope Column (top & left)
  drawInkRect(ctx, 0, 24, W, 16, '#b87442', 0, 2);
  drawInkRect(ctx, 64, 40, 26, 214, '#7d8c96', 3, 2);
  drawInkRect(ctx, 52, 146, 50, 26, '#39464f', 4, 2);

  // DIFFERENCE 7: Left periscope folding hand-grip extended vs folded down (cx: 40, cy: 159)
  if (variant === 0) {
    drawInkRect(ctx, 22, 154, 30, 10, '#d99c3e', 3, 1.8);
  } else {
    drawInkRect(ctx, 44, 172, 10, 28, '#d99c3e', 3, 1.8);
  }

  // Left Bulkhead Depth Manometer Gauge (cx: 76, cy: 298)
  // DIFFERENCE 4: Brass depth manometer red needle angle (pointing lower-right vs upper-left)
  drawPressureGauge(ctx, 76, 298, 28, variant === 0 ? 0.35 : -2.35);

  // Giant Central Brass-Riveted Circular Viewport (cx: 298, cy: 214, r: 136)
  drawInkCircle(ctx, 298, 214, 150, '#b98b3b', 2.4);
  for (let b = 0; b < 16; b += 1) {
    const ba = (b * Math.PI) / 8;
    drawInkCircle(ctx, 298 + Math.cos(ba) * 141, 214 + Math.sin(ba) * 141, 4, '#f0c76e', 1.3);
  }
  ctx.save();
  ctx.beginPath();
  ctx.arc(298, 214, 131, 0, Math.PI * 2);
  ctx.clip();
  drawLinearBackdrop(ctx, 166, 82, 264, 264, [
    [0, '#07152b'],
    [0.6, '#0b2647'],
    [1, '#103b5c'],
  ]);

  // Seabed ridge, swaying kelp fronds, vent bubbles & sunken ancient amphora inside viewport
  drawInkPolygon(ctx, [[164, 314], [224, 284], [308, 298], [386, 276], [434, 308], [434, 352], [164, 352]], '#172c3c', true, 1.6);
  for (const kx of [196, 212, 286]) {
    ctx.beginPath();
    ctx.moveTo(kx, 316);
    ctx.quadraticCurveTo(kx - 10, 282, kx + 4, 252);
    ctx.strokeStyle = '#246b5c';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.stroke();
  }
  for (const [bx, by, br] of [[274, 266, 3.2], [280, 244, 2.4], [271, 224, 2]]) {
    drawInkCircle(ctx, bx, by, br, 'rgba(155, 230, 255, 0.45)', 0.8);
  }
  // Amphora body on seabed right (cx: 356, cy: 288)
  drawInkEllipse(ctx, 356, 290, 14, 20, 0.22, '#b96d46', 1.7);
  drawInkRect(ctx, 353, 265, 10, 9, '#c97b52', 2, 1.5);
  ctx.beginPath();
  ctx.arc(345, 278, 7, Math.PI * 0.5, Math.PI * 1.5);
  beginInkStyle(ctx, 2);
  ctx.stroke();
  // DIFFERENCE 6: Sunken clay amphora right handle intact vs broken off (cx: 368, cy: 280)
  if (variant === 0) {
    ctx.beginPath();
    ctx.arc(367, 280, 7, -Math.PI * 0.5, Math.PI * 0.5);
    beginInkStyle(ctx, 2);
    ctx.stroke();
  }

  // Bioluminescent Jellyfish drifting left-center of viewport (cx: 238, cy: 184)
  drawSoftGlow(ctx, 238, 184, 4, 42, 'rgba(186, 120, 255, 0.45)');
  ctx.beginPath();
  ctx.arc(238, 178, 22, Math.PI, 0);
  ctx.closePath();
  ctx.fillStyle = '#c589f7';
  ctx.fill();
  beginInkStyle(ctx, 1.7);
  ctx.stroke();

  // DIFFERENCE 2: Bioluminescent jellyfish trailing 5 tentacles vs 3 tentacles (cx: 238, cy: 204)
  const tentacleOffsets = variant === 0 ? [-14, -7, 0, 7, 14] : [-12, 0, 12];
  for (const dx of tentacleOffsets) {
    ctx.beginPath();
    ctx.moveTo(238 + dx, 179);
    ctx.quadraticCurveTo(234 + dx, 198, 241 + dx, 216);
    ctx.strokeStyle = '#e5c4ff';
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  // Abyssal Anglerfish silhouette in upper-right dark water (cx: 356, cy: 158)
  drawInkEllipse(ctx, 364, 166, 20, 13, -0.1, '#1a3552', 1.6);
  drawInkPolygon(ctx, [[382, 164], [394, 156], [392, 173]], '#1a3552', true, 1.4);
  ctx.beginPath();
  ctx.moveTo(352, 156);
  ctx.quadraticCurveTo(340, 138, 330, 150);
  ctx.strokeStyle = '#4c7ba0';
  ctx.lineWidth = 1.8;
  ctx.stroke();

  // DIFFERENCE 3: Glowing golden anglerfish esca lure lit vs unlit dark bulb (cx: 330, cy: 150)
  if (variant === 0) {
    drawSoftGlow(ctx, 330, 150, 2, 18, 'rgba(255, 226, 108, 0.85)');
    drawInkCircle(ctx, 330, 150, 5, '#ffe875', 1.2);
  } else {
    drawInkCircle(ctx, 330, 150, 3.5, '#274868', 1.2);
  }

  ctx.restore();
  beginInkStyle(ctx, 2.4);
  ctx.beginPath();
  ctx.arc(298, 214, 131, 0, Math.PI * 2);
  ctx.stroke();

  // Right Bulkhead Green Sonar CRT Scope (cx: 524, cy: 146, r: 44)
  drawInkCircle(ctx, 524, 146, 48, '#3b4a54', 2.2);
  drawInkCircle(ctx, 524, 146, 41, '#0c261e', 1.8);
  ctx.strokeStyle = 'rgba(72, 230, 156, 0.36)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(524, 146, 26, 0, Math.PI * 2);
  ctx.stroke();
  drawInkLine(ctx, 484, 146, 564, 146, 1, 'rgba(72, 230, 156, 0.35)');
  drawInkLine(ctx, 524, 106, 524, 186, 1, 'rgba(72, 230, 156, 0.35)');
  drawInkLine(ctx, 524, 146, 554, 122, 2, '#47e89b');

  // DIFFERENCE 1: Sonar CRT bright ping blip in upper-right quadrant vs lower-left quadrant (cx: 544, cy: 128)
  if (variant === 0) {
    drawInkCircle(ctx, 545, 127, 5, '#6dffb8', 1);
  } else {
    drawInkCircle(ctx, 505, 163, 5, '#6dffb8', 1);
  }

  // Dive Log Clipboard hanging on right bulkhead (x: 486..562, y: 236..334)
  drawInkRect(ctx, 486, 240, 74, 92, '#9c6c40', 4, 2);
  drawInkRect(ctx, 493, 250, 60, 74, '#f6efdc', 2, 1.4);
  drawInkRect(ctx, 510, 234, 26, 10, '#c89b3c', 2, 1.5);
  for (let l = 0; l < 4; l += 1) {
    drawInkLine(ctx, 500, 266 + l * 13, 544, 266 + l * 13, 1.5, '#5b6775');
  }

  // DIFFERENCE 10: Brass fountain pen clipped vertically to clipboard edge vs absent (cx: 562, cy: 286)
  if (variant === 0) {
    drawInkRect(ctx, 558, 258, 7, 54, '#e6b64e', 3, 1.6);
    drawInkPolygon(ctx, [[558, 312], [565, 312], [561.5, 322]], '#f7efe0', true, 1.2);
  }

  // Hazard Warning Stripe Plate beneath viewport (x: 222..374, y: 376..398)
  drawInkRect(ctx, 224, 376, 148, 20, '#2a333b', 3, 1.8);
  // DIFFERENCE 8: Hazard plate yellow warning bars (5 diagonal bars vs 3 bars) (cx: 298, cy: 386)
  const stripeCount = variant === 0 ? 5 : 3;
  const stripeStep = variant === 0 ? 27 : 46;
  for (let s = 0; s < stripeCount; s += 1) {
    const sx = 234 + s * stripeStep;
    drawInkPolygon(ctx, [[sx, 394], [sx + 10, 378], [sx + 20, 378], [sx + 10, 394]], '#f0bd3e', true, 1.2);
  }

  // Foreground Sloped Helm Control Console (y: 410..580)
  drawInkPolygon(ctx, [[0, 412], [W, 412], [W, H], [0, H]], '#2b3944', true, 2.4);
  drawInkRect(ctx, 24, 428, 548, 132, '#1f2a33', 6, 2);

  // Pilot Indicator Lamp Matrix on left console (x: 54..206, y: 454..506)
  drawInkRect(ctx, 48, 448, 168, 54, '#2f3e4a', 4, 1.8);
  for (let lamp = 0; lamp < 5; lamp += 1) {
    const lx = 68 + lamp * 32;
    // DIFFERENCE 9: 4th console indicator lamp color (emerald green vs warning crimson) (cx: 164, cy: 475)
    let color = '#33d18a';
    if (lamp === 3) {
      color = variant === 0 ? '#33d18a' : '#ef4e45';
    }
    drawInkCircle(ctx, lx, 475, 9, color, 1.8);
  }

  // Four Brass Ballast Throttle Levers in center-right console (x: 266..414, y: 446..538)
  drawInkRect(ctx, 256, 446, 174, 94, '#2d3b46', 5, 1.8);
  for (let lev = 0; lev < 4; lev += 1) {
    const tx = 282 + lev * 38;
    drawInkRect(ctx, tx - 4, 458, 8, 68, '#121920', 3, 1.4);
    // DIFFERENCE 5: 3rd ballast lever pulled DOWN vs pushed UP (cx: 358, cy: 506)
    const knobY = lev === 2 && variant === 1 ? 516 : 468;
    drawInkRect(ctx, tx - 11, knobY - 8, 22, 16, lev === 2 ? '#e6a53e' : '#d65246', 4, 1.8);
  }

  // Auxiliary brass helm wheel on right console
  drawInkCircle(ctx, 504, 492, 34, '#c7933b', 2.2);
  drawInkCircle(ctx, 504, 492, 22, '#1f2a33', 1.8);
  for (let sp = 0; sp < 6; sp += 1) {
    const sa = (sp * Math.PI) / 3;
    drawInkLine(ctx, 504, 492, 504 + Math.cos(sa) * 38, 492 + Math.sin(sa) * 38, 3, '#e0ae4e');
  }
  drawInkCircle(ctx, 504, 492, 8, '#f0c565', 1.6);

  paintWarmPaperTexture(ctx, W, H, 505);
}

export const BATHYSPHERE_CASE = {
  id: 'bathysphere-bridge',
  number: 5,
  title: 'Abyssal Bathysphere Bridge',
  tier: 'TIER V · CHIEF INSPECTOR',
  timeLimitSec: 125,
  painter: paintBathysphereBridge,
  differences: [
    { id: 'periscope-grip', x: 40, y: 164, radius: 26, label: 'Periscope Folding Grip', clue: 'Inspect the left side of the steel periscope housing.' },
    { id: 'jellyfish-tendrils', x: 238, y: 200, radius: 27, label: 'Jellyfish Glowing Tendrils', clue: 'Count the luminous tentacles trailing below the violet jellyfish.' },
    { id: 'angler-lure', x: 330, y: 150, radius: 25, label: 'Abyssal Anglerfish Lantern', clue: 'Peer into the upper-right dark water inside the main viewport.' },
    { id: 'sonar-blip', x: 525, y: 145, radius: 30, label: 'Sonar Scope Contact Blip', clue: 'Compare the glowing radar sweep screen on the upper-right wall.' },
    { id: 'depth-manometer', x: 76, y: 298, radius: 28, label: 'Depth Manometer Needle', clue: 'Read the round brass pressure gauge on the left bulkhead.' },
    { id: 'amphora-handle', x: 364, y: 280, radius: 25, label: 'Sunken Amphora Handle', clue: 'Examine the ancient clay vessel resting on the seabed.' },
    { id: 'clipboard-pen', x: 560, y: 288, radius: 26, label: 'Dive Log Brass Pen', clue: 'Look along the right edge of the hanging dive clipboard.' },
    { id: 'hazard-chevrons', x: 298, y: 386, radius: 27, label: 'Bulkhead Caution Stripes', clue: 'Count the yellow diagonal stripes directly below the viewport.' },
    { id: 'pilot-lamp', x: 164, y: 475, radius: 25, label: 'Console Status Pilot Lamp', clue: 'Check the row of five glowing indicator lights on the left console.' },
    { id: 'ballast-lever', x: 358, y: 492, radius: 28, label: 'Third Ballast Throttle Lever', clue: 'Compare the four vertical throttle levers on the center console.' },
  ],
};

export function paintCelestialOrreryDome(ctx, variant) {
  const W = 596;
  const H = 580;

  // Vaulted Midnight Stone Observatory Dome & Slit Opening
  drawLinearBackdrop(ctx, 0, 0, W, 424, [
    [0, '#1e2136'],
    [0.6, '#282c46'],
    [1, '#323652'],
  ]);

  // Open Celestial Dome Shutter Arch (x: 172..424, y: 18..296)
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(176, 294);
  ctx.lineTo(176, 138);
  ctx.arc(298, 138, 122, Math.PI, 0);
  ctx.lineTo(420, 294);
  ctx.closePath();
  ctx.clip();
  drawLinearBackdrop(ctx, 176, 16, 244, 280, [
    [0, '#070b1c'],
    [0.6, '#101a3a'],
    [1, '#1a2b56'],
  ]);
  const starRng = createSeededRng(606);
  for (let s = 0; s < 38; s += 1) {
    const sx = 184 + starRng() * 228;
    const sy = 26 + starRng() * 252;
    ctx.fillStyle = s % 5 === 0 ? '#ffe79e' : '#dce8ff';
    ctx.beginPath();
    ctx.arc(sx, sy, s % 6 === 0 ? 2 : 1.1, 0, Math.PI * 2);
    ctx.fill();
  }

  // Constellation W-chain in upper-left of dome aperture (cx: 244, cy: 84)
  const stars = [
    [208, 86],
    [224, 102],
    [240, 82],
    [256, 98],
    [274, 74],
  ];
  // DIFFERENCE 1: 5th constellation star & link line present vs 4-star chain (cx: 266, cy: 84)
  const count = variant === 0 ? 5 : 4;
  ctx.strokeStyle = 'rgba(175, 214, 255, 0.55)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  for (let i = 0; i < count; i += 1) {
    if (i === 0) ctx.moveTo(stars[i][0], stars[i][1]);
    else ctx.lineTo(stars[i][0], stars[i][1]);
  }
  ctx.stroke();
  for (let i = 0; i < count; i += 1) {
    drawInkCircle(ctx, stars[i][0], stars[i][1], 3.2, '#fff5c0', 0.8);
  }

  // Ringed Saturn-like planet in upper-right of dome aperture (cx: 358, cy: 102)
  // DIFFERENCE 2: Ringed planet ring inclination (+0.42 rad vs -0.42 rad)
  const tilt = variant === 0 ? 0.42 : -0.42;
  drawInkCircle(ctx, 358, 102, 14, '#e9b96e', 1.4);
  ctx.beginPath();
  ctx.ellipse(358, 102, 28, 7, tilt, 0, Math.PI * 2);
  ctx.strokeStyle = '#fff0c4';
  ctx.lineWidth = 2.6;
  ctx.stroke();
  ctx.restore();

  // Dome arch iron frame
  ctx.beginPath();
  ctx.moveTo(176, 294);
  ctx.lineTo(176, 138);
  ctx.arc(298, 138, 122, Math.PI, 0);
  ctx.lineTo(420, 294);
  ctx.closePath();
  ctx.strokeStyle = '#5e6582';
  ctx.lineWidth = 7;
  ctx.stroke();
  beginInkStyle(ctx, 2.2);
  ctx.stroke();

  // Curved Mahogany Library Bookshelves on Left Wall (x: 18..154, y: 98..424)
  drawInkRect(ctx, 20, 102, 132, 322, '#4e2f1e', 4, 2.2);
  for (let sh = 0; sh < 3; sh += 1) {
    const sy = 176 + sh * 78;
    drawInkRect(ctx, 24, sy, 124, 10, '#6e442b', 2, 1.6);
  }
  // Upper shelf tomes (y=176)
  // DIFFERENCE 5: 5th tome spine on top shelf (crimson gold-banded vs emerald green) (cx: 108, cy: 150)
  drawBookRow(ctx, 30, 176, [
    { w: 15, h: 48, color: '#39557a', band: '#dfba64' },
    { w: 14, h: 44, color: '#7a4b2c', band: '#e6d3ad' },
    { w: 16, h: 52, color: '#5c3b6e', band: '#dfba64' },
    { w: 13, h: 42, color: '#2f6a5e', band: '#dfba64' },
    { w: 18, h: 54, color: variant === 0 ? '#b83530' : '#2a8552', band: '#ffd978' },
    { w: 15, h: 46, color: '#46536e', band: '#d6c39a' },
  ]);
  drawBookRow(ctx, 30, 254, [
    { w: 17, h: 50, color: '#8c3d35', band: '#e3be68' },
    { w: 15, h: 44, color: '#355c6e', band: '#e3be68' },
    { w: 18, h: 52, color: '#6b5330', band: '#f0dec0' },
    { w: 16, h: 46, color: '#4a3a68', band: '#e3be68' },
  ]);

  // Rolling Wooden Library Ladder leaning on left shelf (x: 44..94, y: 124..446)
  drawInkLine(ctx, 46, 130, 32, 446, 4.5, '#8c5b34');
  drawInkLine(ctx, 84, 130, 70, 446, 4.5, '#8c5b34');
  for (let r = 0; r < 6; r += 1) {
    // DIFFERENCE 6: 4th ladder rung present vs missing rung (cx: 56, cy: 318)
    if (r === 3 && variant === 1) continue;
    const ly = 174 + r * 48;
    const shift = r * 2.2;
    drawInkLine(ctx, 45 - shift, ly, 82 - shift, ly, 3.2, '#a97142');
  }

  // White Barn Owl perched on right stone corbel (cx: 506, cy: 136)
  drawInkRect(ctx, 474, 158, 68, 12, '#5a607a', 3, 1.8);
  drawInkEllipse(ctx, 506, 138, 16, 22, 0, '#f5efe2', 1.8);
  drawInkCircle(ctx, 506, 114, 13, '#faf6ec', 1.8);
  // DIFFERENCE 7: Perched barn owl awake amber eyes vs sleeping closed eyes + folded crest (cx: 506, cy: 114)
  if (variant === 0) {
    drawInkCircle(ctx, 501, 114, 3.4, '#f5a623', 1.2);
    drawInkCircle(ctx, 511, 114, 3.4, '#f5a623', 1.2);
  } else {
    drawInkLine(ctx, 497, 114, 504, 115, 1.8);
    drawInkLine(ctx, 508, 115, 515, 114, 1.8);
  }
  drawInkPolygon(ctx, [[504, 117], [508, 117], [506, 122]], '#d4923a', true, 1.2);

  // Checkered Marble Observatory Floor (y: 424..580)
  drawInkRect(ctx, 0, 424, W, 156, '#393e59', 0, 2.2);
  for (let row = 0; row < 3; row += 1) {
    for (let col = 0; col < 8; col += 1) {
      if ((row + col) % 2 === 0) {
        drawInkRect(ctx, col * 76, 426 + row * 52, 76, 52, '#2d3147', 0, 0);
      }
    }
  }

  // DIFFERENCE 10: Cast floor shadow of central orrery plinth (angled right vs angled left) (cx: 332, cy: 538)
  ctx.fillStyle = 'rgba(12, 14, 24, 0.48)';
  ctx.beginPath();
  if (variant === 0) {
    ctx.ellipse(336, 538, 64, 16, 0.12, 0, Math.PI * 2);
  } else {
    ctx.ellipse(264, 538, 64, 16, -0.12, 0, Math.PI * 2);
  }
  ctx.fill();

  // Tall Brass Refractor Telescope on right tripod (cx: 432, cy: 274)
  drawInkLine(ctx, 434, 294, 392, 468, 5, '#664328');
  drawInkLine(ctx, 434, 294, 436, 476, 5, '#664328');
  drawInkLine(ctx, 434, 294, 478, 466, 5, '#664328');
  ctx.save();
  ctx.translate(432, 276);
  ctx.rotate(-0.56);
  drawInkRect(ctx, -78, -13, 154, 26, '#dfb04b', 4, 2);
  drawInkRect(ctx, 68, -16, 18, 32, '#f3ca6b', 3, 1.8);
  drawInkRect(ctx, -96, -7, 20, 14, '#383c4a', 2, 1.6);
  // DIFFERENCE 4: Auxiliary brass finder scope mounted on top of telescope tube vs underneath (cx: 416, cy: 254)
  if (variant === 0) {
    drawInkRect(ctx, -36, -27, 54, 9, '#f2c866', 2, 1.6);
  } else {
    drawInkRect(ctx, -36, 18, 54, 9, '#f2c866', 2, 1.6);
  }
  ctx.restore();

  // Central Mechanical Brass Planetary Orrery on Engraved Pedestal (cx: 288, cy: 368)
  drawInkPolygon(ctx, [[248, 424], [328, 424], [340, 526], [236, 526]], '#543828', true, 2.2);
  drawInkRect(ctx, 240, 412, 96, 16, '#c7963b', 4, 2);
  drawInkLine(ctx, 288, 336, 288, 412, 5, '#d8a642');
  // Brass orbital rings
  ctx.beginPath();
  ctx.ellipse(288, 354, 78, 22, 0, 0, Math.PI * 2);
  ctx.strokeStyle = '#e5b754';
  ctx.lineWidth = 2.4;
  ctx.stroke();
  // Central golden sun
  drawSoftGlow(ctx, 288, 344, 4, 38, 'rgba(255, 215, 102, 0.52)');
  drawInkCircle(ctx, 288, 344, 16, '#ffd25a', 2);
  // Orbiting planets
  drawInkCircle(ctx, 222, 354, 9, '#3ba39c', 1.7);
  drawInkCircle(ctx, 352, 348, 11, '#d66846', 1.7);

  // DIFFERENCE 3: Silver moonlet orbiting outer right planet vs orbiting left teal planet (cx: 365, cy: 332)
  if (variant === 0) {
    drawInkLine(ctx, 352, 348, 368, 330, 1.6, '#e5b754');
    drawInkCircle(ctx, 368, 330, 5, '#eef3ff', 1.4);
  } else {
    drawInkLine(ctx, 222, 354, 206, 336, 1.6, '#e5b754');
    drawInkCircle(ctx, 206, 336, 5, '#eef3ff', 1.4);
  }

  // Foreground Left Celestial Globe in Brass Cradle (cx: 136, cy: 482)
  drawInkLine(ctx, 136, 514, 136, 548, 5, '#6b4428');
  drawInkRect(ctx, 110, 546, 52, 10, '#6b4428', 3, 1.8);
  // DIFFERENCE 9: Celestial globe sphere tint & equator band (turquoise globe vs warm parchment globe) (cx: 136, cy: 484)
  drawInkCircle(ctx, 136, 484, 28, variant === 0 ? '#3a7d8c' : '#d8c394', 2);
  ctx.beginPath();
  ctx.arc(136, 484, 33, -Math.PI * 0.65, Math.PI * 0.65);
  ctx.strokeStyle = '#e3b34c';
  ctx.lineWidth = 3.2;
  ctx.stroke();

  // Foreground Right Scroll Table & 3-Branch Brass Candelabra (x: 468..576, y: 446..560)
  drawInkRect(ctx, 468, 478, 106, 14, '#70462a', 3, 2);
  drawInkLine(ctx, 482, 492, 478, 560, 4.5, '#54331d');
  drawInkLine(ctx, 560, 492, 564, 560, 4.5, '#54331d');
  // Three wax candles at x = 502, 522, 542
  drawInkLine(ctx, 522, 456, 522, 478, 3, '#d9a844');
  drawInkRect(ctx, 510, 474, 24, 5, '#d9a844', 2, 1.4);
  const candles = [
    { cx: 502, h: 24, lit: true },
    { cx: 522, h: 30, lit: true },
    { cx: 542, h: 20, lit: variant === 0 }, // DIFFERENCE 8: Rightmost taper lit flame vs extinguished smoke wisp (cx: 542, cy: 448)
  ];
  for (const c of candles) {
    drawInkRect(ctx, c.cx - 4, 474 - c.h, 8, c.h, '#fbf3df', 2, 1.4);
    if (c.lit) {
      drawInkEllipse(ctx, c.cx, 468 - c.h, 4, 7, 0, '#ffcb47', 1.1);
    } else {
      ctx.beginPath();
      ctx.moveTo(c.cx, 472 - c.h);
      ctx.quadraticCurveTo(c.cx + 8, 460 - c.h, c.cx - 2, 448 - c.h);
      ctx.strokeStyle = 'rgba(200, 210, 230, 0.7)';
      ctx.lineWidth = 1.8;
      ctx.stroke();
    }
  }

  paintWarmPaperTexture(ctx, W, H, 606);
}

export const ORRERY_DOME_CASE = {
  id: 'celestial-orrery-dome',
  number: 6,
  title: 'Celestial Orrery Dome',
  tier: 'TIER VI · MASTER ARCHIVIST',
  timeLimitSec: 130,
  painter: paintCelestialOrreryDome,
  differences: [
    { id: 'constellation-star', x: 266, y: 82, radius: 26, label: 'Fifth Constellation Star', clue: 'Trace the linked white constellation lines in the upper-left sky.' },
    { id: 'planet-ring-tilt', x: 358, y: 102, radius: 27, label: 'Ringed Planet Inclination', clue: 'Check the tilt angle of the distant ringed planet in the dome slit.' },
    { id: 'shelf-crimson-tome', x: 108, y: 150, radius: 26, label: 'Upper Shelf Tome Binding', clue: 'Compare the colored book spines lined up on the highest shelf.' },
    { id: 'barn-owl-gaze', x: 506, y: 116, radius: 26, label: 'Perched Barn Owl Eyes', clue: 'Look at the white owl resting on the upper-right stone corbel.' },
    { id: 'ladder-rung', x: 58, y: 318, radius: 26, label: 'Library Ladder Fourth Rung', clue: 'Count the wooden steps on the rolling library ladder.' },
    { id: 'finder-scope', x: 422, y: 262, radius: 27, label: 'Telescope Finder Scope Mount', clue: 'Inspect the small auxiliary sight attached to the brass telescope.' },
    { id: 'orrery-moonlet', x: 358, y: 336, radius: 27, label: 'Orrery Orbiting Silver Moon', clue: 'Follow the outer planets revolving around the central brass sun.' },
    { id: 'celestial-globe', x: 136, y: 484, radius: 29, label: 'Celestial Globe Finish', clue: 'Examine the mounted globe standing in the lower-left foreground.' },
    { id: 'candelabra-taper', x: 542, y: 448, radius: 25, label: 'Rightmost Candle Flame', clue: 'Watch the three wax tapers burning on the right scroll table.' },
    { id: 'plinth-shadow', x: 300, y: 538, radius: 29, label: 'Orrery Pedestal Floor Shadow', clue: 'Compare the shadow cast across the checkered floor below the plinth.' },
  ],
};
