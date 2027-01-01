import type { DiceSkinId } from '../types';

const PIP_COORDS: Record<number, Array<[number, number]>> = {
  1: [[50, 50]],
  2: [[28, 28], [72, 72]],
  3: [[27, 27], [50, 50], [73, 73]],
  4: [[28, 28], [72, 28], [28, 72], [72, 72]],
  5: [[27, 27], [73, 27], [50, 50], [27, 73], [73, 73]],
  6: [[28, 24], [72, 24], [28, 50], [72, 50], [28, 76], [72, 76]],
};

let svgUid = 0;

/**
 * Renders a refined luxury die face with true concave recessed pips:
 * upper-left inner cavity shadow + lower-right bounced light crescent + outer micro-bevel rim.
 */
export function renderDiceSvg(
  value: number,
  highlight = false,
  skin: DiceSkinId = 'classic'
): string {
  const clamped = Math.max(1, Math.min(6, Math.round(value)));
  const pips = PIP_COORDS[clamped];
  const isAccent = clamped === 1 || clamped === 4;
  const r = clamped === 1 ? 13.8 : 8.9;
  const uid = ++svgUid;

  if (skin === 'glass') {
    const bgId = `dgBg_${uid}`;
    const glossId = `dgGloss_${uid}`;
    const pipId = `dgPip_${uid}`;
    const rimId = `dgRim_${uid}`;
    const stroke = highlight ? '#f0b429' : '#ffffff';

    // Deeper, richer dark-ruby & midnight-sapphire recessed gemstone pips
    const deepStop = isAccent ? '#2b0109' : '#020617';
    const midStop = isAccent ? '#7d0622' : '#0a1942';
    const lightStop = isAccent ? '#c4123c' : '#1a3d82';
    const arcTint = isAccent ? 'rgba(255,204,218,0.68)' : 'rgba(186,232,255,0.64)';

    const circles = pips
      .map(([cx, cy]) => {
        const arcR = (r * 0.72).toFixed(2);
        const ax1 = (cx + r * 0.68).toFixed(2);
        const ay1 = (cy + r * 0.22).toFixed(2);
        const ax2 = (cx + r * 0.16).toFixed(2);
        const ay2 = (cy + r * 0.7).toFixed(2);
        return `
          <circle cx="${cx}" cy="${cy}" r="${(r + 1.5).toFixed(2)}" fill="rgba(255,255,255,0.72)" />
          <circle cx="${cx}" cy="${cy}" r="${(r + 0.85).toFixed(2)}" fill="url(#${rimId})" />
          <circle cx="${cx}" cy="${cy}" r="${r.toFixed(2)}" fill="url(#${pipId})" stroke="rgba(4,12,32,0.52)" stroke-width="1" />
          <path d="M ${ax1} ${ay1} A ${arcR} ${arcR} 0 0 1 ${ax2} ${ay2}" fill="none" stroke="${arcTint}" stroke-width="1.5" stroke-linecap="round" />`;
      })
      .join('');

    return `
      <svg viewBox="0 0 100 100" class="die-face-svg" aria-hidden="true">
        <defs>
          <radialGradient id="${bgId}" cx="44%" cy="40%" r="72%">
            <stop offset="0%" stop-color="${highlight ? '#f5fdff' : '#ecfbff'}" stop-opacity="0.46" />
            <stop offset="56%" stop-color="${highlight ? '#bfefff' : '#9ee5ff'}" stop-opacity="0.62" />
            <stop offset="100%" stop-color="#3cb4f0" stop-opacity="0.82" />
          </radialGradient>
          <linearGradient id="${glossId}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="rgba(255,255,255,0.82)" />
            <stop offset="65%" stop-color="rgba(255,255,255,0.18)" />
            <stop offset="100%" stop-color="rgba(255,255,255,0)" />
          </linearGradient>
          <linearGradient id="${rimId}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="rgba(6,28,64,0.52)" />
            <stop offset="48%" stop-color="rgba(255,255,255,0)" />
            <stop offset="100%" stop-color="rgba(255,255,255,0.95)" />
          </linearGradient>
          <radialGradient id="${pipId}" cx="66%" cy="68%" r="78%" fx="68%" fy="70%">
            <stop offset="0%" stop-color="${lightStop}" />
            <stop offset="52%" stop-color="${midStop}" />
            <stop offset="100%" stop-color="${deepStop}" />
          </radialGradient>
        </defs>
        <rect x="4" y="4" width="92" height="92" rx="22" fill="url(#${bgId})" stroke="${stroke}" stroke-width="4.2" />
        <polygon points="10,6 44,6 6,44 6,10" fill="url(#${glossId})" />
        <polygon points="52,6 64,6 6,64 6,52" fill="rgba(255,255,255,0.36)" />
        <rect x="8.5" y="8.5" width="83" height="83" rx="18" fill="none" stroke="rgba(8,56,112,0.38)" stroke-width="1.6" />
        <rect x="10.5" y="10.5" width="79" height="79" rx="16" fill="none" stroke="rgba(255,255,255,0.8)" stroke-width="1.3" />
        <circle cx="16" cy="16" r="3.4" fill="rgba(255,255,255,0.88)" />
        ${circles}
      </svg>
    `;
  }

  // Luxury porcelain-ivory classic die with deeply carved recessed concave pips
  const bgId = `dcBg_${uid}`;
  const pipId = `dcPip_${uid}`;
  const rimId = `dcRim_${uid}`;
  const stroke = highlight ? '#e09b24' : '#d6c6ac';

  const deepStop = isAccent ? '#630c08' : '#080c12';
  const midStop = isAccent ? '#c7241c' : '#1b2534';
  const lightStop = isAccent ? '#f04e41' : '#3a4a62';
  const arcTint = isAccent ? 'rgba(255,212,204,0.52)' : 'rgba(205,224,250,0.42)';

  const circles = pips
    .map(([cx, cy]) => {
      const arcR = (r * 0.72).toFixed(2);
      const ax1 = (cx + r * 0.68).toFixed(2);
      const ay1 = (cy + r * 0.22).toFixed(2);
      const ax2 = (cx + r * 0.16).toFixed(2);
      const ay2 = (cy + r * 0.7).toFixed(2);
      return `
        <circle cx="${cx}" cy="${cy}" r="${(r + 1.35).toFixed(2)}" fill="url(#${rimId})" />
        <circle cx="${cx}" cy="${cy}" r="${r.toFixed(2)}" fill="url(#${pipId})" stroke="rgba(0,0,0,0.26)" stroke-width="0.9" />
        <path d="M ${ax1} ${ay1} A ${arcR} ${arcR} 0 0 1 ${ax2} ${ay2}" fill="none" stroke="${arcTint}" stroke-width="1.5" stroke-linecap="round" />`;
    })
    .join('');

  return `
    <svg viewBox="0 0 100 100" class="die-face-svg" aria-hidden="true">
      <defs>
        <radialGradient id="${bgId}" cx="40%" cy="34%" r="76%">
          <stop offset="0%" stop-color="${highlight ? '#fff9e0' : '#fffef9'}" />
          <stop offset="62%" stop-color="${highlight ? '#fff0c2' : '#f7f0e2'}" />
          <stop offset="100%" stop-color="${highlight ? '#f3d997' : '#e0d0b6'}" />
        </radialGradient>
        <linearGradient id="${rimId}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="rgba(105,82,56,0.36)" />
          <stop offset="48%" stop-color="rgba(255,255,255,0)" />
          <stop offset="100%" stop-color="rgba(255,255,255,0.9)" />
        </linearGradient>
        <radialGradient id="${pipId}" cx="66%" cy="68%" r="78%" fx="68%" fy="70%">
          <stop offset="0%" stop-color="${lightStop}" />
          <stop offset="52%" stop-color="${midStop}" />
          <stop offset="100%" stop-color="${deepStop}" />
        </radialGradient>
      </defs>
      <rect x="4" y="4" width="92" height="92" rx="22" fill="url(#${bgId})" stroke="${stroke}" stroke-width="4.5" />
      <rect x="9.5" y="9.5" width="81" height="81" rx="17" fill="none" stroke="rgba(255,255,255,0.72)" stroke-width="1.6" />
      <rect x="8" y="8" width="84" height="84" rx="18" fill="none" stroke="rgba(145,120,86,0.18)" stroke-width="1.2" />
      ${circles}
    </svg>
  `;
}
