// Streaks and community stats. They are saved once per player per post.
import { LOCKS } from '../../shared/api';
import type { Progress } from './game';

// What we save for each player's streak.
export type Streak = { last: string; count: number };

const isStreak = (data: unknown): data is Streak =>
  typeof data === 'object' &&
  data !== null &&
  'last' in data &&
  typeof data.last === 'string' &&
  'count' in data &&
  typeof data.count === 'number';

export const readStreak = (saved: string | undefined | null): Streak => {
  if (saved) {
    const data: unknown = JSON.parse(saved);
    if (isStreak(data)) return data;
  }
  return { last: '', count: 0 };
};

// Saving Mama T on today's puzzle adds 1. Missing a day or losing resets it.
export const updateStreak = (
  streak: Streak,
  date: string,
  yesterday: string,
  won: boolean
): Streak => {
  if (streak.last === date) return streak;
  if (!won) return { last: date, count: 0 };
  return {
    last: date,
    count: streak.last === yesterday ? streak.count + 1 : 1,
  };
};

// Turns saved counters into "most players fell for ___".
export const communityStat = (counts: Record<string, string>) => {
  const players = Number(counts.players ?? 0);
  if (players < 1) return null;
  let best = { lock: '', missed: -1 };
  LOCKS.forEach((lock, i) => {
    const missed = Number(counts[`missed${i}`] ?? 0);
    if (missed > best.missed) best = { lock: lock.name, missed };
  });
  if (best.missed < 1) return { players, lock: '', percent: 0 };
  return {
    players,
    lock: best.lock,
    percent: Math.round((best.missed / players) * 100),
  };
};

// The counters to add for one finished game.
export const statFields = (progress: Progress) => [
  'players',
  ...progress.solved.flatMap((solved, i) => (solved ? [] : [`missed${i}`])),
];
