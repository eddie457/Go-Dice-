import * as THREE from 'three';
import type { DiceSkinId } from '../types';

const PIP_LAYOUTS: Record<number, Array<[number, number]>> = {
  1: [[0.5, 0.5]],
  2: [
    [0.27, 0.27],
    [0.73, 0.73],
  ],
  3: [
    [0.26, 0.26],
    [0.5, 0.5],
    [0.74, 0.74],
  ],
  4: [
    [0.27, 0.27],
    [0.73, 0.27],
    [0.27, 0.73],
    [0.73, 0.73],
  ],
  5: [
    [0.26, 0.26],
    [0.74, 0.26],
    [0.5, 0.5],
    [0.26, 0.74],
    [0.74, 0.74],
  ],
  6: [
    [0.27, 0.24],
    [0.73, 0.24],
    [0.27, 0.5],
    [0.73, 0.5],
    [0.27, 0.76],
    [0.73, 0.76],
  ],
};

function makeClassicFaceTexture(value: number): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const size = 256;

  // Color canvas
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  // Warm ivory base with soft radial gradient for tactile porcelain depth
  const bg = ctx.createRadialGradient(size * 0.42, size * 0.38, 12, size * 0.5, size * 0.5, size * 0.72);
  bg.addColorStop(0, '#fffdf7');
  bg.addColorStop(0.72, '#f5eee0');
  bg.addColorStop(1, '#dfd2bc');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, size, size);

  // Subtle inner rounded frame bevel
  const pad = 16;
  const rad = 28;
  ctx.strokeStyle = 'rgba(130, 108, 82, 0.22)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(pad, pad, size - pad * 2, size - pad * 2, rad);
  ctx.stroke();

  // Bump canvas
  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bctx = bumpCanvas.getContext('2d')!;
  bctx.fillStyle = '#c8c8c8';
  bctx.fillRect(0, 0, size, size);
  bctx.strokeStyle = '#909090';
  bctx.lineWidth = 8;
  bctx.beginPath();
  bctx.roundRect(pad, pad, size - pad * 2, size - pad * 2, rad);
  bctx.stroke();

  // Pips (1 & 4 have classic crimson accent, others rich charcoal-navy)
  const pips = PIP_LAYOUTS[value] ?? PIP_LAYOUTS[1];
  const pipRadius = value === 1 ? 34 : 21;
  const isRed = value === 1 || value === 4;

  for (const [nx, ny] of pips) {
    const cx = nx * size;
    const cy = ny * size;

    // Outer recessed rim shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.16)';
    ctx.beginPath();
    ctx.arc(cx, cy + 2, pipRadius + 2, 0, Math.PI * 2);
    ctx.fill();

    // Pip fill with glossy specular gradient
    const pGrad = ctx.createRadialGradient(
      cx - pipRadius * 0.28,
      cy - pipRadius * 0.28,
      2,
      cx,
      cy,
      pipRadius
    );
    if (isRed) {
      pGrad.addColorStop(0, '#ff6859');
      pGrad.addColorStop(0.5, '#d9342b');
      pGrad.addColorStop(1, '#8c1712');
    } else {
      pGrad.addColorStop(0, '#445268');
      pGrad.addColorStop(0.55, '#1f2937');
      pGrad.addColorStop(1, '#0e141c');
    }
    ctx.fillStyle = pGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, pipRadius, 0, Math.PI * 2);
    ctx.fill();

    // Small crisp highlight dot
    ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
    ctx.beginPath();
    ctx.arc(cx - pipRadius * 0.3, cy - pipRadius * 0.3, pipRadius * 0.22, 0, Math.PI * 2);
    ctx.fill();

    // Recessed dimple on bump map
    const bGrad = bctx.createRadialGradient(cx, cy, 2, cx, cy, pipRadius);
    bGrad.addColorStop(0, '#282828');
    bGrad.addColorStop(0.8, '#5a5a5a');
    bGrad.addColorStop(1, '#c8c8c8');
    bctx.fillStyle = bGrad;
    bctx.beginPath();
    bctx.arc(cx, cy, pipRadius + 2, 0, Math.PI * 2);
    bctx.fill();
  }

  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.anisotropy = 4;

  return { map, bumpMap };
}

function makePlushFaceTexture(value: number): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  // Classic retro American sky-blue fuzzy dice plush base
  const bg = ctx.createRadialGradient(size * 0.44, size * 0.38, 12, size * 0.5, size * 0.5, size * 0.74);
  bg.addColorStop(0, '#72b8ff');
  bg.addColorStop(0.58, '#4a90df');
  bg.addColorStop(1, '#2d63ad');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, size, size);

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bctx = bumpCanvas.getContext('2d')!;
  bctx.fillStyle = '#888888';
  bctx.fillRect(0, 0, size, size);

  // Dense shaggy directional fur strands across the base core
  let seed = value * 1301 + 73;
  const nextRand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let i = 0; i < 1400; i++) {
    const x = nextRand() * size;
    const y = nextRand() * size;
    const len = 7 + nextRand() * 14;
    const ang = -0.55 + (nextRand() - 0.5) * 1.4;
    const x2 = x + Math.cos(ang) * len;
    const y2 = y + Math.sin(ang) * len;

    const r = nextRand();
    ctx.strokeStyle =
      r < 0.34
        ? 'rgba(176, 224, 255, 0.52)'
        : r < 0.68
          ? 'rgba(72, 146, 228, 0.48)'
          : 'rgba(26, 62, 118, 0.38)';
    ctx.lineWidth = 1.6 + nextRand() * 1.8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    bctx.strokeStyle = r < 0.5 ? '#ebebeb' : '#4a4a4a';
    bctx.lineWidth = 2.0;
    bctx.beginPath();
    bctx.moveTo(x, y);
    bctx.lineTo(x2, y2);
    bctx.stroke();
  }

  // Deep velvety black felt pips nestled inside the shaggy blue fur
  const pips = PIP_LAYOUTS[value] ?? PIP_LAYOUTS[1];
  const pipRadius = value === 1 ? 35 : 22;

  for (const [nx, ny] of pips) {
    const cx = nx * size;
    const cy = ny * size;

    // Soft dark fur cavity shadow around each felt dot
    const cav = ctx.createRadialGradient(cx, cy, pipRadius * 0.7, cx, cy, pipRadius + 9);
    cav.addColorStop(0, 'rgba(12, 28, 56, 0.78)');
    cav.addColorStop(1, 'rgba(12, 28, 56, 0)');
    ctx.fillStyle = cav;
    ctx.beginPath();
    ctx.arc(cx, cy, pipRadius + 9, 0, Math.PI * 2);
    ctx.fill();

    // Matte black felt dot
    const pGrad = ctx.createRadialGradient(
      cx - pipRadius * 0.2,
      cy - pipRadius * 0.2,
      2,
      cx,
      cy,
      pipRadius
    );
    pGrad.addColorStop(0, '#2c313c');
    pGrad.addColorStop(0.65, '#12151c');
    pGrad.addColorStop(1, '#07090d');
    ctx.fillStyle = pGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, pipRadius, 0, Math.PI * 2);
    ctx.fill();

    // Wispy sky-blue fur hairs overlapping the rim of each black felt dot
    for (let h = 0; h < 22; h++) {
      const a = (h / 22) * Math.PI * 2 + nextRand() * 0.25;
      const sx = cx + Math.cos(a) * (pipRadius + 3);
      const sy = cy + Math.sin(a) * (pipRadius + 3);
      const ex = cx + Math.cos(a + 0.12) * (pipRadius - 4.5);
      const ey = cy + Math.sin(a + 0.12) * (pipRadius - 4.5);
      ctx.strokeStyle = h % 2 === 0 ? 'rgba(148, 206, 255, 0.7)' : 'rgba(66, 134, 214, 0.75)';
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(ex, ey);
      ctx.stroke();
    }

    // Recessed felt indentation on bump map
    const bGrad = bctx.createRadialGradient(cx, cy, 2, cx, cy, pipRadius);
    bGrad.addColorStop(0, '#242424');
    bGrad.addColorStop(1, '#888888');
    bctx.fillStyle = bGrad;
    bctx.beginPath();
    bctx.arc(cx, cy, pipRadius + 2, 0, Math.PI * 2);
    bctx.fill();
  }

  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.anisotropy = 4;

  return { map, bumpMap };
}

function makeGlassFaceTexture(value: number): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  // Luminous crystal ice-blue glass pane base
  const bg = ctx.createLinearGradient(0, 0, size, size);
  bg.addColorStop(0, '#e6f9ff');
  bg.addColorStop(0.45, '#b6ecff');
  bg.addColorStop(1, '#79d2fc');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, size, size);

  // Diagonal glossy glass specular streaks
  ctx.save();
  ctx.fillStyle = 'rgba(255, 255, 255, 0.42)';
  ctx.beginPath();
  ctx.moveTo(16, 0);
  ctx.lineTo(84, 0);
  ctx.lineTo(0, 84);
  ctx.lineTo(0, 16);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = 'rgba(255, 255, 255, 0.24)';
  ctx.beginPath();
  ctx.moveTo(120, 0);
  ctx.lineTo(156, 0);
  ctx.lineTo(0, 156);
  ctx.lineTo(0, 120);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Sharp glowing frosted crystal rim bevel
  const pad = 12;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.92)';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.roundRect(pad, pad, size - pad * 2, size - pad * 2, 24);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(14, 116, 174, 0.35)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(pad + 6, pad + 6, size - (pad + 6) * 2, size - (pad + 6) * 2, 20);
  ctx.stroke();

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bctx = bumpCanvas.getContext('2d')!;
  bctx.fillStyle = '#d4d4d4';
  bctx.fillRect(0, 0, size, size);

  // High-contrast etched crystal gemstone pips
  const pips = PIP_LAYOUTS[value] ?? PIP_LAYOUTS[1];
  const pipRadius = value === 1 ? 35 : 22;
  const isRuby = value === 1 || value === 4;

  for (const [nx, ny] of pips) {
    const cx = nx * size;
    const cy = ny * size;

    // Bright icy-white refractive halo so pips stay super crisp on transparent glass
    ctx.fillStyle = 'rgba(255, 255, 255, 0.78)';
    ctx.beginPath();
    ctx.arc(cx, cy, pipRadius + 4.5, 0, Math.PI * 2);
    ctx.fill();

    const pGrad = ctx.createRadialGradient(
      cx - pipRadius * 0.3,
      cy - pipRadius * 0.3,
      2,
      cx,
      cy,
      pipRadius
    );
    if (isRuby) {
      pGrad.addColorStop(0, '#ff9bb8');
      pGrad.addColorStop(0.45, '#f43f5e');
      pGrad.addColorStop(1, '#9f1239');
    } else {
      pGrad.addColorStop(0, '#60a5fa');
      pGrad.addColorStop(0.5, '#1d4ed8');
      pGrad.addColorStop(1, '#1e3a8a');
    }
    ctx.fillStyle = pGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, pipRadius, 0, Math.PI * 2);
    ctx.fill();

    // Specular jewel glint
    ctx.fillStyle = 'rgba(255, 255, 255, 0.82)';
    ctx.beginPath();
    ctx.arc(cx - pipRadius * 0.32, cy - pipRadius * 0.32, pipRadius * 0.25, 0, Math.PI * 2);
    ctx.fill();

    // Etched crystal groove on bump map
    const bGrad = bctx.createRadialGradient(cx, cy, 2, cx, cy, pipRadius);
    bGrad.addColorStop(0, '#404040');
    bGrad.addColorStop(1, '#d4d4d4');
    bctx.fillStyle = bGrad;
    bctx.beginPath();
    bctx.arc(cx, cy, pipRadius + 2, 0, Math.PI * 2);
    bctx.fill();
  }

  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.anisotropy = 4;

  return { map, bumpMap };
}

/**
 * Returns 6 MeshStandardMaterials (or MeshPhysicalMaterials for glass) in Three.js BoxGeometry order:
 *   0: +X (east = 3)
 *   1: -X (west = 4)
 *   2: +Y (top = 6)
 *   3: -Y (bottom = 1)
 *   4: +Z (south = 5)
 *   5: -Z (north = 2)
 */
export function createDiceMaterials(skin: DiceSkinId = 'classic'): THREE.MeshStandardMaterial[] {
  const order = [3, 4, 6, 1, 5, 2];
  return order.map((faceVal) => {
    if (skin === 'plush') {
      const { map, bumpMap } = makePlushFaceTexture(faceVal);
      return new THREE.MeshStandardMaterial({
        map,
        bumpMap,
        bumpScale: 0.09,
        roughness: 0.96,
        metalness: 0.0,
      });
    }
    if (skin === 'glass') {
      const { map, bumpMap } = makeGlassFaceTexture(faceVal);
      return new THREE.MeshPhysicalMaterial({
        map,
        bumpMap,
        bumpScale: 0.03,
        roughness: 0.05,
        metalness: 0.08,
        clearcoat: 1.0,
        clearcoatRoughness: 0.04,
        transparent: true,
        opacity: 0.74,
        emissive: new THREE.Color(0x38bdf8),
        emissiveIntensity: 0.14,
      });
    }
    const { map, bumpMap } = makeClassicFaceTexture(faceVal);
    return new THREE.MeshStandardMaterial({
      map,
      bumpMap,
      bumpScale: 0.04,
      roughness: 0.24,
      metalness: 0.04,
    });
  });
}

function makeFurShellTexture(
  value: number,
  layerIndex: number,
  layerCount: number
): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, size, size);

  const heightNorm = (layerIndex + 1) / layerCount; // 0..1 from root to tip
  const pips = PIP_LAYOUTS[value] ?? PIP_LAYOUTS[1];
  const pipRadius = (value === 1 ? 35 : 22) * (size / 256);

  // Deterministic per-face hair list so every single hair grows continuously from inner shell to outer tip!
  let seed = value * 4099 + 19;
  const nextRand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  // Root layers are darker rich sky-blue; outer tips catch bright sunlit pastel blue
  const rCol = Math.round(52 + heightNorm * 126);
  const gCol = Math.round(122 + heightNorm * 102);
  const bCol = Math.round(206 + heightNorm * 49);
  const strandRadius = (2.4 - heightNorm * 1.15);

  const totalHairs = 1550;
  for (let i = 0; i < totalHairs; i++) {
    const bx = nextRand() * size;
    const by = nextRand() * size;
    const maxH = 0.25 + nextRand() * 0.85; // natural uneven shaggy hair length
    const droopX = (nextRand() - 0.5) * 4.5;
    const droopY = (nextRand() - 0.35) * 4.5;
    const shadeJitter = (nextRand() - 0.5) * 26;

    if (heightNorm > maxH) continue;

    const hx = bx + droopX * heightNorm;
    const hy = by + droopY * heightNorm;

    // Leave clean recessed openings over the black felt dots (with wispy fringe near rim)
    let insidePip = false;
    for (const [nx, ny] of pips) {
      const px = nx * size;
      const py = ny * size;
      const d = Math.hypot(hx - px, hy - py);
      if (d < pipRadius * (0.86 + heightNorm * 0.1)) {
        insidePip = true;
        break;
      }
    }
    if (insidePip) continue;

    const cr = Math.max(0, Math.min(255, Math.round(rCol + shadeJitter)));
    const cg = Math.max(0, Math.min(255, Math.round(gCol + shadeJitter)));
    const cb = Math.max(0, Math.min(255, Math.round(bCol + shadeJitter * 0.6)));
    const alpha = Math.max(0.28, 0.92 - heightNorm * 0.42);

    ctx.fillStyle = `rgba(${cr},${cg},${cb},${alpha.toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(hx, hy, Math.max(0.95, strandRadius), 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 2;
  return tex;
}

/**
 * Builds extra 3D attachments mounted directly onto the hero dice mesh:
 *  - plushGroup: 7 concentric Multi-Layer Fur Shells for authentic shaggy American Fuzzy Dice silhouette
 *  - glassGroup: luminous crystal bevel wireframe + floating glowing crystal core inside the glass cube
 */
export function createDiceSkinAccessories(diceSize: number): {
  plushGroup: THREE.Group;
  glassGroup: THREE.Group;
  glassCore: THREE.Mesh;
} {
  // 1. Retro Fuzzy Dice: 7 concentric multi-layer 3D fur shells growing outward from the die
  const plushGroup = new THREE.Group();
  const order = [3, 4, 6, 1, 5, 2];
  const shellCount = 7;

  for (let layer = 0; layer < shellCount; layer++) {
    const heightNorm = (layer + 1) / shellCount;
    const shellSize = diceSize * (1 + 0.018 + heightNorm * 0.115);
    const shellGeo = new THREE.BoxGeometry(shellSize, shellSize, shellSize);
    const shellMats = order.map((faceVal) => {
      const map = makeFurShellTexture(faceVal, layer, shellCount);
      return new THREE.MeshStandardMaterial({
        map,
        transparent: true,
        alphaTest: 0.12,
        depthWrite: false,
        roughness: 0.96,
        metalness: 0.0,
      });
    });
    const shellMesh = new THREE.Mesh(shellGeo, shellMats);
    shellMesh.renderOrder = 3 + layer;
    plushGroup.add(shellMesh);
  }
  plushGroup.visible = false;

  // 2. Glass glowing edge highlights + inner floating crystal core
  const glassGroup = new THREE.Group();
  const edgeLines = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(diceSize + 0.015, diceSize + 0.015, diceSize + 0.015)),
    new THREE.LineBasicMaterial({
      color: 0xe6fbff,
      transparent: true,
      opacity: 0.88,
    })
  );
  glassGroup.add(edgeLines);

  const glassCore = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.36, 0),
    new THREE.MeshStandardMaterial({
      color: 0xe0f9ff,
      emissive: 0x38bdf8,
      emissiveIntensity: 1.4,
      roughness: 0.1,
      metalness: 0.35,
    })
  );
  glassGroup.add(glassCore);

  const innerRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.46, 0.032, 8, 22),
    new THREE.MeshBasicMaterial({
      color: 0xfff3b0,
      transparent: true,
      opacity: 0.72,
    })
  );
  innerRing.rotation.x = Math.PI * 0.35;
  glassCore.add(innerRing);

  glassGroup.visible = false;

  return { plushGroup, glassGroup, glassCore };
}

export function createTileTexture(
  primary: string,
  secondary: string,
  border: string
): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = primary;
  ctx.fillRect(0, 0, size, size);

  // Subtle organic speckles for tactile tabletop warmth
  ctx.fillStyle = secondary;
  for (let i = 0; i < 28; i++) {
    const x = ((i * 37) % 108) + 10;
    const y = ((i * 53) % 108) + 10;
    const r = (i % 3) + 2;
    ctx.globalAlpha = 0.22;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Inner beveled tile groove
  ctx.strokeStyle = border;
  ctx.lineWidth = 5;
  ctx.strokeRect(4, 4, size - 8, size - 8);

  // Subtle top-left sunlit highlight
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.24)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(7, size - 7);
  ctx.lineTo(7, 7);
  ctx.lineTo(size - 7, 7);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/**
 * Seamless tileable ocean surface texture with stylized wave crests, caustics & sunlit glints.
 */
export function createOceanSurfaceTexture(isSunset: boolean): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = isSunset ? '#256c8f' : '#1f8ec4';
  ctx.fillRect(0, 0, size, size);

  // Subtle turquoise / coral depth bands
  for (let i = 0; i < 18; i++) {
    const y = (i / 18) * size;
    const h = 10 + (i % 3) * 6;
    ctx.fillStyle = isSunset
      ? i % 2 === 0 ? 'rgba(245, 166, 107, 0.14)' : 'rgba(18, 65, 96, 0.18)'
      : i % 2 === 0 ? 'rgba(104, 224, 255, 0.18)' : 'rgba(12, 92, 140, 0.18)';
    ctx.fillRect(0, y, size, h);
  }

  // Wrap-around helper for seamless strokes & foam arcs
  const drawWrapped = (fn: (ox: number, oy: number) => void) => {
    for (const ox of [-size, 0, size]) {
      for (const oy of [-size, 0, size]) {
        fn(ox, oy);
      }
    }
  };

  let seed = isSunset ? 7717 : 3137;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  // Stylized wave caustic ribbons
  ctx.lineCap = 'round';
  for (let i = 0; i < 36; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const len = 26 + rand() * 44;
    const amp = 4 + rand() * 7;
    const alpha = 0.18 + rand() * 0.28;
    ctx.strokeStyle = isSunset
      ? `rgba(255, 226, 178, ${alpha.toFixed(2)})`
      : `rgba(218, 250, 255, ${alpha.toFixed(2)})`;
    ctx.lineWidth = 2 + rand() * 2.8;

    drawWrapped((ox, oy) => {
      ctx.beginPath();
      ctx.moveTo(x + ox, y + oy);
      ctx.quadraticCurveTo(x + ox + len * 0.5, y + oy - amp, x + ox + len, y + oy);
      ctx.stroke();
    });
  }

  // Crisp sunlit sparkle glints on wave crests
  for (let i = 0; i < 55; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 1.4 + rand() * 2.6;
    ctx.fillStyle = isSunset ? 'rgba(255, 240, 200, 0.55)' : 'rgba(255, 255, 255, 0.62)';
    drawWrapped((ox, oy) => {
      ctx.beginPath();
      ctx.ellipse(x + ox, y + oy, r * 2.1, r * 0.85, 0, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(13, 13);
  tex.anisotropy = 4;
  return tex;
}

/**
 * Seamless billowing cloud-sea texture with sunlit ivory crests & soft cerulean troughs.
 */
export function createCloudSeaTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#c8e3fc';
  ctx.fillRect(0, 0, size, size);

  let seed = 8821;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  // Layered wrap-around soft cumulus puffs
  for (let i = 0; i < 42; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 24 + rand() * 44;
    const isWarm = i % 4 === 0;

    for (const ox of [-size, 0, size]) {
      for (const oy of [-size, 0, size]) {
        const cx = x + ox;
        const cy = y + oy;
        if (cx + r < 0 || cx - r > size || cy + r < 0 || cy - r > size) continue;
        const grad = ctx.createRadialGradient(cx - r * 0.18, cy - r * 0.2, r * 0.08, cx, cy, r);
        if (isWarm) {
          grad.addColorStop(0, 'rgba(255, 250, 232, 0.78)');
          grad.addColorStop(0.55, 'rgba(255, 244, 218, 0.36)');
          grad.addColorStop(1, 'rgba(200, 227, 252, 0)');
        } else {
          grad.addColorStop(0, 'rgba(255, 255, 255, 0.84)');
          grad.addColorStop(0.58, 'rgba(235, 246, 255, 0.42)');
          grad.addColorStop(1, 'rgba(186, 218, 250, 0)');
        }
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(7, 7);
  tex.anisotropy = 4;
  return tex;
}

/**
 * Seamless Voronoi cellular molten magma texture with cooled dark basalt plates
 * separated by glowing crimson-orange-gold lava veins.
 */
export function createLavaSurfaceTexture(): {
  map: THREE.CanvasTexture;
  emissiveMap: THREE.CanvasTexture;
} {
  const size = 256;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const cCtx = colorCanvas.getContext('2d')!;
  const cImg = cCtx.createImageData(size, size);

  const emisCanvas = document.createElement('canvas');
  emisCanvas.width = size;
  emisCanvas.height = size;
  const eCtx = emisCanvas.getContext('2d')!;
  const eImg = eCtx.createImageData(size, size);

  // Deterministic tileable cell centers
  let seed = 6661;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  const cellCount = 26;
  const pts: Array<[number, number]> = [];
  for (let i = 0; i < cellCount; i++) {
    pts.push([rand() * size, rand() * size]);
  }

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      let d1 = 1e9;
      let d2 = 1e9;
      for (let i = 0; i < cellCount; i++) {
        let dx = Math.abs(x - pts[i][0]);
        let dy = Math.abs(y - pts[i][1]);
        if (dx > size * 0.5) dx = size - dx;
        if (dy > size * 0.5) dy = size - dy;
        const dist = Math.hypot(dx, dy);
        if (dist < d1) {
          d2 = d1;
          d1 = dist;
        } else if (dist < d2) {
          d2 = dist;
        }
      }

      // Edge factor: small (d2 - d1) means right on a glowing magma fissure!
      const edge = d2 - d1;
      const crack = Math.max(0, Math.min(1, 1 - edge / 11.5));
      const hotCore = Math.pow(crack, 2.2);
      const midGlow = Math.pow(crack, 1.15);

      const idx = (y * size + x) * 4;
      // Basalt crust base -> bright orange-gold incandescent veins
      const r = Math.min(255, Math.round(48 + midGlow * 198 + hotCore * 60));
      const g = Math.min(255, Math.round(18 + midGlow * 86 + hotCore * 145));
      const b = Math.min(255, Math.round(22 + hotCore * 62));

      cImg.data[idx] = r;
      cImg.data[idx + 1] = g;
      cImg.data[idx + 2] = b;
      cImg.data[idx + 3] = 255;

      // Emissive map: dark crust stays dim while veins blaze brightly
      eImg.data[idx] = Math.min(255, Math.round(28 + midGlow * 227));
      eImg.data[idx + 1] = Math.min(255, Math.round(6 + midGlow * 115 + hotCore * 134));
      eImg.data[idx + 2] = Math.min(255, Math.round(4 + hotCore * 75));
      eImg.data[idx + 3] = 255;
    }
  }

  cCtx.putImageData(cImg, 0, 0);
  eCtx.putImageData(eImg, 0, 0);

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(9, 9);
  map.anisotropy = 4;

  const emissiveMap = new THREE.CanvasTexture(emisCanvas);
  emissiveMap.colorSpace = THREE.SRGBColorSpace;
  emissiveMap.wrapS = THREE.RepeatWrapping;
  emissiveMap.wrapT = THREE.RepeatWrapping;
  emissiveMap.repeat.set(9, 9);
  emissiveMap.anisotropy = 4;

  return { map, emissiveMap };
}

