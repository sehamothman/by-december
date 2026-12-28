/** Colour themes and board sizes. Every theme draws stickers, in its own colours and lettering. */
import { contrast, mix, on } from './utils.js';

/** Chooses text and picture colours that stay visible on one sticker. */
function paletteFor(fill, { accents, d, l }) {
  const clear = accents.filter((c) => contrast(c, fill) > 1.5);
  const text = on(fill, { d, l });
  const [a = text, b = mix(a, fill, 0.45), c = mix(a, l, 0.5)] = clear;
  return {
    fill,
    text,
    a,
    b,
    c,
    d: contrast(d, fill) > 1.8 ? d : mix(d, l, 0.4),
    l: contrast(l, fill) > 1.15 ? l : mix(fill, d, 0.18),
  };
}

const makeTheme = ({ fills, ...theme }) => ({
  ink: theme.d,
  corner: 0,
  sparks: theme.accents,
  palettes: fills?.map((fill) => paletteFor(fill, theme)),
  ...theme,
});

const fonts = (heavy, bold, italic) => ({ heavy, bold, italic });

/* Hand-picked colours for the original look. */
const CLASSIC = [
  { fill: '#e54d35', text: '#fffaf0', a: '#f7e6c4', b: '#f2a98c', c: '#f5cf72', d: '#26251f', l: '#fffaf0' },
  { fill: '#c2cdae', text: '#26251f', a: '#e54d35', b: '#7d9168', c: '#efc750', d: '#26251f', l: '#fffaf0' },
  { fill: '#234f9f', text: '#fffaf0', a: '#dcecff', b: '#8db7ee', c: '#efc750', d: '#10244f', l: '#fffaf0' },
  { fill: '#f1bbd0', text: '#26251f', a: '#e54d35', b: '#234f9f', c: '#efc750', d: '#26251f', l: '#fffaf0' },
  { fill: '#efc750', text: '#26251f', a: '#e54d35', b: '#234f9f', c: '#fff3c9', d: '#26251f', l: '#fffaf0' },
  { fill: '#26251f', text: '#fffaf0', a: '#e54d35', b: '#8fae7c', c: '#efc750', d: '#6b675a', l: '#fffaf0' },
  { fill: '#b9a7e0', text: '#26251f', a: '#234f9f', b: '#f1bbd0', c: '#efc750', d: '#26251f', l: '#fffaf0' },
  { fill: '#f28c45', text: '#26251f', a: '#234f9f', b: '#f1bbd0', c: '#ffe3a3', d: '#26251f', l: '#fffaf0' },
  { fill: '#fffaf0', text: '#26251f', a: '#e54d35', b: '#234f9f', c: '#efc750', d: '#26251f', l: '#c2cdae' },
  { fill: '#8fae7c', text: '#26251f', a: '#fffaf0', b: '#234f9f', c: '#efc750', d: '#26251f', l: '#fffaf0' },
];

/*
 * n: name, bg: page, paper: board, d: dark, l: light,
 * accents: picture and star colours, fills: sticker colours, corner: roundness
 */
export const THEMES = {
  sticker: makeTheme({
    n: 'Classic',
    bg: '#c2cdae',
    paper: '#f2eddc',
    d: '#26251f',
    l: '#fffaf0',
    accents: ['#e54d35', '#234f9f', '#f28c45'],
    palettes: CLASSIC,
    fonts: fonts(
      '900 {}px "Libre Franklin", "Arial Black", sans-serif',
      '700 {}px "Libre Franklin", Arial, sans-serif',
      'italic 500 {}px Lora, Georgia, serif',
    ),
  }),
  dreamy: makeTheme({
    n: 'Dreamy',
    bg: '#f9dfe2',
    paper: '#fff1ec',
    d: '#4b2140',
    l: '#fffaf7',
    corner: 0.03,
    accents: ['#d9607f', '#8f6bb8', '#ffc978'],
    fills: ['#d9607f', '#f9c9d3', '#8f6bb8', '#ffd9a0', '#d8c6ec', '#fffaf7', '#f4a48f'],
    fonts: fonts(
      '800 {}px "Baloo 2", "Arial Rounded MT Bold", sans-serif',
      '600 {}px "Baloo 2", Arial, sans-serif',
      'italic 500 {}px Fraunces, Georgia, serif',
    ),
  }),
  minimal: makeTheme({
    n: 'Minimal',
    bg: '#e4dcd1',
    paper: '#f7f4ee',
    d: '#33302c',
    l: '#ffffff',
    accents: ['#a8744c', '#76876f', '#d9bf97'],
    fills: ['#b08968', '#ddd3c4', '#33302c', '#ffffff', '#a9b3a0', '#cdb79b', '#76876f'],
    fonts: fonts(
      '600 {}px Jost, "Century Gothic", sans-serif',
      '400 {}px Jost, "Century Gothic", sans-serif',
      'italic 500 {}px "Cormorant Garamond", Georgia, serif',
    ),
  }),
  bold: makeTheme({
    n: 'Bold',
    bg: '#ffd02e',
    paper: '#ffffff',
    d: '#1b1650',
    l: '#ffffff',
    accents: ['#ff4f3f', '#2f6bff', '#ffd02e'],
    fills: ['#ff4f3f', '#ffd02e', '#2f6bff', '#ff9ccb', '#12b5a0', '#1b1650', '#ffffff'],
    fonts: fonts(
      '900 {}px Rubik, "Arial Black", sans-serif',
      '700 {}px Rubik, Arial, sans-serif',
      'italic 700 {}px Rubik, Arial, sans-serif',
    ),
  }),
  luxe: makeTheme({
    n: 'Luxe',
    bg: '#3a1233',
    paper: '#210a1f',
    ink: '#f0d3a4',
    d: '#210a1f',
    l: '#f8eadb',
    accents: ['#d9a870', '#f0d3a4', '#b5607a'],
    fills: ['#8c3f5c', '#f0d3a4', '#4f1f46', '#c99a6b', '#f8eadb', '#6e2a4c', '#d79aa5'],
    fonts: fonts(
      '900 {}px "Playfair Display", Georgia, serif',
      '700 {}px "Playfair Display", Georgia, serif',
      'italic 500 {}px "Playfair Display", Georgia, serif',
    ),
  }),
  nature: makeTheme({
    n: 'Nature',
    bg: '#dbe8c9',
    paper: '#f8f3de',
    d: '#17382a',
    l: '#fbf9ea',
    corner: 0.012,
    accents: ['#c4663a', '#3f7d4e', '#f0bd5b'],
    fills: ['#3f7d4e', '#e9a23b', '#17382a', '#c9dba0', '#c4663a', '#a9cfc0', '#fbf9ea'],
    fonts: fonts(
      '400 {}px "Young Serif", Georgia, serif',
      '700 {}px Figtree, Arial, sans-serif',
      'italic 500 {}px Lora, Georgia, serif',
    ),
  }),
  ocean: makeTheme({
    n: 'Ocean',
    bg: '#bfe9ee',
    paper: '#f1fbfb',
    d: '#062f4a',
    l: '#f6feff',
    corner: 0.02,
    accents: ['#ff8f70', '#1580a8', '#ffd98a'],
    fills: ['#0b5c86', '#ff8f70', '#3cc0bd', '#b9ecec', '#ffd98a', '#062f4a', '#f6feff'],
    fonts: fonts(
      '800 {}px Outfit, Arial, sans-serif',
      '600 {}px Outfit, Arial, sans-serif',
      'italic 500 {}px Fraunces, Georgia, serif',
    ),
  }),
};

/** Board sizes in pixels. */
export const SIZES = {
  phone: { n: 'Phone', w: 1080, h: 1920 },
  desktop: { n: 'Computer', w: 1920, h: 1080 },
  poster: { n: 'Poster', w: 1500, h: 2000 },
};
