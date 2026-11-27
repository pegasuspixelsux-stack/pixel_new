// Synthesizes the original 24 s house tracks for the promos (44.1 kHz, 16-bit stereo):
//   node scripts/make-music.mjs b2b     -> src/audio/house-120bpm.wav  (Merkado B2B: A minor, pads, offbeat bass)
//   node scripts/make-music.mjs retail  -> src/audio/house-retail.wav  (Merkado: F minor, chord stabs, bouncing
//                                          octave bass, swung 16th hats, snare roll into the drop)
//   node scripts/make-music.mjs dealio  -> src/audio/house-dealio.wav  (Dealio: G minor, rolling 16th bass,
//                                          plucked arpeggio, straight 16th hats, ride on the offbeats)
//   node scripts/make-music.mjs oikos   -> src/audio/house-oikos.wav   (Oikos: D minor deep house, warm stabs,
//                                          offbeat bass, soft rim-style claps)
//   node scripts/make-music.mjs nostos  -> src/audio/house-nostos.wav  (Nostos: C major tropical house, plucked
//                                          arpeggio, offbeat bass, light hats)
// No samples or third-party music: every sound is generated here, and the noise is seeded, so the output is identical
// on every run. 120 BPM: one bar = 2 s, so the drop at bar 3 lands exactly on the 0:04 scene cut.
//   bars 1-2  (0-4 s)   intro: filtered pads opening up, light hats, noise riser into the drop
//   bars 3-12 (4-24 s)  drop: 4/4 kick, claps on 2 and 4, offbeat hats, offbeat bass, pads ducked by the kick
//   last 1.5 s           master fade out
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const VARIANT = ["retail", "dealio", "oikos", "nostos"].includes(process.argv[2]) ? process.argv[2] : "b2b";
const RETAIL = VARIANT === "retail";
const DEALIO = VARIANT === "dealio";
const OIKOS = VARIANT === "oikos";
const NOSTOS = VARIANT === "nostos";
const SR = 44100;
const BPM = 120;
const BEAT = 60 / BPM; // 0.5 s
const BAR = BEAT * 4; // 2 s
const DURATION = 24;
const N = SR * DURATION;
const DROP = 2 * BAR; // 4 s
const L = new Float32Array(N);
const R = new Float32Array(N);

// Seeded noise (mulberry32) so every render is the same.
let seed = NOSTOS ? 0x2057052a : OIKOS ? 0x0d1c0500 : DEALIO ? 0x0dea1100 : RETAIL ? 0x7a11c0de : 0x5eed1234;
const rand = () => {
  seed |= 0;
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const noise = () => rand() * 2 - 1;
const lpCoef = (hz) => 1 - Math.exp((-2 * Math.PI * hz) / SR);
const midi = (n) => 440 * Math.pow(2, (n - 69) / 12);
const add = (i, l, r = l) => {
  if (i >= 0 && i < N) {
    L[i] += l;
    R[i] += r;
  }
};

// Kick envelope over the whole track (1 right after each kick, decaying), used to duck pads and bass.
const duck = new Float32Array(N).fill(0);

function kick(t0) {
  const start = Math.round(t0 * SR);
  let phase = 0;
  for (let j = 0; j < 0.45 * SR; j++) {
    const t = j / SR;
    const f = 48 + 110 * Math.exp(-t * 38);
    phase += (2 * Math.PI * f) / SR;
    const click = j < 0.004 * SR ? noise() * 0.25 * (1 - j / (0.004 * SR)) : 0;
    const v = (Math.sin(phase) * Math.exp(-t * 6.5) + click) * 0.95;
    add(start + j, v);
    const i = start + j;
    if (i < N) duck[i] = Math.max(duck[i], Math.exp(-t * 7));
  }
}

function clap(t0) {
  const start = Math.round(t0 * SR);
  let lp = 0, prev = 0;
  const a = lpCoef(2200);
  for (let j = 0; j < 0.25 * SR; j++) {
    const t = j / SR;
    // three quick bursts then a short tail
    const bursts = [0, 0.011, 0.022].reduce((s, o) => s + (t >= o && t < o + 0.009 ? Math.exp(-(t - o) * 300) : 0), 0);
    const env = bursts + (t >= 0.022 ? Math.exp(-(t - 0.022) * 18) * 0.7 : 0);
    const x = noise();
    lp += a * (x - lp);
    const band = lp - prev; // crude band-pass: low-pass then difference
    prev = lp;
    const v = band * env * 1.6;
    add(start + j, v * 0.95, v);
  }
}

// Quieter clap for the Oikos and Nostos tracks (same sound as clap(), scaled).
function clapSoft(t0, gain) {
  const start = Math.round(t0 * SR);
  let lp = 0, prev = 0;
  const a = lpCoef(2200);
  for (let j = 0; j < 0.25 * SR; j++) {
    const t = j / SR;
    const bursts = [0, 0.011, 0.022].reduce((s, o) => s + (t >= o && t < o + 0.009 ? Math.exp(-(t - o) * 300) : 0), 0);
    const env = bursts + (t >= 0.022 ? Math.exp(-(t - 0.022) * 18) * 0.7 : 0);
    const x = noise();
    lp += a * (x - lp);
    const band = lp - prev;
    prev = lp;
    const v = band * env * 1.6 * gain;
    add(start + j, v * 0.95, v);
  }
}

function hat(t0, open, gain, pan) {
  const start = Math.round(t0 * SR);
  let lp = 0;
  const a = lpCoef(6500);
  const decay = open ? 14 : 55;
  for (let j = 0; j < (open ? 0.3 : 0.08) * SR; j++) {
    const t = j / SR;
    const x = noise();
    lp += a * (x - lp);
    const v = (x - lp) * Math.exp(-t * decay) * gain; // high-pass = noise minus its low-pass
    add(start + j, v * (1 - pan), v * (1 + pan));
  }
}

function bass(t0, note, len) {
  const start = Math.round(t0 * SR);
  const f = midi(note);
  let lp = 0, ph = 0;
  const a = lpCoef(520);
  for (let j = 0; j < len * SR; j++) {
    const t = j / SR;
    ph = (ph + f / SR) % 1;
    const saw = ph * 2 - 1;
    const sub = Math.sin(2 * Math.PI * ph);
    lp += a * (saw - lp);
    const env = Math.min(1, t / 0.004) * Math.exp(-t * 5) * (t > len - 0.01 ? (len - t) / 0.01 : 1);
    const i = start + j;
    const d = i < N ? 1 - 0.5 * duck[i] : 1;
    const v = (lp * 0.55 + sub * 0.45) * env * 0.42 * d;
    add(i, v);
  }
}

// Chord progression, one chord per bar. B2B: Am7 - Fmaj7 - Cmaj7 - G (A minor). Retail: Fm7 - Dbmaj7 - Eb - Cm7 (F minor).
const chords = OIKOS ? [
  { root: 38, notes: [53, 57, 60, 64] }, // Dm9 (no root)
  { root: 46, notes: [53, 57, 58, 62] }, // Bbmaj7
  { root: 43, notes: [53, 55, 58, 62] }, // Gm7
  { root: 45, notes: [52, 55, 57, 61] }, // A7
] : NOSTOS ? [
  { root: 48, notes: [55, 59, 60, 64] }, // Cmaj7
  { root: 45, notes: [55, 57, 60, 64] }, // Am7
  { root: 41, notes: [53, 57, 60, 64] }, // Fmaj7
  { root: 43, notes: [55, 59, 62, 67] }, // G
] : DEALIO ? [
  { root: 43, notes: [55, 58, 62, 65] }, // Gm7
  { root: 39, notes: [55, 58, 62, 63] }, // Ebmaj7
  { root: 46, notes: [53, 58, 62, 65] }, // Bb
  { root: 41, notes: [53, 57, 60, 65] }, // F
] : RETAIL ? [
  { root: 41, notes: [56, 60, 63, 65] }, // Fm7
  { root: 37, notes: [56, 60, 61, 65] }, // Dbmaj7
  { root: 39, notes: [55, 58, 63, 67] }, // Eb
  { root: 36, notes: [55, 58, 60, 63] }, // Cm7
] : [
  { root: 45, notes: [57, 60, 64, 67] }, // Am7
  { root: 41, notes: [53, 57, 60, 64] }, // Fmaj7
  { root: 48, notes: [55, 60, 64, 71] }, // Cmaj7 (voiced around C)
  { root: 43, notes: [55, 59, 62, 67] }, // G
];
const chordAt = (t) => chords[Math.floor(t / BAR) % chords.length];

// Pads: two detuned saws per note, low-pass that opens during the intro, ducked by the kick after the drop.
function pads() {
  const phases = new Float64Array(16);
  let lpL = 0, lpR = 0;
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const ch = chordAt(t);
    let sL = 0, sR = 0;
    ch.notes.forEach((n, k) => {
      const f = midi(n);
      for (let d = 0; d < 2; d++) {
        const idx = k * 2 + d;
        const det = d === 0 ? 0.996 : 1.004;
        phases[idx] = (phases[idx] + (f * det) / SR) % 1;
        const s = phases[idx] * 2 - 1;
        if (d === 0) sL += s;
        else sR += s;
      }
    });
    const cutoff = t < DROP ? 300 + 2200 * Math.pow(t / DROP, 2) : 2300;
    const a = lpCoef(cutoff);
    lpL += a * (sL - lpL);
    lpR += a * (sR - lpR);
    // chord changes: tiny fade around bar lines to avoid clicks
    const inBar = t % BAR;
    const edge = Math.min(1, inBar / 0.02, (BAR - inBar) / 0.02);
    const d = t >= DROP ? 1 - 0.65 * duck[i] : 1;
    const g = 0.11 * edge * d * (t < DROP ? 0.85 + 0.15 * (t / DROP) : RETAIL ? 0.35 : DEALIO ? 0.5 : OIKOS ? 0.6 : NOSTOS ? 0.45 : 1);
    add(i, lpL * g, lpR * g);
  }
}

// Retail: short chord stabs (saw + square, filtered, quick decay), classic house piano/organ hits.
function stab(t0, notes) {
  const start = Math.round(t0 * SR);
  const len = 0.16;
  const ph = new Float64Array(notes.length * 2);
  let lpL = 0, lpR = 0;
  for (let j = 0; j < len * SR; j++) {
    const t = j / SR;
    let sL = 0, sR = 0;
    notes.forEach((n, k) => {
      const f = midi(n + 12);
      ph[k * 2] = (ph[k * 2] + (f * 0.997) / SR) % 1;
      ph[k * 2 + 1] = (ph[k * 2 + 1] + (f * 1.003) / SR) % 1;
      sL += ph[k * 2] * 2 - 1 + (ph[k * 2 + 1] < 0.5 ? 0.4 : -0.4);
      sR += ph[k * 2 + 1] * 2 - 1 + (ph[k * 2] < 0.5 ? 0.4 : -0.4);
    });
    const a = lpCoef(900 + 2600 * Math.exp(-t * 18));
    lpL += a * (sL - lpL);
    lpR += a * (sR - lpR);
    const env = Math.min(1, t / 0.003) * Math.exp(-t * 16);
    add(start + j, lpL * env * 0.085, lpR * env * 0.085);
  }
}

// Retail: snare (noise + body) for the roll into the drop.
function snare(t0, gain) {
  const start = Math.round(t0 * SR);
  let lp = 0, ph = 0;
  for (let j = 0; j < 0.18 * SR; j++) {
    const t = j / SR;
    ph = (ph + 190 / SR) % 1;
    const x = noise();
    lp += lpCoef(5000) * (x - lp);
    const v = (lp * 0.8 + Math.sin(2 * Math.PI * ph) * 0.35 * Math.exp(-t * 30)) * Math.exp(-t * 22) * gain;
    add(start + j, v, v * 0.95);
  }
}

// Dealio: plucked arpeggio note (bright saw, fast filter decay), panned by step.
function pluck(t0, note, gain, pan) {
  const start = Math.round(t0 * SR);
  const f = midi(note);
  let ph = 0, lp = 0;
  for (let j = 0; j < 0.22 * SR; j++) {
    const t = j / SR;
    ph = (ph + f / SR) % 1;
    lp += lpCoef(700 + 4200 * Math.exp(-t * 22)) * (ph * 2 - 1 - lp);
    const v = lp * Math.min(1, t / 0.002) * Math.exp(-t * 11) * gain;
    add(start + j, v * (1 - pan), v * (1 + pan));
  }
}

// Dealio: ride cymbal (bright noise, long tail) on the offbeats after the drop.
function ride(t0, gain) {
  const start = Math.round(t0 * SR);
  let lp = 0;
  for (let j = 0; j < 0.4 * SR; j++) {
    const t = j / SR;
    const x = noise();
    lp += lpCoef(9000) * (x - lp);
    const v = (x - lp) * Math.exp(-t * 7) * gain;
    add(start + j, v * 0.8, v);
  }
}

// Noise riser over the last 1.5 s of the intro.
function riser() {
  let lp = 0;
  const start = DROP - 1.5;
  for (let i = Math.round(start * SR); i < DROP * SR; i++) {
    const p = (i / SR - start) / 1.5;
    const x = noise();
    lp += lpCoef(800 + 7000 * p) * (x - lp);
    const v = lp * p * p * 0.38;
    add(i, v * 0.9, v);
  }
}

// --- arrangement ---
pads();
riser();
const bars = DURATION / BAR;
for (let b = 0; b < bars; b++) {
  for (let beat = 0; beat < 4; beat++) {
    const t = b * BAR + beat * BEAT;
    const drop = t >= DROP;
    if (drop) kick(t);
    if (drop && (beat === 1 || beat === 3)) {
      if (OIKOS || NOSTOS) {
        // softer backbeat: a quieter clap (scaled after the fact would change others, so a reduced copy here)
        clapSoft(t, OIKOS ? 0.55 : 0.7);
      } else clap(t);
    }
    hat(t + BEAT / 2, true, drop ? 0.16 : 0.11, 0.25); // offbeat open hat
    if (drop && DEALIO) {
      // straight 16th closed hats, ride on the offbeat
      hat(t + BEAT / 4, false, 0.06, -0.3);
      hat(t + (3 * BEAT) / 4, false, 0.06, -0.3);
      ride(t + BEAT / 2, 0.05);
      // rolling bass: root on the 2nd, 3rd and 4th 16th of every beat
      for (let k = 1; k < 4; k++) bass(t + (k * BEAT) / 4, chordAt(t).root + (k === 3 && beat === 3 ? 12 : 0), BEAT / 4 - 0.015);
    }
    // Dealio: plucked arpeggio over the chord, 16ths, from the second intro bar (filtered intro) through the drop
    if (DEALIO && b >= 1) {
      const n = chordAt(t).notes;
      const order = [0, 2, 1, 3];
      for (let k = 0; k < 4; k++) pluck(t + (k * BEAT) / 4, n[order[(beat + k) % 4]] + 12, drop ? 0.05 : 0.035, k % 2 ? 0.3 : -0.3);
    }
    if (drop && OIKOS) {
      // deep house: offbeat bass with an octave pickup, warm chord stab on the offbeat of beats 1 and 3
      hat(t + (3 * BEAT) / 4, false, 0.045, -0.3);
      bass(t + BEAT / 2, chordAt(t).root, BEAT / 2 - 0.03);
      if (beat === 3) bass(t + (3 * BEAT) / 4, chordAt(t).root + 12, BEAT / 4 - 0.02);
      if (beat === 0 || beat === 2) stab(t + BEAT / 2, chordAt(t).notes);
    }
    if (drop && NOSTOS) {
      // tropical house: offbeat bass, light 16th hats
      hat(t + BEAT / 4, false, 0.04, -0.3);
      hat(t + (3 * BEAT) / 4, false, 0.04, -0.3);
      bass(t + BEAT / 2, chordAt(t).root - 12 + 12, BEAT / 2 - 0.03);
    }
    // Nostos: plucked arpeggio (bright, major) from the second intro bar
    if (NOSTOS && b >= 1) {
      const n = chordAt(t).notes;
      const order = [0, 1, 2, 3];
      for (let k = 0; k < 4; k++) pluck(t + (k * BEAT) / 4, n[order[(beat + k) % 4]] + 12, drop ? 0.055 : 0.04, k % 2 ? 0.25 : -0.25);
    }
    if (drop && !RETAIL && !DEALIO && !OIKOS && !NOSTOS) {
      hat(t + BEAT / 4, false, 0.06, -0.3);
      hat(t + (3 * BEAT) / 4, false, 0.06, -0.3);
      // offbeat bass: root, octave on the last offbeat of the bar
      bass(t + BEAT / 2, chordAt(t).root + (beat === 3 ? 12 : 0), BEAT / 2 - 0.02);
    }
    if (drop && RETAIL) {
      // swung 16th closed hats (even 16ths pushed late)
      const swing = 0.03;
      hat(t + BEAT / 4 + swing, false, 0.07, -0.3);
      hat(t + (3 * BEAT) / 4 + swing, false, 0.05, -0.3);
      // bouncing octave bass: root on the offbeat, octave on the last 16th
      bass(t + BEAT / 2, chordAt(t).root, BEAT / 4 - 0.01);
      bass(t + (3 * BEAT) / 4 + swing, chordAt(t).root + 12, BEAT / 4 - 0.02);
      // chord stabs on the offbeat, plus a syncopated hit on the "a" of beats 2 and 4
      stab(t + BEAT / 2, chordAt(t).notes);
      if (beat === 1 || beat === 3) stab(t + (3 * BEAT) / 4 + swing, chordAt(t).notes);
    }
    // Retail: snare roll in the second intro bar, speeding up into the drop
    if (RETAIL && b === 1) {
      const steps = beat < 2 ? 2 : 4;
      for (let k = 0; k < steps; k++) snare(t + (k * BEAT) / steps, 0.12 + 0.28 * ((beat * 4 + k * (4 / steps)) / 16));
    }
  }
}

// --- master: soft clip, normalize to -1 dBFS, fade in/out ---
let peak = 0;
for (let i = 0; i < N; i++) {
  L[i] = Math.tanh(L[i] * 1.2);
  R[i] = Math.tanh(R[i] * 1.2);
  peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]));
}
const norm = 0.89 / peak;
const fadeOut = 1.5;
for (let i = 0; i < N; i++) {
  const t = i / SR;
  const g = norm * Math.min(1, t / 0.01) * Math.min(1, (DURATION - t) / fadeOut);
  L[i] *= g;
  R[i] *= g;
}

// --- 16-bit PCM WAV ---
const data = Buffer.alloc(N * 4);
for (let i = 0; i < N; i++) {
  data.writeInt16LE(Math.round(Math.max(-1, Math.min(1, L[i])) * 32767), i * 4);
  data.writeInt16LE(Math.round(Math.max(-1, Math.min(1, R[i])) * 32767), i * 4 + 2);
}
const header = Buffer.alloc(44);
header.write("RIFF", 0);
header.writeUInt32LE(36 + data.length, 4);
header.write("WAVE", 8);
header.write("fmt ", 12);
header.writeUInt32LE(16, 16);
header.writeUInt16LE(1, 20); // PCM
header.writeUInt16LE(2, 22); // stereo
header.writeUInt32LE(SR, 24);
header.writeUInt32LE(SR * 4, 28);
header.writeUInt16LE(4, 32);
header.writeUInt16LE(16, 34);
header.write("data", 36);
header.writeUInt32LE(data.length, 40);

const outDir = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "src", "audio");
await mkdir(outDir, { recursive: true });
const out = path.join(outDir, NOSTOS ? "house-nostos.wav" : OIKOS ? "house-oikos.wav" : DEALIO ? "house-dealio.wav" : RETAIL ? "house-retail.wav" : "house-120bpm.wav");
await writeFile(out, Buffer.concat([header, data]));
console.log(`Wrote ${path.relative(process.cwd(), out)} (${VARIANT}): ${DURATION} s, ${BPM} BPM, ${(data.length / 1048576).toFixed(1)} MB`);
