import * as THREE from 'three';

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

function makeDiceFaceTexture(value: number): {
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

/**
 * Returns 6 MeshStandardMaterials in Three.js BoxGeometry order:
 *   0: +X (east = 3)
 *   1: -X (west = 4)
 *   2: +Y (top = 6)
 *   3: -Y (bottom = 1)
 *   4: +Z (south = 5)
 *   5: -Z (north = 2)
 */
export function createDiceMaterials(): THREE.MeshStandardMaterial[] {
  const order = [3, 4, 6, 1, 5, 2];
  return order.map((faceVal) => {
    const { map, bumpMap } = makeDiceFaceTexture(faceVal);
    return new THREE.MeshStandardMaterial({
      map,
      bumpMap,
      bumpScale: 0.04,
      roughness: 0.24,
      metalness: 0.04,
    });
  });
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
