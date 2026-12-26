export type ThemeType = 'meadow' | 'sunset' | 'citadel';

export type ItemType = 'heal' | 'lucky6' | 'shield';

export interface TileRect {
  x: number;
  z: number;
  w: number;
  d: number;
  y?: number;
  style?: 'grass' | 'stone' | 'sand' | 'marble' | 'boss';
}

export interface MovingPlatformDef {
  id: string;
  from: [number, number, number];
  to: [number, number, number];
  period: number; // full cycle seconds
  pauseAtEnds: number;
  kind: 'ferry' | 'elevator';
}

export interface MonsterDef {
  id: string;
  name: string;
  x: number;
  y: number;
  z: number;
  hp: number;
  damage: number;
  kind: 'slime' | 'golem' | 'knight' | 'boss';
}

export interface ChestDef {
  id: string;
  x: number;
  y: number;
  z: number;
  item: ItemType;
}

export interface TrapDef {
  id: string;
  x: number;
  y: number;
  z: number;
  damage: number;
  period: number; // toggles active / safe rhythmically
  phase?: number;
}

export interface PropDef {
  kind: 'tree' | 'rock' | 'lantern' | 'pillar' | 'bush';
  x: number;
  y: number;
  z: number;
  scale?: number;
}

export interface LevelDef {
  id: number;
  name: string;
  subtitle: string;
  theme: ThemeType;
  start: [number, number, number];
  portal: [number, number, number];
  parSteps: number;
  islands: TileRect[];
  platforms: MovingPlatformDef[];
  monsters: MonsterDef[];
  chests: ChestDef[];
  traps: TrapDef[];
  props: PropDef[];
}

export interface DiceFaceState {
  top: number;
  bottom: number;
  north: number; // -Z
  south: number; // +Z
  east: number;  // +X
  west: number;  // -X
}

export interface Inventory {
  heal: number;
  lucky6: number;
  shield: number;
}

export interface GameSettings {
  bgmVolume: number;
  sfxVolume: number;
  showDpad: boolean;
  haptics: boolean;
  cameraPreset: 'iso' | 'top';
}

export interface LevelRecord {
  cleared: boolean;
  stars: number;
  bestSteps: number | null;
}

export interface SaveData {
  unlockedLevel: number;
  records: Record<number, LevelRecord>;
}

export interface ActiveBattle {
  monsterId: string;
  name: string;
  kind: MonsterDef['kind'];
  enemyHp: number;
  enemyMaxHp: number;
  enemyDamage: number;
  ambushDice: number;
  isCritAmbush: boolean;
  shieldTurns: number;
  lucky6Armed: boolean;
  turnCount: number;
  isRolling: boolean;
}

export interface HudSnapshot {
  screen: 'menu' | 'playing' | 'paused' | 'victory' | 'gameover';
  levelId: number;
  levelName: string;
  hp: number;
  maxHp: number;
  lives: number;
  maxLives: number;
  steps: number;
  monstersDefeated: number;
  monstersTotal: number;
  chestsOpened: number;
  chestsTotal: number;
  portalUnlocked: boolean;
  faces: DiceFaceState;
  rollPreviews: Record<'up' | 'down' | 'left' | 'right', number>;
  inventory: Inventory;
  battle: ActiveBattle | null;
  toast: string | null;
  resultStars: number;
  isFinalVictory: boolean;
}
