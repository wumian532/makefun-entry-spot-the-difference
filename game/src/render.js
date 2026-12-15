// Complete 1280x800 Detective Folio renderer: reactive time-pressure frame, header HUD with
// prominent remaining counter & pip tracker, side-by-side plates, synchronized markers,
// hint radar ring, 2.2x dual-plate optical loupe, discovery ledger, and case selector modals.

import { computeLoupeSample } from './hints.js';
import {
  ACTION_BUTTONS,
  FOLIO_THEME,
  FOOTER_BAR,
  HEADER_BAR,
  LEFT_PLATE,
  PLATE_SIZE,
  RIGHT_PLATE,
  TOP_BUTTONS,
  VIEWPORT,
} from './layout.js';
import { measureTimePressure } from './markers.js';
import { CASE_CATALOG, TOTAL_CATALOG_DIFFERENCES } from './scenes.js';
import {
  SCREEN_CASES,
  SCREEN_CLEARED,
  SCREEN_HUNT,
  SCREEN_TIMEOUT,
  countRemainingDifferences,
} from './state.js';

function formatClock(seconds) {
  const whole = Math.max(0, Math.ceil(seconds));
  const mins = Math.floor(whole / 60);
  const secs = whole % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function fillRoundedRect(ctx, x, y, w, h, r, fill, stroke = null, lineWidth = 1.5) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }
}

export function getCaseCardRect(index) {
  const col = index % 3;
  const row = Math.floor(index / 3);
  const cardW = 332;
  const cardH = 154;
  const startX = 122;
  const startY = 236;
  return {
    x: startX + col * (cardW + 20),
    y: startY + row * (cardH + 20),
    width: cardW,
    height: cardH,
  };
}

export function getOverlayActionRects(screen) {
  if (screen === SCREEN_CLEARED || screen === SCREEN_TIMEOUT) {
    return {
      primary: { x: 450, y: 492, width: 184, height: 50 },
      secondary: { x: 648, y: 492, width: 182, height: 50 },
    };
  }
  if (screen === SCREEN_CASES) {
    return {
      close: { x: 1036, y: 158, width: 122, height: 40 },
    };
  }
  return {};
}

export function createFolioRenderer(canvas) {
  const ctx = canvas.getContext('2d');
  const view = { scale: 1, x: 0, y: 0, fixedShot: false };

  function resize(forceFixed1280 = false) {
    if (forceFixed1280 || view.fixedShot) {
      view.fixedShot = true;
      canvas.width = VIEWPORT.width;
      canvas.height = VIEWPORT.height;
      view.scale = 1;
      view.x = 0;
      view.y = 0;
      return;
    }
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const width = Math.max(320, Math.round(window.innerWidth * dpr));
    const height = Math.max(240, Math.round(window.innerHeight * dpr));
    canvas.width = width;
    canvas.height = height;
    view.scale = Math.min(width / VIEWPORT.width, height / VIEWPORT.height);
    view.x = (width - VIEWPORT.width * view.scale) * 0.5;
    view.y = (height - VIEWPORT.height * view.scale) * 0.5;
  }

  function drawTimePressureBackdrop(pressure) {
    const bgGrad = ctx.createLinearGradient(0, 0, 0, VIEWPORT.height);
    bgGrad.addColorStop(0, '#161a28');
    bgGrad.addColorStop(1, '#0e111a');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, VIEWPORT.width, VIEWPORT.height);

    // Visceral frame-edge tension glow when chronometer enters final 40 seconds
    if (pressure.urgency > 0) {
      const alpha = (0.12 + pressure.pulse * 0.24).toFixed(3);
      const glowColor = pressure.ratio < 0.16 ? `rgba(233, 83, 72, ${alpha})` : `rgba(247, 159, 56, ${alpha})`;
      ctx.save();
      ctx.strokeStyle = glowColor;
      ctx.lineWidth = 14;
      ctx.strokeRect(7, 7, VIEWPORT.width - 14, VIEWPORT.height - 14);
      ctx.restore();
    }

    // Subtle brass folio border hairline
    ctx.strokeStyle = pressure.urgency > 0.35 ? pressure.accentColor : 'rgba(227, 181, 86, 0.28)';
    ctx.lineWidth = 2;
    ctx.strokeRect(6, 6, VIEWPORT.width - 12, VIEWPORT.height - 12);
  }

  function drawHeaderHud(state, pressure, audioMuted) {
    fillRoundedRect(
      ctx,
      HEADER_BAR.x,
      HEADER_BAR.y,
      HEADER_BAR.width,
      HEADER_BAR.height,
      10,
      FOLIO_THEME.panelBg,
      FOLIO_THEME.panelBorder,
      1.6
    );

    // Left: Folio Title & Active Case Name
    ctx.fillStyle = FOLIO_THEME.brass;
    ctx.font = `700 11px ${FOLIO_THEME.fontUi}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(
      `DOUBLE PLATE · CASE 0${state.currentCase.number}/0${CASE_CATALOG.length} · ${state.currentCase.tier}`,
      34,
      21
    );

    ctx.fillStyle = FOLIO_THEME.ivory;
    ctx.font = `700 22px ${FOLIO_THEME.fontDisplay}`;
    ctx.fillText(state.currentCase.title, 34, 38);

    // Center-Left: Unmistakable REMAINING & FOUND Counter Card
    const total = state.currentCase.differences.length;
    const found = state.foundIds.size;
    const remaining = countRemainingDifferences(state);

    fillRoundedRect(ctx, 366, 19, 356, 56, 8, '#151926', 'rgba(227, 181, 86, 0.45)', 1.5);

    // High-contrast REMAINING pill
    const remBg = remaining === 0 ? '#1e6e50' : '#d97b24';
    fillRoundedRect(ctx, 376, 26, 152, 42, 6, remBg, '#ffd98a', 1.4);
    ctx.fillStyle = '#ffffff';
    ctx.font = `800 18px ${FOLIO_THEME.fontUi}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(remaining === 0 ? 'ALL FOUND!' : `${remaining} REMAINING`, 452, 47);

    // FOUND X / N + visual pip row
    ctx.fillStyle = FOLIO_THEME.ivory;
    ctx.font = `700 13px ${FOLIO_THEME.fontUi}`;
    ctx.textAlign = 'left';
    ctx.fillText(`FOUND ${found} / ${total}`, 540, 34);

    const pipGap = Math.min(17, Math.floor(168 / total));
    for (let i = 0; i < total; i += 1) {
      const px = 545 + i * pipGap;
      const py = 56;
      const isDone = i < found;
      ctx.beginPath();
      ctx.arc(px, py, 5.5, 0, Math.PI * 2);
      ctx.fillStyle = isDone ? FOLIO_THEME.emerald : '#262e45';
      ctx.fill();
      ctx.strokeStyle = isDone ? '#a8ffda' : '#68759c';
      ctx.lineWidth = 1.4;
      ctx.stroke();
    }

    // Center-Right: Chronometer & Time-Pressure Gauge + Score/Streak
    fillRoundedRect(ctx, 734, 19, 286, 56, 8, '#151926', FOLIO_THEME.panelBorder, 1.4);
    ctx.textAlign = 'left';
    ctx.fillStyle = state.timedMode ? pressure.accentColor : '#7dc4ff';
    ctx.font = `700 22px ${FOLIO_THEME.fontMono}`;
    const timerText = state.timedMode ? formatClock(state.remainingSec) : 'RELAXED';
    ctx.fillText(timerText, 746, 36);

    // Depleting Chronometer Pressure Bar
    fillRoundedRect(ctx, 746, 54, 132, 9, 4.5, '#262d42');
    if (state.timedMode) {
      const barW = Math.max(4, 132 * pressure.ratio);
      fillRoundedRect(ctx, 746, 54, barW, 9, 4.5, pressure.accentColor);
    } else {
      fillRoundedRect(ctx, 746, 54, 132, 9, 4.5, '#4c8eda');
    }

    // Score, Streak & Total Campaign Finds
    ctx.textAlign = 'right';
    ctx.fillStyle = FOLIO_THEME.brassBright;
    ctx.font = `700 14px ${FOLIO_THEME.fontUi}`;
    ctx.fillText(`${state.score.toLocaleString('en-US')} PTS`, 1008, 34);
    ctx.fillStyle = state.streak >= 2 ? '#5df0b5' : FOLIO_THEME.mutedText;
    ctx.font = `700 11.5px ${FOLIO_THEME.fontUi}`;
    const streakLabel = state.streak >= 2 ? `${state.streak}x STREAK` : `RUN FINDS: ${state.runFindsTotal}`;
    ctx.fillText(streakLabel, 1008, 55);

    // Top-Right Quick Mode/Audio/Cases Toggle Pills
    for (const btn of TOP_BUTTONS) {
      let label = btn.label;
      let active = false;
      if (btn.id === 'mode') {
        label = state.timedMode ? 'TIMED' : 'RELAX';
        active = state.timedMode;
      } else if (btn.id === 'sound') {
        label = audioMuted ? 'MUTED' : 'SOUND';
        active = !audioMuted;
      } else if (btn.id === 'cases') {
        active = state.screen === SCREEN_CASES;
      }
      fillRoundedRect(
        ctx,
        btn.x,
        btn.y + 8,
        btn.width,
        btn.height,
        6,
        active ? '#2b3652' : '#181e2e',
        active ? FOLIO_THEME.brass : '#4a5578',
        1.4
      );
      ctx.fillStyle = FOLIO_THEME.ivory;
      ctx.font = `700 11px ${FOLIO_THEME.fontUi}`;
      ctx.textAlign = 'center';
      ctx.fillText(`[${btn.hotkey}] ${label}`, btn.x + btn.width / 2, btn.y + 8 + btn.height / 2 + 0.5);
    }

    // Full-header bottom time-pressure rail
    if (state.timedMode) {
      fillRoundedRect(ctx, HEADER_BAR.x + 8, HEADER_BAR.y + HEADER_BAR.height - 4, (HEADER_BAR.width - 16) * pressure.ratio, 3, 1.5, pressure.accentColor);
    }
  }

  function drawSinglePlate(plateRect, sourceCanvas, state, markers, hints) {
    const shakeX = markers.shakeTimer > 0 ? Math.sin(markers.pulseClock * 58) * 3.5 : 0;

    ctx.save();
    ctx.translate(shakeX, 0);

    // Museum cream mat frame around each 596x580 plate
    fillRoundedRect(
      ctx,
      plateRect.x - 7,
      plateRect.y - 7,
      plateRect.width + 14,
      plateRect.height + 14,
      8,
      FOLIO_THEME.matCream,
      FOLIO_THEME.brassDeep,
      2
    );

    // Blit cached offscreen illustrated scene
    ctx.save();
    ctx.beginPath();
    ctx.rect(plateRect.x, plateRect.y, plateRect.width, plateRect.height);
    ctx.clip();
    ctx.drawImage(
      sourceCanvas,
      0,
      0,
      sourceCanvas.width,
      sourceCanvas.height,
      plateRect.x,
      plateRect.y,
      plateRect.width,
      plateRect.height
    );

    // Hint Radar pulsing search ring (narrows neighborhood cleanly on BOTH plates)
    if (hints.activeZone) {
      const hz = hints.activeZone;
      const hx = plateRect.x + hz.x;
      const hy = plateRect.y + hz.y;
      const pulseR = hz.radius + Math.sin(markers.pulseClock * 4.2) * 4.5;

      const radGrad = ctx.createRadialGradient(hx, hy, 6, hx, hy, pulseR);
      radGrad.addColorStop(0, 'rgba(255, 198, 88, 0.26)');
      radGrad.addColorStop(1, 'rgba(255, 198, 88, 0.02)');
      ctx.fillStyle = radGrad;
      ctx.beginPath();
      ctx.arc(hx, hy, pulseR, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.translate(hx, hy);
      ctx.rotate(markers.pulseClock * 0.65);
      ctx.setLineDash([9, 7]);
      ctx.lineWidth = 3;
      ctx.strokeStyle = '#ffb838';
      ctx.beginPath();
      ctx.arc(0, 0, pulseR, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Satisfying Dual-Ring Inspector Discovery Stamps on BOTH plates
    for (const stamp of markers.stamps) {
      const sx = plateRect.x + stamp.x;
      const sy = plateRect.y + stamp.y;
      const popScale = stamp.age < 0.22 ? 0.72 + (stamp.age / 0.22) * 0.36 : 1;
      const r = Math.max(24, stamp.radius) * popScale;

      // Expanding discovery shockwave ring
      if (stamp.age < 0.65) {
        const waveProgress = stamp.age / 0.65;
        ctx.beginPath();
        ctx.arc(sx, sy, r + waveProgress * 24, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 220, 120, ${(1 - waveProgress) * 0.85})`;
        ctx.lineWidth = 2.6;
        ctx.stroke();
      }

      // High-contrast dark halo + bright emerald-gold double circle
      ctx.beginPath();
      ctx.arc(sx, sy, r + 1.5, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(15, 20, 28, 0.88)';
      ctx.lineWidth = 6.2;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(sx, sy, r + 1.5, 0, Math.PI * 2);
      ctx.strokeStyle = '#38e29d';
      ctx.lineWidth = 3.4;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(sx, sy, r - 3.5, 0, Math.PI * 2);
      ctx.strokeStyle = '#ffe184';
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Numbered badge pill (#1, #2, ...) anchored to upper-right of marker ring
      const bx = Math.min(plateRect.x + plateRect.width - 16, sx + r * 0.72);
      const by = Math.max(plateRect.y + 16, sy - r * 0.72);
      fillRoundedRect(ctx, bx - 13, by - 10, 26, 20, 10, '#16222f', '#ffe184', 1.6);
      ctx.fillStyle = '#ffe184';
      ctx.font = `800 11px ${FOLIO_THEME.fontUi}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`#${stamp.order}`, bx, by + 0.5);
    }

    // Sparkle burst particles on both plates
    for (const p of markers.particles) {
      const alpha = Math.max(0, 1 - p.age / p.life);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = alpha;
      ctx.beginPath();
      ctx.arc(plateRect.x + p.x, plateRect.y + p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    // Misclick red X-ripple on the clicked plate
    for (const rip of markers.ripples) {
      if (rip.plateIndex !== plateRect.index) continue;
      const progress = rip.age / rip.life;
      const rx = plateRect.x + rip.x;
      const ry = plateRect.y + rip.y;
      ctx.save();
      ctx.globalAlpha = 1 - progress;
      ctx.strokeStyle = '#ff594f';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(rx, ry, 10 + progress * 20, 0, Math.PI * 2);
      ctx.stroke();
      const cross = 8;
      ctx.beginPath();
      ctx.moveTo(rx - cross, ry - cross);
      ctx.lineTo(rx + cross, ry + cross);
      ctx.moveTo(rx + cross, ry - cross);
      ctx.lineTo(rx - cross, ry + cross);
      ctx.stroke();
      ctx.restore();
    }

    // Optional 2.2x Synchronized Optical Magnifier Loupe on BOTH plates
    if (hints.loupeEnabled && state.cursor.visible) {
      const sample = computeLoupeSample(state.cursor.x, state.cursor.y, hints);
      const lx = Math.max(plateRect.x + 68, Math.min(plateRect.x + plateRect.width - 68, plateRect.x + state.cursor.x));
      const ly = Math.max(plateRect.y + 68, Math.min(plateRect.y + plateRect.height - 68, plateRect.y + state.cursor.y));
      const scaleRatio = sourceCanvas.width / PLATE_SIZE.width;

      ctx.save();
      ctx.beginPath();
      ctx.arc(lx, ly, sample.lensRadius, 0, Math.PI * 2);
      ctx.clip();
      ctx.drawImage(
        sourceCanvas,
        sample.sourceX * scaleRatio,
        sample.sourceY * scaleRatio,
        sample.sourceW * scaleRatio,
        sample.sourceH * scaleRatio,
        lx - sample.lensRadius,
        ly - sample.lensRadius,
        sample.lensRadius * 2,
        sample.lensRadius * 2
      );
      // Subtle glass reflection highlight
      const sheen = ctx.createLinearGradient(lx - 50, ly - 50, lx + 50, ly + 50);
      sheen.addColorStop(0, 'rgba(255, 255, 255, 0.22)');
      sheen.addColorStop(0.45, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = sheen;
      ctx.fillRect(lx - sample.lensRadius, ly - sample.lensRadius, sample.lensRadius * 2, sample.lensRadius * 2);
      ctx.restore();

      // Brass optical loupe rim
      ctx.beginPath();
      ctx.arc(lx, ly, sample.lensRadius, 0, Math.PI * 2);
      ctx.strokeStyle = '#1b1612';
      ctx.lineWidth = 7;
      ctx.stroke();
      ctx.strokeStyle = '#f0c35e';
      ctx.lineWidth = 3.6;
      ctx.stroke();
    }

    // Synchronized Dual-Plate Inspector Reticle
    if (state.cursor.visible && state.screen === SCREEN_HUNT) {
      const cx = plateRect.x + state.cursor.x;
      const cy = plateRect.y + state.cursor.y;
      const isPrimary = state.cursor.activePlate === plateRect.index;
      ctx.save();
      ctx.strokeStyle = isPrimary ? 'rgba(255, 230, 140, 0.92)' : 'rgba(255, 230, 140, 0.65)';
      ctx.lineWidth = isPrimary ? 2 : 1.5;
      ctx.beginPath();
      ctx.arc(cx, cy, 11, 0, Math.PI * 2);
      ctx.moveTo(cx - 16, cy);
      ctx.lineTo(cx - 6, cy);
      ctx.moveTo(cx + 6, cy);
      ctx.lineTo(cx + 16, cy);
      ctx.moveTo(cx, cy - 16);
      ctx.lineTo(cx, cy - 6);
      ctx.moveTo(cx, cy + 6);
      ctx.lineTo(cx, cy + 16);
      ctx.stroke();
      ctx.restore();
    }

    ctx.restore(); // end plate clip

    // Inner hairline ink border & Plate Header Caption Tag
    ctx.strokeStyle = '#241e1c';
    ctx.lineWidth = 1.6;
    ctx.strokeRect(plateRect.x, plateRect.y, plateRect.width, plateRect.height);

    fillRoundedRect(ctx, plateRect.x + 12, plateRect.y - 13, 212, 20, 4, '#1b2131', FOLIO_THEME.brassDeep, 1.3);
    ctx.fillStyle = FOLIO_THEME.brassBright;
    ctx.font = `700 10.5px ${FOLIO_THEME.fontUi}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(plateRect.title, plateRect.x + 20, plateRect.y - 3);

    ctx.restore();
  }

  function drawCenterSpine(state) {
    const cx = VIEWPORT.width * 0.5;
    ctx.strokeStyle = 'rgba(227, 181, 86, 0.35)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(cx, LEFT_PLATE.y + 12);
    ctx.lineTo(cx, LEFT_PLATE.y + LEFT_PLATE.height - 12);
    ctx.stroke();

    const rem = countRemainingDifferences(state);
    fillRoundedRect(ctx, cx - 16, 366, 32, 44, 12, '#1c2233', FOLIO_THEME.brass, 1.6);
    ctx.fillStyle = FOLIO_THEME.brassBright;
    ctx.font = `800 13px ${FOLIO_THEME.fontUi}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${rem}`, cx, 382);
    ctx.fillStyle = FOLIO_THEME.mutedText;
    ctx.font = `700 8px ${FOLIO_THEME.fontUi}`;
    ctx.fillText('LEFT', cx, 398);
  }

  function drawFooterDeskBar(state, markers, hints) {
    fillRoundedRect(
      ctx,
      FOOTER_BAR.x,
      FOOTER_BAR.y,
      FOOTER_BAR.width,
      FOOTER_BAR.height,
      10,
      FOLIO_THEME.panelBg,
      FOLIO_THEME.panelBorder,
      1.6
    );

    // Upper-left footer line: Active Callout Toast OR Hint Clue OR Controls Prompt
    let headline = 'Click any discrepancy on either plate · Arrow/WASD + Space for precision keyboard play';
    let subline = '';
    let badgeColor = '#2a334b';
    let borderColor = '#49567a';

    if (markers.toast) {
      headline = markers.toast.title;
      subline = markers.toast.subtitle;
      if (markers.toast.kind === 'found') {
        badgeColor = 'rgba(47, 196, 139, 0.18)';
        borderColor = FOLIO_THEME.emerald;
      } else if (markers.toast.kind === 'miss') {
        badgeColor = 'rgba(233, 83, 72, 0.2)';
        borderColor = FOLIO_THEME.vermilion;
      } else {
        badgeColor = 'rgba(247, 159, 56, 0.18)';
        borderColor = FOLIO_THEME.amber;
      }
    } else if (hints.activeZone) {
      headline = `HINT RADAR: ${hints.activeZone.clue}`;
      subline = 'Amber ring on Plates A & B';
      badgeColor = 'rgba(247, 159, 56, 0.18)';
      borderColor = FOLIO_THEME.amber;
    }

    fillRoundedRect(ctx, 30, 704, 808, 36, 6, badgeColor, borderColor, 1.3);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = FOLIO_THEME.ivory;
    ctx.font = `700 12.5px ${FOLIO_THEME.fontUi}`;
    ctx.fillText(headline, 42, 722, subline ? 560 : 784);
    if (subline) {
      ctx.textAlign = 'right';
      ctx.fillStyle = FOLIO_THEME.brassBright;
      ctx.font = `600 11.5px ${FOLIO_THEME.fontUi}`;
      ctx.fillText(subline, 826, 722, 210);
    }

    // Lower-left footer row: Discovery Ledger Tags (#1 .. #N)
    const total = state.currentCase.differences.length;
    const recentFound = state.foundOrder.slice(-3);
    let cursorX = 30;
    ctx.textAlign = 'left';
    ctx.fillStyle = FOLIO_THEME.mutedText;
    ctx.font = `700 11px ${FOLIO_THEME.fontUi}`;
    ctx.fillText('LEDGER:', cursorX, 762);
    cursorX += 58;

    for (let i = 0; i < recentFound.length; i += 1) {
      const item = recentFound[i];
      const orderNum = state.foundOrder.indexOf(item) + 1;
      const text = `#${orderNum} ${item.label}`;
      ctx.font = `700 11px ${FOLIO_THEME.fontUi}`;
      const pillW = Math.min(206, Math.ceil(ctx.measureText(text).width) + 20);
      if (cursorX + pillW > 690) break;
      fillRoundedRect(ctx, cursorX, 748, pillW, 26, 5, 'rgba(47, 196, 139, 0.16)', 'rgba(47, 196, 139, 0.6)', 1.2);
      ctx.fillStyle = '#9effd6';
      ctx.fillText(text, cursorX + 10, 761.5);
      cursorX += pillW + 8;
    }

    const unfoundLeft = total - state.foundOrder.length;
    if (unfoundLeft > 0 && cursorX < 820) {
      const slotText = `+ ${unfoundLeft} UNFOUND`;
      const pillW = Math.ceil(ctx.measureText(slotText).width) + 20;
      fillRoundedRect(ctx, cursorX, 748, pillW, 26, 5, '#161b29', '#3e4866', 1.1);
      ctx.fillStyle = FOLIO_THEME.mutedText;
      ctx.fillText(slotText, cursorX + 10, 761.5);
    }

    // Right Footer Interactive Action Buttons: [H] HINT RADAR, [Z] 2.2x LOUPE, [N] NEXT CASE
    for (const btn of ACTION_BUTTONS) {
      let topLine = `[${btn.hotkey}] ${btn.label}`;
      let subText = '';
      let fill = '#1a2133';
      let stroke = '#4e5b80';

      if (btn.id === 'hint') {
        if (hints.activeZone) {
          fill = '#3b2d18';
          stroke = FOLIO_THEME.amber;
          subText = 'ZONE ACTIVE';
        } else if (hints.chargesLeft <= 0) {
          subText = '0 LEFT';
          stroke = '#363d52';
        } else if (hints.cooldownLeft > 0) {
          subText = `WAIT ${Math.ceil(hints.cooldownLeft)}s (${hints.chargesLeft} LEFT)`;
          stroke = '#6c5a38';
        } else {
          fill = '#28324c';
          stroke = FOLIO_THEME.brass;
          subText = `${hints.chargesLeft} CHARGES READY`;
        }
      } else if (btn.id === 'loupe') {
        if (hints.loupeEnabled) {
          fill = '#233f3b';
          stroke = FOLIO_THEME.emerald;
          subText = 'LENS ACTIVE';
        } else {
          subText = 'DUAL ZOOM';
        }
      } else if (btn.id === 'next') {
        subText = `CASE 0${((state.caseIndex + 1) % CASE_CATALOG.length) + 1}`;
      }

      fillRoundedRect(ctx, btn.x, btn.y, btn.width, btn.height, 8, fill, stroke, 1.6);
      ctx.textAlign = 'center';
      ctx.fillStyle = FOLIO_THEME.ivory;
      ctx.font = `800 12px ${FOLIO_THEME.fontUi}`;
      ctx.fillText(topLine, btn.x + btn.width / 2, btn.y + 24);
      ctx.fillStyle = FOLIO_THEME.brassBright;
      ctx.font = `700 10px ${FOLIO_THEME.fontUi}`;
      ctx.fillText(subText, btn.x + btn.width / 2, btn.y + 44);
    }
  }

  function drawResultModal(state) {
    ctx.fillStyle = 'rgba(10, 13, 22, 0.76)';
    ctx.fillRect(0, 0, VIEWPORT.width, VIEWPORT.height);

    const cleared = state.screen === SCREEN_CLEARED;
    fillRoundedRect(ctx, 370, 204, 540, 366, 14, '#1c2234', cleared ? FOLIO_THEME.brass : FOLIO_THEME.vermilion, 2.4);

    ctx.textAlign = 'center';
    ctx.fillStyle = cleared ? FOLIO_THEME.brassBright : '#ff8b82';
    ctx.font = `700 13px ${FOLIO_THEME.fontUi}`;
    ctx.fillText(cleared ? `CASE 0${state.currentCase.number} ARCHIVE VERIFIED` : 'CHRONOMETER EXPIRED', 640, 242);

    ctx.fillStyle = FOLIO_THEME.ivory;
    ctx.font = `700 32px ${FOLIO_THEME.fontDisplay}`;
    ctx.fillText(cleared ? 'Every Discrepancy Spotted!' : 'Time Ran Out on the Hunt', 640, 282);

    if (cleared) {
      const stars = state.records[state.currentCase.id]?.stars ?? 3;
      const starGlyphs = '★'.repeat(stars) + '☆'.repeat(3 - stars);
      ctx.fillStyle = '#ffd666';
      ctx.font = '32px serif';
      ctx.fillText(starGlyphs, 640, 330);
    }

    const stats = [
      `Found: ${state.foundIds.size} / ${state.currentCase.differences.length} differences`,
      `Misclicks: ${state.misclicks}   ·   Hints Used: ${state.hintsUsed}`,
      `Total Run Score: ${state.score.toLocaleString('en-US')} pts   ·   Cumulative Run Finds: ${state.runFindsTotal}`,
    ];
    ctx.fillStyle = FOLIO_THEME.mutedText;
    ctx.font = `600 15px ${FOLIO_THEME.fontUi}`;
    stats.forEach((line, idx) => {
      ctx.fillText(line, 640, 378 + idx * 30);
    });

    const rects = getOverlayActionRects(state.screen);
    fillRoundedRect(ctx, rects.primary.x, rects.primary.y, rects.primary.width, rects.primary.height, 8, '#2b6e53', '#6df2bc', 1.8);
    ctx.fillStyle = '#ffffff';
    ctx.font = `800 14px ${FOLIO_THEME.fontUi}`;
    ctx.fillText(cleared ? '[N / Space] NEXT CASE' : '[R / Space] RETRY CASE', rects.primary.x + rects.primary.width / 2, rects.primary.y + 26);

    fillRoundedRect(ctx, rects.secondary.x, rects.secondary.y, rects.secondary.width, rects.secondary.height, 8, '#26304a', FOLIO_THEME.brass, 1.6);
    ctx.fillStyle = FOLIO_THEME.ivory;
    ctx.fillText('[C] CASE DOSSIER', rects.secondary.x + rects.secondary.width / 2, rects.secondary.y + 26);
  }

  function drawCasesSelectorModal(state) {
    ctx.fillStyle = 'rgba(10, 13, 22, 0.84)';
    ctx.fillRect(0, 0, VIEWPORT.width, VIEWPORT.height);

    fillRoundedRect(ctx, 92, 138, 1096, 524, 14, '#1a2032', FOLIO_THEME.brass, 2.2);

    ctx.textAlign = 'left';
    ctx.fillStyle = FOLIO_THEME.brassBright;
    ctx.font = `700 12px ${FOLIO_THEME.fontUi}`;
    ctx.fillText(`DETECTIVE FIELD DOSSIER · 6 ESCALATING SETS · ${TOTAL_CATALOG_DIFFERENCES} HANDCRAFTED DIFFERENCES`, 124, 168);

    ctx.fillStyle = FOLIO_THEME.ivory;
    ctx.font = `700 28px ${FOLIO_THEME.fontDisplay}`;
    ctx.fillText('Select an Illustrated Plate Set to Inspect', 124, 198);

    const rects = getOverlayActionRects(SCREEN_CASES);
    fillRoundedRect(ctx, rects.close.x, rects.close.y, rects.close.width, rects.close.height, 8, '#28324c', FOLIO_THEME.brass, 1.5);
    ctx.textAlign = 'center';
    ctx.fillStyle = FOLIO_THEME.ivory;
    ctx.font = `700 13px ${FOLIO_THEME.fontUi}`;
    ctx.fillText('[Esc] RESUME', rects.close.x + rects.close.width / 2, rects.close.y + 21);

    CASE_CATALOG.forEach((item, index) => {
      const card = getCaseCardRect(index);
      const isCurrent = index === state.caseIndex;
      const rec = state.records[item.id];
      fillRoundedRect(
        ctx,
        card.x,
        card.y,
        card.width,
        card.height,
        10,
        isCurrent ? '#283350' : '#151a28',
        isCurrent ? FOLIO_THEME.brassBright : '#3f4b6e',
        isCurrent ? 2.2 : 1.4
      );

      ctx.textAlign = 'left';
      ctx.fillStyle = FOLIO_THEME.brass;
      ctx.font = `700 11px ${FOLIO_THEME.fontUi}`;
      ctx.fillText(`[${index + 1}] CASE 0${item.number} · ${item.tier}`, card.x + 18, card.y + 26);

      ctx.fillStyle = FOLIO_THEME.ivory;
      ctx.font = `700 20px ${FOLIO_THEME.fontDisplay}`;
      ctx.fillText(item.title, card.x + 18, card.y + 56);

      ctx.fillStyle = '#8fe8c2';
      ctx.font = `700 13px ${FOLIO_THEME.fontUi}`;
      ctx.fillText(`${item.differences.length} Hidden Differences · ${item.timeLimitSec}s Limit`, card.x + 18, card.y + 92);

      const stars = rec?.stars ?? 0;
      ctx.fillStyle = stars > 0 ? '#ffd666' : '#566180';
      ctx.font = `700 15px ${FOLIO_THEME.fontUi}`;
      ctx.fillText(
        stars > 0 ? `${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}  Cleared (${rec.bestTimeSec}s)` : '☆☆☆  Unverified Plate',
        card.x + 18,
        card.y + 126
      );
    });

    ctx.textAlign = 'center';
    ctx.fillStyle = FOLIO_THEME.mutedText;
    ctx.font = `600 13px ${FOLIO_THEME.fontUi}`;
    ctx.fillText('Click any case card or press keys [1]–[6] to jump directly · Press [T] anytime for Relaxed untimed study', 640, 628);
  }

  function renderFrame(state, plateCache, markers, hints, audioMuted) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = '#0b0d14';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.save();
    ctx.setTransform(view.scale, 0, 0, view.scale, view.x, view.y);

    const pressure = measureTimePressure(
      state.remainingSec,
      state.currentCase.timeLimitSec,
      state.timedMode,
      markers.pulseClock
    );

    drawTimePressureBackdrop(pressure);
    drawHeaderHud(state, pressure, audioMuted);
    drawSinglePlate(LEFT_PLATE, plateCache.leftCanvas, state, markers, hints);
    drawSinglePlate(RIGHT_PLATE, plateCache.rightCanvas, state, markers, hints);
    drawCenterSpine(state);
    drawFooterDeskBar(state, markers, hints);

    if (state.screen === SCREEN_CLEARED || state.screen === SCREEN_TIMEOUT) {
      drawResultModal(state);
    } else if (state.screen === SCREEN_CASES) {
      drawCasesSelectorModal(state);
    }

    ctx.restore();
  }

  resize(false);
  window.addEventListener('resize', () => resize(false));

  return {
    resize,
    getTransform: () => view,
    renderFrame,
  };
}
