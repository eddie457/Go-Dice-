const PIP_COORDS: Record<number, Array<[number, number]>> = {
  1: [[50, 50]],
  2: [[28, 28], [72, 72]],
  3: [[27, 27], [50, 50], [73, 73]],
  4: [[28, 28], [72, 28], [28, 72], [72, 72]],
  5: [[27, 27], [73, 27], [50, 50], [27, 73], [73, 73]],
  6: [[28, 24], [72, 24], [28, 50], [72, 50], [28, 76], [72, 76]],
};

export function renderDiceSvg(value: number, highlight = false): string {
  const clamped = Math.max(1, Math.min(6, Math.round(value)));
  const pips = PIP_COORDS[clamped];
  const isRed = clamped === 1 || clamped === 4;
  const r = clamped === 1 ? 14 : 9.2;
  const fill = isRed ? '#d9382e' : '#1f2937';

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
