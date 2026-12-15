// Unified mouse, touch, and keyboard input controller: maps client coordinates to the 1280x800
// folio frame, synchronizes the dual-plate reticle across both plates, and routes HUD actions.

import {
  ACTION_BUTTONS,
  LEFT_PLATE,
  PLATE_SIZE,
  RIGHT_PLATE,
  TOP_BUTTONS,
  VIEWPORT,
} from './layout.js';

function pointInRect(px, py, rect) {
  return px >= rect.x && px <= rect.x + rect.width && py >= rect.y && py <= rect.y + rect.height;
}

export function resolvePlateHit(frameX, frameY) {
  if (pointInRect(frameX, frameY, LEFT_PLATE)) {
    return {
      plateIndex: 0,
      plateX: frameX - LEFT_PLATE.x,
      plateY: frameY - LEFT_PLATE.y,
    };
  }
  if (pointInRect(frameX, frameY, RIGHT_PLATE)) {
    return {
      plateIndex: 1,
      plateX: frameX - RIGHT_PLATE.x,
      plateY: frameY - RIGHT_PLATE.y,
    };
  }
  return null;
}

export function attachInputController(canvas, getTransform, handlers) {
  const heldKeys = new Set();

  function clientToFrame(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    const cssRatioX = canvas.width / Math.max(1, rect.width);
    const cssRatioY = canvas.height / Math.max(1, rect.height);
    const rawX = (clientX - rect.left) * cssRatioX;
    const rawY = (clientY - rect.top) * cssRatioY;
    const view = getTransform();
    return {
      x: (rawX - view.x) / view.scale,
      y: (rawY - view.y) / view.scale,
    };
  }

  function onPointerMove(event) {
    const pt = clientToFrame(event.clientX, event.clientY);
    const hit = resolvePlateHit(pt.x, pt.y);
    if (hit) {
      handlers.onCursorMove(hit.plateIndex, hit.plateX, hit.plateY);
    }
  }

  function onPointerDown(event) {
    if (event.button !== undefined && event.button !== 0) return;
    const pt = clientToFrame(event.clientX, event.clientY);
    if (pt.x < 0 || pt.x > VIEWPORT.width || pt.y < 0 || pt.y > VIEWPORT.height) return;

    // Modal overlay click handling takes priority when an overlay is open
    if (handlers.onModalClick && handlers.onModalClick(pt.x, pt.y)) {
      return;
    }

    for (const btn of TOP_BUTTONS) {
      if (pointInRect(pt.x, pt.y, btn)) {
        handlers.onAction(btn.id);
        return;
      }
    }
    for (const btn of ACTION_BUTTONS) {
      if (pointInRect(pt.x, pt.y, btn)) {
        handlers.onAction(btn.id);
        return;
      }
    }

    const hit = resolvePlateHit(pt.x, pt.y);
    if (hit) {
      handlers.onInspectPlate(hit.plateIndex, hit.plateX, hit.plateY);
    }
  }

  function onKeyDown(event) {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    const key = event.key.toLowerCase();

    if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(key)) {
      event.preventDefault();
    }
    heldKeys.add(key);

    if (key === ' ' || key === 'enter') {
      handlers.onKeyboardConfirm();
    } else if (key === 'h') {
      handlers.onAction('hint');
    } else if (key === 'z') {
      handlers.onAction('loupe');
    } else if (key === 't') {
      handlers.onAction('mode');
    } else if (key === 'm') {
      handlers.onAction('sound');
    } else if (key === 'c' || key === 'escape') {
      handlers.onAction('cases');
    } else if (key === 'n') {
      handlers.onAction('next');
    } else if (key === 'r') {
      handlers.onAction('retry');
    } else if (key >= '1' && key <= '6') {
      handlers.onSelectCase(Number(key) - 1);
    }
  }

  function onKeyUp(event) {
    heldKeys.delete(event.key.toLowerCase());
  }

  function stepKeyboardCursor(cursor, dt) {
    let dx = 0;
    let dy = 0;
    if (heldKeys.has('arrowleft') || heldKeys.has('a')) dx -= 1;
    if (heldKeys.has('arrowright') || heldKeys.has('d')) dx += 1;
    if (heldKeys.has('arrowup') || heldKeys.has('w')) dy -= 1;
    if (heldKeys.has('arrowdown') || heldKeys.has('s')) dy += 1;
    if (dx === 0 && dy === 0) return;

    const norm = Math.hypot(dx, dy) || 1;
    const speed = heldKeys.has('shift') ? 140 : 285;
    cursor.x = Math.max(8, Math.min(PLATE_SIZE.width - 8, cursor.x + (dx / norm) * speed * dt));
    cursor.y = Math.max(8, Math.min(PLATE_SIZE.height - 8, cursor.y + (dy / norm) * speed * dt));
    cursor.visible = true;
  }

  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);

  return {
    stepKeyboardCursor,
  };
}
