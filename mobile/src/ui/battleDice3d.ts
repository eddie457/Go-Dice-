import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { createDiceMaterials, createDiceSkinAccessories } from '../game/textures';
import { audio } from '../services/audio';
import { haptics } from '../services/haptics';
import type { DiceSkinId } from '../types';

const DICE_SIZE = 1.56;
const CANVAS_CSS_SIZE = 240;
const BASE_Y = -0.48;
const MAX_JUMP = 1.65;

/**
 * Target Euler angles (radians, 'XYZ' order) that rotate the Three.js RoundedBoxGeometry
 * so the requested pip face (1..6) points directly toward the camera (+Z).
 *
 * Face mapping from createDiceMaterials():
 *   +X = 3, -X = 4, +Y = 6, -Y = 1, +Z = 5, -Z = 2
 */
const FACE_ANGLES: Record<number, { rx: number; ry: number }> = {
  1: { rx: -Math.PI / 2, ry: 0 },
  2: { rx: 0, ry: Math.PI },
  3: { rx: 0, ry: -Math.PI / 2 },
  4: { rx: 0, ry: Math.PI / 2 },
  5: { rx: 0, ry: 0 },
  6: { rx: Math.PI / 2, ry: 0 },
};

const TWO_PI = Math.PI * 2;

export class BattleDice3D {
  private host: HTMLElement;
  private shadow: HTMLDivElement;
  private canvas: HTMLCanvasElement;
  private renderer: THREE.WebGLRenderer | null = null;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private diceGroup: THREE.Group;
  private diceMesh: THREE.Mesh;
  private outlineMesh: THREE.Mesh;
  private outlineMat: THREE.MeshBasicMaterial;
  private slimeGroup: THREE.Group;
  private slimeCore: THREE.Mesh;
  private materials: THREE.MeshPhysicalMaterial[] = [];

  private rafId = 0;
  private curRx = FACE_ANGLES[6].rx;
  private curRy = FACE_ANGLES[6].ry;
  private activePromiseResolve: (() => void) | null = null;
  private skin: DiceSkinId = 'classic';

  constructor(host: HTMLElement, initialSkin: DiceSkinId = 'classic') {
    this.host = host;
    this.skin = initialSkin;
    this.host.innerHTML = `
      <div class="b3d-scene">
        <div class="b3d-shadow"></div>
        <canvas class="b3d-canvas" width="${CANVAS_CSS_SIZE}" height="${CANVAS_CSS_SIZE}" aria-hidden="true"></canvas>
      </div>
    `;
    this.shadow = this.host.querySelector('.b3d-shadow') as HTMLDivElement;
    this.canvas = this.host.querySelector('.b3d-canvas') as HTMLCanvasElement;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(32, 1, 0.1, 30);
    this.camera.position.set(0, 0.25, 8.2);
    this.camera.lookAt(0, 0.55, 0);

    // Bright studio lighting so recessed concave pips & rounded bevels pop crisply
    const hemi = new THREE.HemisphereLight(0xffffff, 0xcbd8e8, 1.38);
    this.scene.add(hemi);

    const key = new THREE.DirectionalLight(0xfffaf0, 1.85);
    key.position.set(3.2, 5.2, 6.4);
    this.scene.add(key);

    const fill = new THREE.DirectionalLight(0xd6ecff, 0.78);
    fill.position.set(-4.2, -1.6, 4.2);
    this.scene.add(fill);

    const diceGeo = new RoundedBoxGeometry(
      DICE_SIZE,
      DICE_SIZE,
      DICE_SIZE,
      5,
      DICE_SIZE * 0.16
    );

    this.diceGroup = new THREE.Group();
    this.diceGroup.position.set(0, BASE_Y, 0);
    this.scene.add(this.diceGroup);

    // Internal glowing blue jelly core + floating air bubbles for slime skin
    const accessories = createDiceSkinAccessories(DICE_SIZE);
    this.slimeGroup = accessories.slimeGroup;
    this.slimeCore = accessories.slimeCore;
    this.diceGroup.add(this.slimeGroup);

    // Main solid rounded 3D die mesh
    this.diceMesh = new THREE.Mesh(diceGeo);
    this.diceMesh.renderOrder = 2;
    this.diceGroup.add(this.diceMesh);

    // Inverted-hull dark outline shell: depth-culled behind front faces, draws a crisp rounded dark rim at every angle
    this.outlineMat = new THREE.MeshBasicMaterial({
      color: 0x1b2432,
      side: THREE.BackSide,
      depthTest: true,
      depthWrite: false,
    });
    this.outlineMesh = new THREE.Mesh(diceGeo, this.outlineMat);
    this.outlineMesh.scale.setScalar(1.078);
    this.outlineMesh.renderOrder = 3;
    this.diceGroup.add(this.outlineMesh);

    try {
      const renderer = new THREE.WebGLRenderer({
        canvas: this.canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'default',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(CANVAS_CSS_SIZE, CANVAS_CSS_SIZE, false);
      renderer.setClearColor(0x000000, 0);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.06;
      this.renderer = renderer;
    } catch {
      this.renderer = null;
    }

    this.setSkin(initialSkin);
    this.setFaceInstant(6, false);
  }

  private renderOnce(): void {
    if (!this.renderer) return;
    this.renderer.render(this.scene, this.camera);
  }

  /** Re-builds the 6 RoundedBox materials & dark outline color for the selected dice skin */
  setSkin(skin: DiceSkinId): void {
    this.skin = skin;
    this.host.classList.remove('skin-classic', 'skin-slime');
    this.host.classList.add(`skin-${skin}`);

    for (const mat of this.materials) {
      mat.map?.dispose();
      mat.normalMap?.dispose();
      mat.roughnessMap?.dispose();
      mat.dispose();
    }

    this.materials = createDiceMaterials(skin);
    if (skin === 'slime') {
      for (const mat of this.materials) {
        // Keep semi-translucent aqua jelly richness while writing depth so the BackSide dark outline never tints the interior
        mat.opacity = 0.88;
        mat.depthWrite = true;
      }
      this.outlineMat.color.setHex(0x0f233b);
      this.slimeGroup.visible = true;
    } else {
      this.outlineMat.color.setHex(0x1b2432);
      this.slimeGroup.visible = false;
    }

    this.diceMesh.material = this.materials;
    this.renderOnce();
  }

  /** Immediately show a settled face (e.g. ambush opening dice when entering battle) */
  setFaceInstant(face: number, isCrit = false): void {
    this.cancel();
    const target = FACE_ANGLES[Math.max(1, Math.min(6, Math.round(face)))] ?? FACE_ANGLES[1];
    this.curRx = target.rx;
    this.curRy = target.ry;
    this.diceGroup.position.set(0, BASE_Y, 0);
    this.diceGroup.scale.set(1, 1, 1);
    this.diceGroup.rotation.set(this.curRx, this.curRy, 0, 'XYZ');
    this.shadow.style.transform = 'scale(1)';
    this.shadow.style.opacity = '0.32';
    this.host.classList.toggle('is-crit', isCrit);
    this.renderOnce();
  }

  /**
   * Plays a realistic multi-bounce 3D tabletop toss animation:
   *  1. High toss upward with rapid 3-axis tumble
   *  2. First landing clack + medium bounce with squash
   *  3. Second smaller bounce + rolling deceleration
   *  4. Gentle damped wobble settling cleanly onto `targetFace`
   */
  animateToss(targetFace: number, isCrit: boolean): Promise<void> {
    this.cancel();
    this.host.classList.remove('is-crit');

    const face = Math.max(1, Math.min(6, Math.round(targetFace)));
    const dest = FACE_ANGLES[face] ?? FACE_ANGLES[1];

    const startRx = this.curRx % TWO_PI;
    const startRy = this.curRy % TWO_PI;
    const spinX = (Math.random() < 0.5 ? 2 : 3) * TWO_PI;
    const spinY = (Math.random() < 0.5 ? 2 : 3) * TWO_PI * (Math.random() < 0.5 ? 1 : -1);
    const endRx = dest.rx + spinX;
    const endRy = dest.ry + spinY;
    const driftDir = Math.random() < 0.5 ? 1 : -1;

    const totalMs = 1120;
    const startTime = performance.now();
    let bounce1Fired = false;
    let bounce2Fired = false;
    let bounce3Fired = false;

    audio.playDiceToss();
    void haptics.light();

    return new Promise<void>((resolve) => {
      this.activePromiseResolve = resolve;

      const tick = (now: number) => {
        const elapsed = now - startTime;
        const t = Math.min(1, elapsed / totalMs);

        // Piecewise parabolic gravity arcs (3 bounces -> settle)
        let heightNorm = 0;
        let squashX = 1;
        let squashY = 1;
        let xDrift = 0;

        if (t < 0.44) {
          const u = t / 0.44;
          heightNorm = 4 * u * (1 - u);
          xDrift = Math.sin(u * Math.PI) * 0.28 * driftDir;
        } else if (t < 0.72) {
          if (!bounce1Fired) {
            bounce1Fired = true;
            audio.playDiceBounce(1.0);
            void haptics.light();
          }
          const u = (t - 0.44) / 0.28;
          heightNorm = 4 * u * (1 - u) * 0.39;
          xDrift = Math.sin(u * Math.PI) * -0.14 * driftDir;
          if (u < 0.14) {
            const sq = Math.sin((u / 0.14) * Math.PI);
            squashX = 1 + sq * 0.1;
            squashY = 1 - sq * 0.12;
          }
        } else if (t < 0.89) {
          if (!bounce2Fired) {
            bounce2Fired = true;
            audio.playDiceBounce(0.6);
            void haptics.light();
          }
          const u = (t - 0.72) / 0.17;
          heightNorm = 4 * u * (1 - u) * 0.13;
          xDrift = Math.sin(u * Math.PI) * 0.05 * driftDir;
          if (u < 0.18) {
            const sq = Math.sin((u / 0.18) * Math.PI);
            squashX = 1 + sq * 0.06;
            squashY = 1 - sq * 0.07;
          }
        } else {
          if (!bounce3Fired) {
            bounce3Fired = true;
            audio.playDiceBounce(0.32);
          }
          const u = (t - 0.89) / 0.11;
          heightNorm = 0;
          const sq = Math.sin(u * Math.PI) * (1 - u);
          squashX = 1 + sq * 0.04;
          squashY = 1 - sq * 0.05;
        }

        const rotEase = 1 - Math.pow(1 - t, 3.1);
        const rx = startRx + (endRx - startRx) * rotEase;
        const ry = startRy + (endRy - startRy) * rotEase;
        const rz = Math.sin(t * Math.PI * 5) * (1 - t) * (1 - t) * 0.42 * driftDir;

        const jumpY = heightNorm * MAX_JUMP;
        const airScale = 1 + heightNorm * 0.13;
        this.diceGroup.position.set(xDrift, BASE_Y + jumpY, heightNorm * 0.35);
        this.diceGroup.scale.set(airScale * squashX, airScale * squashY, airScale * squashX);
        this.diceGroup.rotation.set(rx, ry, rz, 'XYZ');

        if (this.slimeGroup.visible) {
          this.slimeCore.rotation.y = elapsed * 0.0022;
        }

        const shadowScale = Math.max(0.42, 1 - heightNorm * 0.56);
        const shadowOpacity = Math.max(0.12, 0.36 - heightNorm * 0.22);
        this.shadow.style.transform = `translateX(${(xDrift * 38).toFixed(1)}px) scale(${shadowScale.toFixed(3)})`;
        this.shadow.style.opacity = shadowOpacity.toFixed(3);

        this.renderOnce();

        if (t < 1) {
          this.rafId = requestAnimationFrame(tick);
        } else {
          this.curRx = dest.rx;
          this.curRy = dest.ry;
          this.diceGroup.position.set(0, BASE_Y, 0);
          this.diceGroup.scale.set(1, 1, 1);
          this.diceGroup.rotation.set(dest.rx, dest.ry, 0, 'XYZ');
          this.shadow.style.transform = 'scale(1)';
          this.shadow.style.opacity = '0.32';
          this.host.classList.toggle('is-crit', isCrit);
          this.renderOnce();
          this.rafId = 0;
          const done = this.activePromiseResolve;
          this.activePromiseResolve = null;
          done?.();
        }
      };

      this.rafId = requestAnimationFrame(tick);
    });
  }

  cancel(): void {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = 0;
    }
    if (this.activePromiseResolve) {
      const done = this.activePromiseResolve;
      this.activePromiseResolve = null;
      done();
    }
  }
}
