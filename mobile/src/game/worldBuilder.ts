import * as THREE from 'three';
import type { ChestDef, LevelDef, MonsterDef, MovingPlatformDef, PropDef, ThemeType, TrapDef } from '../types';
import {
  createCloudSeaTexture,
  createLavaSurfaceTexture,
  createOceanSurfaceTexture,
  createTileTexture,
} from './textures';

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
  badgeSprite: THREE.Sprite;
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

export interface BuiltPortal {
  group: THREE.Group;
  ringOuter: THREE.Mesh;
  ringInner: THREE.Mesh;
  beam: THREE.Mesh;
  ringMat: THREE.MeshStandardMaterial;
  beamMat: THREE.MeshBasicMaterial;
  unlocked: boolean;
}

export interface FoamRingFx {
  mesh: THREE.Mesh;
  mat: THREE.MeshBasicMaterial;
  phase: number;
  baseScaleX: number;
  baseScaleZ: number;
}

export interface LavaBubbleFx {
  mesh: THREE.Mesh;
  ring: THREE.Mesh;
  mat: THREE.MeshBasicMaterial;
  ringMat: THREE.MeshBasicMaterial;
  phase: number;
  speed: number;
}

export interface SunBeamFx {
  mesh: THREE.Mesh;
  mat: THREE.MeshBasicMaterial;
  phase: number;
  baseOpacity: number;
}

export interface AmbientMoteFx {
  mesh: THREE.Mesh;
  baseX: number;
  baseZ: number;
  minY: number;
  maxY: number;
  speed: number;
  phase: number;
  sway: number;
}

export interface BuiltWorld {
  theme: ThemeType;
  root: THREE.Group;
  water: THREE.Mesh;
  waterMat: THREE.MeshStandardMaterial;
  waterMap: THREE.CanvasTexture | null;
  waterEmissiveMap: THREE.CanvasTexture | null;
  waterBaseY: Float32Array;
  secondarySea: THREE.Mesh | null;
  secondarySeaMap: THREE.CanvasTexture | null;
  foamRings: FoamRingFx[];
  lavaBubbles: LavaBubbleFx[];
  subClouds: THREE.Group[];
  sunBeams: SunBeamFx[];
  ambientMotes: AmbientMoteFx[];
  clouds: THREE.Group[];
  platforms: BuiltPlatform[];
  monsters: BuiltMonster[];
  chests: BuiltChest[];
  traps: BuiltTrap[];
  portal: BuiltPortal;
  walkableTiles: Map<string, number>; // "x,z" -> y
  blockedTiles: Set<string>;          // "x,z" -> prop obstacle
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
        : def.bossVariant === 'seraph'
          ? 0x38bdf8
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

function createChestMesh(def: ChestDef): BuiltChest {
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

  const isExact = def.requirement.op === '==';
  const reqText = isExact ? `= ${def.requirement.value}` : `≥ ${def.requirement.value}`;
  const badgeSprite = createFloatingBadge(
    `🎲 ${reqText}`,
    isExact ? '#fff3cf' : '#fdfaf2',
    isExact ? '#e08b14' : '#2cb36e',
    isExact ? '#9c3614' : '#184e34'
  );
  badgeSprite.position.set(0, 1.85, 0);
  badgeSprite.scale.set(1.45, 0.6, 1);
  group.add(badgeSprite);

  return {
    def,
    group,
    lidPivot,
    gemMesh,
    badgeSprite,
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

export function buildLevelWorld(level: LevelDef): BuiltWorld {
  const palette = THEME_PALETTES[level.theme];
  const root = new THREE.Group();
  const walkableTiles = new Map<string, number>();
  const blockedTiles = new Set<string>();

  // Sky dome
  root.add(createSkyBackdrop(palette));

  const foamRings: FoamRingFx[] = [];
  const lavaBubbles: LavaBubbleFx[] = [];
  const subClouds: THREE.Group[] = [];
  const sunBeams: SunBeamFx[] = [];
  const ambientMotes: AmbientMoteFx[] = [];
  let waterMap: THREE.CanvasTexture | null = null;
  let waterEmissiveMap: THREE.CanvasTexture | null = null;
  let secondarySea: THREE.Mesh | null = null;
  let secondarySeaMap: THREE.CanvasTexture | null = null;

  // Higher-resolution animated ocean / cloud-sea / magma-lake plane (wide enough for landscape aspect)
  const waterGeo = new THREE.PlaneGeometry(260, 260, 52, 52);
  waterGeo.rotateX(-Math.PI / 2);
  const posAttr = waterGeo.attributes.position as THREE.BufferAttribute;
  const waterBaseY = new Float32Array(posAttr.count);
  for (let i = 0; i < posAttr.count; i++) {
    waterBaseY[i] = posAttr.getY(i);
  }

  let waterMat: THREE.MeshStandardMaterial;
  if (level.theme === 'dungeon') {
    const lavaTex = createLavaSurfaceTexture();
    waterMap = lavaTex.map;
    waterEmissiveMap = lavaTex.emissiveMap;
    waterMap.repeat.set(13, 13);
    waterEmissiveMap.repeat.set(13, 13);
    waterMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: waterMap,
      emissive: 0xff6218,
      emissiveMap: waterEmissiveMap,
      emissiveIntensity: 1.15,
      roughness: 0.52,
      metalness: 0.08,
      flatShading: false,
    });
  } else if (level.theme === 'sky') {
    waterMap = createCloudSeaTexture();
    waterMap.repeat.set(10, 10);
    waterMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: waterMap,
      emissive: 0x7cb8f0,
      emissiveIntensity: 0.2,
      roughness: 0.92,
      metalness: 0.0,
      transparent: true,
      opacity: 0.86,
    });
  } else {
    waterMap = createOceanSurfaceTexture(level.theme === 'sunset');
    waterMap.repeat.set(19, 19);
    waterMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: waterMap,
      emissive: level.theme === 'sunset' ? 0x3b2416 : 0x0b3a5c,
      emissiveIntensity: 0.18,
      roughness: 0.22,
      metalness: 0.18,
      transparent: true,
      opacity: 0.93,
    });
  }

  const water = new THREE.Mesh(waterGeo, waterMat);
  water.position.y = -3.85;
  water.receiveShadow = true;
  root.add(water);

  // Theme-specific secondary depth sea, sun/glow, bubbles, sub-clouds, sunbeams & ambient motes
  if (level.theme === 'sky') {
    // Deeper parallax cloud deck below primary cloud waves
    secondarySeaMap = createCloudSeaTexture();
    secondarySeaMap.repeat.set(7.5, 7.5);
    const deepCloudMat = new THREE.MeshBasicMaterial({
      color: 0xdff0ff,
      map: secondarySeaMap,
      transparent: true,
      opacity: 0.92,
    });
    secondarySea = new THREE.Mesh(new THREE.PlaneGeometry(275, 275, 1, 1), deepCloudMat);
    secondarySea.rotation.x = -Math.PI / 2;
    secondarySea.position.y = -6.4;
    root.add(secondarySea);

    // 3D volumetric low-altitude cumulus billows safely beneath the floating islands (y = -4.9..-2.7)
    const subCloudMat = new THREE.MeshStandardMaterial({
      color: 0xfffdf8,
      emissive: 0xc2ddf7,
      emissiveIntensity: 0.22,
      roughness: 0.95,
      flatShading: true,
      transparent: true,
      opacity: 0.88,
    });
    for (let i = 0; i < 24; i++) {
      const cg = new THREE.Group();
      const puffCount = 3 + (i % 3);
      for (let p = 0; p < puffCount; p++) {
        const r = 1.45 + ((i + p) % 3) * 0.72;
        const puff = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), subCloudMat);
        puff.position.set((p - 1) * 1.45, (p % 2) * 0.35, ((p + i) % 2 === 0 ? 0.45 : -0.45));
        puff.scale.set(1.38, 0.56, 1.12);
        cg.add(puff);
      }
      const angle = (i / 24) * Math.PI * 2 + (i % 3) * 0.2;
      const radius = 8 + (i % 6) * 5.8;
      const baseY = -4.6 + (i % 4) * 0.52;
      cg.userData = {
        baseX: Math.cos(angle) * radius,
        baseZ: Math.sin(angle) * radius,
        baseY,
        driftSpeed: 0.7 + (i % 4) * 0.26,
        phase: i * 0.9,
      };
      cg.position.set(Math.cos(angle) * radius, baseY, Math.sin(angle) * radius);
      root.add(cg);
      subClouds.push(cg);
    }

    // Golden-white volumetric sunbeams slanting across the distant sky
    const beamGeo = new THREE.ConeGeometry(4.2, 46, 12, 1, true);
    for (let i = 0; i < 6; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: 0xfff5d4,
        transparent: true,
        opacity: 0.085,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const beam = new THREE.Mesh(beamGeo, mat);
      const a = -0.9 + i * 0.42;
      beam.position.set(Math.sin(a) * 34 - 6, 11, -30 + Math.cos(a) * 8);
      beam.rotation.z = -0.34;
      beam.rotation.x = 0.14;
      root.add(beam);
      sunBeams.push({ mesh: beam, mat, phase: i * 1.15, baseOpacity: 0.075 + (i % 2) * 0.03 });
    }

    // Rising sunlit sky motes
    const moteGeo = new THREE.OctahedronGeometry(0.13, 0);
    const moteMat = new THREE.MeshBasicMaterial({
      color: 0xfff6c4,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    for (let i = 0; i < 38; i++) {
      const m = new THREE.Mesh(moteGeo, moteMat);
      const angle = (i * 2.39996) % (Math.PI * 2);
      const dist = 5 + (i % 9) * 3.1;
      const baseX = Math.cos(angle) * dist;
      const baseZ = Math.sin(angle) * dist;
      const minY = -3.8;
      const maxY = 12 + (i % 4) * 2;
      m.position.set(baseX, minY + ((i * 1.7) % (maxY - minY)), baseZ);
      root.add(m);
      ambientMotes.push({
        mesh: m,
        baseX,
        baseZ,
        minY,
        maxY,
        speed: 0.55 + (i % 5) * 0.18,
        phase: i * 0.7,
        sway: 0.55 + (i % 3) * 0.28,
      });
    }
  } else if (level.theme === 'dungeon') {
    // Deep incandescent magma under-glow plane beneath the lava surface
    secondarySea = new THREE.Mesh(
      new THREE.PlaneGeometry(265, 265, 1, 1),
      new THREE.MeshBasicMaterial({
        color: 0xff3b00,
        transparent: true,
        opacity: 0.42,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    secondarySea.rotation.x = -Math.PI / 2;
    secondarySea.position.y = -3.72;
    root.add(secondarySea);

    // Inflating & bursting glowing lava bubbles across the magma lake
    const bubbleGeo = new THREE.SphereGeometry(0.65, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55);
    const ringGeo = new THREE.RingGeometry(0.55, 0.92, 20);
    ringGeo.rotateX(-Math.PI / 2);
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2 + (i % 3) * 0.25;
      const r = 7.5 + (i % 5) * 5.2;
      const bx = Math.cos(a) * r;
      const bz = Math.sin(a) * r;
      const bMat = new THREE.MeshBasicMaterial({
        color: 0xffa826,
        transparent: true,
        opacity: 0.9,
      });
      const bMesh = new THREE.Mesh(bubbleGeo, bMat);
      bMesh.position.set(bx, -3.82, bz);
      root.add(bMesh);

      const rMat = new THREE.MeshBasicMaterial({
        color: 0xffdc6b,
        transparent: true,
        opacity: 0.0,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const rMesh = new THREE.Mesh(ringGeo, rMat);
      rMesh.position.set(bx, -3.62, bz);
      root.add(rMesh);

      lavaBubbles.push({
        mesh: bMesh,
        ring: rMesh,
        mat: bMat,
        ringMat: rMat,
        phase: (i * 0.37) % 1,
        speed: 0.28 + (i % 4) * 0.08,
      });
    }

    // Continuous rising volcanic embers & ash sparks
    const emberGeo = new THREE.OctahedronGeometry(0.12, 0);
    const emberMatHot = new THREE.MeshBasicMaterial({
      color: 0xffb326,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const emberMatRed = new THREE.MeshBasicMaterial({
      color: 0xff4c1a,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    for (let i = 0; i < 56; i++) {
      const m = new THREE.Mesh(emberGeo, i % 3 === 0 ? emberMatHot : emberMatRed);
      const angle = (i * 2.39996) % (Math.PI * 2);
      const dist = 4 + (i % 10) * 2.8;
      const baseX = Math.cos(angle) * dist;
      const baseZ = Math.sin(angle) * dist;
      const minY = -3.7;
      const maxY = 11 + (i % 5) * 2.2;
      m.position.set(baseX, minY + ((i * 2.1) % (maxY - minY)), baseZ);
      root.add(m);
      ambientMotes.push({
        mesh: m,
        baseX,
        baseZ,
        minY,
        maxY,
        speed: 1.05 + (i % 5) * 0.32,
        phase: i * 0.63,
        sway: 0.65 + (i % 4) * 0.25,
      });
    }
  } else {
    // ISLAND (meadow / sunset): Horizon sun disc + halo & sparkling sea-crest glints
    const isSunset = level.theme === 'sunset';
    const sunGroup = new THREE.Group();
    const sunDisc = new THREE.Mesh(
      new THREE.CircleGeometry(isSunset ? 8.5 : 6.2, 28),
      new THREE.MeshBasicMaterial({
        color: isSunset ? 0xffe094 : 0xfffce0,
        fog: false,
      })
    );
    const sunHalo = new THREE.Mesh(
      new THREE.CircleGeometry(isSunset ? 16 : 11.5, 28),
      new THREE.MeshBasicMaterial({
        color: isSunset ? 0xff9b54 : 0xffe9a6,
        transparent: true,
        opacity: isSunset ? 0.34 : 0.22,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        fog: false,
      })
    );
    sunHalo.position.z = -0.2;
    sunGroup.add(sunDisc, sunHalo);
    sunGroup.position.set(-22, isSunset ? 15 : 32, -88);
    sunGroup.lookAt(0, 0, 0);
    root.add(sunGroup);

    // Sparkling sunlit ocean glints bobbing on the water surface
    const glintGeo = new THREE.OctahedronGeometry(0.16, 0);
    const glintMat = new THREE.MeshBasicMaterial({
      color: isSunset ? 0xffe4a8 : 0xe8fbff,
      transparent: true,
      opacity: 0.78,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    for (let i = 0; i < 34; i++) {
      const m = new THREE.Mesh(glintGeo, glintMat);
      m.scale.set(2.2, 0.35, 0.9);
      const angle = (i * 2.39996) % (Math.PI * 2);
      const dist = 9 + (i % 9) * 3.8;
      const baseX = Math.cos(angle) * dist;
      const baseZ = Math.sin(angle) * dist;
      m.position.set(baseX, -3.5, baseZ);
      root.add(m);
      ambientMotes.push({
        mesh: m,
        baseX,
        baseZ,
        minY: -3.55,
        maxY: -3.25,
        speed: 1.4 + (i % 4) * 0.45,
        phase: i * 0.85,
        sway: 0.35,
      });
    }
  }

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
    const isHighLayer = i % 3 === 0 || level.theme === 'dungeon';
    const radius = isHighLayer ? 56 + (i % 3) * 8 : 44 + (i % 4) * 7;
    const y =
      level.theme === 'dungeon'
        ? 18 + (i % 3) * 4
        : isHighLayer
          ? 26 + (i % 2) * 4
          : -1.8 + (i % 3) * 1.1;
    const angularSpeed = (isHighLayer ? 0.012 : 0.018) * (i % 2 === 0 ? 1 : -1);
    cg.userData = { angle, radius, baseY: y, angularSpeed };
    cg.position.set(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
    root.add(cg);
    clouds.push(cg);
  }

  // Pre-build reusable tile top materials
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
  };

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
  const foamRingGeo = new THREE.RingGeometry(0.84, 1.0, 28);
  foamRingGeo.rotateX(-Math.PI / 2);

  // Build islands & register walkable tiles
  for (let islandIdx = 0; islandIdx < level.islands.length; islandIdx++) {
    const rect = level.islands[islandIdx];
    const gy = rect.y ?? 0;
    const style = rect.style ?? 'grass';
    const pair = tileMats[style] ?? tileMats.grass;

    // Floating cliff rock underside for the island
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

      // Pulsing shoreline seafoam / magma heat rings around lower-tier island bases
      if (gy <= 0.5 && (level.theme === 'meadow' || level.theme === 'sunset' || level.theme === 'dungeon')) {
        const isLava = level.theme === 'dungeon';
        for (let rIdx = 0; rIdx < 2; rIdx++) {
          const fMat = new THREE.MeshBasicMaterial({
            color: isLava ? 0xff9e2c : level.theme === 'sunset' ? 0xffe4bd : 0xe8fbff,
            transparent: true,
            opacity: isLava ? 0.42 : 0.55,
            side: THREE.DoubleSide,
            blending: isLava ? THREE.AdditiveBlending : THREE.NormalBlending,
            depthWrite: false,
          });
          const fMesh = new THREE.Mesh(foamRingGeo, fMat);
          fMesh.position.set(cx, -3.52 + rIdx * 0.03, cz);
          const baseScaleX = islandW * 0.56;
          const baseScaleZ = islandD * 0.56;
          fMesh.scale.set(baseScaleX, 1, baseScaleZ);
          root.add(fMesh);
          foamRings.push({
            mesh: fMesh,
            mat: fMat,
            phase: (islandIdx * 0.31 + rIdx * 0.5) % 1,
            baseScaleX,
            baseScaleZ,
          });
        }
      }
    }

    for (let ix = 0; ix < rect.w; ix++) {
      for (let iz = 0; iz < rect.d; iz++) {
        const tx = rect.x + ix;
        const tz = rect.z + iz;
        walkableTiles.set(tileKey(tx, tz), gy);

        const checker = Math.abs(tx + tz) % 2;
        const tileMesh = new THREE.Mesh(tileTopGeo, pair[checker]);
        tileMesh.position.set(tx * TILE_SIZE, gy * TILE_SIZE - 0.17, tz * TILE_SIZE);
        tileMesh.receiveShadow = true;
        tileMesh.castShadow = true;
        root.add(tileMesh);
      }
    }
  }

  // Props (mark tile blocked so dice doesn't clip through trees/pillars)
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

  // Chests
  const chests: BuiltChest[] = [];
  for (const cdef of level.chests) {
    const built = createChestMesh(cdef);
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

  // Exit Portal
  const portal = createPortalMesh(level.portal);
  root.add(portal.group);

  return {
    theme: level.theme,
    root,
    water,
    waterMat,
    waterMap,
    waterEmissiveMap,
    waterBaseY,
    secondarySea,
    secondarySeaMap,
    foamRings,
    lavaBubbles,
    subClouds,
    sunBeams,
    ambientMotes,
    clouds,
    platforms,
    monsters,
    chests,
    traps,
    portal,
    walkableTiles,
    blockedTiles,
  };
}
