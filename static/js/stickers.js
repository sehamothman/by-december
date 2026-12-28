/** Sticker poster: a huge heading above tilted, colourful stickers. */
import { canvas as cv, ctx as g, loadSvg } from './canvas.js';
import { pickPicture } from './goals.js';
import { icon, star } from './pictures.js';
import { contrast } from './utils.js';

const probe = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
probe.style.cssText = 'position:absolute;width:400px;height:400px;visibility:hidden;left:-999px;top:0';
probe.setAttribute('aria-hidden', 'true');
document.body.append(probe);
const box = (svg) => {
  probe.innerHTML = '<g>' + svg + '</g>';
  const b = probe.firstChild.getBBox();
  return [b.x - 8, b.y - 8, b.width + 16, b.height + 16];
};

/* Sticker shapes. sh: shape, ln: outline, h: height, ic: 0 means words only, st: text style */
const SHAPES = [
  { sh: 'pill', h: 0.62, ic: 1, st: 0 },
  { sh: 'rect', h: 0.68, ic: 1, st: 1 },
  { sh: 'round', h: 1.0, ic: 1, st: 2 },
  { sh: 'pill', ln: 1, h: 0.46, ic: 0, st: 3 },
  { sh: 'rect', h: 0.44, ic: 0, st: 4 },
  { sh: 'round', h: 0.9, ic: 1, st: 3 },
  { sh: 'pill', h: 0.74, ic: 1, st: 2 },
  { sh: 'rect', h: 0.8, ic: 1, st: 1 },
  { sh: 'pill', ln: 1, h: 0.5, ic: 0, st: 1 },
  { sh: 'round', h: 0.7, ic: 1, st: 4 },
];
/* Set for each draw from the theme: heavy, bold and italic lettering. */
let BL, BO, IT;
const up = (t) => t.toUpperCase(),
  as = (t) => t;
/* text styles: [lead font, case, size, spacing], [main font, case] */
const textStyles = () => [
  [
    [BL, up, 0.8, 0],
    [BL, up],
  ],
  [
    [BO, up, 0.72, 0],
    [BL, up],
  ],
  [
    [IT, as, 0.95, 0],
    [BL, as],
  ],
  [
    [BO, up, 0.72, 0],
    [IT, as],
  ],
  [
    [BO, up, 0.62, 0.1],
    [BL, up],
  ],
];
const lead = (t) => {
  const w = t.split(/\s+/);
  if (w.length < 2) return ['', t];
  let k = 1;
  while (k < w.length - 1 && /^(a|an|my|the|to|in|more|for|of|with|at|on|\w+ing)$/i.test(w[k])) k++;
  return [w.slice(0, k).join(' '), w.slice(k).join(' ')];
};
const wrap = (txt, w) => {
  const o = [];
  let c = '';
  for (const t of txt.split(/\s+/)) {
    const n = c ? c + ' ' + t : t;
    if (c && g.measureText(n).width > w) {
      o.push(c);
      c = t;
    } else c = n;
  }
  o.push(c);
  return o;
};
/* rows of text that fit a box */
const type = (txt, sty, w, h, max) => {
  const [a, b] = lead(txt),
    [A1, B1] = textStyles()[sty];
  for (let z = max; ; z -= 2) {
    const rows = [];
    let ok = true;
    const add = (t, F, cs, k, sp) => {
      if (!t) return;
      const q = z * k;
      g.font = F.replace('{}', q);
      g.letterSpacing = sp * q + 'px';
      for (const l of wrap(cs(t), w)) {
        if (g.measureText(l).width > w) ok = false;
        rows.push({ l, z: q, F, sp: sp * q });
      }
    };
    add(a, A1[0], A1[1], A1[2], A1[3]);
    const n1 = rows.length;
    add(b, B1[0], B1[1], F(B1[0]), 0);
    g.letterSpacing = '0px';
    const H = rows.reduce((s, x) => s + x.z * 1.06, 0);
    if (z <= 12 || (ok && H <= h && n1 <= 1 && rows.length - n1 <= 2)) return { rows, H };
  }
};
const F = (f) => (f == IT ? 1.15 : 1);
const rowsAt = (o, x, y, col) => {
  g.fillStyle = col;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  for (const r of o.rows) {
    y += r.z * 0.53;
    g.font = r.F.replace('{}', r.z);
    g.letterSpacing = r.sp + 'px';
    g.fillText(r.l, x + r.sp / 2, y);
    y += r.z * 0.53;
  }
  g.letterSpacing = '0px';
};
const spark = (x, y, r, c) => {
  g.fillStyle = c;
  g.fill(new Path2D(/d="([^"]+)"/.exec(star(x, y, r, c))[1]));
};

/** More goals get more columns, so stickers stay readable. */
const columnsFor = (n, wide) => {
  if (n < 2) return 1;
  if (wide) return n > 18 ? 5 : n > 12 ? 4 : n > 4 ? 3 : 2;
  return n > 21 ? 4 : n > 10 ? 3 : 2;
};

/** Draws the sticker poster. Returns the tiles, or null if a newer draw has started. */
export async function drawStickers({ state: st, theme, goals, size: z, random: r, isCurrent }) {
  ({ heavy: BL, bold: BO, italic: IT } = theme.fonts);
  try {
    await Promise.all([BL, BO, IT].map((f) => document.fonts.load(f.replace('{}', 40), 'Aa')));
  } catch {}
  if (!isCurrent()) return null;
  const palettes = theme.palettes;
  const wide = z.w > z.h,
    m = z.w * (wide ? 0.035 : 0.055),
    used = new Set();
  const ord = goals.map((s, i) => {
    const n = pickPicture(s, st.pick, used);
    if (n) used.add(n);
    return { s, n, i };
  });
  for (let j = ord.length - 1; j > 0 && st.seed != 7; j--) {
    const k = (r() * (j + 1)) | 0;
    [ord[j], ord[k]] = [ord[k], ord[j]];
  }
  // heading: last word huge, the rest small above it
  const tw = (st.title || '2027').trim().split(/\s+/),
    big = up(tw.pop()),
    small = up(tw.join(' '));
  const hw = wide ? z.w * 0.32 : z.w * 0.8;
  let bz = z.h * (wide ? 0.4 : 0.24);
  g.font = BL.replace('{}', bz);
  bz = Math.min(bz, (bz * hw) / g.measureText(big).width);
  let sz = small ? z.w * (wide ? 0.022 : 0.042) : 0;
  if (small) {
    g.font = BO.replace('{}', sz);
    g.letterSpacing = sz * 0.14 + 'px';
    sz = Math.min(sz, (sz * hw) / g.measureText(small).width);
    g.letterSpacing = '0px';
  }
  const top = wide ? m : m + sz * 1.7 + bz * 0.86 + z.h * 0.02,
    area = wide
      ? { x: m * 2 + hw, y: m, w: z.w - hw - m * 3, h: z.h - m * 2 }
      : { x: m, y: top, w: z.w - m * 2, h: z.h - top - m };
  const n = ord.length,
    nc = columnsFor(n, wide),
    gp = z.w * (wide ? 0.02 : 0.035) * (n > 10 ? 0.75 : 1),
    cw = (area.w - gp * (nc - 1)) / nc;
  const col = Array.from({ length: nc }, () => ({ h: 0, t: [] }));
  ord.forEach((t, i) => {
    const turn = i + (st.seed - 7),
      k = { ...SHAPES[turn % SHAPES.length], ...palettes[turn % palettes.length] },
      ic = t.n && (k.ic || st.pick[t.s]);
    const c = col.reduce((a, b) => (b.h < a.h - 1e-6 ? b : a)),
      hh = ic ? Math.max(k.h, 0.62) : t.n || !k.ic ? k.h : 0.5;
    c.t.push({ ...t, k, ic, hh });
    c.h += hh;
  });
  const out = [];
  col.forEach((c, ci) => {
    const free = area.h - gp * (c.t.length - 1),
      sc = Math.min(free / c.h, cw * 1.35),
      used = c.h * sc + gp * (c.t.length - 1);
    let y = area.y + (area.h - used) / 2;
    c.t.forEach((t, j) => {
      const h = t.hh * sc;
      out.push({
        ...t,
        t: 'goal',
        x: area.x + ci * (cw + gp),
        y,
        w: cw,
        h,
        rot: (((ci + j) % 2 ? 1 : -1) * (3 + r() * 3.5) * Math.PI) / 180,
      });
      y += h + gp;
    });
  });
  for (const t of out) {
    const a = t.rot < 0 ? -t.rot : t.rot,
      q = 1 / (1 + Math.sin(a) * Math.max(t.w / t.h, t.h / t.w) * 0.45);
    t.bw = t.w * Math.max(q, 0.88);
    t.bh = t.h * Math.max(q, 0.8);
    if (t.h / t.w < 0.45 && !st.pick[t.s]) t.ic = 0;
    const pill = t.k.sh == 'pill',
      iw = t.bw * (pill ? 0.74 : 0.84),
      ih = t.bh * (pill ? 0.8 : 0.84);
    t.o = type(t.s, t.k.st, iw, t.ic ? ih * 0.5 : ih, t.bw * (t.ic ? 0.15 : 0.19));
    if (t.ic) {
      const sv = icon(t.n, t.k),
        b = box(sv),
        fh = ih - t.o.H - t.bh * 0.05,
        fw = iw * (pill ? 0.72 : 0.9),
        e = Math.min(fw / b[2], fh / b[3]);
      t.iw = b[2] * e;
      t.ih = b[3] * e;
      t.im = await loadSvg(
        [st.theme, t.n, t.k.fill, t.iw | 0].join(),
        `<svg xmlns="http://www.w3.org/2000/svg" width="${Math.ceil(t.iw * 1.2)}" height="${Math.ceil(t.ih * 1.2)}" viewBox="${b.join(' ')}">${sv}</svg>`,
      );
    }
  }
  if (!isCurrent()) return null;
  cv.width = z.w;
  cv.height = z.h;
  g.fillStyle = theme.paper;
  g.fillRect(0, 0, z.w, z.h);
  const hx = wide ? m + hw / 2 : z.w / 2;
  let hy = wide ? z.h / 2 - (sz * 1.5 + bz * 0.75) / 2 : m;
  g.fillStyle = theme.ink;
  g.textAlign = 'center';
  g.textBaseline = 'alphabetic';
  if (small) {
    g.font = BO.replace('{}', sz);
    g.letterSpacing = sz * 0.14 + 'px';
    g.fillText(small, hx + sz * 0.07, hy + sz * 0.8);
    g.letterSpacing = '0px';
    hy += sz * 1.6;
  }
  g.font = BL.replace('{}', bz);
  g.fillText(big, hx, hy + bz * 0.74);
  for (const t of out) {
    const k = t.k,
      w = t.bw,
      h = t.bh;
    g.save();
    g.translate(t.x + t.w / 2, t.y + t.h / 2);
    g.rotate(t.rot);
    g.beginPath();
    g.roundRect(
      -w / 2,
      -h / 2,
      w,
      h,
      k.sh == 'pill'
        ? Math.min(w, h) / 2
        : k.sh == 'round'
          ? z.w * Math.max(theme.corner, 0.014)
          : z.w * theme.corner,
    );
    g.fillStyle = k.fill;
    g.fill();
    if (k.ln || contrast(k.fill, theme.paper) < 1.15) {
      g.strokeStyle = theme.ink;
      g.lineWidth = z.w * (wide ? 0.0025 : 0.0045);
      g.stroke();
    }
    const gap = t.ic ? h * 0.05 : 0,
      H = t.o.H + (t.ic ? t.ih + gap : 0);
    let y = -H / 2;
    if (t.ic) {
      g.drawImage(t.im, -t.iw / 2, y, t.iw, t.ih);
      y += t.ih + gap;
    }
    rowsAt(t.o, 0, y, k.text);
    g.restore();
  }
  const s = z.w * (wide ? 0.018 : 0.034);
  out
    .filter((t, i) => i % 3 == 0)
    .slice(0, 3)
    .forEach((t, i) => {
      const right = t.x + t.w > z.w - m * 1.5;
      spark(
        right ? t.x - gp / 2 : t.x + t.w + gp / 2,
        Math.min(t.y + t.h + gp / 2, z.h - m * 0.9),
        s,
        theme.sparks[i],
      );
    });
  return out;
}
