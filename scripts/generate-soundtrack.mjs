import fs from 'node:fs';
import path from 'node:path';

const SAMPLE_RATE = 44100;
const DURATION_SEC = 72.5;
const TOTAL_SAMPLES = Math.floor(SAMPLE_RATE * DURATION_SEC);
const BPM = 120;
const BEAT_SEC = 60 / BPM; // 0.5s exact -> 15 frames at 30fps

const OUT_PATH = path.resolve(process.cwd(), 'public', 'audio', 'soundtrack.wav');
fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const midiToFreq = (m) => 440 * Math.pow(2, (m - 69) / 12);

// F minor festival progression: Fm9 -> DbMaj7 -> AbMaj7 -> Eb6 (each 4 beats = 2s)
const CHORDS = [
  { bass: 41, notes: [53, 56, 60, 63, 67], arp: [65, 68, 72, 75, 72, 68, 79, 75] }, // Fm9
  { bass: 37, notes: [49, 53, 56, 60, 65], arp: [61, 65, 68, 72, 68, 65, 77, 72] }, // DbMaj7
  { bass: 44, notes: [56, 60, 63, 67, 72], arp: [68, 72, 75, 79, 75, 72, 80, 79] }, // AbMaj7
  { bass: 39, notes: [51, 55, 58, 60, 67], arp: [63, 67, 70, 72, 70, 67, 75, 72] }, // Eb6
];

function main() {
  const rand = mulberry32(202607);
  const left = new Float32Array(TOTAL_SAMPLES);
  const right = new Float32Array(TOTAL_SAMPLES);

  // Precompute deterministic white noise buffer (loopable 2s)
  const noiseLen = SAMPLE_RATE * 2;
  const noiseBuf = new Float32Array(noiseLen);
  for (let i = 0; i < noiseLen; i++) noiseBuf[i] = rand() * 2 - 1;

  // Stateful simple low-pass filters for pad & bass warmth
  let lpL = 0;
  let lpR = 0;
  let hpNoisePrev = 0;
  let hpNoiseOut = 0;

  for (let i = 0; i < TOTAL_SAMPLES; i++) {
    const t = i / SAMPLE_RATE;
    const beatFloat = t / BEAT_SEC;
    const beatIdx = Math.floor(beatFloat);
    const beatPhase = beatFloat - beatIdx; // 0..1 inside current beat
    const barIdx = Math.floor(beatIdx / 4);
    const chord = CHORDS[barIdx % CHORDS.length];

    // Section envelopes
    const isIntro = t < 4.5;
    const isBuild = t >= 28.0 && t < 30.0;
    const isDrop = t >= 30.0 && t < 42.0;
    const isPillar2 = t >= 42.0 && t < 66.0;
    const isOutro = t >= 66.0;

    // Master fade in / out
    let masterEnv = 1.0;
    if (t < 0.6) masterEnv = t / 0.6;
    if (t > 70.0) masterEnv = Math.max(0, 1 - (t - 70.0) / 2.2);

    // Sidechain ducking on every quarter-note beat (stronger during drop & main groove)
    const duckDepth = isIntro || isOutro ? 0.22 : isDrop ? 0.72 : 0.55;
    const sidechain = 1 - duckDepth * Math.exp(-beatPhase * 6.5);

    // 1. Punchy 4-on-the-floor Kick (135 Hz -> 44 Hz pitch drop)
    let kick = 0;
    const kickActive = !isIntro && !isBuild && !isOutro;
    if (kickActive && beatPhase < 0.42) {
      const kt = beatPhase * BEAT_SEC;
      const freqEnv = 44 + 92 * Math.exp(-kt * 36);
      const ampEnv = Math.exp(-kt * 11.5);
      // Integrated phase approx for clean thump
      const phase = 2 * Math.PI * (44 * kt + (92 / 36) * (1 - Math.exp(-kt * 36)));
      kick = Math.sin(phase) * ampEnv * (isDrop ? 0.56 : 0.44);
    }

    // 2. Warm Rolling Off-Beat Bass (8th notes)
    let bass = 0;
    const eighthPhase = (beatFloat * 2) % 1;
    const eighthIdx = Math.floor(beatFloat * 2);
    const bassFreq = midiToFreq(chord.bass + (isDrop && eighthIdx % 4 === 3 ? 12 : 0));
    const bassPluck = Math.exp(-eighthPhase * (isIntro || isOutro ? 3.5 : 6.0));
    const bassLevel = isIntro ? 0.14 : isOutro ? 0.16 : isDrop ? 0.34 : isPillar2 ? 0.25 : 0.28;
    const rawBass =
      0.72 * Math.sin(2 * Math.PI * bassFreq * t) +
      0.28 * Math.sin(2 * Math.PI * bassFreq * 2 * t);
    bass = rawBass * bassPluck * bassLevel * sidechain;

    // 3. Lush Stereo Chord Pad / Plucks
    let padL = 0;
    let padR = 0;
    const pluckEnv = 0.35 + 0.65 * Math.exp(-eighthPhase * 5.0);
    for (let n = 0; n < chord.notes.length; n++) {
      const f = midiToFreq(chord.notes[n]);
      const detune = n % 2 === 0 ? 1.0022 : 0.9978;
      const s1 = Math.sin(2 * Math.PI * f * t);
      const s2 = Math.sin(2 * Math.PI * f * detune * t);
      const pan = 0.5 + ((n / (chord.notes.length - 1)) - 0.5) * 0.65;
      padL += s1 * (1 - pan) + s2 * pan * 0.5;
      padR += s2 * pan + s1 * (1 - pan) * 0.5;
    }
    const padScale = (isDrop ? 0.095 : isPillar2 ? 0.068 : 0.078) * sidechain * (isIntro ? 0.85 : pluckEnv);
    padL *= padScale;
    padR *= padScale;

    // 4. Melodic Festival Arpeggio (16th notes)
    let arpL = 0;
    let arpR = 0;
    const sixteenthFloat = beatFloat * 4;
    const sixteenthIdx = Math.floor(sixteenthFloat);
    const sixteenthPhase = sixteenthFloat - sixteenthIdx;
    const arpMidi = chord.arp[sixteenthIdx % chord.arp.length] + (isDrop ? 12 : 0);
    const arpFreq = midiToFreq(arpMidi);
    const arpEnv = Math.exp(-sixteenthPhase * 8.5);
    const arpLevel = isIntro ? 0.03 : isOutro ? 0.04 : isDrop ? 0.125 : isPillar2 ? 0.045 : 0.075;
    const arpWave =
      0.75 * Math.sin(2 * Math.PI * arpFreq * t) +
      0.25 * Math.sin(2 * Math.PI * arpFreq * 2 * t);
    const arpPan = 0.5 + 0.35 * Math.sin(sixteenthIdx * 0.9);
    arpL = arpWave * arpEnv * arpLevel * (1 - arpPan) * 1.4;
    arpR = arpWave * arpEnv * arpLevel * arpPan * 1.4;

    // 5. Crisp Hi-Hat (off-beat 8ths + light 16ths in drop) & Clap on beats 2 & 4
    const nRaw = noiseBuf[i % noiseLen];
    hpNoiseOut = 0.82 * (hpNoiseOut + nRaw - hpNoisePrev);
    hpNoisePrev = nRaw;

    let hats = 0;
    if (!isIntro && !isOutro) {
      if (eighthIdx % 2 === 1 && eighthPhase < 0.45) {
        hats += hpNoiseOut * Math.exp(-eighthPhase * 22) * (isDrop ? 0.14 : 0.095);
      }
      if (isDrop && sixteenthPhase < 0.3) {
        hats += hpNoiseOut * Math.exp(-sixteenthPhase * 28) * 0.055;
      }
    }

    let clap = 0;
    if (!isIntro && !isBuild && !isOutro && beatIdx % 2 === 1 && beatPhase < 0.35) {
      clap = hpNoiseOut * Math.exp(-beatPhase * 18) * (isDrop ? 0.19 : 0.13);
    }

    // 6. Build-Up Snare Roll + Rising Filter Sweep (28.0s -> 30.0s)
    let riser = 0;
    if (isBuild) {
      const prog = (t - 28.0) / 2.0; // 0 -> 1
      const subdiv = prog < 0.5 ? 4 : 8; // 16ths then 32nds
      const rollPhase = (beatFloat * subdiv) % 1;
      const snareRoll = hpNoiseOut * Math.exp(-rollPhase * 12) * (0.08 + 0.18 * prog);
      const sweepFreq = 220 + prog * 900;
      const sweepTone = Math.sin(2 * Math.PI * sweepFreq * t) * prog * 0.11;
      riser = snareRoll + sweepTone;
    }

    // Gentle low-pass smoothing on stereo sum to keep highs silky
    const mixL = kick + bass + padL + arpL + hats * 0.9 + clap * 0.85 + riser;
    const mixR = kick + bass + padR + arpR + hats * 1.1 + clap * 1.15 + riser;

    const alpha = isDrop ? 0.48 : 0.36;
    lpL = lpL + alpha * (mixL - lpL);
    lpR = lpR + alpha * (mixR - lpR);

    // Soft-clip master limiter -> ~ -1.5 dBFS
    left[i] = Math.tanh(lpL * 1.15) * 0.84 * masterEnv;
    right[i] = Math.tanh(lpR * 1.15) * 0.84 * masterEnv;
  }

  // Write standard 16-bit PCM Stereo WAV
  const dataBytes = TOTAL_SAMPLES * 4;
  const buf = Buffer.alloc(44 + dataBytes);
  buf.write('RIFF', 0);
  buf.writeUInt32LE(36 + dataBytes, 4);
  buf.write('WAVE', 8);
  buf.write('fmt ', 12);
  buf.writeUInt32LE(16, 16); // PCM chunk size
  buf.writeUInt16LE(1, 20); // PCM format
  buf.writeUInt16LE(2, 22); // Stereo
  buf.writeUInt32LE(SAMPLE_RATE, 24);
  buf.writeUInt32LE(SAMPLE_RATE * 4, 28); // Byte rate
  buf.writeUInt16LE(4, 32); // Block align
  buf.writeUInt16LE(16, 34); // Bits per sample
  buf.write('data', 36);
  buf.writeUInt32LE(dataBytes, 40);

  let offset = 44;
  for (let i = 0; i < TOTAL_SAMPLES; i++) {
    const lInt = Math.max(-32767, Math.min(32767, Math.round(left[i] * 32767)));
    const rInt = Math.max(-32767, Math.min(32767, Math.round(right[i] * 32767)));
    buf.writeInt16LE(lInt, offset);
    buf.writeInt16LE(rInt, offset + 2);
    offset += 4;
  }

  fs.writeFileSync(OUT_PATH, buf);
  console.log(`Generated ${OUT_PATH} (${(buf.length / (1024 * 1024)).toFixed(2)} MB, ${DURATION_SEC}s @ ${BPM} BPM)`);
}

main();
