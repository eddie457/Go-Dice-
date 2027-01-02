import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import type {
  ActiveBattle,
  BossVariant,
  DiceFaceState,
  DiceSkinId,
  GameSettings,
  HudSnapshot,
  Inventory,
  ItemType,
  LevelDef,
  SaveData,
  TrapKind,
  TutorialStatus,
} from '../types';
import { audio, type BgmTrack } from '../services/audio';
import { haptics } from '../services/haptics';
import { loadSaveData, persistSaveData } from '../services/storage';
import { createInitialDiceFaces, rollDiceFaces } from './diceMath';
import { LEVELS } from './levels';
import { createDiceMaterials, createDiceSkinAccessories } from './textures';
import {
  buildLevelWorld,
  THEME_PALETTES,
  TILE_SIZE,
  tileKey,
  unlockChestVisual,
  type BuiltMonster,
  type BuiltPlatform,
  type BuiltTrap,
  type BuiltWorld,
} from './worldBuilder';

const DICE_SIZE = 1.56;
const DICE_HALF = DICE_SIZE / 2;
const ROLL_DURATION = 0.22; // snappy, crisp mobile feel
const MAX_HP = 20;
const CAMPFIRE_HEAL = 5;
const POTION_HEAL = 10;
const MAX_LIVES = 5;

interface RollAnim {
  startPos: THREE.Vector3;
  endPos: THREE.Vector3;
  startQuat: THREE.Quaternion;
  axis: THREE.Vector3;
  dx: number;
  dz: number;
  targetGrid: THREE.Vector3;
  targetPlatform: BuiltPlatform | null;
  elapsed: number;
  duration: number;
}

interface BumpAnim {
  origin: THREE.Vector3;
  dir: THREE.Vector3;
  elapsed: number;
  duration: number;
  pushDist?: number;
  bounceHeight?: number;
}

interface RecoilAnim {
  mode: 'hop' | 'knockback' | 'curseFlip';
  startPos: THREE.Vector3;
  endPos: THREE.Vector3;
  targetGrid: THREE.Vector3;
  startQuat: THREE.Quaternion;
  endQuat: THREE.Quaternion;
  peakHeight: number;
  elapsed: number;
  duration: number;
}

interface Particle {
  mesh: THREE.Mesh;
  vel: THREE.Vector3;
  life: number;
  maxLife: number;
}

export interface BattleRollResult {
  rolled: number;
  damageDealt: number;
  isCrit: boolean;
  wasCursed: boolean;
  enemyCounterDamage: number;
  shieldBlocked: boolean;
  enemyDefeated: boolean;
  playerDefeated: boolean;
}

export interface TrapHitEvent {
  kind: TrapKind | 'fall';
  title: string;
  subtitle: string;
  tone: 'red' | 'orange' | 'purple' | 'cyan';
}

export interface BossIntroEvent {
  name: string;
  title: string;
  variant: BossVariant;
  stageCode: string;
  ambushDice: number;
  isCritAmbush: boolean;
  openingDamage: number;
}

export interface BossVictoryEvent {
  name: string;
  title: string;
  variant: BossVariant;
  stageCode: string;
}

export interface PlayerDeathEvent {
  stageCode: string;
  levelName: string;
  remainingLives: number;
  maxLives: number;
  isGameOver: boolean;
  causeTitle?: string;
  emblem?: string;
}

export interface TeleportFlashEvent {
  stageCode: string;
  levelName: string;
  worldIcon: string;
}

interface WarpAnim {
  mode: 'out' | 'in';
  elapsed: number;
  duration: number;
  basePos: THREE.Vector3;
  arrivedBurstDone: boolean;
}

interface FallAnim {
  startPos: THREE.Vector3;
  vel: THREE.Vector3;
  axis: THREE.Vector3;
  startQuat: THREE.Quaternion;
  elapsed: number;
  tipDuration: number;
  splashed: boolean;
}

interface DeathAnim {
  origin: THREE.Vector3;
  elapsed: number;
  shatterAt: number;
  shattered: boolean;
  overlayShown: boolean;
}

interface BossDefeatAnim {
  mons: BuiltMonster;
  targetPos: THREE.Vector3;
  elapsed: number;
  duration: number;
  wave1Done: boolean;
  wave2Done: boolean;
  collapsed: boolean;
}

interface SlideAnim {
  startPos: THREE.Vector3;
  endPos: THREE.Vector3;
  targetGrid: THREE.Vector3;
  targetPlatform: BuiltPlatform | null;
  dx: number;
  dz: number;
  elapsed: number;
  duration: number;
}

const DEFAULT_CAM_YAW = Math.PI / 12; // 15-degree subtle isometric angle for clear swipe alignment

export class GameEngine {
  private container: HTMLElement;
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private sunLight: THREE.DirectionalLight;
  private hemiLight: THREE.HemisphereLight;

  private world: BuiltWorld | null = null;
  private diceGroup: THREE.Group;
  private diceMesh: THREE.Mesh;
  private diceMaterials: THREE.MeshPhysicalMaterial[];
  private diceSkin: DiceSkinId = 'classic';
  private slimeAccessoryGroup: THREE.Group;
  private slimeCore: THREE.Mesh;
  private diceShadow: THREE.Mesh;
  private warpBeamGroup: THREE.Group;
  private warpOuterMat: THREE.MeshBasicMaterial;
  private warpCoreMat: THREE.MeshBasicMaterial;
  private warpRingMesh: THREE.Mesh;
  private warpRingMat: THREE.MeshBasicMaterial;

  private currentLevel: LevelDef = LEVELS[0];
  private screen: HudSnapshot['screen'] = 'menu';

  // Player state
  private gridPos = new THREE.Vector3(0, 0, 2);
  private lastSafeGrid = new THREE.Vector3(0, 0, 2);
  private faces: DiceFaceState = createInitialDiceFaces();
  private ridingPlatform: BuiltPlatform | null = null;
  private rollAnim: RollAnim | null = null;
  private slideAnim: SlideAnim | null = null;
  private justWarpedToPadId: string | null = null;
  private bumpAnim: BumpAnim | null = null;
  private recoilAnim: RecoilAnim | null = null;
  private fallAnim: FallAnim | null = null;
  private deathAnim: DeathAnim | null = null;
  private warpAnim: WarpAnim | null = null;
  private pendingTeleportTimeout: number | null = null;
  private bufferedDir: [number, number] | null = null;
  private squashTimer = 0;
  private hurtFlashTimer = 0;
  private hurtFlashColor = new THREE.Color(0xff3b2f);

  private hp = MAX_HP;
  private lives = MAX_LIVES;
  private livesLostThisRun = 0;
  private steps = 0;
  private trapCooldown = 0;
  private cursedNextRoll = false;
  private curseParticleTimer = 0;
  private inventory: Inventory = { heal: 1, lucky6: 1, shield: 1 };
  private activeBattle: ActiveBattle | null = null;
  private activeMonsterRef: BuiltMonster | null = null;
  private preBattleGrid = new THREE.Vector3();

  // Boss intro & defeat cutscene state
  private bossIntroTimer = 0;
  private bossIntroTarget: THREE.Vector3 | null = null;
  private bossDefeatAnim: BossDefeatAnim | null = null;
  private pendingBossBattle: {
    mons: BuiltMonster;
    ambushDice: number;
    isCritAmbush: boolean;
    openingDamage: number;
  } | null = null;

  // Camera state
  private camTarget = new THREE.Vector3();
  private camYaw = DEFAULT_CAM_YAW;
  private camPitch = 0.64;
  private camDistance = 23.5;
  private cameraPreset: 'iso' | 'top' = 'iso';
  private camShakeTimer = 0;
  private camShakeIntensity = 0;

  // Particles & polish
  private particles: Particle[] = [];
  private particleGeo = new THREE.DodecahedronGeometry(0.14, 0);
  private time = 0;
  private rafId = 0;
  private lastFrame = 0;
  private toastText: string | null = null;
  private toastTimeout: number | null = null;
  private resultStars = 0;
  private isFinalVictory = false;
  private tutorialCameraUsed = false;

  public saveData: SaveData = loadSaveData();
  private onHudChange: (snapshot: HudSnapshot) => void;
  private onBattleEvent?: (res: BattleRollResult) => void;
  private onTrapHit?: (ev: TrapHitEvent) => void;
  private onBossIntro?: (ev: BossIntroEvent | null) => void;
  private onTeleportFlash?: (ev: TeleportFlashEvent) => void;
  private onBossVictory?: (ev: BossVictoryEvent | null) => void;
  private onPlayerDeath?: (ev: PlayerDeathEvent | null) => void;

  constructor(
    container: HTMLElement,
    onHudChange: (snapshot: HudSnapshot) => void,
    onBattleEvent?: (res: BattleRollResult) => void,
    onTrapHit?: (ev: TrapHitEvent) => void,
    onBossIntro?: (ev: BossIntroEvent | null) => void,
    onTeleportFlash?: (ev: TeleportFlashEvent) => void,
    onBossVictory?: (ev: BossVictoryEvent | null) => void,
    onPlayerDeath?: (ev: PlayerDeathEvent | null) => void
  ) {
    this.container = container;
    this.onHudChange = onHudChange;
    this.onBattleEvent = onBattleEvent;
    this.onTrapHit = onTrapHit;
    this.onBossIntro = onBossIntro;
    this.onTeleportFlash = onTeleportFlash;
    this.onBossVictory = onBossVictory;
    this.onPlayerDeath = onPlayerDeath;

    // Renderer tuned for crisp iOS Retina performance
    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
      alpha: false,
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(container.clientWidth || window.innerWidth, container.clientHeight || window.innerHeight);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();

    this.camera = new THREE.PerspectiveCamera(
      42,
      (container.clientWidth || window.innerWidth) / Math.max(1, container.clientHeight || window.innerHeight),
      0.5,
      260
    );

    // Lighting
    this.hemiLight = new THREE.HemisphereLight(0x9ed8ff, 0x6d8f5e, 0.85);
    this.scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight(0xfff6e0, 1.55);
    this.sunLight.position.set(16, 28, 14);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(1024, 1024);
    this.sunLight.shadow.camera.near = 2;
    this.sunLight.shadow.camera.far = 90;
    const d = 24;
    this.sunLight.shadow.camera.left = -d;
    this.sunLight.shadow.camera.right = d;
    this.sunLight.shadow.camera.top = d;
    this.sunLight.shadow.camera.bottom = -d;
    this.sunLight.shadow.bias = -0.0008;
    this.scene.add(this.sunLight);
    this.scene.add(this.sunLight.target);

    // Hero Dice Mesh (refined chamfered rounded cube) + 3D Skin Accessories
    this.diceGroup = new THREE.Group();
    const diceGeo = new RoundedBoxGeometry(
      DICE_SIZE,
      DICE_SIZE,
      DICE_SIZE,
      4,
      DICE_SIZE * 0.14
    );
    this.diceMaterials = createDiceMaterials(this.diceSkin);
    this.diceMesh = new THREE.Mesh(diceGeo, this.diceMaterials);
    this.diceMesh.castShadow = true;
    this.diceMesh.receiveShadow = true;
    this.diceMesh.renderOrder = 2;
    const accessories = createDiceSkinAccessories(DICE_SIZE);
    this.slimeAccessoryGroup = accessories.slimeGroup;
    this.slimeCore = accessories.slimeCore;
    this.slimeCore.renderOrder = 1;
    this.diceMesh.add(this.slimeAccessoryGroup);
    this.diceGroup.add(this.diceMesh);

    // Crisp contact shadow beneath die
    this.diceShadow = new THREE.Mesh(
      new THREE.CircleGeometry(0.84, 24),
      new THREE.MeshBasicMaterial({
        color: 0x0e1a26,
        transparent: true,
        opacity: 0.28,
        depthWrite: false,
      })
    );
    this.diceShadow.rotation.x = -Math.PI / 2;
    this.scene.add(this.diceShadow);
    this.scene.add(this.diceGroup);

    // 3D Vertical Teleport Warp Beam (reused for portal beam-up & stage beam-down)
    this.warpBeamGroup = new THREE.Group();
    this.warpOuterMat = new THREE.MeshBasicMaterial({
      color: 0x7ce8ff,
      transparent: true,
      opacity: 0.42,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const outerBeam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.95, 1.05, 16, 20, 1, true),
      this.warpOuterMat
    );
    outerBeam.position.y = 8;
    this.warpBeamGroup.add(outerBeam);

    this.warpCoreMat = new THREE.MeshBasicMaterial({
      color: 0xfff6c4,
      transparent: true,
      opacity: 0.72,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const coreBeam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.36, 0.44, 16, 14, 1, true),
      this.warpCoreMat
    );
    coreBeam.position.y = 8;
    this.warpBeamGroup.add(coreBeam);

    this.warpRingMat = new THREE.MeshBasicMaterial({
      color: 0xffd359,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.warpRingMesh = new THREE.Mesh(
      new THREE.TorusGeometry(1.02, 0.085, 8, 28),
      this.warpRingMat
    );
    this.warpRingMesh.rotation.x = Math.PI / 2;
    this.warpRingMesh.position.y = 0.08;
    this.warpBeamGroup.add(this.warpRingMesh);

    this.warpBeamGroup.visible = false;
    this.scene.add(this.warpBeamGroup);

    window.addEventListener('resize', this.handleResize);

    // Load Level 1 as live menu diorama backdrop
    this.loadLevel(1, 'menu');
    this.lastFrame = performance.now();
    this.loop(this.lastFrame);
  }

  applySettings(settings: GameSettings): void {
    haptics.enabled = settings.haptics;
    audio.setVolumes(settings.bgmVolume, settings.sfxVolume);
    this.setCameraPreset(settings.cameraPreset);
    this.setDiceSkin(settings.diceSkin ?? 'classic', false);
  }

  setDiceSkin(skin: DiceSkinId, withFx = true): void {
    const prev = this.diceSkin;
    this.diceSkin = skin;
    if (prev !== skin) {
      const oldMats = this.diceMaterials;
      this.diceMaterials = createDiceMaterials(skin);
      this.diceMesh.material = this.diceMaterials;
      for (const m of oldMats) {
        m.map?.dispose();
        m.normalMap?.dispose();
        m.roughnessMap?.dispose();
        m.bumpMap?.dispose();
        m.dispose();
      }
    }
    this.slimeAccessoryGroup.visible = skin === 'slime';

    if (withFx) {
      const burstColor = skin === 'slime' ? 0x38bdf8 : 0xffd359;
      this.spawnBurst(this.diceGroup.position.clone().add(new THREE.Vector3(0, 0.6, 0)), burstColor, 18);
      this.squashTimer = 0.14;
      audio.playLucky6Arm();
      void haptics.medium();
    }
  }

  setCameraPreset(preset: 'iso' | 'top'): void {
    this.cameraPreset = preset;
    if (preset === 'top') {
      this.camPitch = 1.12;
      this.camDistance = 27.5;
    } else {
      this.camPitch = 0.64;
      this.camDistance = 23.5;
    }
  }

  orbitCamera(deltaX: number, deltaY: number): void {
    if (this.screen !== 'playing' || this.activeBattle) return;
    this.camYaw -= deltaX * 0.0065;
    this.camPitch = Math.max(0.36, Math.min(1.36, this.camPitch + deltaY * 0.005));
    if (Math.hypot(deltaX, deltaY) > 3) {
      this.markCameraTutorialUsed();
    }
  }

  zoomCamera(delta: number): void {
    if (this.screen !== 'playing' || this.activeBattle) return;
    this.camDistance = Math.max(12, Math.min(34, this.camDistance + delta));
    if (Math.abs(delta) > 0.15) {
      this.markCameraTutorialUsed();
    }
  }

  markCameraTutorialUsed(): void {
    if (!this.currentLevel.isTutorial || this.tutorialCameraUsed) return;
    this.tutorialCameraUsed = true;
    this.emitHud();
  }

  resetCamera(): void {
    this.camYaw = DEFAULT_CAM_YAW;
    this.setCameraPreset(this.cameraPreset);
  }

  getCameraYaw(): number {
    return this.camYaw;
  }

  loadLevel(
    levelId: number,
    targetScreen: HudSnapshot['screen'] = 'playing',
    carryOver = false,
    withWarpIn = false,
    preserveLives = false
  ): void {
    const prevWorld = this.currentLevel?.world ?? -1;
    const def = LEVELS.find((l) => l.id === levelId) ?? LEVELS[0];
    const sameWorldCarryOver =
      carryOver &&
      !preserveLives &&
      !def.isTutorial &&
      targetScreen === 'playing' &&
      prevWorld === def.world &&
      def.world > 0;
    const hadCurseBeforeLoad = this.cursedNextRoll;
    const clearedCurseOnNewWorld =
      hadCurseBeforeLoad &&
      carryOver &&
      !preserveLives &&
      !def.isTutorial &&
      targetScreen === 'playing' &&
      prevWorld > 0 &&
      prevWorld !== def.world;

    this.currentLevel = def;
    this.screen = targetScreen;

    if (this.pendingTeleportTimeout !== null) {
      window.clearTimeout(this.pendingTeleportTimeout);
      this.pendingTeleportTimeout = null;
    }

    // Clean old world
    if (this.world) {
      this.scene.remove(this.world.root);
      this.world = null;
    }
    this.clearParticles();

    // Apply theme lighting & fog
    const pal = THEME_PALETTES[def.theme];
    this.scene.fog = new THREE.FogExp2(pal.fog, 0.0115);
    this.sunLight.color.setHex(pal.sunColor);
    this.sunLight.intensity = pal.sunIntensity;
    this.hemiLight.color.setHex(pal.hemiSky);
    this.hemiLight.groundColor.setHex(pal.hemiGround);

    this.world = buildLevelWorld(def);
    this.scene.add(this.world.root);

    // Reset transient player state
    this.gridPos.set(...def.start);
    this.lastSafeGrid.copy(this.gridPos);
    this.preBattleGrid.copy(this.gridPos);
    this.faces = createInitialDiceFaces();
    this.ridingPlatform = null;
    this.rollAnim = null;
    this.slideAnim = null;
    this.justWarpedToPadId = null;
    this.bumpAnim = null;
    this.recoilAnim = null;
    this.fallAnim = null;
    this.deathAnim = null;
    this.warpAnim = null;
    this.warpBeamGroup.visible = false;
    this.bufferedDir = null;
    this.hurtFlashTimer = 0;
    this.camShakeTimer = 0;
    this.activeBattle = null;
    this.activeMonsterRef = null;
    this.bossIntroTimer = 0;
    this.bossIntroTarget = null;
    this.bossDefeatAnim = null;
    this.pendingBossBattle = null;
    this.onBossIntro?.(null);
    this.onBossVictory?.(null);
    this.onPlayerDeath?.(null);
    if (!preserveLives) {
      this.livesLostThisRun = 0;
    }
    this.steps = 0;
    this.trapCooldown = 0;
    // Curse debuff persists across consecutive sub-stages in the same world (e.g. 1-1 -> 1-2 -> 1-3)
    // and resets when entering a new world, restarting a stage, or returning to menu
    if (!sameWorldCarryOver) {
      this.cursedNextRoll = false;
    }
    this.curseParticleTimer = 0;
    this.resultStars = 0;
    this.isFinalVictory = false;
    this.tutorialCameraUsed = false;

    let campfireHealed = 0;
    if (preserveLives) {
      // Restarting current stage after losing a life: reset HP & stage items, keep reduced lives!
      this.hp = MAX_HP;
      this.inventory = def.isTutorial
        ? { heal: 0, lucky6: 1, shield: 0 }
        : { heal: 1, lucky6: 1, shield: 1 };
    } else if (carryOver && !def.isTutorial) {
      const prevHp = this.hp;
      this.hp = Math.min(MAX_HP, this.hp + CAMPFIRE_HEAL);
      campfireHealed = this.hp - prevHp;
    } else {
      this.hp = MAX_HP;
      this.lives = MAX_LIVES;
      this.inventory = def.isTutorial
        ? { heal: 0, lucky6: 1, shield: 0 }
        : { heal: 1, lucky6: 1, shield: 1 };
    }

    this.diceGroup.visible = true;
    this.diceGroup.rotation.set(0, 0, 0);
    this.diceGroup.scale.set(1, 1, 1);
    this.diceShadow.visible = true;
    this.diceMesh.quaternion.identity();
    this.diceMesh.scale.set(1, 1, 1);
    this.syncDiceToGrid();

    if (withWarpIn && targetScreen === 'playing') {
      const basePos = this.diceGroup.position.clone();
      this.warpAnim = {
        mode: 'in',
        elapsed: 0,
        duration: 0.42,
        basePos,
        arrivedBurstDone: false,
      };
      this.warpBeamGroup.position.set(basePos.x, basePos.y - DICE_HALF, basePos.z);
      this.warpBeamGroup.visible = true;
      this.warpOuterMat.opacity = 0.52;
      this.warpCoreMat.opacity = 0.85;
      this.warpRingMat.opacity = 0.9;
      this.warpRingMesh.scale.setScalar(1.3);
      this.diceGroup.position.set(basePos.x, basePos.y + 3.8, basePos.z);
      this.diceGroup.scale.setScalar(0.02);
      this.diceShadow.scale.setScalar(0.2);
    }

    this.camTarget.copy(this.warpAnim ? this.warpAnim.basePos : this.diceGroup.position);
    this.camYaw = DEFAULT_CAM_YAW;
    this.setCameraPreset(this.cameraPreset);

    if (targetScreen === 'menu') {
      audio.playBgm('menu');
    } else {
      audio.playBgm(this.resolveStageBgm(def));
      if (preserveLives) {
        this.showToast(`重啟 ${def.stageCode} · ${def.name}（剩餘生命 ♥ ${this.lives}）`);
      } else if (def.isTutorial) {
        this.showToast('歡迎來到新手教學島！可隨時點上方跳過');
      } else if (carryOver) {
        const curseSuffix = this.cursedNextRoll
          ? '（🔮 厄運延續至下場戰鬥）'
          : clearedCurseOnNewWorld
            ? '（✨ 踏入新世界，厄運解除）'
            : '';
        if (campfireHealed > 0) {
          this.showToast(`營火小歇 HP +${campfireHealed}！進入 ${def.stageCode} · ${def.name}${curseSuffix}`);
        } else {
          this.showToast(`延續狀態進入 ${def.stageCode} · ${def.name}${curseSuffix}`);
        }
      } else {
        this.showToast(`${def.stageCode} · ${def.name}`);
      }
    }

    this.emitHud();
  }

  private resolveStageBgm(def: LevelDef): BgmTrack {
    if (def.monsters.some((m) => m.kind === 'boss')) return 'boss';
    if (def.world === 2 || def.world === 4) return 'sky';
    if (def.world === 3 || def.world === 6) return 'dungeon';
    return 'island';
  }

  private teleportToLevel(levelId: number, carryOver: boolean): void {
    const nextDef = LEVELS.find((l) => l.id === levelId) ?? LEVELS[0];
    if (this.pendingTeleportTimeout !== null) {
      window.clearTimeout(this.pendingTeleportTimeout);
      this.pendingTeleportTimeout = null;
    }

    // Dismiss victory/pause modal immediately so the instant-teleport flash blasts over the 3D viewport
    this.screen = 'playing';
    this.emitHud();

    const worldIconMap: Record<number, string> = {
      1: '🏝',
      2: '☁️',
      3: '🌋',
      4: '❄️',
      5: '🏜️',
      6: '🌌',
    };
    const worldIcon = worldIconMap[nextDef.world] ?? '✨';
    audio.playTeleportWarp();
    void haptics.heavy();
    this.onTeleportFlash?.({
      stageCode: nextDef.stageCode,
      levelName: nextDef.name,
      worldIcon,
    });

    // Swap level at the exact peak of the white-gold warp flash (~230ms) and beam the die down!
    this.pendingTeleportTimeout = window.setTimeout(() => {
      this.pendingTeleportTimeout = null;
      this.loadLevel(levelId, 'playing', carryOver, true);
    }, 230);
  }

  startGame(levelId?: number): void {
    audio.unlock();
    audio.playClick();
    const id =
      levelId !== undefined
        ? levelId
        : !this.saveData.tutorialDone
          ? 0
          : 1;
    this.loadLevel(id, 'playing', false, true);
  }

  skipTutorial(): void {
    audio.unlock();
    this.saveData.tutorialDone = true;
    persistSaveData(this.saveData);
    this.teleportToLevel(1, false);
  }

  returnToMenu(): void {
    audio.playClick();
    this.activeBattle = null;
    this.activeMonsterRef = null;
    const backdropId = this.currentLevel.isTutorial ? 1 : this.currentLevel.id;
    this.loadLevel(backdropId, 'menu', false, false);
  }

  pauseGame(): void {
    if (
      this.screen !== 'playing' ||
      this.warpAnim ||
      this.fallAnim ||
      this.deathAnim ||
      this.bossDefeatAnim ||
      this.pendingTeleportTimeout !== null
    ) {
      return;
    }
    audio.playClick();
    this.screen = 'paused';
    this.emitHud();
  }

  resumeGame(): void {
    if (this.screen !== 'paused') return;
    audio.playClick();
    this.screen = 'playing';
    this.emitHud();
  }

  restartLevel(): void {
    audio.playClick();
    this.loadLevel(this.currentLevel.id, 'playing', false, true);
  }

  /** Called when all lives hit 0 (Game Over): resets back to Stage 1-1 (or Tutorial if in tutorial) */
  retryFromGameOver(): void {
    audio.playClick();
    const targetId = this.currentLevel.isTutorial ? 0 : 1;
    this.teleportToLevel(targetId, false);
  }

  nextLevel(): void {
    if (this.pendingTeleportTimeout !== null) return;
    const maxId = LEVELS[LEVELS.length - 1].id;
    const nextId = Math.min(maxId, this.currentLevel.id + 1);
    const nextDef = LEVELS.find((l) => l.id === nextId);
    const sameWorld = Boolean(
      nextDef && !this.currentLevel.isTutorial && nextDef.world === this.currentLevel.world
    );
    this.teleportToLevel(nextId, sameWorld);
  }

  /**
   * Maps a screen-relative swipe or D-pad direction into the closest grid cardinal direction (dx, dz)
   * given the current camera yaw angle.
   */
  rollScreenDirection(dir: 'up' | 'down' | 'left' | 'right'): void {
    audio.unlock();
    if (
      this.screen !== 'playing' ||
      this.activeBattle ||
      this.pendingBossBattle ||
      this.warpAnim ||
      this.fallAnim ||
      this.deathAnim ||
      this.bossDefeatAnim ||
      this.pendingTeleportTimeout !== null
    ) {
      return;
    }

    // Camera looks toward (-sin(yaw), 0, -cos(yaw)) on the XZ plane
    const fwdX = -Math.sin(this.camYaw);
    const fwdZ = -Math.cos(this.camYaw);
    const rightX = Math.cos(this.camYaw);
    const rightZ = -Math.sin(this.camYaw);

    let vx = 0;
    let vz = 0;
    if (dir === 'up') {
      vx = fwdX;
      vz = fwdZ;
    } else if (dir === 'down') {
      vx = -fwdX;
      vz = -fwdZ;
    } else if (dir === 'right') {
      vx = rightX;
      vz = rightZ;
    } else {
      vx = -rightX;
      vz = -rightZ;
    }

    let dx = 0;
    let dz = 0;
    if (Math.abs(vx) >= Math.abs(vz)) {
      dx = vx >= 0 ? 1 : -1;
    } else {
      dz = vz >= 0 ? 1 : -1;
    }
    this.requestRoll(dx, dz);
  }

  /**
   * Computes which dice face will land on top if the player rolls in each screen direction.
   */
  getScreenRollPreviews(): Record<'up' | 'down' | 'left' | 'right', number> {
    const dirs: Array<'up' | 'down' | 'left' | 'right'> = ['up', 'down', 'left', 'right'];
    const result = { up: 1, down: 1, left: 1, right: 1 };
    const fwdX = -Math.sin(this.camYaw);
    const fwdZ = -Math.cos(this.camYaw);
    const rightX = Math.cos(this.camYaw);
    const rightZ = -Math.sin(this.camYaw);

    for (const dir of dirs) {
      let vx = 0;
      let vz = 0;
      if (dir === 'up') { vx = fwdX; vz = fwdZ; }
      else if (dir === 'down') { vx = -fwdX; vz = -fwdZ; }
      else if (dir === 'right') { vx = rightX; vz = rightZ; }
      else { vx = -rightX; vz = -rightZ; }

      const dx = Math.abs(vx) >= Math.abs(vz) ? (vx >= 0 ? 1 : -1) : 0;
      const dz = Math.abs(vx) < Math.abs(vz) ? (vz >= 0 ? 1 : -1) : 0;
      result[dir] = rollDiceFaces(this.faces, dx, dz).top;
    }
    return result;
  }

  requestRoll(dx: number, dz: number): void {
    if (
      this.screen !== 'playing' ||
      this.activeBattle ||
      this.pendingBossBattle ||
      this.warpAnim ||
      this.fallAnim ||
      this.deathAnim ||
      this.bossDefeatAnim ||
      this.pendingTeleportTimeout !== null ||
      !this.world
    ) {
      return;
    }
    if (this.rollAnim || this.slideAnim) {
      // Input buffer: queue 1 next roll so fast swiping feels responsive
      this.bufferedDir = [dx, dz];
      return;
    }
    if (this.bumpAnim || this.recoilAnim) return;

    const baseGrid = this.ridingPlatform
      ? new THREE.Vector3(
          Math.round(this.ridingPlatform.currentGrid.x),
          Math.round(this.ridingPlatform.currentGrid.y),
          Math.round(this.ridingPlatform.currentGrid.z)
        )
      : this.gridPos.clone();

    const tx = baseGrid.x + dx;
    const tz = baseGrid.z + dz;
    const ty = baseGrid.y;

    // 1. Check if boarding a docked moving platform / elevator
    let targetPlatform: BuiltPlatform | null = null;
    let lockedPlatformKind: 'ferry' | 'elevator' | null = null;
    for (const plat of this.world.platforms) {
      if (plat === this.ridingPlatform) continue;
      const distXZ = Math.hypot(plat.currentGrid.x - tx, plat.currentGrid.z - tz);
      const distY = Math.abs(plat.currentGrid.y - ty);
      if (distXZ < 0.58 && distY < 0.45) {
        if (plat.locked) {
          lockedPlatformKind = plat.def.kind;
        } else {
          targetPlatform = plat;
        }
        break;
      }
    }

    if (lockedPlatformKind) {
      this.bumpAnim = {
        origin: this.diceGroup.position.clone(),
        dir: new THREE.Vector3(dx, 0, dz),
        elapsed: 0,
        duration: 0.14,
      };
      void haptics.medium();
      const rem = this.getRemainingGuardiansCount();
      const label = lockedPlatformKind === 'elevator' ? '光梯' : '擺渡';
      this.showToast(`${label}封印中！請先擊敗守衛（剩餘 ${rem} 隻）`);
      return;
    }

    // 2. Otherwise check static island tile at matching elevation (not blocked by a prop)
    let canMove = false;
    let landingY = ty;
    let hitSolidObstacle = false;
    if (targetPlatform) {
      canMove = true;
      landingY = targetPlatform.currentGrid.y;
    } else {
      // If currently riding a platform, only disembark safely when platform is close to grid center
      const platAligned =
        !this.ridingPlatform ||
        (Math.hypot(
          this.ridingPlatform.currentGrid.x - baseGrid.x,
          this.ridingPlatform.currentGrid.z - baseGrid.z
        ) < 0.55 &&
          Math.abs(this.ridingPlatform.currentGrid.y - baseGrid.y) < 0.45);

      const key = tileKey(tx, tz);
      const tileY = this.world.walkableTiles.get(key);
      if (tileY !== undefined && Math.abs(tileY - ty) < 0.45 && this.world.blockedTiles.has(key)) {
        hitSolidObstacle = true;
      } else if (tileY !== undefined && tileY > ty + 0.45) {
        // Higher cliff wall blocks movement
        hitSolidObstacle = true;
      } else if (platAligned && tileY !== undefined && Math.abs(tileY - ty) < 0.45) {
        canMove = true;
        landingY = tileY;
      }
    }

    if (!canMove) {
      if (hitSolidObstacle) {
        // Tactile bump feedback only against physical props / cliff walls
        this.bumpAnim = {
          origin: this.diceGroup.position.clone(),
          dir: new THREE.Vector3(dx, 0, dz),
          elapsed: 0,
          duration: 0.14,
        };
        void haptics.light();
        return;
      }

      // No edge guard! Rolling off the platform plunges into the abyss and costs 1 life
      this.beginFallOff(dx, dz);
      return;
    }

    this.preBattleGrid.copy(baseGrid);
    const startPos = this.diceGroup.position.clone();
    const endPos = targetPlatform
      ? new THREE.Vector3(
          targetPlatform.currentGrid.x * TILE_SIZE,
          targetPlatform.currentGrid.y * TILE_SIZE + DICE_HALF,
          targetPlatform.currentGrid.z * TILE_SIZE
        )
      : new THREE.Vector3(tx * TILE_SIZE, landingY * TILE_SIZE + DICE_HALF, tz * TILE_SIZE);

    // Axis for 90-degree roll matching diceMath.ts
    const axis =
      dx === 1
        ? new THREE.Vector3(0, 0, -1)
        : dx === -1
          ? new THREE.Vector3(0, 0, 1)
          : dz === 1
            ? new THREE.Vector3(1, 0, 0)
            : new THREE.Vector3(-1, 0, 0);

    this.ridingPlatform = null;
    this.rollAnim = {
      startPos,
      endPos,
      startQuat: this.diceMesh.quaternion.clone(),
      axis,
      dx,
      dz,
      targetGrid: new THREE.Vector3(tx, landingY, tz),
      targetPlatform,
      elapsed: 0,
      duration: ROLL_DURATION,
    };
  }

  private beginFallOff(dx: number, dz: number): void {
    this.bufferedDir = null;
    this.ridingPlatform = null;
    const axis =
      dx === 1
        ? new THREE.Vector3(0, 0, -1)
        : dx === -1
          ? new THREE.Vector3(0, 0, 1)
          : dz === 1
            ? new THREE.Vector3(1, 0, 0)
            : new THREE.Vector3(-1, 0, 0);

    this.fallAnim = {
      startPos: this.diceGroup.position.clone(),
      vel: new THREE.Vector3(dx * 5.8, 1.8, dz * 5.8),
      axis,
      startQuat: this.diceMesh.quaternion.clone(),
      elapsed: 0,
      tipDuration: 0.14,
      splashed: false,
    };
    audio.playFallWhoosh();
    void haptics.medium();
  }

  /**
   * Battle Action Step 1: Lock controls and determine the dice roll outcome
   * so the 3D battle die can toss, bounce, and settle onto the rolled face.
   */
  beginBattleRoll(): { rolled: number; isCrit: boolean; wasCursed: boolean } | null {
    if (!this.activeBattle || this.activeBattle.isRolling || !this.activeMonsterRef) return null;

    this.activeBattle.isRolling = true;
    const isLucky = this.activeBattle.lucky6Armed;
    this.activeBattle.lucky6Armed = false;

    let wasCursed = false;
    let rolled: number;
    if (isLucky) {
      rolled = 6;
    } else if (this.cursedNextRoll) {
      this.cursedNextRoll = false;
      this.activeBattle.cursedNextRoll = false;
      wasCursed = true;
      rolled = 1;
    } else {
      rolled = Math.floor(Math.random() * 6) + 1;
    }
    const isCrit = rolled === 6;

    this.emitHud();
    return { rolled, isCrit, wasCursed };
  }

  /**
   * Battle Action Step 2: Called once the 3D battle dice has bounced and settled.
   * Applies damage, counterattack, and brief victory beat before closing battle UI.
   */
  resolveBattleRoll(
    rolled: number,
    isCrit: boolean,
    wasCursed = false
  ): BattleRollResult | null {
    if (!this.activeBattle || !this.activeMonsterRef) return null;

    const damageDealt = isCrit ? rolled + 2 : rolled;
    this.activeBattle.turnCount++;
    this.activeBattle.enemyHp = Math.max(0, this.activeBattle.enemyHp - damageDealt);
    this.activeMonsterRef.hp = this.activeBattle.enemyHp;
    this.activeMonsterRef.hitFlash = 0.3;

    audio.playHit(isCrit);
    if (isCrit) {
      void haptics.heavy();
    } else {
      void haptics.medium();
    }

    let enemyCounterDamage = 0;
    let shieldBlocked = false;
    const enemyDefeated = this.activeBattle.enemyHp <= 0;
    let playerDefeated = false;

    if (enemyDefeated) {
      // Keep battle modal visible for a short beat so player sees the settled dice & 0 HP bar
      const defeatedId = this.activeBattle.monsterId;
      window.setTimeout(() => {
        if (this.activeBattle?.monsterId === defeatedId) {
          this.defeatActiveMonster();
          this.emitHud();
        }
      }, 720);
    } else {
      if (this.activeBattle.shieldTurns > 0) {
        this.activeBattle.shieldTurns--;
        shieldBlocked = true;
        audio.playShieldBlock();
      } else {
        enemyCounterDamage = this.activeBattle.enemyDamage;
        this.hp = Math.max(0, this.hp - enemyCounterDamage);
        if (this.hp <= 0) {
          playerDefeated = true;
          audio.playHurt();
          const battleMonsterId = this.activeBattle.monsterId;
          window.setTimeout(() => {
            if (this.activeBattle?.monsterId === battleMonsterId) {
              this.handlePlayerDeath();
            }
          }, 760);
        } else {
          audio.playHurt();
        }
      }
      if (this.activeBattle && !playerDefeated) {
        this.activeBattle.isRolling = false;
      }
    }

    const res: BattleRollResult = {
      rolled,
      damageDealt,
      isCrit,
      wasCursed,
      enemyCounterDamage,
      shieldBlocked,
      enemyDefeated,
      playerDefeated,
    };

    this.onBattleEvent?.(res);
    this.emitHud();
    return res;
  }

  /**
   * Use backpack item (works both in exploration for heal and in battle for all items).
   */
  useItem(item: ItemType): boolean {
    if (this.inventory[item] <= 0) return false;

    if (item === 'heal') {
      if (this.hp >= MAX_HP) {
        this.showToast('血量已滿！');
        return false;
      }
      this.inventory.heal--;
      this.hp = Math.min(MAX_HP, this.hp + POTION_HEAL);
      audio.playHeal();
      void haptics.success();
      this.spawnBurst(this.diceGroup.position, 0x3be083, 12);
      this.showToast(`使用回復藥水：HP +${POTION_HEAL}`);
      this.emitHud();
      return true;
    }

    if (item === 'lucky6') {
      if (!this.activeBattle) {
        this.showToast('「必出六點」請在戰鬥中使用！');
        return false;
      }
      if (this.activeBattle.lucky6Armed) {
        this.showToast('已啟用必出六點效果！');
        return false;
      }
      this.inventory.lucky6--;
      this.activeBattle.lucky6Armed = true;
      const purifiedCurse = this.cursedNextRoll;
      if (purifiedCurse) {
        this.cursedNextRoll = false;
        this.activeBattle.cursedNextRoll = false;
      }
      audio.playLucky6Arm();
      void haptics.medium();
      this.showToast(
        purifiedCurse
          ? '✨ 幸運六面淨化了厄運！下一次攻擊必出 6 暴擊！'
          : '幸運六面已啟動：下一次攻擊必出 6 暴擊！'
      );
      this.emitHud();
      return true;
    }

    if (item === 'shield') {
      if (!this.activeBattle) {
        this.showToast('「鐵壁護盾」請在戰鬥中使用！');
        return false;
      }
      this.inventory.shield--;
      this.activeBattle.shieldTurns += 2;
      audio.playShieldArm();
      void haptics.medium();
      this.showToast('鐵壁護盾啟動：免疫接下來 2 回合敵人反擊！');
      this.emitHud();
      return true;
    }

    return false;
  }

  private finishRoll(anim: RollAnim): void {
    const prevFaces = { ...this.faces };
    this.gridPos.copy(anim.targetGrid);
    this.ridingPlatform = anim.targetPlatform;
    if (!anim.targetPlatform) {
      this.lastSafeGrid.copy(anim.targetGrid);
    }
    this.faces = rollDiceFaces(this.faces, anim.dx, anim.dz);

    // Snap quaternion cleanly to orthogonal axes so zero drift accumulates
    const prevGrid = this.preBattleGrid.clone();
    const finalQuat = new THREE.Quaternion()
      .setFromAxisAngle(anim.axis, Math.PI / 2)
      .multiply(anim.startQuat);
    this.diceMesh.quaternion.copy(this.snapQuaternion(finalQuat));
    this.syncDiceToGrid();

    this.steps++;
    this.squashTimer = 0.14;
    audio.playDiceStep();
    void haptics.light();
    this.spawnBurst(
      new THREE.Vector3(this.diceGroup.position.x, this.diceGroup.position.y - DICE_HALF + 0.08, this.diceGroup.position.z),
      0xf2ebd9,
      6
    );

    const interrupted = this.checkTileInteractions(prevFaces, anim.startQuat);

    // If we genuinely moved off the previous tile (not recoiled/bounced back), shatter it if it was cracked
    if (
      !this.recoilAnim &&
      (Math.round(this.gridPos.x) !== Math.round(prevGrid.x) ||
        Math.round(this.gridPos.z) !== Math.round(prevGrid.z))
    ) {
      this.breakCrackedTileAt(Math.round(prevGrid.x), Math.round(prevGrid.z));
    }

    // Check if landed on an ice tile -> glide smoothly along (dx, dz) without rotating dice faces!
    if (
      !interrupted &&
      this.screen === 'playing' &&
      !this.activeBattle &&
      !this.recoilAnim &&
      !this.warpAnim &&
      !this.fallAnim &&
      !this.deathAnim
    ) {
      if (this.tryContinueIceSlide(anim.dx, anim.dz)) {
        this.emitHud();
        return;
      }
    }

    this.emitHud();

    // Consume buffered input if no battle, slide, recoil rebound, or modal interrupted
    if (
      this.bufferedDir &&
      this.screen === 'playing' &&
      !this.activeBattle &&
      !this.recoilAnim &&
      !this.slideAnim
    ) {
      const [bdx, bdz] = this.bufferedDir;
      this.bufferedDir = null;
      this.requestRoll(bdx, bdz);
    } else {
      this.bufferedDir = null;
    }
  }

  private finishSlide(anim: SlideAnim): void {
    const prevGrid = this.preBattleGrid.clone();
    this.gridPos.copy(anim.targetGrid);
    this.ridingPlatform = anim.targetPlatform;
    if (!anim.targetPlatform) {
      this.lastSafeGrid.copy(anim.targetGrid);
    }
    this.syncDiceToGrid();

    const interrupted = this.checkTileInteractions(this.faces, this.diceMesh.quaternion.clone());

    if (
      !this.recoilAnim &&
      (Math.round(this.gridPos.x) !== Math.round(prevGrid.x) ||
        Math.round(this.gridPos.z) !== Math.round(prevGrid.z))
    ) {
      this.breakCrackedTileAt(Math.round(prevGrid.x), Math.round(prevGrid.z));
    }

    if (
      !interrupted &&
      this.screen === 'playing' &&
      !this.activeBattle &&
      !this.recoilAnim &&
      !this.warpAnim &&
      !this.fallAnim &&
      !this.deathAnim
    ) {
      if (this.tryContinueIceSlide(anim.dx, anim.dz)) {
        this.emitHud();
        return;
      }
    }

    this.emitHud();

    if (
      this.bufferedDir &&
      this.screen === 'playing' &&
      !this.activeBattle &&
      !this.recoilAnim &&
      !this.slideAnim
    ) {
      const [bdx, bdz] = this.bufferedDir;
      this.bufferedDir = null;
      this.requestRoll(bdx, bdz);
    } else {
      this.bufferedDir = null;
    }
  }

  private tryContinueIceSlide(dx: number, dz: number): boolean {
    if (!this.world || this.ridingPlatform) return false;
    const gx = Math.round(this.gridPos.x);
    const gy = Math.round(this.gridPos.y);
    const gz = Math.round(this.gridPos.z);
    if (!this.world.iceTiles.has(tileKey(gx, gz))) return false;

    const nx = gx + dx;
    const nz = gz + dz;
    const nextKey = tileKey(nx, nz);

    // Check docked unlocked platform
    let targetPlatform: BuiltPlatform | null = null;
    for (const plat of this.world.platforms) {
      if (plat.locked) continue;
      const distXZ = Math.hypot(plat.currentGrid.x - nx, plat.currentGrid.z - nz);
      const distY = Math.abs(plat.currentGrid.y - gy);
      if (distXZ < 0.58 && distY < 0.45) {
        targetPlatform = plat;
        break;
      }
    }

    const tileY = this.world.walkableTiles.get(nextKey);
    const hitObstacle =
      (tileY !== undefined && Math.abs(tileY - gy) < 0.45 && this.world.blockedTiles.has(nextKey)) ||
      (tileY !== undefined && tileY > gy + 0.45);

    if (hitObstacle) {
      // Stop crisply against snow pine / ice crystal bumper!
      this.squashTimer = 0.14;
      audio.playDiceStep();
      void haptics.light();
      this.spawnBurst(
        this.diceGroup.position.clone().add(new THREE.Vector3(dx * 0.55, -0.35, dz * 0.55)),
        0xbaf2ff,
        8
      );
      return false;
    }

    if (targetPlatform || (tileY !== undefined && Math.abs(tileY - gy) < 0.45)) {
      const landingY = targetPlatform ? targetPlatform.currentGrid.y : (tileY ?? gy);
      this.preBattleGrid.set(gx, gy, gz);
      const startPos = this.diceGroup.position.clone();
      const endPos = new THREE.Vector3(nx * TILE_SIZE, landingY * TILE_SIZE + DICE_HALF, nz * TILE_SIZE);
      this.slideAnim = {
        startPos,
        endPos,
        targetGrid: new THREE.Vector3(nx, landingY, nz),
        targetPlatform,
        dx,
        dz,
        elapsed: 0,
        duration: 0.115,
      };
      audio.playIceSlide();
      this.spawnBurst(
        new THREE.Vector3(startPos.x, startPos.y - DICE_HALF + 0.1, startPos.z),
        0xc2f5ff,
        5
      );
      return true;
    }

    // Open abyss beyond ice edge -> slide right off the cliff!
    const axis = new THREE.Vector3(dz, 0, -dx).normalize();
    this.ridingPlatform = null;
    this.bufferedDir = null;
    this.fallAnim = {
      startPos: this.diceGroup.position.clone(),
      vel: new THREE.Vector3(dx * 4.4, 0.8, dz * 4.4),
      axis,
      startQuat: this.diceMesh.quaternion.clone(),
      elapsed: 0,
      tipDuration: 0.14,
      splashed: false,
    };
    audio.playFallWhoosh();
    void haptics.medium();
    return true;
  }

  private breakCrackedTileAt(gx: number, gz: number): void {
    if (!this.world) return;
    const k = tileKey(gx, gz);
    const ct = this.world.crackedTiles.get(k);
    if (!ct || ct.broken) return;
    ct.broken = true;
    ct.breakAnim = 0.001;
    this.world.walkableTiles.delete(k);
    audio.playTileCrack();
    void haptics.light();
    this.spawnBurst(
      new THREE.Vector3(ct.x * TILE_SIZE, ct.y * TILE_SIZE - 0.1, ct.z * TILE_SIZE),
      0xc4e4f5,
      14
    );
  }

  private checkTileInteractions(
    prevFaces?: DiceFaceState,
    prevQuat?: THREE.Quaternion
  ): boolean {
    if (!this.world || this.screen !== 'playing') return false;

    const gx = Math.round(this.gridPos.x);
    const gy = Math.round(this.gridPos.y);
    const gz = Math.round(this.gridPos.z);

    // Clear warp-pad anti-ping-pong guard once player leaves the pad they arrived on
    if (this.justWarpedToPadId) {
      const stillOnPad = this.world.warpPads.some(
        (p) =>
          p.def.id === this.justWarpedToPadId &&
          p.def.x === gx &&
          p.def.z === gz &&
          Math.abs(p.def.y - gy) < 0.5
      );
      if (!stillOnPad) {
        this.justWarpedToPadId = null;
      }
    }

    // 1. Chest interaction: rolls onto the chest and checks BOTH monster seal AND rolled-onto top face!
    // If either condition is unmet, bounces the dice back to the previous tile cleanly.
    for (const chest of this.world.chests) {
      if (
        !chest.opened &&
        chest.def.x === gx &&
        chest.def.z === gz &&
        Math.abs(chest.def.y - gy) < 0.5
      ) {
        const req = chest.def.requirement;
        const condText = req.op === '==' ? `= ${req.value}` : `≥ ${req.value}`;
        const rolledTop = this.faces.top;
        const faceOk = req.op === '==' ? rolledTop === req.value : rolledTop >= req.value;

        if (chest.locked || !faceOk) {
          chest.shakeTimer = 0.42;
          audio.playChestLocked();
          void haptics.medium();

          // Rebound back to previous tile and restore pre-roll face so dice never stays on a locked chest
          const safeBack = this.preBattleGrid.clone();
          this.lastSafeGrid.copy(safeBack);
          const curPos = this.diceGroup.position.clone();
          const destPos = new THREE.Vector3(
            safeBack.x * TILE_SIZE,
            safeBack.y * TILE_SIZE + DICE_HALF,
            safeBack.z * TILE_SIZE
          );
          if (prevFaces) {
            this.faces = { ...prevFaces };
          }
          const restoreQuat = prevQuat ? prevQuat.clone() : this.diceMesh.quaternion.clone();
          this.recoilAnim = {
            mode: 'knockback',
            startPos: curPos,
            endPos: destPos,
            targetGrid: safeBack,
            startQuat: this.diceMesh.quaternion.clone(),
            endQuat: this.snapQuaternion(restoreQuat),
            peakHeight: 1.55,
            elapsed: 0,
            duration: 0.3,
          };

          if (chest.locked) {
            this.showToast(
              `🔒 寶箱封印中！先擊敗【${chest.guardLabel}】（開箱條件：頂面 ${condText}）`
            );
          } else {
            this.showToast(`🎲 點數不符！翻過去為 ${rolledTop} 點，需要 ${condText}`);
          }
          return true;
        }

        // Both monster defeated AND rolled top face matches requirement -> Open chest!
        chest.opened = true;
        chest.badgeSprite.visible = false;
        chest.lockRing.visible = false;
        this.inventory[chest.def.item]++;
        audio.playChestOpen();
        void haptics.success();
        const label =
          chest.def.item === 'heal'
            ? `回復藥水 (+${POTION_HEAL} HP)`
            : chest.def.item === 'lucky6'
              ? '幸運六面 (必出 6 暴擊)'
              : '鐵壁護盾 (2 回合免傷)';
        this.showToast(`✨ 開啟寶箱！獲得【${label}】`);
        this.spawnBurst(
          chest.group.position.clone().add(new THREE.Vector3(0, 0.9, 0)),
          0xffd359,
          18
        );
        return true;
      }
    }

    // 2. Monster encounter (supports 1x1 and 2x2 Boss footprints) -> Start Battle!
    for (const mons of this.world.monsters) {
      const fp = mons.def.footprint ?? 1;
      const inFootprint =
        gx >= mons.def.x &&
        gx < mons.def.x + fp &&
        gz >= mons.def.z &&
        gz < mons.def.z + fp;
      if (!mons.defeated && inFootprint && Math.abs(mons.def.y - gy) < 0.5) {
        if (mons.sealed) {
          this.gridPos.copy(this.preBattleGrid);
          this.syncDiceToGrid();
          audio.playChestLocked();
          void haptics.medium();
          const rem = this.getRemainingGuardiansCount();
          this.showToast(`魔王結界尚未解除！請先擊敗下層守衛（剩餘 ${rem} 隻）`);
          return true;
        }
        this.startBattle(mons);
        return true;
      }
    }

    // 3. Portal exit (if unlocked) -> Beam-up teleport animation before victory modal!
    const [px, py, pz] = this.currentLevel.portal;
    if (this.world.portal.unlocked && px === gx && pz === gz && Math.abs(py - gy) < 0.5) {
      this.beginPortalWarpOut();
      return true;
    }

    // 4. Puzzle: Dice Rune Switches (match rolled top face -> raise hidden bridge!)
    for (const sw of this.world.runeSwitches) {
      if (
        !sw.activated &&
        sw.def.x === gx &&
        sw.def.z === gz &&
        Math.abs(sw.def.y - gy) < 0.5
      ) {
        const req = sw.def.requirement;
        const condText = req.op === '==' ? `= ${req.value}` : `≥ ${req.value}`;
        const faceOk =
          req.op === '==' ? this.faces.top === req.value : this.faces.top >= req.value;
        if (faceOk) {
          sw.activated = true;
          sw.padMat.color.setHex(0x22c55e);
          sw.padMat.emissive.setHex(0x16a34a);
          sw.ringMat.color.setHex(0x86efac);
          sw.ringMat.emissive.setHex(0x22c55e);
          sw.badgeSprite.visible = false;

          for (const b of this.world.bridges) {
            if (b.bridgeId === sw.def.bridgeId && !b.raised) {
              b.raised = true;
              b.group.visible = true;
              b.ghostGroup.visible = false;
              for (const t of b.tiles) {
                this.world.walkableTiles.set(t.key, t.y);
                if (t.style === 'ice') {
                  this.world.iceTiles.add(t.key);
                }
                this.spawnBurst(
                  new THREE.Vector3(t.x * TILE_SIZE, t.y * TILE_SIZE + 0.3, t.z * TILE_SIZE),
                  0xffd54f,
                  10
                );
              }
            }
          }

          audio.playPuzzleSolve();
          void haptics.success();
          this.spawnBurst(sw.group.position.clone().add(new THREE.Vector3(0, 0.6, 0)), 0x86efac, 20);
          this.showToast(`✨ 符文共鳴成功！【${sw.def.label ?? '隱藏神橋'}】已升起！`);
        } else {
          sw.pulseTimer = 0.55;
          audio.playChestLocked();
          void haptics.light();
          this.showToast(
            `🔮 符文點數不符：目前頂面 ${this.faces.top} 點，需要 ${condText} 才能升起${sw.def.label ?? '石橋'}`
          );
        }
      }
    }

    // 5. Puzzle: Red / Blue Polarity Toggle Switches
    for (const sw of this.world.toggleSwitches) {
      if (sw.def.x === gx && sw.def.z === gz && Math.abs(sw.def.y - gy) < 0.5) {
        const nextColor: 'red' | 'blue' = this.world.activeToggleColor === 'red' ? 'blue' : 'red';
        this.world.activeToggleColor = nextColor;
        const isBlue = nextColor === 'blue';

        for (const b of this.world.toggleBridges) {
          b.active = b.color === nextColor;
          b.ghostGroup.visible = !b.active;
          if (b.active) {
            b.group.visible = true;
            for (const t of b.tiles) {
              this.world.walkableTiles.set(t.key, t.y);
            }
          } else {
            for (const t of b.tiles) {
              this.world.walkableTiles.delete(t.key);
            }
          }
        }

        for (const ts of this.world.toggleSwitches) {
          ts.crystalMat.color.setHex(isBlue ? 0x56ccf2 : 0xff6b81);
          ts.crystalMat.emissive.setHex(isBlue ? 0x0284c7 : 0xe11d48);
          ts.ringMat.color.setHex(isBlue ? 0x7ce0ff : 0xff5c77);
          ts.ringMat.emissive.setHex(isBlue ? 0x0284c7 : 0xe11d48);
        }

        audio.playToggleSwitch(isBlue);
        void haptics.medium();
        this.spawnBurst(
          sw.group.position.clone().add(new THREE.Vector3(0, 0.8, 0)),
          isBlue ? 0x56ccf2 : 0xff6b81,
          18
        );
        this.showToast(
          isBlue ? '🔵 藍色星橋已實體化！（紅橋暫時消失）' : '🔴 紅色星橋已實體化！（藍橋暫時消失）'
        );
      }
    }

    // 6. Puzzle: Paired Warp Pads (preserve top dice face & quaternion!)
    for (const pad of this.world.warpPads) {
      if (
        pad.def.x === gx &&
        pad.def.z === gz &&
        Math.abs(pad.def.y - gy) < 0.5 &&
        pad.def.id !== this.justWarpedToPadId
      ) {
        const partner = this.world.warpPads.find(
          (p) => p.def.pairId === pad.def.pairId && p.def.id !== pad.def.id
        );
        if (partner) {
          const burstColor =
            pad.def.color === 'gold' ? 0xfbbf24 : pad.def.color === 'violet' ? 0xc084fc : 0x38bdf8;
          this.spawnBurst(pad.group.position.clone().add(new THREE.Vector3(0, 0.7, 0)), burstColor, 18);

          this.gridPos.set(partner.def.x, partner.def.y, partner.def.z);
          this.lastSafeGrid.copy(this.gridPos);
          this.preBattleGrid.copy(this.gridPos);
          this.syncDiceToGrid();
          this.squashTimer = 0.2;
          this.justWarpedToPadId = partner.def.id;

          this.spawnBurst(partner.group.position.clone().add(new THREE.Vector3(0, 0.7, 0)), burstColor, 22);
          audio.playWarpPad();
          void haptics.medium();
          this.showToast(`⚡ 傳送陣啟動！保留頂面 ${this.faces.top} 點瞬移`);
          return true;
        }
      }
    }

    return false;
  }

  private beginPortalWarpOut(): void {
    if (this.warpAnim) return;
    const basePos = this.diceGroup.position.clone();
    this.warpAnim = {
      mode: 'out',
      elapsed: 0,
      duration: 0.56,
      basePos,
      arrivedBurstDone: false,
    };
    this.warpBeamGroup.position.set(basePos.x, basePos.y - DICE_HALF, basePos.z);
    this.warpBeamGroup.visible = true;
    this.warpOuterMat.opacity = 0.52;
    this.warpCoreMat.opacity = 0.85;
    this.warpRingMat.opacity = 0.95;
    this.warpRingMesh.scale.setScalar(0.8);
    audio.playTeleportOut();
    void haptics.medium();
    this.spawnBurst(basePos.clone().add(new THREE.Vector3(0, 0.5, 0)), 0x7ce8ff, 20);
    this.spawnBurst(basePos.clone().add(new THREE.Vector3(0, 0.9, 0)), 0xffd359, 18);
  }

  private getRemainingGuardiansCount(): number {
    if (!this.world) return 0;
    return this.world.monsters.filter(
      (m) => !m.defeated && !m.def.sealedUntilGuardiansCleared
    ).length;
  }

  skipBossIntro(): void {
    if (!this.pendingBossBattle) return;
    this.completeBossIntro();
  }

  private completeBossIntro(): void {
    const pending = this.pendingBossBattle;
    if (!pending) return;
    this.pendingBossBattle = null;
    this.bossIntroTimer = 0;
    this.bossIntroTarget = null;
    this.onBossIntro?.(null);
    this.openBattleModal(
      pending.mons,
      pending.ambushDice,
      pending.isCritAmbush,
      pending.openingDamage
    );
  }

  private startBattle(mons: BuiltMonster): void {
    const ambushDice = this.faces.top;
    const isCritAmbush = ambushDice === 6;
    const openingDamage = isCritAmbush ? ambushDice + 3 : ambushDice;

    // Step hero die smoothly back to pre-battle tile while facing enemy
    this.gridPos.copy(this.preBattleGrid);
    this.syncDiceToGrid();

    // World Bosses trigger a dramatic theatrical intro cutscene before opening battle UI!
    if (mons.def.kind === 'boss') {
      this.pendingBossBattle = { mons, ambushDice, isCritAmbush, openingDamage };
      this.bossIntroTimer = 1.65;
      this.bossIntroTarget = mons.group.position.clone().add(new THREE.Vector3(0, 1.85, 0));
      this.camShakeTimer = 0.52;
      this.camShakeIntensity = 0.4;
      audio.playBossIntro();
      void haptics.heavy();
      const burstColor =
        mons.def.bossVariant === 'golem'
          ? 0x3be083
          : mons.def.bossVariant === 'seraph' || mons.def.bossVariant === 'frost_dragon'
            ? 0x7ce8ff
            : mons.def.bossVariant === 'sphinx'
              ? 0xfbbf24
              : mons.def.bossVariant === 'astral_king'
                ? 0xc084fc
                : 0xff5a2f;
      this.spawnBurst(mons.group.position.clone().add(new THREE.Vector3(0, 2.2, 0)), burstColor, 28);
      this.onBossIntro?.({
        name: mons.def.name,
        title: mons.def.bossTitle ?? '世界霸主 · 終極強敵',
        variant: mons.def.bossVariant ?? 'dragon',
        stageCode: this.currentLevel.stageCode,
        ambushDice,
        isCritAmbush,
        openingDamage,
      });
      this.emitHud();
      return;
    }

    audio.playBattleStart(false);
    void haptics.medium();
    this.openBattleModal(mons, ambushDice, isCritAmbush, openingDamage);
  }

  private openBattleModal(
    mons: BuiltMonster,
    ambushDice: number,
    isCritAmbush: boolean,
    openingDamage: number
  ): void {
    mons.hp = Math.max(0, mons.hp - openingDamage);
    mons.hitFlash = 0.3;

    if (mons.hp <= 0) {
      this.activeMonsterRef = mons;
      this.defeatActiveMonster();
      this.showToast(`先手 ${ambushDice} 點直接秒殺 ${mons.def.name}！`);
      return;
    }

    this.activeMonsterRef = mons;
    this.activeBattle = {
      monsterId: mons.def.id,
      name: mons.def.name,
      kind: mons.def.kind,
      bossVariant: mons.def.bossVariant,
      theme: this.currentLevel.theme,
      enemyHp: mons.hp,
      enemyMaxHp: mons.maxHp,
      enemyDamage: mons.def.damage,
      ambushDice,
      isCritAmbush,
      shieldTurns: 0,
      lucky6Armed: false,
      cursedNextRoll: this.cursedNextRoll,
      turnCount: 0,
      isRolling: false,
    };

    this.emitHud();
  }

  skipBossVictory(): void {
    if (!this.bossDefeatAnim) return;
    if (this.bossDefeatAnim.elapsed < 0.45) return;
    audio.playClick();
    this.finishBossDefeatCutscene();
  }

  private finishBossDefeatCutscene(): void {
    const anim = this.bossDefeatAnim;
    if (!anim || !this.world) return;
    this.bossDefeatAnim = null;
    anim.mons.group.visible = false;
    anim.mons.bodyMesh.position.set(0, 0, 0);
    anim.mons.bodyMesh.rotation.z = 0;
    this.onBossVictory?.(null);

    if (!this.world.portal.unlocked) {
      this.world.portal.unlocked = true;
      audio.playPortalUnlock();
      this.spawnBurst(
        this.world.portal.group.position.clone().add(new THREE.Vector3(0, 1.2, 0)),
        0xffd359,
        28
      );
    }
    this.showToast(`🏆 討伐 ${anim.mons.def.name} 成功！金色傳送門已開啟！`);
    this.emitHud();
  }

  private unlockEligibleChests(): number {
    if (!this.world) return 0;
    let unlockedCount = 0;
    for (const chest of this.world.chests) {
      if (!chest.locked || chest.opened) continue;
      const allGuardsDead = chest.guardMonsterIds.every((id) => {
        const m = this.world?.monsters.find((mon) => mon.def.id === id);
        return !m || m.defeated;
      });
      if (allGuardsDead) {
        unlockChestVisual(chest);
        unlockedCount++;
        this.spawnBurst(
          chest.group.position.clone().add(new THREE.Vector3(0, 0.9, 0)),
          0xffd359,
          20
        );
      }
    }
    return unlockedCount;
  }

  private defeatActiveMonster(): void {
    const mons = this.activeMonsterRef;
    if (!mons || !this.world) return;
    mons.defeated = true;

    this.activeBattle = null;
    this.activeMonsterRef = null;
    void haptics.success();

    // Unlock any chests guarded by this monster!
    const chestsUnlockedNow = this.unlockEligibleChests();

    // World Boss gets a full cinematic 3D collapse & victory celebration sequence!
    if (mons.def.kind === 'boss') {
      audio.playBossDefeat();
      void haptics.heavy();
      this.camShakeTimer = 0.9;
      this.camShakeIntensity = 0.52;
      const targetPos = mons.group.position.clone().add(new THREE.Vector3(0, 1.85, 0));
      this.bossDefeatAnim = {
        mons,
        targetPos,
        elapsed: 0,
        duration: 2.25,
        wave1Done: false,
        wave2Done: false,
        collapsed: false,
      };
      this.spawnBurst(targetPos, 0xffd359, 30);
      this.onBossVictory?.({
        name: mons.def.name,
        title: mons.def.bossTitle ?? '世界霸主 · 討伐成功',
        variant: mons.def.bossVariant ?? 'dragon',
        stageCode: this.currentLevel.stageCode,
      });
      this.emitHud();
      return;
    }

    mons.group.visible = false;
    audio.playEnemyDefeat();
    this.spawnBurst(mons.group.position.clone().add(new THREE.Vector3(0, 0.9, 0)), 0xff7b47, 22);

    // Check if clearing all guardians breaks sealed ferry/elevator & Boss barrier
    const remainingGuardians = this.getRemainingGuardiansCount();
    let justUnsealed = false;
    let unsealedBossName = '';
    if (remainingGuardians === 0) {
      for (const plat of this.world.platforms) {
        if (plat.locked) {
          plat.locked = false;
          plat.phaseTime = 0;
          const isElev = plat.def.kind === 'elevator';
          plat.deckMat.color.setHex(isElev ? 0x6dd5fa : 0xd49b54);
          plat.deckMat.emissive.setHex(isElev ? 0x1b6ea8 : 0x3b2209);
          plat.deckMat.emissiveIntensity = isElev ? 0.65 : 0.2;
          if (plat.lockBadge) plat.lockBadge.visible = false;
          this.spawnBurst(plat.group.position.clone().add(new THREE.Vector3(0, 0.8, 0)), 0x6dd5fa, 20);
          justUnsealed = true;
        }
      }
      for (const m of this.world.monsters) {
        if (m.sealed) {
          m.sealed = false;
          unsealedBossName = m.def.name;
          if (m.sealMesh) m.sealMesh.visible = false;
          this.spawnBurst(m.group.position.clone().add(new THREE.Vector3(0, 1.2, 0)), 0xffc857, 26);
          justUnsealed = true;
        }
      }
    }

    const chestNote = chestsUnlockedNow > 0 ? ' · 🔓 寶箱已解鎖！' : '';
    const remaining = this.world.monsters.filter((m) => !m.defeated).length;
    if (remaining === 0 && !this.world.portal.unlocked) {
      this.world.portal.unlocked = true;
      audio.playPortalUnlock();
      this.spawnBurst(this.world.portal.group.position.clone().add(new THREE.Vector3(0, 1.2, 0)), 0xffd359, 24);
      this.showToast(
        this.currentLevel.isTutorial
          ? '擊敗史萊姆！左側寶箱已解鎖，也可直接踏進金色傳送門！'
          : `全部守衛已擊倒！金色傳送門已開啟！${chestNote}`
      );
    } else if (justUnsealed) {
      audio.playBossUnseal();
      void haptics.heavy();
      this.showToast(`⚡ 封印解除！機關已啟動，討伐 ${unsealedBossName || '關底首領'}！${chestNote}`);
    } else if (remainingGuardians > 0 && this.world.monsters.some((m) => m.sealed)) {
      this.showToast(`擊敗 ${mons.def.name}！還剩 ${remainingGuardians} 位守衛${chestNote}`);
    } else {
      this.showToast(`擊敗 ${mons.def.name}！剩餘守衛：${remaining}${chestNote}`);
    }
  }

  private handlePlayerDeath(): void {
    if (this.deathAnim) return;
    audio.playPlayerDeath();
    void haptics.error();
    this.activeBattle = null;
    this.activeMonsterRef = null;
    this.rollAnim = null;
    this.bumpAnim = null;
    this.recoilAnim = null;
    this.bufferedDir = null;
    this.camShakeTimer = 0.52;
    this.camShakeIntensity = 0.48;
    this.hurtFlashTimer = 0.6;
    this.hurtFlashColor.setHex(0xff2b2b);

    this.deathAnim = {
      origin: this.diceGroup.position.clone(),
      elapsed: 0,
      shatterAt: 0.48,
      shattered: false,
      overlayShown: false,
    };
    this.emitHud();
  }

  dismissPlayerDeath(): void {
    if (!this.deathAnim) return;
    if (!this.deathAnim.overlayShown || this.deathAnim.elapsed < 0.72) return;
    audio.playClick();
    this.onPlayerDeath?.(null);
    this.completePlayerDeath();
  }

  private completePlayerDeath(): void {
    this.deathAnim = null;
    this.lives--;
    this.livesLostThisRun++;

    if (this.lives <= 0) {
      this.diceGroup.visible = false;
      this.diceShadow.visible = false;
      this.screen = 'gameover';
      audio.playGameOver();
      this.emitHud();
      return;
    }

    // Restart current stage cleanly while preserving remaining lives!
    this.loadLevel(this.currentLevel.id, 'playing', false, true, true);
  }

  private handleLevelClear(): void {
    if (!this.world) return;
    this.screen = 'victory';
    const maxId = LEVELS[LEVELS.length - 1].id;
    this.isFinalVictory = this.currentLevel.id === maxId;

    const allChests = this.world.chests.every((c) => c.opened);
    let stars = 1;
    if (this.livesLostThisRun === 0) stars++;
    if (allChests || this.steps <= this.currentLevel.parSteps) stars++;
    this.resultStars = stars;

    // Persist record & unlock next stage
    if (this.currentLevel.isTutorial) {
      this.saveData.tutorialDone = true;
    }
    const prev = this.saveData.records[this.currentLevel.id] ?? {
      cleared: false,
      stars: 0,
      bestSteps: null,
    };
    this.saveData.records[this.currentLevel.id] = {
      cleared: true,
      stars: Math.max(prev.stars, stars),
      bestSteps: prev.bestSteps === null ? this.steps : Math.min(prev.bestSteps, this.steps),
    };
    if (!this.currentLevel.isTutorial && this.currentLevel.id < maxId) {
      this.saveData.unlockedLevel = Math.max(this.saveData.unlockedLevel, this.currentLevel.id + 1);
    }
    persistSaveData(this.saveData);

    audio.playVictory();
    void haptics.success();
    this.spawnBurst(this.diceGroup.position.clone().add(new THREE.Vector3(0, 1, 0)), 0xffd359, 32);
    this.emitHud();
  }

  private buildTutorialStatus(chestsOpened: number, monstersDefeated: number): TutorialStatus | null {
    if (!this.currentLevel.isTutorial || this.screen !== 'playing') return null;

    const moveDone = this.steps >= 2;
    const cameraDone = this.tutorialCameraUsed;
    const chestDone = chestsOpened >= 1;
    const battleDone = monstersDefeated >= 1;

    const steps = [
      {
        done: moveDone,
        title: '步驟 1/4 · 翻滾前進',
        instruction: '單指滑動畫面（或點左下方向盤）翻滾 2 步，方向盤數字會預告翻過去後的頂面點數！',
      },
      {
        done: cameraDone,
        title: '步驟 2/4 · 視角旋轉與縮放',
        instruction: '雙指拖曳可旋轉角度、雙指捏合可縮放畫面（或點右上角 🎥 快速切換視角）',
      },
      {
        done: battleDone,
        title: '步驟 3/4 · 先手點數戰鬥',
        instruction: '撞擊右側史萊姆會直接用「頂面點數」造成先手傷害（6 點再觸發暴擊！）',
      },
      {
        done: chestDone,
        title: '步驟 4/4 · 解封與控骰開箱',
        instruction: '擊敗怪物解封後，翻出頂面 ≥ 4 翻上左側寶箱即可開啟（條件不符會彈回！）',
      },
    ];

    const idx = steps.findIndex((s) => !s.done);
    if (idx === -1) {
      return {
        active: true,
        stepIndex: 4,
        totalSteps: 4,
        title: '教學完成！',
        instruction: '踏進北側發光的金色傳送門，正式展開冒險吧！',
        completedAll: true,
      };
    }

    return {
      active: true,
      stepIndex: idx,
      totalSteps: 4,
      title: steps[idx].title,
      instruction: steps[idx].instruction,
      completedAll: false,
    };
  }

  private syncDiceToGrid(): void {
    this.diceGroup.position.set(
      this.gridPos.x * TILE_SIZE,
      this.gridPos.y * TILE_SIZE + DICE_HALF,
      this.gridPos.z * TILE_SIZE
    );
  }

  private snapQuaternion(q: THREE.Quaternion): THREE.Quaternion {
    const m = new THREE.Matrix4().makeRotationFromQuaternion(q);
    const e = m.elements;
    for (let i = 0; i < 16; i++) {
      if (i === 12 || i === 13 || i === 14) continue;
      e[i] = Math.abs(e[i]) > 0.5 ? Math.sign(e[i]) : 0;
    }
    e[15] = 1;
    return new THREE.Quaternion().setFromRotationMatrix(m);
  }

  private spawnBurst(origin: THREE.Vector3, color: number, count: number): void {
    const mat = new THREE.MeshStandardMaterial({
      color,
      emissive: color,
      emissiveIntensity: 0.35,
      roughness: 0.4,
    });
    for (let i = 0; i < count; i++) {
      const mesh = new THREE.Mesh(this.particleGeo, mat);
      mesh.position.copy(origin);
      const angle = Math.random() * Math.PI * 2;
      const spd = 1.4 + Math.random() * 2.8;
      const vel = new THREE.Vector3(
        Math.cos(angle) * spd,
        2.2 + Math.random() * 3.2,
        Math.sin(angle) * spd
      );
      this.scene.add(mesh);
      this.particles.push({ mesh, vel, life: 0, maxLife: 0.45 + Math.random() * 0.3 });
    }
  }

  private clearParticles(): void {
    for (const p of this.particles) {
      this.scene.remove(p.mesh);
    }
    this.particles = [];
  }

  private showToast(msg: string): void {
    this.toastText = msg;
    if (this.toastTimeout !== null) {
      window.clearTimeout(this.toastTimeout);
    }
    this.toastTimeout = window.setTimeout(() => {
      this.toastText = null;
      this.emitHud();
    }, 2800);
    this.emitHud();
  }

  private emitHud(): void {
    const monstersTotal = this.world ? this.world.monsters.length : 0;
    const monstersDefeated = this.world ? this.world.monsters.filter((m) => m.defeated).length : 0;
    const guardians = this.world
      ? this.world.monsters.filter((m) => !m.def.sealedUntilGuardiansCleared)
      : [];
    const guardiansTotal = guardians.length;
    const guardiansDefeated = guardians.filter((m) => m.defeated).length;
    const sealedBosses = this.world
      ? this.world.monsters.filter((m) => m.def.sealedUntilGuardiansCleared)
      : [];
    const hasSealedBoss = sealedBosses.length > 0;
    const bossSealBroken = hasSealedBoss && sealedBosses.every((m) => !m.sealed);
    const bossName = sealedBosses[0]?.def.name.replace(/\s*BOSS$/i, '') ?? null;

    const nextDef = LEVELS.find((l) => l.id === this.currentLevel.id + 1);
    const nextIsSameWorld = Boolean(
      nextDef && !this.currentLevel.isTutorial && nextDef.world === this.currentLevel.world
    );

    const chestsTotal = this.world ? this.world.chests.length : 0;
    const chestsOpened = this.world ? this.world.chests.filter((c) => c.opened).length : 0;

    this.onHudChange({
      screen: this.screen,
      levelId: this.currentLevel.id,
      worldId: this.currentLevel.world,
      stageCode: this.currentLevel.stageCode,
      levelName: this.currentLevel.name,
      isTutorial: Boolean(this.currentLevel.isTutorial),
      nextIsSameWorld,
      hp: this.hp,
      maxHp: MAX_HP,
      lives: this.lives,
      maxLives: MAX_LIVES,
      steps: this.steps,
      monstersDefeated,
      monstersTotal,
      guardiansDefeated,
      guardiansTotal,
      hasSealedBoss,
      bossSealBroken,
      bossName,
      chestsOpened,
      chestsTotal,
      portalUnlocked: this.world?.portal.unlocked ?? false,
      cursedNextRoll: this.cursedNextRoll,
      faces: { ...this.faces },
      rollPreviews: this.getScreenRollPreviews(),
      inventory: { ...this.inventory },
      battle: this.activeBattle ? { ...this.activeBattle } : null,
      tutorial: this.buildTutorialStatus(chestsOpened, monstersDefeated),
      toast: this.toastText,
      resultStars: this.resultStars,
      isFinalVictory: this.isFinalVictory,
    });
  }

  private loop = (now: number): void => {
    this.rafId = requestAnimationFrame(this.loop);
    const dt = Math.min(0.05, (now - this.lastFrame) / 1000);
    this.lastFrame = now;

    if (this.screen !== 'paused') {
      this.time += dt;
      this.updateWorld(dt);
      this.updateDice(dt);
      this.updateParticles(dt);
    }
    this.updateCamera(dt);
    this.renderer.render(this.scene, this.camera);
  };

  private updateWorld(dt: number): void {
    if (!this.world) return;

    // 1. Animate calm low-poly ocean waves
    const pos = this.world.water.geometry.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      const vx = pos.getX(i);
      const vz = pos.getZ(i);
      const wave =
        Math.sin(vx * 0.14 + this.time * 1.4) * 0.24 +
        Math.cos(vz * 0.16 + this.time * 1.1) * 0.2;
      pos.setY(i, this.world.waterBaseY[i] + wave);
    }
    pos.needsUpdate = true;

    // 2. Drifting sky clouds along distant outer-ring orbits (never obstruct view)
    for (let i = 0; i < this.world.clouds.length; i++) {
      const c = this.world.clouds[i];
      const u = c.userData as {
        angle?: number;
        radius?: number;
        baseY?: number;
        angularSpeed?: number;
      };
      if (u.radius !== undefined && u.angle !== undefined && u.angularSpeed !== undefined) {
        u.angle += dt * u.angularSpeed;
        c.position.x = Math.cos(u.angle) * u.radius;
        c.position.z = Math.sin(u.angle) * u.radius;
        c.position.y = (u.baseY ?? 0) + Math.sin(this.time * 0.6 + i) * 0.35;
        c.rotation.y = -u.angle;
      }
    }

    // 3. Moving platforms & elevators (smooth dwell at endpoints; stay stationary while locked)
    for (const plat of this.world.platforms) {
      if (plat.locked) {
        plat.deckMat.emissiveIntensity = 0.45 + Math.sin(this.time * 3.5) * 0.2;
        if (plat.lockBadge) {
          plat.lockBadge.position.y = 1.32 + Math.sin(this.time * 2.8) * 0.1;
        }
        continue;
      }

      plat.phaseTime += dt;
      const moveDur = Math.max(1.2, (plat.def.period - plat.def.pauseAtEnds * 2) / 2);
      const cycle = plat.def.pauseAtEnds * 2 + moveDur * 2;
      const t = plat.phaseTime % cycle;

      let alpha = 0;
      if (t < plat.def.pauseAtEnds) {
        alpha = 0;
        plat.atEndA = true;
        plat.atEndB = false;
      } else if (t < plat.def.pauseAtEnds + moveDur) {
        const u = (t - plat.def.pauseAtEnds) / moveDur;
        alpha = u * u * (3 - 2 * u); // smoothstep
        plat.atEndA = false;
        plat.atEndB = false;
      } else if (t < plat.def.pauseAtEnds * 2 + moveDur) {
        alpha = 1;
        plat.atEndA = false;
        plat.atEndB = true;
      } else {
        const u = (t - (plat.def.pauseAtEnds * 2 + moveDur)) / moveDur;
        alpha = 1 - u * u * (3 - 2 * u);
        plat.atEndA = false;
        plat.atEndB = false;
      }

      const fx = plat.def.from[0];
      const fy = plat.def.from[1];
      const fz = plat.def.from[2];
      const tx = plat.def.to[0];
      const ty = plat.def.to[1];
      const tz = plat.def.to[2];

      plat.currentGrid.set(
        fx + (tx - fx) * alpha,
        fy + (ty - fy) * alpha,
        fz + (tz - fz) * alpha
      );
      plat.group.position.set(
        plat.currentGrid.x * TILE_SIZE,
        plat.currentGrid.y * TILE_SIZE,
        plat.currentGrid.z * TILE_SIZE
      );
    }

    // 3b. Boss intro cutscene timer
    if (this.pendingBossBattle && this.bossIntroTimer > 0) {
      this.bossIntroTimer -= dt;
      if (this.bossIntroTimer <= 0) {
        this.completeBossIntro();
      }
    }

    // 3b2. World Boss theatrical 3D defeat collapse & golden supernova finale
    if (this.bossDefeatAnim) {
      const b = this.bossDefeatAnim;
      b.elapsed += dt;
      const t = Math.min(1, b.elapsed / b.duration);
      const baseScale = (b.mons.def.footprint ?? 1) >= 2 ? 1.85 : 1;
      const variantColor =
        b.mons.def.bossVariant === 'golem'
          ? 0x3be083
          : b.mons.def.bossVariant === 'seraph' || b.mons.def.bossVariant === 'frost_dragon'
            ? 0x7ce8ff
            : b.mons.def.bossVariant === 'sphinx'
              ? 0xfbbf24
              : b.mons.def.bossVariant === 'astral_king'
                ? 0xc084fc
                : 0xff5a2f;

      if (t < 0.52) {
        // Violent quake, wobble, spinning collapse & staggered explosion bursts
        const u = t / 0.52;
        b.mons.bodyMesh.position.x = Math.sin(this.time * 58) * (0.22 + u * 0.28);
        b.mons.bodyMesh.position.z = Math.cos(this.time * 52) * (0.18 + u * 0.24);
        b.mons.bodyMesh.position.y = Math.max(-0.5, -u * 0.45);
        b.mons.bodyMesh.rotation.z = u * 0.42 * Math.sin(this.time * 18);
        b.mons.bodyMesh.rotation.y += dt * (4 + u * 10);
        const shrink = Math.max(0.15, 1 - u * u * 0.78);
        b.mons.bodyMesh.scale.setScalar(baseScale * shrink);

        if (!b.wave1Done && t >= 0.16) {
          b.wave1Done = true;
          this.camShakeTimer = 0.42;
          this.camShakeIntensity = 0.52;
          void haptics.heavy();
          this.spawnBurst(b.targetPos.clone().add(new THREE.Vector3(-0.9, 0.5, 0.6)), variantColor, 26);
          this.spawnBurst(b.targetPos.clone().add(new THREE.Vector3(0.9, 0.3, -0.5)), 0xffd359, 22);
        }
        if (!b.wave2Done && t >= 0.34) {
          b.wave2Done = true;
          this.camShakeTimer = 0.48;
          this.camShakeIntensity = 0.6;
          void haptics.heavy();
          this.spawnBurst(b.targetPos.clone().add(new THREE.Vector3(0.7, 0.8, 0.8)), 0xff7b47, 28);
          this.spawnBurst(b.targetPos.clone().add(new THREE.Vector3(-0.8, 0.2, -0.7)), 0xffffff, 24);
        }
      } else if (!b.collapsed) {
        // Final supernova vanish + instant golden portal unlock!
        b.collapsed = true;
        b.mons.group.visible = false;
        b.mons.bodyMesh.position.set(0, 0, 0);
        b.mons.bodyMesh.rotation.z = 0;
        b.mons.bodyMesh.scale.setScalar(baseScale);
        this.camShakeTimer = 0.55;
        this.camShakeIntensity = 0.68;
        void haptics.heavy();
        this.spawnBurst(b.targetPos, 0xffd359, 44);
        this.spawnBurst(b.targetPos.clone().add(new THREE.Vector3(0, 0.6, 0)), variantColor, 34);
        this.spawnBurst(b.targetPos.clone().add(new THREE.Vector3(0, 1.1, 0)), 0xffffff, 26);

        if (this.world && !this.world.portal.unlocked) {
          this.world.portal.unlocked = true;
          audio.playPortalUnlock();
          this.spawnBurst(
            this.world.portal.group.position.clone().add(new THREE.Vector3(0, 1.2, 0)),
            0xffd359,
            30
          );
        }
      }
      // Stay on the Boss victory screen until the player taps to continue!
    }

    // 3c. 3D Teleport beam-up (portal exit) & beam-down materialize (stage arrival / respawn)
    // Uses strictly uniform diceGroup scaling so rotated dice & 3D fur/glass skins never deform or clip!
    if (this.warpAnim) {
      const w = this.warpAnim;
      w.elapsed += dt;
      const t = Math.min(1, w.elapsed / w.duration);

      if (w.mode === 'out') {
        // Brief charge hover (0..0.22), then crisp uniform shrink + spin upward into the light pillar
        let scale = 1;
        let rise = 0;
        if (t < 0.22) {
          const u = t / 0.22;
          scale = 1 + Math.sin(u * Math.PI * 0.5) * 0.08;
          rise = u * 0.45;
        } else {
          const u = (t - 0.22) / 0.78;
          const easeIn = u * u;
          scale = Math.max(0.01, 1.08 * (1 - easeIn));
          rise = 0.45 + easeIn * 4.2;
        }
        const spin = t * t * Math.PI * 4.5;
        this.diceGroup.position.set(w.basePos.x, w.basePos.y + rise, w.basePos.z);
        this.diceGroup.rotation.y = spin;
        this.diceGroup.scale.setScalar(scale);
        this.diceShadow.scale.setScalar(Math.max(0.05, 1 - t));

        const beamFade = t < 0.72 ? 1 : (1 - t) / 0.28;
        this.warpOuterMat.opacity = 0.54 * beamFade;
        this.warpCoreMat.opacity = 0.86 * beamFade;
        this.warpRingMat.opacity = 0.9 * (1 - t);
        this.warpRingMesh.scale.setScalar(0.8 + t * 1.4);

        if (t >= 1) {
          this.warpAnim = null;
          this.warpBeamGroup.visible = false;
          this.diceGroup.visible = false;
          this.diceShadow.visible = false;
          this.diceGroup.rotation.y = 0;
          this.diceGroup.scale.set(1, 1, 1);
          this.handleLevelClear();
        }
      } else {
        // Clean uniform materialize descent onto target tile (zero non-uniform distortion)
        if (t < 0.65) {
          const u = t / 0.65;
          const easeOut = 1 - Math.pow(1 - u, 3);
          const height = (1 - easeOut) * 3.8;
          const uniformScale = Math.max(0.02, easeOut);
          this.diceGroup.position.set(w.basePos.x, w.basePos.y + height, w.basePos.z);
          this.diceGroup.rotation.y = (1 - easeOut) * Math.PI * 3.0;
          this.diceGroup.scale.setScalar(uniformScale);
          this.diceShadow.scale.setScalar(0.2 + easeOut * 0.8);

          this.warpOuterMat.opacity = 0.52 * (1 - u * 0.35);
          this.warpCoreMat.opacity = 0.85 * (1 - u * 0.45);
          this.warpRingMat.opacity = 0.9 * (1 - u * 0.2);
          this.warpRingMesh.scale.setScalar(1.3 - u * 0.3);
        } else {
          if (!w.arrivedBurstDone) {
            w.arrivedBurstDone = true;
            audio.playTeleportArrive();
            void haptics.medium();
            this.spawnBurst(w.basePos.clone().add(new THREE.Vector3(0, 0.25, 0)), 0x7ce8ff, 18);
            this.spawnBurst(w.basePos.clone().add(new THREE.Vector3(0, 0.45, 0)), 0xffd359, 14);
          }
          const u = (t - 0.65) / 0.35;
          // Gentle world-space elastic settle without deforming faces or clipping fur shells
          const bounce = Math.sin(u * Math.PI) * (1 - u * 0.55);
          const sxz = 1 + bounce * 0.09;
          const sy = 1 - bounce * 0.1;
          this.diceGroup.position.copy(w.basePos);
          this.diceGroup.rotation.y = 0;
          this.diceGroup.scale.set(sxz, sy, sxz);
          this.diceShadow.scale.setScalar(1);

          const fade = 1 - u;
          this.warpOuterMat.opacity = 0.34 * fade;
          this.warpCoreMat.opacity = 0.48 * fade;
          this.warpRingMat.opacity = 0.72 * fade;
          this.warpRingMesh.scale.setScalar(1.0 + u * 1.15);
        }

        if (t >= 1) {
          this.warpAnim = null;
          this.warpBeamGroup.visible = false;
          this.diceGroup.position.copy(w.basePos);
          this.diceGroup.rotation.y = 0;
          this.diceGroup.scale.set(1, 1, 1);
          this.diceShadow.scale.setScalar(1);
        }
      }
    }

    // 4. Monsters idle animation, Boss seal rotation & hit flash
    for (let i = 0; i < this.world.monsters.length; i++) {
      const m = this.world.monsters[i];
      if (m.defeated) continue;
      const baseScale = (m.def.footprint ?? 1) >= 2 ? 1.85 : 1;
      const bob = Math.sin(this.time * 3.1 + i * 1.4) * (baseScale > 1 ? 0.16 : 0.12);
      m.bodyMesh.position.y = bob;
      m.bodyMesh.rotation.y = Math.sin(this.time * 1.2 + i) * 0.35;
      if (m.sealed && m.sealMesh) {
        m.sealMesh.children[0].rotation.y += dt * 0.55;
        m.sealMesh.children[1].rotation.y -= dt * 0.75;
      }
      if (m.hitFlash > 0) {
        m.hitFlash = Math.max(0, m.hitFlash - dt);
        const s = 1 + Math.sin(m.hitFlash * 40) * 0.12;
        m.bodyMesh.scale.set(s * baseScale, (2 - s) * baseScale, s * baseScale);
      } else {
        m.bodyMesh.scale.setScalar(baseScale);
      }
    }

    // 5. Chests idle gem/badge/lockRing float, locked shake & lid opening animation
    for (const chest of this.world.chests) {
      if (chest.opened) {
        chest.openAnim = Math.min(1, chest.openAnim + dt * 4.5);
        chest.lidPivot.rotation.x = -chest.openAnim * 1.65;
        chest.gemMesh.visible = false;
        chest.lockRing.visible = false;
        chest.badgeSprite.visible = false;
        chest.group.rotation.z = 0;
      } else {
        chest.gemMesh.position.y = 1.12 + Math.sin(this.time * 3.2) * 0.12;
        chest.gemMesh.rotation.y += dt * 1.8;
        chest.badgeSprite.position.y = 1.88 + Math.sin(this.time * 2.6) * 0.08;
        if (chest.locked) {
          chest.lockRing.rotation.z += dt * 1.3;
          const pulse = 1 + Math.sin(this.time * 4.2) * 0.06;
          chest.lockRing.scale.setScalar(pulse);
        }
        if (chest.shakeTimer > 0) {
          chest.shakeTimer = Math.max(0, chest.shakeTimer - dt);
          chest.group.rotation.z = Math.sin(chest.shakeTimer * 48) * 0.16;
        } else {
          chest.group.rotation.z = 0;
        }
      }
    }

    // 5b. Puzzle elements: cracked tiles crumble, hidden & toggle bridges glide, switches & warp pads animate
    for (const ct of this.world.crackedTiles.values()) {
      if (ct.broken && ct.mesh.visible) {
        ct.breakAnim += dt;
        ct.mesh.position.y -= dt * (4.5 + ct.breakAnim * 18);
        ct.mesh.rotation.x += dt * 3.8;
        ct.mesh.rotation.z += dt * 2.6;
        if (ct.mesh.position.y < -6) {
          ct.mesh.visible = false;
        }
      }
    }
    for (const b of this.world.bridges) {
      if (b.raised && b.anim < 1) {
        b.anim = Math.min(1, b.anim + dt * 2.8);
        const ease = 1 - Math.pow(1 - b.anim, 3);
        b.group.position.y = b.baseY - (1 - ease) * 2.6;
      }
    }
    for (const b of this.world.toggleBridges) {
      const target = b.active ? 1 : 0;
      if (Math.abs(b.anim - target) > 0.001) {
        b.anim += (target - b.anim) * Math.min(1, dt * 11);
        b.group.position.y = b.baseY - (1 - b.anim) * 1.4;
        if (!b.active && b.anim < 0.06) {
          b.anim = 0;
          b.group.visible = false;
        }
      }
    }
    for (const sw of this.world.runeSwitches) {
      if (!sw.activated) {
        sw.badgeSprite.position.y = 1.55 + Math.sin(this.time * 2.8 + sw.def.x) * 0.08;
        if (sw.pulseTimer > 0) {
          sw.pulseTimer = Math.max(0, sw.pulseTimer - dt);
          sw.ringMat.color.setHex(0xff6b35);
          sw.ringMat.emissive.setHex(0xea580c);
          sw.ringMat.emissiveIntensity = 1.6 + Math.sin(this.time * 36) * 0.4;
        } else {
          sw.ringMat.color.setHex(0xffe066);
          sw.ringMat.emissive.setHex(0xf59e0b);
          sw.ringMat.emissiveIntensity = 0.95 + Math.sin(this.time * 3.5) * 0.25;
        }
      }
    }
    for (const pad of this.world.warpPads) {
      pad.ringOuter.rotation.z += dt * 1.4;
      pad.ringInner.rotation.z -= dt * 2.3;
      const beamScale = 1 + Math.sin(this.time * 4.2 + pad.def.x) * 0.07;
      pad.beam.scale.set(beamScale, 1, beamScale);
    }
    for (const ts of this.world.toggleSwitches) {
      ts.crystal.rotation.y += dt * 2.2;
      ts.crystal.position.y = 0.86 + Math.sin(this.time * 3.6 + ts.def.x) * 0.1;
    }

    // 6. Rhythmic 3-phase traps (Safe -> Warning Telegraph -> Active Hazard)
    if (this.trapCooldown > 0) {
      this.trapCooldown = Math.max(0, this.trapCooldown - dt);
    }
    for (const trap of this.world.traps) {
      const cycle = ((this.time + (trap.def.phase ?? 0)) % trap.def.period) / trap.def.period;
      const warning = cycle >= 0.42 && cycle < 0.58;
      const active = cycle >= 0.58;
      trap.warning = warning;
      trap.active = active;

      if (trap.triggerAnim > 0) {
        trap.triggerAnim = Math.max(0, trap.triggerAnim - dt * 2.4);
      }
      const trig = trap.triggerAnim;

      if (trap.def.kind === 'spike') {
        const targetY = active ? 0.08 + trig * 0.28 : warning ? -0.26 : -0.58;
        trap.mechanism.position.y += (targetY - trap.mechanism.position.y) * Math.min(1, dt * 18);
        if (warning) {
          trap.mechanism.position.x = Math.sin(this.time * 55) * 0.05;
          trap.ringMat.color.setHex(0xfbbf24);
          trap.ringMat.emissive.setHex(0xf59e0b);
          trap.ringMat.emissiveIntensity = 0.9 + Math.sin(this.time * 24) * 0.35;
        } else if (active) {
          trap.mechanism.position.x = 0;
          trap.mechanism.rotation.y += dt * (5.2 + trig * 10);
          trap.ringMat.color.setHex(0xff4c3b);
          trap.ringMat.emissive.setHex(0xd9261c);
          trap.ringMat.emissiveIntensity = 1.35 + trig * 0.9;
        } else {
          trap.mechanism.position.x = 0;
          trap.ringMat.color.setHex(0x64748b);
          trap.ringMat.emissive.setHex(0x1e293b);
          trap.ringMat.emissiveIntensity = 0.2;
        }
      } else if (trap.def.kind === 'flame') {
        const flicker = 0.9 + Math.sin(this.time * 28 + trap.def.x) * 0.16;
        const targetScale = active ? (1.05 + trig * 0.45) * flicker : warning ? 0.28 * flicker : 0.01;
        trap.mechanism.scale.y += (targetScale - trap.mechanism.scale.y) * Math.min(1, dt * 16);
        const xz = active ? 1.0 + Math.sin(this.time * 22) * 0.08 + trig * 0.25 : warning ? 0.55 : 0.01;
        trap.mechanism.scale.x = xz;
        trap.mechanism.scale.z = xz;
        trap.mechanism.visible = trap.mechanism.scale.y > 0.04;
        if (trap.secondary) {
          trap.secondary.rotation.y += dt * (active ? 6.5 : 2.2);
        }
        if (warning) {
          trap.ringMat.color.setHex(0xfbbf24);
          trap.ringMat.emissive.setHex(0xf97316);
          trap.ringMat.emissiveIntensity = 1.1 + Math.sin(this.time * 26) * 0.4;
        } else if (active) {
          trap.ringMat.color.setHex(0xff7b29);
          trap.ringMat.emissive.setHex(0xff3d00);
          trap.ringMat.emissiveIntensity = 1.6 + trig * 0.9;
        } else {
          trap.ringMat.color.setHex(0x57534e);
          trap.ringMat.emissive.setHex(0x431407);
          trap.ringMat.emissiveIntensity = 0.25;
        }
      } else if (trap.def.kind === 'spring') {
        const bounceBoost = trig > 0 ? Math.sin(trig * Math.PI * 3) * trig * 0.9 : 0;
        const targetY = (active ? 0.24 : warning ? 0.1 : 0.0) + Math.max(0, bounceBoost);
        trap.mechanism.position.y += (targetY - trap.mechanism.position.y) * Math.min(1, dt * 20);
        if (trap.secondary) {
          const coilStretch = 0.5 + trap.mechanism.position.y * 2.2;
          trap.secondary.scale.set(1, Math.max(0.45, coilStretch), 1);
        }
        if (warning) {
          trap.mechanism.position.x = Math.sin(this.time * 52) * 0.06;
          trap.ringMat.color.setHex(0xfde047);
          trap.ringMat.emissive.setHex(0xf59e0b);
          trap.ringMat.emissiveIntensity = 1.0 + Math.sin(this.time * 24) * 0.35;
        } else if (active) {
          trap.mechanism.position.x = 0;
          trap.mechanism.rotation.y += dt * 1.8;
          trap.ringMat.color.setHex(0xff9f1c);
          trap.ringMat.emissive.setHex(0xea580c);
          trap.ringMat.emissiveIntensity = 1.35 + trig * 0.9;
        } else {
          trap.mechanism.position.x = 0;
          trap.ringMat.color.setHex(0x64748b);
          trap.ringMat.emissive.setHex(0x1e293b);
          trap.ringMat.emissiveIntensity = 0.2;
        }
      } else {
        // Curse rune trap
        const targetScale = active ? 1.05 + trig * 0.4 : warning ? 0.38 : 0.01;
        trap.mechanism.scale.y += (targetScale - trap.mechanism.scale.y) * Math.min(1, dt * 14);
        trap.mechanism.visible = trap.mechanism.scale.y > 0.04;
        trap.mechanism.rotation.y += dt * (active ? 3.8 : 1.5);
        if (trap.secondary) {
          trap.secondary.rotation.y -= dt * (active ? 4.2 : warning ? 2.8 : 0.6);
        }
        if (warning) {
          trap.ringMat.color.setHex(0xe879f9);
          trap.ringMat.emissive.setHex(0xc026d3);
          trap.ringMat.emissiveIntensity = 1.0 + Math.sin(this.time * 22) * 0.35;
        } else if (active) {
          trap.ringMat.color.setHex(0xc084fc);
          trap.ringMat.emissive.setHex(0x9333ea);
          trap.ringMat.emissiveIntensity = 1.55 + trig * 0.9;
        } else {
          trap.ringMat.color.setHex(0x5b4b7a);
          trap.ringMat.emissive.setHex(0x2e1065);
          trap.ringMat.emissiveIntensity = 0.25;
        }
      }

      // Trigger trap when standing on active tile
      if (
        active &&
        this.screen === 'playing' &&
        !this.activeBattle &&
        !this.rollAnim &&
        !this.recoilAnim &&
        !this.fallAnim &&
        !this.deathAnim &&
        !this.bossDefeatAnim &&
        !this.warpAnim &&
        this.trapCooldown <= 0 &&
        Math.round(this.gridPos.x) === trap.def.x &&
        Math.round(this.gridPos.z) === trap.def.z &&
        Math.abs(this.gridPos.y - trap.def.y) < 0.5
      ) {
        this.triggerTrapHit(trap);
      }
    }

    // 7. Exit portal animation
    const portal = this.world.portal;
    portal.ringOuter.rotation.z += dt * (portal.unlocked ? 1.6 : 0.25);
    portal.ringInner.rotation.z -= dt * (portal.unlocked ? 2.4 : 0.35);
    if (portal.unlocked) {
      portal.ringMat.color.setHex(0xffd359);
      portal.ringMat.emissive.setHex(0xffa600);
      portal.ringMat.emissiveIntensity = 1.2 + Math.sin(this.time * 4.5) * 0.35;
      portal.beamMat.opacity = 0.24 + Math.sin(this.time * 4) * 0.08;
    } else {
      portal.ringMat.color.setHex(0x6f7f96);
      portal.ringMat.emissive.setHex(0x2a364a);
      portal.ringMat.emissiveIntensity = 0.4;
      portal.beamMat.opacity = 0;
    }
  }

  private triggerTrapHit(trap: BuiltTrap): void {
    trap.triggerAnim = 1.0;
    this.trapCooldown = 1.55;
    this.bufferedDir = null;
    if (trap.def.kind !== 'curse') {
      this.hp = Math.max(0, this.hp - trap.def.damage);
    }
    this.camShakeTimer = 0.34;
    this.camShakeIntensity = trap.def.kind === 'flame' ? 0.58 : 0.44;
    void haptics.heavy();

    const curPos = this.diceGroup.position.clone();
    const curQuat = this.diceMesh.quaternion.clone();

    if (trap.def.kind === 'spike') {
      audio.playTrapSpike();
      this.hurtFlashTimer = 0.48;
      this.hurtFlashColor.setHex(0xff3b2f);
      this.spawnBurst(curPos, 0xff4c3b, 20);
      this.recoilAnim = {
        mode: 'hop',
        startPos: curPos,
        endPos: curPos.clone(),
        targetGrid: this.gridPos.clone(),
        startQuat: curQuat,
        endQuat: curQuat.clone(),
        peakHeight: 1.75,
        elapsed: 0,
        duration: 0.38,
      };
      this.onTrapHit?.({
        kind: 'spike',
        title: `💥 地刺 -${trap.def.damage} HP`,
        subtitle: '注意橘黃預告閃光再前進！',
        tone: 'red',
      });
    } else if (trap.def.kind === 'flame') {
      audio.playTrapFlame();
      this.hurtFlashTimer = 0.52;
      this.hurtFlashColor.setHex(0xff6a1a);
      this.spawnBurst(curPos, 0xff8c1a, 26);
      this.recoilAnim = {
        mode: 'hop',
        startPos: curPos,
        endPos: curPos.clone(),
        targetGrid: this.gridPos.clone(),
        startQuat: curQuat,
        endQuat: curQuat.clone(),
        peakHeight: 2.0,
        elapsed: 0,
        duration: 0.42,
      };
      this.onTrapHit?.({
        kind: 'flame',
        title: `🔥 烈焰 -${trap.def.damage} HP`,
        subtitle: '等火柱熄滅後再通過！',
        tone: 'orange',
      });
    } else if (trap.def.kind === 'spring') {
      audio.playTrapSpring();
      this.hurtFlashTimer = 0.42;
      this.hurtFlashColor.setHex(0xf59e0b);
      this.spawnBurst(curPos, 0xffc845, 20);
      const safeBack = this.preBattleGrid.clone();
      const destPos = new THREE.Vector3(
        safeBack.x * TILE_SIZE,
        safeBack.y * TILE_SIZE + DICE_HALF,
        safeBack.z * TILE_SIZE
      );
      this.recoilAnim = {
        mode: 'knockback',
        startPos: curPos,
        endPos: destPos,
        targetGrid: safeBack,
        startQuat: curQuat,
        endQuat: curQuat.clone(),
        peakHeight: 2.8,
        elapsed: 0,
        duration: 0.46,
      };
      this.onTrapHit?.({
        kind: 'spring',
        title: `🌀 彈簧彈飛 -${trap.def.damage} HP`,
        subtitle: '被彈回上一格了！',
        tone: 'orange',
      });
    } else {
      // Curse trap: inflicts negative status — next battle attack roll is guaranteed to be 1!
      this.cursedNextRoll = true;
      audio.playTrapCurse();
      this.hurtFlashTimer = 0.56;
      this.hurtFlashColor.setHex(0xa855f7);
      this.spawnBurst(curPos, 0xc084fc, 24);
      this.recoilAnim = {
        mode: 'hop',
        startPos: curPos,
        endPos: curPos.clone(),
        targetGrid: this.gridPos.clone(),
        startQuat: curQuat,
        endQuat: curQuat.clone(),
        peakHeight: 1.65,
        elapsed: 0,
        duration: 0.4,
      };
      this.onTrapHit?.({
        kind: 'curse',
        title: '🔮 中了厄運詛咒！',
        subtitle: '負面狀態：下一次戰鬥攻擊必定為 1 點！',
        tone: 'purple',
      });
    }

    if (this.hp <= 0) {
      this.recoilAnim = null;
      this.handlePlayerDeath();
    } else {
      this.emitHud();
    }
  }

  private handleAbyssFallImpact(impactPos: THREE.Vector3, _restoreQuat: THREE.Quaternion): void {
    const theme = this.currentLevel.theme;
    audio.playFallImpact(theme);
    void haptics.heavy();
    this.camShakeTimer = 0.42;
    this.camShakeIntensity = 0.55;

    if (theme === 'dungeon') {
      this.spawnBurst(impactPos, 0xff5a1f, 26);
      this.spawnBurst(impactPos.clone().add(new THREE.Vector3(0, 0.4, 0)), 0xffd15c, 18);
    } else if (theme === 'sky') {
      this.spawnBurst(impactPos, 0xffffff, 26);
      this.spawnBurst(impactPos.clone().add(new THREE.Vector3(0, 0.3, 0)), 0xbae6fd, 16);
    } else if (theme === 'frost') {
      this.spawnBurst(impactPos, 0x8be0f7, 26);
      this.spawnBurst(impactPos.clone().add(new THREE.Vector3(0, 0.4, 0)), 0xffffff, 18);
    } else if (theme === 'desert') {
      this.spawnBurst(impactPos, 0xf2c572, 26);
      this.spawnBurst(impactPos.clone().add(new THREE.Vector3(0, 0.3, 0)), 0xd69b4e, 18);
    } else if (theme === 'crystal') {
      this.spawnBurst(impactPos, 0xc084fc, 26);
      this.spawnBurst(impactPos.clone().add(new THREE.Vector3(0, 0.4, 0)), 0x7ce8ff, 18);
    } else {
      this.spawnBurst(impactPos, 0x7ce8ff, 26);
      this.spawnBurst(impactPos.clone().add(new THREE.Vector3(0, 0.4, 0)), 0xffffff, 18);
    }

    this.fallAnim = null;
    this.diceGroup.visible = false;
    this.diceShadow.visible = false;

    const nextLives = Math.max(0, this.lives - 1);
    const causeTitle =
      theme === 'dungeon'
        ? '墜落岩漿！生命 ♥ -1'
        : theme === 'sky'
          ? '墜落雲海！生命 ♥ -1'
          : theme === 'frost'
            ? '墜落冰海！生命 ♥ -1'
            : theme === 'desert'
              ? '墜落流沙！生命 ♥ -1'
              : theme === 'crystal'
                ? '墜入星界虛空！生命 ♥ -1'
                : '墜落海中！生命 ♥ -1';
    const emblem =
      theme === 'dungeon'
        ? '🌋'
        : theme === 'sky'
          ? '☁️'
          : theme === 'frost'
            ? '❄️'
            : theme === 'desert'
              ? '🏜️'
              : theme === 'crystal'
                ? '🌌'
                : '💦';

    // Route abyss fall through the exact same tap-to-dismiss death overlay -> stage restart (or Game Over -> 1-1)
    this.deathAnim = {
      origin: impactPos.clone(),
      elapsed: 0.48,
      shatterAt: 0,
      shattered: true,
      overlayShown: true,
    };

    this.onPlayerDeath?.({
      stageCode: this.currentLevel.stageCode,
      levelName: this.currentLevel.name,
      remainingLives: nextLives,
      maxLives: MAX_LIVES,
      isGameOver: nextLives <= 0,
      causeTitle,
      emblem,
    });
    this.emitHud();
  }

  private updateDice(dt: number): void {
    if (this.deathAnim) {
      const d = this.deathAnim;
      d.elapsed += dt;

      if (d.elapsed < d.shatterAt) {
        // Violent quake + red glow swell before shattering
        const u = d.elapsed / d.shatterAt;
        const jitter = (0.14 + u * 0.2) * (1 - u * 0.15);
        this.diceGroup.position.set(
          d.origin.x + Math.sin(this.time * 72) * jitter,
          d.origin.y + u * 0.55,
          d.origin.z + Math.cos(this.time * 68) * jitter
        );
        this.diceGroup.rotation.y += dt * (6 + u * 16);
        this.diceGroup.scale.setScalar(1 + u * 0.18);
      } else if (!d.shattered) {
        d.shattered = true;
        this.diceGroup.visible = false;
        this.diceShadow.visible = false;
        this.camShakeTimer = 0.42;
        this.camShakeIntensity = 0.56;
        void haptics.heavy();
        const burstOrigin = d.origin.clone().add(new THREE.Vector3(0, 0.5, 0));
        const skinColor = this.diceSkin === 'slime' ? 0x38bdf8 : 0xfbf7ee;
        this.spawnBurst(burstOrigin, 0xff3b2f, 28);
        this.spawnBurst(burstOrigin, skinColor, 24);
        this.spawnBurst(burstOrigin, 0x242834, 14);
      } else if (!d.overlayShown && d.elapsed >= d.shatterAt + 0.14) {
        d.overlayShown = true;
        const nextLives = Math.max(0, this.lives - 1);
        this.onPlayerDeath?.({
          stageCode: this.currentLevel.stageCode,
          levelName: this.currentLevel.name,
          remainingLives: nextLives,
          maxLives: MAX_LIVES,
          isGameOver: nextLives <= 0,
        });
      }
      // Stay on death overlay until the player taps the screen!
      return;
    } else if (this.fallAnim) {
      const f = this.fallAnim;
      f.elapsed += dt;
      if (f.elapsed < f.tipDuration) {
        // Tip over platform edge cleanly
        const u = f.elapsed / f.tipDuration;
        this.diceGroup.position.x = f.startPos.x + f.vel.x * f.elapsed * 0.55;
        this.diceGroup.position.z = f.startPos.z + f.vel.z * f.elapsed * 0.55;
        this.diceGroup.position.y = f.startPos.y + Math.sin(u * Math.PI) * 0.28 - u * u * 0.4;
        const qTip = new THREE.Quaternion().setFromAxisAngle(f.axis, u * (Math.PI * 0.6));
        this.diceMesh.quaternion.copy(qTip).multiply(f.startQuat);
      } else {
        // Gravity plunge & rapid tumble into the ocean / clouds / lava
        f.vel.y -= 32 * dt;
        this.diceGroup.position.addScaledVector(f.vel, dt);
        const tumble = new THREE.Quaternion().setFromAxisAngle(f.axis, dt * 8.5);
        this.diceMesh.quaternion.premultiply(tumble);
      }
      this.diceShadow.visible = false;

      if (!f.splashed && this.diceGroup.position.y <= -3.75) {
        f.splashed = true;
        this.handleAbyssFallImpact(
          new THREE.Vector3(this.diceGroup.position.x, -3.55, this.diceGroup.position.z),
          f.startQuat
        );
      }
    } else if (this.recoilAnim) {
      const r = this.recoilAnim;
      r.elapsed += dt;
      const t = Math.min(1, r.elapsed / r.duration);
      const px = THREE.MathUtils.lerp(r.startPos.x, r.endPos.x, t);
      const pz = THREE.MathUtils.lerp(r.startPos.z, r.endPos.z, t);
      const baseY = THREE.MathUtils.lerp(r.startPos.y, r.endPos.y, t);
      const arc = 4 * t * (1 - t) * r.peakHeight;
      this.diceGroup.position.set(px, baseY + arc, pz);

      if (r.mode === 'curseFlip') {
        const spin = new THREE.Quaternion().setFromAxisAngle(
          new THREE.Vector3(0, 1, 0),
          Math.sin(t * Math.PI) * Math.PI * 1.5
        );
        this.diceMesh.quaternion.slerpQuaternions(r.startQuat, r.endQuat, t).premultiply(spin);
      } else if (r.mode === 'knockback') {
        const spin = new THREE.Quaternion().setFromAxisAngle(
          new THREE.Vector3(1, 0.5, 0).normalize(),
          t * Math.PI * 2
        );
        this.diceMesh.quaternion.copy(r.startQuat).premultiply(spin);
      } else {
        const tilt = Math.sin(t * Math.PI * 3) * (1 - t) * 0.35;
        const wobble = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), tilt);
        this.diceMesh.quaternion.copy(r.startQuat).premultiply(wobble);
      }

      if (t >= 1) {
        this.gridPos.copy(r.targetGrid);
        this.diceMesh.quaternion.copy(r.endQuat);
        this.syncDiceToGrid();
        this.recoilAnim = null;
        this.squashTimer = 0.16;
        audio.playDiceBounce(0.7);
        this.emitHud();
      }
    } else if (this.slideAnim) {
      const s = this.slideAnim;
      s.elapsed += dt;
      const t = Math.min(1, s.elapsed / s.duration);
      if (s.targetPlatform) {
        s.endPos.set(
          s.targetPlatform.currentGrid.x * TILE_SIZE,
          s.targetPlatform.currentGrid.y * TILE_SIZE + DICE_HALF,
          s.targetPlatform.currentGrid.z * TILE_SIZE
        );
      }
      this.diceGroup.position.lerpVectors(s.startPos, s.endPos, t);
      if (t >= 1) {
        this.slideAnim = null;
        this.finishSlide(s);
      }
    } else if (this.rollAnim) {
      const a = this.rollAnim;
      a.elapsed += dt;
      const t = Math.min(1, a.elapsed / a.duration);
      const ease = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

      // Update endPos dynamically if boarding a moving platform
      if (a.targetPlatform) {
        a.endPos.set(
          a.targetPlatform.currentGrid.x * TILE_SIZE,
          a.targetPlatform.currentGrid.y * TILE_SIZE + DICE_HALF,
          a.targetPlatform.currentGrid.z * TILE_SIZE
        );
      }

      const px = THREE.MathUtils.lerp(a.startPos.x, a.endPos.x, ease);
      const pz = THREE.MathUtils.lerp(a.startPos.z, a.endPos.z, ease);
      const baseY = THREE.MathUtils.lerp(a.startPos.y, a.endPos.y, ease);
      const arcLift = (Math.SQRT2 - 1) * DICE_HALF * Math.sin(t * Math.PI) * 1.15;
      this.diceGroup.position.set(px, baseY + arcLift, pz);

      const qStep = new THREE.Quaternion().setFromAxisAngle(a.axis, ease * (Math.PI / 2));
      this.diceMesh.quaternion.copy(qStep).multiply(a.startQuat);

      if (t >= 1) {
        this.rollAnim = null;
        this.finishRoll(a);
      }
    } else if (this.bumpAnim) {
      const b = this.bumpAnim;
      b.elapsed += dt;
      const t = Math.min(1, b.elapsed / b.duration);
      const pushDist = b.pushDist ?? 0.26;
      const bounceHeight = b.bounceHeight ?? 0;
      const offset = Math.sin(t * Math.PI) * pushDist;
      const arcY = Math.sin(t * Math.PI) * bounceHeight;
      this.diceGroup.position.copy(b.origin).addScaledVector(b.dir, offset);
      this.diceGroup.position.y += arcY;
      if (t >= 1) {
        this.diceGroup.position.copy(b.origin);
        this.bumpAnim = null;
        if (bounceHeight > 0.2) {
          this.squashTimer = 0.14;
        }
      }
    } else if (this.ridingPlatform) {
      this.gridPos.copy(this.ridingPlatform.currentGrid);
      this.diceGroup.position.set(
        this.ridingPlatform.currentGrid.x * TILE_SIZE,
        this.ridingPlatform.currentGrid.y * TILE_SIZE + DICE_HALF,
        this.ridingPlatform.currentGrid.z * TILE_SIZE
      );
    }

    // Hurt / curse / slime emissive glow on hero dice materials
    if (this.hurtFlashTimer > 0) {
      this.hurtFlashTimer = Math.max(0, this.hurtFlashTimer - dt);
      const pulse = Math.abs(Math.sin(this.hurtFlashTimer * 28)) * 0.72;
      for (const m of this.diceMaterials) {
        m.emissive.copy(this.hurtFlashColor);
        m.emissiveIntensity = pulse;
      }
    } else if (this.cursedNextRoll) {
      const cursePulse = 0.16 + Math.sin(this.time * 4.8) * 0.08;
      for (const m of this.diceMaterials) {
        m.emissive.setHex(0xa855f7);
        m.emissiveIntensity = cursePulse;
      }
    } else if (this.diceSkin === 'slime') {
      for (const m of this.diceMaterials) {
        m.emissive.setHex(0x0284c7);
        m.emissiveIntensity = 0.14;
      }
    } else {
      for (const m of this.diceMaterials) {
        m.emissiveIntensity = 0;
      }
    }

    // Periodic subtle purple curse wisp while next-attack-1 debuff is active
    if (this.cursedNextRoll && this.screen === 'playing' && !this.deathAnim && !this.fallAnim) {
      this.curseParticleTimer -= dt;
      if (this.curseParticleTimer <= 0) {
        this.curseParticleTimer = 0.52;
        this.spawnBurst(
          this.diceGroup.position.clone().add(new THREE.Vector3(0, 0.35, 0)),
          0xc084fc,
          3
        );
      }
    }

    // Gently bob & squish inner emerald slime nucleus + bubbles inside the Slime Dice skin
    if (this.slimeAccessoryGroup.visible) {
      this.slimeCore.rotation.y += dt * 1.1;
      this.slimeCore.rotation.x += dt * 0.55;
      const squish = Math.sin(this.time * 3.8) * 0.06;
      this.slimeCore.scale.set(1.08 + squish, 0.92 - squish, 1.08 + squish);
    }

    // Subtle world-space vertical squash on landing via diceGroup (keeps rotated diceMesh undistorted!)
    if (!this.warpAnim && !this.fallAnim && !this.deathAnim) {
      if (this.squashTimer > 0) {
        this.squashTimer = Math.max(0, this.squashTimer - dt);
        const s = Math.sin((this.squashTimer / 0.14) * Math.PI);
        this.diceGroup.scale.set(1 + s * 0.065, 1 - s * 0.085, 1 + s * 0.065);
      } else {
        this.diceGroup.scale.set(1, 1, 1);
      }
    }

    // Sync contact shadow (hidden while plunging off platform or shattered)
    if (!this.fallAnim && !this.deathAnim) {
      const groundY = (this.ridingPlatform ? this.ridingPlatform.currentGrid.y : this.gridPos.y) * TILE_SIZE;
      this.diceShadow.position.set(this.diceGroup.position.x, groundY + 0.03, this.diceGroup.position.z);
      const heightAbove = Math.max(0, this.diceGroup.position.y - DICE_HALF - groundY);
      const shadowScale = Math.max(0.45, 1 - heightAbove * 0.22);
      this.diceShadow.scale.setScalar(shadowScale);
    }
  }

  private updateParticles(dt: number): void {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life += dt;
      if (p.life >= p.maxLife) {
        this.scene.remove(p.mesh);
        this.particles.splice(i, 1);
        continue;
      }
      p.vel.y -= 9.5 * dt;
      p.mesh.position.addScaledVector(p.vel, dt);
      p.mesh.rotation.x += dt * 6;
      p.mesh.rotation.y += dt * 5;
      const s = Math.max(0.01, 1 - p.life / p.maxLife);
      p.mesh.scale.setScalar(s);
    }
  }

  private updateCamera(dt: number): void {
    if (this.screen === 'menu') {
      this.camYaw += dt * 0.14;
      this.camTarget.lerp(new THREE.Vector3(0, 0.8, -1.5), Math.min(1, dt * 3));
      const dist = 21;
      const pitch = 0.72;
      this.camera.position.set(
        this.camTarget.x + Math.sin(this.camYaw) * Math.cos(pitch) * dist,
        this.camTarget.y + Math.sin(pitch) * dist,
        this.camTarget.z + Math.cos(this.camYaw) * Math.cos(pitch) * dist
      );
      this.camera.lookAt(this.camTarget);
      return;
    }

    const inBossIntro = this.bossIntroTimer > 0 && this.bossIntroTarget !== null;
    const inBossDefeat = this.bossDefeatAnim !== null;
    const desiredTarget = inBossIntro
      ? this.bossIntroTarget!.clone()
      : inBossDefeat
        ? this.bossDefeatAnim!.targetPos.clone()
        : this.deathAnim
          ? this.deathAnim.origin.clone()
          : this.warpAnim
            ? this.warpAnim.basePos.clone()
            : this.fallAnim
              ? new THREE.Vector3(
                  this.fallAnim.startPos.x,
                  Math.max(-1.2, this.diceGroup.position.y * 0.45),
                  this.fallAnim.startPos.z
                )
              : this.diceGroup.position.clone();
    this.camTarget.lerp(
      desiredTarget,
      Math.min(1, dt * (inBossIntro || inBossDefeat ? 9.5 : 7.5))
    );

    const effectiveDist = inBossIntro || inBossDefeat ? 13.4 : this.camDistance;
    const effectivePitch = inBossIntro || inBossDefeat ? 0.56 : this.camPitch;
    const horiz = Math.cos(effectivePitch) * effectiveDist;
    const vert = Math.sin(effectivePitch) * effectiveDist;

    let shakeX = 0;
    let shakeY = 0;
    if (this.camShakeTimer > 0) {
      this.camShakeTimer = Math.max(0, this.camShakeTimer - dt);
      const amp = this.camShakeIntensity * Math.min(1, this.camShakeTimer / 0.34);
      shakeX = (Math.random() * 2 - 1) * amp;
      shakeY = (Math.random() * 2 - 1) * amp;
    }

    this.camera.position.set(
      this.camTarget.x + Math.sin(this.camYaw) * horiz + shakeX,
      this.camTarget.y + vert + shakeY,
      this.camTarget.z + Math.cos(this.camYaw) * horiz
    );
    this.camera.lookAt(this.camTarget.x + shakeX * 0.35, this.camTarget.y + shakeY * 0.35, this.camTarget.z);

    // Keep shadow frustum centered near hero die
    this.sunLight.position.set(this.camTarget.x + 16, this.camTarget.y + 28, this.camTarget.z + 14);
    this.sunLight.target.position.copy(this.camTarget);
  }

  resize(): void {
    this.handleResize();
  }

  private handleResize = (): void => {
    const w = this.container.clientWidth || window.innerWidth;
    const h = Math.max(1, this.container.clientHeight || window.innerHeight);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  };

  dispose(): void {
    cancelAnimationFrame(this.rafId);
    window.removeEventListener('resize', this.handleResize);
    this.renderer.dispose();
  }
}
