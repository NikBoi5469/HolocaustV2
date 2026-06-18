/**
 * High-fidelity Web Audio API sound synthesis engine.
 * Generates low-latency, pristine retro-technical synthesizer sounds,
 * eliminating the need for bulky external audio files.
 */

let audioCtx: AudioContext | null = null;
let isMutedGlobal = true;

export function setMuteState(muted: boolean) {
  isMutedGlobal = muted;
}

function getAudioContext(): AudioContext {
  if (!audioCtx) {
    // Standard and vendor-prefixed support
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume();
  }
  return audioCtx;
}

/**
 * Clean, subtle high-frequency mechanical mechanical beep for minor clicks
 */
export function playClickSound() {
  if (isMutedGlobal) return;
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    osc.type = "sine";
    // Quick decay frequency for crisp, subtle technical click
    osc.frequency.setValueAtTime(1000, now);
    osc.frequency.exponentialRampToValueAtTime(400, now + 0.06);
    
    gainNode.gain.setValueAtTime(0.05, now);
    gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
    
    osc.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    osc.start(now);
    osc.stop(now + 0.07);
  } catch (err) {
    console.warn("Audio Context blocked or not supported:", err);
  }
}

/**
 * Mid-tuned slide movement select chime
 */
export function playTransitionSound() {
  if (isMutedGlobal) return;
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    osc.type = "triangle";
    osc.frequency.setValueAtTime(260, now);
    osc.frequency.exponentialRampToValueAtTime(520, now + 0.15);
    
    gainNode.gain.setValueAtTime(0.04, now);
    gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
    
    osc.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    osc.start(now);
    osc.stop(now + 0.2);
  } catch (err) {
    console.warn("Audio Context blocked or not supported:", err);
  }
}

/**
 * Short, ultra-subtle tick for hovering over cards or navigation indexes
 */
export function playHoverTick() {
  if (isMutedGlobal) return;
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    osc.type = "sine";
    osc.frequency.setValueAtTime(1800, now);
    
    gainNode.gain.setValueAtTime(0.015, now);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 0.012);
    
    osc.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    osc.start(now);
    osc.stop(now + 0.015);
  } catch (err) {
    // Ignore context warnings for transient mouse moves
  }
}
