/** Connects the form, the board and the buttons. */
import { canvas, drawDoneBadge } from './canvas.js';
import { MAX_GOALS, parseGoals, PICTURE_NAMES } from './goals.js';
import { drawStickers } from './stickers.js';
import * as store from './storage.js';
import { SIZES, THEMES } from './themes.js';
import { on, rng } from './utils.js';

const $ = (id) => document.getElementById(id);
const say = (text) => {
  $('msg').textContent = text;
};

let state = store.loadCurrent();
let latest = 0;

async function draw() {
  const me = ++latest;
  const theme = THEMES[state.theme];
  const size = SIZES[state.size];
  const goals = parseGoals(state.goals);
  const tiles = await drawStickers({
    state,
    theme,
    goals,
    size,
    random: rng(state.seed),
    isCurrent: () => me === latest,
  });
  if (!tiles || me !== latest) return;

  const goalTiles = tiles.filter((t) => t.t === 'goal');
  goalTiles.filter((t) => state.done[t.s]).forEach((t) => drawDoneBadge(t, size));

  canvas.setAttribute('aria-label', `Board titled ${state.title}: ${goals.join(', ')}`);
  const board = $('board');
  board.style.aspectRatio = `${size.w}/${size.h}`;
  board.style.width = `min(100%, ${((82 * size.w) / size.h).toFixed(1)}vh)`;
  $('hits').replaceChildren(...goalTiles.map((t) => pictureButton(t, goalTiles, size)));
}

/** Invisible button over a tile: a tap changes its picture. */
function pictureButton(tile, tiles, size) {
  const button = document.createElement('button');
  button.type = 'button';
  button.setAttribute('aria-label', `Change picture for ${tile.s}`);
  button.style.left = `${(tile.x / size.w) * 100}%`;
  button.style.top = `${(tile.y / size.h) * 100}%`;
  button.style.width = `${(tile.w / size.w) * 100}%`;
  button.style.height = `${(tile.h / size.h) * 100}%`;
  button.onclick = async () => {
    const used = new Set(tiles.map((t) => t.n));
    let i = PICTURE_NAMES.indexOf(tile.n);
    for (let k = 0; k < PICTURE_NAMES.length; k++) {
      i = (i + 1) % PICTURE_NAMES.length;
      if (!used.has(PICTURE_NAMES[i])) break;
    }
    state.pick[tile.s] = PICTURE_NAMES[i];
    await update();
    $('hits')
      .querySelector(`[aria-label="${CSS.escape(`Change picture for ${tile.s}`)}"]`)
      ?.focus({ preventScroll: true });
  };
  return button;
}

function paintPage() {
  const theme = THEMES[state.theme];
  const dark = state.theme === 'luxe';
  const main = theme.ink;
  const css = document.documentElement.style;
  css.setProperty('--bg', theme.bg);
  css.setProperty('--ink', dark ? theme.l : theme.d);
  css.setProperty('--field', dark ? '#4a1c42' : theme.l);
  css.setProperty('--main', main);
  css.setProperty('--onmain', on(main, theme));
  css.colorScheme = dark ? 'dark' : 'light';
  for (const [id, value] of [
    ['themes', state.theme],
    ['sizes', state.size],
  ]) {
    $(id)
      .querySelectorAll('button')
      .forEach((b) => b.setAttribute('aria-pressed', b.dataset.k === value));
  }
  const extra = parseGoals(state.goals, Infinity).length - MAX_GOALS;
  $('hint').textContent =
    state.goals === store.EXAMPLE_GOALS
      ? 'These are examples. Replace them with yours, separated by commas or new lines.'
      : extra > 0
        ? `Only the first ${MAX_GOALS} goals fit. ${extra} left off.`
        : `Separate goals with commas or new lines. Up to ${MAX_GOALS} fit on a board.`;
}

function paintProgress() {
  const goals = parseGoals(state.goals);
  const done = goals.filter((g) => state.done[g]).length;
  $('progress').hidden = !goals.length;
  $('count').textContent = `${done} of ${goals.length} done`;
  $('bar').max = goals.length || 1;
  $('bar').value = done;
  $('checks').replaceChildren(
    ...goals.map((goal, i) => {
      const label = document.createElement('label');
      const box = document.createElement('input');
      box.type = 'checkbox';
      box.id = `goal-${i}`;
      box.checked = Boolean(state.done[goal]);
      box.onchange = () => {
        if (box.checked) state.done[goal] = true;
        else delete state.done[goal];
        update().then(() => $(box.id)?.focus({ preventScroll: true }));
      };
      label.append(box, goal);
      return label;
    }),
  );
}

function paintBoards() {
  const boards = store.listBoards();
  $('mine').hidden = !boards.length;
  $('list').replaceChildren(
    ...boards.map(({ name, state: saved }) => {
      const row = document.createElement('li');
      const open = document.createElement('button');
      const remove = document.createElement('button');
      open.type = remove.type = 'button';
      open.textContent = name;
      remove.textContent = 'Delete';
      remove.setAttribute('aria-label', `Delete ${name}`);
      open.onclick = () => {
        show(store.cleanState(saved));
        say(`Opened "${name}".`);
      };
      remove.onclick = () => {
        store.removeBoard(name);
        paintBoards();
        say(`Deleted "${name}".`);
      };
      row.append(open, remove);
      return row;
    }),
  );
}

function update({ keep = true } = {}) {
  $('pic').hidden = true;
  say('');
  paintPage();
  paintProgress();
  if (keep) store.keepCurrent(state);
  return draw();
}

function show(next, options) {
  state = next;
  $('goals').value = state.goals;
  $('title').value = state.title;
  return update(options);
}

const toBlob = () => new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));

async function download() {
  const filename = 'by-december.png';
  const data = await toBlob();
  if (!window.claude) {
    const link = document.createElement('a');
    link.href = URL.createObjectURL(data);
    link.download = filename;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 10000);
    say('Your picture is downloading.');
    return;
  }
  // Inside Claude, downloads go through its own dialog.
  if (claudeDownloads) {
    try {
      await claudeDownloads.save({ filename, data });
      say('Your picture is ready.');
    } catch {
      say('The picture was not saved. You can try again.');
    }
    return;
  }
  $('pic').src = canvas.toDataURL('image/png');
  $('pic').hidden = false;
  say('Press and hold the picture below, or right-click it, to save it.');
}

let claudeDownloads = null;
window.claude
  ?.use?.('downloads')
  .then((d) => {
    claudeDownloads = d;
  })
  .catch(() => {});

async function share() {
  $('share').disabled = true;
  try {
    const link = await store.shareBoard(state);
    $('link').value = link;
    $('link').hidden = false;
    try {
      await navigator.clipboard.writeText(link);
      say('Link copied. Anyone with it can see this board.');
    } catch {
      $('link').select();
      say('Copy this link. Anyone with it can see this board.');
    }
  } catch (error) {
    say(error.message);
  } finally {
    $('share').disabled = false;
  }
}

function setUp() {
  $('themes').innerHTML = Object.entries(THEMES)
    .map(([key, t]) => {
      const swatch = t.palettes
        .slice(0, 5)
        .map((p) => p.fill)
        .map((c) => `<i style="background:${c}"></i>`)
        .join('');
      return `<button type="button" data-k="${key}"><span class="sw">${swatch}</span>${t.n}</button>`;
    })
    .join('');
  $('sizes').innerHTML = Object.entries(SIZES)
    .map(([key, s]) => `<button type="button" data-k="${key}">${s.n}</button>`)
    .join('');

  const choose = (id, field) => {
    $(id).onclick = (event) => {
      const button = event.target.closest('button');
      if (button) {
        state[field] = button.dataset.k;
        update();
      }
    };
  };
  choose('themes', 'theme');
  choose('sizes', 'size');

  let timer;
  for (const id of ['goals', 'title']) {
    $(id).oninput = (event) => {
      state[id] = event.target.value;
      clearTimeout(timer);
      timer = setTimeout(update, 300);
    };
  }
  $('f').onsubmit = (event) => {
    event.preventDefault();
    clearTimeout(timer);
    if (!parseGoals(state.goals).length) {
      $('goals').focus();
      $('hint').textContent = 'Type at least one goal first.';
      return;
    }
    update();
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    $('board').scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' });
  };
  $('shuffle').onclick = () => {
    state.seed = Math.max(7, (state.seed + 1) % 1e6);
    update();
  };
  $('save').onclick = download;
  $('share').onclick = share;
  $('keep').onclick = () => {
    const ok = store.saveBoard(state);
    paintBoards();
    say(ok ? 'Saved to your boards in this browser.' : 'This browser does not allow saving.');
  };
}

async function start() {
  setUp();
  paintBoards();
  const id = new URLSearchParams(location.search).get('board');
  if (id) {
    try {
      await show(await store.loadShared(id), { keep: false });
      say('This board was shared with you. Changes you make stay in your own copy.');
    } catch (error) {
      await show(state);
      say(error.message);
    }
  } else {
    await show(state);
  }
  $('share').hidden = !(await store.canShare());
}

start();
