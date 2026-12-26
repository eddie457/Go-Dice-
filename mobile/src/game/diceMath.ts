import type { DiceFaceState } from '../types';

/**
 * Standard right-handed six-sided die (opposite faces sum to 7):
 * Initial state:
 *   top (+Y) = 6, bottom (-Y) = 1
 *   north (-Z) = 2, south (+Z) = 5
 *   east (+X) = 3, west (-X) = 4
 *
 * Matches Three.js BoxGeometry material order:
 *   0: +X (east = 3)
 *   1: -X (west = 4)
 *   2: +Y (top = 6)
 *   3: -Y (bottom = 1)
 *   4: +Z (south = 5)
 *   5: -Z (north = 2)
 */
export function createInitialDiceFaces(): DiceFaceState {
  return {
    top: 6,
    bottom: 1,
    north: 2,
    south: 5,
    east: 3,
    west: 4,
  };
}

/**
 * Compute exact new face orientation after rolling 90 degrees in grid direction (dx, dz).
 * dx = +1 -> roll East (+X)
 * dx = -1 -> roll West (-X)
 * dz = +1 -> roll South (+Z)
 * dz = -1 -> roll North (-Z)
 */
export function rollDiceFaces(state: DiceFaceState, dx: number, dz: number): DiceFaceState {
  if (dx === 1 && dz === 0) {
    // Roll East (+X): west -> top, top -> east, east -> bottom, bottom -> west
    return {
      ...state,
      top: state.west,
      east: state.top,
      bottom: state.east,
      west: state.bottom,
    };
  }
  if (dx === -1 && dz === 0) {
    // Roll West (-X): east -> top, top -> west, west -> bottom, bottom -> east
    return {
      ...state,
      top: state.east,
      west: state.top,
      bottom: state.west,
      east: state.bottom,
    };
  }
  if (dx === 0 && dz === 1) {
    // Roll South (+Z): north -> top, top -> south, south -> bottom, bottom -> north
    return {
      ...state,
      top: state.north,
      south: state.top,
      bottom: state.south,
      north: state.bottom,
    };
  }
  if (dx === 0 && dz === -1) {
    // Roll North (-Z): south -> top, top -> north, north -> bottom, bottom -> south
    return {
      ...state,
      top: state.south,
      north: state.top,
      bottom: state.north,
      south: state.bottom,
    };
  }
  return { ...state };
}
