/** Reads goals from plain text and matches each one to a picture. */
import { PICTURES } from './pictures.js';

/* General words (learn, better, start) are tried last. */
const late = ['fit', 'city', 'calm', 'art', 'books', 'plant'];
export const PICTURE_NAMES = [...Object.keys(PICTURES).filter((n) => !late.includes(n)), ...late];

/** The most goals that fit on one board. */
export const MAX_GOALS = 27;

/** Turns free text into clean goals. */
export const parseGoals = (t, limit = MAX_GOALS) =>
  [
    ...new Set(
      t
        .split(
          /\n|;|,(?!\d)|\.(?=\s|$)|\s+and\s+(?=(?:i |to |get|buy|learn|travel|start|save|have|be |find|a |my ))/i,
        )
        .map((s) =>
          s
            .trim()
            .replace(/^[-•*]\s*/, '')
            .replace(
              /^(and\s+)?(i\s*('d like|would like|want|wanna|will|need|hope|wish)\s*(to\s+)?|to\s+)/i,
              '',
            )
            .trim(),
        )
        .filter(Boolean)
        .map((s) => s[0].toUpperCase() + s.slice(1)),
    ),
  ].slice(0, limit);

/** Finds a picture for a goal, avoiding ones already on the board. */
export const matchPicture = (goal, used = new Set()) => {
  const hits = PICTURE_NAMES.filter((n) => new RegExp('(^|[^a-z])(' + PICTURES[n].k + ')', 'i').test(goal));
  return hits.find((n) => !used.has(n)) || hits[0] || null;
};

/** The picture the person chose, or the best match. */
export const pickPicture = (goal, chosen, used) =>
  PICTURE_NAMES.includes(chosen[goal]) ? chosen[goal] : matchPicture(goal, used);
