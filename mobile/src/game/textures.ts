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

  // Cozy marshmallow-peach plush fleece base
  const bg = ctx.createRadialGradient(size * 0.45, size * 0.4, 16, size * 0.5, size * 0.5, size * 0.74);
  bg.addColorStop(0, '#fff5eb');
  bg.addColorStop(0.68, '#f6d8c4');
  bg.addColorStop(1, '#e2b59b');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, size, size);

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bctx = bumpCanvas.getContext('2d')!;
  bctx.fillStyle = '#969696';
  bctx.fillRect(0, 0, size, size);

  // Deterministic fuzzy micro-fibers across both color and bump maps
  let seed = value * 997 + 41;
  const nextRand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let i = 0; i < 820; i++) {
    const x = nextRand() * size;
    const y = nextRand() * size;
    const len = 5 + nextRand() * 9;
    const ang = nextRand() * Math.PI * 2;
    const x2 = x + Math.cos(ang) * len;
    const y2 = y + Math.sin(ang) * len;

    ctx.strokeStyle = i % 3 === 0
      ? 'rgba(255, 250, 244, 0.55)'
      : i % 3 === 1
        ? 'rgba(196, 134, 102, 0.28)'
        : 'rgba(244, 184, 162, 0.36)';
    ctx.lineWidth = 1.6 + nextRand() * 1.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    bctx.strokeStyle = i % 2 === 0 ? '#dfdfdf' : '#585858';
    bctx.lineWidth = 2.1;
    bctx.beginPath();
    bctx.moveTo(x, y);
    bctx.lineTo(x2, y2);
    bctx.stroke();
  }

  // Hand-stitched plush seam border
  const pad = 20;
  ctx.save();
  ctx.strokeStyle = 'rgba(176, 108, 76, 0.72)';
  ctx.lineWidth = 4.5;
  ctx.lineCap = 'round';
  ctx.setLineDash([12, 9]);
  ctx.beginPath();
  ctx.roundRect(pad, pad, size - pad * 2, size - pad * 2, 34);
  ctx.stroke();
  ctx.restore();

  // Embroidered cozy yarn pips
  const pips = PIP_LAYOUTS[value] ?? PIP_LAYOUTS[1];
  const pipRadius = value === 1 ? 35 : 22;
  const isBerry = value === 1 || value === 4;

  for (const [nx, ny] of pips) {
    const cx = nx * size;
    const cy = ny * size;

    // Soft stitched halo under yarn button
    ctx.fillStyle = 'rgba(128, 74, 52, 0.24)';
    ctx.beginPath();
    ctx.arc(cx, cy + 3, pipRadius + 4, 0, Math.PI * 2);
    ctx.fill();

    const pGrad = ctx.createRadialGradient(
      cx - pipRadius * 0.25,
      cy - pipRadius * 0.25,
      3,
      cx,
      cy,
      pipRadius
    );
    if (isBerry) {
      pGrad.addColorStop(0, '#ff8694');
      pGrad.addColorStop(0.55, '#e24f62');
      pGrad.addColorStop(1, '#a6283a');
    } else {
      pGrad.addColorStop(0, '#856050');
      pGrad.addColorStop(0.55, '#593c30');
      pGrad.addColorStop(1, '#362119');
    }
    ctx.fillStyle = pGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, pipRadius, 0, Math.PI * 2);
    ctx.fill();

    // Cute stitched cross-thread accent inside each yarn pip
    ctx.strokeStyle = 'rgba(255, 244, 234, 0.48)';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    const r = pipRadius * 0.36;
    ctx.beginPath();
    ctx.moveTo(cx - r, cy - r);
    ctx.lineTo(cx + r, cy + r);
    ctx.moveTo(cx + r, cy - r);
    ctx.lineTo(cx - r, cy + r);
    ctx.stroke();

    // Raised embroidered puff on bump map
    const bGrad = bctx.createRadialGradient(cx, cy, 2, cx, cy, pipRadius);
    bGrad.addColorStop(0, '#ffffff');
    bGrad.addColorStop(0.8, '#cccccc');
    bGrad.addColorStop(1, '#969696');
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

/**
 * Builds extra 3D attachments mounted directly onto the hero dice mesh:
 *  - plushGroup: fluffy plush corner pompoms & soft seam puffs for a pillowy stuffed-toy silhouette
 *  - glassGroup: luminous crystal bevel wireframe + floating glowing crystal core inside the glass cube
 */
export function createDiceSkinAccessories(diceSize: number): {
  plushGroup: THREE.Group;
  glassGroup: THREE.Group;
  glassCore: THREE.Mesh;
} {
  const half = diceSize / 2;

  // 1. Plush puffy corner & edge fur puffs
  const plushGroup = new THREE.Group();
  const puffMat = new THREE.MeshStandardMaterial({
    color: 0xf7dac6,
    roughness: 0.96,
    metalness: 0.0,
  });
  const cornerGeo = new THREE.SphereGeometry(0.19, 10, 10);
  const edgeGeo = new THREE.SphereGeometry(0.135, 8, 8);

  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const puff = new THREE.Mesh(cornerGeo, puffMat);
        puff.position.set(sx * (half - 0.03), sy * (half - 0.03), sz * (half - 0.03));
        puff.castShadow = true;
        plushGroup.add(puff);
      }
    }
  }
  const edgeOffsets = [-0.36, 0, 0.36];
  for (const a of [-1, 1]) {
    for (const b of [-1, 1]) {
      for (const t of edgeOffsets) {
        const px = new THREE.Mesh(edgeGeo, puffMat);
        px.position.set(t, a * (half - 0.02), b * (half - 0.02));
        plushGroup.add(px);

        const py = new THREE.Mesh(edgeGeo, puffMat);
        py.position.set(a * (half - 0.02), t, b * (half - 0.02));
        plushGroup.add(py);

        const pz = new THREE.Mesh(edgeGeo, puffMat);
        pz.position.set(a * (half - 0.02), b * (half - 0.02), t);
        plushGroup.add(pz);
      }
    }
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
