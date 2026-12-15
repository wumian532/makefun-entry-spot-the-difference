// Scene registry, hitbox separation verifier, and offscreen dual-plate canvas cache
// so 60 FPS gameplay blits high-detail illustrated plates in O(1) per frame.

import { PLATE_SIZE } from './layout.js';
import { CLOCKMAKER_CASE, HARBOR_PIER_CASE, RAMEN_ALLEY_CASE } from './scenes-early.js';
import { BATHYSPHERE_CASE, CONSERVATORY_CASE, ORRERY_DOME_CASE } from './scenes-late.js';

export const CASE_CATALOG = [
  CLOCKMAKER_CASE,
  HARBOR_PIER_CASE,
  RAMEN_ALLEY_CASE,
  CONSERVATORY_CASE,
  BATHYSPHERE_CASE,
  ORRERY_DOME_CASE,
];

export const TOTAL_CATALOG_DIFFERENCES = CASE_CATALOG.reduce(
  (sum, item) => sum + item.differences.length,
  0
);

export function verifyNonOverlappingDifferences(catalog = CASE_CATALOG) {
  const issues = [];
  for (const scene of catalog) {
    const diffs = scene.differences;
    for (let i = 0; i < diffs.length; i += 1) {
      for (let j = i + 1; j < diffs.length; j += 1) {
        const a = diffs[i];
        const b = diffs[j];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        const minAllowed = a.radius + b.radius + 4;
        if (dist < minAllowed) {
          issues.push(`${scene.id}: ${a.id} and ${b.id} are ${dist.toFixed(1)}px apart (< ${minAllowed}px)`);
        }
      }
    }
  }
  return issues;
}

export function bakeDualPlatesCache(scene, pixelRatio = 1) {
  const scale = Math.min(2, Math.max(1, pixelRatio));
  const createPlateSurface = (variant) => {
    const offscreen = document.createElement('canvas');
    offscreen.width = Math.round(PLATE_SIZE.width * scale);
    offscreen.height = Math.round(PLATE_SIZE.height * scale);
    const ctx = offscreen.getContext('2d');
    ctx.save();
    ctx.scale(scale, scale);
    scene.painter(ctx, variant);
    ctx.restore();
    return offscreen;
  };

  return {
    caseId: scene.id,
    leftCanvas: createPlateSurface(0),
    rightCanvas: createPlateSurface(1),
  };
}
