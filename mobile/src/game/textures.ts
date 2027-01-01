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

function drawCatPaw(
  ctx: CanvasRenderingContext2D,
  bctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  accentCoral: boolean
): void {
  const lightHex = accentCoral ? '#ffadc9' : '#ff9ec2';
  const midHex = accentCoral ? '#ff5c93' : '#f25c94';
  const deepHex = accentCoral ? '#d92f6c' : '#cf3873';

  // Soft blush halo behind the paw print
  const halo = ctx.createRadialGradient(cx, cy, r * 0.2, cx, cy, r * 1.28);
  halo.addColorStop(0, 'rgba(255, 166, 200, 0.28)');
  halo.addColorStop(1, 'rgba(255, 166, 200, 0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(cx, cy, r * 1.28, 0, Math.PI * 2);
  ctx.fill();

  // Helper to paint one plump glossy pink bean (color + raised bump)
  const paintBean = (
    bx: number,
    by: number,
    rx: number,
    ry: number,
    rot: number
  ) => {
    ctx.save();
    ctx.translate(bx, by);
    ctx.rotate(rot);

    // Subtle warm drop shadow
    ctx.fillStyle = 'rgba(170, 56, 98, 0.22)';
    ctx.beginPath();
    ctx.ellipse(0, ry * 0.16, rx * 1.04, ry * 1.02, 0, 0, Math.PI * 2);
    ctx.fill();

    // Plump glossy pink toe bean
    const grad = ctx.createRadialGradient(-rx * 0.26, -ry * 0.3, rx * 0.08, 0, 0, Math.max(rx, ry) * 1.15);
    grad.addColorStop(0, lightHex);
    grad.addColorStop(0.58, midHex);
    grad.addColorStop(1, deepHex);
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();

    // Glossy specular shine dot
    ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
    ctx.beginPath();
    ctx.ellipse(-rx * 0.28, -ry * 0.32, rx * 0.28, ry * 0.2, -0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Raised pillowy bump height for 3D squishy toe-bean highlight
    bctx.save();
    bctx.translate(bx, by);
    bctx.rotate(rot);
    const bGrad = bctx.createRadialGradient(0, 0, 1, 0, 0, Math.max(rx, ry));
    bGrad.addColorStop(0, '#f4f4f4');
    bGrad.addColorStop(0.75, '#cccccc');
    bGrad.addColorStop(1, '#787878');
    bctx.fillStyle = bGrad;
    bctx.beginPath();
    bctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    bctx.fill();
    bctx.restore();
  };

  // 4 cute arched oval pink toe beans above the main palm pad
  const toes: Array<[number, number, number, number, number]> = [
    [-0.76, -0.32, 0.24, 0.32, -0.44],
    [-0.27, -0.72, 0.25, 0.34, -0.15],
    [0.27, -0.72, 0.25, 0.34, 0.15],
    [0.76, -0.32, 0.24, 0.32, 0.44],
  ];
  for (const [ox, oy, rx, ry, rot] of toes) {
    paintBean(cx + ox * r, cy + oy * r, rx * r, ry * r, rot);
  }

  // Main plump trilobed palm pad (heart-bean silhouette)
  const drawMainPath = (targetCtx: CanvasRenderingContext2D, dy = 0) => {
    const py = cy + r * 0.28 + dy;
    targetCtx.beginPath();
    targetCtx.moveTo(cx, py - r * 0.42);
    targetCtx.bezierCurveTo(
      cx + r * 0.34, py - r * 0.42,
      cx + r * 0.62, py - r * 0.04,
      cx + r * 0.54, py + r * 0.26
    );
    targetCtx.bezierCurveTo(
      cx + r * 0.46, py + r * 0.52,
      cx + r * 0.14, py + r * 0.48,
      cx, py + r * 0.35
    );
    targetCtx.bezierCurveTo(
      cx - r * 0.14, py + r * 0.48,
      cx - r * 0.46, py + r * 0.52,
      cx - r * 0.54, py + r * 0.26
    );
    targetCtx.bezierCurveTo(
      cx - r * 0.62, py - r * 0.04,
      cx - r * 0.34, py - r * 0.42,
      cx, py - r * 0.42
    );
    targetCtx.closePath();
  };

  // Main pad shadow
  ctx.fillStyle = 'rgba(170, 56, 98, 0.24)';
  drawMainPath(ctx, r * 0.08);
  ctx.fill();

  // Main pad glossy fill
  const mGrad = ctx.createRadialGradient(
    cx - r * 0.18,
    cy + r * 0.1,
    r * 0.08,
    cx,
    cy + r * 0.28,
    r * 0.68
  );
  mGrad.addColorStop(0, lightHex);
  mGrad.addColorStop(0.56, midHex);
  mGrad.addColorStop(1, deepHex);
  ctx.fillStyle = mGrad;
  drawMainPath(ctx, 0);
  ctx.fill();

  // Main pad highlight crescent
  ctx.fillStyle = 'rgba(255, 255, 255, 0.68)';
  ctx.beginPath();
  ctx.ellipse(cx - r * 0.17, cy + r * 0.12, r * 0.17, r * 0.1, -0.35, 0, Math.PI * 2);
  ctx.fill();

  // Main pad raised bump height
  const mbGrad = bctx.createRadialGradient(cx, cy + r * 0.28, r * 0.08, cx, cy + r * 0.28, r * 0.62);
  mbGrad.addColorStop(0, '#f8f8f8');
  mbGrad.addColorStop(0.75, '#cecece');
  mbGrad.addColorStop(1, '#787878');
  bctx.fillStyle = mbGrad;
  drawMainPath(bctx, 0);
  bctx.fill();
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

  // Soft milky-cream blush ceramic base
  const bg = ctx.createRadialGradient(size * 0.42, size * 0.36, 14, size * 0.5, size * 0.5, size * 0.78);
  bg.addColorStop(0, '#fffdfb');
  bg.addColorStop(0.62, '#fff1ec');
  bg.addColorStop(1, '#fad8df');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, size, size);

  // Cute soft pastel-pink rounded frame
  ctx.strokeStyle = 'rgba(244, 128, 168, 0.42)';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.roundRect(10, 10, size - 20, size - 20, 32);
  ctx.stroke();

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bctx = bumpCanvas.getContext('2d')!;
  bctx.fillStyle = '#787878';
  bctx.fillRect(0, 0, size, size);

  const pips = PIP_LAYOUTS[value] ?? PIP_LAYOUTS[1];
  const isAccent = value === 1 || value === 4;
  const pawScale = value === 1 ? 54 : value === 6 ? 24 : 27;

  for (const [nx, ny] of pips) {
    drawCatPaw(ctx, bctx, nx * size, ny * size + (value === 1 ? 6 : 2), pawScale, isAccent);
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
      return new THREE.MeshPhysicalMaterial({
        map,
        bumpMap,
        bumpScale: 0.06,
        roughness: 0.22,
        metalness: 0.02,
        clearcoat: 0.72,
        clearcoatRoughness: 0.14,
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

/**
 * Builds extra 3D attachments mounted directly onto the hero dice mesh:
 *  - plushGroup: delicate blossom-pink rim edge highlights for the Cat Paw Dice skin
 *  - glassGroup: luminous crystal bevel wireframe + floating glowing crystal core inside the glass cube
 */
export function createDiceSkinAccessories(diceSize: number): {
  plushGroup: THREE.Group;
  glassGroup: THREE.Group;
  glassCore: THREE.Mesh;
} {
  // 1. Cat Paw Dice: soft pastel-pink glossy rim highlight
  const plushGroup = new THREE.Group();
  const pinkEdges = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(diceSize + 0.012, diceSize + 0.012, diceSize + 0.012)),
    new THREE.LineBasicMaterial({
      color: 0xffa6c9,
      transparent: true,
      opacity: 0.85,
    })
  );
  plushGroup.add(pinkEdges);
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
