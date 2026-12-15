// Entry module for Double Plate: wires offscreen dual-plate scene caching, fixed-step loop,
// keyboard/pointer actions, procedural Web Audio feedback, localStorage records, and ?shot= hooks.

import { createAudioSynthesizer } from './audio.js';
import {
  clearHintIfFound,
  createHintSystem,
  requestFairRegionHint,
  resetHintsForCase,
  stepHintCooldown,
  toggleMagnifierLoupe,
} from './hints.js';
import { attachInputController } from './input.js';
import {
  createMarkerSystem,
  resetMarkersForCase,
  showSystemBanner,
  stepMarkerAnimations,
  triggerDiscoveryMark,
  triggerMisclickFeedback,
} from './markers.js';
import {
  createFolioRenderer,
  getCaseCardRect,
  getOverlayActionRects,
} from './render.js';
import { CASE_CATALOG, bakeDualPlatesCache, verifyNonOverlappingDifferences } from './scenes.js';
import { stageScreenshotFrame } from './shots.js';
import {
  SCREEN_CASES,
  SCREEN_CLEARED,
  SCREEN_HUNT,
  SCREEN_TIMEOUT,
  countRemainingDifferences,
  createDetectiveState,
  inspectAtPlatePoint,
  loadCaseIntoState,
  stepGameChronometer,
} from './state.js';

const STORAGE_KEY = 'double_plate_records_v1';
const STEP_SEC = 1 / 60;
const MAX_DELTA_SEC = 0.25;

function loadSavedRecords() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveRecords(records) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  } catch {
    // Private browsing or blocked storage: in-memory records continue working.
  }
}

function pointInside(px, py, rect) {
  return rect && px >= rect.x && px <= rect.x + rect.width && py >= rect.y && py <= rect.y + rect.height;
}

export function bootDoublePlateGame() {
  verifyNonOverlappingDifferences();

  const params = new URLSearchParams(window.location.search);
  const shotParam = params.get('shot');
  const startCaseParam = Number.parseInt(params.get('case') ?? '', 10);

  const canvas = document.getElementById('game');
  const statusNode = document.getElementById('status');
  const renderer = createFolioRenderer(canvas);
  const audio = createAudioSynthesizer();
  const markers = createMarkerSystem();
  const hints = createHintSystem();
  const state = createDetectiveState(loadSavedRecords());

  let plateCache = bakeDualPlatesCache(state.currentCase, shotParam ? 1 : window.devicePixelRatio || 1);

  function announce(text) {
    if (statusNode) statusNode.textContent = text;
  }

  function activateCase(index) {
    const target = loadCaseIntoState(state, index, true);
    resetMarkersForCase(markers);
    resetHintsForCase(hints);
    plateCache = bakeDualPlatesCache(target, shotParam ? 1 : window.devicePixelRatio || 1);
    announce(`Case ${target.number}: ${target.title}. ${target.differences.length} differences to spot.`);
  }

  if (Number.isInteger(startCaseParam) && startCaseParam >= 1 && startCaseParam <= CASE_CATALOG.length) {
    activateCase(startCaseParam - 1);
  }

  // Deterministic screenshot staging path (?shot=cover|hint|master|cases)
  if (shotParam) {
    renderer.resize(true);
    stageScreenshotFrame(shotParam, state, markers, hints);
    plateCache = bakeDualPlatesCache(state.currentCase, 1);
    let framesPainted = 0;
    const paintShot = () => {
      renderer.renderFrame(state, plateCache, markers, hints, false);
      framesPainted += 1;
      if (framesPainted < 2) {
        window.requestAnimationFrame(paintShot);
      } else {
        window.__shotReady = true;
      }
    };
    window.requestAnimationFrame(paintShot);
    return;
  }

  function handleInspection(plateIndex, plateX, plateY) {
    const result = inspectAtPlatePoint(state, plateIndex, plateX, plateY);
    if (result.outcome === 'found') {
      clearHintIfFound(hints, result.diff.id);
      triggerDiscoveryMark(markers, result.diff, result.orderNumber, result.pointsEarned, state.streak);
      audio.playDiscoveryChime(state.streak);
      announce(`Found ${result.diff.label}. ${result.remaining} remaining.`);
    } else if (result.outcome === 'case_cleared') {
      clearHintIfFound(hints, result.diff.id);
      triggerDiscoveryMark(markers, result.diff, result.orderNumber, result.pointsEarned, state.streak);
      saveRecords(state.records);
      audio.playCaseClearedFanfare();
      announce(`Case cleared! Earned ${result.stars} stars.`);
    } else if (result.outcome === 'already_found') {
      showSystemBanner(
        markers,
        'info',
        `ALREADY VERIFIED: ${result.diff.label}`,
        `${countRemainingDifferences(state)} unfound differences still remain`,
        1.8
      );
    } else if (result.outcome === 'miss' || result.outcome === 'timeout_on_miss') {
      triggerMisclickFeedback(markers, plateIndex, plateX, plateY, result.penaltySec, state.timedMode);
      audio.playMisclickThud();
      announce('No difference there.');
    }
  }

  function handleAction(actionId) {
    if (actionId === 'hint') {
      if (state.screen !== SCREEN_HUNT) return;
      const res = requestFairRegionHint(hints, state.currentCase.differences, state.foundIds);
      if (res.ok) {
        state.hintsUsed += 1;
        audio.playHintSonarPing();
        announce(`Hint radar active: ${res.zone.clue}`);
      } else if (res.reason === 'cooldown') {
        showSystemBanner(markers, 'info', `HINT RADAR RECHARGING (${res.waitSec}s)`, 'Study the two plates while the radar cools down', 1.8);
      } else if (res.reason === 'empty') {
        showSystemBanner(markers, 'info', 'NO HINT CHARGES REMAINING', 'Use [Z] 2.2x Loupe to inspect subtle details closely', 2.0);
      }
    } else if (actionId === 'loupe') {
      const enabled = toggleMagnifierLoupe(hints);
      showSystemBanner(
        markers,
        'info',
        enabled ? '2.2x OPTICAL LOUPE ENABLED' : 'OPTICAL LOUPE STOWED',
        enabled ? 'Move across either plate for synchronized dual magnification' : 'Full-plate unobstructed view restored',
        1.8
      );
    } else if (actionId === 'mode') {
      state.timedMode = !state.timedMode;
      showSystemBanner(
        markers,
        'info',
        state.timedMode ? 'CHRONOMETER PRESSURE ENABLED' : 'RELAXED STUDY MODE ENABLED',
        state.timedMode ? 'Race the clock and avoid -5s misclick penalties' : 'Take your time — timer paused with no misclick clock penalty',
        2.2
      );
    } else if (actionId === 'sound') {
      audio.toggleMute();
    } else if (actionId === 'cases') {
      state.screen = state.screen === SCREEN_CASES ? SCREEN_HUNT : SCREEN_CASES;
    } else if (actionId === 'next') {
      activateCase(state.caseIndex + 1);
    } else if (actionId === 'retry') {
      activateCase(state.caseIndex);
    }
  }

  function handleModalClick(frameX, frameY) {
    if (state.screen === SCREEN_HUNT) return false;

    if (state.screen === SCREEN_CLEARED || state.screen === SCREEN_TIMEOUT) {
      const rects = getOverlayActionRects(state.screen);
      if (pointInside(frameX, frameY, rects.primary)) {
        activateCase(state.screen === SCREEN_CLEARED ? state.caseIndex + 1 : state.caseIndex);
      } else if (pointInside(frameX, frameY, rects.secondary)) {
        state.screen = SCREEN_CASES;
      }
      return true;
    }

    if (state.screen === SCREEN_CASES) {
      const rects = getOverlayActionRects(SCREEN_CASES);
      if (pointInside(frameX, frameY, rects.close)) {
        state.screen = SCREEN_HUNT;
        return true;
      }
      for (let i = 0; i < CASE_CATALOG.length; i += 1) {
        if (pointInside(frameX, frameY, getCaseCardRect(i))) {
          activateCase(i);
          return true;
        }
      }
      return true;
    }
    return false;
  }

  const input = attachInputController(canvas, renderer.getTransform, {
    onCursorMove(plateIndex, plateX, plateY) {
      state.cursor.activePlate = plateIndex;
      state.cursor.x = plateX;
      state.cursor.y = plateY;
      state.cursor.visible = true;
    },
    onInspectPlate: handleInspection,
    onAction: handleAction,
    onModalClick: handleModalClick,
    onSelectCase(index) {
      activateCase(index);
    },
    onKeyboardConfirm() {
      if (state.screen === SCREEN_CLEARED) {
        activateCase(state.caseIndex + 1);
      } else if (state.screen === SCREEN_TIMEOUT) {
        activateCase(state.caseIndex);
      } else if (state.screen === SCREEN_CASES) {
        state.screen = SCREEN_HUNT;
      } else {
        handleInspection(state.cursor.activePlate, state.cursor.x, state.cursor.y);
      }
    },
  });

  let accumulator = 0;
  let lastTimestamp = performance.now();

  function tickFrame(now) {
    window.requestAnimationFrame(tickFrame);
    const delta = Math.min(MAX_DELTA_SEC, Math.max(0, (now - lastTimestamp) / 1000));
    lastTimestamp = now;
    accumulator += delta;

    while (accumulator >= STEP_SEC) {
      input.stepKeyboardCursor(state.cursor, STEP_SEC);
      stepMarkerAnimations(markers, STEP_SEC);
      stepHintCooldown(hints, STEP_SEC);
      const clockEvent = stepGameChronometer(state, STEP_SEC);
      if (clockEvent.tickedUrgent) {
        audio.playUrgentClockTick(clockEvent.highBeat);
      } else if (clockEvent.timedOut) {
        audio.playMisclickThud();
        announce('Time expired! Press Space or R to retry this plate.');
      }
      accumulator -= STEP_SEC;
    }

    renderer.renderFrame(state, plateCache, markers, hints, audio.isMuted());
  }

  announce(`Double Plate loaded. Case 1: ${state.currentCase.title}. ${state.currentCase.differences.length} differences remaining.`);
  window.requestAnimationFrame(tickFrame);
}

bootDoublePlateGame();
