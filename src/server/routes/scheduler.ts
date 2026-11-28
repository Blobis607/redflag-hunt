import { Hono } from 'hono';
import { createPost } from '../core/post';

export const scheduler = new Hono();

// Runs once a day (see "scheduler" in devvit.json) to post the new puzzle.
scheduler.post('/daily-post', async (c) => {
  try {
    const post = await createPost();
    console.log(`Daily puzzle posted: ${post.id}`);
    return c.json({ status: 'ok' }, 200);
  } catch (err) {
    console.error('Daily puzzle post failed:', err);
    return c.json({ status: 'error' }, 500);
  }
});
