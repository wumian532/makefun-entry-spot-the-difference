// Original procedural Web Audio API soundscape & foley synthesizer (zero external audio files):
// ascending harmonic chime on find, soft wood thud on miss, sonar ping on hint, pocket-watch tick.

export function createAudioSynthesizer() {
  let ctx = null;
  let muted = false;

  function ensureContext() {
    if (muted) return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!ctx) {
      ctx = new AudioCtx();
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playTone(freq, startOffset, duration, type = 'triangle', peakGain = 0.14) {
    const audio = ensureContext();
    if (!audio) return;
    const now = audio.currentTime + startOffset;
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playDiscoveryChime(streak = 1) {
    const shift = Math.min(6, streak - 1) * 32;
    playTone(523.25 + shift, 0, 0.22, 'triangle', 0.14);
    playTone(659.25 + shift, 0.06, 0.28, 'sine', 0.13);
    playTone(783.99 + shift, 0.12, 0.36, 'sine', 0.11);
  }

  function playMisclickThud() {
    playTone(155, 0, 0.14, 'sawtooth', 0.08);
    playTone(112, 0.05, 0.18, 'triangle', 0.09);
  }

  function playHintSonarPing() {
    playTone(740, 0, 0.34, 'sine', 0.11);
    playTone(1108.73, 0.09, 0.42, 'sine', 0.08);
  }

  function playUrgentClockTick(highBeat) {
    playTone(highBeat ? 980 : 780, 0, 0.045, 'square', 0.03);
  }

  function playCaseClearedFanfare() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => playTone(n, idx * 0.08, 0.45, 'triangle', 0.13));
  }

  function toggleMute() {
    muted = !muted;
    return muted;
  }

  return {
    isMuted: () => muted,
    toggleMute,
    playDiscoveryChime,
    playMisclickThud,
    playHintSonarPing,
    playUrgentClockTick,
    playCaseClearedFanfare,
  };
}
