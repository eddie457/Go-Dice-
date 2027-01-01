import type { DiceSkinId } from '../types';

const PIP_COORDS: Record<number, Array<[number, number]>> = {
  1: [[50, 50]],
  2: [[28, 28], [72, 72]],
  3: [[27, 27], [50, 50], [73, 73]],
  4: [[28, 28], [72, 28], [28, 72], [72, 72]],
  5: [[27, 27], [73, 27], [50, 50], [27, 73], [73, 73]],
  6: [[28, 24], [72, 24], [28, 50], [72, 50], [28, 76], [72, 76]],
};

let svgGradUid = 0;

export function renderDiceSvg(
  value: number,
  highlight = false,
  skin: DiceSkinId = 'classic'
): string {
  const clamped = Math.max(1, Math.min(6, Math.round(value)));
  const pips = PIP_COORDS[clamped];
  const isAccent = clamped === 1 || clamped === 4;
  const r = clamped === 1 ? 14 : 9.2;

  if (skin === 'plush') {
    const gid = `pawBg_${++svgGradUid}`;
    const stroke = highlight ? '#f0b429' : '#f48fb1';
    const pawScale = clamped === 1 ? 23 : clamped === 6 ? 10.2 : 11.4;
    const padColor = isAccent ? '#ff4d8d' : '#f25c94';
    const paws = pips
      .map(([cx, cy]) => {
        const s = pawScale;
        const oy = clamped === 1 ? 2.5 : 0.8;
        return `
        <g transform="translate(${cx}, ${cy + oy})">
          <ellipse cx="${(-0.74 * s).toFixed(1)}" cy="${(-0.3 * s).toFixed(1)}" rx="${(0.24 * s).toFixed(1)}" ry="${(0.32 * s).toFixed(1)}" transform="rotate(-24 ${(-0.74 * s).toFixed(1)} ${(-0.3 * s).toFixed(1)})" fill="${padColor}" />
          <ellipse cx="${(-0.26 * s).toFixed(1)}" cy="${(-0.7 * s).toFixed(1)}" rx="${(0.25 * s).toFixed(1)}" ry="${(0.33 * s).toFixed(1)}" transform="rotate(-9 ${(-0.26 * s).toFixed(1)} ${(-0.7 * s).toFixed(1)})" fill="${padColor}" />
          <ellipse cx="${(0.26 * s).toFixed(1)}" cy="${(-0.7 * s).toFixed(1)}" rx="${(0.25 * s).toFixed(1)}" ry="${(0.33 * s).toFixed(1)}" transform="rotate(9 ${(0.26 * s).toFixed(1)} ${(-0.7 * s).toFixed(1)})" fill="${padColor}" />
          <ellipse cx="${(0.74 * s).toFixed(1)}" cy="${(-0.3 * s).toFixed(1)}" rx="${(0.24 * s).toFixed(1)}" ry="${(0.32 * s).toFixed(1)}" transform="rotate(24 ${(0.74 * s).toFixed(1)} ${(-0.3 * s).toFixed(1)})" fill="${padColor}" />
          <path d="M 0,${(-0.14 * s).toFixed(1)} C ${(0.34 * s).toFixed(1)},${(-0.14 * s).toFixed(1)} ${(0.62 * s).toFixed(1)},${(0.24 * s).toFixed(1)} ${(0.54 * s).toFixed(1)},${(0.54 * s).toFixed(1)} C ${(0.45 * s).toFixed(1)},${(0.78 * s).toFixed(1)} ${(0.14 * s).toFixed(1)},${(0.74 * s).toFixed(1)} 0,${(0.62 * s).toFixed(1)} C ${(-0.14 * s).toFixed(1)},${(0.74 * s).toFixed(1)} ${(-0.45 * s).toFixed(1)},${(0.78 * s).toFixed(1)} ${(-0.54 * s).toFixed(1)},${(0.54 * s).toFixed(1)} C ${(-0.62 * s).toFixed(1)},${(0.24 * s).toFixed(1)} ${(-0.34 * s).toFixed(1)},${(-0.14 * s).toFixed(1)} 0,${(-0.14 * s).toFixed(1)} Z" fill="${padColor}" />
          <ellipse cx="${(-0.16 * s).toFixed(1)}" cy="${(0.28 * s).toFixed(1)}" rx="${(0.16 * s).toFixed(1)}" ry="${(0.09 * s).toFixed(1)}" transform="rotate(-18 ${(-0.16 * s).toFixed(1)} ${(0.28 * s).toFixed(1)})" fill="rgba(255,255,255,0.68)" />
        </g>`;
      })
      .join('');

    return `
      <svg viewBox="0 0 100 100" class="die-face-svg" aria-hidden="true">
        <defs>
          <radialGradient id="${gid}" cx="38%" cy="34%" r="74%">
            <stop offset="0%" stop-color="#fffdfb" />
            <stop offset="65%" stop-color="#fff0eb" />
            <stop offset="100%" stop-color="#fad5de" />
          </radialGradient>
        </defs>
        <rect x="4" y="4" width="92" height="92" rx="22" fill="url(#${gid})" stroke="${stroke}" stroke-width="4.5" />
        ${paws}
      </svg>
    `;
  }

  if (skin === 'glass') {
    const bg = highlight ? '#d9f4ff' : '#c8f0ff';
    const stroke = highlight ? '#f0b429' : '#ffffff';
    const fill = isAccent ? '#f43f5e' : '#1d4ed8';
    const circles = pips
      .map(
        ([cx, cy]) => `
        <circle cx="${cx}" cy="${cy}" r="${r + 2}" fill="rgba(255,255,255,0.72)" />
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" />
        <circle cx="${cx - r * 0.3}" cy="${cy - r * 0.3}" r="${r * 0.28}" fill="rgba(255,255,255,0.85)" />`
      )
      .join('');

    return `
      <svg viewBox="0 0 100 100" class="die-face-svg" aria-hidden="true">
        <rect x="4" y="4" width="92" height="92" rx="20" fill="${bg}" fill-opacity="0.82" stroke="${stroke}" stroke-width="5" />
        <polygon points="10,6 42,6 6,42 6,10" fill="rgba(255,255,255,0.55)" />
        <polygon points="56,6 70,6 6,70 6,56" fill="rgba(255,255,255,0.28)" />
        <rect x="9" y="9" width="82" height="82" rx="16" fill="none" stroke="rgba(14,116,174,0.32)" stroke-width="2" />
        ${circles}
      </svg>
    `;
  }

  const fill = isAccent ? '#d9382e' : '#1f2937';
  const circles = pips
    .map(
      ([cx, cy]) =>
        `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" />`
    )
    .join('');

  const bg = highlight ? '#fff4cf' : '#fbf7ee';
  const stroke = highlight ? '#e09b24' : '#d8ccb7';

  return `
    <svg viewBox="0 0 100 100" class="die-face-svg" aria-hidden="true">
      <rect x="4" y="4" width="92" height="92" rx="20" fill="${bg}" stroke="${stroke}" stroke-width="5" />
      ${circles}
    </svg>
  `;
}
