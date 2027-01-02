import { Capacitor } from '@capacitor/core';
import { StatusBar, Style } from '@capacitor/status-bar';
import './styles/main.css';
import {
  GameEngine,
  type BattleRollResult,
  type BossIntroEvent,
  type BossVictoryEvent,
  type PlayerDeathEvent,
  type TeleportFlashEvent,
  type TrapHitEvent,
} from './game/GameEngine';
import { LEVELS, WORLDS } from './game/levels';
import { audio } from './services/audio';
import { loadSettings, saveSettings } from './services/storage';
import type {
  BossVariant,
  DiceSkinId,
  GameSettings,
  HudSnapshot,
  ItemType,
  ScreenOrientationMode,
  WorldNumber,
} from './types';
import { BattleDice3D } from './ui/battleDice3d';
import { renderDiceSvg } from './ui/diceSvg';
import { PixelBattleArena } from './ui/pixelBattleArena';
import { attachInputControls } from './ui/touchControls';

interface DiceSkinMeta {
  id: DiceSkinId;
  name: string;
  tag: string;
  desc: string;
  accent: string;
}

const DICE_SKINS: DiceSkinMeta[] = [
  {
    id: 'classic',
    name: '經典象牙骰',
    tag: '經典',
    desc: '圓潤倒角瓷白骰身搭配立體凹槽琺瑯點數，溫潤精緻',
    accent: '#d94238',
  },
  {
    id: 'slime',
    name: '果凍史萊姆骰',
    tag: '史萊姆',
    desc: '半透明水藍史萊姆果凍骰身、浮動小氣泡核心與深色立體凹點',
    accent: '#2394e6',
  },
];

const $ = <T extends HTMLElement>(id: string): T => {
  const el = document.getElementById(id);
  if (!el) throw new Error(`Missing element #${id}`);
  return el as T;
};

// Configure iOS StatusBar when running inside Capacitor native shell
if (Capacitor.isNativePlatform()) {
  void StatusBar.setStyle({ style: Style.Light }).catch(() => {});
  void StatusBar.setOverlaysWebView({ overlay: true }).catch(() => {});
}

let settings: GameSettings = loadSettings();
let latestHud: HudSnapshot | null = null;
let battleLock = false;
let activeWorldTab: WorldNumber = 1;

// DOM references
const appShell = $<HTMLElement>('app');
const canvasContainer = $<HTMLDivElement>('canvas-container');
const toastBanner = $<HTMLDivElement>('toast-banner');
const screenMenu = $<HTMLElement>('screen-menu');
const hudLayer = $<HTMLElement>('hud-layer');
const menuEmblemDie = $<HTMLDivElement>('menu-emblem-die');

const hudHpFill = $<HTMLDivElement>('hud-hp-fill');
const hudHpText = $<HTMLSpanElement>('hud-hp-text');
const hudLifeText = $<HTMLSpanElement>('hud-life-text');
const hudObjPill = $<HTMLDivElement>('hud-obj-pill');
const hudObjText = $<HTMLSpanElement>('hud-obj-text');
const hudCursePill = $<HTMLDivElement>('hud-curse-pill');
const hudBagBadge = $<HTMLSpanElement>('hud-bag-badge');
const dpadContainer = $<HTMLDivElement>('dpad-container');
const heroDieCard = $<HTMLDivElement>('hero-die-card');
const heroDieSvg = $<HTMLDivElement>('hero-die-svg');
const heroDieStatus = $<HTMLSpanElement>('hero-die-status');
const btnQuickHeal = $<HTMLButtonElement>('btn-quick-heal');
const qhCount = $<HTMLSpanElement>('qh-count');

const previewEls = {
  up: $<HTMLSpanElement>('preview-up'),
  down: $<HTMLSpanElement>('preview-down'),
  left: $<HTMLSpanElement>('preview-left'),
  right: $<HTMLSpanElement>('preview-right'),
};

// Modals
const modalBattle = $<HTMLElement>('modal-battle');
const modalLevels = $<HTMLElement>('modal-levels');
const modalSkins = $<HTMLElement>('modal-skins');
const modalSettings = $<HTMLElement>('modal-settings');
const modalBackpack = $<HTMLElement>('modal-backpack');
const modalPause = $<HTMLElement>('modal-pause');
const modalResult = $<HTMLElement>('modal-result');

// Boss Intro DOM
const bossIntroOverlay = $<HTMLElement>('boss-intro-overlay');
const bossIntroEmblem = $<HTMLDivElement>('boss-intro-emblem');
const bossIntroTag = $<HTMLDivElement>('boss-intro-tag');
const bossIntroName = $<HTMLHeadingElement>('boss-intro-name');
const bossIntroTitle = $<HTMLParagraphElement>('boss-intro-title');
const bossIntroAmbush = $<HTMLDivElement>('boss-intro-ambush');

// Boss Victory Finale DOM
const bossVictoryOverlay = $<HTMLElement>('boss-victory-overlay');
const bossVictoryEmblem = $<HTMLDivElement>('boss-victory-emblem');
const bossVictoryTag = $<HTMLDivElement>('boss-victory-tag');
const bossVictoryName = $<HTMLHeadingElement>('boss-victory-name');
const bossVictoryTitle = $<HTMLParagraphElement>('boss-victory-title');

// Player Death Overlay DOM (Tap to Dismiss)
const playerDeathOverlay = $<HTMLElement>('player-death-overlay');
const deathEmblem = $<HTMLDivElement>('death-emblem');
const deathStageTag = $<HTMLDivElement>('death-stage-tag');
const deathTitle = $<HTMLHeadingElement>('death-title');
const deathHearts = $<HTMLDivElement>('death-hearts');
const deathSubtitle = $<HTMLParagraphElement>('death-subtitle');
const deathTapHint = $<HTMLDivElement>('death-tap-hint');

// Teleport Overlay DOM
const teleportOverlay = $<HTMLDivElement>('teleport-overlay');
const teleportDest = $<HTMLElement>('teleport-dest');
let teleportHideTimer: number | null = null;

// Battle DOM
const battleEnemyBadge = $<HTMLSpanElement>('battle-enemy-badge');
const battleEnemyName = $<HTMLHeadingElement>('battle-enemy-name');
const battleEnemyHpFill = $<HTMLDivElement>('battle-enemy-hp-fill');
const battleEnemyHpText = $<HTMLSpanElement>('battle-enemy-hp-text');
const battleAmbushBanner = $<HTMLDivElement>('battle-ambush-banner');
const pixelBattleCanvas = $<HTMLCanvasElement>('pixel-battle-arena');
const battleDieDisplay = $<HTMLDivElement>('battle-die-display');
const battleLog = $<HTMLDivElement>('battle-log');
const battlePlayerHpFill = $<HTMLDivElement>('battle-player-hp-fill');
const battlePlayerHpText = $<HTMLSpanElement>('battle-player-hp-text');
const battleStatusTags = $<HTMLDivElement>('battle-status-tags');
const btnBattleRoll = $<HTMLButtonElement>('btn-battle-roll');
const biHealCnt = $<HTMLElement>('bi-heal-cnt');
const biLucky6Cnt = $<HTMLElement>('bi-lucky6-cnt');
const biShieldCnt = $<HTMLElement>('bi-shield-cnt');
const btnBattleHeal = $<HTMLButtonElement>('battle-item-heal');
const btnBattleLucky6 = $<HTMLButtonElement>('battle-item-lucky6');
const btnBattleShield = $<HTMLButtonElement>('battle-item-shield');

// Backpack DOM
const bagHealCnt = $<HTMLSpanElement>('bag-heal-cnt');
const bagLucky6Cnt = $<HTMLSpanElement>('bag-lucky6-cnt');
const bagShieldCnt = $<HTMLSpanElement>('bag-shield-cnt');
const btnBagHeal = $<HTMLButtonElement>('btn-bag-heal');

// Pause & Result DOM
const pauseLevelLabel = $<HTMLParagraphElement>('pause-level-label');
const resultStars = $<HTMLDivElement>('result-stars');
const resultTitle = $<HTMLHeadingElement>('result-title');
const resultSubtitle = $<HTMLParagraphElement>('result-subtitle');
const btnResultNext = $<HTMLButtonElement>('btn-result-next');
const btnResultRetry = $<HTMLButtonElement>('btn-result-retry');

// Settings & Version DOM
const optBgm = $<HTMLInputElement>('opt-bgm');
const optSfx = $<HTMLInputElement>('opt-sfx');
const optDpad = $<HTMLInputElement>('opt-dpad');
const optHaptics = $<HTMLInputElement>('opt-haptics');
const optOrientationHint = $<HTMLSpanElement>('opt-orientation-hint');
const orientBtns = Array.from(
  document.querySelectorAll<HTMLButtonElement>('#opt-orientation-group .seg-btn')
);
const appVersionBadge = $<HTMLSpanElement>('app-version-badge');
const settingsVersion = $<HTMLParagraphElement>('settings-version');

// Tutorial DOM
const tutorialBanner = $<HTMLDivElement>('tutorial-banner');
const tutorialTitle = $<HTMLSpanElement>('tutorial-title');
const tutorialDots = $<HTMLSpanElement>('tutorial-dots');
const tutorialDesc = $<HTMLParagraphElement>('tutorial-desc');
const btnSkipTutorial = $<HTMLButtonElement>('btn-skip-tutorial');

// Render static title emblem & version
menuEmblemDie.innerHTML = renderDiceSvg(6, true, settings.diceSkin);
appVersionBadge.textContent = `v${__APP_VERSION__}`;
settingsVersion.textContent = `Go! Dice! v${__APP_VERSION__}`;

const battleDice3d = new BattleDice3D(battleDieDisplay, settings.diceSkin);
const pixelArena = new PixelBattleArena(pixelBattleCanvas);
const hitVignette = $<HTMLDivElement>('hit-vignette');
const damageCallout = $<HTMLDivElement>('damage-callout');
let calloutTimer: number | null = null;

function showTeleportFlash(ev: TeleportFlashEvent): void {
  teleportDest.textContent = `${ev.worldIcon} ${ev.stageCode} · ${ev.levelName}`;
  teleportOverlay.classList.remove('hidden', 'active');
  void teleportOverlay.offsetWidth;
  teleportOverlay.classList.add('active');
  if (teleportHideTimer !== null) {
    window.clearTimeout(teleportHideTimer);
  }
  teleportHideTimer = window.setTimeout(() => {
    teleportOverlay.classList.remove('active');
    teleportOverlay.classList.add('hidden');
  }, 700);
}

const BOSS_VARIANT_CLASSES = [
  'variant-golem',
  'variant-seraph',
  'variant-dragon',
  'variant-frost_dragon',
  'variant-sphinx',
  'variant-astral_king',
];

function bossEmblemFor(variant: BossVariant): string {
  switch (variant) {
    case 'golem':
      return '🗿';
    case 'seraph':
      return '⚔️';
    case 'frost_dragon':
      return '❄️';
    case 'sphinx':
      return '☀️';
    case 'astral_king':
      return '👑';
    default:
      return '🐉';
  }
}

function showBossIntro(ev: BossIntroEvent | null): void {
  if (!ev) {
    bossIntroOverlay.classList.add('hidden');
    return;
  }
  bossIntroOverlay.classList.remove('hidden', ...BOSS_VARIANT_CLASSES);
  void bossIntroOverlay.offsetWidth;
  bossIntroOverlay.classList.add(`variant-${ev.variant}`);
  bossIntroEmblem.textContent = bossEmblemFor(ev.variant);
  bossIntroTag.textContent = `${ev.stageCode} · WORLD BOSS`;
  bossIntroName.textContent = ev.name;
  bossIntroTitle.textContent = ev.title;
  bossIntroAmbush.textContent = ev.isCritAmbush
    ? `⚡ 頂面 6 點先手暴擊！開場傷害 ${ev.openingDamage}`
    : `🎲 頂面先手 ${ev.ambushDice} 點！開場傷害 ${ev.openingDamage}`;
}

function showBossVictory(ev: BossVictoryEvent | null): void {
  if (!ev) {
    bossVictoryOverlay.classList.add('hidden');
    return;
  }
  bossVictoryOverlay.classList.remove('hidden', ...BOSS_VARIANT_CLASSES);
  void bossVictoryOverlay.offsetWidth;
  bossVictoryOverlay.classList.add(`variant-${ev.variant}`);
  bossVictoryEmblem.textContent = bossEmblemFor(ev.variant);
  bossVictoryTag.textContent = `${ev.stageCode} · WORLD BOSS DEFEATED`;
  bossVictoryName.textContent = `${ev.name} · 擊破！`;
  bossVictoryTitle.textContent = `${ev.title} 已被徹底擊潰`;
}

function showPlayerDeath(ev: PlayerDeathEvent | null): void {
  if (!ev) {
    playerDeathOverlay.classList.add('hidden');
    return;
  }
  playerDeathOverlay.classList.remove('hidden');
  void playerDeathOverlay.offsetWidth;
  deathEmblem.textContent = ev.emblem ?? '💀';
  deathStageTag.textContent = `${ev.stageCode} · ${ev.levelName}`;
  deathTitle.textContent = ev.isGameOver
    ? '生命值已歸零！'
    : (ev.causeTitle ?? '戰敗倒下！生命 ♥ -1');
  const filled = Math.max(0, Math.min(ev.maxLives, ev.remainingLives));
  deathHearts.textContent =
    '♥'.repeat(filled) + '♡'.repeat(Math.max(0, ev.maxLives - filled));
  deathSubtitle.textContent = ev.isGameOver
    ? '所有生命值已耗盡，準備重新挑戰冒險'
    : `剩餘生命 ♥ ${ev.remainingLives} / ${ev.maxLives}，將重新挑戰本關`;
  deathTapHint.textContent = ev.isGameOver
    ? '👆 點擊畫面查看結算'
    : '👆 點擊畫面重新挑戰本關';
}

function showTrapFeedback(ev: TrapHitEvent): void {
  hitVignette.classList.remove('flash-red', 'flash-orange', 'flash-purple', 'flash-cyan');
  void hitVignette.offsetWidth;
  hitVignette.classList.add(`flash-${ev.tone}`);

  damageCallout.classList.remove('hidden', 'tone-red', 'tone-orange', 'tone-purple', 'tone-cyan');
  void damageCallout.offsetWidth;
  damageCallout.innerHTML = `<strong>${ev.title}</strong><span>${ev.subtitle}</span>`;
  damageCallout.classList.add(`tone-${ev.tone}`);

  if (calloutTimer !== null) {
    window.clearTimeout(calloutTimer);
  }
  calloutTimer = window.setTimeout(() => {
    damageCallout.classList.add('hidden');
  }, 1060);
}

function renderBattleResultAnimation(res: BattleRollResult): void {
  pixelArena.playTurnExchange(res);

  const cursePrefix = res.wasCursed ? '🔮 厄運發作！強制' : '';
  if (res.enemyDefeated) {
    battleLog.textContent = res.isCrit
      ? `⚡ 擲出 6 點暴擊！造成 ${res.damageDealt} 傷害，成功擊敗敵人！`
      : `${cursePrefix}🎲 擲出 ${res.rolled} 點，造成 ${res.damageDealt} 傷害，成功擊敗敵人！`;
  } else if (res.playerDefeated) {
    battleLog.textContent = `💀 ${cursePrefix}擲出 ${res.rolled} 點造成 ${res.damageDealt} 傷害，但遭致命反擊 -${res.enemyCounterDamage} HP！`;
  } else if (res.shieldBlocked) {
    battleLog.textContent = `${cursePrefix}擲出 ${res.rolled} 點造成 ${res.damageDealt} 傷害！🛡 鐵壁護盾完全格擋反擊！`;
  } else {
    battleLog.textContent = res.isCrit
      ? `⚡ 擲出 6 點暴擊造成 ${res.damageDealt} 傷害！敵人反擊 -${res.enemyCounterDamage} HP`
      : `${cursePrefix}🎲 擲出 ${res.rolled} 點造成 ${res.damageDealt} 傷害，敵人反擊 -${res.enemyCounterDamage} HP`;
  }
}

const engine = new GameEngine(
  canvasContainer,
  (hud) => {
    const prevBattleId = latestHud?.battle?.monsterId ?? null;
    latestHud = hud;
    renderHud(hud, prevBattleId);
  },
  renderBattleResultAnimation,
  showTrapFeedback,
  showBossIntro,
  showTeleportFlash,
  showBossVictory,
  showPlayerDeath
);

function applyOrientationLayout(tryNativeLock = false): void {
  const mode: ScreenOrientationMode = settings.screenOrientation ?? 'auto';
  const isViewportPortrait = window.innerHeight >= window.innerWidth;

  for (const btn of orientBtns) {
    const active = btn.dataset.orient === mode;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  }

  optOrientationHint.textContent =
    mode === 'portrait'
      ? '單手直屏排版'
      : mode === 'landscape'
        ? isViewportPortrait
          ? '橫向寬螢幕（已自動旋轉視口）'
          : '橫向寬螢幕模式'
        : '自動跟隨手機旋轉';

  const forceRotate = mode === 'landscape' && isViewportPortrait;
  const isLandscapeLayout = mode === 'landscape' || (mode === 'auto' && !isViewportPortrait);

  appShell.classList.toggle('force-landscape-rotate', forceRotate);
  appShell.classList.toggle('layout-landscape', isLandscapeLayout);

  const availH = forceRotate ? window.innerWidth : window.innerHeight;
  const battleScale = Math.min(1, Math.max(0.48, (availH - 22) / 645));
  appShell.style.setProperty('--battle-scale', battleScale.toFixed(3));

  if (tryNativeLock) {
    const orientApi = screen.orientation as ScreenOrientation & {
      lock?: (orientation: string) => Promise<void>;
      unlock?: () => void;
    };
    try {
      if (mode === 'auto') {
        orientApi?.unlock?.();
      } else if (mode === 'portrait') {
        void orientApi?.lock?.('portrait').catch(() => {});
      } else if (mode === 'landscape') {
        void orientApi?.lock?.('landscape').catch(() => {});
      }
    } catch {
      // iOS Safari ignores screen.orientation.lock; CSS virtual rotation handles it cleanly
    }
  }

  requestAnimationFrame(() => engine.resize());
}

engine.applySettings(settings);
syncSettingsInputs();
applyOrientationLayout(false);

function syncSettingsInputs(): void {
  optBgm.value = String(settings.bgmVolume);
  optSfx.value = String(settings.sfxVolume);
  optDpad.checked = settings.showDpad;
  optHaptics.checked = settings.haptics;
  dpadContainer.classList.toggle('hidden', !settings.showDpad);
}

function updateDpadPreviews(
  previews?: Record<'up' | 'down' | 'left' | 'right', number>
): void {
  const data = previews ?? engine.getScreenRollPreviews();
  (['up', 'down', 'left', 'right'] as const).forEach((dir) => {
    const val = data[dir];
    const el = previewEls[dir];
    el.textContent = String(val);
    el.classList.toggle('is-six', val === 6);
  });
}

function renderLevelSelect(): void {
  const tabsEl = $<HTMLDivElement>('world-tabs');
  const bannerEl = $<HTMLDivElement>('world-banner');
  const list = $<HTMLDivElement>('level-list');
  const tutStatus = $<HTMLSpanElement>('tutorial-replay-status');

  tutStatus.textContent = engine.saveData.tutorialDone ? '已完成 · 重溫操作 ▸' : '30秒新手教學 ▸';

  tabsEl.innerHTML = '';
  for (const world of WORLDS) {
    const tab = document.createElement('button');
    tab.type = 'button';
    tab.id = `world-tab-${world.id}`;
    tab.className = `world-tab${world.id === activeWorldTab ? ' active' : ''}`;
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-selected', String(world.id === activeWorldTab));
    tab.style.setProperty('--tab-accent', world.accent);
    tab.innerHTML = `
      <span class="world-tab-icon">${world.icon}</span>
      <span class="world-tab-name">${world.name}</span>
    `;
    tab.addEventListener('click', () => {
      if (activeWorldTab === world.id) return;
      audio.playClick();
      activeWorldTab = world.id;
      renderLevelSelect();
    });
    tabsEl.appendChild(tab);
  }

  const activeWorld = WORLDS.find((w) => w.id === activeWorldTab) ?? WORLDS[0];
  const worldLevels = LEVELS.filter((lvl) => lvl.world === activeWorld.id);
  const earnedStars = worldLevels.reduce(
    (sum, lvl) => sum + (engine.saveData.records[lvl.id]?.stars ?? 0),
    0
  );
  const maxStars = worldLevels.length * 3;
  bannerEl.innerHTML = `
    <span class="world-banner-sub">${activeWorld.subtitle}</span>
    <span class="world-banner-stars">★ ${earnedStars}/${maxStars}</span>
  `;

  list.innerHTML = '';
  for (const lvl of worldLevels) {
    const rec = engine.saveData.records[lvl.id];
    const starsStr = rec?.cleared
      ? '★'.repeat(rec.stars) + '☆'.repeat(3 - rec.stars)
      : '☆☆☆';
    const bestStr = rec?.bestSteps ? `最佳 ${rec.bestSteps} 步` : '尚未通關';
    const isBossStage = lvl.monsters.some((m) => m.kind === 'boss');

    const btn = document.createElement('button');
    btn.className = 'level-card';
    btn.id = `level-pick-${lvl.id}`;
    btn.innerHTML = `
      <div>
        <div class="level-title-row">
          <span class="stage-badge${isBossStage ? ' is-boss' : ''}">${lvl.stageCode}</span>
          <h3>${lvl.name}</h3>
        </div>
        <p>${lvl.subtitle}</p>
      </div>
      <div class="level-meta">
        <div class="level-stars">${starsStr}</div>
        <div class="level-steps">${bestStr}</div>
      </div>
    `;
    btn.addEventListener('click', () => {
      modalLevels.classList.add('hidden');
      engine.startGame(lvl.id);
    });
    list.appendChild(btn);
  }
}

function applyDiceSkinChoice(skin: DiceSkinId): void {
  settings.diceSkin = skin;
  saveSettings(settings);
  engine.setDiceSkin(skin, true);
  battleDice3d.setSkin(skin);
  pixelArena.setSkin(skin);
  menuEmblemDie.innerHTML = renderDiceSvg(6, true, skin);
  if (latestHud) {
    heroDieSvg.innerHTML = renderDiceSvg(latestHud.faces.top, latestHud.faces.top === 6, skin);
  }
  renderSkinSelect();
}

function renderSkinSelect(): void {
  const list = $<HTMLDivElement>('skin-list');
  list.innerHTML = '';
  for (const skin of DICE_SKINS) {
    const selected = settings.diceSkin === skin.id;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = `skin-pick-${skin.id}`;
    btn.className = `skin-card${selected ? ' selected' : ''}`;
    btn.style.setProperty('--skin-accent', skin.accent);
    btn.innerHTML = `
      <div class="skin-preview-wrap">
        <div class="skin-preview-main">${renderDiceSvg(6, false, skin.id)}</div>
        <div class="skin-preview-mini">${renderDiceSvg(1, false, skin.id)}</div>
      </div>
      <div class="skin-info">
        <div class="skin-title-row">
          <h3>${skin.name}</h3>
          <span class="skin-tag">${skin.tag}</span>
        </div>
        <p>${skin.desc}</p>
      </div>
      <span class="skin-status">${selected ? '使用中 ✓' : '套用'}</span>
    `;
    btn.addEventListener('click', () => {
      if (settings.diceSkin === skin.id) {
        audio.playClick();
        return;
      }
      applyDiceSkinChoice(skin.id);
    });
    list.appendChild(btn);
  }
}

function renderHud(hud: HudSnapshot, prevBattleId: string | null): void {
  // Toast
  if (hud.toast) {
    toastBanner.textContent = hud.toast;
    toastBanner.classList.remove('hidden');
  } else {
    toastBanner.classList.add('hidden');
  }

  // Primary screens
  screenMenu.classList.toggle('hidden', hud.screen !== 'menu');
  hudLayer.classList.toggle('hidden', hud.screen === 'menu');
  modalPause.classList.toggle('hidden', hud.screen !== 'paused');

  // Tutorial banner
  if (hud.tutorial?.active && !hud.battle) {
    tutorialBanner.classList.remove('hidden');
    tutorialBanner.classList.toggle('completed', hud.tutorial.completedAll);
    tutorialTitle.textContent = hud.tutorial.title;
    tutorialDesc.textContent = hud.tutorial.instruction;
    const dots: string[] = [];
    for (let i = 0; i < hud.tutorial.totalSteps; i++) {
      const cls =
        i < hud.tutorial.stepIndex
          ? 'tutorial-dot done'
          : i === hud.tutorial.stepIndex
            ? 'tutorial-dot current'
            : 'tutorial-dot';
      dots.push(`<span class="${cls}"></span>`);
    }
    tutorialDots.innerHTML = dots.join('');
  } else {
    tutorialBanner.classList.add('hidden');
  }

  // Top HUD bars
  const hpPct = Math.max(0, Math.min(100, (hud.hp / hud.maxHp) * 100));
  hudHpFill.style.width = `${hpPct}%`;
  hudHpText.textContent = String(hud.hp);
  hudLifeText.textContent = String(hud.lives);

  hudObjPill.classList.remove('unlocked', 'boss-ready');
  if (hud.portalUnlocked) {
    hudObjText.textContent = '✨ 傳送門已開啟！';
    hudObjPill.classList.add('unlocked');
  } else if (hud.hasSealedBoss && !hud.bossSealBroken) {
    hudObjText.textContent = `🔒 封印守衛 ${hud.guardiansDefeated}/${hud.guardiansTotal}`;
  } else if (hud.hasSealedBoss && hud.bossSealBroken) {
    hudObjText.textContent = `⚔ 討伐${hud.bossName ?? '關底首領'}`;
    hudObjPill.classList.add('boss-ready');
  } else {
    hudObjText.textContent = `守衛 ${hud.monstersDefeated}/${hud.monstersTotal}`;
  }

  hudCursePill.classList.toggle('hidden', !hud.cursedNextRoll);

  const totalItems = hud.inventory.heal + hud.inventory.lucky6 + hud.inventory.shield;
  hudBagBadge.textContent = String(totalItems);
  hudBagBadge.classList.toggle('hidden', totalItems === 0);

  // Quick heal shortcut when injured
  const showQuickHeal = hud.hp < hud.maxHp && hud.inventory.heal > 0 && !hud.battle;
  btnQuickHeal.classList.toggle('hidden', !showQuickHeal);
  qhCount.textContent = String(hud.inventory.heal);

  // Hero Top-Face Badge
  const isSix = hud.faces.top === 6;
  heroDieSvg.innerHTML = renderDiceSvg(hud.faces.top, isSix, settings.diceSkin);
  heroDieCard.classList.toggle('crit-ready', isSix);
  heroDieStatus.textContent = isSix ? '先手暴擊 +9!' : `先手 +${hud.faces.top}`;
  updateDpadPreviews(hud.rollPreviews);

  // Backpack counts
  bagHealCnt.textContent = String(hud.inventory.heal);
  bagLucky6Cnt.textContent = String(hud.inventory.lucky6);
  bagShieldCnt.textContent = String(hud.inventory.shield);
  btnBagHeal.disabled = hud.inventory.heal <= 0 || hud.hp >= hud.maxHp;

  // Pause label
  pauseLevelLabel.textContent = hud.isTutorial
    ? `教學關卡 · ${hud.levelName}`
    : `${hud.stageCode} · ${hud.levelName}`;

  // Battle modal
  if (hud.battle) {
    const b = hud.battle;
    modalBattle.classList.remove('hidden');
    battleEnemyBadge.textContent = b.kind === 'boss' ? '世界 BOSS' : '關卡守衛';
    battleEnemyBadge.classList.toggle('is-boss', b.kind === 'boss');
    battleEnemyName.textContent = b.name;
    battleEnemyHpFill.style.width = `${Math.max(0, (b.enemyHp / b.enemyMaxHp) * 100)}%`;
    battleEnemyHpText.textContent = `${b.enemyHp} / ${b.enemyMaxHp}`;

    battlePlayerHpFill.style.width = `${hpPct}%`;
    battlePlayerHpText.textContent = `${hud.hp} / ${hud.maxHp}`;

    if (prevBattleId !== b.monsterId) {
      battleDice3d.setFaceInstant(b.ambushDice, b.isCritAmbush);
      const openingDamage = b.isCritAmbush ? b.ambushDice + 3 : b.ambushDice;
      pixelArena.startBattle({
        theme: b.theme,
        skin: settings.diceSkin,
        kind: b.kind,
        bossVariant: b.bossVariant,
        ambushDamage: openingDamage,
        isCritAmbush: b.isCritAmbush,
      });
      battleAmbushBanner.textContent = b.isCritAmbush
        ? `⚡ 頂面 6 點先手暴擊！開場已造成 ${openingDamage} 傷害！`
        : `🎲 翻滾先手 ${b.ambushDice} 點！開場已造成 ${openingDamage} 傷害`;
      battleLog.textContent = b.cursedNextRoll
        ? `🔮 身中厄運詛咒！下次攻擊必出 1 點（可用必六淨化）`
        : `敵人每次反擊造成 ${b.enemyDamage} 傷害，點擊擲骰攻擊！`;
    }

    const tags: string[] = [];
    if (b.cursedNextRoll) tags.push(`<span class="status-chip curse">🔮 厄運：下次攻擊必出 1</span>`);
    if (b.shieldTurns > 0) tags.push(`<span class="status-chip">🛡 護盾剩餘 ${b.shieldTurns} 回合</span>`);
    if (b.lucky6Armed) tags.push(`<span class="status-chip gold">🎲 下次必出 6 暴擊</span>`);
    battleStatusTags.innerHTML = tags.join('');

    biHealCnt.textContent = String(hud.inventory.heal);
    biLucky6Cnt.textContent = String(hud.inventory.lucky6);
    biShieldCnt.textContent = String(hud.inventory.shield);
    btnBattleHeal.disabled = b.isRolling || hud.inventory.heal <= 0 || hud.hp >= hud.maxHp;
    btnBattleLucky6.disabled = b.isRolling || hud.inventory.lucky6 <= 0 || b.lucky6Armed;
    btnBattleShield.disabled = b.isRolling || hud.inventory.shield <= 0;
    btnBattleRoll.disabled = b.isRolling;
    btnBattleRoll.textContent = b.isRolling
      ? b.enemyHp <= 0
        ? '勝利！'
        : hud.hp <= 0
          ? '戰敗⋯'
          : '骰子翻滾中⋯'
      : '擲骰攻擊';
  } else {
    battleDice3d.cancel();
    pixelArena.stop();
    modalBattle.classList.add('hidden');
  }

  // Victory / Game Over modal
  if (hud.screen === 'victory' || hud.screen === 'gameover') {
    modalResult.classList.remove('hidden');
    if (hud.screen === 'victory') {
      resultStars.textContent = '★'.repeat(hud.resultStars) + '☆'.repeat(3 - hud.resultStars);
      resultStars.classList.remove('hidden');
      resultTitle.textContent = hud.isTutorial
        ? '新手教學完成！'
        : hud.isFinalVictory
          ? '恭喜全破三大世界！'
          : `${hud.stageCode} 通關！`;
      resultSubtitle.textContent = hud.nextIsSameWorld
        ? `步數：${hud.steps} 步 · 寶箱：${hud.chestsOpened}/${hud.chestsTotal}（下一關延續道具並回血 +5 HP）`
        : `步數：${hud.steps} 步 · 寶箱：${hud.chestsOpened}/${hud.chestsTotal}`;
      btnResultNext.textContent = hud.isTutorial
        ? '進入 1-1'
        : hud.nextIsSameWorld
          ? '前往下一關（回血 +5）'
          : '進入下一世界（滿血出發）';
      btnResultNext.classList.toggle('hidden', hud.isFinalVictory);
      btnResultRetry.textContent = '重玩本關';
    } else {
      resultStars.classList.add('hidden');
      resultTitle.textContent = '挑戰失敗';
      resultSubtitle.textContent = hud.isTutorial
        ? '生命值已歸零，重新挑戰新手教學吧！'
        : '生命值（♥）已全數歸零！將回到第一關（1-1）重新冒險！';
      btnResultNext.classList.add('hidden');
      btnResultRetry.textContent = hud.isTutorial ? '重新挑戰教學' : '回到 1-1 重新出發';
    }
  } else {
    modalResult.classList.add('hidden');
  }
}

// ==================== EVENT WIRING ====================

// First gesture unlocks iOS audio context
window.addEventListener('pointerdown', () => audio.unlock(), { passive: true });

bossIntroOverlay.addEventListener('click', () => {
  engine.skipBossIntro();
});

bossVictoryOverlay.addEventListener('click', () => {
  engine.skipBossVictory();
});

playerDeathOverlay.addEventListener('click', () => {
  engine.dismissPlayerDeath();
});

$('btn-play').addEventListener('click', () => {
  engine.startGame();
});

btnSkipTutorial.addEventListener('click', () => {
  engine.skipTutorial();
});

$('btn-level-tutorial').addEventListener('click', () => {
  audio.playClick();
  modalLevels.classList.add('hidden');
  engine.startGame(0);
});

$('btn-levels').addEventListener('click', () => {
  audio.playClick();
  if (latestHud && latestHud.worldId >= 1 && latestHud.worldId <= 6) {
    activeWorldTab = latestHud.worldId as WorldNumber;
  } else {
    activeWorldTab = 1;
  }
  renderLevelSelect();
  modalLevels.classList.remove('hidden');
});

$('btn-close-levels').addEventListener('click', () => {
  audio.playClick();
  modalLevels.classList.add('hidden');
});

$('btn-skins').addEventListener('click', () => {
  audio.playClick();
  renderSkinSelect();
  modalSkins.classList.remove('hidden');
});

$('btn-close-skins').addEventListener('click', () => {
  audio.playClick();
  modalSkins.classList.add('hidden');
});

$('btn-settings').addEventListener('click', () => {
  audio.playClick();
  modalSettings.classList.remove('hidden');
});

$('btn-close-settings').addEventListener('click', () => {
  audio.playClick();
  modalSettings.classList.add('hidden');
});

$('btn-backpack').addEventListener('click', () => {
  audio.playClick();
  modalBackpack.classList.remove('hidden');
});

$('btn-close-backpack').addEventListener('click', () => {
  audio.playClick();
  modalBackpack.classList.add('hidden');
});

btnBagHeal.addEventListener('click', () => {
  engine.useItem('heal');
});

btnQuickHeal.addEventListener('click', () => {
  engine.useItem('heal');
});

$('btn-camera').addEventListener('click', () => {
  audio.playClick();
  settings.cameraPreset = settings.cameraPreset === 'iso' ? 'top' : 'iso';
  saveSettings(settings);
  engine.setCameraPreset(settings.cameraPreset);
  engine.resetCamera();
  engine.markCameraTutorialUsed();
  updateDpadPreviews();
});

$('btn-pause').addEventListener('click', () => engine.pauseGame());
$('btn-resume').addEventListener('click', () => engine.resumeGame());
$('btn-restart').addEventListener('click', () => engine.restartLevel());
$('btn-pause-skins').addEventListener('click', () => {
  audio.playClick();
  renderSkinSelect();
  modalSkins.classList.remove('hidden');
});
$('btn-pause-settings').addEventListener('click', () => {
  audio.playClick();
  modalSettings.classList.remove('hidden');
});
$('btn-pause-menu').addEventListener('click', () => engine.returnToMenu());

btnResultNext.addEventListener('click', () => engine.nextLevel());
btnResultRetry.addEventListener('click', () => {
  if (latestHud?.screen === 'gameover') {
    engine.retryFromGameOver();
  } else {
    engine.restartLevel();
  }
});
$('btn-result-menu').addEventListener('click', () => engine.returnToMenu());

// D-pad tactile buttons
document.querySelectorAll<HTMLButtonElement>('.dpad-btn').forEach((btn) => {
  btn.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    const dir = btn.dataset.dir as 'up' | 'down' | 'left' | 'right';
    engine.rollScreenDirection(dir);
  });
});

// Battle Roll & Items
const triggerBattleRoll = async () => {
  if (!latestHud?.battle || battleLock || latestHud.battle.isRolling) return;
  const roll = engine.beginBattleRoll();
  if (!roll) return;
  battleLock = true;
  battleLog.textContent = roll.wasCursed ? '🔮 厄運詛咒發作中⋯' : '骰子拋出翻滾中⋯';
  try {
    await battleDice3d.animateToss(roll.rolled, roll.isCrit);
    engine.resolveBattleRoll(roll.rolled, roll.isCrit, roll.wasCursed);
  } finally {
    battleLock = false;
  }
};

btnBattleRoll.addEventListener('click', () => {
  void triggerBattleRoll();
});

([btnBattleHeal, btnBattleLucky6, btnBattleShield] as HTMLButtonElement[]).forEach((btn) => {
  btn.addEventListener('click', () => {
    const item = btn.dataset.item as ItemType;
    engine.useItem(item);
  });
});

// Settings controls
optBgm.addEventListener('input', () => {
  settings.bgmVolume = Number(optBgm.value);
  saveSettings(settings);
  engine.applySettings(settings);
});
optSfx.addEventListener('input', () => {
  settings.sfxVolume = Number(optSfx.value);
  saveSettings(settings);
  engine.applySettings(settings);
});
optDpad.addEventListener('change', () => {
  settings.showDpad = optDpad.checked;
  saveSettings(settings);
  syncSettingsInputs();
});
optHaptics.addEventListener('change', () => {
  settings.haptics = optHaptics.checked;
  saveSettings(settings);
  engine.applySettings(settings);
});

for (const btn of orientBtns) {
  btn.addEventListener('click', () => {
    const mode = (btn.dataset.orient as ScreenOrientationMode) ?? 'auto';
    audio.playClick();
    settings.screenOrientation = mode;
    saveSettings(settings);
    applyOrientationLayout(true);
  });
}

window.addEventListener('resize', () => applyOrientationLayout(false));
window.addEventListener('orientationchange', () => {
  window.setTimeout(() => applyOrientationLayout(false), 120);
});

// Touch gestures + Keyboard bindings
attachInputControls(
  canvasContainer,
  engine,
  () => {
    if (latestHud?.screen === 'playing') engine.pauseGame();
    else if (latestHud?.screen === 'paused') engine.resumeGame();
  },
  triggerBattleRoll,
  () => appShell.classList.contains('force-landscape-rotate')
);

// Keep D-pad previews updated smoothly after camera orbit
window.setInterval(() => {
  if (latestHud?.screen === 'playing' && !latestHud.battle) {
    updateDpadPreviews();
  }
}, 220);
