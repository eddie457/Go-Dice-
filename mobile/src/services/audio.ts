import type { ThemeType } from '../types';

export type BgmTrack = 'menu' | 'island' | 'sky' | 'dungeon' | 'boss';

const BGM_SRC: Record<BgmTrack, string> = {
  menu: './assets/audio/bgm_menu.mp3',
  island: './assets/audio/bgm_island.mp3',
  sky: './assets/audio/bgm_sky.mp3',
  dungeon: './assets/audio/bgm_dungeon.mp3',
  boss: './assets/audio/bgm_boss.mp3',
};

class AudioService {
  private ctx: AudioContext | null = null;
  private bgmEl: HTMLAudioElement | null = null;
  private currentTrack: BgmTrack | null = null;
  private bgmVolume = 0.45;
  private sfxVolume = 0.75;
  private unlocked = false;
  private clickBuffer: AudioBuffer | null = null;
  private noiseBuffer: AudioBuffer | null = null;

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
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioCtx) {
      this.ctx = new AudioCtx();
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
      this.ensureNoiseBuffer(this.ctx);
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

  playBgm(track: BgmTrack): void {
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
    const audio = new Audio(BGM_SRC[track]);
    audio.loop = true;
    audio.volume = this.bgmVolume;
    this.bgmEl = audio;
    if (this.unlocked && this.bgmVolume > 0) {
      void audio.play().catch(() => {});
    }
  }

  getCurrentTrack(): BgmTrack | null {
    return this.currentTrack;
  }

  stopBgm(): void {
    if (this.bgmEl) {
      this.bgmEl.pause();
    }
  }

  private ensureCtx(): AudioContext | null {
    if (this.sfxVolume <= 0.001) return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    this.ensureNoiseBuffer(this.ctx);
    return this.ctx;
  }

  private ensureNoiseBuffer(ctx: AudioContext): AudioBuffer {
    if (this.noiseBuffer && this.noiseBuffer.sampleRate === ctx.sampleRate) {
      return this.noiseBuffer;
    }
    const length = Math.floor(ctx.sampleRate * 0.8);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    this.noiseBuffer = buffer;
    return buffer;
  }

  private playNoise(
    duration: number,
    filterType: BiquadFilterType,
    freqStart: number,
    freqEnd: number,
    volumeScale: number,
    delay = 0,
    q = 1.4
  ): void {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const buffer = this.ensureNoiseBuffer(ctx);
    const now = ctx.currentTime + delay;

    const src = ctx.createBufferSource();
    src.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = filterType;
    filter.Q.setValueAtTime(q, now);
    filter.frequency.setValueAtTime(Math.max(40, freqStart), now);
    filter.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + duration);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(Math.max(0.001, this.sfxVolume * volumeScale), now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    src.connect(filter).connect(gain).connect(ctx.destination);
    src.start(now);
    src.stop(now + duration + 0.02);
  }

  playClick(): void {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    if (this.clickBuffer) {
      const src = ctx.createBufferSource();
      src.buffer = this.clickBuffer;
      const gain = ctx.createGain();
      gain.gain.value = this.sfxVolume * 0.55;
      src.connect(gain).connect(ctx.destination);
      src.start();
      return;
    }
    this.tone(720, 0.055, 'triangle', 0.24);
  }

  /** Tactile wooden dice roll step on the board */
  playDiceStep(): void {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    // Crisp wood clack + soft thock
    this.playNoise(0.04, 'bandpass', 1800, 900, 0.22, 0, 2.2);
    this.playDiceBounce(0.95);
  }

  /** Hand-shake rattle + upward air whoosh when tossing battle die */
  playDiceToss(): void {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    this.playNoise(0.14, 'bandpass', 700, 2600, 0.2, 0, 1.5);
    this.tone(440 + Math.random() * 50, 0.038, 'triangle', 0.16, 0);
    this.tone(560 + Math.random() * 60, 0.038, 'triangle', 0.15, 0.045);
    this.tone(680 + Math.random() * 70, 0.042, 'triangle', 0.14, 0.09);
  }

  /** Realistic wooden tabletop bounce clack */
  playDiceBounce(strength = 1): void {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const clamped = Math.max(0.25, Math.min(1.2, strength));
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    const baseFreq = 310 + (1 - clamped) * 140 + Math.random() * 45;
    osc.frequency.setValueAtTime(baseFreq, now);
    osc.frequency.exponentialRampToValueAtTime(105, now + 0.055);
    gain.gain.setValueAtTime(this.sfxVolume * 0.34 * clamped, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.065);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.07);

    this.playNoise(0.025, 'bandpass', 2200, 1100, 0.18 * clamped, 0, 2.5);
  }

  /** Metallic lock rattle when chest dice requirement is not met */
  playChestLocked(): void {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    this.playNoise(0.05, 'bandpass', 1500, 700, 0.22, 0, 3.0);
    this.tone(175, 0.07, 'square', 0.16, 0);
    this.tone(135, 0.09, 'square', 0.18, 0.065);
  }

  /** Latch click + rising treasure fanfare chime */
  playChestOpen(): void {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    this.playNoise(0.045, 'highpass', 1800, 2400, 0.18, 0, 1.5);
    this.arpeggio([523.25, 659.25, 783.99, 1046.5, 1318.5], 0.06, 'triangle', 0.24);
    this.tone(1046.5, 0.35, 'sine', 0.16, 0.24);
  }

  /** Dramatic cinematic intro rumble + brass slam when entering a World Boss encounter */
  playBossIntro(): void {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    // Deep sub-bass impact boom + dramatic rising rumble
    this.playNoise(0.55, 'lowpass', 900, 140, 0.42, 0, 1.1);
    this.tone(73.42, 0.65, 'sawtooth', 0.28, 0);
    this.tone(110, 0.55, 'triangle', 0.24, 0.04);
    // Heroic warning brass triad swell
    this.arpeggio([220, 261.63, 329.63, 440, 523.25], 0.075, 'sawtooth', 0.2);
    // Final metallic slash chime
    this.playNoise(0.2, 'bandpass', 2400, 900, 0.28, 0.42, 2.2);
    this.tone(659.25, 0.45, 'triangle', 0.24, 0.42);
  }

  playBattleStart(isBoss = false): void {
    if (isBoss) {
      this.playNoise(0.18, 'bandpass', 400, 1800, 0.28, 0, 1.2);
      this.arpeggio([220, 277.18, 329.63, 440, 554.37], 0.055, 'sawtooth', 0.18);
      return;
    }
    this.playNoise(0.12, 'bandpass', 500, 1600, 0.2, 0, 1.2);
    this.arpeggio([330, 392, 523.25], 0.055, 'sawtooth', 0.16);
  }

  playHit(isCrit = false): void {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = isCrit ? 'sawtooth' : 'square';
    osc.frequency.setValueAtTime(isCrit ? 520 : 240, now);
    osc.frequency.exponentialRampToValueAtTime(60, now + (isCrit ? 0.24 : 0.14));
    gain.gain.setValueAtTime(this.sfxVolume * (isCrit ? 0.36 : 0.24), now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + (isCrit ? 0.26 : 0.16));
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.28);

    this.playNoise(isCrit ? 0.14 : 0.08, 'lowpass', isCrit ? 3400 : 2000, 400, isCrit ? 0.3 : 0.2, 0);
    if (isCrit) {
      this.tone(987.77, 0.18, 'triangle', 0.24, 0.03);
      this.tone(1318.5, 0.24, 'sine', 0.22, 0.08);
    }
  }

  /** Metallic shield clang when blocking an enemy counterattack */
  playShieldBlock(): void {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    this.playNoise(0.08, 'bandpass', 2400, 1200, 0.24, 0, 3.0);
    this.tone(620, 0.16, 'triangle', 0.24, 0);
    this.tone(930, 0.2, 'sine', 0.2, 0.02);
  }

  /** Armor-up clink when activating Iron Shield */
  playShieldArm(): void {
    this.arpeggio([392, 523.25, 783.99], 0.055, 'triangle', 0.22);
  }

  /** Golden sparkle when activating Lucky 6 */
  playLucky6Arm(): void {
    this.arpeggio([587.33, 739.99, 880, 1174.66], 0.05, 'sine', 0.24);
  }

  /** Burst pop when a monster/boss is defeated */
  playEnemyDefeat(): void {
    this.playNoise(0.16, 'lowpass', 1800, 260, 0.26, 0);
    this.arpeggio([440, 554.37, 659.25], 0.055, 'triangle', 0.22);
  }

  playHurt(): void {
    this.playNoise(0.14, 'lowpass', 1200, 220, 0.24, 0);
    this.tone(155, 0.18, 'sawtooth', 0.26, 0);
    this.tone(105, 0.22, 'square', 0.18, 0.07);
  }

  /** Sharp metallic SHING + heavy crunch */
  playTrapSpike(): void {
    this.playNoise(0.14, 'highpass', 2600, 1200, 0.26, 0, 1.8);
    this.tone(1320, 0.12, 'triangle', 0.22, 0);
    this.tone(880, 0.1, 'sawtooth', 0.2, 0.02);
    this.tone(140, 0.22, 'sawtooth', 0.3, 0.04);
  }

  /** Explosive fire WHOOSH-ROAR + crackle */
  playTrapFlame(): void {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    this.playNoise(0.42, 'lowpass', 2800, 280, 0.42, 0, 1.2);
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(190, now);
    osc.frequency.exponentialRampToValueAtTime(52, now + 0.34);
    gain.gain.setValueAtTime(this.sfxVolume * 0.3, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.38);
    this.tone(480, 0.08, 'triangle', 0.16, 0.05);
    this.tone(360, 0.11, 'sawtooth', 0.16, 0.12);
  }

  /** Classic ascending spring BOING + air whoosh */
  playTrapSpring(): void {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    this.playNoise(0.22, 'bandpass', 600, 2400, 0.2, 0, 1.2);
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(190, now);
    osc.frequency.exponentialRampToValueAtTime(680, now + 0.16);
    osc.frequency.exponentialRampToValueAtTime(340, now + 0.34);
    gain.gain.setValueAtTime(this.sfxVolume * 0.38, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.38);
  }

  /** Eerie descending dark bell + warped shimmer */
  playTrapCurse(): void {
    this.playNoise(0.24, 'bandpass', 1600, 320, 0.2, 0, 2.2);
    this.arpeggio([587.33, 466.16, 369.99, 261.63, 196], 0.06, 'triangle', 0.24);
  }

  playHeal(): void {
    this.arpeggio([440, 554.37, 659.25, 880], 0.06, 'sine', 0.24);
  }

  playBossUnseal(): void {
    this.playNoise(0.22, 'bandpass', 400, 2200, 0.24, 0, 1.4);
    this.arpeggio([293.66, 369.99, 440, 587.33, 880], 0.075, 'triangle', 0.26);
  }

  playPortalUnlock(): void {
    this.arpeggio([392, 493.88, 587.33, 783.99, 987.77], 0.08, 'triangle', 0.24);
  }

  /** Ascending beam-up shimmer when hero die warps into the golden portal */
  playTeleportOut(): void {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(1760, now + 0.44);
    gain.gain.setValueAtTime(this.sfxVolume * 0.28, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.48);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.5);

    this.playNoise(0.36, 'bandpass', 600, 3400, 0.24, 0, 1.8);
    this.arpeggio([587.33, 880, 1174.66, 1567.98], 0.055, 'triangle', 0.16);
  }

  /** Snappy instant-blink sci-fi/fantasy warp flash when jumping to next stage */
  playTeleportWarp(): void {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(980, now);
    osc.frequency.exponentialRampToValueAtTime(220, now + 0.14);
    osc.frequency.exponentialRampToValueAtTime(1680, now + 0.34);
    gain.gain.setValueAtTime(this.sfxVolume * 0.32, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.4);

    this.playNoise(0.28, 'highpass', 1400, 3800, 0.28, 0, 1.4);
  }

  /** Crisp crystal materialize chime when die beams down onto the new stage */
  playTeleportArrive(): void {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1240, now);
    osc.frequency.exponentialRampToValueAtTime(420, now + 0.16);
    gain.gain.setValueAtTime(this.sfxVolume * 0.24, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.22);

    this.playDiceBounce(0.9);
    this.arpeggio([659.25, 987.77, 1318.5], 0.045, 'sine', 0.16);
  }

  /** Descending whistle-whoosh when the die tips off a platform edge */
  playFallWhoosh(): void {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(580, now);
    osc.frequency.exponentialRampToValueAtTime(145, now + 0.46);
    gain.gain.setValueAtTime(this.sfxVolume * 0.24, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.48);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.5);

    this.playNoise(0.34, 'bandpass', 1100, 320, 0.16, 0.04, 1.4);
  }

  /** Theme-aware abyss impact: ocean splash, cloud gust, frost splash, sand sink, void chime, or molten lava sizzle */
  playFallImpact(theme: ThemeType): void {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    if (theme === 'dungeon') {
      // Molten lava burst + sizzle
      this.playNoise(0.45, 'lowpass', 3200, 380, 0.42, 0, 1.1);
      this.tone(110, 0.34, 'sawtooth', 0.3, 0);
      this.tone(72, 0.4, 'triangle', 0.26, 0.05);
    } else if (theme === 'sky') {
      // Deep airy wind burst
      this.playNoise(0.38, 'bandpass', 950, 220, 0.32, 0, 0.9);
      this.tone(240, 0.24, 'sine', 0.2, 0);
      this.tone(160, 0.28, 'triangle', 0.18, 0.06);
    } else if (theme === 'frost') {
      // Icy splash + crystalline shatter
      this.playNoise(0.36, 'highpass', 1800, 460, 0.34, 0, 1.2);
      this.tone(520, 0.18, 'sine', 0.2, 0);
      this.tone(220, 0.26, 'triangle', 0.22, 0.05);
    } else if (theme === 'desert') {
      // Muffled quicksand thud
      this.playNoise(0.34, 'lowpass', 1100, 190, 0.36, 0, 1.0);
      this.tone(140, 0.28, 'triangle', 0.24, 0);
    } else if (theme === 'crystal') {
      // Hollow astral void shimmer
      this.playNoise(0.38, 'bandpass', 1600, 280, 0.3, 0, 1.6);
      this.tone(360, 0.3, 'sine', 0.22, 0);
      this.tone(180, 0.34, 'triangle', 0.2, 0.08);
    } else {
      // Crisp ocean splash + low water plunge thump
      this.playNoise(0.42, 'bandpass', 2400, 480, 0.38, 0, 1.0);
      this.playNoise(0.24, 'highpass', 1800, 900, 0.22, 0.05, 1.2);
      this.tone(185, 0.18, 'sine', 0.28, 0);
      this.tone(115, 0.24, 'triangle', 0.2, 0.06);
    }
  }

  /** Dramatic shattering fall + somber descending chord when player dies in battle/trap */
  playPlayerDeath(): void {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    this.playNoise(0.32, 'bandpass', 2400, 320, 0.34, 0, 1.3);
    this.tone(330, 0.14, 'sawtooth', 0.24, 0);
    this.tone(261.63, 0.16, 'sawtooth', 0.22, 0.11);
    this.tone(196, 0.22, 'sawtooth', 0.22, 0.24);
    this.tone(130.81, 0.42, 'triangle', 0.28, 0.38);
  }

  /** Multi-wave explosive crumble + triumphant heroic brass fanfare on World Boss defeat */
  playBossDefeat(): void {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    // 3 explosive crumble rumbles
    this.playNoise(0.36, 'lowpass', 1800, 180, 0.38, 0, 1.1);
    this.tone(88, 0.32, 'sawtooth', 0.26, 0);
    this.playNoise(0.34, 'lowpass', 2200, 220, 0.36, 0.34, 1.2);
    this.tone(98, 0.3, 'sawtooth', 0.24, 0.34);
    this.playNoise(0.55, 'lowpass', 3200, 160, 0.44, 0.72, 1.0);
    this.tone(65.41, 0.55, 'triangle', 0.3, 0.72);
    // Heroic rising victory fanfare
    const fanfare = [523.25, 659.25, 783.99, 1046.5, 987.77, 1046.5, 1318.5];
    fanfare.forEach((f, i) => {
      const delay = 0.78 + i * 0.11;
      const dur = i === fanfare.length - 1 ? 0.65 : 0.14;
      this.tone(f, dur, 'triangle', 0.24, delay);
      this.tone(f * 0.5, dur, 'sine', 0.16, delay);
    });
  }

  playVictory(): void {
    this.arpeggio([523.25, 659.25, 783.99, 1046.5, 1318.5], 0.09, 'triangle', 0.28);
  }

  playGameOver(): void {
    this.arpeggio([392, 349.23, 311.13, 261.63], 0.14, 'sawtooth', 0.18);
  }

  playIceSlide(): void {
    this.playNoise(0.16, 'bandpass', 2400, 4200, 0.12, 0, 2.2);
    this.tone(1180, 0.11, 'sine', 0.09, 0);
  }

  playTileCrack(): void {
    this.playNoise(0.18, 'highpass', 1400, 520, 0.24, 0, 1.4);
    this.tone(240, 0.12, 'triangle', 0.16, 0);
    this.tone(160, 0.14, 'sawtooth', 0.12, 0.06);
  }

  playPuzzleSolve(): void {
    this.arpeggio([523.25, 659.25, 783.99, 1046.5], 0.075, 'triangle', 0.24);
    this.tone(1567.98, 0.32, 'sine', 0.16, 0.26);
  }

  playWarpPad(): void {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(1280, now + 0.22);
    gain.gain.setValueAtTime(Math.max(0.001, this.sfxVolume * 0.22), now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.26);
    this.tone(987.77, 0.18, 'triangle', 0.14, 0.1);
  }

  playToggleSwitch(isBlue: boolean): void {
    if (isBlue) {
      this.tone(587.33, 0.12, 'triangle', 0.2, 0);
      this.tone(880, 0.16, 'sine', 0.18, 0.06);
    } else {
      this.tone(783.99, 0.12, 'triangle', 0.2, 0);
      this.tone(523.25, 0.16, 'sine', 0.18, 0.06);
    }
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
    gain.gain.setValueAtTime(Math.max(0.001, this.sfxVolume * volumeScale), start);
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
