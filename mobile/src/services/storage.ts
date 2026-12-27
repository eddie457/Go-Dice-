import type { GameSettings, SaveData } from '../types';

const SETTINGS_KEY = 'godice_ios_settings_v2';
const SAVE_KEY = 'godice_ios_save_v2';

export const DEFAULT_SETTINGS: GameSettings = {
  bgmVolume: 0.45,
  sfxVolume: 0.75,
  showDpad: true,
  haptics: true,
  cameraPreset: 'iso',
};

export const DEFAULT_SAVE: SaveData = {
  unlockedLevel: 1,
  tutorialDone: false,
  records: {
    0: { cleared: false, stars: 0, bestSteps: null },
    1: { cleared: false, stars: 0, bestSteps: null },
    2: { cleared: false, stars: 0, bestSteps: null },
    3: { cleared: false, stars: 0, bestSteps: null },
  },
};

export function loadSettings(): GameSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return { ...DEFAULT_SETTINGS };
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export function saveSettings(settings: GameSettings): void {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // ignore storage quota
  }
}

export function loadSaveData(): SaveData {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return structuredClone(DEFAULT_SAVE);
    const parsed = JSON.parse(raw) as Partial<SaveData>;
    return {
      unlockedLevel: Math.max(1, Math.min(3, parsed.unlockedLevel ?? 1)),
      tutorialDone: Boolean(parsed.tutorialDone ?? false),
      records: {
        0: { ...DEFAULT_SAVE.records[0], ...(parsed.records?.[0] ?? {}) },
        1: { ...DEFAULT_SAVE.records[1], ...(parsed.records?.[1] ?? {}) },
        2: { ...DEFAULT_SAVE.records[2], ...(parsed.records?.[2] ?? {}) },
        3: { ...DEFAULT_SAVE.records[3], ...(parsed.records?.[3] ?? {}) },
      },
    };
  } catch {
    return structuredClone(DEFAULT_SAVE);
  }
}

export function persistSaveData(data: SaveData): void {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(data));
  } catch {
    // ignore
  }
}
