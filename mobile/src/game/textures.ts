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

function makeGlassFaceTexture(value: number): {
  map: THREE.CanvasTexture;
  normalMap: THREE.DataTexture;
  roughnessMap: THREE.CanvasTexture;
} {
  const size = 384;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, size, size);

  // True Fresnel crystal glass body: ultra-clear center, richer refractive ice-cyan toward edges
  const fresnel = ctx.createRadialGradient(
    size * 0.45,
    size * 0.42,
    size * 0.08,
    size * 0.5,
    size * 0.5,
    size * 0.72
  );
  fresnel.addColorStop(0, 'rgba(232, 252, 255, 0.24)');
  fresnel.addColorStop(0.56, 'rgba(165, 232, 255, 0.36)');
  fresnel.addColorStop(0.84, 'rgba(92, 200, 248, 0.54)');
  fresnel.addColorStop(1, 'rgba(42, 152, 224, 0.72)');
  ctx.fillStyle = fresnel;
  ctx.fillRect(0, 0, size, size);

  // Crisp multi-layer diagonal cut-glass specular reflection bands
  ctx.save();
  const glare1 = ctx.createLinearGradient(0, 0, size * 0.45, size * 0.45);
  glare1.addColorStop(0, 'rgba(255, 255, 255, 0.62)');
  glare1.addColorStop(0.6, 'rgba(255, 255, 255, 0.24)');
  glare1.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = glare1;
  ctx.beginPath();
  ctx.moveTo(14, 0);
  ctx.lineTo(132, 0);
  ctx.lineTo(0, 132);
  ctx.lineTo(0, 14);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = 'rgba(255, 255, 255, 0.34)';
  ctx.beginPath();
  ctx.moveTo(164, 0);
  ctx.lineTo(202, 0);
  ctx.lineTo(0, 202);
  ctx.lineTo(0, 164);
  ctx.closePath();
  ctx.fill();

  // Subtle lower-right caustic bounce gleam
  const caustic = ctx.createRadialGradient(
    size * 0.82,
    size * 0.82,
    4,
    size * 0.82,
    size * 0.82,
    size * 0.28
  );
  caustic.addColorStop(0, 'rgba(230, 252, 255, 0.45)');
  caustic.addColorStop(1, 'rgba(230, 252, 255, 0)');
  ctx.fillStyle = caustic;
  ctx.fillRect(0, 0, size, size);
  ctx.restore();

  // Precision double-cut crystal glass bevel borders (sharp white specular + internal refraction rim)
  const pad = 20;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.94)';
  ctx.lineWidth = 6.5;
  ctx.beginPath();
  ctx.roundRect(pad, pad, size - pad * 2, size - pad * 2, 42);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(8, 56, 112, 0.44)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(pad + 6, pad + 6, size - (pad + 6) * 2, size - (pad + 6) * 2, 36);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(224, 250, 255, 0.72)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(pad + 10, pad + 10, size - (pad + 10) * 2, size - (pad + 10) * 2, 32);
  ctx.stroke();

  // Crisp top-left corner crystal sparkle glint
  const glint = ctx.createRadialGradient(pad + 18, pad + 18, 1, pad + 18, pad + 18, 26);
  glint.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
  glint.addColorStop(0.45, 'rgba(224, 248, 255, 0.42)');
  glint.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = glint;
  ctx.beginPath();
  ctx.arc(pad + 18, pad + 18, 26, 0, Math.PI * 2);
  ctx.fill();

  const pips = PIP_LAYOUTS[value] ?? PIP_LAYOUTS[1];
  const pipRadius = value === 1 ? 50 : 30;
  const isRuby = value === 1 || value === 4;

  // Much deeper, darker, 100%-opaque carved gemstone pips for jewel-like contrast on clear glass
  const palette = isRuby
    ? {
        rimLight: 'rgba(255, 255, 255, 0.96)',
        rimDark: 'rgba(10, 32, 68, 0.56)',
        deepWall: '#2b0109',
        midFill: '#7d0622',
        floorBounce: '#c2113a',
        crescent: 'rgba(255, 198, 214, 0.66)',
      }
    : {
        rimLight: 'rgba(255, 255, 255, 0.96)',
        rimDark: 'rgba(6, 22, 54, 0.58)',
        deepWall: '#020617',
        midFill: '#0a1942',
        floorBounce: '#183a7d',
        crescent: 'rgba(186, 232, 255, 0.58)',
      };

  for (const [nx, ny] of pips) {
    // Delicate frosted etched-glass rim collar so dark recessed pips look precision-engraved
    ctx.fillStyle = 'rgba(255, 255, 255, 0.64)';
    ctx.beginPath();
    ctx.arc(nx * size, ny * size, pipRadius * 1.15, 0, Math.PI * 2);
    ctx.fill();

    drawConcavePip(ctx, nx * size, ny * size, pipRadius, palette);
  }

  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;

  const { normalMap, roughnessMap } = buildRecessedMaps(size, pips, pipRadius, 0.03, 0.14, 0.92);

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
    if (skin === 'glass') {
      const { map, normalMap, roughnessMap } = makeGlassFaceTexture(faceVal);
      return new THREE.MeshPhysicalMaterial({
        map,
        normalMap,
        normalScale: new THREE.Vector2(1.45, 1.45),
        roughnessMap,
        roughness: 0.9,
        metalness: 0.06,
        clearcoat: 1.0,
        clearcoatRoughness: 0.02,
        reflectivity: 1.0,
        ior: 1.52,
        transparent: true,
        opacity: 1.0,
        emissive: new THREE.Color(0x0ea5e9),
        emissiveIntensity: 0.08,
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
 *  - glassGroup: delicate faceted crystal prism heart + internal refraction gleam inside the clear glass cube
 */
export function createDiceSkinAccessories(diceSize: number): {
  glassGroup: THREE.Group;
  glassCore: THREE.Mesh;
} {
  const glassGroup = new THREE.Group();

  // Subtle internal crystal refraction wireframe prism
  const innerPrism = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.OctahedronGeometry(diceSize * 0.31, 0)),
    new THREE.LineBasicMaterial({
      color: 0xf0fcff,
      transparent: true,
      opacity: 0.65,
    })
  );
  innerPrism.renderOrder = 1;
  glassGroup.add(innerPrism);

  // Delicate multifaceted diamond core glowing softly inside the clear glass
  const glassCore = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.27, 0),
    new THREE.MeshPhysicalMaterial({
      color: 0xe6fbff,
      emissive: 0x38bdf8,
      emissiveIntensity: 1.15,
      roughness: 0.04,
      metalness: 0.25,
      clearcoat: 1.0,
      clearcoatRoughness: 0.02,
    })
  );
  glassCore.renderOrder = 1;
  glassGroup.add(glassCore);

  // Ultra-slim ice-crystal refractive halo ring
  const innerRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.38, 0.019, 8, 28),
    new THREE.MeshBasicMaterial({
      color: 0xe0f8ff,
      transparent: true,
      opacity: 0.68,
    })
  );
  innerRing.rotation.x = Math.PI * 0.35;
  innerRing.renderOrder = 1;
  glassCore.add(innerRing);

  glassGroup.visible = false;

  return { glassGroup, glassCore };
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
