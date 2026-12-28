/** The shared drawing surface and a small cache for SVG images. */
export const canvas = document.getElementById('cv');
export const ctx = canvas.getContext('2d');

const cache = new Map();

/** Turns SVG text into an image, once per key. */
export function loadSvg(key, svg) {
  if (!cache.has(key)) {
    if (cache.size > 150) cache.clear();
    cache.set(
      key,
      new Promise((resolve, reject) => {
        const image = new Image();
        image.onload = () => resolve(image);
        image.onerror = reject;
        image.src = 'data:image/svg+xml,' + encodeURIComponent(svg);
      }),
    );
  }
  return cache.get(key);
}

/** Green tick on a finished goal. */
export function drawDoneBadge(tile, size) {
  const r = Math.min(size.w, size.h) * 0.032;
  const x = Math.min(tile.x + tile.w - r * 0.9, size.w - r * 1.3);
  const y = Math.max(tile.y + r * 0.9, r * 1.3);
  ctx.save();
  ctx.translate(x, y);
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, 7);
  ctx.fillStyle = '#1f8a4c';
  ctx.fill();
  ctx.lineWidth = r * 0.16;
  ctx.strokeStyle = '#fff';
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-r * 0.42, 0);
  ctx.lineTo(-r * 0.1, r * 0.34);
  ctx.lineTo(r * 0.45, -r * 0.34);
  ctx.lineWidth = r * 0.24;
  ctx.lineCap = ctx.lineJoin = 'round';
  ctx.stroke();
  ctx.restore();
}
