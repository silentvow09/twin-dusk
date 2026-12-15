// Synthesised sound with WebAudio: a bright chime that climbs with the combo,
// a soft thud for a wrong tap, a hint shimmer and a small fanfare. No files.
let context = null;
let muted = false;
export function setMuted(value) { muted = value; }
export function isMuted() { return muted; }
function ensureContext() {
  if (!context) {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return null;
    context = new AudioCtor();
  }
  if (context.state === 'suspended') context.resume();
  return context;
}
function tone(freq, at, length, type = 'sine', gain = 0.16) {
  const ctx = ensureContext();
  if (!ctx || muted) return;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  const start = ctx.currentTime + at;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  amp.gain.setValueAtTime(0, start);
  amp.gain.linearRampToValueAtTime(gain, start + 0.012);
  amp.gain.exponentialRampToValueAtTime(0.0001, start + length);
  osc.connect(amp).connect(ctx.destination);
  osc.start(start);
  osc.stop(start + length + 0.05);
}
export function playFind(combo) {
  const base = 660 * Math.pow(2, Math.min(combo, 8) / 12);
  tone(base, 0, 0.22, 'sine', 0.18);
  tone(base * 1.5, 0.07, 0.3, 'sine', 0.14);
}
export function playWrong() {
  tone(160, 0, 0.22, 'triangle', 0.2);
  tone(120, 0.05, 0.26, 'triangle', 0.16);
}
export function playHint() {
  tone(1180, 0, 0.18, 'sine', 0.1);
  tone(1560, 0.09, 0.24, 'sine', 0.09);
}
export function playTick() { tone(980, 0, 0.07, 'square', 0.045); }
export function playFanfare() {
  [523, 659, 784, 1047].forEach((freq, i) => tone(freq, i * 0.13, 0.42, 'triangle', 0.17));
  tone(1319, 0.55, 0.6, 'sine', 0.14);
}
export function playClick() { tone(520, 0, 0.08, 'triangle', 0.08); }
