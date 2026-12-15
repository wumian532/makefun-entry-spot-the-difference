// Deterministic in-engine gameplay staging for ?shot=cover|hint|master|cases so real browser
// renders show authentic side-by-side plates, found stamps, unfound clues, hint radar, and tension.

import { requestFairRegionHint, resetHintsForCase } from './hints.js';
import { resetMarkersForCase, stepMarkerAnimations, triggerDiscoveryMark } from './markers.js';
import {
  SCREEN_CASES,
  inspectAtPlatePoint,
  loadCaseIntoState,
} from './state.js';

export function stageScreenshotFrame(shotName, state, markers, hints) {
  resetMarkersForCase(markers);
  resetHintsForCase(hints);
  hints.loupeEnabled = false;

  if (shotName === 'hint') {
    // Case 03: Lantern Ramen Alley — 4 of 8 found, 4 remaining, active Hint Radar + 2.2x Loupe + 22s urgent timer!
    loadCaseIntoState(state, 2, false);
    state.runFindsTotal = 11;
    state.score = 1840;
    const indicesToFind = [0, 1, 4, 6];
    for (const idx of indicesToFind) {
      const diff = state.currentCase.differences[idx];
      const res = inspectAtPlatePoint(state, 1, diff.x, diff.y);
      triggerDiscoveryMark(markers, diff, res.orderNumber, res.pointsEarned, state.streak);
      stepMarkerAnimations(markers, 0.8);
    }
    requestFairRegionHint(hints, state.currentCase.differences, state.foundIds);
    state.hintsUsed = 1;
    hints.loupeEnabled = true;
    state.cursor.x = 454;
    state.cursor.y = 308;
    state.remainingSec = 23.4;
    markers.toast = null;
    stepMarkerAnimations(markers, 0.35);
    return;
  }

  if (shotName === 'master') {
    // Case 05: Abyssal Bathysphere Bridge (Tier V · 10 differences) — 6 found, 4 remaining, 20 cumulative finds!
    loadCaseIntoState(state, 4, false);
    state.runFindsTotal = 14;
    state.score = 3120;
    const indicesToFind = [0, 1, 3, 4, 7, 8];
    for (const idx of indicesToFind) {
      const diff = state.currentCase.differences[idx];
      const res = inspectAtPlatePoint(state, 0, diff.x, diff.y);
      triggerDiscoveryMark(markers, diff, res.orderNumber, res.pointsEarned, state.streak);
      if (idx !== 8) stepMarkerAnimations(markers, 0.9);
    }
    state.cursor.x = 358;
    state.cursor.y = 492;
    state.remainingSec = 36.2;
    stepMarkerAnimations(markers, 0.34);
    return;
  }

  if (shotName === 'cases') {
    // Case 04 Conservatory backdrop + 6-Set Escalating Detective Dossier overlay
    loadCaseIntoState(state, 3, false);
    state.records = {
      'clockmaker-attic': { stars: 3, bestTimeSec: 48 },
      'foghorn-harbor': { stars: 3, bestTimeSec: 61 },
      'lantern-ramen-alley': { stars: 2, bestTimeSec: 74 },
    };
    state.runFindsTotal = 23;
    state.score = 4680;
    state.screen = SCREEN_CASES;
    return;
  }

  // Default ('cover'): Case 01 The Clockmaker's Attic — 3 of 7 found, 4 remaining, crisp halo burst on #3!
  loadCaseIntoState(state, 0, false);
  const coverFinds = [0, 4, 5];
  for (let i = 0; i < coverFinds.length; i += 1) {
    const diff = state.currentCase.differences[coverFinds[i]];
    const res = inspectAtPlatePoint(state, 1, diff.x, diff.y);
    triggerDiscoveryMark(markers, diff, res.orderNumber, res.pointsEarned, state.streak);
    if (i < coverFinds.length - 1) {
      stepMarkerAnimations(markers, 0.9);
    }
  }
  state.cursor.x = 398;
  state.cursor.y = 117;
  state.remainingSec = 78.0;
  stepMarkerAnimations(markers, 0.32);
}
