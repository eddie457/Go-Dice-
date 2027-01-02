import type { GameSettings, LevelRecord, SaveData } from '../types';

const SETTINGS_KEY = 'godice_ios_settings_v2';
const SAVE_KEY = 'godice_ios_save_v3';

export const DEFAULT_SETTINGS: GameSettings = {
  bgmVolume: 0.45,
  sfxVolume: 0.75,
  showDpad: true,
  haptics: true,
  cameraPreset: 'iso',
  diceSkin: 'classic',
  screenOrientation: 'auto',
};

const MAX_STAGE_ID = 18;

function createDefaultRecords(): Record<number, LevelRecord> {
  const recs: Record<number, LevelRecord> = {};
  for (let id = 0; id <= MAX_STAGE_ID; id++) {
    recs[id] = { cleared: false, stars: 0, bestSteps: null };
  }
  return recs;
}

export const DEFAULT_SAVE: SaveData = {
  unlockedLevel: MAX_STAGE_ID, // Free-play testing mode: all 18 stages open
  tutorialDone: false,
  records: createDefaultRecords(),
};

export function loadSettings(): GameSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return { ...DEFAULT_SETTINGS };
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    const merged = { ...DEFAULT_SETTINGS, ...parsed } as GameSettings;
    if ((parsed.diceSkin as string) === 'glass') {
      merged.diceSkin = 'slime';
    } else if (merged.diceSkin !== 'classic' && merged.diceSkin !== 'slime') {
      merged.diceSkin = 'classic';
    }
    return merged;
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
    if (!raw) {
      // Carry over tutorialDone from v2 if present
      const legacy = localStorage.getItem('godice_ios_save_v2');
      if (legacy) {
        const parsedOld = JSON.parse(legacy) as Partial<SaveData>;
        return {
          ...structuredClone(DEFAULT_SAVE),
          tutorialDone: Boolean(parsedOld.tutorialDone ?? false),
        };
      }
      return structuredClone(DEFAULT_SAVE);
    }
    const parsed = JSON.parse(raw) as Partial<SaveData>;
    const mergedRecords = createDefaultRecords();
    for (let id = 0; id <= MAX_STAGE_ID; id++) {
      if (parsed.records?.[id]) {
        mergedRecords[id] = { ...mergedRecords[id], ...parsed.records[id] };
      }
    }
    return {
      // Free-play testing mode: keep all 18 stages open even for existing saves
      unlockedLevel: MAX_STAGE_ID,
      tutorialDone: Boolean(parsed.tutorialDone ?? false),
      records: mergedRecords,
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
