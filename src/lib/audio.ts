import type { Season } from '../types/game';

export type MusicMood = 'nursery' | 'spring' | 'summer' | 'autumn' | 'winter' | 'movie';

// Warm felt-piano / ambient string progressions (MIDI frequencies)
const PROGRESSIONS: Record<MusicMood, number[][]> = {
  nursery: [
    [174.61, 220.0, 261.63, 329.63], // Fmaj7
    [146.83, 220.0, 261.63, 329.63], // Dm9
    [233.08, 293.66, 349.23, 440.0], // Bbmaj7
    [196.0, 246.94, 293.66, 349.23], // G7sus/C
  ],
  spring: [
    [261.63, 329.63, 392.0, 493.88], // Cmaj7
    [220.0, 261.63, 329.63, 392.0], // Am7
    [174.61, 220.0, 261.63, 329.63], // Fmaj7
    [196.0, 246.94, 293.66, 392.0], // Gadd9
  ],
  summer: [
    [196.0, 246.94, 293.66, 369.99], // Gmaj7
    [164.81, 246.94, 293.66, 392.0], // Em7
    [261.63, 329.63, 392.0, 493.88], // Cmaj7
    [146.83, 220.0, 293.66, 369.99], // Dmaj7
  ],
  autumn: [
    [220.0, 261.63, 329.63, 392.0], // Am7
    [174.61, 220.0, 261.63, 329.63], // Fmaj7
    [146.83, 220.0, 261.63, 349.23], // Dm7
    [164.81, 246.94, 329.63, 392.0], // Em7
  ],
  winter: [
    [146.83, 220.0, 261.63, 329.63], // Dm9
    [174.61, 220.0, 261.63, 329.63], // Fmaj7
    [220.0, 261.63, 329.63, 440.0], // Am
    [196.0, 246.94, 293.66, 392.0], // G
  ],
  movie: [
    [174.61, 261.63, 329.63, 440.0], // Fmaj9
    [196.0, 246.94, 329.63, 392.0], // C/G
    [220.0, 261.63, 329.63, 493.88], // Am9
    [146.83, 220.0, 293.66, 392.0], // Dsus
  ],
};

class AmbientAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private muted = false;
  private volume = 0.7;
  private musicTimer: number | null = null;
  private chordIndex = 0;
  private arpStep = 0;
  private mood: MusicMood = 'nursery';
  private started = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(
        this.muted ? 0 : this.volume,
        this.ctx.currentTime
      );
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public getVolume(): number {
    return this.volume;
  }

  public setMuted(m: boolean): void {
    this.muted = m;
    if (this.ctx && this.masterGain) {
      this.masterGain.gain.setTargetAtTime(
        m ? 0 : this.volume,
        this.ctx.currentTime,
        0.15
      );
    }
    if (!m && this.started && this.musicTimer === null) {
      this.startAmbientMusic(this.mood);
    }
  }

  public setVolume(v: number): void {
    this.volume = Math.max(0, Math.min(1, v));
    if (this.ctx && this.masterGain && !this.muted) {
      this.masterGain.gain.setTargetAtTime(
        this.volume,
        this.ctx.currentTime,
        0.1
      );
    }
  }

  public setMoodForSeason(season: Season, eraNumber: number): void {
    if (eraNumber <= 1 && season === 'Winter') {
      this.mood = 'nursery';
      return;
    }
    if (season === 'Spring') this.mood = 'spring';
    else if (season === 'Summer') this.mood = 'summer';
    else if (season === 'Autumn') this.mood = 'autumn';
    else this.mood = 'winter';
  }

  public unlockAndStart(mood?: MusicMood): void {
    if (mood) this.mood = mood;
    this.started = true;
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (this.musicTimer === null) {
      this.startAmbientMusic(this.mood);
    }
  }

  private playPadChord(freqs: number[], durationSec: number, gainPeak: number): void {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(580, now);
    filter.frequency.linearRampToValueAtTime(860, now + durationSec * 0.45);
    filter.frequency.linearRampToValueAtTime(460, now + durationSec);

    const chordGain = ctx.createGain();
    chordGain.gain.setValueAtTime(0.0001, now);
    chordGain.gain.exponentialRampToValueAtTime(gainPeak, now + 1.4);
    chordGain.gain.setValueAtTime(gainPeak * 0.85, now + durationSec * 0.65);
    chordGain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec + 0.8);

    filter.connect(chordGain);
    chordGain.connect(this.masterGain);

    for (const f of freqs) {
      // Soft dual slightly-detuned sine/triangle voices for lush string pad shimmer
      const oscA = ctx.createOscillator();
      oscA.type = 'sine';
      oscA.frequency.setValueAtTime(f * 0.5, now);

      const oscB = ctx.createOscillator();
      oscB.type = 'triangle';
      oscB.frequency.setValueAtTime(f, now);
      oscB.detune.setValueAtTime(3.5, now);

      const gB = ctx.createGain();
      gB.gain.setValueAtTime(0.28, now);

      oscA.connect(filter);
      oscB.connect(gB);
      gB.connect(filter);

      oscA.start(now);
      oscB.start(now);
      oscA.stop(now + durationSec + 1.0);
      oscB.stop(now + durationSec + 1.0);
    }
  }

  private playPianoNote(freq: number, volume = 0.085, duration = 2.4, delay = 0): void {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime + delay;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1600, now);
    filter.frequency.exponentialRampToValueAtTime(420, now + duration);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.exponentialRampToValueAtTime(volume, now + 0.025);
    env.gain.exponentialRampToValueAtTime(volume * 0.35, now + 0.45);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    const osc1 = ctx.createOscillator();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq, now);

    const osc2 = ctx.createOscillator();
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * 2, now);
    const overtone = ctx.createGain();
    overtone.gain.setValueAtTime(0.18, now);

    osc1.connect(filter);
    osc2.connect(overtone);
    overtone.connect(filter);
    filter.connect(env);
    env.connect(this.masterGain);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + duration + 0.08);
    osc2.stop(now + duration + 0.08);
  }

  public startAmbientMusic(mood: MusicMood): void {
    this.mood = mood;
    this.started = true;
    if (this.musicTimer !== null) {
      return;
    }

    const tick = () => {
      if (this.muted || !this.ctx || this.ctx.state !== 'running') {
        return;
      }
      const prog = PROGRESSIONS[this.mood] ?? PROGRESSIONS.nursery;
      const chord = prog[this.chordIndex % prog.length];

      // Every 4 beats (4 * 950ms = 3.8s), breathe a new warm string pad chord
      if (this.arpStep % 4 === 0) {
        const peak = this.mood === 'movie' ? 0.07 : 0.048;
        this.playPadChord(chord, 4.4, peak);
        // Gentle root bass piano anchor
        this.playPianoNote(chord[0], 0.055, 3.2, 0.02);
      }

      // Delicate felt-piano melodic droplets floating above the pad
      const pickOrder = [0, 2, 1, 3, 2, 3, 1, 2];
      const noteIdx = pickOrder[this.arpStep % pickOrder.length];
      const octave = this.arpStep % 3 === 1 ? 2 : 1;
      const melodyChance = this.mood === 'movie' ? 0.92 : 0.72;
      if (Math.random() < melodyChance) {
        this.playPianoNote(
          chord[noteIdx % chord.length] * octave,
          this.mood === 'movie' ? 0.068 : 0.052,
          2.6,
          Math.random() * 0.06
        );
      }

      this.arpStep++;
      if (this.arpStep % 4 === 0) {
        this.chordIndex++;
      }
    };

    tick();
    this.musicTimer = window.setInterval(tick, 980);
  }

  public stopAmbientMusic(): void {
    if (this.musicTimer !== null) {
      window.clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  }

  // Subtle realistic paper slide swoosh on card choices
  private playPaperRustle(): void {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const length = Math.floor(ctx.sampleRate * 0.09);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / length);
    }

    const src = ctx.createBufferSource();
    src.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1100, ctx.currentTime);
    filter.Q.setValueAtTime(0.8, ctx.currentTime);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.032, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.09);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    src.start();
  }

  public playStart(): void {
    this.unlockAndStart('nursery');
    [261.63, 329.63, 392.0, 493.88].forEach((f, i) => {
      this.playPianoNote(f, 0.07, 2.2, i * 0.14);
    });
  }

  public playChoice(side: 'left' | 'right', positive: boolean): void {
    this.playPaperRustle();
    const base = side === 'left' ? 329.63 : 392.0;
    const second = positive ? base * 1.25 : base * 0.89;
    this.playPianoNote(base, 0.058, 1.4, 0.02);
    this.playPianoNote(second, 0.048, 1.8, 0.1);
  }

  public playKeepsake(): void {
    [523.25, 659.25, 783.99].forEach((f, i) => {
      this.playPianoNote(f, 0.06, 2.4, i * 0.12);
    });
  }

  public playStageBell(): void {
    [261.63, 392.0, 523.25].forEach((f, i) => {
      this.playPianoNote(f, 0.075, 3.4, i * 0.22);
    });
  }

  public playWakeUp(): void {
    this.mood = 'nursery';
    [261.63, 329.63, 392.0, 523.25, 659.25].forEach((f, i) => {
      this.playPianoNote(f, 0.065, 3.2, i * 0.18);
    });
  }
}

export const soundEngine = new AmbientAudioEngine();
