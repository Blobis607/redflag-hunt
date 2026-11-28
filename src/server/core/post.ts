import { reddit, redis } from '@devvit/web/server';
import type { PostInfo } from '../../shared/api';
import { puzzleForDate, todayUtc } from './puzzle';

const QUESTION = [
  '🔒 **Did you save Mama T today?**',
  '',
  'Which trap almost got you: BAIT, RUSH or GRAB?',
  'Share your tries and tell Mama T what you would say to her.',
  '',
  '*No spoilers please, and never post real bank details or phone numbers.*',
].join('\n');

// Makes today's puzzle post. The post remembers its puzzle and date,
// so yesterday's post keeps yesterday's puzzle.
export const createPost = async () => {
  const date = todayUtc();
  const info: PostInfo = { puzzleId: puzzleForDate(date).id, date };
  const day = new Date(`${date}T00:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  });
  const post = await reddit.submitCustomPost({
    title: `Red Flag Hunt (${day}): Can you save Mama T?`,
    postData: info,
  });
  // Pins a question at the top of the comments.
  try {
    const comment = await reddit.submitComment({
      id: post.id,
      text: QUESTION,
      runAs: 'APP',
    });
    await comment.distinguish(true);
    // Saved so GO TO COMMENTS can open this question directly.
    await redis.set(`pinned:${post.id}`, comment.url);
  } catch (err) {
    console.error('Could not pin the question:', err);
  }
  return post;
};
