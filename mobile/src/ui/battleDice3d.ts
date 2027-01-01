import { audio } from '../services/audio';
import { haptics } from '../services/haptics';
import type { DiceSkinId } from '../types';
import { renderDiceSvg } from './diceSvg';

/**
 * Target Euler angles (degrees) that rotate the 3D CSS cube so the desired face (1..6)
 * faces directly toward the player (+Z).
 *
 * Face placement on the cube:
 *   1 -> front  (rotateY(0deg) translateZ(half))
 *   6 -> back   (rotateY(180deg) translateZ(half))
 *   3 -> right  (rotateY(90deg) translateZ(half))
 *   4 -> left   (rotateY(-90deg) translateZ(half))
 *   2 -> top    (rotateX(90deg) translateZ(half))
 *   5 -> bottom (rotateX(-90deg) translateZ(half))
 */
const FACE_ANGLES: Record<number, { rx: number; ry: number }> = {
  1: { rx: 0, ry: 0 },
  2: { rx: -90, ry: 0 },
  3: { rx: 0, ry: -90 },
  4: { rx: 0, ry: 90 },
  5: { rx: 90, ry: 0 },
  6: { rx: 0, ry: 180 },
};

export class BattleDice3D {
  private host: HTMLElement;
  private mover: HTMLDivElement;
  private cube: HTMLDivElement;
  private shadow: HTMLDivElement;
  private rafId = 0;
  private curRx = -12;
  private curRy = 18;
  private activePromiseResolve: (() => void) | null = null;
  private skin: DiceSkinId = 'classic';

  constructor(host: HTMLElement, initialSkin: DiceSkinId = 'classic') {
    this.host = host;
    this.skin = initialSkin;
    this.host.innerHTML = `
      <div class="b3d-scene">
        <div class="b3d-shadow"></div>
        <div class="b3d-mover">
          <div class="b3d-cube">
            <div class="b3d-face b3d-f1"></div>
            <div class="b3d-face b3d-f6"></div>
            <div class="b3d-face b3d-f3"></div>
            <div class="b3d-face b3d-f4"></div>
            <div class="b3d-face b3d-f2"></div>
            <div class="b3d-face b3d-f5"></div>
          </div>
        </div>
      </div>
    `;
    this.mover = this.host.querySelector('.b3d-mover') as HTMLDivElement;
    this.cube = this.host.querySelector('.b3d-cube') as HTMLDivElement;
    this.shadow = this.host.querySelector('.b3d-shadow') as HTMLDivElement;
    this.setSkin(initialSkin);
    this.setFaceInstant(6, false);
  }

  /** Re-renders all 6 cube faces with the selected dice skin */
  setSkin(skin: DiceSkinId): void {
    this.skin = skin;
    this.host.classList.remove('skin-classic', 'skin-plush', 'skin-glass');
    this.host.classList.add(`skin-${skin}`);
    const map: Array<[string, number, boolean]> = [
      ['.b3d-f1', 1, false],
      ['.b3d-f6', 6, true],
      ['.b3d-f3', 3, false],
      ['.b3d-f4', 4, false],
      ['.b3d-f2', 2, false],
      ['.b3d-f5', 5, false],
    ];
    for (const [sel, val, hi] of map) {
      const el = this.cube.querySelector(sel);
      if (el) el.innerHTML = renderDiceSvg(val, hi, this.skin);
    }
  }

  /** Immediately show a settled face (e.g. ambush opening dice when entering battle) */
  setFaceInstant(face: number, isCrit = false): void {
    this.cancel();
    const target = FACE_ANGLES[Math.max(1, Math.min(6, Math.round(face)))] ?? FACE_ANGLES[1];
    this.curRx = target.rx;
    this.curRy = target.ry;
    this.mover.style.transform = 'translate3d(0px, 0px, 0px) scale(1)';
    this.cube.style.transform = `rotateX(${this.curRx}deg) rotateY(${this.curRy}deg) rotateZ(0deg)`;
    this.shadow.style.transform = 'scale(1)';
    this.shadow.style.opacity = '0.32';
    this.host.classList.toggle('is-crit', isCrit);
  }

  /**
   * Plays a realistic multi-bounce tabletop toss animation:
   *  1. High toss upward with rapid 3-axis tumble
   *  2. First landing clack + medium bounce
   *  3. Second smaller bounce + rolling deceleration
   *  4. Gentle damped wobble settling cleanly onto `targetFace`
   */
  animateToss(targetFace: number, isCrit: boolean): Promise<void> {
    this.cancel();
    this.host.classList.remove('is-crit');

    const face = Math.max(1, Math.min(6, Math.round(targetFace)));
    const dest = FACE_ANGLES[face] ?? FACE_ANGLES[1];

    // Normalize start angles and add 2-3 full multi-axis spins toward the exact final face
    const startRx = this.curRx % 360;
    const startRy = this.curRy % 360;
    const spinX = (Math.random() < 0.5 ? 2 : 3) * 360;
    const spinY = (Math.random() < 0.5 ? 2 : 3) * 360 * (Math.random() < 0.5 ? 1 : -1);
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
        let height = 0;
        let squashX = 1;
        let squashY = 1;
        let xDrift = 0;

        if (t < 0.44) {
          // Arc 1: High launch into air & drop to tabletop
          const u = t / 0.44;
          height = 4 * u * (1 - u) * 78;
          xDrift = Math.sin(u * Math.PI) * 14 * driftDir;
        } else if (t < 0.72) {
          if (!bounce1Fired) {
            bounce1Fired = true;
            audio.playDiceBounce(1.0);
            void haptics.light();
          }
          // Arc 2: Medium first rebound
          const u = (t - 0.44) / 0.28;
          height = 4 * u * (1 - u) * 30;
          xDrift = Math.sin(u * Math.PI) * -7 * driftDir;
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
          // Arc 3: Small second hop
          const u = (t - 0.72) / 0.17;
          height = 4 * u * (1 - u) * 10;
          xDrift = Math.sin(u * Math.PI) * 2.5 * driftDir;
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
          // Final settle micro-rebound
          const u = (t - 0.89) / 0.11;
          height = 0;
          const sq = Math.sin(u * Math.PI) * (1 - u);
          squashX = 1 + sq * 0.04;
          squashY = 1 - sq * 0.05;
        }

        // Smooth physical spin deceleration so the die rolls slower on each bounce until stopping
        const rotEase = 1 - Math.pow(1 - t, 3.1);
        const rx = startRx + (endRx - startRx) * rotEase;
        const ry = startRy + (endRy - startRy) * rotEase;
        // Damped tilt wobble in Z that settles cleanly to 0deg at the end
        const rz = Math.sin(t * Math.PI * 5) * (1 - t) * (1 - t) * 24 * driftDir;

        const airScale = 1 + (height / 78) * 0.16;
        this.mover.style.transform = `translate3d(${xDrift.toFixed(1)}px, ${(-height).toFixed(1)}px, 0px) scale(${(airScale * squashX).toFixed(3)}, ${(airScale * squashY).toFixed(3)})`;
        this.cube.style.transform = `rotateX(${rx.toFixed(1)}deg) rotateY(${ry.toFixed(1)}deg) rotateZ(${rz.toFixed(1)}deg)`;

        const shadowScale = Math.max(0.42, 1 - height / 118);
        const shadowOpacity = Math.max(0.12, 0.36 - height / 260);
        this.shadow.style.transform = `translateX(${(xDrift * 0.8).toFixed(1)}px) scale(${shadowScale.toFixed(3)})`;
        this.shadow.style.opacity = shadowOpacity.toFixed(3);

        if (t < 1) {
          this.rafId = requestAnimationFrame(tick);
        } else {
          this.curRx = dest.rx;
          this.curRy = dest.ry;
          this.mover.style.transform = 'translate3d(0px, 0px, 0px) scale(1)';
          this.cube.style.transform = `rotateX(${dest.rx}deg) rotateY(${dest.ry}deg) rotateZ(0deg)`;
          this.shadow.style.transform = 'scale(1)';
          this.shadow.style.opacity = '0.32';
          this.host.classList.toggle('is-crit', isCrit);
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
