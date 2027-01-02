import type { BossVariant, DiceSkinId, MonsterKind, ThemeType } from '../types';

const W = 180;
const H = 74;

interface PixelParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  size: number;
  life: number;
  maxLife: number;
}

interface FloatingNum {
  text: string;
  x: number;
  y: number;
  vy: number;
  color: string;
  scale: number;
  life: number;
  maxLife: number;
}

interface SlashFx {
  x: number;
  y: number;
  color: string;
  isCrit: boolean;
  life: number;
  maxLife: number;
}

// 3x5 / 4x5 crisp pixel bitmap glyphs for authentic 8-bit floating damage popups
const PIXEL_FONT: Record<string, string[]> = {
  '-': ['....', '....', '####', '....', '....'],
  '!': ['.#.', '.#.', '.#.', '...', '.#.'],
  ' ': ['..', '..', '..', '..', '..'],
  '0': ['###', '#.#', '#.#', '#.#', '###'],
  '1': ['.#.', '##.', '.#.', '.#.', '###'],
  '2': ['###', '..#', '###', '#..', '###'],
  '3': ['###', '..#', '###', '..#', '###'],
  '4': ['#.#', '#.#', '###', '..#', '..#'],
  '5': ['###', '#..', '###', '..#', '###'],
  '6': ['###', '#..', '###', '#.#', '###'],
  '7': ['###', '..#', '..#', '.#.', '.#.'],
  '8': ['###', '#.#', '###', '#.#', '###'],
  '9': ['###', '#.#', '###', '..#', '###'],
  C: ['###', '#..', '#..', '#..', '###'],
  R: ['##.', '#.#', '##.', '#.#', '#.#'],
  I: ['###', '.#.', '.#.', '.#.', '###'],
  T: ['###', '.#.', '.#.', '.#.', '.#.'],
  B: ['##.', '#.#', '##.', '#.#', '##.'],
  L: ['#..', '#..', '#..', '#..', '###'],
  O: ['###', '#.#', '#.#', '#.#', '###'],
  K: ['#.#', '#.#', '##.', '#.#', '#.#'],
};

const HERO_CLASSIC: string[] = [
  '..bbbbbbbbbb..',
  '.bWWWWWWWWWWb.',
  'bWWwwwwwwwwWdb',
  'bWwkkwwwwkkwdb',
  'bWwkKwwwwkKwdb',
  'bWwwwwwwwwwwdb',
  'bWwwwwrrwwwwdb',
  'bWwwwwrRwwwwdb',
  'bWwwwwwwwwwwdb',
  'bWwkkwwwwkkwdb',
  'bWwkKwwwwkKwdb',
  'bWWddddddddddb',
  '.bddddddddddb.',
  '..bbbbbbbbbb..',
];

const HERO_SLIME: string[] = [
  '..bbbbbbbbbb..',
  '.bWWWWWWWWWWb.',
  'bWWCCccccccCdb',
  'bWCBBccccBBcdb',
  'bWCBSccccBScdb',
  'bWCccWccccccdb',
  'bWccccrrccccdb',
  'bWccccrRccccdb',
  'bWccccccccWcdb',
  'bWcBBccccBBcdb',
  'bWcBSccccBScdb',
  'bCCddddddddddb',
  '.bddddddddddb.',
  '..bbbbbbbbbb..',
];

const MONSTER_SPRITES: Record<string, { rows: string[]; palette: Record<string, string> }> = {
  slime: {
    rows: [
      '......gg......',
      '.....gGGg.....',
      '....bbbbbb....',
      '..bbGGGGGGbb..',
      '.bGGWWWWGGGGb.',
      '.bGGKGGKGGGGb.',
      'bGGGGGGGGGGGGb',
      'bGGGGggggGGGGb',
      'bggggggggggggb',
      '.bbbbbbbbbbbb.',
    ],
    palette: { b: '#163826', g: '#219653', G: '#45e08a', W: '#d9ffea', K: '#11161f' },
  },
  crab: {
    rows: [
      '.rr........rr.',
      'rRRr.b..b.rRRr',
      '.rr.bWbbWb.rr.',
      '..r.bKbbKb.r..',
      '..rbbbbbbbbr..',
      '.bRRRRRRRRRRb.',
      'bRRRRrrrrRRRRb',
      'bRRrrrrrrrrRRb',
      '.bbbbbbbbbbbb.',
      'r..r......r..r',
    ],
    palette: { b: '#4a1210', r: '#b83227', R: '#f25c4b', W: '#ffffff', K: '#12161f' },
  },
  totem: {
    rows: [
      '.....tTTt.....',
      '....bTTTTb....',
      '...bSSSSSSb...',
      '..tbSSYYSSbt..',
      '.tTbSYbbYSbTt.',
      '..tbSSSSSSbt..',
      '...bSSssSSb...',
      '...bSTTTTSb...',
      '...bSSssSSb...',
      '...bbbbbbbb...',
    ],
    palette: { b: '#2b241d', s: '#a87d4b', S: '#dfb073', t: '#188078', T: '#34d1c4', Y: '#ffe45e' },
  },
  golem: {
    rows: [
      '...bbbbbbbb...',
      '..bGGGGGGGGb..',
      '.bGGbbbbbbGGb.',
      '.bGGbYbbYbGGb.',
      'bGGGbbbbbbGGGb',
      'bGGgGGGGGGgGGb',
      'bGGgGGggGGgGGb',
      '.bggGGGGGGggb.',
      '..bbGGbbGGbb..',
      '..bbbb..bbbb..',
    ],
    palette: { b: '#1c222e', g: '#5a6375', G: '#8893a8', Y: '#ff9f1c' },
  },
  wisp: {
    rows: [
      '....yyyyyy....',
      '...y..bb..y...',
      '.WW..bCCb..WW.',
      'WWWWbCCCCbWWWW',
      '.WWbCKCCKCbWW.',
      '...bCCCCCCb...',
      '....bccccb....',
      '.....bbbb.....',
      '......cc......',
    ],
    palette: { b: '#1c4f7a', c: '#38bdf8', C: '#a5ecff', W: '#fffdf2', y: '#ffd359', K: '#121824' },
  },
  sentinel: {
    rows: [
      '.....yyyy.....',
      '....bSSSSb....',
      '.WWbSCbbCSbWW.',
      'WWWbSSSSSSbWWW',
      '.WWbSYYYYySbW.',
      '...bSSSSSSb.y.',
      '...bSSssSSb.y.',
      '...bSSssSSb.C.',
      '....bb..bb..y.',
    ],
    palette: { b: '#243044', s: '#9fb2cc', S: '#eaf2fc', y: '#d99b18', Y: '#ffd54f', C: '#38bdf8', W: '#ffffff' },
  },
  imp: {
    rows: [
      '..dd......dd..',
      '...dbbbbbbd...',
      '.ddbRRRRRRbdd.',
      'dddbRYRRRYbddd',
      '.ddbRRRRRRbdd.',
      '...bRRrrRRb...',
      '....bRRRRb....',
      '....bb..bb....',
      '...r..........',
    ],
    palette: { b: '#2e0b16', d: '#452345', r: '#9e1c34', R: '#eb4261', Y: '#fff066' },
  },
  knight: {
    rows: [
      '.....RRRR.....',
      '....bAAAAb....',
      '...bACbbCAb...',
      '..bbAAAAAAbb..',
      '.bAAaAAAAaAAb.',
      '.bAAaAAAAaAAbW',
      '..bbAAAAAAbbW.',
      '...bAAaaAAb.W.',
      '...bbb..bbb...',
    ],
    palette: { b: '#151b26', a: '#2c374c', A: '#4e6080', R: '#e84855', C: '#62e0ff', W: '#dce6f2' },
  },
  gargoyle: {
    rows: [
      '..bb......bb..',
      '.b..bbbbbb..b.',
      'bb.bDOOOODb.bb',
      'bDDbDDDDDDbDDb',
      'bDDbDDFFDDbDDb',
      '.bDbDDFFDDbDb.',
      '..bbDDDDDDbb..',
      '...bbDDDDbb...',
      '...bb....bb...',
    ],
    palette: { b: '#14121f', D: '#38344d', O: '#ff6a1a', F: '#ffaa22' },
  },
  boss_golem: {
    rows: [
      '.....gggggg.....',
      '...bbGGGGGGbb...',
      '..bGGRRRRRRGGb..',
      '.bGGRRERRRERRGb.',
      'bGGRRRRRRRRRRGGb',
      'bGGRRRRERRRRRGGb',
      'bGGRRREEEERRRGGb',
      'bGGRRRRERRRRRGGb',
      'bGGRRrrrrrrRRGGb',
      '.bbRRrrrrrrRRbb.',
      '..bRRRbbbbRRRb..',
      '..bbbb....bbbb..',
    ],
    palette: { b: '#1b2420', g: '#2d8a59', G: '#46c47e', r: '#4a5566', R: '#6b778a', E: '#68f7a6' },
  },
  boss_seraph: {
    rows: [
      '.....YYYYYY.....',
      '.WW..bSSSSb..WW.',
      'WWWWbSCbbCSbWWWW',
      'WWWWbSSSSSSbWWWW',
      '.WWYbSCCCCSbYWW.',
      'YYYYbSYYYYYbYYYY',
      '.YY.bSSSSSSb.YY.',
      '....bSSssSSb..C.',
      '....bSSssSSb..Y.',
      '.....bb..bb...Y.',
    ],
    palette: { b: '#22344d', s: '#b5c7df', S: '#f2f7ff', Y: '#ffd047', C: '#62e0ff', W: '#ffffff' },
  },
  boss_dragon: {
    rows: [
      '..YY........YY..',
      '..bY.bbbbbb.Yb..',
      'ddbbRRRRRRRRbbdd',
      'dddbRYRRRRRYbddd',
      'dddbRRRRRRRRbddd',
      '.ddbRRRYYRRRbdd.',
      '..bbRRYYYYRRbb..',
      '...bRRRYYRRRb...',
      '...bRRrrrrRRb...',
      '..rbRRrrrrRRb...',
      '.r..bbb..bbb....',
    ],
    palette: { b: '#2e090d', d: '#7a121d', r: '#961925', R: '#dc3242', Y: '#ffd447' },
  },
  frost_slime: {
    rows: [
      '......WW......',
      '.....WCCW.....',
      '....bbbbbb....',
      '..bbCCCCCCbb..',
      '.bCCWWWWCCCCb.',
      '.bCCKCCKCCCCb.',
      'bCCCCCCCCCCCCb',
      'bCCCCccccCCCCb',
      'bccccccccccccb',
      '.bbbbbbbbbbbb.',
    ],
    palette: { b: '#0d365c', c: '#0ea5e9', C: '#67e8f9', W: '#effcff', K: '#0c1829' },
  },
  wolf: {
    rows: [
      '..bb......bb..',
      '.bDDb....bDDb.',
      '.bDDbbbbbbDDb.',
      'bWWWWWDDDDDDWb',
      'bWWCKWDDDDDDWb',
      '.bWWWWDDDDDDb.',
      '..bbDDDDDDbb..',
      '...bDD..DDb...',
      '...bb....bb...',
    ],
    palette: { b: '#162c42', D: '#567999', W: '#e0f2fe', C: '#38bdf8', K: '#0d1824' },
  },
  yeti: {
    rows: [
      '..cc......cc..',
      '...bbbbbbbb...',
      '..bWWWWWWWWb..',
      '.bWWCCCCCCWWb.',
      'bCWWwwwwwwWWCb',
      'bCWWwwwwwwWWCb',
      '.bWWwwwwwwWWb.',
      '..bbWWbbWWbb..',
      '..bbbb..bbbb..',
    ],
    palette: { b: '#1f364d', W: '#f2faff', w: '#cbe7f8', c: '#0284c7', C: '#38bdf8' },
  },
  scorpion: {
    rows: [
      '......rr......',
      '.....rRrb.....',
      '.......bOb....',
      '.OO....bOb.OO.',
      'O..bOOObOb..O.',
      'OO.bOOOOOb.OO.',
      '...bOOooOb....',
      '..b.bbbbb.b...',
      '..b.......b...',
    ],
    palette: { b: '#3b1d07', o: '#b45309', O: '#f59e0b', r: '#b91c1c', R: '#ef4444' },
  },
  mummy: {
    rows: [
      '...bbbbbbbb...',
      '..bWWWWWWWWb..',
      '..bWbbbbbbWb..',
      '..bWbTbbTbWb..',
      '..bWWWWWWWWb..',
      '.bYYYYYYYYYYb.',
      '..bWWwwwwWWb..',
      '..bWWwwwwWWb..',
      '...bbbbbbbb...',
    ],
    palette: { b: '#2b2016', W: '#f0e6d0', w: '#d4c3a3', Y: '#f5b82e', T: '#2dd4bf' },
  },
  scarab: {
    rows: [
      '.....YYYY.....',
      '....bYWWYb....',
      '.GG.bbbbbb.GG.',
      'GGGbbYYYYbbGGG',
      '.GGbYYYYYYbGG.',
      '...bYYyyYYb...',
      '...bYYyyYYb...',
      '....bbbbbb....',
    ],
    palette: { b: '#382208', y: '#b45309', Y: '#fbbf24', W: '#fff9d6', G: '#10b981' },
  },
  crystal_golem: {
    rows: [
      '.....bbbb.....',
      '....bPPPPb....',
      '.MM.bPPPPb.MM.',
      'MMMbPPmmPPbMMM',
      '.MMbPMMMMPbMM.',
      '...bPPmmPPb...',
      '....bPPPPb....',
      '.....bbbb.....',
    ],
    palette: { b: '#1c1033', P: '#5b369c', m: '#9333ea', M: '#e879f9' },
  },
  mage: {
    rows: [
      '......bb......',
      '.....bPPb.....',
      '....bPPPPb....',
      '..bbYYYYYYbb..',
      '...bPCbbCPb.M.',
      '...bPPPPPPbMM.',
      '..bPPPppPPb.M.',
      '..bPPPppPPb...',
      '..bbbbbbbb....',
    ],
    palette: { b: '#120b24', p: '#241447', P: '#432878', Y: '#fbbf24', C: '#67f5ff', M: '#e879f9' },
  },
  star_wisp: {
    rows: [
      '......YY......',
      '....bbYYbb....',
      '..CbYYYYYYbC..',
      '.C.bYKYYKYb.C.',
      '..CbYYYYYYbC..',
      '....bYyyYb....',
      '.....bbbb.....',
      '......CC......',
    ],
    palette: { b: '#3b2608', y: '#d97706', Y: '#fef08a', C: '#7ce8ff', K: '#151824' },
  },
  boss_frost_dragon: {
    rows: [
      '..WW........WW..',
      '..bW.bbbbbb.Wb..',
      'ddbbCCCCCCCCbbdd',
      'dddbCWCCCCWCbddd',
      'dddbCCCCCCCCbddd',
      '.ddbCCCWWCCCbdd.',
      '..bbCCWWWWCCbb..',
      '...bCCCWWCCCb...',
      '...bCCccccCCb...',
      '..cbCCccccCCb...',
      '.c..bbb..bbb....',
    ],
    palette: { b: '#0a2540', d: '#0369a1', c: '#0284c7', C: '#38bdf8', W: '#e0f8ff' },
  },
  boss_sphinx: {
    rows: [
      '......YYYY......',
      '.....bYWWYb.....',
      '...bbBBBBBBbb...',
      '..bBYSSSSSSYBb..',
      'YYbBYSYSSYSYBbYY',
      'YYbbBSSSSSSBbbYY',
      '.YY.bSSssSSb.YY.',
      '...bSSSSSSSSb...',
      '..bYYSSSSSSYYb..',
      '..bbbbbbbbbbbb..',
    ],
    palette: { b: '#2e1d08', s: '#c48f45', S: '#ebbc6c', Y: '#ffd54f', W: '#fff9d6', B: '#1d4ed8' },
  },
  boss_astral_king: {
    rows: [
      '....Y.YY.Y......',
      '....YYYYYY......',
      '.CC.bbbbbb.CC...',
      'CCbbPPPPPPbbCC..',
      '.CbPPCPPCPPbC...',
      '..bPPPPPPPPb....',
      '..bPPYYYYPPb....',
      '.CbPPPPPPPPbC...',
      'CCbbPPppPPbbCC..',
      '....bbbbbb......',
    ],
    palette: { b: '#13092b', p: '#2b155c', P: '#522ea3', Y: '#ffdf6b', C: '#7ce8ff' },
  },
};

export interface TurnExchangeOpts {
  damageDealt: number;
  isCrit: boolean;
  enemyCounterDamage: number;
  shieldBlocked: boolean;
  enemyDefeated: boolean;
  playerDefeated: boolean;
}

export class PixelBattleArena {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private rafId = 0;
  private running = false;
  private lastFrame = 0;
  private time = 0;

  private theme: ThemeType = 'meadow';
  private heroSkin: DiceSkinId = 'classic';
  private enemyKey = 'slime';
  private isBoss = false;

  // Animation states
  private heroX = 34;
  private heroOffsetX = 0;
  private heroOffsetY = 0;
  private heroFlash = 0;
  private heroAlive = true;
  private shieldGlow = 0;

  private enemyX = 128;
  private enemyOffsetX = 0;
  private enemyOffsetY = 0;
  private enemyFlash = 0;
  private enemyAlive = true;

  private shakeTimer = 0;
  private particles: PixelParticle[] = [];
  private floats: FloatingNum[] = [];
  private slashes: SlashFx[] = [];
  private timers: number[] = [];

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.canvas.width = W;
    this.canvas.height = H;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('2D context unavailable');
    this.ctx = ctx;
    this.ctx.imageSmoothingEnabled = false;
  }

  startBattle(opts: {
    theme: ThemeType;
    skin: DiceSkinId;
    kind: MonsterKind;
    bossVariant?: BossVariant;
    ambushDamage: number;
    isCritAmbush: boolean;
  }): void {
    this.clearTimers();
    this.theme = opts.theme;
    this.heroSkin = opts.skin;
    this.isBoss = opts.kind === 'boss';
    this.enemyKey =
      opts.kind === 'boss'
        ? `boss_${opts.bossVariant ?? 'dragon'}`
        : opts.kind;
    if (!MONSTER_SPRITES[this.enemyKey]) {
      this.enemyKey = 'slime';
    }

    this.heroOffsetX = 0;
    this.heroOffsetY = 0;
    this.heroFlash = 0;
    this.heroAlive = true;
    this.shieldGlow = 0;

    this.enemyOffsetX = 0;
    this.enemyOffsetY = 0;
    this.enemyFlash = 0;
    this.enemyAlive = true;

    this.shakeTimer = 0;
    this.particles = [];
    this.floats = [];
    this.slashes = [];

    if (!this.running) {
      this.running = true;
      this.lastFrame = performance.now();
      this.rafId = requestAnimationFrame(this.loop);
    }

    // Immediate opening ambush attack hit!
    const t = window.setTimeout(() => {
      this.triggerHeroAttack(opts.ambushDamage, opts.isCritAmbush, false);
    }, 180);
    this.timers.push(t);
  }

  setSkin(skin: DiceSkinId): void {
    this.heroSkin = skin;
  }

  playTurnExchange(opts: TurnExchangeOpts): void {
    this.clearTimers();

    // 1. Hero attacks monster immediately
    this.triggerHeroAttack(opts.damageDealt, opts.isCrit, opts.enemyDefeated);

    // 2. If monster survived, enemy counterattacks after a snappy beat
    if (!opts.enemyDefeated) {
      const t = window.setTimeout(() => {
        this.triggerEnemyCounter(
          opts.enemyCounterDamage,
          opts.shieldBlocked,
          opts.playerDefeated
        );
      }, 360);
      this.timers.push(t);
    }
  }

  stop(): void {
    this.clearTimers();
    this.running = false;
    cancelAnimationFrame(this.rafId);
  }

  private clearTimers(): void {
    for (const id of this.timers) {
      window.clearTimeout(id);
    }
    this.timers = [];
  }

  private triggerHeroAttack(damage: number, isCrit: boolean, enemyDefeated: boolean): void {
    this.heroOffsetX = 42;
    this.heroOffsetY = -5;
    this.enemyFlash = isCrit ? 0.34 : 0.24;
    this.enemyOffsetX = isCrit ? 12 : 7;
    this.shakeTimer = isCrit ? 0.26 : 0.14;

    const ex = this.enemyX + (this.isBoss ? 18 : 12);
    const ey = 36;
    this.slashes.push({
      x: ex,
      y: ey,
      color: isCrit ? '#ffe14d' : '#ffffff',
      isCrit,
      life: 0,
      maxLife: 0.24,
    });
    this.spawnPixels(ex, ey, isCrit ? '#ffd359' : '#fff4d2', isCrit ? 16 : 9);

    this.floats.push({
      text: isCrit ? `CRIT -${damage}!` : `-${damage}`,
      x: ex,
      y: 18,
      vy: -24,
      color: isCrit ? '#ffd94a' : '#fff7d6',
      scale: isCrit ? 2 : 2,
      life: 0,
      maxLife: 0.92,
    });

    if (enemyDefeated) {
      const t = window.setTimeout(() => {
        this.enemyAlive = false;
        this.shakeTimer = this.isBoss ? 0.45 : 0.25;
        this.spawnPixels(ex, ey, '#ff6b4a', this.isBoss ? 32 : 18);
        this.spawnPixels(ex, ey, '#ffd359', this.isBoss ? 22 : 10);
      }, 220);
      this.timers.push(t);
    }
  }

  private triggerEnemyCounter(
    damage: number,
    shieldBlocked: boolean,
    playerDefeated: boolean
  ): void {
    this.enemyOffsetX = -38;
    this.enemyOffsetY = -4;

    const hx = this.heroX + 14;
    const hy = 40;

    if (shieldBlocked) {
      this.shieldGlow = 0.48;
      this.spawnPixels(hx + 10, hy, '#6ee7ff', 12);
      this.floats.push({
        text: 'BLOCK!',
        x: hx + 4,
        y: 18,
        vy: -22,
        color: '#7ce8ff',
        scale: 2,
        life: 0,
        maxLife: 0.88,
      });
      return;
    }

    this.heroFlash = 0.3;
    this.heroOffsetX = -10;
    this.shakeTimer = 0.2;
    this.slashes.push({
      x: hx,
      y: hy,
      color: '#ff5247',
      isCrit: false,
      life: 0,
      maxLife: 0.22,
    });
    this.spawnPixels(hx, hy, '#ff5c4d', 12);

    this.floats.push({
      text: `-${damage}`,
      x: hx,
      y: 18,
      vy: -24,
      color: '#ff6b63',
      scale: 2,
      life: 0,
      maxLife: 0.95,
    });

    if (playerDefeated) {
      const t = window.setTimeout(() => {
        this.heroAlive = false;
        this.shakeTimer = 0.4;
        this.spawnPixels(hx, hy, '#ff4d4d', 24);
        this.spawnPixels(hx, hy, '#fff7e6', 16);
      }, 190);
      this.timers.push(t);
    }
  }

  private spawnPixels(x: number, y: number, color: string, count: number): void {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = 18 + Math.random() * 54;
      this.particles.push({
        x,
        y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 20,
        color,
        size: Math.random() > 0.45 ? 3 : 2,
        life: 0,
        maxLife: 0.34 + Math.random() * 0.28,
      });
    }
  }

  private loop = (now: number): void => {
    if (!this.running) return;
    this.rafId = requestAnimationFrame(this.loop);
    const dt = Math.min(0.05, (now - this.lastFrame) / 1000);
    this.lastFrame = now;
    this.time += dt;

    this.update(dt);
    this.draw();
  };

  private update(dt: number): void {
    // Spring offsets back smoothly
    const decay = Math.min(1, dt * 13);
    this.heroOffsetX += (0 - this.heroOffsetX) * decay;
    this.heroOffsetY += (0 - this.heroOffsetY) * decay;
    this.enemyOffsetX += (0 - this.enemyOffsetX) * decay;
    this.enemyOffsetY += (0 - this.enemyOffsetY) * decay;

    if (this.heroFlash > 0) this.heroFlash = Math.max(0, this.heroFlash - dt);
    if (this.enemyFlash > 0) this.enemyFlash = Math.max(0, this.enemyFlash - dt);
    if (this.shieldGlow > 0) this.shieldGlow = Math.max(0, this.shieldGlow - dt);
    if (this.shakeTimer > 0) this.shakeTimer = Math.max(0, this.shakeTimer - dt);

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life += dt;
      if (p.life >= p.maxLife) {
        this.particles.splice(i, 1);
        continue;
      }
      p.vy += 120 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
    }

    for (let i = this.slashes.length - 1; i >= 1 - 1; i--) {
      const s = this.slashes[i];
      s.life += dt;
      if (s.life >= s.maxLife) this.slashes.splice(i, 1);
    }

    for (let i = this.floats.length - 1; i >= 0; i--) {
      const f = this.floats[i];
      f.life += dt;
      if (f.life >= f.maxLife) {
        this.floats.splice(i, 1);
        continue;
      }
      f.y += f.vy * dt;
      f.vy *= 0.92;
    }
  }

  private draw(): void {
    const ctx = this.ctx;
    ctx.save();
    if (this.shakeTimer > 0) {
      const sx = Math.round((Math.random() * 2 - 1) * 3);
      const sy = Math.round((Math.random() * 2 - 1) * 2);
      ctx.translate(sx, sy);
    }

    this.drawBackdrop(ctx);

    // Classic 8-bit 2-frame idle bob
    const idleStep = Math.floor(this.time * 4) % 2;

    // 1. Hero pixel dice
    if (this.heroAlive) {
      const hx = Math.round(this.heroX + this.heroOffsetX);
      const hy = Math.round(29 + this.heroOffsetY + (idleStep === 1 ? -2 : 0));
      // Ground shadow
      ctx.fillStyle = 'rgba(0, 0, 0, 0.32)';
      ctx.fillRect(hx + 3, 56, 22, 4);

      const isSlime = this.heroSkin === 'slime';
      const heroSprite = isSlime ? HERO_SLIME : HERO_CLASSIC;
      const heroPal: Record<string, string> = isSlime
        ? {
            b: '#0c2f5c',
            W: '#edfaff',
            C: '#9ee8ff',
            c: '#45bfff',
            d: '#1b78cc',
            B: '#030a1c',
            S: '#15387a',
            r: '#3d040a',
            R: '#c91c2e',
          }
        : {
            b: '#2b241c',
            W: '#fffef8',
            w: '#f4ebda',
            d: '#d6c6ac',
            k: '#090d14',
            K: '#364459',
            r: '#7d110c',
            R: '#ef443a',
          };
      const flashWhite = this.heroFlash > 0 && Math.floor(this.heroFlash * 30) % 2 === 0;
      this.drawSprite(ctx, heroSprite, heroPal, hx, hy, 2, flashWhite ? '#ff6b63' : null);

      // Shield barrier glow
      if (this.shieldGlow > 0) {
        ctx.fillStyle = 'rgba(110, 231, 255, 0.45)';
        ctx.fillRect(hx + 27, hy - 1, 5, 29);
        ctx.fillStyle = '#e0fbff';
        ctx.fillRect(hx + 29, hy + 1, 2, 25);
      }
    }

    // 2. Monster / Boss pixel sprite
    if (this.enemyAlive) {
      const spec = MONSTER_SPRITES[this.enemyKey] ?? MONSTER_SPRITES.slime;
      const pxScale = this.isBoss ? 2 : 2;
      const sprW = spec.rows[0].length * pxScale;
      const sprH = spec.rows.length * pxScale;
      const ex = Math.round(this.enemyX + this.enemyOffsetX - (this.isBoss ? 4 : 0));
      const ey = Math.round(57 - sprH + this.enemyOffsetY + (idleStep === 0 ? -2 : 0));

      ctx.fillStyle = 'rgba(0, 0, 0, 0.34)';
      ctx.fillRect(ex + 2, 56, sprW - 4, 4);

      const flashWhite = this.enemyFlash > 0 && Math.floor(this.enemyFlash * 32) % 2 === 0;
      this.drawSprite(ctx, spec.rows, spec.palette, ex, ey, pxScale, flashWhite ? '#ffffff' : null);
    }

    // 3. Pixel slash bursts
    for (const s of this.slashes) {
      const p = s.life / s.maxLife;
      ctx.fillStyle = s.color;
      const len = s.isCrit ? 16 : 11;
      for (let i = -len; i <= len; i += 2) {
        const sx = Math.round(s.x + i * (0.6 + p * 0.5));
        const sy = Math.round(s.y - i * 0.65);
        ctx.fillRect(sx, sy, 3, 3);
        if (s.isCrit) {
          ctx.fillRect(Math.round(s.x - i * 0.7), sy, 2, 2);
        }
      }
    }

    // 4. Retro pixel particles
    for (const p of this.particles) {
      ctx.fillStyle = p.color;
      ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
    }

    // 5. Crisp 8-bit floating damage numbers (-X, CRIT -X!, BLOCK!)
    for (const f of this.floats) {
      const alpha = f.life < f.maxLife * 0.7 ? 1 : Math.max(0, 1 - (f.life - f.maxLife * 0.7) / (f.maxLife * 0.3));
      ctx.globalAlpha = alpha;
      this.drawPixelText(ctx, f.text, Math.round(f.x), Math.round(f.y), f.color, f.scale);
      ctx.globalAlpha = 1;
    }

    ctx.restore();
  }

  private drawBackdrop(ctx: CanvasRenderingContext2D): void {
    if (this.theme === 'dungeon') {
      // Dark volcanic brick cavern + glowing lava strip
      ctx.fillStyle = '#1b1124';
      ctx.fillRect(0, 0, W, 52);
      ctx.fillStyle = '#2d1629';
      ctx.fillRect(0, 26, W, 26);
      // Brick mortar lines
      ctx.fillStyle = '#140c1c';
      for (let y = 10; y < 50; y += 10) {
        ctx.fillRect(0, y, W, 1);
        for (let x = (y % 20 === 0 ? 0 : 12); x < W; x += 24) {
          ctx.fillRect(x, y, 1, 10);
        }
      }
      // Obsidian floor + lava river strip
      ctx.fillStyle = '#382f45';
      ctx.fillRect(0, 52, W, 14);
      ctx.fillStyle = '#4e425e';
      ctx.fillRect(0, 52, W, 2);
      ctx.fillStyle = '#d9381e';
      ctx.fillRect(0, 66, W, 8);
      ctx.fillStyle = '#ff9d1c';
      const lavaShift = Math.floor(this.time * 12) % 24;
      for (let x = -lavaShift; x < W; x += 24) {
        ctx.fillRect(x, 68, 12, 2);
      }
    } else if (this.theme === 'frost') {
      // Aurora glacier night sky + snowy ice arena
      ctx.fillStyle = '#142c54';
      ctx.fillRect(0, 0, W, 22);
      ctx.fillStyle = '#1f5380';
      ctx.fillRect(0, 22, W, 16);
      // Soft aurora ribbon
      ctx.fillStyle = '#4be3c4';
      ctx.fillRect(18, 8, 42, 4);
      ctx.fillRect(36, 12, 54, 4);
      ctx.fillStyle = '#7ce8ff';
      ctx.fillRect(98, 10, 48, 4);
      // Distant glacier peaks
      ctx.fillStyle = '#92d6f5';
      ctx.fillRect(0, 38, W, 14);
      // Ice snow floor
      ctx.fillStyle = '#d9f3ff';
      ctx.fillRect(0, 52, W, 22);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 52, W, 3);
      ctx.fillStyle = '#8ad4f5';
      for (let x = 8; x < W; x += 22) {
        ctx.fillRect(x, 58, 10, 2);
      }
    } else if (this.theme === 'desert') {
      // Golden twilight dunes + sandstone temple floor
      ctx.fillStyle = '#c45e29';
      ctx.fillRect(0, 0, W, 20);
      ctx.fillStyle = '#eb9447';
      ctx.fillRect(0, 20, W, 16);
      ctx.fillStyle = '#ffd98a';
      ctx.fillRect(0, 36, W, 16);
      // Distant 8-bit pyramids
      ctx.fillStyle = '#bd7b3c';
      for (let i = 0; i < 12; i++) {
        ctx.fillRect(28 - i, 38 + i, 2 + i * 2, 1);
        ctx.fillRect(138 - i, 40 + i, 2 + i * 2, 1);
      }
      // Carved sandstone floor
      ctx.fillStyle = '#e0b367';
      ctx.fillRect(0, 52, W, 22);
      ctx.fillStyle = '#f7d894';
      ctx.fillRect(0, 52, W, 3);
      ctx.fillStyle = '#ba8b42';
      for (let x = 0; x < W; x += 20) {
        ctx.fillRect(x, 55, 1, 19);
      }
    } else if (this.theme === 'crystal') {
      // Starry twilight nebula + luminous crystal temple floor
      ctx.fillStyle = '#120b2c';
      ctx.fillRect(0, 0, W, 28);
      ctx.fillStyle = '#281759';
      ctx.fillRect(0, 28, W, 24);
      // Twinkling pixel stars
      ctx.fillStyle = '#fff5b8';
      for (const [sx, sy] of [[16, 10], [44, 18], [78, 8], [116, 16], [148, 9], [166, 22]]) {
        ctx.fillRect(sx, sy, 2, 2);
      }
      ctx.fillStyle = '#7ce8ff';
      for (const [sx, sy] of [[30, 26], [96, 22], [134, 28]]) {
        ctx.fillRect(sx, sy, 2, 2);
      }
      // Crystal stone floor
      ctx.fillStyle = '#472e7d';
      ctx.fillRect(0, 52, W, 22);
      ctx.fillStyle = '#9c6eff';
      ctx.fillRect(0, 52, W, 3);
      ctx.fillStyle = '#6a46b8';
      for (let x = 6; x < W; x += 18) {
        ctx.fillRect(x, 59, 8, 2);
      }
    } else if (this.theme === 'sky') {
      // Azure-gold sky temple deck
      ctx.fillStyle = '#3c8ce6';
      ctx.fillRect(0, 0, W, 26);
      ctx.fillStyle = '#7fc4fa';
      ctx.fillRect(0, 26, W, 16);
      ctx.fillStyle = '#ffe9bf';
      ctx.fillRect(0, 42, W, 12);
      // Distant white pixel clouds
      ctx.fillStyle = '#fffdf8';
      const cOff = Math.floor(this.time * 4) % 90;
      for (const cx of [18, 98, 160]) {
        const rx = ((cx - cOff + 180) % 180) - 10;
        ctx.fillRect(rx, 12, 22, 6);
        ctx.fillRect(rx + 4, 9, 14, 4);
      }
      // Marble arena floor
      ctx.fillStyle = '#d6e2f0';
      ctx.fillRect(0, 52, W, 22);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 52, W, 3);
      ctx.fillStyle = '#b4c6de';
      for (let x = 0; x < W; x += 18) {
        ctx.fillRect(x, 55, 1, 19);
      }
    } else {
      // Sunny island meadow / sunset beach
      const isSunset = this.theme === 'sunset';
      ctx.fillStyle = isSunset ? '#d86b59' : '#4faef2';
      ctx.fillRect(0, 0, W, 22);
      ctx.fillStyle = isSunset ? '#f5a572' : '#8ed2fc';
      ctx.fillRect(0, 22, W, 16);
      ctx.fillStyle = isSunset ? '#256c8a' : '#2699c4';
      ctx.fillRect(0, 38, W, 14);
      // Distant sunlit clouds
      ctx.fillStyle = isSunset ? '#ffe5c4' : '#ffffff';
      const cOff = Math.floor(this.time * 3) % 180;
      for (const cx of [24, 114]) {
        const rx = ((cx + cOff) % 190) - 15;
        ctx.fillRect(rx, 10, 20, 5);
        ctx.fillRect(rx + 4, 7, 12, 3);
      }
      // Grass / sand battlefield floor
      ctx.fillStyle = isSunset ? '#e6bf81' : '#58b856';
      ctx.fillRect(0, 52, W, 22);
      ctx.fillStyle = isSunset ? '#f7dca8' : '#7be074';
      ctx.fillRect(0, 52, W, 3);
      ctx.fillStyle = isSunset ? '#cfa364' : '#439641';
      for (let x = 6; x < W; x += 16) {
        ctx.fillRect(x, 58 + (x % 3) * 2, 6, 2);
      }
    }
  }

  private drawSprite(
    ctx: CanvasRenderingContext2D,
    rows: string[],
    palette: Record<string, string>,
    x: number,
    y: number,
    scale: number,
    overrideColor: string | null
  ): void {
    for (let r = 0; r < rows.length; r++) {
      const row = rows[r];
      for (let c = 0; c < row.length; c++) {
        const ch = row[c];
        if (ch === '.') continue;
        const col = overrideColor ?? palette[ch];
        if (!col) continue;
        ctx.fillStyle = col;
        ctx.fillRect(x + c * scale, y + r * scale, scale, scale);
      }
    }
  }

  private drawPixelText(
    ctx: CanvasRenderingContext2D,
    text: string,
    centerX: number,
    y: number,
    color: string,
    scale: number
  ): void {
    const chars = text.toUpperCase().split('');
    let totalW = 0;
    for (const ch of chars) {
      const g = PIXEL_FONT[ch];
      totalW += ((g ? g[0].length : 3) + 1) * scale;
    }
    totalW -= scale;
    let cursorX = Math.round(centerX - totalW / 2);
    cursorX = Math.max(4, Math.min(W - totalW - 4, cursorX));

    for (const ch of chars) {
      const g = PIXEL_FONT[ch];
      if (!g) {
        cursorX += 3 * scale;
        continue;
      }
      // Crisp 1-unit dark pixel outline for high readability
      ctx.fillStyle = '#141923';
      for (let r = 0; r < g.length; r++) {
        for (let c = 0; c < g[r].length; c++) {
          if (g[r][c] !== '#') continue;
          const px = cursorX + c * scale;
          const py = y + r * scale;
          ctx.fillRect(px - 1, py, scale + 2, scale);
          ctx.fillRect(px, py - 1, scale, scale + 2);
        }
      }
      // Bright pixel glyph foreground
      ctx.fillStyle = color;
      for (let r = 0; r < g.length; r++) {
        for (let c = 0; c < g[r].length; c++) {
          if (g[r][c] !== '#') continue;
          ctx.fillRect(cursorX + c * scale, y + r * scale, scale, scale);
        }
      }
      cursorX += (g[0].length + 1) * scale;
    }
  }
}
