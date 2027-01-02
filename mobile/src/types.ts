export type ThemeType =
  | 'meadow'
  | 'sunset'
  | 'sky'
  | 'dungeon'
  | 'frost'
  | 'desert'
  | 'crystal';

export type ItemType = 'heal' | 'lucky6' | 'shield';

export type WorldNumber = 1 | 2 | 3 | 4 | 5 | 6;

export interface WorldInfo {
  id: WorldNumber;
  name: string;
  icon: string;
  subtitle: string;
  accent: string;
}

export type TileStyle =
  | 'grass'
  | 'stone'
  | 'sand'
  | 'marble'
  | 'boss'
  | 'obsidian'
  | 'snow'
  | 'ice'
  | 'cracked'
  | 'temple'
  | 'crystal';

export interface TileRect {
  x: number;
  z: number;
  w: number;
  d: number;
  y?: number;
  style?: TileStyle;
  /** Hidden bridge raised when a matching RuneSwitchDef is solved */
  bridgeId?: string;
  /** Polarity bridge that activates only when world toggle polarity matches */
  toggleColor?: 'red' | 'blue';
}

export interface MovingPlatformDef {
  id: string;
  from: [number, number, number];
  to: [number, number, number];
  period: number; // full cycle seconds
  pauseAtEnds: number;
  kind: 'ferry' | 'elevator';
  /** If true, stays locked at `from` until all non-boss guardians in the level are defeated */
  requiresGuardiansCleared?: boolean;
}

export type MonsterKind =
  | 'slime'
  | 'crab'
  | 'totem'
  | 'golem'
  | 'wisp'
  | 'sentinel'
  | 'imp'
  | 'knight'
  | 'gargoyle'
  | 'frost_slime'
  | 'wolf'
  | 'yeti'
  | 'scorpion'
  | 'mummy'
  | 'scarab'
  | 'crystal_golem'
  | 'mage'
  | 'star_wisp'
  | 'boss';

export type BossVariant =
  | 'golem'
  | 'seraph'
  | 'dragon'
  | 'frost_dragon'
  | 'sphinx'
  | 'astral_king';

export interface MonsterDef {
  id: string;
  name: string;
  x: number;
  y: number;
  z: number;
  hp: number;
  damage: number;
  kind: MonsterKind;
  /** Grid footprint width/depth in tiles (default 1; 2 means 2x2 = 4 tiles) */
  footprint?: number;
  /** Distinct colossal 3D sculpt for each World Boss */
  bossVariant?: BossVariant;
  /** Dramatic title displayed during Boss battle intro cutscene */
  bossTitle?: string;
  /** If true, protected by an impenetrable seal until all non-boss guardians are defeated */
  sealedUntilGuardiansCleared?: boolean;
}

export interface ChestRequirement {
  op: '>=' | '==';
  value: number;
}

export interface ChestDef {
  id: string;
  x: number;
  y: number;
  z: number;
  item: ItemType;
  requirement: ChestRequirement;
}

export type TrapKind = 'spike' | 'flame' | 'spring' | 'curse';

export interface TrapDef {
  id: string;
  kind: TrapKind;
  x: number;
  y: number;
  z: number;
  damage: number;
  period: number;
  phase?: number;
}

export interface RuneSwitchDef {
  id: string;
  x: number;
  y: number;
  z: number;
  requirement: ChestRequirement;
  /** Matches TileRect.bridgeId to raise hidden bridge(s) */
  bridgeId: string;
  label?: string;
}

export interface WarpPadDef {
  id: string;
  /** Two warp pads with the same pairId teleport between each other while preserving dice top face */
  pairId: string;
  x: number;
  y: number;
  z: number;
  color?: 'cyan' | 'gold' | 'violet';
}

export interface ToggleSwitchDef {
  id: string;
  x: number;
  y: number;
  z: number;
}

export type PropKind =
  | 'tree'
  | 'rock'
  | 'lantern'
  | 'pillar'
  | 'bush'
  | 'snow_pine'
  | 'ice_crystal'
  | 'snowman'
  | 'palm'
  | 'pyramid'
  | 'obelisk'
  | 'glow_mushroom'
  | 'crystal_cluster'
  | 'rune_ring';

export interface PropDef {
  kind: PropKind;
  x: number;
  y: number;
  z: number;
  scale?: number;
}

export interface LevelDef {
  id: number;
  world: 0 | WorldNumber;
  stageCode: string; // e.g. '教學', '1-1', '4-3', '6-3'
  name: string;
  subtitle: string;
  theme: ThemeType;
  isTutorial?: boolean;
  start: [number, number, number];
  portal: [number, number, number];
  parSteps: number;
  islands: TileRect[];
  platforms: MovingPlatformDef[];
  monsters: MonsterDef[];
  chests: ChestDef[];
  traps: TrapDef[];
  props: PropDef[];
  runeSwitches?: RuneSwitchDef[];
  warpPads?: WarpPadDef[];
  toggleSwitches?: ToggleSwitchDef[];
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

export type DiceSkinId = 'classic' | 'slime';

export type ScreenOrientationMode = 'auto' | 'portrait' | 'landscape';

export interface GameSettings {
  bgmVolume: number;
  sfxVolume: number;
  showDpad: boolean;
  haptics: boolean;
  cameraPreset: 'iso' | 'top';
  diceSkin: DiceSkinId;
  screenOrientation: ScreenOrientationMode;
}

export interface LevelRecord {
  cleared: boolean;
  stars: number;
  bestSteps: number | null;
}

export interface SaveData {
  unlockedLevel: number;
  tutorialDone: boolean;
  records: Record<number, LevelRecord>;
}

export interface ActiveBattle {
  monsterId: string;
  name: string;
  kind: MonsterDef['kind'];
  bossVariant?: BossVariant;
  theme: ThemeType;
  enemyHp: number;
  enemyMaxHp: number;
  enemyDamage: number;
  ambushDice: number;
  isCritAmbush: boolean;
  shieldTurns: number;
  lucky6Armed: boolean;
  cursedNextRoll: boolean;
  turnCount: number;
  isRolling: boolean;
}

export interface TutorialStatus {
  active: boolean;
  stepIndex: number; // 0..3
  totalSteps: number;
  title: string;
  instruction: string;
  completedAll: boolean;
}

export interface HudSnapshot {
  screen: 'menu' | 'playing' | 'paused' | 'victory' | 'gameover';
  levelId: number;
  worldId: 0 | WorldNumber;
  stageCode: string;
  levelName: string;
  isTutorial: boolean;
  nextIsSameWorld: boolean;
  hp: number;
  maxHp: number;
  lives: number;
  maxLives: number;
  steps: number;
  monstersDefeated: number;
  monstersTotal: number;
  guardiansDefeated: number;
  guardiansTotal: number;
  hasSealedBoss: boolean;
  bossSealBroken: boolean;
  bossName: string | null;
  chestsOpened: number;
  chestsTotal: number;
  portalUnlocked: boolean;
  cursedNextRoll: boolean;
  faces: DiceFaceState;
  rollPreviews: Record<'up' | 'down' | 'left' | 'right', number>;
  inventory: Inventory;
  battle: ActiveBattle | null;
  tutorial: TutorialStatus | null;
  toast: string | null;
  resultStars: number;
  isFinalVictory: boolean;
}
