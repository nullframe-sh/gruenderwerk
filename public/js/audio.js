// Prozedurale Kontor-Soundkulisse (WebAudio-Foley: Papier, Holzstempel, Messing-Kasse & Monatsklang)
// Mit dauerhafter Mute-Persistenz in localStorage.

const AUDIO_MUTE_KEY = 'gw_audio_muted';
let audioCtx = null;
let noiseBuffer = null;

function readInitialSoundEnabled() {
  try {
    if (typeof localStorage !== 'undefined') {
      return localStorage.getItem(AUDIO_MUTE_KEY) !== '1';
    }
  } catch {}
  return true;
}

let soundEnabled = readInitialSoundEnabled();

export function isSoundEnabled() {
  return soundEnabled;
}

export function toggleSound() {
  soundEnabled = !soundEnabled;
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(AUDIO_MUTE_KEY, soundEnabled ? '0' : '1');
    }
  } catch {}
  return soundEnabled;
}

function ensureCtx() {
  if (!soundEnabled || typeof window === 'undefined') return null;
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return null;
  if (!audioCtx) audioCtx = new AudioContextClass();
  if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
  return audioCtx;
}

function getNoiseBuffer(ctx) {
  if (noiseBuffer && noiseBuffer.sampleRate === ctx.sampleRate) return noiseBuffer;
  const len = Math.floor(ctx.sampleRate * 0.14);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  // Deterministische Pseudo-Rauschfolge (kein Math.random) für warmes Papier-Rascheln
  let seed = 0x51a7c3d1;
  let last = 0;
  for (let i = 0; i < len; i++) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const white = (seed / 0xffffffff) * 2 - 1;
    last = last * 0.65 + white * 0.35;
    data[i] = last;
  }
  noiseBuffer = buf;
  return buf;
}

function playFilteredNoise(ctx, start, dur, freq, q, gainVal) {
  const src = ctx.createBufferSource();
  src.buffer = getNoiseBuffer(ctx);
  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(freq, start);
  filter.Q.setValueAtTime(q, start);
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(gainVal, start);
  gain.gain.exponentialRampToValueAtTime(0.0008, start + dur);
  src.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  src.start(start);
  src.stop(start + dur);
}

function playWarmTone(ctx, freq, start, dur, { wave = 'triangle', gainVal = 0.05, cutoff = 1600, freqEnd = null } = {}) {
  const osc = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();
  osc.type = wave;
  osc.frequency.setValueAtTime(freq, start);
  if (freqEnd) osc.frequency.exponentialRampToValueAtTime(freqEnd, start + dur);
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(cutoff, start);
  gain.gain.setValueAtTime(0.0008, start);
  gain.gain.linearRampToValueAtTime(gainVal, start + Math.min(0.012, dur * 0.25));
  gain.gain.exponentialRampToValueAtTime(0.0008, start + dur);
  osc.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  osc.start(start);
  osc.stop(start + dur + 0.01);
}

export function playTone(type = 'click', streak = 0) {
  const pitch = 1 + Math.min(0.25, Math.max(0, Number(streak) || 0) * 0.025);
  const ctx = ensureCtx();
  if (!ctx) return;
  const now = ctx.currentTime;

  if (type === 'click' || type === 'page') {
    // Warmes Hauptbuch-Blättern + sanfter Holz-Klick
    playFilteredNoise(ctx, now, 0.048, 1900, 1.4, 0.032);
    playWarmTone(ctx, 420, now, 0.035, { wave: 'sine', gainVal: 0.022, cutoff: 1100, freqEnd: 290 });
  } else if (type === 'action' || type === 'stamp') {
    // Satter Kontor-Stempelklack (Holz-Impuls + Papier-Kontakt)
    playWarmTone(ctx, 185, now, 0.065, { wave: 'triangle', gainVal: 0.065, cutoff: 650, freqEnd: 92 });
    playFilteredNoise(ctx, now + 0.008, 0.045, 1100, 1.1, 0.035);
    playWarmTone(ctx, 528, now + 0.055, 0.09, { wave: 'sine', gainVal: 0.038, cutoff: 1800 });
  } else if (type === 'cash') {
    // Dezenter Messing-/Kassen-Impuls
    playWarmTone(ctx, 660, now, 0.07, { wave: 'triangle', gainVal: 0.04, cutoff: 2100 });
    playWarmTone(ctx, 880, now + 0.055, 0.11, { wave: 'sine', gainVal: 0.042, cutoff: 2400 });
  } else if (type === 'month') {
    // Ruhiger, warmer Kontor-Zweiklang beim Monatsabschluss
    playFilteredNoise(ctx, now, 0.055, 1400, 1.2, 0.024);
    playWarmTone(ctx, 349.2 * pitch, now + 0.02, 0.16, { wave: 'triangle', gainVal: 0.048, cutoff: 1400 });
    playWarmTone(ctx, 523.2 * pitch, now + 0.11, 0.24, { wave: 'sine', gainVal: 0.052, cutoff: 1700 });
  } else if (type === 'warn') {
    // Gedämpftes doppeltes Holz-Klopfen (kein schriller Sägezahn)
    playWarmTone(ctx, 210, now, 0.09, { wave: 'triangle', gainVal: 0.048, cutoff: 580, freqEnd: 165 });
    playWarmTone(ctx, 175, now + 0.11, 0.12, { wave: 'triangle', gainVal: 0.044, cutoff: 520, freqEnd: 140 });
  } else if (type === 'win') {
    // Warme Meilenstein-Fanfare im Kontor-Register
    playWarmTone(ctx, 392, now, 0.14, { wave: 'triangle', gainVal: 0.05, cutoff: 1700 });
    playWarmTone(ctx, 493.9, now + 0.09, 0.14, { wave: 'triangle', gainVal: 0.052, cutoff: 1900 });
    playWarmTone(ctx, 587.3, now + 0.18, 0.16, { wave: 'triangle', gainVal: 0.055, cutoff: 2100 });
    playWarmTone(ctx, 784, now + 0.28, 0.3, { wave: 'sine', gainVal: 0.06, cutoff: 2400 });
  }
}
