import type { LevelDef } from '../types';

export const LEVELS: LevelDef[] = [
  {
    id: 0,
    name: '新手教學島',
    subtitle: 'Tutorial — 30 秒學會滑動翻滾、視角操作、控骰開箱與先手戰鬥',
    theme: 'meadow',
    isTutorial: true,
    start: [0, 0, 2],
    portal: [0, 0, -2],
    parSteps: 18,
    islands: [
      { x: -2, z: -2, w: 5, d: 5, y: 0, style: 'grass' },
    ],
    platforms: [],
    monsters: [
      { id: 'tut-m1', name: '訓練史萊姆', x: 1, y: 0, z: -1, hp: 10, damage: 1, kind: 'slime' },
    ],
    chests: [
      { id: 'tut-c1', x: -1, y: 0, z: 0, item: 'heal', requirement: { op: '>=', value: 4 } },
    ],
    traps: [],
    props: [
      { kind: 'tree', x: -2, y: 0, z: -2, scale: 1.0 },
      { kind: 'tree', x: 2, y: 0, z: 2, scale: 0.9 },
      { kind: 'lantern', x: 2, y: 0, z: -2, scale: 1.0 },
      { kind: 'bush', x: -2, y: 0, z: 2, scale: 1.0 },
    ],
  },
  {
    id: 1,
    name: '浮空翠綠島',
    subtitle: 'Meadow Isles — 熟悉骰面先手、點數寶箱與浮空擺渡',
    theme: 'meadow',
    start: [0, 0, 2],
    portal: [0, 0, 0],
    parSteps: 36,
    islands: [
      // Central 5x5 Meadow Island
      { x: -2, z: -2, w: 5, d: 5, y: 0, style: 'grass' },
      // West bridge + 3x3 island
      { x: -4, z: 0, w: 2, d: 1, y: 0, style: 'stone' },
      { x: -7, z: -1, w: 3, d: 3, y: 0, style: 'grass' },
      // East bridge + 3x3 island
      { x: 3, z: 0, w: 2, d: 1, y: 0, style: 'stone' },
      { x: 5, z: -1, w: 3, d: 3, y: 0, style: 'grass' },
      // North Sky Island (reached by Ferry!)
      { x: -1, z: -9, w: 3, d: 3, y: 0, style: 'stone' },
    ],
    platforms: [
      {
        id: 'l1-ferry-north',
        from: [0, 0, -3],
        to: [0, 0, -6],
        period: 6.4,
        pauseAtEnds: 1.4,
        kind: 'ferry',
      },
    ],
    monsters: [
      { id: 'l1-m1', name: '森綠史萊姆', x: -6, y: 0, z: 0, hp: 16, damage: 2, kind: 'slime' },
      { id: 'l1-m2', name: '青苔岩像', x: 6, y: 0, z: 0, hp: 20, damage: 2, kind: 'golem' },
      { id: 'l1-m3', name: '浮島守衛', x: 0, y: 0, z: -8, hp: 22, damage: 2, kind: 'golem' },
    ],
    chests: [
      { id: 'l1-c1', x: -7, y: 0, z: -1, item: 'heal', requirement: { op: '>=', value: 4 } },
      { id: 'l1-c2', x: 1, y: 0, z: -9, item: 'lucky6', requirement: { op: '==', value: 6 } },
    ],
    traps: [
      { id: 'l1-t1', kind: 'spike', x: 4, y: 0, z: 0, damage: 6, period: 3.6, phase: 0 },
      { id: 'l1-t2', kind: 'spring', x: -4, y: 0, z: 0, damage: 3, period: 3.8, phase: 1.4 },
    ],
    props: [
      { kind: 'tree', x: -2, y: 0, z: -2, scale: 1.05 },
      { kind: 'tree', x: 2, y: 0, z: 2, scale: 0.9 },
      { kind: 'bush', x: -2, y: 0, z: 2, scale: 1.0 },
      { kind: 'tree', x: -7, y: 0, z: 1, scale: 1.1 },
      { kind: 'tree', x: 7, y: 0, z: -1, scale: 1.0 },
      { kind: 'rock', x: -1, y: 0, z: -9, scale: 1.0 },
      { kind: 'lantern', x: 2, y: 0, z: -2, scale: 1.0 },
    ],
  },
  {
    id: 2,
    name: '珊瑚星海回廊',
    subtitle: 'Coral Archipelago — 四方擺渡與進階控骰開箱',
    theme: 'sunset',
    start: [0, 0, 1],
    portal: [0, 0, 0],
    parSteps: 54,
    islands: [
      // Central 3x3 Sunset Plaza
      { x: -1, z: -1, w: 3, d: 3, y: 0, style: 'sand' },
      // 4 Outer Archipelago Islands (North, South, East, West)
      { x: -1, z: -8, w: 3, d: 3, y: 0, style: 'sand' },
      { x: -1, z: 6, w: 3, d: 3, y: 0, style: 'sand' },
      { x: 6, z: -1, w: 3, d: 3, y: 0, style: 'stone' },
      { x: -8, z: -1, w: 3, d: 3, y: 0, style: 'stone' },
    ],
    platforms: [
      { id: 'l2-ferry-n', from: [0, 0, -2], to: [0, 0, -5], period: 6.0, pauseAtEnds: 1.3, kind: 'ferry' },
      { id: 'l2-ferry-s', from: [0, 0, 2], to: [0, 0, 5], period: 6.4, pauseAtEnds: 1.3, kind: 'ferry' },
      { id: 'l2-ferry-e', from: [2, 0, 0], to: [5, 0, 0], period: 5.8, pauseAtEnds: 1.3, kind: 'ferry' },
      { id: 'l2-ferry-w', from: [-2, 0, 0], to: [-5, 0, 0], period: 6.2, pauseAtEnds: 1.3, kind: 'ferry' },
    ],
    monsters: [
      { id: 'l2-m1', name: '潮汐史萊姆', x: 0, y: 0, z: 7, hp: 22, damage: 2, kind: 'slime' },
      { id: 'l2-m2', name: '珊瑚魔偶', x: 0, y: 0, z: -7, hp: 25, damage: 2, kind: 'golem' },
      { id: 'l2-m3', name: '烈日騎士', x: 7, y: 0, z: 0, hp: 26, damage: 2, kind: 'knight' },
      { id: 'l2-m4', name: '沙海守衛', x: -7, y: 0, z: 0, hp: 25, damage: 2, kind: 'golem' },
    ],
    chests: [
      { id: 'l2-c1', x: -1, y: 0, z: -8, item: 'lucky6', requirement: { op: '==', value: 6 } },
      { id: 'l2-c2', x: 8, y: 0, z: -1, item: 'shield', requirement: { op: '==', value: 5 } },
    ],
    traps: [
      { id: 'l2-t1', kind: 'flame', x: 6, y: 0, z: 1, damage: 8, period: 3.4, phase: 0.4 },
      { id: 'l2-t2', kind: 'spike', x: -6, y: 0, z: -1, damage: 7, period: 3.2, phase: 1.5 },
      { id: 'l2-t3', kind: 'curse', x: 1, y: 0, z: -7, damage: 2, period: 4.0, phase: 0.2 },
    ],
    props: [
      { kind: 'lantern', x: -1, y: 0, z: -1, scale: 1.0 },
      { kind: 'lantern', x: 1, y: 0, z: 1, scale: 1.0 },
      { kind: 'rock', x: 1, y: 0, z: -8, scale: 1.0 },
      { kind: 'tree', x: -1, y: 0, z: 8, scale: 0.95 },
      { kind: 'lantern', x: 8, y: 0, z: 1, scale: 1.0 },
      { kind: 'lantern', x: -8, y: 0, z: -1, scale: 1.0 },
    ],
  },
  {
    id: 3,
    name: '雲端聖殿與魔王城',
    subtitle: 'Cloud Citadel — 擊破 3 位下層守衛解除光梯封印，討伐紅龍骰王',
    theme: 'citadel',
    start: [0, 0, 5],
    portal: [0, 3, -4],
    parSteps: 58,
    islands: [
      // Lower Courtyard 5x5 (y=0)
      { x: -2, z: 2, w: 5, d: 5, y: 0, style: 'marble' },
      // West Shrine + Bridge (y=0)
      { x: -3, z: 4, w: 1, d: 1, y: 0, style: 'stone' },
      { x: -6, z: 3, w: 3, d: 3, y: 0, style: 'marble' },
      // East Shrine + Bridge (y=0)
      { x: 3, z: 4, w: 1, d: 1, y: 0, style: 'stone' },
      { x: 4, z: 3, w: 3, d: 3, y: 0, style: 'marble' },
      // Upper Boss Sanctum 5x5 (y=3, reached via Sky Elevator once lower guardians are cleared!)
      { x: -2, z: -4, w: 5, d: 5, y: 3, style: 'boss' },
    ],
    platforms: [
      {
        id: 'l3-elevator',
        from: [0, 0, 1],
        to: [0, 3, 1],
        period: 6.6,
        pauseAtEnds: 1.6,
        kind: 'elevator',
        requiresGuardiansCleared: true,
      },
    ],
    monsters: [
      { id: 'l3-m1', name: '聖殿衛兵', x: 0, y: 0, z: 3, hp: 25, damage: 2, kind: 'knight' },
      { id: 'l3-m2', name: '銀甲騎士', x: -5, y: 0, z: 4, hp: 28, damage: 3, kind: 'knight' },
      { id: 'l3-m3', name: '黑曜魔像', x: 5, y: 0, z: 4, hp: 28, damage: 3, kind: 'golem' },
      {
        id: 'l3-boss',
        name: '紅龍骰王 BOSS',
        x: 0,
        y: 3,
        z: -2,
        hp: 40,
        damage: 3,
        kind: 'boss',
        sealedUntilGuardiansCleared: true,
      },
    ],
    chests: [
      { id: 'l3-c1', x: -6, y: 0, z: 3, item: 'heal', requirement: { op: '>=', value: 5 } },
      { id: 'l3-c2', x: -2, y: 3, z: -1, item: 'shield', requirement: { op: '==', value: 6 } },
    ],
    traps: [
      { id: 'l3-t1', kind: 'flame', x: -3, y: 0, z: 4, damage: 8, period: 3.4, phase: 0 },
      { id: 'l3-t2', kind: 'spike', x: 3, y: 0, z: 4, damage: 8, period: 3.2, phase: 1.6 },
      { id: 'l3-t3', kind: 'curse', x: 1, y: 3, z: -1, damage: 2, period: 3.8, phase: 0.6 },
    ],
    props: [
      { kind: 'pillar', x: -2, y: 0, z: 2, scale: 1.1 },
      { kind: 'pillar', x: 2, y: 0, z: 2, scale: 1.1 },
      { kind: 'pillar', x: -2, y: 3, z: -4, scale: 1.2 },
      { kind: 'pillar', x: 2, y: 3, z: -4, scale: 1.2 },
      { kind: 'lantern', x: -2, y: 3, z: 0, scale: 1.0 },
      { kind: 'lantern', x: 2, y: 3, z: 0, scale: 1.0 },
      { kind: 'pillar', x: -6, y: 0, z: 5, scale: 0.9 },
      { kind: 'pillar', x: 6, y: 0, z: 3, scale: 0.9 },
    ],
  },
];
