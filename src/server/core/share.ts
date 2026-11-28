// The spoiler-free result comment a player can choose to post.
import { LOCKS, MAX_TRIES } from '../../shared/api';
import type { Progress } from './game';

// Short day name, like "28 Nov".
const dayLabel = (date: string | null) =>
  date
    ? new Date(`${date}T00:00:00Z`).toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short',
        timeZone: 'UTC',
      })
    : null;

// Builds the comment. It shows which locks opened, never the answers.
export const shareText = (
  name: string,
  progress: Progress,
  date: string | null,
  streak: number | null
) => {
  const locks = progress.solved.map((open) => (open ? '🔓' : '🔒')).join('');
  const found = progress.solved.filter(Boolean).length;
  const won = found === LOCKS.length;
  const day = dayLabel(date);
  const title = day ? `Red Flag Hunt (${day})` : 'Red Flag Hunt';
  const result = won
    ? `${name} saved Mama T in ${progress.triesUsed}/${MAX_TRIES} tries!`
    : `Mama T pressed SEND 😬 ${name} found ${found} of 3 traps.`;
  const extra = streak && streak > 1 ? ` 🔥 ${streak}-day streak` : '';
  return `${title}: ${result} ${locks}${extra}`;
};
