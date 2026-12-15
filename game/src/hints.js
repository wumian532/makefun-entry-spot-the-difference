// Well-behaved Hint Radar & Synchronized Dual-Plate Magnifier Loupe:
// Hints narrow a search neighborhood with a gentle offset & clue text (never instantly spoiling
// the exact center), enforce a fair cooldown, and clear immediately once the target is spotted.

import { PLATE_SIZE } from './layout.js';

export const MAX_HINTS_PER_CASE = 3;
export const HINT_COOLDOWN_SEC = 10;

export function createHintSystem() {
  return {
    chargesLeft: MAX_HINTS_PER_CASE,
    cooldownLeft: 0,
    activeZone: null,
    loupeEnabled: false,
    loupeZoom: 2.2,
    loupeRadius: 64,
  };
}

export function resetHintsForCase(hints) {
  hints.chargesLeft = MAX_HINTS_PER_CASE;
  hints.cooldownLeft = 0;
  hints.activeZone = null;
}

export function chooseFairHintTarget(differences, foundIds) {
  const unfound = differences.filter((d) => !foundIds.has(d.id));
  if (unfound.length === 0) return null;
  // Prefer smaller-radius / subtler unfound differences first so hints help where most needed
  unfound.sort((a, b) => a.radius - b.radius);
  return unfound[0];
}

export function requestFairRegionHint(hints, differences, foundIds) {
  if (hints.activeZone && !foundIds.has(hints.activeZone.targetId)) {
    return { ok: false, reason: 'active', zone: hints.activeZone };
  }
  if (hints.chargesLeft <= 0) {
    return { ok: false, reason: 'empty', zone: null };
  }
  if (hints.cooldownLeft > 0) {
    return { ok: false, reason: 'cooldown', waitSec: Math.ceil(hints.cooldownLeft) };
  }
  const target = chooseFairHintTarget(differences, foundIds);
  if (!target) {
    return { ok: false, reason: 'complete', zone: null };
  }

  // Deterministic offset inside neighborhood so the search ring frames an area rather than dead-center
  const angle = ((target.x * 13 + target.y * 7) % 360) * (Math.PI / 180);
  const offsetDist = 18;
  const zoneX = Math.max(54, Math.min(PLATE_SIZE.width - 54, target.x + Math.cos(angle) * offsetDist));
  const zoneY = Math.max(54, Math.min(PLATE_SIZE.height - 54, target.y + Math.sin(angle) * offsetDist));

  hints.chargesLeft -= 1;
  hints.cooldownLeft = HINT_COOLDOWN_SEC;
  hints.activeZone = {
    targetId: target.id,
    x: zoneX,
    y: zoneY,
    radius: 56,
    clue: target.clue,
    age: 0,
  };
  return { ok: true, zone: hints.activeZone };
}

export function clearHintIfFound(hints, foundDiffId) {
  if (hints.activeZone && hints.activeZone.targetId === foundDiffId) {
    hints.activeZone = null;
  }
}

export function stepHintCooldown(hints, dt) {
  if (hints.cooldownLeft > 0) {
    hints.cooldownLeft = Math.max(0, hints.cooldownLeft - dt);
  }
  if (hints.activeZone) {
    hints.activeZone.age += dt;
  }
}

export function toggleMagnifierLoupe(hints) {
  hints.loupeEnabled = !hints.loupeEnabled;
  return hints.loupeEnabled;
}

export function computeLoupeSample(cursorX, cursorY, hints) {
  const halfSpan = hints.loupeRadius / hints.loupeZoom;
  const clampedX = Math.max(halfSpan, Math.min(PLATE_SIZE.width - halfSpan, cursorX));
  const clampedY = Math.max(halfSpan, Math.min(PLATE_SIZE.height - halfSpan, cursorY));
  return {
    sourceX: clampedX - halfSpan,
    sourceY: clampedY - halfSpan,
    sourceW: halfSpan * 2,
    sourceH: halfSpan * 2,
    lensRadius: hints.loupeRadius,
  };
}
