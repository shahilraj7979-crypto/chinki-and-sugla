/**
 * "Surili Akhiyon Wale" — Warm Felt Grand Piano & Acoustic Arpeggio Instrumental
 * Key: E Major • Expressive Bollywood Ballad Phrasing
 * Uses multi-harmonic piano synthesis, dynamic hammer filter, fingerpicked
 * chord arpeggios, and a generated warm hall reverb (ConvolverNode).
 * Never starts automatically — only plays after user interaction.
 */

const NOTE = {
  E2: 82.41,
  A2: 110.0,
  B2: 123.47,
  C3s: 138.59,
  D3s: 155.56,
  E3: 164.81,
  F3s: 185.0,
  G3s: 207.65,
  A3: 220.0,
  B3: 246.94,
  C4s: 277.18,
  D4s: 311.13,
  E4: 329.63,
  F4s: 369.99,
  G4s: 415.3,
  A4: 440.0,
  B4: 493.88,
  C5s: 554.37,
  D5s: 622.25,
  E5: 659.25,
};

// Fingerpicked romantic accompaniment chords in E Major
const CHORDS = {
  E: [NOTE.E3, NOTE.B3, NOTE.E4, NOTE.G3s],
  B: [NOTE.B2, NOTE.F3s, NOTE.B3, NOTE.D4s],
  A: [NOTE.A2, NOTE.E3, NOTE.A3, NOTE.C4s],
  Csm: [NOTE.C3s, NOTE.G3s, NOTE.C4s, NOTE.E4],
};

// [melodyFreq (0 = rest), steps, chordName (triggers soft fingerpicked arpeggio)]
// 1 step = 280ms
const SURILI_PIANO_SEQUENCE = [
  // Gentle Prelude Arpeggio
  [0, 1.5, "E"],
  [0, 1.5, "B"],

  // Intro hook: G# G# B F# | F# B E | E D# F#
  [NOTE.G4s, 1, "E"],
  [NOTE.G4s, 0.75],
  [NOTE.B4, 1.75],
  [NOTE.F4s, 2.25, "B"],
  [NOTE.F4s, 0.75],
  [NOTE.B4, 1.5],
  [NOTE.E4, 2.25, "A"],
  [NOTE.E4, 0.75],
  [NOTE.D4s, 1],
  [NOTE.F4s, 3, "B"],
  [0, 1],

  // "Su-ri-li akh-i-yon wa-le..."
  [NOTE.G4s, 1, "E"],
  [NOTE.G4s, 0.75],
  [NOTE.B4, 1.5],
  [NOTE.B4, 1.75],
  [NOTE.F4s, 1, "B"],
  [NOTE.F4s, 0.75],
  [NOTE.F4s, 1.75],
  [NOTE.G4s, 0.75],
  [NOTE.F4s, 0.75],
  [NOTE.E4, 3, "A"],
  [0, 1],

  // "Su-na hai te-ri akh-i-yon se..."
  [NOTE.G4s, 1, "E"],
  [NOTE.G4s, 0.75],
  [NOTE.B4, 1.5],
  [NOTE.B4, 1.75],
  [NOTE.F4s, 1, "B"],
  [NOTE.F4s, 0.75],
  [NOTE.F4s, 1.75],
  [NOTE.G4s, 0.75],
  [NOTE.F4s, 0.75],
  [NOTE.G4s, 3, "E"],
  [0, 1],

  // "Beh-ti hai neen-dein aur neen-don mein sap-ne..."
  [NOTE.G4s, 0.9, "E"],
  [NOTE.B4, 0.9],
  [NOTE.B4, 0.9],
  [NOTE.B4, 1.1],
  [NOTE.C5s, 2, "Csm"],
  [NOTE.C5s, 0.9],
  [NOTE.B4, 1],
  [NOTE.C5s, 1.1],
  [NOTE.D5s, 2, "B"],
  [NOTE.D5s, 1],
  [NOTE.C5s, 0.85],
  [NOTE.D5s, 1],
  [NOTE.C5s, 0.85],
  [NOTE.B4, 3.2, "E"],
  [0, 1],

  // "Every time I look into your eyes, I see my paradise..."
  [NOTE.F4s, 0.85, "B"],
  [NOTE.G4s, 0.85],
  [NOTE.G4s, 0.9],
  [NOTE.G4s, 0.9],
  [NOTE.G4s, 0.9],
  [NOTE.B4, 1.5],
  [NOTE.F4s, 2.2, "B"],
  [NOTE.F4s, 0.85],
  [NOTE.B4, 1.5],
  [NOTE.E4, 2.0, "A"],
  [NOTE.E4, 0.85],
  [NOTE.D4s, 0.9],
  [NOTE.F4s, 3.6, "E"],
  [0, 2],
];

const STEP_MS = 280;

class AmbientMelodyPlayer {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.reverbNode = null;
    this.reverbGain = null;
    this.isPlaying = false;
    this.volume = 0.65;
    this.timerId = null;
    this.index = 0;
  }

  createHallImpulse(ctx, duration = 2.2, decay = 2.8) {
    const sampleRate = ctx.sampleRate;
    const length = Math.floor(sampleRate * duration);
    const impulse = ctx.createBuffer(2, length, sampleRate);
    for (let ch = 0; ch < 2; ch += 1) {
      const data = impulse.getChannelData(ch);
      for (let i = 0; i < length; i += 1) {
        const env = Math.pow(1 - i / length, decay);
        data[i] = (Math.random() * 2 - 1) * env;
      }
    }
    return impulse;
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.volume * 0.42;

      // Warm concert hall reverb for felt piano & guitar
      this.reverbNode = this.ctx.createConvolver();
      this.reverbNode.buffer = this.createHallImpulse(this.ctx, 2.1, 2.9);

      const wetFilter = this.ctx.createBiquadFilter();
      wetFilter.type = "lowpass";
      wetFilter.frequency.value = 1800;

      this.reverbGain = this.ctx.createGain();
      this.reverbGain.gain.value = 0.34;

      this.reverbNode.connect(wetFilter);
      wetFilter.connect(this.reverbGain);
      this.reverbGain.connect(this.masterGain);

      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  playFeltPianoNote(freq, durationSec, velocity = 0.38) {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || !freq) return;

    const now = ctx.currentTime;
    const ringTime = Math.max(1.2, durationSec + 0.85);

    // Subtle unison chorus pair + warm 2nd harmonic
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const harmonic = ctx.createOscillator();

    osc1.type = "triangle";
    osc1.frequency.setValueAtTime(freq, now);

    osc2.type = "sine";
    osc2.frequency.setValueAtTime(freq * 1.0018, now); // gentle warm detune

    harmonic.type = "sine";
    harmonic.frequency.setValueAtTime(freq * 2, now);

    const osc2Gain = ctx.createGain();
    osc2Gain.gain.setValueAtTime(0.65, now);

    const harmGain = ctx.createGain();
    harmGain.gain.setValueAtTime(0.16, now);
    harmGain.gain.exponentialRampToValueAtTime(0.01, now + 0.45);

    // Dynamic piano hammer filter: bright on strike, warm on sustain
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(2400, now);
    filter.frequency.exponentialRampToValueAtTime(620, now + ringTime * 0.75);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(velocity, now + 0.014);
    env.gain.exponentialRampToValueAtTime(velocity * 0.42, now + 0.28);
    env.gain.exponentialRampToValueAtTime(0.0006, now + ringTime);

    osc1.connect(filter);
    osc2.connect(osc2Gain);
    osc2Gain.connect(filter);
    harmonic.connect(harmGain);
    harmGain.connect(filter);

    filter.connect(env);
    env.connect(this.masterGain);
    if (this.reverbNode) {
      env.connect(this.reverbNode);
    }

    osc1.start(now);
    osc2.start(now);
    harmonic.start(now);
    osc1.stop(now + ringTime + 0.05);
    osc2.stop(now + ringTime + 0.05);
    harmonic.stop(now + ringTime + 0.05);
  }

  playGuitarArpeggio(chordName) {
    const notes = CHORDS[chordName];
    const ctx = this.ensureContext();
    if (!notes || !ctx || !this.masterGain) return;

    notes.forEach((freq, idx) => {
      const startAt = ctx.currentTime + idx * 0.16;
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const env = ctx.createGain();

      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, startAt);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(1150, startAt);
      filter.frequency.exponentialRampToValueAtTime(340, startAt + 1.1);

      env.gain.setValueAtTime(0.0001, startAt);
      env.gain.linearRampToValueAtTime(0.11, startAt + 0.012);
      env.gain.exponentialRampToValueAtTime(0.0005, startAt + 1.4);

      osc.connect(filter);
      filter.connect(env);
      env.connect(this.masterGain);
      if (this.reverbNode) {
        env.connect(this.reverbNode);
      }

      osc.start(startAt);
      osc.stop(startAt + 1.45);
    });
  }

  tick = () => {
    if (!this.isPlaying) return;
    const [freq, steps, chordName] =
      SURILI_PIANO_SEQUENCE[this.index % SURILI_PIANO_SEQUENCE.length];
    const durationMs = steps * STEP_MS;

    if (freq > 0) {
      this.playFeltPianoNote(freq, durationMs / 1000, 0.36);
    }
    if (chordName) {
      this.playGuitarArpeggio(chordName);
    }

    this.index = (this.index + 1) % SURILI_PIANO_SEQUENCE.length;
    this.timerId = window.setTimeout(this.tick, durationMs);
  };

  start() {
    if (this.isPlaying) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.isPlaying = true;
    this.tick();
  }

  pause() {
    this.isPlaying = false;
    if (this.timerId) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
  }

  setVolume(val) {
    this.volume = Math.max(0, Math.min(1, val));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume * 0.42, this.ctx.currentTime, 0.05);
    }
  }
}

export const ambientMelody = new AmbientMelodyPlayer();
