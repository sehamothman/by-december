/** Board state: the current board, saved boards and shared links. */
import { SIZES, THEMES } from './themes.js';

export const EXAMPLE_GOALS =
  'Travel to Japan, get fit, buy my first car, read 20 books, save money, more time with family';

export const DEFAULT_TITLE = 'By December 2027';

const CURRENT = 'vb1';
const SAVED = 'vb-boards';
const isMap = (v) => v && typeof v === 'object' && !Array.isArray(v);

/** Fills gaps and drops anything invalid, whatever the source. */
export function cleanState(raw) {
  const s = isMap(raw) ? raw : {};
  return {
    v: 3,
    goals: typeof s.goals === 'string' ? s.goals.slice(0, 1500) : EXAMPLE_GOALS,
    title: typeof s.title === 'string' ? s.title.slice(0, 40) : DEFAULT_TITLE,
    theme: Object.hasOwn(THEMES, s.theme) ? s.theme : 'sticker',
    size: Object.hasOwn(SIZES, s.size) ? s.size : 'poster',
    seed: Number.isInteger(s.seed) && s.seed >= 7 && s.seed < 1e6 ? s.seed : 7,
    pick: isMap(s.pick) ? { ...s.pick } : {},
    done: isMap(s.done) ? { ...s.done } : {},
  };
}

const read = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
};
const write = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
};

export function loadCurrent() {
  const raw = read(CURRENT, {});
  const state = cleanState(raw);
  // Boards from before the site had a name move to the new default title.
  if (raw?.v !== 3 && state.title === 'Things to do in 2027') state.title = DEFAULT_TITLE;
  return state;
}
export const keepCurrent = (state) => write(CURRENT, state);

export const listBoards = () => {
  const boards = read(SAVED, []);
  return Array.isArray(boards) ? boards : [];
};
export function saveBoard(state) {
  const boards = listBoards();
  const name = state.title.trim() || 'My board';
  const board = { name, state: cleanState(state) };
  const i = boards.findIndex((b) => b.name === name);
  if (i < 0) boards.push(board);
  else boards[i] = board;
  return write(SAVED, boards);
}
export const removeBoard = (name) =>
  write(
    SAVED,
    listBoards().filter((b) => b.name !== name),
  );

/** True when the Python server is running, so links can be shared. */
export async function canShare() {
  try {
    const res = await fetch('api/health');
    return res.ok && (await res.json()).status === 'ok';
  } catch {
    return false;
  }
}
export async function shareBoard(state) {
  const res = await fetch('api/boards', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(state),
  });
  if (!res.ok) throw new Error('The board could not be shared.');
  const url = new URL(location.href);
  url.search = '?board=' + (await res.json()).id;
  url.hash = '';
  return url.href;
}
export async function loadShared(id) {
  const res = await fetch('api/boards/' + encodeURIComponent(id));
  if (!res.ok) throw new Error('This shared board was not found.');
  return cleanState(await res.json());
}
