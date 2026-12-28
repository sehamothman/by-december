/** Seeded random numbers, so a board always looks the same. */
export const rng = (s) => () => {
  s = (s + 0x6d2b79f5) | 0;
  let t = Math.imul(s ^ (s >>> 15), 1 | s);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const lum = (h) => {
  const v = [1, 3, 5].map((i) => {
    const c = parseInt(h.substr(i, 2), 16) / 255;
    return c < 0.04 ? c / 12.9 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2];
};
/** Contrast between two hex colours, from 1 (same) to 21. */
export const contrast = (a, b) => {
  const x = lum(a),
    y = lum(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
};
/** Picks the dark or light text colour that reads best on a fill. */
export const on = (f, p) => (contrast(f, p.d) > contrast(f, p.l) ? p.d : p.l);

/** Blends two hex colours. */
export const mix = (from, to, share) =>
  '#' +
  [1, 3, 5]
    .map((i) => {
      const [x, y] = [from, to].map((h) => parseInt(h.slice(i, i + 2), 16));
      return Math.round(x + (y - x) * share)
        .toString(16)
        .padStart(2, '0');
    })
    .join('');
