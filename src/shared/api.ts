// Messages sent between the game screen and the server.
// The answers are NOT in this file. They stay on the server.

export const MAX_TRIES = 3;

export const LOCKS = [
  { name: 'BAIT', hint: 'What tempts her' },
  { name: 'RUSH', hint: 'What hurries her' },
  { name: 'GRAB', hint: 'What they take' },
];

// Saved on each post when it is made. Safe to share: no answers inside.
export type PostInfo = {
  puzzleId: string;
  // The puzzle's day, like "2026-11-28".
  date: string;
};

export type Reveal = {
  lock: string;
  text: string;
  reason: string;
  found: boolean;
};

export type GameState = {
  type: 'game';
  // Tiles in this player's shuffled order.
  tiles: string[];
  // For each lock: the tile that opened it, or null if it is still shut.
  slots: (number | null)[];
  triesLeft: number;
  // Mama T's hint after a wrong try (only while playing).
  hint: string | null;
  status: 'playing' | 'won' | 'lost';
  // Sent only after the game ends.
  reveal: Reveal[] | null;
  lesson: string | null;
  bonus: { text: string; reason: string } | null;
  // Days in a row this player saved Mama T (today's puzzle only).
  streak: number | null;
  // How everyone did on this post, e.g. 64% fell for RUSH.
  community: { players: number; lock: string; percent: number } | null;
  // Where tomorrow's scam comes from (only on today's post).
  tomorrow: string | null;
  // Link to the pinned question in the comments (newer posts only).
  commentsUrl: string | null;
  // The result comment the player can post (after the game ends).
  share: { text: string; posted: boolean } | null;
};

export type GuessRequest = {
  // The tile chosen for each lock, in order: BAIT, RUSH, GRAB.
  picks: number[];
};

export type ErrorResponse = {
  type: 'error';
  message: string;
};
