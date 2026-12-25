class SoundEngine {
  private ctx: AudioContext | null = null;
  private muted = false;
  private lullabyTimer: number | null = null;
  private lullabyStep = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public setMuted(m: boolean): void {
    this.muted = m;
    if (m) {
      this.stopLullaby();
    }
  }

  public toggleMute(): boolean {
    this.setMuted(!this.muted);
    return this.muted;
  }

  public unlock(): void {
    this.ensureContext();
  }

  private playTone(
    freq: number,
    duration: number,
    volume = 0.08,
    type: OscillatorType = 'sine',
    delay = 0
  ): void {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.04);
  }

  public playStart(): void {
    // Warm music-box arpeggio (C major 9)
    [261.63, 329.63, 392.0, 493.88, 587.33].forEach((f, i) => {
      this.playTone(f, 0.55, 0.06, 'triangle', i * 0.07);
    });
  }

  public playChoice(side: 'left' | 'right', positive: boolean): void {
    if (side === 'left') {
      this.playTone(positive ? 440 : 349.23, 0.16, 0.055, 'triangle', 0);
      this.playTone(positive ? 554.37 : 293.66, 0.22, 0.05, 'sine', 0.06);
    } else {
      this.playTone(positive ? 493.88 : 392.0, 0.16, 0.055, 'triangle', 0);
      this.playTone(positive ? 659.25 : 329.63, 0.22, 0.05, 'sine', 0.06);
    }
  }

  public playKeepsake(): void {
    [587.33, 739.99, 880.0].forEach((f, i) => {
      this.playTone(f, 0.45, 0.055, 'sine', i * 0.065);
    });
  }

  public playChapterBell(): void {
    [261.63, 392.0, 523.25, 659.25].forEach((f, i) => {
      this.playTone(f, 0.9, 0.06, 'triangle', i * 0.11);
    });
  }

  public playWakeUp(): void {
    [392.0, 493.88, 587.33, 783.99].forEach((f, i) => {
      this.playTone(f, 1.1, 0.055, 'sine', i * 0.14);
    });
  }

  public startLullaby(): void {
    if (this.muted || this.lullabyTimer !== null) return;
    // Gentle music-box sequence echoing childhood to dawn
    const notes = [
      392.0, 329.63, 293.66, 329.63, 392.0, 440.0, 392.0, 0,
      329.63, 392.0, 523.25, 493.88, 440.0, 392.0, 329.63, 0,
      293.66, 329.63, 392.0, 493.88, 523.25, 587.33, 523.25, 0,
      440.0, 392.0, 329.63, 293.66, 261.63, 0, 0, 0,
    ];
    this.lullabyStep = 0;
    const playStep = () => {
      if (this.muted) {
        this.stopLullaby();
        return;
      }
      const f = notes[this.lullabyStep % notes.length];
      if (f > 0) {
        this.playTone(f, 0.65, 0.045, 'sine', 0);
        this.playTone(f * 0.5, 0.9, 0.022, 'triangle', 0);
      }
      this.lullabyStep++;
    };
    playStep();
    this.lullabyTimer = window.setInterval(playStep, 480);
  }

  public stopLullaby(): void {
    if (this.lullabyTimer !== null) {
      window.clearInterval(this.lullabyTimer);
      this.lullabyTimer = null;
    }
  }
}

export const soundEngine = new SoundEngine();
