// Cases 01–03 (Apprentice to Detective): handcrafted multi-layered Ligne-Claire dioramas
// where variant 0 renders the Archive Original and variant 1 embeds 7 to 8 designed differences.

import {
  INK,
  beginInkStyle,
  createSeededRng,
  drawBookRow,
  drawClockDial,
  drawFramedSign,
  drawInkCircle,
  drawInkEllipse,
  drawInkLine,
  drawInkPolygon,
  drawInkRect,
  drawLinearBackdrop,
  drawPressureGauge,
  drawSoftGlow,
  drawWindowArch,
  paintWarmPaperTexture,
} from './art-style.js';

export function paintClockmakerWorkshop(ctx, variant) {
  const W = 596;
  const H = 580;

  // Warm striped attic wallpaper & timber wainscoting
  drawLinearBackdrop(ctx, 0, 0, W, 424, [
    [0, '#ead7b7'],
    [0.55, '#e0c59c'],
    [1, '#cfa978'],
  ]);
  for (let wx = 22; wx < W; wx += 36) {
    drawInkLine(ctx, wx, 24, wx, 418, 6, 'rgba(190, 148, 96, 0.16)');
  }
  drawInkRect(ctx, 0, 418, W, 162, '#6f482c', 0, 2.2);
  for (let y = 446; y < H; y += 28) {
    drawInkLine(ctx, 0, y, W, y, 1.3, '#4c2f1b');
  }
  // Woven crimson-and-gold workshop rug across attic floor
  drawInkEllipse(ctx, 310, 548, 236, 26, 0, '#7c2932', 1.8);
  drawInkEllipse(ctx, 310, 548, 206, 18, 0, '#a83c44', 1.2);
  drawInkEllipse(ctx, 310, 548, 160, 10, 0, '#d8a648', 1);

  // Sloped attic rafters
  drawInkPolygon(ctx, [[0, 0], [160, 0], [0, 128]], '#5b3a22');
  drawInkPolygon(ctx, [[W, 0], [W - 160, 0], [W, 128]], '#5b3a22');
  drawInkRect(ctx, 0, 0, W, 24, '#4d301b', 0, 2);

  // Dormer arched skylight window (x: 56..184, y: 58..236)
  drawWindowArch(ctx, 58, 60, 126, 174, [
    [0, '#182442'],
    [0.65, '#2b3d68'],
    [1, '#4f5d82'],
  ], '#5e3c25');

  // Stars & rooftop silhouettes inside skylight
  const skyRng = createSeededRng(101);
  for (let i = 0; i < 16; i += 1) {
    const sx = 72 + skyRng() * 98;
    const sy = 80 + skyRng() * 92;
    ctx.fillStyle = '#fff5cf';
    ctx.beginPath();
    ctx.arc(sx, sy, i % 4 === 0 ? 1.9 : 1.2, 0, Math.PI * 2);
    ctx.fill();
  }
  drawInkPolygon(ctx, [[62, 232], [62, 198], [92, 178], [122, 200], [150, 174], [180, 196], [180, 232]], '#171f33', true, 1.5);

  // DIFFERENCE 1: Skylight crescent moon phase & orientation (cx: 122, cy: 112)
  ctx.save();
  ctx.fillStyle = '#ffe28a';
  ctx.beginPath();
  ctx.arc(122, 112, 17, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#202f54';
  ctx.beginPath();
  if (variant === 0) {
    ctx.arc(130, 108, 14, 0, Math.PI * 2);
  } else {
    ctx.arc(114, 108, 14, 0, Math.PI * 2);
  }
  ctx.fill();
  ctx.restore();

  // Window mullions & sill
  drawInkLine(ctx, 121, 64, 121, 232, 3, '#5e3c25');
  drawInkLine(ctx, 60, 152, 182, 152, 3, '#5e3c25');
  drawInkRect(ctx, 48, 230, 146, 14, '#754c30', 3, 2);

  // Pinned horology blueprint on center wall (x: 210..336, y: 66..196)
  drawInkRect(ctx, 210, 66, 126, 130, '#2a567c', 4, 2);
  drawInkRect(ctx, 217, 73, 112, 116, '#326692', 2, 1.2);
  ctx.strokeStyle = 'rgba(235, 247, 255, 0.72)';
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.arc(266, 128, 28, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(266, 128, 16, 0, Math.PI * 2);
  ctx.stroke();
  for (let i = 0; i < 8; i += 1) {
    const a = (i * Math.PI) / 4;
    drawInkLine(ctx, 266 + Math.cos(a) * 16, 128 + Math.sin(a) * 16, 266 + Math.cos(a) * 32, 128 + Math.sin(a) * 32, 1.2, 'rgba(235,247,255,0.7)');
  }
  // Brass thumbtacks
  drawInkCircle(ctx, 218, 74, 3.5, '#e8b954', 1.2);
  drawInkCircle(ctx, 328, 74, 3.5, '#e8b954', 1.2);

  // DIFFERENCE 6: Blueprint wax seal badge (bottom-right crimson vs top-right cobalt ribbon)
  if (variant === 0) {
    drawInkPolygon(ctx, [[306, 174], [300, 193], [309, 188], [318, 194], [313, 174]], '#9b2420', true, 1.3);
    drawInkCircle(ctx, 309, 172, 10, '#d83f37', 1.8);
    drawInkCircle(ctx, 309, 172, 5, '#b62a23', 1);
  } else {
    drawInkPolygon(ctx, [[306, 166], [301, 185], [309, 180], [317, 186], [313, 166]], '#d99b26', true, 1.3);
    drawInkCircle(ctx, 309, 166, 10, '#f0b941', 1.8);
    drawInkPolygon(ctx, [[309, 159], [315, 166], [309, 173], [303, 166]], '#9c6812', true, 1);
  }

  // Carved Bavarian Cuckoo Clock on upper-left-center wall (x: 358..434, y: 66..190)
  drawInkPolygon(ctx, [[350, 102], [396, 62], [442, 102]], '#653b22', true, 2.2);
  drawInkRect(ctx, 362, 100, 68, 78, '#7e4c2d', 4, 2);
  // Cuckoo doorway
  drawInkRect(ctx, 386, 106, 20, 22, '#281912', 8, 1.6);

  // DIFFERENCE 3: Wooden cuckoo bird popped out on perch vs closed double wooden shutters (cx: 396, cy: 117)
  if (variant === 0) {
    drawInkLine(ctx, 382, 126, 408, 126, 2.5, '#c6934b');
    drawInkEllipse(ctx, 396, 118, 9, 6.5, -0.15, '#4697b4', 1.6);
    drawInkCircle(ctx, 404, 113, 5, '#59b2cf', 1.5);
    drawInkPolygon(ctx, [[408, 112], [417, 115], [408, 117]], '#f3a83b', true, 1.3);
  } else {
    drawInkRect(ctx, 386, 107, 10, 20, '#5a331d', 2, 1.4);
    drawInkRect(ctx, 396, 107, 10, 20, '#5a331d', 2, 1.4);
    drawInkCircle(ctx, 393, 117, 1.6, '#e3b24c', 0);
    drawInkCircle(ctx, 399, 117, 1.6, '#e3b24c', 0);
  }

  drawClockDial(ctx, 396, 152, 17, -Math.PI * 0.65, -Math.PI * 0.15);
  // Pine-cone weights
  drawInkLine(ctx, 382, 178, 382, 224, 1.5, '#4a3d31');
  drawInkLine(ctx, 410, 178, 410, 232, 1.5, '#4a3d31');
  drawInkEllipse(ctx, 382, 230, 5, 10, 0, '#9a6b32', 1.6);
  drawInkEllipse(ctx, 410, 238, 5, 10, 0, '#9a6b32', 1.6);

  // Grand Mahogany Grandfather Clock on right (x: 458..568, y: 74..486)
  drawInkPolygon(ctx, [[452, 114], [513, 68], [574, 114]], '#5e321e', true, 2.2);
  drawInkCircle(ctx, 513, 66, 7, '#e2b24c', 1.8);
  drawInkRect(ctx, 460, 112, 106, 98, '#733e25', 5, 2.2);
  drawClockDial(ctx, 513, 161, 35, -Math.PI * 0.72, -Math.PI * 0.25, '#fdf5e2', '#dfad48');

  // Grandfather clock waist cabinet & glass pendulum window
  drawInkRect(ctx, 468, 210, 90, 198, '#683720', 4, 2.2);
  drawInkRect(ctx, 480, 224, 66, 170, '#2a211d', 6, 2);
  drawLinearBackdrop(ctx, 482, 226, 62, 166, [
    [0, '#362b25'],
    [1, '#1e1714'],
  ]);
  // Brass weight cylinders
  drawInkRect(ctx, 492, 232, 10, 48, '#c7963b', 2, 1.5);
  drawInkRect(ctx, 524, 244, 10, 48, '#c7963b', 2, 1.5);

  // DIFFERENCE 2: Grandfather clock brass pendulum swinging left vs swinging right (cx: 513, cy: 334)
  const swingAngle = variant === 0 ? 0.23 : -0.23;
  const pivotX = 513;
  const pivotY = 230;
  const rodLen = 118;
  const bobX = pivotX + Math.sin(swingAngle) * rodLen;
  const bobY = pivotY + Math.cos(swingAngle) * rodLen;
  drawInkLine(ctx, pivotX, pivotY, bobX, bobY, 3.2, '#e4b34c');
  drawInkCircle(ctx, bobX, bobY, 17, '#f2c357', 2);
  drawInkCircle(ctx, bobX, bobY, 9, '#fff0b8', 1.2);

  // Grandfather clock plinth
  drawInkRect(ctx, 456, 408, 114, 78, '#5a2e1a', 4, 2.2);
  drawInkRect(ctx, 470, 422, 86, 50, '#743e25', 3, 1.6);

  // Upper wall shelf above workbench (x: 46..350, y: 274..288)
  drawInkRect(ctx, 44, 276, 308, 12, '#6c4327', 3, 2);
  drawBookRow(ctx, 56, 276, [
    { w: 16, h: 44, color: '#9c362e', band: '#e6be63' },
    { w: 14, h: 39, color: '#2f6556', band: '#d6c89c' },
    { w: 18, h: 48, color: '#3b4e7a', band: '#e6be63' },
    { w: 13, h: 36, color: '#84582f', band: '#f0dec0' },
  ]);
  // Glass bell jar with brass gear tree
  drawInkRect(ctx, 136, 268, 44, 8, '#5d3921', 2, 1.6);
  ctx.fillStyle = 'rgba(215, 242, 250, 0.36)';
  ctx.beginPath();
  ctx.moveTo(140, 268);
  ctx.lineTo(140, 240);
  ctx.arc(158, 240, 18, Math.PI, 0);
  ctx.lineTo(176, 268);
  ctx.closePath();
  ctx.fill();
  beginInkStyle(ctx, 1.7);
  ctx.stroke();
  drawInkCircle(ctx, 158, 250, 9, '#e0ae48', 1.5);

  // DIFFERENCE 7: Shelf Mantel Chronometer clock hands (10:10 vs 04:40) (cx: 232, cy: 250)
  drawInkPolygon(ctx, [[202, 276], [210, 224], [254, 224], [262, 276]], '#5d3720', true, 2);
  if (variant === 0) {
    drawClockDial(ctx, 232, 250, 18, -Math.PI * 0.82, -Math.PI * 0.18);
  } else {
    drawClockDial(ctx, 232, 250, 18, Math.PI * 0.25, Math.PI * 0.82);
  }

  // Brass oil can on right end of shelf
  drawInkRect(ctx, 286, 252, 28, 24, '#d39d3d', 4, 1.8);
  drawInkPolygon(ctx, [[314, 260], [340, 244], [314, 268]], '#e4b454', true, 1.6);

  // Jeweler's Workbench in foreground left/center (x: 26..428, y: 362..540)
  // Warm desk lamp glow
  drawSoftGlow(ctx, 134, 356, 8, 128, 'rgba(255, 223, 132, 0.42)');
  drawInkRect(ctx, 26, 372, 404, 22, '#8b5a36', 4, 2.2);
  drawInkRect(ctx, 38, 394, 380, 134, '#6b4226', 3, 2.2);
  // Drawers with brass pulls
  for (let col = 0; col < 3; col += 1) {
    const dx = 54 + col * 120;
    drawInkRect(ctx, dx, 408, 104, 44, '#7d4f2f', 3, 1.8);
    drawInkCircle(ctx, dx + 52, 430, 5, '#e4b34e', 1.5);
    drawInkRect(ctx, dx, 464, 104, 48, '#7d4f2f', 3, 1.8);
    drawInkCircle(ctx, dx + 52, 488, 5, '#e4b34e', 1.5);
  }

  // Articulated green banker's / jeweler's lamp on left of workbench
  drawInkRect(ctx, 64, 360, 38, 12, '#be8c34', 3, 1.8);
  drawInkLine(ctx, 78, 360, 68, 314, 4, '#c7963b');
  drawInkLine(ctx, 68, 314, 118, 298, 4, '#c7963b');
  drawInkPolygon(ctx, [[104, 304], [146, 296], [158, 322], [98, 324]], '#27825b', true, 2);

  // Open watch repair velvet tray & scattered brass gears on workbench
  drawInkRect(ctx, 166, 356, 116, 16, '#3a222b', 3, 1.8);
  drawInkCircle(ctx, 192, 354, 11, '#e6b650', 1.7);
  drawInkCircle(ctx, 222, 356, 8, '#d49a3a', 1.6);
  drawInkCircle(ctx, 252, 353, 12, '#efc364', 1.7);

  // Porcelain teacup & saucer on right of workbench (cx: 344, cy: 354)
  drawInkEllipse(ctx, 344, 370, 24, 6, 0, '#f4efe4', 1.7);
  drawInkPolygon(ctx, [[328, 346], [360, 346], [355, 368], [333, 368]], '#fbf7ee', true, 1.8);
  ctx.beginPath();
  ctx.arc(361, 356, 7, -Math.PI * 0.5, Math.PI * 0.5);
  beginInkStyle(ctx, 2);
  ctx.stroke();
  drawInkLine(ctx, 332, 353, 356, 353, 2, '#3a6ea5');

  // DIFFERENCE 4: Curling white tea steam wisps above teacup vs cooled cup with spoon (cx: 344, cy: 324)
  if (variant === 0) {
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 250, 238, 0.88)';
    ctx.lineWidth = 2.8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(337, 340);
    ctx.bezierCurveTo(329, 328, 346, 318, 336, 304);
    ctx.moveTo(350, 339);
    ctx.bezierCurveTo(358, 327, 343, 316, 353, 302);
    ctx.stroke();
    ctx.restore();
  } else {
    drawInkLine(ctx, 335, 346, 324, 331, 2.4, '#c8cfd8');
    drawInkCircle(ctx, 322, 329, 3.2, '#dfe5ec', 1.2);
  }

  // Velvet footstool & sleeping ginger shop cat in foreground right (cx: 454, cy: 512)
  drawInkLine(ctx, 418, 528, 412, 560, 5, '#4d2c19');
  drawInkLine(ctx, 492, 528, 498, 560, 5, '#4d2c19');
  drawInkRect(ctx, 404, 506, 102, 26, '#8b2f39', 10, 2);
  // Cat body & head
  drawInkEllipse(ctx, 454, 494, 34, 19, 0, '#df8438', 2);
  drawInkCircle(ctx, 428, 486, 15, '#e89044', 2);
  drawInkPolygon(ctx, [[416, 476], [420, 462], [429, 473]], '#df8438', true, 1.8);
  drawInkPolygon(ctx, [[430, 473], [438, 461], [442, 476]], '#df8438', true, 1.8);
  // Closed sleeping eye
  drawInkLine(ctx, 421, 487, 430, 489, 1.8);

  // DIFFERENCE 5: Cat's collar color & curled tail tip (emerald collar + raised tail vs ruby collar + lowered tail) (cx: 472, cy: 506)
  if (variant === 0) {
    drawInkLine(ctx, 422, 498, 439, 495, 4, '#299c72');
    drawInkCircle(ctx, 430, 500, 3.8, '#f5c851', 1.3);
    ctx.beginPath();
    ctx.moveTo(484, 496);
    ctx.bezierCurveTo(512, 494, 514, 466, 496, 464);
    ctx.strokeStyle = '#df8438';
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.stroke();
    beginInkStyle(ctx, 2);
    ctx.stroke();
  } else {
    drawInkLine(ctx, 422, 498, 439, 495, 4, '#c93838');
    drawInkCircle(ctx, 430, 500, 3.8, '#f5c851', 1.3);
    ctx.beginPath();
    ctx.moveTo(484, 500);
    ctx.bezierCurveTo(506, 514, 502, 540, 480, 542);
    ctx.strokeStyle = '#df8438';
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.stroke();
    beginInkStyle(ctx, 2);
    ctx.stroke();
  }

  paintWarmPaperTexture(ctx, W, H, 101);
}

export const CLOCKMAKER_CASE = {
  id: 'clockmaker-attic',
  number: 1,
  title: "The Clockmaker's Attic",
  tier: 'TIER I · APPRENTICE',
  timeLimitSec: 110,
  painter: paintClockmakerWorkshop,
  differences: [
    { id: 'skylight-moon', x: 122, y: 112, radius: 27, label: 'Skylight Crescent Phase', clue: 'Look through the arched dormer window at the night sky.' },
    { id: 'wax-seal', x: 309, y: 174, radius: 26, label: 'Blueprint Wax Seal', clue: 'Inspect the lower corner of the pinned horology blueprint.' },
    { id: 'cuckoo-bird', x: 398, y: 117, radius: 26, label: 'Perched Cuckoo Bird', clue: 'Check the doorway atop the carved wooden wall clock.' },
    { id: 'mantel-dial', x: 232, y: 250, radius: 27, label: 'Shelf Chronometer Time', clue: 'Compare the hands on the small clock sitting on the wall shelf.' },
    { id: 'tea-steam', x: 342, y: 325, radius: 28, label: 'Porcelain Teacup Steam', clue: 'Watch the warm drink resting on the right side of the bench.' },
    { id: 'brass-pendulum', x: 513, y: 344, radius: 30, label: 'Brass Pendulum Swing', clue: 'Study the glass waist cabinet of the tall grandfather clock.' },
    { id: 'cat-tail', x: 492, y: 502, radius: 31, label: 'Ginger Cat Tail & Collar', clue: 'Check the sleeping shop cat curled on the velvet footstool.' },
  ],
};

export function paintFoghornHarborPier(ctx, variant) {
  const W = 596;
  const H = 580;

  // Sunset harbor sky
  drawLinearBackdrop(ctx, 0, 0, W, 310, [
    [0, '#2e4a78'],
    [0.45, '#6c6a8e'],
    [0.78, '#e39b6d'],
    [1, '#f6cb85'],
  ]);
  drawSoftGlow(ctx, 290, 254, 14, 110, 'rgba(255, 232, 152, 0.72)');
  drawInkCircle(ctx, 290, 258, 28, '#ffe9a4', 1.6);

  // Distant headland hills
  drawInkPolygon(ctx, [[0, 288], [96, 254], [210, 274], [344, 260], [492, 246], [W, 270], [W, 302], [0, 302]], '#3b4a68', true, 1.8);

  // Striped Coastal Lighthouse on left promontory (x: 56..134, y: 74..294)
  drawInkPolygon(ctx, [[40, 296], [62, 274], [148, 274], [176, 296]], '#515768', true, 2);
  // Lighthouse lantern house & beacon glow
  drawSoftGlow(ctx, 98, 96, 6, 72, 'rgba(255, 236, 144, 0.55)');
  drawInkRect(ctx, 78, 82, 40, 28, '#fff2b2', 3, 2);
  drawInkPolygon(ctx, [[72, 82], [98, 60], [124, 82]], '#c5433a', true, 2);
  drawInkRect(ctx, 70, 108, 56, 8, '#394252', 2, 1.8);

  // Lighthouse tower bands (4 horizontal trapezoidal segments)
  const bands = [
    { y1: 116, y2: 156, w1: 44, w2: 50, color: '#d74a3e' },
    { y1: 156, y2: 198, w1: 50, w2: 56, color: variant === 0 ? '#f7efe0' : '#d74a3e' }, // DIFFERENCE 1
    { y1: 198, y2: 240, w1: 56, w2: 62, color: '#d74a3e' },
    { y1: 240, y2: 276, w1: 62, w2: 68, color: '#f7efe0' },
  ];
  for (const b of bands) {
    drawInkPolygon(
      ctx,
      [
        [98 - b.w1 / 2, b.y1],
        [98 + b.w1 / 2, b.y1],
        [98 + b.w2 / 2, b.y2],
        [98 - b.w2 / 2, b.y2],
      ],
      b.color,
      true,
      2
    );
  }
  drawInkRect(ctx, 92, 208, 12, 18, '#2b3240', 4, 1.5);

  // Harbor water (y: 294..446)
  drawLinearBackdrop(ctx, 0, 294, W, 160, [
    [0, '#2a5f7e'],
    [0.5, '#204c69'],
    [1, '#173a52'],
  ]);

  // DIFFERENCE 7: Shimmering golden lighthouse reflection on left water (cx: 98, cy: 348)
  if (variant === 0) {
    for (let row = 0; row < 5; row += 1) {
      const ry = 318 + row * 13;
      const rw = 34 - row * 4;
      drawInkRect(ctx, 98 - rw / 2, ry, rw, 5, '#ffd97d', 2.5, 0);
    }
  } else {
    for (let row = 0; row < 4; row += 1) {
      const ry = 324 + row * 14;
      drawInkLine(ctx, 76, ry, 120, ry, 2, 'rgba(130, 185, 215, 0.38)');
    }
  }

  // Moored Teal Fishing Trawler in mid-harbor (x: 184..404, y: 170..380)
  // Mast & rigging
  drawInkLine(ctx, 276, 146, 276, 286, 4, '#5a3d28');
  drawInkLine(ctx, 224, 274, 276, 162, 1.5, '#2b2c34');
  drawInkLine(ctx, 276, 162, 356, 266, 1.5, '#2b2c34');

  // DIFFERENCE 3: Mast signal pennant flying right vs flying left (cx: 286, cy: 154)
  if (variant === 0) {
    drawInkPolygon(ctx, [[276, 146], [316, 155], [276, 164]], '#f3a638', true, 1.8);
  } else {
    drawInkPolygon(ctx, [[276, 146], [236, 155], [276, 164]], '#e44c42', true, 1.8);
  }

  // Wheelhouse cabin & smokestack
  drawInkRect(ctx, 314, 234, 20, 42, '#414958', 2, 1.8);
  drawInkRect(ctx, 314, 240, 20, 8, '#e39b3b', 0, 1.2);
  drawInkRect(ctx, 246, 248, 78, 56, '#f5ecda', 4, 2);
  drawInkRect(ctx, 240, 242, 90, 10, '#c84b3e', 3, 1.8);
  drawInkRect(ctx, 256, 260, 20, 18, '#6eb5cf', 2, 1.6);
  drawInkRect(ctx, 286, 260, 20, 18, '#6eb5cf', 2, 1.6);

  // Trawler hull
  drawInkPolygon(ctx, [[184, 294], [398, 298], [374, 354], [208, 354]], '#2f8286', true, 2.2);
  drawInkLine(ctx, 192, 310, 390, 312, 4, '#f3d078');
  // Portholes on hull
  drawInkCircle(ctx, 296, 330, 7, '#a8dce8', 1.8);
  drawInkCircle(ctx, 324, 330, 7, '#a8dce8', 1.8);
  drawInkCircle(ctx, 352, 330, 7, '#a8dce8', 1.8);

  // DIFFERENCE 2: Painted bow hull number ("M-07" vs "M-09") (cx: 235, cy: 329)
  ctx.save();
  ctx.fillStyle = '#fff5df';
  ctx.font = '700 17px "Consolas", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(variant === 0 ? 'M-07' : 'M-09', 238, 331);
  ctx.restore();

  // Bait & Chowder Shack on right pier (x: 428..582, y: 186..436)
  // Weathervane on roof peak (cx: 504, cy: 154)
  drawInkLine(ctx, 504, 140, 504, 188, 2.4, '#32363f');
  // DIFFERENCE 6: Copper roof weathervane arrow direction (pointing right vs pointing left)
  if (variant === 0) {
    drawInkLine(ctx, 482, 154, 526, 154, 2.6, '#d98f3c');
    drawInkPolygon(ctx, [[526, 154], [514, 147], [514, 161]], '#e8a84e', true, 1.5);
    drawInkRect(ctx, 480, 149, 10, 10, '#c6792d', 1, 1.4);
  } else {
    drawInkLine(ctx, 482, 154, 526, 154, 2.6, '#d98f3c');
    drawInkPolygon(ctx, [[482, 154], [494, 147], [494, 161]], '#e8a84e', true, 1.5);
    drawInkRect(ctx, 518, 149, 10, 10, '#c6792d', 1, 1.4);
  }

  drawInkPolygon(ctx, [[418, 232], [504, 184], [590, 232]], '#6d3e2e', true, 2.2);
  drawInkRect(ctx, 430, 232, 148, 196, '#875c3e', 3, 2.2);
  for (let x = 448; x < 576; x += 20) {
    drawInkLine(ctx, x, 234, x, 426, 1.2, '#65422a');
  }
  drawFramedSign(ctx, 444, 244, 120, 32, '#25455e', '#dfb152', 'CHOWDER PIER', '#fdf3dc', 12);
  // Shack window with warm interior glow
  drawInkRect(ctx, 452, 294, 56, 54, '#ffda85', 3, 2);
  drawInkLine(ctx, 480, 294, 480, 348, 2, '#5c3c27');
  drawInkLine(ctx, 452, 321, 508, 321, 2, '#5c3c27');

  // Lifebuoy mounted on shack wall (cx: 544, cy: 322)
  drawInkCircle(ctx, 544, 322, 22, '#fbf5e8', 2);
  // DIFFERENCE 4: Lifebuoy stripe bands (crimson bands vs deep navy bands)
  const buoyBandColor = variant === 0 ? '#d8453b' : '#26538d';
  for (let q = 0; q < 4; q += 1) {
    const a = (q * Math.PI) / 2;
    ctx.beginPath();
    ctx.arc(544, 322, 22, a - 0.24, a + 0.24);
    ctx.arc(544, 322, 11, a + 0.24, a - 0.24, true);
    ctx.closePath();
    ctx.fillStyle = buoyBandColor;
    ctx.fill();
    beginInkStyle(ctx, 1.4);
    ctx.stroke();
  }
  drawInkCircle(ctx, 544, 322, 11, '#875c3e', 1.8);

  // Foreground Wooden Pier Deck & Timber Bollards (y: 424..580)
  drawInkRect(ctx, 0, 426, W, 154, '#8d623f', 0, 2.2);
  for (let y = 450; y < H; y += 26) {
    drawInkLine(ctx, 0, y, W, y, 1.5, '#634229');
  }

  // Three timber mooring bollards across foreground
  const bollards = [74, 232, 382];
  for (const bx of bollards) {
    drawInkRect(ctx, bx - 16, 404, 32, 68, '#6a462b', 4, 2.2);
    drawInkEllipse(ctx, bx, 404, 16, 5, 0, '#9c6e49', 1.8);
    // Coiled mooring rope
    drawInkLine(ctx, bx - 17, 434, bx + 17, 438, 5, '#d5b277');
    drawInkLine(ctx, bx - 17, 442, bx + 17, 446, 5, '#c49d60');
  }

  // DIFFERENCE 5: Plump coastal seagull perched on third bollard vs empty bollard (cx: 382, cy: 382)
  if (variant === 0) {
    drawInkLine(ctx, 377, 396, 377, 404, 2.2, '#e69435');
    drawInkLine(ctx, 386, 396, 386, 404, 2.2, '#e69435');
    drawInkEllipse(ctx, 382, 386, 17, 11, -0.1, '#fbf8f0', 1.8);
    drawInkPolygon(ctx, [[372, 382], [394, 380], [388, 392]], '#9aa6b5', true, 1.4);
    drawInkCircle(ctx, 369, 375, 8, '#ffffff', 1.8);
    drawInkPolygon(ctx, [[362, 375], [352, 378], [362, 380]], '#f2a22e', true, 1.4);
  }

  // Stacked Wooden Lobster Crates in foreground right (x: 452..566, y: 456..552)
  drawInkRect(ctx, 452, 474, 108, 72, '#9e6b3b', 4, 2.2);
  for (let slat = 488; slat <= 532; slat += 14) {
    drawInkLine(ctx, 454, slat, 558, slat, 2, '#694422');
  }

  // DIFFERENCE 8: Bright yellow cork lobster buoy float hanging on crate corner (cx: 462, cy: 504)
  if (variant === 0) {
    drawInkLine(ctx, 464, 474, 460, 494, 2, '#d8c298');
    drawInkEllipse(ctx, 460, 510, 12, 17, 0.15, '#f6c544', 2);
    drawInkLine(ctx, 449, 510, 471, 513, 4, '#d9453a');
  } else {
    drawInkCircle(ctx, 464, 482, 4, '#474d59', 1.4);
  }

  paintWarmPaperTexture(ctx, W, H, 202);
}

export const HARBOR_PIER_CASE = {
  id: 'foghorn-harbor',
  number: 2,
  title: 'Foghorn Harbor Pier',
  tier: 'TIER II · JUNIOR INSPECTOR',
  timeLimitSec: 115,
  painter: paintFoghornHarborPier,
  differences: [
    { id: 'lighthouse-band', x: 98, y: 177, radius: 28, label: 'Lighthouse Masonry Stripe', clue: 'Count the painted red and cream bands on the lighthouse tower.' },
    { id: 'mast-pennant', x: 276, y: 155, radius: 29, label: 'Trawler Mast Pennant', clue: 'Check which way the wind blows at the top of the mast.' },
    { id: 'roof-weathervane', x: 504, y: 154, radius: 28, label: 'Shack Copper Weathervane', clue: 'Inspect the peak above the Chowder Pier wooden roof.' },
    { id: 'hull-number', x: 238, y: 330, radius: 27, label: 'Painted Hull Registry', clue: 'Read the stenciled bow number on the teal fishing boat.' },
    { id: 'water-reflection', x: 98, y: 344, radius: 29, label: 'Golden Beacon Reflection', clue: 'Look at the harbor water directly beneath the lighthouse.' },
    { id: 'shack-lifebuoy', x: 544, y: 322, radius: 28, label: 'Lifebuoy Quadrant Color', clue: 'Compare the emergency ring hanging on the bait shack wall.' },
    { id: 'bollard-seagull', x: 378, y: 384, radius: 28, label: 'Perched Pier Seagull', clue: 'Inspect the third wooden mooring bollard along the right dock.' },
    { id: 'crate-buoy-float', x: 462, y: 508, radius: 28, label: 'Lobster Trap Cork Float', clue: 'Check the left corner of the wooden lobster crate in front.' },
  ],
};

export function paintLanternRamenAlley(ctx, variant) {
  const W = 596;
  const H = 580;

  // Deep rainy indigo night alley backdrop
  drawLinearBackdrop(ctx, 0, 0, W, 438, [
    [0, '#13182e'],
    [0.6, '#1c2544'],
    [1, '#263052'],
  ]);

  // Wet cobblestone alley pavement
  drawLinearBackdrop(ctx, 0, 438, W, 142, [
    [0, '#22283c'],
    [1, '#151926'],
  ]);
  const stoneRng = createSeededRng(303);
  for (let row = 0; row < 5; row += 1) {
    const sy = 448 + row * 26;
    drawInkLine(ctx, 0, sy, W, sy, 1.2, '#10131e');
    for (let x = (row % 2) * 28; x < W; x += 56) {
      drawInkLine(ctx, x + stoneRng() * 6, sy, x + stoneRng() * 6, sy + 26, 1.1, '#10131e');
    }
  }

  // Left alley brick wall & copper utility steam pipe (x: 18..96)
  drawInkRect(ctx, 0, 70, 96, 370, '#2d3248', 0, 2);
  drawInkRect(ctx, 42, 70, 16, 370, '#7c879b', 0, 1.8);

  // DIFFERENCE 8: Alley pipe brass pressure dial needle vs red valve wheel (cx: 50, cy: 268)
  if (variant === 0) {
    drawPressureGauge(ctx, 50, 268, 17, -Math.PI * 0.25);
  } else {
    drawInkCircle(ctx, 50, 268, 18, '#c93f37', 2);
    drawInkCircle(ctx, 50, 268, 7, '#e2b24e', 1.5);
    drawInkLine(ctx, 32, 268, 68, 268, 3, '#231e1c');
    drawInkLine(ctx, 50, 250, 50, 286, 3, '#231e1c');
  }

  // DIFFERENCE 7: Wet cobblestone puddle reflection on foreground left (warm lantern coral vs dark slate ripple) (cx: 112, cy: 522)
  if (variant === 0) {
    drawInkEllipse(ctx, 112, 522, 54, 18, 0.04, 'rgba(244, 118, 78, 0.52)', 1.4);
    drawInkEllipse(ctx, 112, 522, 28, 8, 0.04, 'rgba(255, 214, 125, 0.62)', 0);
  } else {
    drawInkEllipse(ctx, 112, 522, 54, 18, 0.04, 'rgba(66, 98, 146, 0.45)', 1.4);
    drawInkLine(ctx, 84, 522, 140, 522, 1.6, 'rgba(155, 190, 230, 0.45)');
  }

  // Timber Ramen Yatai Stall Frame (x: 102..552, y: 78..466)
  // Tiled eave roof
  drawInkPolygon(ctx, [[86, 126], [122, 74], [534, 74], [572, 126]], '#382722', true, 2.4);
  for (let tx = 114; tx <= 544; tx += 36) {
    drawInkLine(ctx, tx, 76, tx - 10, 126, 2, '#221714');
  }
  // Stall warm interior glow
  drawInkRect(ctx, 114, 126, 428, 232, '#f8d89c', 2, 2);
  drawLinearBackdrop(ctx, 116, 128, 424, 228, [
    [0, '#e8b365'],
    [0.5, '#fae0a8'],
    [1, '#e6b873'],
  ]);

  // Stall pillars
  drawInkRect(ctx, 110, 126, 18, 340, '#6e4226', 0, 2);
  drawInkRect(ctx, 528, 126, 18, 340, '#6e4226', 0, 2);

  // Three Navy Noren Curtains across top of stall opening (y: 126..202)
  const norenPanels = [140, 246, 352];
  for (let idx = 0; idx < norenPanels.length; idx += 1) {
    const nx = norenPanels[idx];
    drawInkRect(ctx, nx, 126, 96, 74, '#203764', 3, 2);
    drawInkCircle(ctx, nx + 48, 164, 18, '#f5ecd8', 1.6);
    if (idx === 1) {
      // DIFFERENCE 3: Middle noren crest (coral spiral naruto vs crossed chopsticks) (cx: 294, cy: 164)
      if (variant === 0) {
        ctx.beginPath();
        ctx.arc(nx + 48, 164, 9, 0, Math.PI * 1.65);
        ctx.strokeStyle = '#d9483b';
        ctx.lineWidth = 2.6;
        ctx.stroke();
        drawInkCircle(ctx, nx + 48, 164, 3, '#d9483b', 0);
      } else {
        drawInkLine(ctx, nx + 37, 155, nx + 59, 173, 2.8, '#203764');
        drawInkLine(ctx, nx + 37, 173, nx + 59, 155, 2.8, '#203764');
      }
    } else {
      drawInkLine(ctx, nx + 36, 166, nx + 60, 166, 2.2, '#203764');
      ctx.beginPath();
      ctx.arc(nx + 48, 166, 10, 0, Math.PI);
      ctx.strokeStyle = '#203764';
      ctx.lineWidth = 2.2;
      ctx.stroke();
    }
  }

  // Hanging Hinoki Wooden Menu Plaques on right back wall (x: 462..520, y: 138..214)
  for (let m = 0; m < 4; m += 1) {
    const mx = 460 + m * 15;
    // DIFFERENCE 6: 4th menu plaque length & red price seal (cx: 508, cy: 184)
    const mh = m === 3 && variant === 1 ? 46 : 68;
    drawInkRect(ctx, mx, 140, 12, mh, '#e7c488', 2, 1.5);
    drawInkLine(ctx, mx + 6, 148, mx + 6, 140 + mh - 16, 1.8, '#3b281c');
    if (m === 3 && variant === 0) {
      drawInkCircle(ctx, mx + 6, 198, 3.6, '#d93f35', 0);
    }
  }

  // Glowing Red Chochin Paper Lanterns hanging left and right of eaves
  const lanterns = [138, 526];
  for (let li = 0; li < lanterns.length; li += 1) {
    const lx = lanterns[li];
    drawSoftGlow(ctx, lx, 186, 6, 54, 'rgba(255, 125, 72, 0.45)');
    drawInkLine(ctx, lx, 126, lx, 148, 2.2, '#2b211e');
    drawInkRect(ctx, lx - 11, 148, 22, 6, '#2b211e', 2, 1.5);
    drawInkEllipse(ctx, lx, 180, 21, 28, 0, '#e84c3d', 2);
    drawInkLine(ctx, lx - 19, 170, lx + 19, 170, 1.3, '#a6291e');
    drawInkLine(ctx, lx - 19, 190, lx + 19, 190, 1.3, '#a6291e');
    drawInkRect(ctx, lx - 10, 206, 20, 6, '#2b211e', 2, 1.5);

    // DIFFERENCE 2: Left hanging lantern golden silk tassel present vs missing (cx: 138, cy: 226)
    if (li === 0 && variant === 0) {
      drawInkLine(ctx, lx, 212, lx, 224, 2.4, '#f3c14b');
      drawInkPolygon(ctx, [[lx - 6, 224], [lx + 6, 224], [lx + 9, 242], [lx - 9, 242]], '#f3c14b', true, 1.4);
    } else if (li === 1) {
      drawInkLine(ctx, lx, 212, lx, 224, 2.4, '#f3c14b');
      drawInkPolygon(ctx, [[lx - 5, 224], [lx + 5, 224], [lx + 7, 238], [lx - 7, 238]], '#f3c14b', true, 1.4);
    }
  }

  // Ramen Chef behind counter (cx: 288, cy: 286)
  drawInkPolygon(ctx, [[248, 356], [260, 294], [316, 294], [328, 356]], '#273a5a', true, 2);
  drawInkCircle(ctx, 288, 266, 22, '#f5cca0', 2);
  // Smiling eyes & mustache
  drawInkLine(ctx, 279, 266, 284, 266, 2);
  drawInkLine(ctx, 292, 266, 297, 266, 2);
  drawInkLine(ctx, 282, 276, 294, 276, 1.8);

  // DIFFERENCE 5: Chef's tied hachimaki headband (crisp white + left knot vs crimson + right knot) (cx: 288, cy: 250)
  if (variant === 0) {
    drawInkRect(ctx, 265, 247, 46, 9, '#faf6ec', 3, 1.7);
    drawInkCircle(ctx, 265, 251, 5, '#faf6ec', 1.5);
  } else {
    drawInkRect(ctx, 265, 247, 46, 9, '#d93f37', 3, 1.7);
    drawInkCircle(ctx, 311, 251, 5, '#d93f37', 1.5);
  }

  // Steaming Copper Broth Pot on left counter
  drawInkRect(ctx, 166, 312, 62, 44, '#c77943', 4, 2);
  drawInkRect(ctx, 160, 306, 74, 8, '#df9659', 3, 1.8);

  // Lucky Maneki-Neko Porcelain Cat on right shelf (cx: 454, cy: 318)
  drawInkEllipse(ctx, 454, 330, 18, 22, 0, '#fcf8ee', 1.8);
  drawInkCircle(ctx, 454, 304, 14, '#fcf8ee', 1.8);
  drawInkPolygon(ctx, [[441, 296], [443, 284], [451, 292]], '#e54c42', true, 1.5);
  drawInkPolygon(ctx, [[457, 292], [465, 284], [467, 296]], '#e54c42', true, 1.5);
  drawInkRect(ctx, 446, 324, 16, 20, '#f0be49', 3, 1.4);

  // DIFFERENCE 1: Lucky Beckoning Cat raised left paw vs raised right paw (cx: 454, cy: 306)
  if (variant === 0) {
    drawInkEllipse(ctx, 434, 304, 6, 13, -0.2, '#fcf8ee', 1.8);
    drawInkEllipse(ctx, 471, 326, 6, 10, 0.2, '#fcf8ee', 1.8);
  } else {
    drawInkEllipse(ctx, 437, 326, 6, 10, -0.2, '#fcf8ee', 1.8);
    drawInkEllipse(ctx, 474, 304, 6, 13, 0.2, '#fcf8ee', 1.8);
  }

  // Wooden Serving Counter & Front Apron (y: 354..470)
  drawInkRect(ctx, 106, 352, 444, 18, '#b57b45', 3, 2.2);
  drawInkRect(ctx, 126, 370, 404, 96, '#7a4a2a', 2, 2.2);

  // Served Ramen Bowl on center counter (cx: 344, cy: 344)
  drawInkPolygon(ctx, [[316, 334], [372, 334], [362, 354], [326, 354]], '#d24338', true, 1.9);
  drawInkEllipse(ctx, 344, 334, 28, 8, 0, '#f6d27a', 1.6);

  // DIFFERENCE 4: Ramen bowl topping (golden soft-boiled egg vs dark nori seaweed square) (cx: 346, cy: 330)
  if (variant === 0) {
    drawInkEllipse(ctx, 348, 332, 10, 6, 0.1, '#ffffff', 1.4);
    drawInkCircle(ctx, 348, 332, 4.2, '#f28d20', 1);
  } else {
    drawInkPolygon(ctx, [[342, 336], [346, 316], [362, 320], [358, 336]], '#1d2b24', true, 1.5);
  }

  // Three red-cushioned wooden counter stools in foreground (y: 422..516)
  for (const sx of [192, 326, 458]) {
    drawInkLine(ctx, sx - 12, 440, sx - 18, 504, 4, '#54331d');
    drawInkLine(ctx, sx + 12, 440, sx + 18, 504, 4, '#54331d');
    drawInkLine(ctx, sx - 15, 476, sx + 15, 476, 3, '#54331d');
    drawInkRect(ctx, sx - 22, 426, 44, 14, '#ce443a', 6, 2);
  }

  paintWarmPaperTexture(ctx, W, H, 303);
}

export const RAMEN_ALLEY_CASE = {
  id: 'lantern-ramen-alley',
  number: 3,
  title: 'Lantern Ramen Alley',
  tier: 'TIER III · DETECTIVE',
  timeLimitSec: 115,
  painter: paintLanternRamenAlley,
  differences: [
    { id: 'lantern-tassel', x: 138, y: 228, radius: 26, label: 'Left Lantern Silk Tassel', clue: 'Check the underside of the glowing red paper lantern on the left.' },
    { id: 'noren-crest', x: 294, y: 164, radius: 27, label: 'Middle Noren Emblem', clue: 'Compare the circular crests printed across the three navy curtains.' },
    { id: 'menu-plaque', x: 511, y: 184, radius: 26, label: 'Fourth Wooden Menu Strip', clue: 'Inspect the row of hanging wooden menu plaques on the right.' },
    { id: 'pipe-valve', x: 50, y: 268, radius: 26, label: 'Alley Steam Pipe Fitting', clue: 'Look at the utility pipe mounted on the left brick wall.' },
    { id: 'chef-headband', x: 288, y: 251, radius: 26, label: "Chef's Hachimaki Headband", clue: 'Notice what the smiling ramen chef wears around his forehead.' },
    { id: 'beckoning-cat', x: 454, y: 308, radius: 28, label: 'Lucky Cat Raised Paw', clue: 'Watch which paw the porcelain cat lifts beside the right pillar.' },
    { id: 'ramen-topping', x: 348, y: 329, radius: 26, label: 'Ramen Bowl Topping', clue: 'Look closely inside the freshly plated bowl on the counter.' },
    { id: 'puddle-glow', x: 112, y: 522, radius: 30, label: 'Cobblestone Puddle Reflection', clue: 'Study the rain puddle on the dark stones in the lower-left.' },
  ],
};
