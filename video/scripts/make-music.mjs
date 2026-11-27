// Synthesizes an original 24 s house track for the promo: src/audio/house-120bpm.wav (44.1 kHz, 16-bit stereo).
// No samples or third-party music: every sound is generated here, and the noise is seeded, so the output is identical
// on every run. 120 BPM: one bar = 2 s, so the drop at bar 3 lands exactly on the 0:04 scene cut.
//   bars 1-2  (0-4 s)   intro: filtered pads opening up, light hats, noise riser into the drop
//   bars 3-12 (4-24 s)  drop: 4/4 kick, claps on 2 and 4, offbeat hats, offbeat bass, pads ducked by the kick
//   last 1.5 s           master fade out
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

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
let seed = 0x5eed1234;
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

// Chord progression, one chord per bar: Am7 - Fmaj7 - Cmaj7 - G (A minor).
const chords = [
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
    const g = 0.11 * edge * d * (t < DROP ? 0.85 + 0.15 * (t / DROP) : 1);
    add(i, lpL * g, lpR * g);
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
    if (drop && (beat === 1 || beat === 3)) clap(t);
    hat(t + BEAT / 2, true, drop ? 0.16 : 0.11, 0.25); // offbeat open hat
    if (drop) {
      hat(t + BEAT / 4, false, 0.06, -0.3);
      hat(t + (3 * BEAT) / 4, false, 0.06, -0.3);
      // offbeat bass: root, octave on the last offbeat of the bar
      bass(t + BEAT / 2, chordAt(t).root + (beat === 3 ? 12 : 0), BEAT / 2 - 0.02);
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
const out = path.join(outDir, "house-120bpm.wav");
await writeFile(out, Buffer.concat([header, data]));
console.log(`Wrote ${path.relative(process.cwd(), out)}: ${DURATION} s, ${BPM} BPM, ${(data.length / 1048576).toFixed(1)} MB`);
