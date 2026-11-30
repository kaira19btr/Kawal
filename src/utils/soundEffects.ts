// Modern Futuristic WebAudio UI Sound Engine (Glass Harmonic + Sub-Bass + Filtered Air Transient)

const MUTE_KEY = 'kawal_sound_muted';
const THEME_KEY = 'kawal_sound_theme';

export type SoundTheme = 'aurora_glass' | 'tactile_mech' | 'deep_orbit';

export const SOUND_THEME_META: Record<
  SoundTheme,
  { label: string; shortLabel: string; description: string }
> = {
  aurora_glass: {
    label: 'Aurora Glass',
    shortLabel: 'Kaca',
    description: 'Resonansi kaca kristal hangat dengan sub-bass halus & kilau harmonis',
  },
  tactile_mech: {
    label: 'Taktil Presisi',
    shortLabel: 'Taktil',
    description: 'Ketukan taktil lembut ala tombol presisi dengan nada konfirmasi bersih',
  },
  deep_orbit: {
    label: 'Orbit Dalam',
    shortLabel: 'Orbit',
    description: 'Nada konsol futuristik bernada rendah dengan sapuan ruang angkasa',
  },
};

class SoundEffectsEngine {
  private ctx: AudioContext | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private muted: boolean = false;
  private theme: SoundTheme = 'aurora_glass';
  private initialized = false;

  constructor() {
    try {
      this.muted = localStorage.getItem(MUTE_KEY) === 'true';
      const savedTheme = localStorage.getItem(THEME_KEY) as SoundTheme | null;
      if (savedTheme && savedTheme in SOUND_THEME_META) {
        this.theme = savedTheme;
      }
    } catch {
      this.muted = false;
      this.theme = 'aurora_glass';
    }
  }

  private getContext(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => undefined);
    }
    return this.ctx;
  }

  private getNoiseBuffer(ctx: AudioContext): AudioBuffer | null {
    if (this.noiseBuffer && this.noiseBuffer.sampleRate === ctx.sampleRate) {
      return this.noiseBuffer;
    }
    try {
      const length = Math.floor(ctx.sampleRate * 0.25);
      const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < length; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      this.noiseBuffer = buffer;
      return buffer;
    } catch {
      return null;
    }
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public getTheme(): SoundTheme {
    return this.theme;
  }

  public setTheme(next: SoundTheme) {
    this.theme = next;
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      // ignore
    }
    if (!this.muted) {
      this.playSuccess();
    }
  }

  public cycleTheme(): SoundTheme {
    const order: SoundTheme[] = ['aurora_glass', 'tactile_mech', 'deep_orbit'];
    const idx = order.indexOf(this.theme);
    const next = order[(idx + 1) % order.length];
    this.setTheme(next);
    return next;
  }

  public toggleMute(): boolean {
    this.muted = !this.muted;
    try {
      localStorage.setItem(MUTE_KEY, String(this.muted));
    } catch {
      // ignore
    }
    if (!this.muted) {
      this.playTab();
    }
    return this.muted;
  }

  /** Warm shaped oscillator with smooth attack/release and gentle lowpass filter */
  private playTone(options: {
    freq: number;
    endFreq?: number;
    duration: number;
    type?: OscillatorType;
    volume?: number;
    delay?: number;
    attack?: number;
    filterFreq?: number;
    filterEndFreq?: number;
    q?: number;
  }) {
    const ctx = this.getContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime + (options.delay ?? 0);
      const attack = options.attack ?? 0.008;
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = options.type ?? 'sine';
      osc.frequency.setValueAtTime(Math.max(24, options.freq), now);
      if (options.endFreq) {
        osc.frequency.exponentialRampToValueAtTime(
          Math.max(24, options.endFreq),
          now + options.duration
        );
      }

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(options.filterFreq ?? 2200, now);
      if (options.filterEndFreq) {
        filter.frequency.exponentialRampToValueAtTime(
          Math.max(80, options.filterEndFreq),
          now + options.duration
        );
      }
      filter.Q.setValueAtTime(options.q ?? 1.2, now);

      const vol = options.volume ?? 0.04;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(vol, now + attack);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + options.duration);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + options.duration + 0.02);
    } catch {
      // ignore audio failures
    }
  }

  /** Subtle bandpass-filtered air/tactile transient for organic crispness */
  private playTransient(options: {
    bandFreq: number;
    q?: number;
    duration: number;
    volume?: number;
    delay?: number;
  }) {
    const ctx = this.getContext();
    if (!ctx) return;
    const buffer = this.getNoiseBuffer(ctx);
    if (!buffer) return;
    try {
      const now = ctx.currentTime + (options.delay ?? 0);
      const src = ctx.createBufferSource();
      src.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(options.bandFreq, now);
      filter.Q.setValueAtTime(options.q ?? 2.2, now);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(options.volume ?? 0.022, now + 0.003);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + options.duration);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      src.start(now);
      src.stop(now + options.duration + 0.01);
    } catch {
      // ignore
    }
  }

  /** Soft FM glass chime (carrier + gentle harmonic modulator) */
  private playGlassChime(options: {
    freq: number;
    ratio?: number;
    modIndex?: number;
    duration: number;
    volume?: number;
    delay?: number;
  }) {
    const ctx = this.getContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime + (options.delay ?? 0);
      const carrier = ctx.createOscillator();
      const mod = ctx.createOscillator();
      const modGain = ctx.createGain();
      const outGain = ctx.createGain();

      carrier.type = 'sine';
      carrier.frequency.setValueAtTime(options.freq, now);

      mod.type = 'sine';
      mod.frequency.setValueAtTime(options.freq * (options.ratio ?? 2.0), now);

      const modDepth = options.freq * (options.modIndex ?? 0.35);
      modGain.gain.setValueAtTime(modDepth, now);
      modGain.gain.exponentialRampToValueAtTime(0.5, now + options.duration * 0.65);

      const vol = options.volume ?? 0.032;
      outGain.gain.setValueAtTime(0.0001, now);
      outGain.gain.linearRampToValueAtTime(vol, now + 0.006);
      outGain.gain.exponentialRampToValueAtTime(0.0001, now + options.duration);

      mod.connect(modGain);
      modGain.connect(carrier.frequency);
      carrier.connect(outGain);
      outGain.connect(ctx.destination);

      mod.start(now);
      carrier.start(now);
      mod.stop(now + options.duration + 0.02);
      carrier.stop(now + options.duration + 0.02);
    } catch {
      // ignore
    }
  }

  /** Button & control click */
  public playClick() {
    if (this.theme === 'tactile_mech') {
      this.playTone({ freq: 195, endFreq: 88, duration: 0.038, type: 'sine', volume: 0.055, attack: 0.002, filterFreq: 900 });
      this.playTransient({ bandFreq: 1850, q: 3.2, duration: 0.018, volume: 0.028 });
      return;
    }
    if (this.theme === 'deep_orbit') {
      this.playTone({ freq: 155, endFreq: 105, duration: 0.065, type: 'sine', volume: 0.055, attack: 0.004, filterFreq: 800 });
      this.playGlassChime({ freq: 392, ratio: 1.5, modIndex: 0.18, duration: 0.06, volume: 0.018 });
      return;
    }
    // aurora_glass (default): warm sub-pop + crystal tap
    this.playTone({ freq: 240, endFreq: 130, duration: 0.042, type: 'sine', volume: 0.042, attack: 0.003, filterFreq: 1100 });
    this.playGlassChime({ freq: 659.25, ratio: 2.0, modIndex: 0.22, duration: 0.055, volume: 0.018 });
    this.playTransient({ bandFreq: 2400, q: 2.0, duration: 0.015, volume: 0.012 });
  }

  /** Switching tabs / sidebar modules */
  public playTab() {
    if (this.theme === 'tactile_mech') {
      this.playTone({ freq: 220, endFreq: 115, duration: 0.045, type: 'sine', volume: 0.05, attack: 0.002 });
      this.playTransient({ bandFreq: 1600, q: 2.4, duration: 0.025, volume: 0.024 });
      this.playTone({ freq: 523.25, endFreq: 659.25, duration: 0.075, type: 'sine', volume: 0.024, delay: 0.02, filterFreq: 1800 });
      return;
    }
    if (this.theme === 'deep_orbit') {
      this.playTone({ freq: 146.83, endFreq: 220, duration: 0.14, type: 'triangle', volume: 0.04, filterFreq: 750, filterEndFreq: 1500 });
      this.playGlassChime({ freq: 329.63, ratio: 2.0, modIndex: 0.2, duration: 0.15, volume: 0.024, delay: 0.03 });
      return;
    }
    // aurora_glass: velvety air swoosh + warm fifth chime
    this.playTransient({ bandFreq: 1200, q: 1.1, duration: 0.075, volume: 0.018 });
    this.playTone({ freq: 329.63, endFreq: 493.88, duration: 0.1, type: 'sine', volume: 0.03, filterFreq: 1600 });
    this.playGlassChime({ freq: 659.25, ratio: 1.5, modIndex: 0.2, duration: 0.12, volume: 0.022, delay: 0.03 });
  }

  /** Opening detail / audit / metric modals */
  public playModalOpen() {
    if (this.theme === 'tactile_mech') {
      this.playTone({ freq: 293.66, duration: 0.08, type: 'sine', volume: 0.036, filterFreq: 1400 });
      this.playTone({ freq: 440, duration: 0.12, type: 'sine', volume: 0.03, delay: 0.035, filterFreq: 1800 });
      this.playTransient({ bandFreq: 2000, q: 2.0, duration: 0.02, volume: 0.016 });
      return;
    }
    if (this.theme === 'deep_orbit') {
      this.playTone({ freq: 130.81, endFreq: 196, duration: 0.19, type: 'sine', volume: 0.048, filterFreq: 900 });
      this.playGlassChime({ freq: 293.66, ratio: 2.0, modIndex: 0.25, duration: 0.22, volume: 0.028, delay: 0.03 });
      this.playGlassChime({ freq: 440, ratio: 2.0, modIndex: 0.15, duration: 0.24, volume: 0.02, delay: 0.065 });
      return;
    }
    // aurora_glass: soft airy bloom + glass harmonic interval
    this.playTransient({ bandFreq: 950, q: 0.9, duration: 0.09, volume: 0.015 });
    this.playGlassChime({ freq: 440, ratio: 2.0, modIndex: 0.25, duration: 0.16, volume: 0.026 });
    this.playGlassChime({ freq: 659.25, ratio: 2.0, modIndex: 0.18, duration: 0.2, volume: 0.022, delay: 0.04 });
  }

  /** Switching RBAC role */
  public playRoleSwitch() {
    if (this.theme === 'deep_orbit') {
      this.playTone({ freq: 196, duration: 0.1, type: 'sine', volume: 0.042 });
      this.playGlassChime({ freq: 293.66, duration: 0.14, volume: 0.028, delay: 0.07 });
      this.playGlassChime({ freq: 392.0, duration: 0.2, volume: 0.026, delay: 0.14 });
      return;
    }
    this.playGlassChime({ freq: 392.0, ratio: 2, modIndex: 0.2, duration: 0.11, volume: 0.028 });
    this.playGlassChime({ freq: 523.25, ratio: 2, modIndex: 0.2, duration: 0.13, volume: 0.028, delay: 0.065 });
    this.playGlassChime({ freq: 783.99, ratio: 1.5, modIndex: 0.15, duration: 0.2, volume: 0.024, delay: 0.13 });
  }

  /** Completed action / approval / report submitted */
  public playSuccess() {
    if (this.theme === 'deep_orbit') {
      this.playTone({ freq: 174.61, duration: 0.24, type: 'sine', volume: 0.042 });
      this.playGlassChime({ freq: 349.23, ratio: 2, modIndex: 0.2, duration: 0.22, volume: 0.028, delay: 0.05 });
      this.playGlassChime({ freq: 523.25, ratio: 2, modIndex: 0.15, duration: 0.28, volume: 0.026, delay: 0.11 });
      return;
    }
    // Warm major-9th ascending glass chord
    this.playTone({ freq: 261.63, duration: 0.2, type: 'sine', volume: 0.032, filterFreq: 1400 });
    this.playGlassChime({ freq: 523.25, ratio: 2, modIndex: 0.22, duration: 0.18, volume: 0.026, delay: 0.02 });
    this.playGlassChime({ freq: 659.25, ratio: 2, modIndex: 0.18, duration: 0.22, volume: 0.024, delay: 0.085 });
    this.playGlassChime({ freq: 783.99, ratio: 2, modIndex: 0.14, duration: 0.26, volume: 0.022, delay: 0.145 });
  }

  /** Warm low pulse for warnings/post-hash anomaly (no harsh sawtooth buzz) */
  public playAlert() {
    this.playTone({
      freq: 220,
      endFreq: 146.83,
      duration: 0.16,
      type: 'triangle',
      volume: 0.045,
      filterFreq: 850,
      filterEndFreq: 420,
    });
    this.playTone({
      freq: 196,
      endFreq: 130.81,
      duration: 0.19,
      type: 'triangle',
      volume: 0.042,
      delay: 0.15,
      filterFreq: 750,
      filterEndFreq: 360,
    });
    this.playGlassChime({
      freq: 311.13,
      ratio: 1.41,
      modIndex: 0.35,
      duration: 0.18,
      volume: 0.022,
      delay: 0.02,
    });
  }

  /** Cinematic futuristic biometric scan & harmonic lock sequence on login */
  public playLogin() {
    const isOrbit = this.theme === 'deep_orbit';
    const root = isOrbit ? 146.83 : 196.0; // D3 or G3

    // Stage 1: warm sub-bass swell + soft air sweep (logo HUD ring spin-up)
    this.playTone({
      freq: root * 0.75,
      endFreq: root,
      duration: 0.45,
      type: 'sine',
      volume: 0.045,
      attack: 0.05,
      filterFreq: 680,
    });
    this.playTransient({
      bandFreq: isOrbit ? 700 : 1100,
      q: 1.0,
      duration: 0.22,
      volume: 0.018,
      delay: 0.05,
    });

    // Stage 2: 3 soft crystalline scan pulses aligned with the laser sweep
    this.playGlassChime({ freq: root * 2, ratio: 2, modIndex: 0.25, duration: 0.14, volume: 0.022, delay: 0.2 });
    this.playGlassChime({ freq: root * 2.5, ratio: 2, modIndex: 0.22, duration: 0.14, volume: 0.022, delay: 0.34 });
    this.playGlassChime({ freq: root * 3, ratio: 2, modIndex: 0.18, duration: 0.16, volume: 0.024, delay: 0.48 });

    // Stage 3: lush cryptographic verification chord
    this.playTone({
      freq: root * 2,
      duration: 0.42,
      type: 'sine',
      volume: 0.036,
      delay: 0.62,
      attack: 0.02,
      filterFreq: 1600,
    });
    this.playGlassChime({
      freq: root * 3,
      ratio: 2,
      modIndex: 0.16,
      duration: 0.44,
      volume: 0.028,
      delay: 0.64,
    });
    this.playGlassChime({
      freq: root * 4,
      ratio: 1.5,
      modIndex: 0.12,
      duration: 0.48,
      volume: 0.022,
      delay: 0.67,
    });
  }

  public bindGlobalClicks() {
    if (this.initialized || typeof document === 'undefined') return;
    this.initialized = true;
    document.addEventListener(
      'click',
      (e) => {
        const target = e.target as HTMLElement | null;
        if (!target) return;
        const interactive = target.closest('button, a, [role="button"], select');
        if (interactive && !interactive.hasAttribute('data-silent')) {
          this.playClick();
        }
      },
      { passive: true }
    );
  }
}

export const soundEffects = new SoundEffectsEngine();
