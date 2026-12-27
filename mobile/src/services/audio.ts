class AudioService {
  private ctx: AudioContext | null = null;
  private bgmEl: HTMLAudioElement | null = null;
  private currentTrack: 'menu' | 'game' | null = null;
  private bgmVolume = 0.45;
  private sfxVolume = 0.75;
  private unlocked = false;
  private clickBuffer: AudioBuffer | null = null;

  setVolumes(bgm: number, sfx: number): void {
    this.bgmVolume = Math.max(0, Math.min(1, bgm));
    this.sfxVolume = Math.max(0, Math.min(1, sfx));
    if (this.bgmEl) {
      this.bgmEl.volume = this.bgmVolume;
    }
  }

  unlock(): void {
    if (this.unlocked) return;
    this.unlocked = true;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioCtx) {
      this.ctx = new AudioCtx();
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
      void this.preloadWav('./assets/audio/Click2.wav');
    }
    if (this.currentTrack && this.bgmEl && this.bgmEl.paused && this.bgmVolume > 0) {
      void this.bgmEl.play().catch(() => {});
    }
  }

  private async preloadWav(url: string): Promise<void> {
    if (!this.ctx) return;
    try {
      const res = await fetch(url);
      const buf = await res.arrayBuffer();
      this.clickBuffer = await this.ctx.decodeAudioData(buf);
    } catch {
      // ignore fallback to synthesized tone
    }
  }

  playBgm(track: 'menu' | 'game'): void {
    if (this.currentTrack === track && this.bgmEl) {
      if (this.unlocked && this.bgmEl.paused && this.bgmVolume > 0) {
        void this.bgmEl.play().catch(() => {});
      }
      return;
    }
    this.currentTrack = track;
    if (this.bgmEl) {
      this.bgmEl.pause();
      this.bgmEl.src = '';
    }
    const src = track === 'menu' ? './assets/audio/bgm_menu.mp3' : './assets/audio/bgm_game.mp3';
    const audio = new Audio(src);
    audio.loop = true;
    audio.volume = this.bgmVolume;
    this.bgmEl = audio;
    if (this.unlocked && this.bgmVolume > 0) {
      void audio.play().catch(() => {});
    }
  }

  stopBgm(): void {
    if (this.bgmEl) {
      this.bgmEl.pause();
    }
  }

  private ensureCtx(): AudioContext | null {
    if (this.sfxVolume <= 0.001) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  playClick(): void {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    if (this.clickBuffer) {
      const src = ctx.createBufferSource();
      src.buffer = this.clickBuffer;
      const gain = ctx.createGain();
      gain.gain.value = this.sfxVolume * 0.6;
      src.connect(gain).connect(ctx.destination);
      src.start();
      return;
    }
    this.tone(660, 0.06, 'triangle', 0.25);
  }

  playDiceStep(): void {
    this.playDiceBounce(1);
  }

  playDiceToss(): void {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    // Playful rapid hand-shake rattle as die launches upward
    this.tone(420 + Math.random() * 60, 0.045, 'triangle', 0.16, 0);
    this.tone(540 + Math.random() * 70, 0.05, 'triangle', 0.14, 0.055);
  }

  playDiceBounce(strength = 1): void {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const clamped = Math.max(0.25, Math.min(1.2, strength));
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    const baseFreq = 260 + (1 - clamped) * 140 + Math.random() * 50;
    osc.frequency.setValueAtTime(baseFreq, now);
    osc.frequency.exponentialRampToValueAtTime(92, now + 0.065);
    gain.gain.setValueAtTime(this.sfxVolume * 0.34 * clamped, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.075);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.08);
  }

  playChestOpen(): void {
    this.arpeggio([523.25, 659.25, 783.99, 1046.5], 0.07, 'sine', 0.26);
  }

  playBattleStart(): void {
    this.arpeggio([330, 392, 523.25], 0.06, 'sawtooth', 0.16);
  }

  playHit(isCrit = false): void {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = isCrit ? 'sawtooth' : 'square';
    osc.frequency.setValueAtTime(isCrit ? 480 : 220, now);
    osc.frequency.exponentialRampToValueAtTime(65, now + (isCrit ? 0.22 : 0.14));
    gain.gain.setValueAtTime(this.sfxVolume * (isCrit ? 0.35 : 0.24), now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + (isCrit ? 0.24 : 0.16));
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.25);
    if (isCrit) {
      this.tone(880, 0.18, 'triangle', 0.25, 0.04);
    }
  }

  playHurt(): void {
    this.tone(150, 0.18, 'sawtooth', 0.25);
    this.tone(110, 0.2, 'square', 0.18, 0.07);
  }

  playTrapSpike(): void {
    this.tone(720, 0.06, 'sawtooth', 0.24, 0);
    this.tone(160, 0.22, 'sawtooth', 0.3, 0.03);
    this.tone(95, 0.2, 'square', 0.22, 0.08);
  }

  playTrapFlame(): void {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    // Roaring low-mid fire burst + crackle
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(190, now);
    osc.frequency.exponentialRampToValueAtTime(55, now + 0.34);
    gain.gain.setValueAtTime(this.sfxVolume * 0.34, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.38);
    this.tone(520, 0.09, 'triangle', 0.16, 0.04);
    this.tone(360, 0.12, 'sawtooth', 0.16, 0.1);
  }

  playTrapSpring(): void {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    // Classic ascending spring "BOING!"
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(190, now);
    osc.frequency.exponentialRampToValueAtTime(640, now + 0.16);
    osc.frequency.exponentialRampToValueAtTime(340, now + 0.32);
    gain.gain.setValueAtTime(this.sfxVolume * 0.36, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.37);
  }

  playTrapCurse(): void {
    this.arpeggio([587.33, 466.16, 369.99, 261.63], 0.065, 'triangle', 0.24);
  }

  playHeal(): void {
    this.arpeggio([440, 554.37, 659.25, 880], 0.06, 'sine', 0.22);
  }

  playPortalUnlock(): void {
    this.arpeggio([392, 493.88, 587.33, 783.99, 987.77], 0.08, 'triangle', 0.24);
  }

  playVictory(): void {
    this.arpeggio([523.25, 659.25, 783.99, 1046.5, 1318.5], 0.09, 'triangle', 0.28);
  }

  playGameOver(): void {
    this.arpeggio([392, 349.23, 311.13, 261.63], 0.14, 'sawtooth', 0.18);
  }

  private tone(
    freq: number,
    duration: number,
    type: OscillatorType,
    volumeScale: number,
    delay = 0
  ): void {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const start = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(this.sfxVolume * volumeScale, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
    osc.connect(gain).connect(ctx.destination);
    osc.start(start);
    osc.stop(start + duration + 0.02);
  }

  private arpeggio(
    freqs: number[],
    step: number,
    type: OscillatorType,
    volumeScale: number
  ): void {
    freqs.forEach((f, idx) => {
      this.tone(f, step * 2.2, type, volumeScale, idx * step);
    });
  }
}

export const audio = new AudioService();
