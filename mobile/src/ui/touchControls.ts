import type { GameEngine } from '../game/GameEngine';

/**
 * Mobile-first iOS touch gestures + Desktop keyboard/mouse bindings:
 * - 1-finger swipe on viewport -> rolls dice in camera-relative cardinal direction
 * - 2-finger drag / pinch -> orbits & zooms camera smoothly
 * - Desktop right-click drag + wheel -> orbits & zooms camera
 * - Keyboard WASD / Arrows -> roll dice, C -> reset camera, Esc -> pause
 */
export function attachInputControls(
  viewport: HTMLElement,
  engine: GameEngine,
  onPauseToggle: () => void,
  onBattleRollShortcut: () => void,
  isRotatedLandscape: () => boolean = () => false
): () => void {
  const activePointers = new Map<number, { x: number; y: number }>();
  let swipeStart: { id: number; x: number; y: number; consumed: boolean } | null = null;
  let lastPinchDist = 0;
  let lastTwoCenter: { x: number; y: number } | null = null;
  let rightDragging = false;
  let lastRightPos = { x: 0, y: 0 };

  const toVisualDelta = (rawDx: number, rawDy: number): [number, number] => {
    if (isRotatedLandscape()) {
      // Viewport is CSS rotated 90deg clockwise: visual +X = physical +Y, visual +Y = physical -X
      return [rawDy, -rawDx];
    }
    return [rawDx, rawDy];
  };

  const onPointerDown = (e: PointerEvent) => {
    if (e.button === 2) {
      rightDragging = true;
      lastRightPos = { x: e.clientX, y: e.clientY };
      viewport.setPointerCapture(e.pointerId);
      return;
    }

    activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    viewport.setPointerCapture(e.pointerId);

    if (activePointers.size === 1) {
      swipeStart = { id: e.pointerId, x: e.clientX, y: e.clientY, consumed: false };
      lastPinchDist = 0;
      lastTwoCenter = null;
    } else if (activePointers.size === 2) {
      swipeStart = null;
      const pts = Array.from(activePointers.values());
      lastPinchDist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
      lastTwoCenter = { x: (pts[0].x + pts[1].x) / 2, y: (pts[0].y + pts[1].y) / 2 };
    }
  };

  const onPointerMove = (e: PointerEvent) => {
    if (rightDragging) {
      const [dx, dy] = toVisualDelta(e.clientX - lastRightPos.x, e.clientY - lastRightPos.y);
      lastRightPos = { x: e.clientX, y: e.clientY };
      engine.orbitCamera(dx, dy);
      return;
    }

    if (!activePointers.has(e.pointerId)) return;
    activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (activePointers.size === 1 && swipeStart && swipeStart.id === e.pointerId && !swipeStart.consumed) {
      const [dx, dy] = toVisualDelta(e.clientX - swipeStart.x, e.clientY - swipeStart.y);
      const dist = Math.hypot(dx, dy);
      if (dist >= 26) {
        swipeStart.consumed = true;
        if (Math.abs(dx) > Math.abs(dy)) {
          engine.rollScreenDirection(dx > 0 ? 'right' : 'left');
        } else {
          engine.rollScreenDirection(dy > 0 ? 'down' : 'up');
        }
      }
    } else if (activePointers.size === 2) {
      const pts = Array.from(activePointers.values());
      const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
      const center = { x: (pts[0].x + pts[1].x) / 2, y: (pts[0].y + pts[1].y) / 2 };
      if (lastPinchDist > 0) {
        engine.zoomCamera((lastPinchDist - dist) * 0.045);
      }
      if (lastTwoCenter) {
        const [odx, ody] = toVisualDelta(center.x - lastTwoCenter.x, center.y - lastTwoCenter.y);
        engine.orbitCamera(odx, ody);
      }
      lastPinchDist = dist;
      lastTwoCenter = center;
    }
  };

  const onPointerUp = (e: PointerEvent) => {
    if (e.button === 2) {
      rightDragging = false;
      return;
    }
    activePointers.delete(e.pointerId);
    if (swipeStart && swipeStart.id === e.pointerId) {
      swipeStart = null;
    }
    if (activePointers.size < 2) {
      lastPinchDist = 0;
      lastTwoCenter = null;
    }
  };

  const onContextMenu = (e: MouseEvent) => e.preventDefault();

  const onWheel = (e: WheelEvent) => {
    e.preventDefault();
    engine.zoomCamera(e.deltaY * 0.015);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.repeat) return;
    switch (e.key) {
      case 'ArrowUp':
      case 'w':
      case 'W':
        engine.rollScreenDirection('up');
        break;
      case 'ArrowDown':
      case 's':
      case 'S':
        engine.rollScreenDirection('down');
        break;
      case 'ArrowLeft':
      case 'a':
      case 'A':
        engine.rollScreenDirection('left');
        break;
      case 'ArrowRight':
      case 'd':
      case 'D':
        engine.rollScreenDirection('right');
        break;
      case 'c':
      case 'C':
        engine.resetCamera();
        break;
      case 'Escape':
        onPauseToggle();
        break;
      case ' ':
      case 'Enter':
        onBattleRollShortcut();
        break;
    }
  };

  viewport.addEventListener('pointerdown', onPointerDown);
  viewport.addEventListener('pointermove', onPointerMove);
  viewport.addEventListener('pointerup', onPointerUp);
  viewport.addEventListener('pointercancel', onPointerUp);
  viewport.addEventListener('contextmenu', onContextMenu);
  viewport.addEventListener('wheel', onWheel, { passive: false });
  window.addEventListener('keydown', onKeyDown);

  return () => {
    viewport.removeEventListener('pointerdown', onPointerDown);
    viewport.removeEventListener('pointermove', onPointerMove);
    viewport.removeEventListener('pointerup', onPointerUp);
    viewport.removeEventListener('pointercancel', onPointerUp);
    viewport.removeEventListener('contextmenu', onContextMenu);
    viewport.removeEventListener('wheel', onWheel);
    window.removeEventListener('keydown', onKeyDown);
  };
}
