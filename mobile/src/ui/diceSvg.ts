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

  if (skin === 'slime') {
    const bgId = `dsBg_${uid}`;
    const glossId = `dsGloss_${uid}`;
    const pipId = `dsPip_${uid}`;
    const rimId = `dsRim_${uid}`;
    const outerStroke = '#10243d';

    // Deep dark-ruby & deep midnight-navy recessed pips for crisp contrast on blue slime jelly
    const deepStop = isAccent ? '#330308' : '#030a1c';
    const midStop = isAccent ? '#961020' : '#0a1e47';
    const lightStop = isAccent ? '#db273a' : '#183d82';
    const arcTint = isAccent ? 'rgba(255,204,212,0.62)' : 'rgba(186,232,255,0.6)';

    const circles = pips
      .map(([cx, cy]) => {
        const arcR = (r * 0.72).toFixed(2);
        const ax1 = (cx + r * 0.68).toFixed(2);
        const ay1 = (cy + r * 0.22).toFixed(2);
        const ax2 = (cx + r * 0.16).toFixed(2);
        const ay2 = (cy + r * 0.7).toFixed(2);
        return `
          <circle cx="${cx}" cy="${cy}" r="${(r + 1.4).toFixed(2)}" fill="rgba(224,248,255,0.58)" />
          <circle cx="${cx}" cy="${cy}" r="${(r + 0.85).toFixed(2)}" fill="url(#${rimId})" />
          <circle cx="${cx}" cy="${cy}" r="${r.toFixed(2)}" fill="url(#${pipId})" stroke="rgba(4,18,46,0.5)" stroke-width="1" />
          <path d="M ${ax1} ${ay1} A ${arcR} ${arcR} 0 0 1 ${ax2} ${ay2}" fill="none" stroke="${arcTint}" stroke-width="1.5" stroke-linecap="round" />`;
      })
      .join('');

    return `
      <svg viewBox="0 0 100 100" class="die-face-svg" aria-hidden="true">
        <defs>
          <radialGradient id="${bgId}" cx="38%" cy="32%" r="76%">
            <stop offset="0%" stop-color="${highlight ? '#d6f7ff' : '#c2f3ff'}" />
            <stop offset="54%" stop-color="${highlight ? '#66d0ff' : '#45c0ff'}" />
            <stop offset="100%" stop-color="#1976d2" />
          </radialGradient>
          <linearGradient id="${glossId}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="rgba(255,255,255,0.72)" />
            <stop offset="100%" stop-color="rgba(255,255,255,0)" />
          </linearGradient>
          <linearGradient id="${rimId}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="rgba(6,34,82,0.5)" />
            <stop offset="48%" stop-color="rgba(255,255,255,0)" />
            <stop offset="100%" stop-color="rgba(224,248,255,0.9)" />
          </linearGradient>
          <radialGradient id="${pipId}" cx="66%" cy="68%" r="78%" fx="68%" fy="70%">
            <stop offset="0%" stop-color="${lightStop}" />
            <stop offset="52%" stop-color="${midStop}" />
            <stop offset="100%" stop-color="${deepStop}" />
          </radialGradient>
        </defs>
        <rect x="3" y="3" width="94" height="94" rx="22" fill="url(#${bgId})" fill-opacity="0.95" stroke="${outerStroke}" stroke-width="5.5" />
        <ellipse cx="26" cy="18" rx="15" ry="6.5" transform="rotate(-18 26 18)" fill="url(#${glossId})" />
        <circle cx="80" cy="19" r="4.2" fill="rgba(232,250,255,0.52)" />
        <circle cx="79" cy="18" r="1.4" fill="rgba(255,255,255,0.85)" />
        <circle cx="19" cy="79" r="3.4" fill="rgba(232,250,255,0.45)" />
        <circle cx="84" cy="74" r="2.5" fill="rgba(232,250,255,0.4)" />
        <rect x="9" y="9" width="82" height="82" rx="17" fill="none" stroke="${highlight ? '#f5b82e' : 'rgba(224,248,255,0.72)'}" stroke-width="${highlight ? '2.6' : '1.8'}" />
        ${circles}
      </svg>
    `;
  }

  // Luxury porcelain-ivory classic die with crisp dark outline & deeply carved recessed concave pips
  const bgId = `dcBg_${uid}`;
  const pipId = `dcPip_${uid}`;
  const rimId = `dcRim_${uid}`;
  const outerStroke = '#1b2432';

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
      <rect x="3" y="3" width="94" height="94" rx="22" fill="url(#${bgId})" stroke="${outerStroke}" stroke-width="5.5" />
      <rect x="9.5" y="9.5" width="81" height="81" rx="17" fill="none" stroke="${highlight ? '#e09b24' : 'rgba(255,255,255,0.72)'}" stroke-width="${highlight ? '2.6' : '1.6'}" />
      <rect x="8" y="8" width="84" height="84" rx="18" fill="none" stroke="rgba(145,120,86,0.18)" stroke-width="1.2" />
      ${circles}
    </svg>
  `;
}
