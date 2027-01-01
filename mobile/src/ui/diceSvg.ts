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
    const gid = `fuzzyGrad_${++svgGradUid}`;
    const bg = highlight ? '#84c5ff' : '#58a0ee';
    const stroke = highlight ? '#f0b429' : '#8fd0ff';
    const circles = pips
      .map(
        ([cx, cy]) => `
        <circle cx="${cx}" cy="${cy}" r="${r + 2.2}" fill="rgba(16,44,92,0.52)" />
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="#141821" />`
      )
      .join('');

    return `
      <svg viewBox="0 0 100 100" class="die-face-svg" aria-hidden="true">
        <defs>
          <radialGradient id="${gid}" cx="40%" cy="35%" r="72%">
            <stop offset="0%" stop-color="#9ad0ff" />
            <stop offset="60%" stop-color="${bg}" />
            <stop offset="100%" stop-color="#2f69b8" />
          </radialGradient>
        </defs>
        <rect x="4" y="4" width="92" height="92" rx="22" fill="url(#${gid})" stroke="${stroke}" stroke-width="4.5" stroke-dasharray="5 2.5" stroke-linecap="round" />
        <path d="M16,22 L24,18 M74,16 L84,20 M14,52 L22,48 M78,56 L86,52 M22,82 L30,78 M68,84 L78,80 M44,16 L54,14 M46,86 L56,84" stroke="rgba(210,238,255,0.6)" stroke-width="2.4" stroke-linecap="round" />
        ${circles}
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
