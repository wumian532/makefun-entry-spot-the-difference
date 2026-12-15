// Satisfying discovery stamp marks, expanding gold/emerald ink rings, particle bursts,
// misclick ripple + gentle shake, callout toast banners, and frame time-pressure metrics.

export function createMarkerSystem() {
  return {
    stamps: [],
    particles: [],
    ripples: [],
    shakeTimer: 0,
    toast: null,
    pulseClock: 0,
  };
}

export function resetMarkersForCase(system) {
  system.stamps.length = 0;
  system.particles.length = 0;
  system.ripples.length = 0;
  system.shakeTimer = 0;
  system.toast = null;
}

export function triggerDiscoveryMark(system, diff, orderNumber, pointsEarned, streak) {
  system.stamps.push({
    id: diff.id,
    x: diff.x,
    y: diff.y,
    radius: diff.radius,
    order: orderNumber,
    label: diff.label,
    age: 0,
  });

  // Celebratory radial gold & emerald sparkle burst
  const count = 16;
  for (let i = 0; i < count; i += 1) {
    const angle = (i / count) * Math.PI * 2 + (orderNumber % 3) * 0.21;
    const speed = 46 + (i % 4) * 22;
    system.particles.push({
      x: diff.x,
      y: diff.y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      size: i % 2 === 0 ? 3.8 : 2.6,
      color: i % 3 === 0 ? '#2fc48b' : '#ffd878',
      age: 0,
      life: 0.62,
    });
  }

  const streakTag = streak > 1 ? ` · ${streak}x STREAK` : '';
  system.toast = {
    kind: 'found',
    title: `✓ #${orderNumber} FOUND: ${diff.label}`,
    subtitle: `+${pointsEarned} PTS${streakTag}`,
    age: 0,
    duration: 3.4,
  };
}

export function triggerMisclickFeedback(system, plateIndex, x, y, penaltySec, timedMode) {
  system.ripples.push({
    plateIndex,
    x,
    y,
    age: 0,
    life: 0.55,
  });
  system.shakeTimer = 0.26;
  system.toast = {
    kind: 'miss',
    title: timedMode ? `MISCLICK · -${penaltySec}s CHRONOMETER PENALTY` : 'NO DIFFERENCE AT THAT SPOT',
    subtitle: 'Streak reset — compare details carefully across both plates',
    age: 0,
    duration: 2.0,
  };
}

export function showSystemBanner(system, kind, title, subtitle, duration = 2.6) {
  system.toast = { kind, title, subtitle, age: 0, duration };
}

export function stepMarkerAnimations(system, dt) {
  system.pulseClock += dt;
  if (system.shakeTimer > 0) {
    system.shakeTimer = Math.max(0, system.shakeTimer - dt);
  }
  for (const stamp of system.stamps) {
    stamp.age += dt;
  }
  for (let i = system.particles.length - 1; i >= 0; i -= 1) {
    const p = system.particles[i];
    p.age += dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vx *= 0.94;
    p.vy *= 0.94;
    if (p.age >= p.life) system.particles.splice(i, 1);
  }
  for (let i = system.ripples.length - 1; i >= 0; i -= 1) {
    const r = system.ripples[i];
    r.age += dt;
    if (r.age >= r.life) system.ripples.splice(i, 1);
  }
  if (system.toast) {
    system.toast.age += dt;
    if (system.toast.age >= system.toast.duration) {
      system.toast = null;
    }
  }
}

export function measureTimePressure(remainingSec, limitSec, timedMode, pulseClock) {
  if (!timedMode || limitSec <= 0) {
    return { ratio: 1, urgency: 0, pulse: 0, accentColor: '#2fc48b' };
  }
  const ratio = Math.max(0, Math.min(1, remainingSec / limitSec));
  let urgency = 0;
  if (remainingSec <= 40) {
    urgency = Math.min(1, (40 - remainingSec) / 32);
  }
  const freq = remainingSec <= 15 ? 7.5 : 3.6;
  const pulse = urgency > 0 ? urgency * (0.5 + 0.5 * Math.sin(pulseClock * freq)) : 0;
  let accentColor = '#2fc48b';
  if (remainingSec <= 18) accentColor = '#e95348';
  else if (remainingSec <= 42) accentColor = '#f79f38';
  return { ratio, urgency, pulse, accentColor };
}
