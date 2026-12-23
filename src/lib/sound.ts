/**
 * Subtle procedural Web Audio tactile feedback.
 * Muted by default until explicitly enabled by the user.
 */
class TactileAudio {
  private ctx: AudioContext | null = null;
  private enabled = false;

  public isEnabled(): boolean {
    return this.enabled;
  }

  public setEnabled(next: boolean): void {
    this.enabled = next;
    if (next) {
      this.ensureContext();
      this.playToggle(true);
    }
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public playHover(): void {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(280, now + 0.035);
    gain.gain.setValueAtTime(0.018, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.045);
  }

  public playClick(): void {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(110, now + 0.07);
    gain.gain.setValueAtTime(0.045, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.075);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.08);
  }

  public playOpen(): void {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.exponentialRampToValueAtTime(440, now + 0.11);
    gain.gain.setValueAtTime(0.03, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.13);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.14);
  }

  private playToggle(on: boolean): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(on ? 320 : 280, now);
    osc.frequency.exponentialRampToValueAtTime(on ? 540 : 180, now + 0.08);
    gain.gain.setValueAtTime(0.035, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.1);
  }
}

export const tactileAudio = new TactileAudio();

export const MUSIC_TRACKS = [
  {
    title: "GOD IS GOOD",
    artist: "Forrest Frank",
    src: "/god-is-good.mp3",
  },
  {
    title: "Endegena",
    artist: "Tsegaab Alemu",
    src: "/endegena.mp3",
  },
  {
    title: "Hidhaa Hikaa",
    artist: "Bereket Megersa",
    src: "/hidhaa-hikaa.mp3",
  },
  {
    title: "እኔ ያልዘመርኩኝ",
    artist: "Sofia Shibabaw",
    src: "/ene-yalzemeerkugn.mp3",
  },
] as const;

class BackgroundAudio {
  private audio: HTMLAudioElement | null = null;
  private currentTrackIndex = 0;

  public isPlaying(): boolean {
    return this.audio ? !this.audio.paused : false;
  }

  public setTrack(index: number): boolean {
    if (!Number.isInteger(index) || index < 0 || index >= MUSIC_TRACKS.length) {
      return false;
    }

    const audio = this.ensureAudio();
    if (!audio) return false;
    this.currentTrackIndex = index;
    audio.pause();
    audio.src = MUSIC_TRACKS[index].src;
    audio.load();
    return true;
  }

  private ensureAudio(): HTMLAudioElement | null {
    if (typeof window === "undefined") return null;
    if (!this.audio) {
      this.audio = new Audio(MUSIC_TRACKS[this.currentTrackIndex].src);
      this.audio.loop = true;
      this.audio.preload = "metadata";
      this.audio.volume = 0.42;
    }
    return this.audio;
  }

  public async play(): Promise<boolean> {
    const audio = this.ensureAudio();
    if (!audio) return false;
    try {
      await audio.play();
      return true;
    } catch {
      return false;
    }
  }

  public pause(): void {
    this.ensureAudio()?.pause();
  }

  public async toggle(): Promise<boolean> {
    if (this.isPlaying()) {
      this.pause();
      return false;
    }
    return this.play();
  }

  public async playTrack(index: number): Promise<boolean> {
    if (!this.setTrack(index)) return false;
    return this.play();
  }
}

export const backgroundAudio = new BackgroundAudio();
