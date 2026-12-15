// Core Spot-the-Difference rules: case loading, dual-plate hit-testing, combo streak scoring,
// misclick chronometer penalty, cumulative run finds across sets, and 3-star evaluation.

import { PLATE_SIZE } from './layout.js';
import { CASE_CATALOG } from './scenes.js';

export const MISCLICK_PENALTY_SEC = 5;
export const SCREEN_HUNT = 'hunt';
export const SCREEN_CLEARED = 'cleared';
export const SCREEN_TIMEOUT = 'timeout';
export const SCREEN_CASES = 'cases';

export function createDetectiveState(savedRecords = {}) {
  return {
    caseIndex: 0,
    currentCase: CASE_CATALOG[0],
    screen: SCREEN_HUNT,
    timedMode: true,
    remainingSec: CASE_CATALOG[0].timeLimitSec,
    elapsedSec: 0,
    foundIds: new Set(),
    foundOrder: [],
    misclicks: 0,
    hintsUsed: 0,
    streak: 0,
    bestStreak: 0,
    score: 0,
    runFindsTotal: 0,
    cursor: {
      x: PLATE_SIZE.width * 0.5,
      y: PLATE_SIZE.height * 0.5,
      activePlate: 1,
      visible: true,
    },
    records: { ...savedRecords },
    lastTickSecond: -1,
  };
}

export function loadCaseIntoState(state, caseIndex, keepRunTotals = true) {
  const safeIndex = ((caseIndex % CASE_CATALOG.length) + CASE_CATALOG.length) % CASE_CATALOG.length;
  const targetCase = CASE_CATALOG[safeIndex];
  state.caseIndex = safeIndex;
  state.currentCase = targetCase;
  state.screen = SCREEN_HUNT;
  state.remainingSec = targetCase.timeLimitSec;
  state.elapsedSec = 0;
  state.foundIds = new Set();
  state.foundOrder = [];
  state.misclicks = 0;
  state.hintsUsed = 0;
  state.streak = 0;
  state.lastTickSecond = -1;
  if (!keepRunTotals) {
    state.score = 0;
    state.runFindsTotal = 0;
    state.bestStreak = 0;
  }
  return targetCase;
}

export function countRemainingDifferences(state) {
  return state.currentCase.differences.length - state.foundIds.size;
}

export function calculateCaseStars(state) {
  const accuracyPenalty = state.misclicks > 3 ? 1 : 0;
  const hintPenalty = state.hintsUsed > 2 ? 1 : 0;
  const timePenalty = state.timedMode && state.remainingSec < 20 ? 1 : 0;
  return Math.max(1, 3 - Math.min(2, accuracyPenalty + hintPenalty + timePenalty));
}

export function inspectAtPlatePoint(state, plateIndex, plateX, plateY) {
  if (state.screen !== SCREEN_HUNT) {
    return { outcome: 'ignored' };
  }
  state.cursor.x = Math.max(0, Math.min(PLATE_SIZE.width, plateX));
  state.cursor.y = Math.max(0, Math.min(PLATE_SIZE.height, plateY));
  state.cursor.activePlate = plateIndex;

  // Generous hit detection (+4px comfort halo) on EITHER left or right plate
  let bestMatch = null;
  let bestDist = Infinity;
  for (const diff of state.currentCase.differences) {
    const dist = Math.hypot(plateX - diff.x, plateY - diff.y);
    if (dist <= diff.radius + 4 && dist < bestDist) {
      bestMatch = diff;
      bestDist = dist;
    }
  }

  if (bestMatch) {
    if (state.foundIds.has(bestMatch.id)) {
      return { outcome: 'already_found', diff: bestMatch };
    }
    state.foundIds.add(bestMatch.id);
    state.foundOrder.push(bestMatch);
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    state.runFindsTotal += 1;

    const basePoints = 150;
    const streakBonus = (state.streak - 1) * 50;
    const speedBonus = state.timedMode ? Math.round(state.remainingSec * 0.6) : 25;
    const pointsEarned = basePoints + streakBonus + speedBonus;
    state.score += pointsEarned;

    const remaining = countRemainingDifferences(state);
    if (remaining === 0) {
      const timeClearBonus = state.timedMode ? Math.round(state.remainingSec * 5) : 100;
      state.score += timeClearBonus;
      const stars = calculateCaseStars(state);
      const prev = state.records[state.currentCase.id];
      state.records[state.currentCase.id] = {
        stars: Math.max(stars, prev?.stars ?? 0),
        bestTimeSec: prev?.bestTimeSec ? Math.min(prev.bestTimeSec, Math.round(state.elapsedSec)) : Math.round(state.elapsedSec),
      };
      state.screen = SCREEN_CLEARED;
      return {
        outcome: 'case_cleared',
        diff: bestMatch,
        orderNumber: state.foundOrder.length,
        pointsEarned,
        timeClearBonus,
        stars,
      };
    }

    return {
      outcome: 'found',
      diff: bestMatch,
      orderNumber: state.foundOrder.length,
      pointsEarned,
      remaining,
    };
  }

  // Misclick: reset combo streak and apply gentle chronometer penalty
  state.misclicks += 1;
  state.streak = 0;
  if (state.timedMode) {
    state.remainingSec = Math.max(0, state.remainingSec - MISCLICK_PENALTY_SEC);
    if (state.remainingSec <= 0) {
      state.screen = SCREEN_TIMEOUT;
      return { outcome: 'timeout_on_miss', penaltySec: MISCLICK_PENALTY_SEC };
    }
  }
  return { outcome: 'miss', penaltySec: MISCLICK_PENALTY_SEC };
}

export function stepGameChronometer(state, dt) {
  if (state.screen !== SCREEN_HUNT) return { tickedUrgent: false, timedOut: false };
  state.elapsedSec += dt;
  if (!state.timedMode) return { tickedUrgent: false, timedOut: false };

  state.remainingSec = Math.max(0, state.remainingSec - dt);
  if (state.remainingSec <= 0) {
    state.screen = SCREEN_TIMEOUT;
    return { tickedUrgent: false, timedOut: true };
  }

  const wholeSecond = Math.ceil(state.remainingSec);
  if (wholeSecond <= 20 && wholeSecond !== state.lastTickSecond) {
    state.lastTickSecond = wholeSecond;
    return { tickedUrgent: true, highBeat: wholeSecond % 2 === 0, timedOut: false };
  }
  return { tickedUrgent: false, timedOut: false };
}
