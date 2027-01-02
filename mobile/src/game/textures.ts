import * as THREE from 'three';
import type { DiceSkinId } from '../types';

// Pip positions tucked comfortably inside the flat central face of RoundedBoxGeometry
const PIP_LAYOUTS: Record<number, Array<[number, number]>> = {
  1: [[0.5, 0.5]],
  2: [
    [0.29, 0.29],
    [0.71, 0.71],
  ],
  3: [
    [0.28, 0.28],
    [0.5, 0.5],
    [0.72, 0.72],
  ],
  4: [
    [0.29, 0.29],
    [0.71, 0.29],
    [0.29, 0.71],
    [0.71, 0.71],
  ],
  5: [
    [0.28, 0.28],
    [0.72, 0.28],
    [0.5, 0.5],
    [0.28, 0.72],
    [0.72, 0.72],
  ],
  6: [
    [0.29, 0.26],
    [0.71, 0.26],
    [0.29, 0.5],
    [0.71, 0.5],
    [0.29, 0.74],
    [0.71, 0.74],
  ],
};

/**
 * Generates an analytical tangent-space normalMap and roughnessMap where every pip
 * is sculpted as a true spherical concave indentation with a micro-chamfered rim lip.
 */
function buildRecessedMaps(
  size: number,
  pips: Array<[number, number]>,
  pipRadius: number,
  baseRoughness: number,
  pipRoughness: number,
  cavityDepth = 0.88
): {
  normalMap: THREE.DataTexture;
  roughnessMap: THREE.CanvasTexture;
} {
  const data = new Uint8Array(size * size * 4);
  const pipCenters = pips.map(([nx, ny]) => [nx * size, ny * size] as const);
  const outerLip = pipRadius * 1.18;
  const invR = 1 / pipRadius;

  // Frame groove parameters (subtle recessed bevel border around the face)
  const pad = size * 0.085;
  const innerHalf = size * 0.5 - pad;

  for (let y = 0; y < size; y++) {
    // Flip Y for DataTexture (row 0 = bottom in GL UV space, while canvas row 0 = top)
    const canvasY = size - 1 - y;
    for (let x = 0; x < size; x++) {
      let nx = 0;
      let ny = 0;

      // Subtle cushioned perimeter bevel near outer edge of face
      const fx = Math.abs(x - size * 0.5) - innerHalf;
      const fy = Math.abs(canvasY - size * 0.5) - innerHalf;
      if (fx > 0 && fx < pad * 0.65) {
        const t = fx / (pad * 0.65);
        const s = Math.sin(t * Math.PI) * 0.14;
        nx += x < size * 0.5 ? -s : s;
      }
      if (fy > 0 && fy < pad * 0.65) {
        const t = fy / (pad * 0.65);
        const s = Math.sin(t * Math.PI) * 0.14;
        // Canvas top (canvasY < mid) tilts +V (+ny), bottom tilts -V (-ny)
        ny += canvasY < size * 0.5 ? s : -s;
      }

      // Concave hemispherical dimple per pip
      for (let i = 0; i < pipCenters.length; i++) {
        const cx = pipCenters[i][0];
        const cy = pipCenters[i][1];
        const dxPx = x - cx;
        const dyPx = canvasY - cy;
        const distSq = dxPx * dxPx + dyPx * dyPx;
        if (distSq >= outerLip * outerLip) continue;

        const dist = Math.sqrt(distSq);
        if (dist < pipRadius) {
          // Inside spherical bowl: h(u) = -depth * (1 - u^2)^1.1
          // Normal points INWARD toward center -> left wall (+nx), right wall (-nx),
          // bottom wall in canvas (dyPx > 0) points UP in UV (+ny) to catch overhead light!
          const u = dist * invR; // 0..1
          const slope = cavityDepth * u * Math.pow(Math.max(0.06, 1 - u * u * 0.82), -0.35);
          if (dist > 0.001) {
            const ux = dxPx / dist;
            const uy = dyPx / dist;
            nx = -ux * slope;
            ny = uy * slope;
          }
        } else {
          // Smooth chamfered rim lip rolling into the cavity (1.0 .. 1.18)
          const lipT = (dist - pipRadius) / (outerLip - pipRadius); // 0..1
          const lipSlope = cavityDepth * 0.36 * (1 - lipT) * (1 - lipT);
          const ux = dxPx / dist;
          const uy = dyPx / dist;
          nx = -ux * lipSlope;
          ny = uy * lipSlope;
        }
        break;
      }

      // Clamp and normalize tangent-space normal
      const len2 = nx * nx + ny * ny;
      let nz = 1;
      if (len2 > 0.88) {
        const scale = Math.sqrt(0.88 / len2);
        nx *= scale;
        ny *= scale;
        nz = Math.sqrt(0.12);
      } else {
        nz = Math.sqrt(1 - len2);
      }

      const idx = (y * size + x) * 4;
      data[idx] = Math.round((nx * 0.5 + 0.5) * 255);
      data[idx + 1] = Math.round((ny * 0.5 + 0.5) * 255);
      data[idx + 2] = Math.round((nz * 0.5 + 0.5) * 255);
      data[idx + 3] = 255;
    }
  }

  const normalMap = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  normalMap.colorSpace = THREE.NoColorSpace;
  normalMap.anisotropy = 4;
  normalMap.needsUpdate = true;

  // Matching roughnessMap: smooth satin face, glossy enamel concave bowls
  const rCanvas = document.createElement('canvas');
  rCanvas.width = size;
  rCanvas.height = size;
  const rctx = rCanvas.getContext('2d')!;
  const baseVal = Math.round(baseRoughness * 255);
  const pipVal = Math.round(pipRoughness * 255);
  rctx.fillStyle = `rgb(${baseVal},${baseVal},${baseVal})`;
  rctx.fillRect(0, 0, size, size);

  for (const [cx, cy] of pipCenters) {
    const g = rctx.createRadialGradient(cx, cy, pipRadius * 0.1, cx, cy, pipRadius * 1.15);
    g.addColorStop(0, `rgb(${pipVal},${pipVal},${pipVal})`);
    g.addColorStop(0.82, `rgb(${Math.min(255, pipVal + 18)},${Math.min(255, pipVal + 18)},${Math.min(255, pipVal + 18)})`);
    g.addColorStop(1, `rgb(${baseVal},${baseVal},${baseVal})`);
    rctx.fillStyle = g;
    rctx.beginPath();
    rctx.arc(cx, cy, pipRadius * 1.15, 0, Math.PI * 2);
    rctx.fill();
  }

  const roughnessMap = new THREE.CanvasTexture(rCanvas);
  roughnessMap.anisotropy = 4;

  return { normalMap, roughnessMap };
}

function drawConcavePip(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  palette: {
    rimLight: string;
    rimDark: string;
    deepWall: string;
    midFill: string;
    floorBounce: string;
    crescent: string;
  }
): void {
  // 1. Subtle outer recessed rim bevel (dark upper-left edge, bright lower-right catch-light)
  const rimGrad = ctx.createLinearGradient(cx - r * 1.12, cy - r * 1.12, cx + r * 1.12, cy + r * 1.12);
  rimGrad.addColorStop(0, palette.rimDark);
  rimGrad.addColorStop(0.46, 'rgba(0,0,0,0)');
  rimGrad.addColorStop(1, palette.rimLight);
  ctx.fillStyle = rimGrad;
  ctx.beginPath();
  ctx.arc(cx, cy, r * 1.14, 0, Math.PI * 2);
  ctx.fill();

  // 2. Concave carved bowl fill: light hits the LOWER-RIGHT inner floor while UPPER-LEFT falls in deep shadow
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.clip();

  const bowlGrad = ctx.createRadialGradient(
    cx + r * 0.28,
    cy + r * 0.3,
    r * 0.08,
    cx,
    cy,
    r * 1.18
  );
  bowlGrad.addColorStop(0, palette.floorBounce);
  bowlGrad.addColorStop(0.52, palette.midFill);
  bowlGrad.addColorStop(1, palette.deepWall);
  ctx.fillStyle = bowlGrad;
  ctx.fillRect(cx - r - 2, cy - r - 2, (r + 2) * 2, (r + 2) * 2);

  // 3. Cast inner cavity shadow along upper-left rim (unmistakable recessed depth cue)
  const shadowGrad = ctx.createLinearGradient(cx - r, cy - r, cx + r * 0.55, cy + r * 0.55);
  shadowGrad.addColorStop(0, 'rgba(0, 0, 0, 0.54)');
  shadowGrad.addColorStop(0.42, 'rgba(0, 0, 0, 0.14)');
  shadowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = shadowGrad;
  ctx.fillRect(cx - r - 2, cy - r - 2, (r + 2) * 2, (r + 2) * 2);

  // 4. Lower-right curved enamel gleam inside the recessed pit
  ctx.strokeStyle = palette.crescent;
  ctx.lineWidth = Math.max(2.2, r * 0.13);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.78, Math.PI * 0.08, Math.PI * 0.44);
  ctx.stroke();

  // 5. Crisp inner rim edge shadow so cavity boundary feels precision-drilled
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.24)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, r - 0.5, 0, Math.PI * 2);
  ctx.stroke();

  ctx.restore();
}

function makeClassicFaceTexture(value: number): {
  map: THREE.CanvasTexture;
  normalMap: THREE.DataTexture;
  roughnessMap: THREE.CanvasTexture;
} {
  const size = 384;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  // Luxury warm pearl-ivory porcelain base with soft ambient occlusion toward rounded corners
  const bg = ctx.createRadialGradient(
    size * 0.44,
    size * 0.4,
    size * 0.06,
    size * 0.5,
    size * 0.5,
    size * 0.74
  );
  bg.addColorStop(0, '#fffef9');
  bg.addColorStop(0.58, '#f8f2e4');
  bg.addColorStop(0.86, '#eadec9');
  bg.addColorStop(1, '#d9c8ac');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, size, size);

  // Delicate luxury double-bevel inner contour (subtle gold-champagne hairline + ivory highlight)
  const pad = 28;
  const rad = 44;
  ctx.strokeStyle = 'rgba(155, 130, 96, 0.22)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(pad, pad, size - pad * 2, size - pad * 2, rad);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.65)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(pad + 4, pad + 4, size - (pad + 4) * 2, size - (pad + 4) * 2, rad - 3);
  ctx.stroke();

  const pips = PIP_LAYOUTS[value] ?? PIP_LAYOUTS[1];
  const pipRadius = value === 1 ? 50 : 30;
  const isRed = value === 1 || value === 4;

  const palette = isRed
    ? {
        rimLight: 'rgba(255, 255, 255, 0.85)',
        rimDark: 'rgba(110, 74, 48, 0.34)',
        deepWall: '#6b0d09',
        midFill: '#c9261e',
        floorBounce: '#f24f42',
        crescent: 'rgba(255, 206, 198, 0.48)',
      }
    : {
        rimLight: 'rgba(255, 255, 255, 0.85)',
        rimDark: 'rgba(105, 86, 62, 0.34)',
        deepWall: '#090d14',
        midFill: '#1c2636',
        floorBounce: '#3b4a62',
        crescent: 'rgba(205, 224, 250, 0.36)',
      };

  for (const [nx, ny] of pips) {
    drawConcavePip(ctx, nx * size, ny * size, pipRadius, palette);
  }

  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;

  const { normalMap, roughnessMap } = buildRecessedMaps(size, pips, pipRadius, 0.24, 0.12, 0.92);

  return { map, normalMap, roughnessMap };
}

function makeSlimeFaceTexture(value: number): {
  map: THREE.CanvasTexture;
  normalMap: THREE.DataTexture;
  roughnessMap: THREE.CanvasTexture;
} {
  const size = 384;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  // Juicy semi-translucent aqua-blue slime jelly base (richer & not overly transparent)
  const bg = ctx.createRadialGradient(
    size * 0.4,
    size * 0.34,
    size * 0.06,
    size * 0.5,
    size * 0.5,
    size * 0.76
  );
  bg.addColorStop(0, '#c2f3ff');
  bg.addColorStop(0.42, '#4cc4ff');
  bg.addColorStop(0.8, '#1d82e0');
  bg.addColorStop(1, '#1253a8');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, size, size);

  // Glossy wet-jelly top-left sheen highlight
  ctx.save();
  ctx.translate(size * 0.25, size * 0.16);
  ctx.rotate(-0.32);
  const sheen = ctx.createRadialGradient(0, 0, 2, 0, 0, size * 0.19);
  sheen.addColorStop(0, 'rgba(255, 255, 255, 0.58)');
  sheen.addColorStop(0.65, 'rgba(220, 246, 255, 0.24)');
  sheen.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = sheen;
  ctx.beginPath();
  ctx.ellipse(0, 0, size * 0.19, size * 0.08, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Cute suspended jelly air bubbles tucked around the edges so they never clash with pips
  const bubbles: Array<[number, number, number]> = [
    [0.82, 0.16, 15],
    [0.87, 0.24, 8],
    [0.16, 0.83, 13],
    [0.24, 0.87, 7],
    [0.84, 0.82, 11],
    [0.15, 0.2, 9],
    [0.5, 0.13, 7],
    [0.52, 0.87, 8],
  ];
  for (const [bx, by, br] of bubbles) {
    const cx = bx * size;
    const cy = by * size;
    const bGrad = ctx.createRadialGradient(cx - br * 0.3, cy - br * 0.3, 1, cx, cy, br);
    bGrad.addColorStop(0, 'rgba(240, 252, 255, 0.56)');
    bGrad.addColorStop(0.7, 'rgba(182, 236, 255, 0.24)');
    bGrad.addColorStop(1, 'rgba(14, 72, 148, 0.22)');
    ctx.fillStyle = bGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, br, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(255, 255, 255, 0.82)';
    ctx.beginPath();
    ctx.arc(cx - br * 0.32, cy - br * 0.32, br * 0.26, 0, Math.PI * 2);
    ctx.fill();
  }

  // Soft glossy rounded jelly bevel frame
  const pad = 22;
  ctx.strokeStyle = 'rgba(220, 248, 255, 0.78)';
  ctx.lineWidth = 5.5;
  ctx.beginPath();
  ctx.roundRect(pad, pad, size - pad * 2, size - pad * 2, 42);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(10, 52, 112, 0.32)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(pad + 6, pad + 6, size - (pad + 6) * 2, size - (pad + 6) * 2, 36);
  ctx.stroke();

  const pips = PIP_LAYOUTS[value] ?? PIP_LAYOUTS[1];
  const pipRadius = value === 1 ? 50 : 30;
  const isRuby = value === 1 || value === 4;

  // Deep dark recessed pips for crisp legibility on aqua-blue slime jelly
  const palette = isRuby
    ? {
        rimLight: 'rgba(226, 248, 255, 0.9)',
        rimDark: 'rgba(8, 38, 92, 0.48)',
        deepWall: '#330308',
        midFill: '#961020',
        floorBounce: '#db273a',
        crescent: 'rgba(255, 206, 214, 0.62)',
      }
    : {
        rimLight: 'rgba(226, 248, 255, 0.9)',
        rimDark: 'rgba(6, 28, 72, 0.5)',
        deepWall: '#030a1c',
        midFill: '#0a1e47',
        floorBounce: '#183d82',
        crescent: 'rgba(186, 232, 255, 0.56)',
      };

  for (const [nx, ny] of pips) {
    ctx.fillStyle = 'rgba(224, 248, 255, 0.46)';
    ctx.beginPath();
    ctx.arc(nx * size, ny * size, pipRadius * 1.13, 0, Math.PI * 2);
    ctx.fill();

    drawConcavePip(ctx, nx * size, ny * size, pipRadius, palette);
  }

  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;

  const { normalMap, roughnessMap } = buildRecessedMaps(size, pips, pipRadius, 0.08, 0.16, 0.9);

  return { map, normalMap, roughnessMap };
}

/**
 * Returns 6 MeshPhysicalMaterials in Three.js BoxGeometry / RoundedBoxGeometry order:
 *   0: +X (east = 3)
 *   1: -X (west = 4)
 *   2: +Y (top = 6)
 *   3: -Y (bottom = 1)
 *   4: +Z (south = 5)
 *   5: -Z (north = 2)
 */
export function createDiceMaterials(skin: DiceSkinId = 'classic'): THREE.MeshPhysicalMaterial[] {
  const order = [3, 4, 6, 1, 5, 2];
  return order.map((faceVal) => {
    if (skin === 'slime') {
      const { map, normalMap, roughnessMap } = makeSlimeFaceTexture(faceVal);
      return new THREE.MeshPhysicalMaterial({
        map,
        normalMap,
        normalScale: new THREE.Vector2(1.42, 1.42),
        roughnessMap,
        roughness: 0.9,
        metalness: 0.03,
        clearcoat: 1.0,
        clearcoatRoughness: 0.06,
        transparent: true,
        opacity: 0.82,
        emissive: new THREE.Color(0x0284c7),
        emissiveIntensity: 0.14,
      });
    }
    const { map, normalMap, roughnessMap } = makeClassicFaceTexture(faceVal);
    return new THREE.MeshPhysicalMaterial({
      map,
      normalMap,
      normalScale: new THREE.Vector2(1.48, 1.48),
      roughnessMap,
      roughness: 0.92,
      metalness: 0.03,
      clearcoat: 0.76,
      clearcoatRoughness: 0.14,
    });
  });
}

/**
 * Builds extra 3D attachments mounted inside the hero dice mesh:
 *  - slimeGroup: cute glowing blue slime nucleus + floating jelly bubbles inside the semi-translucent blue slime cube
 */
export function createDiceSkinAccessories(_diceSize: number): {
  slimeGroup: THREE.Group;
  slimeCore: THREE.Mesh;
} {
  const slimeGroup = new THREE.Group();

  // Soft glowing blue jelly slime nucleus floating at the heart of the die
  const slimeCore = new THREE.Mesh(
    new THREE.SphereGeometry(0.32, 16, 12),
    new THREE.MeshPhysicalMaterial({
      color: 0x93e2ff,
      emissive: 0x2596f3,
      emissiveIntensity: 0.88,
      roughness: 0.12,
      metalness: 0.05,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
    })
  );
  slimeCore.scale.set(1.08, 0.92, 1.08);
  slimeCore.renderOrder = 1;
  slimeGroup.add(slimeCore);

  // Floating translucent aqua jelly air bubbles orbiting gently inside the slime body
  const bubbleMat = new THREE.MeshStandardMaterial({
    color: 0xe6f9ff,
    emissive: 0x38bdf8,
    emissiveIntensity: 0.45,
    roughness: 0.1,
    transparent: true,
    opacity: 0.78,
  });
  const bubbleSpecs: Array<[number, number, number, number]> = [
    [0.34, 0.24, 0.2, 0.095],
    [-0.3, 0.28, -0.22, 0.08],
    [0.22, -0.3, -0.28, 0.075],
    [-0.32, -0.22, 0.26, 0.085],
    [0.06, 0.38, -0.1, 0.065],
  ];
  for (const [bx, by, bz, br] of bubbleSpecs) {
    const bubble = new THREE.Mesh(new THREE.SphereGeometry(br, 10, 8), bubbleMat);
    bubble.position.set(bx, by, bz);
    bubble.renderOrder = 1;
    slimeCore.add(bubble);
  }

  slimeGroup.visible = false;

  return { slimeGroup, slimeCore };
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
