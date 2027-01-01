import type { DiceSkinId } from '../types';

const PIP_COORDS: Record<number, Array<[number, number]>> = {
  1: [[50, 50]],
  2: [[28, 28], [72, 72]],
  3: [[27, 27], [50, 50], [73, 73]],
  4: [[28, 28], [72, 28], [28, 72], [72, 72]],
  5: [[27, 27], [73, 27], [50, 50], [27, 73], [73, 73]],
  6: [[28, 24], [72, 24], [28, 50], [72, 50], [28, 76], [72, 76]],
};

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
    const bg = highlight ? '#ffefd4' : '#f9dfd0';
    const stroke = highlight ? '#e09b24' : '#c98e6b';
    const fill = isAccent ? '#df4e63' : '#573a2e';
    const circles = pips
      .map(
        ([cx, cy]) => `
        <circle cx="${cx}" cy="${cy + 1.4}" r="${r + 1.4}" fill="rgba(125,74,52,0.22)" />
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" />
        <path d="M${cx - r * 0.35},${cy - r * 0.35} L${cx + r * 0.35},${cy + r * 0.35} M${cx + r * 0.35},${cy - r * 0.35} L${cx - r * 0.35},${cy + r * 0.35}" stroke="rgba(255,244,234,0.48)" stroke-width="2" stroke-linecap="round" />`
      )
      .join('');

    return `
      <svg viewBox="0 0 100 100" class="die-face-svg" aria-hidden="true">
        <rect x="4" y="4" width="92" height="92" rx="26" fill="${bg}" stroke="${stroke}" stroke-width="5" />
        <rect x="11" y="11" width="78" height="78" rx="20" fill="none" stroke="rgba(176,108,76,0.68)" stroke-width="2.5" stroke-dasharray="6 5" stroke-linecap="round" />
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
