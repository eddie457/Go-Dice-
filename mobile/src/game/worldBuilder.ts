import * as THREE from 'three';
import type {
  ChestDef,
  LevelDef,
  MonsterDef,
  MovingPlatformDef,
  PropDef,
  RuneSwitchDef,
  ThemeType,
  ToggleSwitchDef,
  TrapDef,
  WarpPadDef,
} from '../types';
import { createTileTexture } from './textures';

export const TILE_SIZE = 2;

export interface ThemePalette {
  skyTop: number;
  skyHorizon: number;
  fog: number;
  water: number;
  waterHighlight: number;
  sunColor: number;
  sunIntensity: number;
  hemiSky: number;
  hemiGround: number;
  cliff: number;
  cliffDeep: number;
  waterEmissive?: number;
  waterEmissiveIntensity?: number;
  cloudColor?: number;
  cloudOpacity?: number;
}

export const THEME_PALETTES: Record<ThemeType, ThemePalette> = {
  meadow: {
    skyTop: 0x5ab2f5,
    skyHorizon: 0xd9f2ff,
    fog: 0xcbeafa,
    water: 0x2699c4,
    waterHighlight: 0x62ccf0,
    sunColor: 0xfff6e0,
    sunIntensity: 1.55,
    hemiSky: 0x9ed8ff,
    hemiGround: 0x6d8f5e,
    cliff: 0x8b735b,
    cliffDeep: 0x624f3e,
  },
  sunset: {
    skyTop: 0xd86b59,
    skyHorizon: 0xffd79e,
    fog: 0xf7cfa0,
    water: 0x266c8a,
    waterHighlight: 0xf3a36b,
    sunColor: 0xffdfb0,
    sunIntensity: 1.65,
    hemiSky: 0xffc692,
    hemiGround: 0x705147,
    cliff: 0x9c654d,
    cliffDeep: 0x693f32,
  },
  sky: {
    skyTop: 0x3b8eea,
    skyHorizon: 0xffe8c2,
    fog: 0xdfeeff,
    water: 0xe6f3ff,
    waterHighlight: 0xffffff,
    waterEmissive: 0x6ea8e0,
    waterEmissiveIntensity: 0.22,
    sunColor: 0xfff4d6,
    sunIntensity: 1.65,
    hemiSky: 0xd9edff,
    hemiGround: 0x7a92b8,
    cliff: 0x8e9cb5,
    cliffDeep: 0x5d6b85,
    cloudColor: 0xfffdf8,
    cloudOpacity: 0.9,
  },
  dungeon: {
    skyTop: 0x1a1026,
    skyHorizon: 0x631f24,
    fog: 0x36141d,
    water: 0xd9381e,
    waterHighlight: 0xff8c1a,
    waterEmissive: 0xff4500,
    waterEmissiveIntensity: 0.78,
    sunColor: 0xffc896,
    sunIntensity: 1.4,
    hemiSky: 0xd68c7e,
    hemiGround: 0x54221e,
    cliff: 0x383242,
    cliffDeep: 0x201b29,
    cloudColor: 0x4a2c38,
    cloudOpacity: 0.35,
  },
  frost: {
    skyTop: 0x16325b,
    skyHorizon: 0x8be0f7,
    fog: 0x9cdbf2,
    water: 0x2b6fa3,
    waterHighlight: 0xbaf2ff,
    waterEmissive: 0x1e6091,
    waterEmissiveIntensity: 0.26,
    sunColor: 0xeaf8ff,
    sunIntensity: 1.58,
    hemiSky: 0xbceeff,
    hemiGround: 0x527494,
    cliff: 0x6e8fa8,
    cliffDeep: 0x456078,
    cloudColor: 0xeef9ff,
    cloudOpacity: 0.74,
  },
  desert: {
    skyTop: 0xc45e29,
    skyHorizon: 0xffe2a3,
    fog: 0xf4cf8e,
    water: 0xd69b4e,
    waterHighlight: 0xf5cc7a,
    waterEmissive: 0x8a5216,
    waterEmissiveIntensity: 0.14,
    sunColor: 0xffe6b3,
    sunIntensity: 1.72,
    hemiSky: 0xffd79e,
    hemiGround: 0x8c5c32,
    cliff: 0xb37840,
    cliffDeep: 0x7c4c23,
    cloudColor: 0xfff1d0,
    cloudOpacity: 0.55,
  },
  crystal: {
    skyTop: 0x120d2e,
    skyHorizon: 0x4c2d80,
    fog: 0x2b1a52,
    water: 0x291859,
    waterHighlight: 0x9c6eff,
    waterEmissive: 0x5628d9,
    waterEmissiveIntensity: 0.44,
    sunColor: 0xe6d6ff,
    sunIntensity: 1.48,
    hemiSky: 0xb69cff,
    hemiGround: 0x3f246b,
    cliff: 0x46326b,
    cliffDeep: 0x261842,
    cloudColor: 0x8f74d6,
    cloudOpacity: 0.34,
  },
};

export interface BuiltPlatform {
  def: MovingPlatformDef;
  group: THREE.Group;
  deckMat: THREE.MeshStandardMaterial;
  lockBadge: THREE.Sprite | null;
  currentGrid: THREE.Vector3;
  atEndA: boolean;
  atEndB: boolean;
  phaseTime: number;
  locked: boolean;
}

export interface BuiltMonster {
  def: MonsterDef;
  group: THREE.Group;
  bodyMesh: THREE.Object3D;
  sealMesh: THREE.Group | null;
  hp: number;
  maxHp: number;
  defeated: boolean;
  sealed: boolean;
  baseY: number;
  hitFlash: number;
}

export interface BuiltChest {
  def: ChestDef;
  group: THREE.Group;
  lidPivot: THREE.Group;
  gemMesh: THREE.Mesh;
  lockRing: THREE.Mesh;
  badgeSprite: THREE.Sprite;
  guardMonsterIds: string[];
  guardLabel: string;
  locked: boolean;
  opened: boolean;
  openAnim: number;
  shakeTimer: number;
}

export interface BuiltTrap {
  def: TrapDef;
  group: THREE.Group;
  mechanism: THREE.Group;
  secondary: THREE.Object3D | null;
  ringMat: THREE.MeshStandardMaterial;
  active: boolean;
  warning: boolean;
  triggerAnim: number;
}

export interface BuiltCrackedTile {
  key: string;
  x: number;
  y: number;
  z: number;
  mesh: THREE.Mesh;
  broken: boolean;
  breakAnim: number;
}

export interface BuiltBridge {
  bridgeId: string;
  group: THREE.Group;
  ghostGroup: THREE.Group;
  baseY: number;
  tiles: Array<{ key: string; x: number; y: number; z: number; style: string }>;
  raised: boolean;
  anim: number;
}

export interface BuiltToggleBridge {
  color: 'red' | 'blue';
  group: THREE.Group;
  ghostGroup: THREE.Group;
  baseY: number;
  tiles: Array<{ key: string; x: number; y: number; z: number }>;
  active: boolean;
  anim: number;
}

export interface BuiltRuneSwitch {
  def: RuneSwitchDef;
  group: THREE.Group;
  ringMat: THREE.MeshStandardMaterial;
  padMat: THREE.MeshStandardMaterial;
  badgeSprite: THREE.Sprite;
  activated: boolean;
  pulseTimer: number;
}

export interface BuiltWarpPad {
  def: WarpPadDef;
  group: THREE.Group;
  ringOuter: THREE.Mesh;
  ringInner: THREE.Mesh;
  beam: THREE.Mesh;
}

export interface BuiltToggleSwitch {
  def: ToggleSwitchDef;
  group: THREE.Group;
  crystal: THREE.Mesh;
  crystalMat: THREE.MeshStandardMaterial;
  ringMat: THREE.MeshStandardMaterial;
}

export interface BuiltPortal {
  group: THREE.Group;
  ringOuter: THREE.Mesh;
  ringInner: THREE.Mesh;
  beam: THREE.Mesh;
  ringMat: THREE.MeshStandardMaterial;
  beamMat: THREE.MeshBasicMaterial;
  unlocked: boolean;
}

export interface BuiltWorld {
  root: THREE.Group;
  water: THREE.Mesh;
  waterBaseY: Float32Array;
  clouds: THREE.Group[];
  platforms: BuiltPlatform[];
  monsters: BuiltMonster[];
  chests: BuiltChest[];
  traps: BuiltTrap[];
  portal: BuiltPortal;
  walkableTiles: Map<string, number>; // "x,z" -> y
  blockedTiles: Set<string>;          // "x,z" -> prop obstacle
  iceTiles: Set<string>;              // "x,z" -> slide without rotating faces
  crackedTiles: Map<string, BuiltCrackedTile>;
  bridges: BuiltBridge[];
  toggleBridges: BuiltToggleBridge[];
  activeToggleColor: 'red' | 'blue';
  runeSwitches: BuiltRuneSwitch[];
  warpPads: BuiltWarpPad[];
  toggleSwitches: BuiltToggleSwitch[];
}

export function tileKey(x: number, z: number): string {
  return `${x},${z}`;
}

export function createSkyBackdrop(palette: ThemePalette): THREE.Mesh {
  const geo = new THREE.SphereGeometry(120, 24, 16);
  const canvas = document.createElement('canvas');
  canvas.width = 4;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  const topHex = `#${palette.skyTop.toString(16).padStart(6, '0')}`;
  const midHex = `#${palette.skyHorizon.toString(16).padStart(6, '0')}`;
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, topHex);
  grad.addColorStop(0.52, midHex);
  grad.addColorStop(1, midHex);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 4, 256);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide, fog: false });
  return new THREE.Mesh(geo, mat);
}

function createPropMesh(prop: PropDef): THREE.Group {
  const g = new THREE.Group();
  const s = prop.scale ?? 1;
  g.scale.setScalar(s);

  if (prop.kind === 'tree') {
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.24, 0.9, 6),
      new THREE.MeshStandardMaterial({ color: 0x7b5235, roughness: 0.9 })
    );
    trunk.position.y = 0.45;
    trunk.castShadow = true;
    g.add(trunk);

    const foliageMat = new THREE.MeshStandardMaterial({ color: 0x3b9b5c, roughness: 0.78, flatShading: true });
    const c1 = new THREE.Mesh(new THREE.ConeGeometry(0.78, 1.25, 7), foliageMat);
    c1.position.y = 1.3;
    c1.castShadow = true;
    g.add(c1);

    const c2 = new THREE.Mesh(
      new THREE.ConeGeometry(0.56, 1.0, 7),
      new THREE.MeshStandardMaterial({ color: 0x4db86f, roughness: 0.75, flatShading: true })
    );
    c2.position.y = 1.95;
    c2.castShadow = true;
    g.add(c2);
  } else if (prop.kind === 'bush') {
    const mat = new THREE.MeshStandardMaterial({ color: 0x4db56b, roughness: 0.8, flatShading: true });
    const m1 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.52, 0), mat);
    m1.position.set(0, 0.36, 0);
    m1.castShadow = true;
    g.add(m1);
    const m2 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.36, 0), mat);
    m2.position.set(0.32, 0.26, 0.18);
    m2.castShadow = true;
    g.add(m2);
  } else if (prop.kind === 'rock') {
    const mat = new THREE.MeshStandardMaterial({ color: 0x8b959e, roughness: 0.88, flatShading: true });
    const r1 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.58, 0), mat);
    r1.position.set(0, 0.35, 0);
    r1.scale.set(1.1, 0.78, 0.95);
    r1.castShadow = true;
    g.add(r1);
    const r2 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.34, 0), mat);
    r2.position.set(-0.36, 0.22, 0.24);
    r2.castShadow = true;
    g.add(r2);
  } else if (prop.kind === 'lantern') {
    const post = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.12, 1.4, 6),
      new THREE.MeshStandardMaterial({ color: 0x454d59, roughness: 0.6, metalness: 0.3 })
    );
    post.position.y = 0.7;
    post.castShadow = true;
    g.add(post);

    const bulb = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.28, 0),
      new THREE.MeshStandardMaterial({
        color: 0xffdfa0,
        emissive: 0xffa63d,
        emissiveIntensity: 1.4,
        roughness: 0.2,
      })
    );
    bulb.position.y = 1.55;
    g.add(bulb);

    const cap = new THREE.Mesh(
      new THREE.ConeGeometry(0.36, 0.26, 6),
      new THREE.MeshStandardMaterial({ color: 0x353c47, roughness: 0.5, metalness: 0.35 })
    );
    cap.position.y = 1.85;
    g.add(cap);
  } else if (prop.kind === 'pillar') {
    const base = new THREE.Mesh(
      new THREE.BoxGeometry(0.95, 0.26, 0.95),
      new THREE.MeshStandardMaterial({ color: 0xd8dce6, roughness: 0.55 })
    );
    base.position.y = 0.13;
    base.castShadow = true;
    g.add(base);

    const col = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.36, 1.9, 8),
      new THREE.MeshStandardMaterial({ color: 0xebeef5, roughness: 0.45 })
    );
    col.position.y = 1.15;
    col.castShadow = true;
    g.add(col);

    const crystal = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.32, 0),
      new THREE.MeshStandardMaterial({
        color: 0x8cd9ff,
        emissive: 0x3b8eff,
        emissiveIntensity: 0.85,
        roughness: 0.18,
      })
    );
    crystal.position.y = 2.45;
    g.add(crystal);
  } else if (prop.kind === 'snow_pine') {
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.22, 0.85, 6),
      new THREE.MeshStandardMaterial({ color: 0x614433, roughness: 0.9 })
    );
    trunk.position.y = 0.42;
    trunk.castShadow = true;
    g.add(trunk);

    const pineMat = new THREE.MeshStandardMaterial({ color: 0x266b63, roughness: 0.78, flatShading: true });
    const snowCapMat = new THREE.MeshStandardMaterial({ color: 0xf0f9ff, roughness: 0.55, flatShading: true });
    const c1 = new THREE.Mesh(new THREE.ConeGeometry(0.76, 1.15, 7), pineMat);
    c1.position.y = 1.2;
    c1.castShadow = true;
    g.add(c1);

    const c2 = new THREE.Mesh(new THREE.ConeGeometry(0.56, 0.95, 7), pineMat);
    c2.position.y = 1.78;
    c2.castShadow = true;
    g.add(c2);

    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.4, 0.52, 7), snowCapMat);
    cap.position.y = 2.18;
    g.add(cap);
  } else if (prop.kind === 'ice_crystal') {
    const iceMat = new THREE.MeshStandardMaterial({
      color: 0x8aeaff,
      emissive: 0x2596e8,
      emissiveIntensity: 0.48,
      roughness: 0.16,
      metalness: 0.12,
      flatShading: true,
    });
    const spireMain = new THREE.Mesh(new THREE.ConeGeometry(0.44, 2.0, 5), iceMat);
    spireMain.position.y = 1.0;
    spireMain.castShadow = true;
    g.add(spireMain);

    const spireLeft = new THREE.Mesh(new THREE.ConeGeometry(0.28, 1.25, 5), iceMat);
    spireLeft.position.set(-0.34, 0.58, 0.12);
    spireLeft.rotation.z = 0.28;
    spireLeft.castShadow = true;
    g.add(spireLeft);

    const spireRight = new THREE.Mesh(new THREE.ConeGeometry(0.24, 1.05, 5), iceMat);
    spireRight.position.set(0.32, 0.48, -0.14);
    spireRight.rotation.z = -0.32;
    g.add(spireRight);
  } else if (prop.kind === 'snowman') {
    const snowMat = new THREE.MeshStandardMaterial({ color: 0xf4fbff, roughness: 0.65 });
    const b1 = new THREE.Mesh(new THREE.SphereGeometry(0.48, 12, 10), snowMat);
    b1.position.y = 0.44;
    b1.castShadow = true;
    g.add(b1);

    const b2 = new THREE.Mesh(new THREE.SphereGeometry(0.34, 12, 10), snowMat);
    b2.position.y = 1.04;
    b2.castShadow = true;
    g.add(b2);

    const scarf = new THREE.Mesh(
      new THREE.TorusGeometry(0.28, 0.075, 8, 16),
      new THREE.MeshStandardMaterial({ color: 0xe63946, roughness: 0.7 })
    );
    scarf.rotation.x = Math.PI / 2;
    scarf.position.y = 0.8;
    g.add(scarf);

    const nose = new THREE.Mesh(
      new THREE.ConeGeometry(0.06, 0.26, 6),
      new THREE.MeshStandardMaterial({ color: 0xff7b1c, roughness: 0.5 })
    );
    nose.rotation.x = Math.PI / 2;
    nose.position.set(0, 1.04, 0.36);
    g.add(nose);

    const hat = new THREE.Mesh(
      new THREE.CylinderGeometry(0.2, 0.22, 0.32, 8),
      new THREE.MeshStandardMaterial({ color: 0x243447, roughness: 0.6 })
    );
    hat.position.y = 1.46;
    g.add(hat);
  } else if (prop.kind === 'palm') {
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x9c6b3e, roughness: 0.88, flatShading: true });
    for (let i = 0; i < 4; i++) {
      const seg = new THREE.Mesh(new THREE.CylinderGeometry(0.14 - i * 0.015, 0.19 - i * 0.015, 0.48, 6), trunkMat);
      seg.position.set(i * 0.06, 0.24 + i * 0.44, 0);
      seg.rotation.z = -0.08 * i;
      seg.castShadow = true;
      g.add(seg);
    }
    const frondMat = new THREE.MeshStandardMaterial({ color: 0x3da856, roughness: 0.72, flatShading: true });
    for (let a = 0; a < 5; a++) {
      const angle = (a / 5) * Math.PI * 2;
      const frond = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.09, 0.32), frondMat);
      frond.position.set(0.2 + Math.cos(angle) * 0.46, 1.92, Math.sin(angle) * 0.46);
      frond.rotation.y = -angle;
      frond.rotation.z = -0.34;
      frond.castShadow = true;
      g.add(frond);
    }
  } else if (prop.kind === 'pyramid') {
    const sandStone = new THREE.MeshStandardMaterial({ color: 0xdca555, roughness: 0.78, flatShading: true });
    const goldCap = new THREE.MeshStandardMaterial({
      color: 0xffd152,
      emissive: 0xc27b14,
      emissiveIntensity: 0.42,
      roughness: 0.28,
      metalness: 0.45,
    });
    const pyr = new THREE.Mesh(new THREE.ConeGeometry(0.86, 1.5, 4), sandStone);
    pyr.position.y = 0.75;
    pyr.rotation.y = Math.PI / 4;
    pyr.castShadow = true;
    g.add(pyr);

    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.45, 4), goldCap);
    cap.position.y = 1.38;
    cap.rotation.y = Math.PI / 4;
    g.add(cap);
  } else if (prop.kind === 'obelisk') {
    const stoneMat = new THREE.MeshStandardMaterial({ color: 0xc99652, roughness: 0.65, flatShading: true });
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xffd54f,
      emissive: 0xe69514,
      emissiveIntensity: 0.55,
      roughness: 0.25,
      metalness: 0.5,
    });
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.28, 0.76), stoneMat);
    base.position.y = 0.14;
    base.castShadow = true;
    g.add(base);

    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.3, 1.95, 4), stoneMat);
    shaft.position.y = 1.22;
    shaft.rotation.y = Math.PI / 4;
    shaft.castShadow = true;
    g.add(shaft);

    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.42, 4), goldMat);
    tip.position.y = 2.38;
    tip.rotation.y = Math.PI / 4;
    g.add(tip);

    const runeRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.32, 0.04, 8, 16),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0ea5e9, emissiveIntensity: 1.2 })
    );
    runeRing.rotation.x = Math.PI / 2;
    runeRing.position.y = 1.35;
    g.add(runeRing);
  } else if (prop.kind === 'glow_mushroom') {
    const stem = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.26, 0.95, 8),
      new THREE.MeshStandardMaterial({ color: 0xd9c8f5, roughness: 0.65 })
    );
    stem.position.y = 0.48;
    stem.castShadow = true;
    g.add(stem);

    const cap = new THREE.Mesh(
      new THREE.SphereGeometry(0.72, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.58),
      new THREE.MeshStandardMaterial({
        color: 0x8b5cf6,
        emissive: 0x6d28d9,
        emissiveIntensity: 0.65,
        roughness: 0.32,
        flatShading: true,
      })
    );
    cap.position.y = 0.85;
    cap.castShadow = true;
    g.add(cap);

    const spotMat = new THREE.MeshStandardMaterial({
      color: 0x67f5ff,
      emissive: 0x22d3ee,
      emissiveIntensity: 1.4,
    });
    for (const [sx, sy, sz] of [[0.36, 1.32, 0.22], [-0.34, 1.28, 0.24], [0.06, 1.48, -0.28]]) {
      const spot = new THREE.Mesh(new THREE.SphereGeometry(0.1, 6, 6), spotMat);
      spot.position.set(sx, sy, sz);
      g.add(spot);
    }
  } else if (prop.kind === 'crystal_cluster') {
    const cMat = new THREE.MeshStandardMaterial({
      color: 0xc084fc,
      emissive: 0x9333ea,
      emissiveIntensity: 0.72,
      roughness: 0.16,
      metalness: 0.18,
      flatShading: true,
    });
    const m1 = new THREE.Mesh(new THREE.OctahedronGeometry(0.5, 0), cMat);
    m1.scale.set(0.78, 1.95, 0.78);
    m1.position.y = 0.98;
    m1.castShadow = true;
    g.add(m1);

    const m2 = new THREE.Mesh(new THREE.OctahedronGeometry(0.36, 0), cMat);
    m2.scale.set(0.75, 1.55, 0.75);
    m2.position.set(-0.36, 0.62, 0.16);
    m2.rotation.z = 0.36;
    g.add(m2);

    const m3 = new THREE.Mesh(new THREE.OctahedronGeometry(0.3, 0), cMat);
    m3.scale.set(0.75, 1.4, 0.75);
    m3.position.set(0.34, 0.54, -0.18);
    m3.rotation.z = -0.34;
    g.add(m3);
  } else if (prop.kind === 'rune_ring') {
    const ped = new THREE.Mesh(
      new THREE.CylinderGeometry(0.46, 0.58, 0.36, 8),
      new THREE.MeshStandardMaterial({ color: 0x3b2c63, roughness: 0.55 })
    );
    ped.position.y = 0.18;
    ped.castShadow = true;
    g.add(ped);

    const outer = new THREE.Mesh(
      new THREE.TorusGeometry(0.62, 0.06, 8, 20),
      new THREE.MeshStandardMaterial({
        color: 0xffd54f,
        emissive: 0xf59e0b,
        emissiveIntensity: 1.05,
        metalness: 0.5,
      })
    );
    outer.position.y = 1.25;
    g.add(outer);

    const core = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.28, 0),
      new THREE.MeshStandardMaterial({
        color: 0x7ce8ff,
        emissive: 0x38bdf8,
        emissiveIntensity: 1.45,
      })
    );
    core.position.y = 1.25;
    g.add(core);
  }

  return g;
}

function createMonsterMesh(def: MonsterDef): {
  group: THREE.Group;
  body: THREE.Object3D;
  sealMesh: THREE.Group | null;
} {
  const group = new THREE.Group();
  const body = new THREE.Group();
  group.add(body);

  const fp = def.footprint ?? 1;
  const eyeWhiteMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.2 });
  const pupilMat = new THREE.MeshStandardMaterial({ color: 0x161922, roughness: 0.2 });

  const addEyes = (y: number, z: number, spread: number, scale = 1) => {
    for (const sign of [-1, 1]) {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.16 * scale, 10, 10), eyeWhiteMat);
      eye.position.set(sign * spread, y, z);
      body.add(eye);
      const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.08 * scale, 8, 8), pupilMat);
      pupil.position.set(sign * spread, y, z + 0.11 * scale);
      body.add(pupil);
    }
  };

  if (def.kind === 'slime') {
    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(0.68, 16, 14),
      new THREE.MeshStandardMaterial({
        color: 0x3bd48a,
        emissive: 0x124d31,
        emissiveIntensity: 0.22,
        roughness: 0.2,
        metalness: 0.05,
      })
    );
    dome.scale.set(1.06, 0.86, 1.06);
    dome.position.y = 0.56;
    dome.castShadow = true;
    body.add(dome);
    addEyes(0.65, 0.58, 0.24, 1);

    // Cute tiny sprout leaf on top
    const stem = new THREE.Mesh(
      new THREE.CylinderGeometry(0.035, 0.045, 0.28, 6),
      new THREE.MeshStandardMaterial({ color: 0x269958, roughness: 0.6 })
    );
    stem.position.set(0, 1.24, 0);
    body.add(stem);
    const leaf = new THREE.Mesh(
      new THREE.SphereGeometry(0.16, 8, 8),
      new THREE.MeshStandardMaterial({ color: 0x67e883, roughness: 0.4 })
    );
    leaf.scale.set(1.3, 0.35, 0.75);
    leaf.position.set(0.14, 1.38, 0);
    leaf.rotation.z = 0.35;
    body.add(leaf);
  } else if (def.kind === 'crab') {
    const shellMat = new THREE.MeshStandardMaterial({
      color: 0xe85545,
      roughness: 0.35,
      metalness: 0.15,
      flatShading: true,
    });
    const darkCoralMat = new THREE.MeshStandardMaterial({ color: 0xb83428, roughness: 0.5 });

    const shell = new THREE.Mesh(new THREE.DodecahedronGeometry(0.66, 0), shellMat);
    shell.scale.set(1.18, 0.68, 0.96);
    shell.position.y = 0.52;
    shell.castShadow = true;
    body.add(shell);

    // Eye stalks
    for (const sign of [-1, 1]) {
      const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.3, 6), darkCoralMat);
      stalk.position.set(sign * 0.26, 0.92, 0.36);
      stalk.rotation.z = -sign * 0.15;
      body.add(stalk);

      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 10), eyeWhiteMat);
      eye.position.set(sign * 0.29, 1.08, 0.4);
      body.add(eye);
      const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.065, 8, 8), pupilMat);
      pupil.position.set(sign * 0.29, 1.08, 0.5);
      body.add(pupil);

      // Oversized raised pincers
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.18, 0.38), darkCoralMat);
      arm.position.set(sign * 0.68, 0.58, 0.32);
      arm.rotation.y = -sign * 0.4;
      body.add(arm);

      const claw = new THREE.Mesh(new THREE.SphereGeometry(0.28, 10, 10), shellMat);
      claw.scale.set(0.95, 0.72, 1.25);
      claw.position.set(sign * 0.78, 0.78, 0.56);
      claw.castShadow = true;
      body.add(claw);

      // 3 stubby legs per side
      for (let legIdx = -1; legIdx <= 1; legIdx++) {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.04, 0.42, 5), darkCoralMat);
        leg.position.set(sign * 0.74, 0.24, legIdx * 0.26);
        leg.rotation.z = sign * 0.65;
        body.add(leg);
      }
    }
  } else if (def.kind === 'totem') {
    const stoneMat = new THREE.MeshStandardMaterial({
      color: 0xd9a86c,
      roughness: 0.78,
      flatShading: true,
    });
    const tealMat = new THREE.MeshStandardMaterial({
      color: 0x26b5a9,
      emissive: 0x0f5c57,
      emissiveIntensity: 0.35,
      roughness: 0.38,
    });
    const eyeGlow = new THREE.MeshStandardMaterial({
      color: 0xffe46b,
      emissive: 0xff9f1a,
      emissiveIntensity: 1.7,
    });

    const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.52, 1.38, 8), stoneMat);
    pillar.position.y = 0.86;
    pillar.castShadow = true;
    body.add(pillar);

    const headband = new THREE.Mesh(new THREE.CylinderGeometry(0.51, 0.51, 0.24, 8), tealMat);
    headband.position.y = 1.32;
    body.add(headband);

    // Tribal side wings
    for (const sign of [-1, 1]) {
      const wing = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.3, 0.14), tealMat);
      wing.position.set(sign * 0.66, 1.05, 0);
      wing.rotation.z = sign * 0.28;
      wing.castShadow = true;
      body.add(wing);

      const eye = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.13, 0.12), eyeGlow);
      eye.position.set(sign * 0.18, 1.0, 0.44);
      eye.rotation.z = -sign * 0.2;
      body.add(eye);
    }

    const crest = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.44, 5), tealMat);
    crest.position.set(0, 1.74, 0);
    body.add(crest);
  } else if (def.kind === 'golem') {
    const torso = new THREE.Mesh(
      new THREE.DodecahedronGeometry(0.7, 0),
      new THREE.MeshStandardMaterial({ color: 0x7b8394, roughness: 0.82, flatShading: true })
    );
    torso.position.y = 0.76;
    torso.castShadow = true;
    body.add(torso);

    const visor = new THREE.Mesh(
      new THREE.BoxGeometry(0.76, 0.22, 0.24),
      new THREE.MeshStandardMaterial({ color: 0x222630, roughness: 0.4 })
    );
    visor.position.set(0, 0.85, 0.54);
    body.add(visor);

    const glowMat = new THREE.MeshStandardMaterial({
      color: 0xffb648,
      emissive: 0xff8019,
      emissiveIntensity: 1.5,
    });
    for (const sign of [-1, 1]) {
      const eye = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.11, 0.1), glowMat);
      eye.position.set(sign * 0.2, 0.85, 0.65);
      body.add(eye);
      const fist = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.28, 0),
        new THREE.MeshStandardMaterial({ color: 0x626b7c, roughness: 0.85, flatShading: true })
      );
      fist.position.set(sign * 0.88, 0.52, 0.14);
      fist.castShadow = true;
      body.add(fist);
    }
  } else if (def.kind === 'wisp') {
    const orbMat = new THREE.MeshStandardMaterial({
      color: 0x99e9ff,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.85,
      roughness: 0.16,
    });
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xffd359,
      emissive: 0xc27803,
      emissiveIntensity: 0.4,
      roughness: 0.25,
      metalness: 0.72,
    });

    const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.56, 1), orbMat);
    core.position.y = 0.96;
    core.castShadow = true;
    body.add(core);

    const halo = new THREE.Mesh(new THREE.TorusGeometry(0.74, 0.065, 8, 24), goldMat);
    halo.position.y = 0.96;
    halo.rotation.x = Math.PI * 0.38;
    halo.rotation.y = 0.3;
    body.add(halo);

    // Floating fairy wings
    const wingMat = new THREE.MeshStandardMaterial({
      color: 0xfff8e7,
      emissive: 0xbae6fd,
      emissiveIntensity: 0.45,
      roughness: 0.25,
    });
    for (const sign of [-1, 1]) {
      const wing = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.72, 4), wingMat);
      wing.position.set(sign * 0.68, 1.08, -0.14);
      wing.rotation.z = -sign * 1.15;
      body.add(wing);
    }
    addEyes(0.96, 0.48, 0.19, 0.9);
  } else if (def.kind === 'sentinel') {
    const silverMat = new THREE.MeshStandardMaterial({
      color: 0xe6eef8,
      roughness: 0.26,
      metalness: 0.65,
    });
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xf6c343,
      roughness: 0.28,
      metalness: 0.75,
    });
    const azureGlow = new THREE.MeshStandardMaterial({
      color: 0x7dd3fc,
      emissive: 0x0ea5e9,
      emissiveIntensity: 1.6,
    });

    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.56, 0.98, 8), silverMat);
    torso.position.y = 0.58;
    torso.castShadow = true;
    body.add(torso);

    const chestBand = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.2, 0.68), goldMat);
    chestBand.position.y = 0.78;
    body.add(chestBand);

    const helm = new THREE.Mesh(new THREE.OctahedronGeometry(0.44, 1), silverMat);
    helm.position.y = 1.3;
    helm.castShadow = true;
    body.add(helm);

    const crest = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.42, 0.54), goldMat);
    crest.position.set(0, 1.66, -0.04);
    body.add(crest);

    for (const sign of [-1, 1]) {
      const eye = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.08, 0.08), azureGlow);
      eye.position.set(sign * 0.15, 1.28, 0.36);
      body.add(eye);

      // Feathered sky wings
      const wing = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.38, 0.1), silverMat);
      wing.position.set(sign * 0.74, 1.02, -0.24);
      wing.rotation.z = sign * 0.42;
      wing.rotation.y = -sign * 0.28;
      wing.castShadow = true;
      body.add(wing);
    }

    // Upright golden spear
    const spear = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.85, 6), goldMat);
    spear.position.set(0.68, 1.02, 0.22);
    body.add(spear);
    const spearTip = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.42, 4), azureGlow);
    spearTip.position.set(0.68, 2.04, 0.22);
    body.add(spearTip);
  } else if (def.kind === 'imp') {
    const impMat = new THREE.MeshStandardMaterial({
      color: 0xd93b58,
      emissive: 0x5c0f1f,
      emissiveIntensity: 0.3,
      roughness: 0.38,
      flatShading: true,
    });
    const wingMat = new THREE.MeshStandardMaterial({
      color: 0x3b1f3b,
      roughness: 0.55,
      flatShading: true,
    });
    const yellowEye = new THREE.MeshStandardMaterial({
      color: 0xfff078,
      emissive: 0xffa600,
      emissiveIntensity: 1.9,
    });

    const torso = new THREE.Mesh(new THREE.DodecahedronGeometry(0.54, 0), impMat);
    torso.scale.set(0.95, 1.12, 0.9);
    torso.position.y = 0.78;
    torso.castShadow = true;
    body.add(torso);

    for (const sign of [-1, 1]) {
      // Curved devil horns
      const horn = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.46, 5), wingMat);
      horn.position.set(sign * 0.28, 1.42, 0.05);
      horn.rotation.z = -sign * 0.45;
      body.add(horn);

      // Mischievous slanted eyes
      const eye = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.1, 0.08), yellowEye);
      eye.position.set(sign * 0.18, 0.9, 0.45);
      eye.rotation.z = sign * 0.28;
      body.add(eye);

      // Jagged bat wings
      const wing = new THREE.Mesh(new THREE.ConeGeometry(0.34, 0.78, 3), wingMat);
      wing.position.set(sign * 0.68, 0.94, -0.2);
      wing.rotation.z = -sign * 1.15;
      wing.rotation.y = sign * 0.25;
      wing.castShadow = true;
      body.add(wing);
    }

    // Pointed devil tail
    const tail = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.56, 4), impMat);
    tail.position.set(0, 0.45, -0.58);
    tail.rotation.x = -0.9;
    body.add(tail);
  } else if (def.kind === 'knight') {
    const armorMat = new THREE.MeshStandardMaterial({ color: 0x3b4861, roughness: 0.35, metalness: 0.62 });
    const trimMat = new THREE.MeshStandardMaterial({ color: 0xe84855, roughness: 0.45 });

    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.58, 0.95, 8), armorMat);
    torso.position.y = 0.56;
    torso.castShadow = true;
    body.add(torso);

    const helm = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.58, 0.66), armorMat);
    helm.position.y = 1.24;
    helm.castShadow = true;
    body.add(helm);

    const plume = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.64, 6), trimMat);
    plume.position.set(0, 1.74, -0.05);
    plume.rotation.x = -0.25;
    body.add(plume);

    const eyeGlow = new THREE.MeshStandardMaterial({
      color: 0x73e8ff,
      emissive: 0x26c6ff,
      emissiveIntensity: 1.6,
    });
    for (const sign of [-1, 1]) {
      const eye = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.08, 0.08), eyeGlow);
      eye.position.set(sign * 0.16, 1.24, 0.34);
      body.add(eye);

      const pauldron = new THREE.Mesh(new THREE.SphereGeometry(0.24, 8, 8), armorMat);
      pauldron.position.set(sign * 0.58, 0.92, 0);
      body.add(pauldron);
    }

    // Broadsword held upright
    const blade = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 1.25, 0.06),
      new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.2, metalness: 0.85 })
    );
    blade.position.set(0.68, 1.05, 0.28);
    body.add(blade);
  } else if (def.kind === 'gargoyle') {
    const obsidianMat = new THREE.MeshStandardMaterial({
      color: 0x2d2a3d,
      roughness: 0.55,
      metalness: 0.35,
      flatShading: true,
    });
    const magmaMat = new THREE.MeshStandardMaterial({
      color: 0xff7b29,
      emissive: 0xff4500,
      emissiveIntensity: 1.8,
    });

    const torso = new THREE.Mesh(new THREE.DodecahedronGeometry(0.66, 0), obsidianMat);
    torso.scale.set(1.05, 0.92, 0.95);
    torso.position.y = 0.68;
    torso.castShadow = true;
    body.add(torso);

    // Molten chest core
    const chestCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), magmaMat);
    chestCore.position.set(0, 0.72, 0.52);
    body.add(chestCore);

    const head = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.44, 0.56), obsidianMat);
    head.position.set(0, 1.24, 0.16);
    head.castShadow = true;
    body.add(head);

    for (const sign of [-1, 1]) {
      const horn = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.48, 5), obsidianMat);
      horn.position.set(sign * 0.28, 1.56, 0.02);
      horn.rotation.z = -sign * 0.35;
      horn.rotation.x = -0.35;
      body.add(horn);

      const eye = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.09, 0.08), magmaMat);
      eye.position.set(sign * 0.14, 1.28, 0.45);
      body.add(eye);

      // Wide jagged stone bat wings
      const wing = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.62, 0.12), obsidianMat);
      wing.position.set(sign * 0.84, 1.02, -0.24);
      wing.rotation.z = sign * 0.38;
      wing.rotation.y = -sign * 0.35;
      wing.castShadow = true;
      body.add(wing);
    }
  } else if (def.kind === 'frost_slime') {
    const iceMat = new THREE.MeshStandardMaterial({
      color: 0x67e8f9,
      emissive: 0x0284c7,
      emissiveIntensity: 0.35,
      roughness: 0.18,
      metalness: 0.08,
    });
    const dome = new THREE.Mesh(new THREE.SphereGeometry(0.72, 16, 12), iceMat);
    dome.scale.set(1.06, 0.84, 1.06);
    dome.position.y = 0.56;
    dome.castShadow = true;
    body.add(dome);
    const crown = new THREE.Mesh(
      new THREE.ConeGeometry(0.24, 0.52, 5),
      new THREE.MeshStandardMaterial({ color: 0xe0f8ff, emissive: 0x38bdf8, emissiveIntensity: 0.5, flatShading: true })
    );
    crown.position.y = 1.24;
    body.add(crown);
    addEyes(0.68, 0.58, 0.24, 0.95);
  } else if (def.kind === 'wolf') {
    const furMat = new THREE.MeshStandardMaterial({ color: 0xd8ecfa, roughness: 0.72, flatShading: true });
    const darkFur = new THREE.MeshStandardMaterial({ color: 0x567999, roughness: 0.75, flatShading: true });
    const eyeGlow = new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0ea5e9, emissiveIntensity: 1.5 });
    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.62, 1.08), darkFur);
    torso.position.y = 0.56;
    torso.castShadow = true;
    body.add(torso);
    const mane = new THREE.Mesh(new THREE.DodecahedronGeometry(0.56, 0), furMat);
    mane.position.set(0, 0.84, 0.32);
    body.add(mane);
    const snout = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.28, 0.44), furMat);
    snout.position.set(0, 0.84, 0.76);
    body.add(snout);
    for (const sign of [-1, 1]) {
      const ear = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.38, 4), darkFur);
      ear.position.set(sign * 0.24, 1.32, 0.26);
      body.add(ear);
      const eye = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.08, 0.08), eyeGlow);
      eye.position.set(sign * 0.16, 0.98, 0.72);
      body.add(eye);
    }
  } else if (def.kind === 'yeti') {
    const snowFur = new THREE.MeshStandardMaterial({ color: 0xeaf6ff, roughness: 0.78, flatShading: true });
    const glacierMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.55,
      flatShading: true,
    });
    const torso = new THREE.Mesh(new THREE.BoxGeometry(1.18, 1.15, 0.9), snowFur);
    torso.position.y = 0.76;
    torso.castShadow = true;
    body.add(torso);
    const visor = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.22, 0.14), glacierMat);
    visor.position.set(0, 1.06, 0.44);
    body.add(visor);
    for (const sign of [-1, 1]) {
      const fist = new THREE.Mesh(new THREE.DodecahedronGeometry(0.34, 0), glacierMat);
      fist.position.set(sign * 0.76, 0.58, 0.16);
      fist.castShadow = true;
      body.add(fist);
      const horn = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.42, 5), glacierMat);
      horn.position.set(sign * 0.42, 1.48, 0);
      horn.rotation.z = -sign * 0.25;
      body.add(horn);
    }
  } else if (def.kind === 'scorpion') {
    const chitinMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.45, metalness: 0.2, flatShading: true });
    const stingerMat = new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xb91c1c, emissiveIntensity: 0.7 });
    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.44, 1.04), chitinMat);
    torso.position.y = 0.42;
    torso.castShadow = true;
    body.add(torso);
    // Curved segmented stinger tail rising over back
    for (let i = 0; i < 3; i++) {
      const seg = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.28, 0.28), chitinMat);
      seg.position.set(0, 0.72 + i * 0.28, -0.46 + i * 0.22);
      body.add(seg);
    }
    const stinger = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.42, 5), stingerMat);
    stinger.position.set(0, 1.38, 0.22);
    stinger.rotation.x = Math.PI * 0.65;
    body.add(stinger);
    for (const sign of [-1, 1]) {
      const claw = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.24, 0.56), chitinMat);
      claw.position.set(sign * 0.58, 0.42, 0.54);
      claw.rotation.y = -sign * 0.3;
      body.add(claw);
    }
    addEyes(0.54, 0.52, 0.22, 0.85);
  } else if (def.kind === 'mummy') {
    const wrapMat = new THREE.MeshStandardMaterial({ color: 0xeae0c8, roughness: 0.88, flatShading: true });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xf5b82e, roughness: 0.3, metalness: 0.6 });
    const eyeGlow = new THREE.MeshStandardMaterial({ color: 0x2dd4bf, emissive: 0x14b8a6, emissiveIntensity: 1.5 });
    const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.84, 1.36, 0.72), wrapMat);
    pillar.position.y = 0.72;
    pillar.castShadow = true;
    body.add(pillar);
    const collar = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.22, 0.82), goldMat);
    collar.position.y = 0.92;
    body.add(collar);
    const visor = new THREE.Mesh(
      new THREE.BoxGeometry(0.66, 0.2, 0.12),
      new THREE.MeshStandardMaterial({ color: 0x1f1916 })
    );
    visor.position.set(0, 1.16, 0.35);
    body.add(visor);
    for (const sign of [-1, 1]) {
      const eye = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.08, 0.08), eyeGlow);
      eye.position.set(sign * 0.16, 1.16, 0.42);
      body.add(eye);
    }
  } else if (def.kind === 'scarab') {
    const shellMat = new THREE.MeshStandardMaterial({
      color: 0xfbbf24,
      emissive: 0xb45309,
      emissiveIntensity: 0.25,
      roughness: 0.24,
      metalness: 0.65,
    });
    const wingMat = new THREE.MeshStandardMaterial({ color: 0x10b981, emissive: 0x059669, emissiveIntensity: 0.4 });
    const shell = new THREE.Mesh(new THREE.SphereGeometry(0.66, 14, 10), shellMat);
    shell.scale.set(1.05, 0.72, 1.2);
    shell.position.y = 0.62;
    shell.castShadow = true;
    body.add(shell);
    for (const sign of [-1, 1]) {
      const wing = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.08, 0.42), wingMat);
      wing.position.set(sign * 0.74, 0.84, -0.08);
      wing.rotation.z = sign * 0.32;
      body.add(wing);
    }
    const sunOrb = new THREE.Mesh(
      new THREE.SphereGeometry(0.24, 10, 10),
      new THREE.MeshStandardMaterial({ color: 0xfff3b0, emissive: 0xf59e0b, emissiveIntensity: 1.5 })
    );
    sunOrb.position.set(0, 1.24, 0.22);
    body.add(sunOrb);
    addEyes(0.64, 0.74, 0.2, 0.75);
  } else if (def.kind === 'crystal_golem') {
    const rockMat = new THREE.MeshStandardMaterial({ color: 0x4c2d80, roughness: 0.52, flatShading: true });
    const gemMat = new THREE.MeshStandardMaterial({
      color: 0xe879f9,
      emissive: 0xc026d3,
      emissiveIntensity: 1.15,
      roughness: 0.18,
    });
    const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.68, 0), rockMat);
    core.scale.set(1.0, 1.22, 0.92);
    core.position.y = 0.86;
    core.castShadow = true;
    body.add(core);
    const heart = new THREE.Mesh(new THREE.OctahedronGeometry(0.32, 0), gemMat);
    heart.position.set(0, 0.88, 0.44);
    body.add(heart);
    for (const sign of [-1, 1]) {
      const shard = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 0), gemMat);
      shard.scale.set(0.7, 1.4, 0.7);
      shard.position.set(sign * 0.76, 0.96, 0);
      body.add(shard);
    }
  } else if (def.kind === 'mage') {
    const robeMat = new THREE.MeshStandardMaterial({ color: 0x2a1b4e, roughness: 0.65, flatShading: true });
    const trimMat = new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0xd97706, emissiveIntensity: 0.45 });
    const robe = new THREE.Mesh(new THREE.ConeGeometry(0.66, 1.16, 7), robeMat);
    robe.position.y = 0.6;
    robe.castShadow = true;
    body.add(robe);
    const hat = new THREE.Mesh(new THREE.ConeGeometry(0.54, 0.76, 7), robeMat);
    hat.position.set(0, 1.48, -0.04);
    hat.rotation.x = -0.18;
    body.add(hat);
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.68, 0.08, 10), trimMat);
    brim.position.y = 1.18;
    body.add(brim);
    const eyeGlow = new THREE.MeshStandardMaterial({ color: 0x67f5ff, emissive: 0x22d3ee, emissiveIntensity: 1.7 });
    for (const sign of [-1, 1]) {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 8), eyeGlow);
      eye.position.set(sign * 0.16, 1.0, 0.34);
      body.add(eye);
    }
    const orb = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.22, 0),
      new THREE.MeshStandardMaterial({ color: 0xe879f9, emissive: 0xa855f7, emissiveIntensity: 1.4 })
    );
    orb.position.set(0.72, 0.92, 0.25);
    body.add(orb);
  } else if (def.kind === 'star_wisp') {
    const starMat = new THREE.MeshStandardMaterial({
      color: 0xfef08a,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.95,
      roughness: 0.2,
    });
    const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.58, 0), starMat);
    core.position.y = 0.92;
    core.castShadow = true;
    body.add(core);
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.82, 0.06, 8, 24),
      new THREE.MeshStandardMaterial({ color: 0x7ce8ff, emissive: 0x38bdf8, emissiveIntensity: 1.3 })
    );
    ring.position.y = 0.92;
    ring.rotation.x = 1.1;
    body.add(ring);
    addEyes(0.95, 0.44, 0.18, 0.8);
  } else {
    // COLOSSAL 2x2 WORLD BOSSES
    const variant = def.bossVariant ?? 'dragon';
    const bossScale = fp >= 2 ? 1.85 : 1.0;
    body.scale.setScalar(bossScale);

    if (variant === 'golem') {
      // 1-3 BOSS: 海島巨岩王 (Ancient Mossy Basalt Colossus)
      const rockMat = new THREE.MeshStandardMaterial({
        color: 0x56606e,
        roughness: 0.85,
        flatShading: true,
      });
      const mossMat = new THREE.MeshStandardMaterial({
        color: 0x38a169,
        roughness: 0.78,
        flatShading: true,
      });
      const emeraldGlow = new THREE.MeshStandardMaterial({
        color: 0x68f7a6,
        emissive: 0x16c76c,
        emissiveIntensity: 1.85,
      });

      const torso = new THREE.Mesh(new THREE.DodecahedronGeometry(0.88, 0), rockMat);
      torso.scale.set(1.15, 1.05, 0.96);
      torso.position.y = 0.98;
      torso.castShadow = true;
      body.add(torso);

      const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.32, 0), emeraldGlow);
      core.position.set(0, 0.92, 0.74);
      body.add(core);

      const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.68, 0.34, 6), mossMat);
      crown.position.y = 1.72;
      crown.castShadow = true;
      body.add(crown);

      for (const sign of [-1, 1]) {
        const shoulder = new THREE.Mesh(new THREE.DodecahedronGeometry(0.42, 0), mossMat);
        shoulder.position.set(sign * 0.88, 1.38, -0.05);
        shoulder.castShadow = true;
        body.add(shoulder);

        const fist = new THREE.Mesh(new THREE.DodecahedronGeometry(0.38, 0), rockMat);
        fist.position.set(sign * 1.02, 0.56, 0.34);
        fist.castShadow = true;
        body.add(fist);

        const eye = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.12, 0.1), emeraldGlow);
        eye.position.set(sign * 0.24, 1.32, 0.66);
        body.add(eye);
      }

      const ring = new THREE.Mesh(new THREE.TorusGeometry(1.04, 0.06, 8, 28), emeraldGlow);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = 0.22;
      body.add(ring);
    } else if (variant === 'seraph') {
      // 2-3 BOSS: 天翼銀騎士長 (Four-Winged Celestial Silver Paladin)
      const silverMat = new THREE.MeshStandardMaterial({
        color: 0xf0f5fc,
        roughness: 0.2,
        metalness: 0.72,
      });
      const goldMat = new THREE.MeshStandardMaterial({
        color: 0xffcf48,
        emissive: 0xa66300,
        emissiveIntensity: 0.35,
        roughness: 0.24,
        metalness: 0.8,
      });
      const skyGlow = new THREE.MeshStandardMaterial({
        color: 0x7ce8ff,
        emissive: 0x0ea5e9,
        emissiveIntensity: 1.9,
      });

      const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.76, 1.18, 8), silverMat);
      torso.position.y = 0.76;
      torso.castShadow = true;
      body.add(torso);

      const breastplate = new THREE.Mesh(new THREE.OctahedronGeometry(0.3, 0), skyGlow);
      breastplate.position.set(0, 0.94, 0.56);
      body.add(breastplate);

      const helm = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.66, 0.72), silverMat);
      helm.position.y = 1.54;
      helm.castShadow = true;
      body.add(helm);

      const halo = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.06, 8, 24), goldMat);
      halo.position.set(0, 1.96, -0.22);
      body.add(halo);

      for (const sign of [-1, 1]) {
        const eye = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.1, 0.1), skyGlow);
        eye.position.set(sign * 0.2, 1.54, 0.38);
        body.add(eye);

        const pauldron = new THREE.Mesh(new THREE.SphereGeometry(0.32, 10, 10), goldMat);
        pauldron.position.set(sign * 0.72, 1.16, 0);
        body.add(pauldron);

        // 4 radiant spread wings (upper + lower pair)
        const upperWing = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.44, 0.1), silverMat);
        upperWing.position.set(sign * 1.05, 1.48, -0.34);
        upperWing.rotation.z = sign * 0.46;
        upperWing.rotation.y = -sign * 0.25;
        upperWing.castShadow = true;
        body.add(upperWing);

        const lowerWing = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.34, 0.1), goldMat);
        lowerWing.position.set(sign * 0.94, 0.94, -0.36);
        lowerWing.rotation.z = sign * 0.14;
        lowerWing.rotation.y = -sign * 0.25;
        lowerWing.castShadow = true;
        body.add(lowerWing);
      }

      // Giant sky lance
      const lance = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 2.0, 6), goldMat);
      lance.position.set(0.92, 1.06, 0.28);
      body.add(lance);
      const lanceTip = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.56, 4), skyGlow);
      lanceTip.position.set(0.92, 2.18, 0.28);
      body.add(lanceTip);

      const aura = new THREE.Mesh(new THREE.TorusGeometry(1.04, 0.055, 8, 28), skyGlow);
      aura.rotation.x = Math.PI / 2;
      aura.position.y = 0.22;
      body.add(aura);
    } else if (variant === 'frost_dragon') {
      // 4-3 BOSS: 寒霜冰龍王 (Glacial Crystal Dragon)
      const iceScale = new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        roughness: 0.24,
        metalness: 0.26,
        flatShading: true,
      });
      const deepIce = new THREE.MeshStandardMaterial({
        color: 0x0369a1,
        roughness: 0.35,
        flatShading: true,
      });
      const crystalMat = new THREE.MeshStandardMaterial({
        color: 0xe0f8ff,
        emissive: 0x38bdf8,
        emissiveIntensity: 1.25,
        roughness: 0.14,
      });

      const torso = new THREE.Mesh(new THREE.BoxGeometry(1.18, 1.12, 1.06), iceScale);
      torso.position.y = 0.86;
      torso.castShadow = true;
      body.add(torso);

      const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.34, 0), crystalMat);
      core.position.set(0, 0.94, 0.56);
      body.add(core);

      const head = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.64, 0.94), iceScale);
      head.position.set(0, 1.66, 0.22);
      head.castShadow = true;
      body.add(head);

      for (const sign of [-1, 1]) {
        const horn = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.82, 5), crystalMat);
        horn.position.set(sign * 0.42, 2.15, -0.05);
        horn.rotation.z = -sign * 0.32;
        horn.rotation.x = -0.24;
        body.add(horn);

        const eye = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.13, 0.1), crystalMat);
        eye.position.set(sign * 0.24, 1.68, 0.68);
        body.add(eye);

        const wing = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.72, 0.12), deepIce);
        wing.position.set(sign * 1.08, 1.26, -0.32);
        wing.rotation.z = sign * 0.36;
        wing.rotation.y = -sign * 0.3;
        wing.castShadow = true;
        body.add(wing);

        const wingIce = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.14, 0.16), crystalMat);
        wingIce.position.set(sign * 1.08, 1.58, -0.32);
        wingIce.rotation.z = sign * 0.36;
        wingIce.rotation.y = -sign * 0.3;
        body.add(wingIce);
      }

      const aura = new THREE.Mesh(new THREE.TorusGeometry(1.08, 0.065, 8, 28), crystalMat);
      aura.rotation.x = Math.PI / 2;
      aura.position.y = 0.22;
      body.add(aura);
    } else if (variant === 'sphinx') {
      // 5-3 BOSS: 太陽神斯芬克斯 (Golden Solar Sphinx)
      const sandMat = new THREE.MeshStandardMaterial({ color: 0xe3b162, roughness: 0.55, flatShading: true });
      const goldMat = new THREE.MeshStandardMaterial({
        color: 0xffd54f,
        emissive: 0xc27803,
        emissiveIntensity: 0.45,
        roughness: 0.22,
        metalness: 0.72,
      });
      const lapisMat = new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.4 });
      const sunGlow = new THREE.MeshStandardMaterial({
        color: 0xfff7b8,
        emissive: 0xf59e0b,
        emissiveIntensity: 1.8,
      });

      const lionBody = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.9, 1.28), sandMat);
      lionBody.position.set(0, 0.65, -0.05);
      lionBody.castShadow = true;
      body.add(lionBody);

      const head = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.72, 0.76), sandMat);
      head.position.set(0, 1.48, 0.26);
      head.castShadow = true;
      body.add(head);

      // Iconic Pharaoh Nemes headdress & Solar Disc Crown
      const nemes = new THREE.Mesh(new THREE.ConeGeometry(0.72, 0.92, 4), lapisMat);
      nemes.position.set(0, 1.54, 0.16);
      nemes.rotation.y = Math.PI / 4;
      body.add(nemes);

      const sunDisc = new THREE.Mesh(new THREE.SphereGeometry(0.32, 14, 12), sunGlow);
      sunDisc.position.set(0, 2.24, 0.22);
      body.add(sunDisc);

      for (const sign of [-1, 1]) {
        const paw = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.3, 0.66), goldMat);
        paw.position.set(sign * 0.46, 0.22, 0.68);
        body.add(paw);

        const wing = new THREE.Mesh(new THREE.BoxGeometry(1.02, 0.64, 0.12), goldMat);
        wing.position.set(sign * 0.98, 1.16, -0.18);
        wing.rotation.z = sign * 0.32;
        wing.rotation.y = -sign * 0.28;
        wing.castShadow = true;
        body.add(wing);

        const eye = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.1, 0.08), sunGlow);
        eye.position.set(sign * 0.2, 1.52, 0.65);
        body.add(eye);
      }

      const aura = new THREE.Mesh(new THREE.TorusGeometry(1.06, 0.06, 8, 28), goldMat);
      aura.rotation.x = Math.PI / 2;
      aura.position.y = 0.22;
      body.add(aura);
    } else if (variant === 'astral_king') {
      // 6-3 FINAL BOSS: 星界骰皇 (Cosmic Sovereign of Fate)
      const cosmicMat = new THREE.MeshStandardMaterial({
        color: 0x3b1f7a,
        emissive: 0x4c1d95,
        emissiveIntensity: 0.45,
        roughness: 0.25,
        metalness: 0.4,
      });
      const goldMat = new THREE.MeshStandardMaterial({
        color: 0xffdf6b,
        emissive: 0xf59e0b,
        emissiveIntensity: 0.85,
        roughness: 0.18,
        metalness: 0.78,
      });
      const starGlow = new THREE.MeshStandardMaterial({
        color: 0x99f6ff,
        emissive: 0x38bdf8,
        emissiveIntensity: 1.9,
      });

      // Floating royal cosmic dice torso
      const cubeTorso = new THREE.Mesh(new THREE.BoxGeometry(1.16, 1.16, 1.16), cosmicMat);
      cubeTorso.position.y = 1.16;
      cubeTorso.castShadow = true;
      body.add(cubeTorso);

      // Glowing golden crown floating above
      const crownRing = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.085, 8, 18), goldMat);
      crownRing.rotation.x = Math.PI / 2;
      crownRing.position.y = 2.02;
      body.add(crownRing);

      for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2;
        const spike = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.36, 4), goldMat);
        spike.position.set(Math.cos(a) * 0.44, 2.22, Math.sin(a) * 0.44);
        body.add(spike);
      }

      // Twin intersecting cosmic halo rings
      const halo1 = new THREE.Mesh(new THREE.TorusGeometry(1.18, 0.055, 8, 32), goldMat);
      halo1.position.y = 1.18;
      halo1.rotation.set(0.55, 0.3, 0);
      body.add(halo1);

      const halo2 = new THREE.Mesh(new THREE.TorusGeometry(1.06, 0.045, 8, 32), starGlow);
      halo2.position.y = 1.18;
      halo2.rotation.set(-0.62, -0.4, 0.3);
      body.add(halo2);

      // Radiant eyes & star chest pip
      for (const sign of [-1, 1]) {
        const eye = new THREE.Mesh(new THREE.OctahedronGeometry(0.16, 0), starGlow);
        eye.position.set(sign * 0.28, 1.32, 0.62);
        body.add(eye);
      }
      const centerStar = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), goldMat);
      centerStar.position.set(0, 0.94, 0.62);
      body.add(centerStar);

      const aura = new THREE.Mesh(new THREE.TorusGeometry(1.12, 0.065, 8, 28), starGlow);
      aura.rotation.x = Math.PI / 2;
      aura.position.y = 0.22;
      body.add(aura);
    } else {
      // 3-3 BOSS: 紅龍骰王 (Colossal Crimson Dragon King)
      const bossMat = new THREE.MeshStandardMaterial({
        color: 0xc92a37,
        roughness: 0.3,
        metalness: 0.24,
        flatShading: true,
      });
      const darkWingMat = new THREE.MeshStandardMaterial({
        color: 0x7a121d,
        roughness: 0.45,
        flatShading: true,
      });
      const goldMat = new THREE.MeshStandardMaterial({
        color: 0xffc845,
        emissive: 0xa66300,
        emissiveIntensity: 0.35,
        roughness: 0.25,
        metalness: 0.72,
      });
      const fireEye = new THREE.MeshStandardMaterial({
        color: 0xfff08a,
        emissive: 0xff9d00,
        emissiveIntensity: 2.0,
      });

      const torso = new THREE.Mesh(new THREE.BoxGeometry(1.16, 1.12, 1.06), bossMat);
      torso.position.y = 0.86;
      torso.castShadow = true;
      body.add(torso);

      // Blazing chest core
      const chestCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.32, 0), fireEye);
      chestCore.position.set(0, 0.82, 0.56);
      body.add(chestCore);

      // Dragon snout & crown head
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.62, 0.94), bossMat);
      head.position.set(0, 1.62, 0.16);
      head.castShadow = true;
      body.add(head);

      for (const sign of [-1, 1]) {
        const horn = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.72, 6), goldMat);
        horn.position.set(sign * 0.42, 2.08, -0.02);
        horn.rotation.z = -sign * 0.34;
        horn.rotation.x = -0.22;
        horn.castShadow = true;
        body.add(horn);

        const eye = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.13, 0.1), fireEye);
        eye.position.set(sign * 0.24, 1.66, 0.64);
        eye.rotation.z = sign * 0.18;
        body.add(eye);

        // Sweeping crimson dragon wings
        const wing = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.72, 0.12), darkWingMat);
        wing.position.set(sign * 1.06, 1.24, -0.34);
        wing.rotation.z = sign * 0.36;
        wing.rotation.y = -sign * 0.32;
        wing.castShadow = true;
        body.add(wing);

        const wingTrim = new THREE.Mesh(new THREE.BoxGeometry(1.14, 0.12, 0.15), goldMat);
        wingTrim.position.set(sign * 1.06, 1.56, -0.34);
        wingTrim.rotation.z = sign * 0.36;
        wingTrim.rotation.y = -sign * 0.32;
        body.add(wingTrim);
      }

      const crownCenter = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), goldMat);
      crownCenter.position.set(0, 2.1, 0.26);
      body.add(crownCenter);

      // Spiked dragon tail
      const tail = new THREE.Mesh(new THREE.ConeGeometry(0.22, 1.15, 6), bossMat);
      tail.position.set(0, 0.42, -0.82);
      tail.rotation.x = -1.15;
      body.add(tail);

      const aura = new THREE.Mesh(
        new THREE.TorusGeometry(1.06, 0.065, 8, 28),
        new THREE.MeshStandardMaterial({
          color: 0xff9b38,
          emissive: 0xff5a1f,
          emissiveIntensity: 1.4,
        })
      );
      aura.rotation.x = Math.PI / 2;
      aura.position.y = 0.22;
      body.add(aura);
    }
  }

  // Danger shadow ring (plus bold 4-tile perimeter border for 2x2 Bosses)
  const ringColor =
    def.kind === 'boss'
      ? def.bossVariant === 'golem'
        ? 0x22c55e
        : def.bossVariant === 'seraph' || def.bossVariant === 'frost_dragon'
          ? 0x38bdf8
          : def.bossVariant === 'sphinx'
            ? 0xfbbf24
            : def.bossVariant === 'astral_king'
              ? 0xc084fc
              : 0xff4040
      : 0xff7b47;

  if (fp >= 2) {
    const innerR = 1.62;
    const outerR = 1.88;
    const dangerRing = new THREE.Mesh(
      new THREE.RingGeometry(innerR, outerR, 36),
      new THREE.MeshBasicMaterial({
        color: ringColor,
        transparent: true,
        opacity: 0.72,
        side: THREE.DoubleSide,
      })
    );
    dangerRing.rotation.x = -Math.PI / 2;
    dangerRing.position.y = 0.045;
    group.add(dangerRing);

    // Subtle 2x2 tile boundary frame so all 4 occupied squares are unmistakably marked
    const span = fp * TILE_SIZE - 0.14;
    const barMat = new THREE.MeshBasicMaterial({
      color: ringColor,
      transparent: true,
      opacity: 0.55,
    });
    const half = span / 2;
    const northBar = new THREE.Mesh(new THREE.BoxGeometry(span, 0.06, 0.12), barMat);
    northBar.position.set(0, 0.04, -half);
    const southBar = northBar.clone();
    southBar.position.set(0, 0.04, half);
    const eastBar = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.06, span), barMat);
    eastBar.position.set(half, 0.04, 0);
    const westBar = eastBar.clone();
    westBar.position.set(-half, 0.04, 0);
    group.add(northBar, southBar, eastBar, westBar);
  } else {
    const dangerRing = new THREE.Mesh(
      new THREE.RingGeometry(0.68, 0.84, 24),
      new THREE.MeshBasicMaterial({
        color: ringColor,
        transparent: true,
        opacity: 0.65,
        side: THREE.DoubleSide,
      })
    );
    dangerRing.rotation.x = -Math.PI / 2;
    dangerRing.position.y = 0.04;
    group.add(dangerRing);
  }

  let sealMesh: THREE.Group | null = null;
  if (def.sealedUntilGuardiansCleared) {
    sealMesh = new THREE.Group();
    const domeRadius = fp >= 2 ? 2.45 : 1.38;
    const domeY = fp >= 2 ? 2.0 : 1.05;
    const dome = new THREE.Mesh(
      new THREE.IcosahedronGeometry(domeRadius, 1),
      new THREE.MeshStandardMaterial({
        color: 0xff4d5a,
        emissive: 0xd92638,
        emissiveIntensity: 0.6,
        transparent: true,
        opacity: 0.3,
        roughness: 0.15,
        metalness: 0.1,
        wireframe: false,
        depthWrite: false,
      })
    );
    dome.position.y = domeY;
    sealMesh.add(dome);

    const cage = new THREE.Mesh(
      new THREE.IcosahedronGeometry(domeRadius + 0.06, 1),
      new THREE.MeshBasicMaterial({
        color: 0xffc857,
        wireframe: true,
        transparent: true,
        opacity: 0.55,
      })
    );
    cage.position.y = domeY;
    sealMesh.add(cage);

    const sealBadge = createFloatingBadge('🔒 魔王封印', '#5e1420', '#ffba42', '#fff7e6');
    sealBadge.position.set(0, fp >= 2 ? 4.65 : 2.75, 0);
    sealBadge.scale.set(fp >= 2 ? 2.4 : 1.9, fp >= 2 ? 0.96 : 0.78, 1);
    sealMesh.add(sealBadge);

    group.add(sealMesh);
  }

  return { group, body, sealMesh };
}

function createFloatingBadge(
  label: string,
  bgHex: string,
  borderHex: string,
  textHex: string
): THREE.Sprite {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 104;
  const ctx = canvas.getContext('2d')!;

  ctx.clearRect(0, 0, 256, 104);
  ctx.fillStyle = bgHex;
  ctx.strokeStyle = borderHex;
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.roundRect(10, 12, 236, 80, 38);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = textHex;
  ctx.font = 'bold 42px -apple-system, BlinkMacSystemFont, "PingFang TC", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, 128, 54);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
  const sprite = new THREE.Sprite(mat);
  sprite.renderOrder = 10;
  return sprite;
}

function makeChestBadge(def: ChestDef, locked: boolean): THREE.Sprite {
  const isExact = def.requirement.op === '==';
  const reqText = isExact ? `= ${def.requirement.value}` : `≥ ${def.requirement.value}`;
  if (locked) {
    return createFloatingBadge(`🔒 🎲 ${reqText}`, '#fff1f2', '#e11d48', '#881337');
  }
  return createFloatingBadge(
    `🎲 ${reqText}`,
    isExact ? '#fff3cf' : '#fdfaf2',
    isExact ? '#e08b14' : '#2cb36e',
    isExact ? '#9c3614' : '#184e34'
  );
}

export function unlockChestVisual(chest: BuiltChest): void {
  chest.locked = false;
  chest.lockRing.visible = false;
  const oldMat = chest.badgeSprite.material as THREE.SpriteMaterial;
  const nextSprite = makeChestBadge(chest.def, false);
  const nextMat = nextSprite.material as THREE.SpriteMaterial;
  oldMat.map?.dispose();
  oldMat.map = nextMat.map;
  oldMat.needsUpdate = true;
  nextMat.dispose();
}

function createChestMesh(
  def: ChestDef,
  guardMonsterIds: string[],
  guardLabel: string
): BuiltChest {
  const group = new THREE.Group();
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x9b5a2e, roughness: 0.65 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xf4bd3d, roughness: 0.28, metalness: 0.68 });

  const base = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.54, 0.78), woodMat);
  base.position.y = 0.27;
  base.castShadow = true;
  group.add(base);

  const trim = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.12, 0.84), goldMat);
  trim.position.y = 0.5;
  group.add(trim);

  const lock = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.22, 0.1), goldMat);
  lock.position.set(0, 0.45, 0.42);
  group.add(lock);

  const lidPivot = new THREE.Group();
  lidPivot.position.set(0, 0.54, -0.39);
  const lid = new THREE.Mesh(new THREE.BoxGeometry(1.08, 0.28, 0.8), woodMat);
  lid.position.set(0, 0.14, 0.39);
  lid.castShadow = true;
  lidPivot.add(lid);

  const lidBand = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.3, 0.18), goldMat);
  lidBand.position.set(0, 0.14, 0.39);
  lidPivot.add(lidBand);
  group.add(lidPivot);

  const gemColor =
    def.item === 'heal' ? 0x3be083 : def.item === 'lucky6' ? 0xffc83b : 0x52c7ff;
  const gemMesh = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.24, 0),
    new THREE.MeshStandardMaterial({
      color: gemColor,
      emissive: gemColor,
      emissiveIntensity: 0.85,
      roughness: 0.15,
    })
  );
  gemMesh.position.set(0, 1.12, 0);
  group.add(gemMesh);

  // Crimson magic seal ring orbiting locked chests until guarding monster(s) are defeated
  const locked = guardMonsterIds.length > 0;
  const lockRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.84, 0.06, 8, 28),
    new THREE.MeshStandardMaterial({
      color: 0xf43f5e,
      emissive: 0xe11d48,
      emissiveIntensity: 0.85,
      roughness: 0.25,
      transparent: true,
      opacity: 0.86,
    })
  );
  lockRing.rotation.x = Math.PI / 2;
  lockRing.position.y = 0.42;
  lockRing.visible = locked;
  group.add(lockRing);

  const badgeSprite = makeChestBadge(def, locked);
  badgeSprite.position.set(0, 1.85, 0);
  badgeSprite.scale.set(1.62, 0.62, 1);
  group.add(badgeSprite);

  return {
    def,
    group,
    lidPivot,
    gemMesh,
    lockRing,
    badgeSprite,
    guardMonsterIds,
    guardLabel,
    locked,
    opened: false,
    openAnim: 0,
    shakeTimer: 0,
  };
}

function createTrapMesh(def: TrapDef): BuiltTrap {
  const group = new THREE.Group();
  const mechanism = new THREE.Group();
  let secondary: THREE.Object3D | null = null;

  const plateColor =
    def.kind === 'flame'
      ? 0x2b2427
      : def.kind === 'spring'
        ? 0x33475e
        : def.kind === 'curse'
          ? 0x2a2342
          : 0x3b4252;

  const plate = new THREE.Mesh(
    new THREE.CylinderGeometry(0.78, 0.84, 0.12, 16),
    new THREE.MeshStandardMaterial({ color: plateColor, roughness: 0.52, metalness: 0.45 })
  );
  plate.position.y = 0.06;
  plate.receiveShadow = true;
  group.add(plate);

  const ringMat = new THREE.MeshStandardMaterial({
    color: 0xff5a45,
    emissive: 0xff3b2f,
    emissiveIntensity: 0.9,
    roughness: 0.3,
  });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.74, 0.07, 8, 22), ringMat);
  ring.rotation.x = Math.PI / 2;
  ring.position.y = 0.13;
  group.add(ring);

  if (def.kind === 'spike') {
    const spikeMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      roughness: 0.22,
      metalness: 0.85,
    });
    const tipMat = new THREE.MeshStandardMaterial({
      color: 0xd9382e,
      emissive: 0x7a120c,
      emissiveIntensity: 0.35,
      roughness: 0.3,
      metalness: 0.5,
    });
    const offsets: Array<[number, number, number]> = [
      [0, 0, 1.25],
      [0.37, 0.37, 1.0],
      [-0.37, 0.37, 1.0],
      [0.37, -0.37, 1.0],
      [-0.37, -0.37, 1.0],
    ];
    for (const [ox, oz, sc] of offsets) {
      const spike = new THREE.Mesh(new THREE.ConeGeometry(0.14 * sc, 0.62 * sc, 5), spikeMat);
      spike.position.set(ox, 0.31 * sc, oz);
      spike.castShadow = true;
      mechanism.add(spike);

      const tip = new THREE.Mesh(new THREE.ConeGeometry(0.06 * sc, 0.2 * sc, 5), tipMat);
      tip.position.set(ox, 0.56 * sc, oz);
      mechanism.add(tip);
    }
    group.add(mechanism);
  } else if (def.kind === 'flame') {
    // Glowing molten nozzle center
    const coreDisc = new THREE.Mesh(
      new THREE.CylinderGeometry(0.42, 0.48, 0.08, 12),
      new THREE.MeshStandardMaterial({
        color: 0xff7b29,
        emissive: 0xff4500,
        emissiveIntensity: 1.3,
        roughness: 0.35,
      })
    );
    coreDisc.position.y = 0.12;
    group.add(coreDisc);

    // Layered roaring 3D flame pillar (outer orange + inner bright yellow + ember cubes)
    const outerFlame = new THREE.Mesh(
      new THREE.ConeGeometry(0.54, 1.55, 7),
      new THREE.MeshStandardMaterial({
        color: 0xff6a1a,
        emissive: 0xff4500,
        emissiveIntensity: 1.5,
        transparent: true,
        opacity: 0.88,
        flatShading: true,
      })
    );
    outerFlame.position.y = 0.85;
    mechanism.add(outerFlame);

    const innerFlame = new THREE.Mesh(
      new THREE.ConeGeometry(0.32, 1.18, 6),
      new THREE.MeshStandardMaterial({
        color: 0xffe46b,
        emissive: 0xffaa00,
        emissiveIntensity: 2.0,
        flatShading: true,
      })
    );
    innerFlame.position.y = 0.68;
    mechanism.add(innerFlame);

    const embers = new THREE.Group();
    const emberMat = new THREE.MeshBasicMaterial({ color: 0xffd15c });
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2;
      const e = new THREE.Mesh(new THREE.OctahedronGeometry(0.11, 0), emberMat);
      e.position.set(Math.cos(a) * 0.44, 0.55 + (i % 2) * 0.45, Math.sin(a) * 0.44);
      embers.add(e);
    }
    mechanism.add(embers);
    secondary = embers;
    group.add(mechanism);
  } else if (def.kind === 'spring') {
    // Coiled metallic spring underneath launch bumper
    const coilGroup = new THREE.Group();
    const coilMat = new THREE.MeshStandardMaterial({
      color: 0xd9e1ec,
      roughness: 0.25,
      metalness: 0.82,
    });
    for (let i = 0; i < 3; i++) {
      const coil = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.06, 8, 18), coilMat);
      coil.rotation.x = Math.PI / 2;
      coil.position.y = 0.14 + i * 0.14;
      coilGroup.add(coil);
    }
    group.add(coilGroup);
    secondary = coilGroup;

    // Launch bumper pad with bold amber-coral cap
    const bumper = new THREE.Mesh(
      new THREE.CylinderGeometry(0.58, 0.62, 0.18, 16),
      new THREE.MeshStandardMaterial({
        color: 0xf59e0b,
        emissive: 0xb45309,
        emissiveIntensity: 0.3,
        roughness: 0.35,
      })
    );
    bumper.position.y = 0.22;
    bumper.castShadow = true;
    mechanism.add(bumper);

    const star = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.22, 0),
      new THREE.MeshStandardMaterial({
        color: 0xfff7e6,
        emissive: 0xffd359,
        emissiveIntensity: 0.6,
        roughness: 0.2,
      })
    );
    star.scale.set(1.2, 0.4, 1.2);
    star.position.y = 0.35;
    mechanism.add(star);
    group.add(mechanism);
  } else {
    // CURSE: Arcane violet flip-to-1 rune trap
    const runeRings = new THREE.Group();
    const innerRune = new THREE.Mesh(
      new THREE.TorusGeometry(0.46, 0.055, 8, 6),
      new THREE.MeshStandardMaterial({
        color: 0xc084fc,
        emissive: 0x9333ea,
        emissiveIntensity: 1.4,
        roughness: 0.25,
      })
    );
    innerRune.rotation.x = Math.PI / 2;
    innerRune.position.y = 0.16;
    runeRings.add(innerRune);
    group.add(runeRings);
    secondary = runeRings;

    const beam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.46, 0.56, 1.45, 12, 1, true),
      new THREE.MeshBasicMaterial({
        color: 0xa855f7,
        transparent: true,
        opacity: 0.36,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    beam.position.y = 0.8;
    mechanism.add(beam);

    const curseOrb = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.26, 0),
      new THREE.MeshStandardMaterial({
        color: 0xf0abfc,
        emissive: 0xa855f7,
        emissiveIntensity: 1.6,
        roughness: 0.15,
      })
    );
    curseOrb.position.y = 0.9;
    mechanism.add(curseOrb);
    group.add(mechanism);
  }

  return {
    def,
    group,
    mechanism,
    secondary,
    ringMat,
    active: false,
    warning: false,
    triggerAnim: 0,
  };
}

function createPortalMesh(pos: [number, number, number]): BuiltPortal {
  const group = new THREE.Group();
  group.position.set(pos[0] * TILE_SIZE, pos[1] * TILE_SIZE, pos[2] * TILE_SIZE);

  const ringMat = new THREE.MeshStandardMaterial({
    color: 0x6f7f96,
    emissive: 0x2a364a,
    emissiveIntensity: 0.5,
    roughness: 0.3,
    metalness: 0.6,
  });

  const ringOuter = new THREE.Mesh(new THREE.TorusGeometry(0.84, 0.08, 10, 32), ringMat);
  ringOuter.rotation.x = Math.PI / 2;
  ringOuter.position.y = 0.12;
  group.add(ringOuter);

  const ringInner = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.05, 8, 24), ringMat);
  ringInner.rotation.x = Math.PI / 2;
  ringInner.position.y = 0.18;
  group.add(ringInner);

  const beamMat = new THREE.MeshBasicMaterial({
    color: 0xffd359,
    transparent: true,
    opacity: 0,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.72, 4.2, 20, 1, true), beamMat);
  beam.position.y = 2.15;
  group.add(beam);

  return {
    group,
    ringOuter,
    ringInner,
    beam,
    ringMat,
    beamMat,
    unlocked: false,
  };
}

function createIceTileTexture(tintA: string, tintB: string): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createLinearGradient(0, 0, size, size);
  grad.addColorStop(0, tintA);
  grad.addColorStop(1, tintB);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Diagonal glossy glacier sheen stripes so ice tiles are instantly recognizable
  ctx.fillStyle = 'rgba(255,255,255,0.42)';
  ctx.beginPath();
  ctx.moveTo(14, 0);
  ctx.lineTo(42, 0);
  ctx.lineTo(0, 42);
  ctx.lineTo(0, 14);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(64, 0);
  ctx.lineTo(80, 0);
  ctx.lineTo(0, 80);
  ctx.lineTo(0, 64);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = 'rgba(255,255,255,0.85)';
  ctx.lineWidth = 5;
  ctx.strokeRect(3, 3, size - 6, size - 6);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createCrackedTileTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#c4e4f5';
  ctx.fillRect(0, 0, size, size);

  ctx.strokeStyle = '#7bb4d4';
  ctx.lineWidth = 6;
  ctx.strokeRect(4, 4, size - 8, size - 8);

  // Bold jagged fracture lines across the tile face
  ctx.strokeStyle = '#2c4f6e';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(14, 18);
  ctx.lineTo(48, 52);
  ctx.lineTo(66, 44);
  ctx.lineTo(108, 92);
  ctx.moveTo(48, 52);
  ctx.lineTo(36, 98);
  ctx.moveTo(66, 44);
  ctx.lineTo(102, 22);
  ctx.moveTo(66, 44);
  ctx.lineTo(74, 114);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createRuneSwitchMesh(def: RuneSwitchDef): BuiltRuneSwitch {
  const group = new THREE.Group();
  const padMat = new THREE.MeshStandardMaterial({
    color: 0xd9a13b,
    emissive: 0x8a5200,
    emissiveIntensity: 0.45,
    roughness: 0.35,
    metalness: 0.4,
  });
  const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.74, 0.82, 0.14, 8), padMat);
  pad.position.y = 0.07;
  pad.receiveShadow = true;
  group.add(pad);

  const ringMat = new THREE.MeshStandardMaterial({
    color: 0xffe066,
    emissive: 0xf59e0b,
    emissiveIntensity: 1.1,
    roughness: 0.25,
  });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.06, 8, 24), ringMat);
  ring.rotation.x = Math.PI / 2;
  ring.position.y = 0.16;
  group.add(ring);

  const cond = def.requirement.op === '==' ? `= ${def.requirement.value}` : `≥ ${def.requirement.value}`;
  const badgeSprite = createFloatingBadge(`🔮 🎲 ${cond}`, '#4c2c0a', '#ffd54f', '#fffdf2');
  badgeSprite.position.set(0, 1.55, 0);
  badgeSprite.scale.set(1.82, 0.72, 1);
  group.add(badgeSprite);

  return {
    def,
    group,
    ringMat,
    padMat,
    badgeSprite,
    activated: false,
    pulseTimer: 0,
  };
}

function createWarpPadMesh(def: WarpPadDef): BuiltWarpPad {
  const group = new THREE.Group();
  const colorMap = {
    cyan: { main: 0x38bdf8, emissive: 0x0284c7, beam: 0x7ce8ff },
    gold: { main: 0xfbbf24, emissive: 0xd97706, beam: 0xffe58f },
    violet: { main: 0xc084fc, emissive: 0x9333ea, beam: 0xe9b8ff },
  };
  const pal = colorMap[def.color ?? 'cyan'];

  const base = new THREE.Mesh(
    new THREE.CylinderGeometry(0.76, 0.84, 0.12, 16),
    new THREE.MeshStandardMaterial({ color: 0x262940, roughness: 0.5, metalness: 0.3 })
  );
  base.position.y = 0.06;
  group.add(base);

  const ringOuter = new THREE.Mesh(
    new THREE.TorusGeometry(0.68, 0.065, 8, 24),
    new THREE.MeshStandardMaterial({
      color: pal.main,
      emissive: pal.emissive,
      emissiveIntensity: 1.35,
      roughness: 0.2,
    })
  );
  ringOuter.rotation.x = Math.PI / 2;
  ringOuter.position.y = 0.15;
  group.add(ringOuter);

  const ringInner = new THREE.Mesh(
    new THREE.TorusGeometry(0.42, 0.045, 8, 18),
    new THREE.MeshStandardMaterial({
      color: pal.beam,
      emissive: pal.main,
      emissiveIntensity: 1.2,
    })
  );
  ringInner.rotation.x = Math.PI / 2;
  ringInner.position.y = 0.22;
  group.add(ringInner);

  const beam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.48, 0.56, 1.85, 16, 1, true),
    new THREE.MeshBasicMaterial({
      color: pal.beam,
      transparent: true,
      opacity: 0.22,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  beam.position.y = 0.96;
  group.add(beam);

  return { def, group, ringOuter, ringInner, beam };
}

function createToggleSwitchMesh(def: ToggleSwitchDef): BuiltToggleSwitch {
  const group = new THREE.Group();
  const base = new THREE.Mesh(
    new THREE.CylinderGeometry(0.7, 0.78, 0.16, 8),
    new THREE.MeshStandardMaterial({ color: 0x2c2448, roughness: 0.5, metalness: 0.3 })
  );
  base.position.y = 0.08;
  group.add(base);

  const ringMat = new THREE.MeshStandardMaterial({
    color: 0xff5c77,
    emissive: 0xe11d48,
    emissiveIntensity: 1.2,
  });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.58, 0.06, 8, 20), ringMat);
  ring.rotation.x = Math.PI / 2;
  ring.position.y = 0.18;
  group.add(ring);

  const crystalMat = new THREE.MeshStandardMaterial({
    color: 0xff6b81,
    emissive: 0xe11d48,
    emissiveIntensity: 1.35,
    roughness: 0.16,
  });
  const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.32, 0), crystalMat);
  crystal.position.y = 0.85;
  group.add(crystal);

  const badge = createFloatingBadge('🔴🔵 切換', '#2a1a4e', '#f472b6', '#fff7fb');
  badge.position.set(0, 1.72, 0);
  badge.scale.set(1.72, 0.68, 1);
  group.add(badge);

  return { def, group, crystal, crystalMat, ringMat };
}

export function buildLevelWorld(level: LevelDef): BuiltWorld {
  const palette = THEME_PALETTES[level.theme];
  const root = new THREE.Group();
  const walkableTiles = new Map<string, number>();
  const blockedTiles = new Set<string>();
  const iceTiles = new Set<string>();
  const crackedTiles = new Map<string, BuiltCrackedTile>();
  const bridges: BuiltBridge[] = [];
  const toggleBridges: BuiltToggleBridge[] = [];
  const activeToggleColor: 'red' | 'blue' = 'red';

  // Sky dome
  root.add(createSkyBackdrop(palette));

  // Animated stylized low-poly ocean plane
  const waterGeo = new THREE.PlaneGeometry(240, 240, 44, 44);
  waterGeo.rotateX(-Math.PI / 2);
  const posAttr = waterGeo.attributes.position as THREE.BufferAttribute;
  const waterBaseY = new Float32Array(posAttr.count);
  for (let i = 0; i < posAttr.count; i++) {
    waterBaseY[i] = posAttr.getY(i);
  }
  const waterMat = new THREE.MeshStandardMaterial({
    color: palette.water,
    emissive: palette.waterEmissive ?? 0x000000,
    emissiveIntensity: palette.waterEmissiveIntensity ?? 0,
    roughness: level.theme === 'dungeon' ? 0.45 : 0.28,
    metalness: 0.12,
    flatShading: true,
    transparent: true,
    opacity: level.theme === 'dungeon' ? 0.96 : 0.92,
  });
  const water = new THREE.Mesh(waterGeo, waterMat);
  water.position.y = -3.8;
  water.receiveShadow = true;
  root.add(water);

  // Soft stylized drifting clouds on distant outer-ring orbits (never cross islands or block camera)
  const clouds: THREE.Group[] = [];
  const cloudMat = new THREE.MeshStandardMaterial({
    color: palette.cloudColor ?? 0xffffff,
    roughness: 0.95,
    flatShading: true,
    transparent: true,
    opacity: palette.cloudOpacity ?? 0.84,
  });
  for (let i = 0; i < 12; i++) {
    const cg = new THREE.Group();
    const puffs = 3 + (i % 3);
    for (let p = 0; p < puffs; p++) {
      const r = 1.6 + ((i + p) % 3) * 0.65;
      const puff = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), cloudMat);
      puff.position.set((p - 1) * 1.5, (p % 2) * 0.42, p % 2 === 0 ? 0.35 : -0.35);
      puff.scale.set(1.25, 0.68, 1.0);
      cg.add(puff);
    }
    const angle = (i / 12) * Math.PI * 2 + (i % 2) * 0.18;
    const isHighLayer = i % 3 === 0;
    const radius = isHighLayer ? 52 + (i % 3) * 8 : 42 + (i % 4) * 7;
    const y = isHighLayer ? 26 + (i % 2) * 4 : -1.8 + (i % 3) * 1.1;
    const angularSpeed = (isHighLayer ? 0.012 : 0.018) * (i % 2 === 0 ? 1 : -1);
    cg.userData = { angle, radius, baseY: y, angularSpeed };
    cg.position.set(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
    root.add(cg);
    clouds.push(cg);
  }

  // Pre-build reusable tile top materials
  const iceTexA = createIceTileTexture('#baefff', '#6bd4fa');
  const iceTexB = createIceTileTexture('#ccf5ff', '#7ce0ff');
  const crackedTex = createCrackedTileTexture();

  const tileMats: Record<string, [THREE.MeshStandardMaterial, THREE.MeshStandardMaterial]> = {
    grass: [
      new THREE.MeshStandardMaterial({ map: createTileTexture('#6ec96b', '#52ab50', '#4a9848'), roughness: 0.78 }),
      new THREE.MeshStandardMaterial({ map: createTileTexture('#7bd474', '#5db95b', '#54a451'), roughness: 0.78 }),
    ],
    stone: [
      new THREE.MeshStandardMaterial({ map: createTileTexture('#c8ccd4', '#a8aeb8', '#9098a6'), roughness: 0.72 }),
      new THREE.MeshStandardMaterial({ map: createTileTexture('#d6dae2', '#b6bcc6', '#9ba3b0'), roughness: 0.72 }),
    ],
    sand: [
      new THREE.MeshStandardMaterial({ map: createTileTexture('#f0cf97', '#d9b273', '#c4995a'), roughness: 0.82 }),
      new THREE.MeshStandardMaterial({ map: createTileTexture('#f7dca8', '#e3bf81', '#cea364'), roughness: 0.82 }),
    ],
    marble: [
      new THREE.MeshStandardMaterial({ map: createTileTexture('#dfe6f2', '#bcc7db', '#9ba9c2'), roughness: 0.45 }),
      new THREE.MeshStandardMaterial({ map: createTileTexture('#eef3fc', '#cbd5e8', '#aab8d1'), roughness: 0.45 }),
    ],
    obsidian: [
      new THREE.MeshStandardMaterial({ map: createTileTexture('#443f52', '#312c3d', '#645978'), roughness: 0.58 }),
      new THREE.MeshStandardMaterial({ map: createTileTexture('#514b61', '#3b364a', '#75688c'), roughness: 0.58 }),
    ],
    boss: [
      new THREE.MeshStandardMaterial({ map: createTileTexture('#5c394a', '#452837', '#8f3f4e'), roughness: 0.55 }),
      new THREE.MeshStandardMaterial({ map: createTileTexture('#6e4456', '#543140', '#a64d5d'), roughness: 0.55 }),
    ],
    snow: [
      new THREE.MeshStandardMaterial({ map: createTileTexture('#ebf7ff', '#d2ebfa', '#aacfe6'), roughness: 0.68 }),
      new THREE.MeshStandardMaterial({ map: createTileTexture('#f6fbff', '#dff2fc', '#b9daf0'), roughness: 0.68 }),
    ],
    ice: [
      new THREE.MeshStandardMaterial({
        map: iceTexA,
        emissive: 0x0ea5e9,
        emissiveIntensity: 0.14,
        roughness: 0.14,
        metalness: 0.12,
      }),
      new THREE.MeshStandardMaterial({
        map: iceTexB,
        emissive: 0x0ea5e9,
        emissiveIntensity: 0.18,
        roughness: 0.12,
        metalness: 0.12,
      }),
    ],
    cracked: [
      new THREE.MeshStandardMaterial({ map: crackedTex, roughness: 0.65 }),
      new THREE.MeshStandardMaterial({ map: crackedTex, roughness: 0.65 }),
    ],
    temple: [
      new THREE.MeshStandardMaterial({ map: createTileTexture('#e8c179', '#cca054', '#b08236'), roughness: 0.62 }),
      new THREE.MeshStandardMaterial({ map: createTileTexture('#f2cf8c', '#d9ad60', '#bd8f42'), roughness: 0.62 }),
    ],
    crystal: [
      new THREE.MeshStandardMaterial({
        map: createTileTexture('#49337a', '#35225e', '#7e5ad6'),
        emissive: 0x2e1065,
        emissiveIntensity: 0.25,
        roughness: 0.42,
      }),
      new THREE.MeshStandardMaterial({
        map: createTileTexture('#593f91', '#422c73', '#9670eb'),
        emissive: 0x3b0764,
        emissiveIntensity: 0.28,
        roughness: 0.42,
      }),
    ],
  };

  const redBridgeMats: [THREE.MeshStandardMaterial, THREE.MeshStandardMaterial] = [
    new THREE.MeshStandardMaterial({
      map: createTileTexture('#ff6b81', '#e11d48', '#fda4af'),
      emissive: 0x9f1239,
      emissiveIntensity: 0.45,
      roughness: 0.35,
    }),
    new THREE.MeshStandardMaterial({
      map: createTileTexture('#ff8598', '#f43f5e', '#fecdd3'),
      emissive: 0xbe123c,
      emissiveIntensity: 0.48,
      roughness: 0.35,
    }),
  ];

  const blueBridgeMats: [THREE.MeshStandardMaterial, THREE.MeshStandardMaterial] = [
    new THREE.MeshStandardMaterial({
      map: createTileTexture('#56ccf2', '#0284c7', '#bae6fd'),
      emissive: 0x075985,
      emissiveIntensity: 0.45,
      roughness: 0.35,
    }),
    new THREE.MeshStandardMaterial({
      map: createTileTexture('#7ce0ff', '#0ea5e9', '#e0f2fe'),
      emissive: 0x0369a1,
      emissiveIntensity: 0.48,
      roughness: 0.35,
    }),
  ];

  const cliffMat = new THREE.MeshStandardMaterial({
    color: palette.cliff,
    roughness: 0.88,
    flatShading: true,
  });
  const cliffDeepMat = new THREE.MeshStandardMaterial({
    color: palette.cliffDeep,
    roughness: 0.92,
    flatShading: true,
  });

  const tileTopGeo = new THREE.BoxGeometry(TILE_SIZE - 0.06, 0.34, TILE_SIZE - 0.06);
  const ghostTileGeo = new THREE.BoxGeometry(TILE_SIZE - 0.14, 0.12, TILE_SIZE - 0.14);

  // Build islands, hidden bridges, polarity bridges, cracked tiles, and ice lanes
  for (const rect of level.islands) {
    const gy = rect.y ?? 0;
    const style = rect.style ?? 'grass';

    // Case A: Hidden bridge unlocked by a Rune Switch
    if (rect.bridgeId) {
      const pair = tileMats[style] ?? tileMats.temple;
      const group = new THREE.Group();
      const ghostGroup = new THREE.Group();
      const ghostMat = new THREE.MeshBasicMaterial({
        color: 0xffd54f,
        transparent: true,
        opacity: 0.24,
        wireframe: false,
      });
      const tiles: BuiltBridge['tiles'] = [];
      for (let ix = 0; ix < rect.w; ix++) {
        for (let iz = 0; iz < rect.d; iz++) {
          const tx = rect.x + ix;
          const tz = rect.z + iz;
          const k = tileKey(tx, tz);
          tiles.push({ key: k, x: tx, y: gy, z: tz, style });

          const checker = Math.abs(tx + tz) % 2;
          const tileMesh = new THREE.Mesh(tileTopGeo, pair[checker]);
          tileMesh.position.set(tx * TILE_SIZE, -0.17, tz * TILE_SIZE);
          tileMesh.receiveShadow = true;
          tileMesh.castShadow = true;
          group.add(tileMesh);

          const ghost = new THREE.Mesh(ghostTileGeo, ghostMat);
          ghost.position.set(tx * TILE_SIZE, gy * TILE_SIZE - 0.08, tz * TILE_SIZE);
          ghostGroup.add(ghost);
        }
      }
      group.position.y = gy * TILE_SIZE - 2.6;
      group.visible = false;
      root.add(group);
      root.add(ghostGroup);
      bridges.push({
        bridgeId: rect.bridgeId,
        group,
        ghostGroup,
        baseY: gy * TILE_SIZE,
        tiles,
        raised: false,
        anim: 0,
      });
      continue;
    }

    // Case B: Red / Blue Polarity Toggle Bridge
    if (rect.toggleColor) {
      const isRed = rect.toggleColor === 'red';
      const initiallyActive = rect.toggleColor === activeToggleColor;
      const pair = isRed ? redBridgeMats : blueBridgeMats;
      const group = new THREE.Group();
      const ghostGroup = new THREE.Group();
      const ghostMat = new THREE.MeshBasicMaterial({
        color: isRed ? 0xff6b81 : 0x56ccf2,
        transparent: true,
        opacity: 0.24,
      });
      const tiles: BuiltToggleBridge['tiles'] = [];
      for (let ix = 0; ix < rect.w; ix++) {
        for (let iz = 0; iz < rect.d; iz++) {
          const tx = rect.x + ix;
          const tz = rect.z + iz;
          const k = tileKey(tx, tz);
          tiles.push({ key: k, x: tx, y: gy, z: tz });
          if (initiallyActive) {
            walkableTiles.set(k, gy);
          }

          const checker = Math.abs(tx + tz) % 2;
          const tileMesh = new THREE.Mesh(tileTopGeo, pair[checker]);
          tileMesh.position.set(tx * TILE_SIZE, -0.17, tz * TILE_SIZE);
          tileMesh.receiveShadow = true;
          tileMesh.castShadow = true;
          group.add(tileMesh);

          const ghost = new THREE.Mesh(ghostTileGeo, ghostMat);
          ghost.position.set(tx * TILE_SIZE, gy * TILE_SIZE - 0.08, tz * TILE_SIZE);
          ghostGroup.add(ghost);
        }
      }
      group.position.y = initiallyActive ? gy * TILE_SIZE : gy * TILE_SIZE - 1.4;
      group.visible = initiallyActive;
      ghostGroup.visible = !initiallyActive;
      root.add(group);
      root.add(ghostGroup);
      toggleBridges.push({
        color: rect.toggleColor,
        group,
        ghostGroup,
        baseY: gy * TILE_SIZE,
        tiles,
        active: initiallyActive,
        anim: initiallyActive ? 1 : 0,
      });
      continue;
    }

    // Case C: Standard static island (including snow, ice, cracked, temple, crystal)
    const pair = tileMats[style] ?? tileMats.grass;

    // Floating cliff rock underside (skip underside for thin cracked tiles so they shatter cleanly into the void!)
    if (style !== 'cracked') {
      const islandW = rect.w * TILE_SIZE;
      const islandD = rect.d * TILE_SIZE;
      const cx = (rect.x + (rect.w - 1) / 2) * TILE_SIZE;
      const cz = (rect.z + (rect.d - 1) / 2) * TILE_SIZE;

      const underDepth = rect.w >= 3 && rect.d >= 3 ? 2.1 : 0.75;
      const cliffUpper = new THREE.Mesh(
        new THREE.BoxGeometry(islandW - 0.16, underDepth, islandD - 0.16),
        cliffMat
      );
      cliffUpper.position.set(cx, gy * TILE_SIZE - 0.34 - underDepth / 2 + 0.17, cz);
      cliffUpper.receiveShadow = true;
      cliffUpper.castShadow = true;
      root.add(cliffUpper);

      if (rect.w >= 3 && rect.d >= 3) {
        const taper = new THREE.Mesh(
          new THREE.ConeGeometry(Math.min(islandW, islandD) * 0.52, 2.2, 6),
          cliffDeepMat
        );
        taper.rotation.x = Math.PI;
        taper.rotation.y = Math.PI / 6;
        taper.position.set(cx, gy * TILE_SIZE - underDepth - 1.15, cz);
        root.add(taper);
      }
    }

    for (let ix = 0; ix < rect.w; ix++) {
      for (let iz = 0; iz < rect.d; iz++) {
        const tx = rect.x + ix;
        const tz = rect.z + iz;
        const k = tileKey(tx, tz);
        walkableTiles.set(k, gy);

        if (style === 'ice') {
          iceTiles.add(k);
        }

        const checker = Math.abs(tx + tz) % 2;
        const tileMesh = new THREE.Mesh(tileTopGeo, pair[checker]);
        tileMesh.position.set(tx * TILE_SIZE, gy * TILE_SIZE - 0.17, tz * TILE_SIZE);
        tileMesh.receiveShadow = true;
        tileMesh.castShadow = true;
        root.add(tileMesh);

        if (style === 'cracked') {
          crackedTiles.set(k, {
            key: k,
            x: tx,
            y: gy,
            z: tz,
            mesh: tileMesh,
            broken: false,
            breakAnim: 0,
          });
        }
      }
    }
  }

  // Props (mark tile blocked so dice doesn't clip through trees/pillars/crystals)
  for (const prop of level.props) {
    blockedTiles.add(tileKey(prop.x, prop.z));
    const mesh = createPropMesh(prop);
    mesh.position.set(prop.x * TILE_SIZE, prop.y * TILE_SIZE, prop.z * TILE_SIZE);
    root.add(mesh);
  }

  // Moving platforms & elevators
  const platforms: BuiltPlatform[] = [];
  for (const pdef of level.platforms) {
    const group = new THREE.Group();
    const isElev = pdef.kind === 'elevator';
    const initiallyLocked = Boolean(pdef.requiresGuardiansCleared);

    const deckMat = new THREE.MeshStandardMaterial({
      color: initiallyLocked ? 0x7d3a46 : isElev ? 0x6dd5fa : 0xd49b54,
      emissive: initiallyLocked ? 0x5c111e : isElev ? 0x1b6ea8 : 0x3b2209,
      emissiveIntensity: initiallyLocked ? 0.55 : isElev ? 0.55 : 0.15,
      roughness: isElev ? 0.28 : 0.65,
    });

    const deck = new THREE.Mesh(
      new THREE.BoxGeometry(TILE_SIZE - 0.08, 0.34, TILE_SIZE - 0.08),
      deckMat
    );
    deck.position.y = -0.17;
    deck.receiveShadow = true;
    deck.castShadow = true;
    group.add(deck);

    const trim = new THREE.Mesh(
      new THREE.BoxGeometry(TILE_SIZE + 0.04, 0.14, TILE_SIZE + 0.04),
      new THREE.MeshStandardMaterial({
        color: isElev ? 0xb5ecff : 0x7d4c21,
        roughness: 0.4,
        metalness: isElev ? 0.5 : 0.1,
      })
    );
    trim.position.y = -0.32;
    group.add(trim);

    let lockBadge: THREE.Sprite | null = null;
    if (initiallyLocked) {
      lockBadge = createFloatingBadge(
        isElev ? '🔒 光梯封印' : '🔒 擺渡封印',
        '#5e1420',
        '#ffba42',
        '#fff7e6'
      );
      lockBadge.position.set(0, 1.3, 0);
      lockBadge.scale.set(1.75, 0.72, 1);
      group.add(lockBadge);
    }

    // Subtle track guide dots between endpoints
    const fromV = new THREE.Vector3(...pdef.from).multiplyScalar(TILE_SIZE);
    const toV = new THREE.Vector3(...pdef.to).multiplyScalar(TILE_SIZE);
    const steps = 4;
    for (let i = 1; i < steps; i++) {
      const dot = new THREE.Mesh(
        new THREE.SphereGeometry(0.11, 8, 8),
        new THREE.MeshBasicMaterial({
          color: isElev ? 0x8ae6ff : 0xffe09c,
          transparent: true,
          opacity: 0.6,
        })
      );
      dot.position.lerpVectors(fromV, toV, i / steps);
      dot.position.y -= 0.18;
      root.add(dot);
    }

    group.position.copy(fromV);
    root.add(group);

    platforms.push({
      def: pdef,
      group,
      deckMat,
      lockBadge,
      currentGrid: new THREE.Vector3(...pdef.from),
      atEndA: true,
      atEndB: false,
      phaseTime: 0,
      locked: initiallyLocked,
    });
  }

  // Monsters (footprint >= 2 centers across all occupied tiles)
  const monsters: BuiltMonster[] = [];
  for (const mdef of level.monsters) {
    const { group, body, sealMesh } = createMonsterMesh(mdef);
    const fp = mdef.footprint ?? 1;
    const baseY = mdef.y * TILE_SIZE;
    const cx = (mdef.x + (fp - 1) * 0.5) * TILE_SIZE;
    const cz = (mdef.z + (fp - 1) * 0.5) * TILE_SIZE;
    group.position.set(cx, baseY, cz);
    root.add(group);
    monsters.push({
      def: mdef,
      group,
      bodyMesh: body,
      sealMesh,
      hp: mdef.hp,
      maxHp: mdef.hp,
      defeated: false,
      sealed: Boolean(mdef.sealedUntilGuardiansCleared),
      baseY,
      hitFlash: 0,
    });
  }

  // Chests (locked until guarding monster(s) are defeated; solid & cannot be rolled over!)
  const nonBossMonsters = level.monsters.filter((m) => m.kind !== 'boss');
  const chests: BuiltChest[] = [];
  for (const cdef of level.chests) {
    const sameLevelGuards = nonBossMonsters.filter((m) => Math.abs(m.y - cdef.y) < 0.5);
    let guardMonsterIds: string[] = [];
    let guardLabel = '守衛怪物';

    if (sameLevelGuards.length > 0) {
      let nearest = sameLevelGuards[0];
      let bestDist = Math.hypot(nearest.x - cdef.x, nearest.z - cdef.z);
      for (let i = 1; i < sameLevelGuards.length; i++) {
        const m = sameLevelGuards[i];
        const d = Math.hypot(m.x - cdef.x, m.z - cdef.z);
        if (d < bestDist) {
          bestDist = d;
          nearest = m;
        }
      }
      guardMonsterIds = [nearest.id];
      guardLabel = nearest.name;
    } else if (nonBossMonsters.length > 0) {
      guardMonsterIds = nonBossMonsters.map((m) => m.id);
      guardLabel = '全部守衛';
    } else if (level.monsters.length > 0) {
      guardMonsterIds = level.monsters.map((m) => m.id);
      guardLabel = level.monsters[0].name;
    }

    const built = createChestMesh(cdef, guardMonsterIds, guardLabel);
    built.group.position.set(cdef.x * TILE_SIZE, cdef.y * TILE_SIZE, cdef.z * TILE_SIZE);
    root.add(built.group);
    chests.push(built);
  }

  // Traps
  const traps: BuiltTrap[] = [];
  for (const tdef of level.traps) {
    const built = createTrapMesh(tdef);
    built.group.position.set(tdef.x * TILE_SIZE, tdef.y * TILE_SIZE, tdef.z * TILE_SIZE);
    root.add(built.group);
    traps.push(built);
  }

  // Puzzle: Dice Rune Switches
  const runeSwitches: BuiltRuneSwitch[] = [];
  for (const rdef of level.runeSwitches ?? []) {
    const built = createRuneSwitchMesh(rdef);
    built.group.position.set(rdef.x * TILE_SIZE, rdef.y * TILE_SIZE, rdef.z * TILE_SIZE);
    root.add(built.group);
    runeSwitches.push(built);
  }

  // Puzzle: Paired Warp Pads
  const warpPads: BuiltWarpPad[] = [];
  for (const wdef of level.warpPads ?? []) {
    const built = createWarpPadMesh(wdef);
    built.group.position.set(wdef.x * TILE_SIZE, wdef.y * TILE_SIZE, wdef.z * TILE_SIZE);
    root.add(built.group);
    warpPads.push(built);
  }

  // Puzzle: Red/Blue Polarity Toggle Switches
  const toggleSwitches: BuiltToggleSwitch[] = [];
  for (const sdef of level.toggleSwitches ?? []) {
    const built = createToggleSwitchMesh(sdef);
    built.group.position.set(sdef.x * TILE_SIZE, sdef.y * TILE_SIZE, sdef.z * TILE_SIZE);
    root.add(built.group);
    toggleSwitches.push(built);
  }

  // Exit Portal
  const portal = createPortalMesh(level.portal);
  root.add(portal.group);

  return {
    root,
    water,
    waterBaseY,
    clouds,
    platforms,
    monsters,
    chests,
    traps,
    portal,
    walkableTiles,
    blockedTiles,
    iceTiles,
    crackedTiles,
    bridges,
    toggleBridges,
    activeToggleColor,
    runeSwitches,
    warpPads,
    toggleSwitches,
  };
}
