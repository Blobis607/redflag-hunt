// The game rules. The server uses these to check every guess.
import { MAX_TRIES, type GameState } from '../../shared/api';
import type { Puzzle } from './puzzle';

// What we save for each player.
export type Progress = {
  solved: boolean[];
  triesUsed: number;
};

const isProgress = (data: unknown): data is Progress =>
  typeof data === 'object' &&
  data !== null &&
  'solved' in data &&
  Array.isArray(data.solved) &&
  'triesUsed' in data &&
  typeof data.triesUsed === 'number';

export const readProgress = (saved: string | undefined | null): Progress => {
  if (saved) {
    const data: unknown = JSON.parse(saved);
    if (isProgress(data)) return data;
  }
  return { solved: [false, false, false], triesUsed: 0 };
};

export const getStatus = (progress: Progress): GameState['status'] => {
  if (progress.solved.every(Boolean)) return 'won';
  return progress.triesUsed >= MAX_TRIES ? 'lost' : 'playing';
};

// Turns text (like "post:player") into a number, the same every time.
const hash = (text: string) => {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};

// Shuffles the tile order for one player. The same player on the same
// post always gets the same order, so a refresh doesn't move the tiles.
// order[place on screen] = tile number in the puzzle.
export const tileOrder = (seed: string, count: number): number[] => {
  const order = Array.from({ length: count }, (_, i) => i);
  let state = hash(seed);
  const random = () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
  for (let i = count - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    const a = order[i];
    const b = order[j];
    if (a === undefined || b === undefined) continue;
    order[i] = b;
    order[j] = a;
  }
  return order;
};

// A guess must be 3 different places that exist on the board.
export const isValidGuess = (
  picks: unknown,
  puzzle: Puzzle
): picks is number[] =>
  Array.isArray(picks) &&
  picks.length === puzzle.answers.length &&
  new Set(picks).size === picks.length &&
  picks.every(
    (pick) =>
      typeof pick === 'number' &&
      Number.isInteger(pick) &&
      pick >= 0 &&
      pick < puzzle.tiles.length
  );

// Screen places -> tile numbers in the puzzle.
export const toTiles = (picks: number[], order: number[]) =>
  picks.map((pick) => order[pick] ?? -1);

export const applyGuess = (
  progress: Progress,
  tiles: number[],
  puzzle: Puzzle
): Progress => {
  // A finished game cannot change.
  if (getStatus(progress) !== 'playing') return progress;
  return {
    solved: puzzle.answers.map(
      (answer, i) => progress.solved[i] === true || tiles[i] === answer.tile
    ),
    triesUsed: progress.triesUsed + 1,
  };
};

// Puts the player's name into tiles that say "{player}".
export const withName = (text: string, name: string) =>
  text.replaceAll('{player}', name);

// Turns saved progress into what this player is allowed to see.
export const toGameState = (
  progress: Progress,
  puzzle: Puzzle,
  order: number[],
  name: string
): GameState => {
  const status = getStatus(progress);
  const text = (tile: number) => withName(puzzle.tiles[tile] ?? '', name);
  const ended = status !== 'playing';
  // After a wrong try, Mama T hints at one lock that is still shut.
  const shut = puzzle.answers.flatMap((_, i) =>
    progress.solved[i] ? [] : [i]
  );
  const hintLock =
    !ended && progress.triesUsed > 0 && shut.length > 0
      ? shut[(progress.triesUsed - 1) % shut.length]
      : undefined;
  return {
    type: 'game',
    tiles: order.map(text),
    slots: puzzle.answers.map((answer, i) =>
      progress.solved[i] ? order.indexOf(answer.tile) : null
    ),
    triesLeft: MAX_TRIES - progress.triesUsed,
    hint:
      hintLock === undefined
        ? null
        : `${puzzle.answers[hintLock]?.lock ?? ''}: ${puzzle.hints[hintLock] ?? ''}`,
    status,
    reveal: ended
      ? puzzle.answers.map((answer, i) => ({
          lock: answer.lock,
          text: text(answer.tile),
          reason: answer.reason,
          found: progress.solved[i] === true,
        }))
      : null,
    lesson: ended ? puzzle.lesson : null,
    bonus: ended
      ? { text: text(puzzle.bonus.tile), reason: puzzle.bonus.reason }
      : null,
    streak: null,
    community: null,
    tomorrow: null,
    commentsUrl: null,
    share: null,
  };
};
