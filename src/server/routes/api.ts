import { Hono } from 'hono';
import { context, reddit, redis } from '@devvit/web/server';
import type { ErrorResponse, GameState } from '../../shared/api';
import {
  type Progress,
  applyGuess,
  getStatus,
  isValidGuess,
  readProgress,
  tileOrder,
  toGameState,
  toTiles,
} from '../core/game';
import {
  communityStat,
  readStreak,
  statFields,
  updateStreak,
} from '../core/extras';
import { findPuzzle, nextDay, puzzleForDate, todayUtc } from '../core/puzzle';
import { shareText } from '../core/share';

export const api = new Hono();

const error = (message: string): ErrorResponse => ({ type: 'error', message });

const LOGIN_MESSAGE = 'Log in to Reddit to play.';

type Player = NonNullable<ReturnType<typeof player>>;

// Adds the streak, community stat and teaser to a finished game.
const withExtras = async (me: Player, state: GameState): Promise<GameState> => {
  if (state.status === 'playing') return state;
  const [streak, counts, pinned, shared, saved] = await Promise.all([
    redis.get(`streak:${me.userId}`),
    redis.hGetAll(`stats:${me.postId}`),
    redis.get(`pinned:${me.postId}`),
    redis.get(`shared:${me.key}`),
    redis.get(me.key),
  ]);
  const streakNow = readStreak(streak);
  const streakShown =
    me.isToday && me.date && streakNow.last === me.date
      ? streakNow.count
      : null;
  return {
    ...state,
    streak: streakShown,
    community: communityStat(counts),
    commentsUrl: pinned ?? null,
    share: {
      text: shareText(me.name, readProgress(saved), me.date, streakShown),
      posted: shared !== undefined && shared !== null,
    },
    tomorrow:
      me.isToday && me.date ? puzzleForDate(nextDay(me.date)).place : null,
  };
};

// Saves stats and the streak once, the moment a game ends.
const recordEnd = async (me: Player, after: Progress) => {
  // Only the first request to get here counts (protects against double taps).
  const first = (await redis.incrBy(`counted:${me.key}`, 1)) === 1;
  if (!first) return;
  await Promise.all(
    statFields(after).map((field) =>
      redis.hIncrBy(`stats:${me.postId}`, field, 1)
    )
  );
  if (me.isToday && me.date) {
    const key = `streak:${me.userId}`;
    const before = readStreak(await redis.get(key));
    const yesterday = new Date(Date.parse(me.date) - 86400000)
      .toISOString()
      .slice(0, 10);
    const won = getStatus(after) === 'won';
    await redis.set(
      key,
      JSON.stringify(updateStreak(before, me.date, yesterday, won))
    );
  }
};

// Everything about this player on this post.
const player = () => {
  const { postId, userId, postData, username } = context;
  if (!postId || !userId) return null;
  const puzzle = findPuzzle(postData?.puzzleId);
  const date = typeof postData?.date === 'string' ? postData.date : null;
  return {
    postId,
    userId,
    // Only today's post counts for streaks and shows tomorrow's teaser.
    isToday: date !== null && date === todayUtc(),
    date,
    // Where this player's progress on this post is saved.
    key: `progress:${postId}:${userId}`,
    puzzle,
    order: tileOrder(`${postId}:${userId}`, puzzle.tiles.length),
    name: username ?? 'Friend',
  };
};

// Sends the player's game when the screen opens.
api.get('/game', async (c) => {
  const me = player();
  if (!me) return c.json(error(LOGIN_MESSAGE), 401);

  try {
    const progress = readProgress(await redis.get(me.key));
    return c.json<GameState>(
      await withExtras(me, toGameState(progress, me.puzzle, me.order, me.name))
    );
  } catch (err) {
    console.error('Could not load the game:', err);
    return c.json(error('The game did not load. Try again.'), 500);
  }
});

// Posts the player's result as a comment, only when they tap the button.
api.post('/share', async (c) => {
  const me = player();
  if (!me) return c.json(error(LOGIN_MESSAGE), 401);

  try {
    const progress = readProgress(await redis.get(me.key));
    if (getStatus(progress) === 'playing') {
      return c.json(error('Finish the puzzle first.'), 400);
    }
    // One result comment per player per post.
    const first = (await redis.incrBy(`shared:${me.key}`, 1)) === 1;
    if (!first) return c.json(error('You already posted your result.'), 409);

    const state = await withExtras(
      me,
      toGameState(progress, me.puzzle, me.order, me.name)
    );
    const text = state.share?.text ?? '';
    try {
      try {
        await reddit.submitComment({ id: me.postId, text, runAs: 'USER' });
      } catch (err) {
        // Until Reddit approves posting as the player, post from the app.
        console.error('Could not post as the player, posting as the app:', err);
        await reddit.submitComment({ id: me.postId, text, runAs: 'APP' });
      }
    } catch (err) {
      // Lets the player try again if Reddit refused the comment.
      await redis.del(`shared:${me.key}`);
      throw err;
    }
    return c.json<GameState>({ ...state, share: { text, posted: true } });
  } catch (err) {
    console.error('Could not post the result:', err);
    return c.json(error('Your result did not post. Try again.'), 500);
  }
});

// Checks one turn of the keys.
api.post('/guess', async (c) => {
  const me = player();
  if (!me) return c.json(error(LOGIN_MESSAGE), 401);

  try {
    const body: { picks?: unknown } = await c.req.json();
    const { picks } = body;
    if (!isValidGuess(picks, me.puzzle)) {
      return c.json(error('Pick a different tile for each lock.'), 400);
    }

    // "watch" stops two quick taps from both being counted.
    const transaction = await redis.watch(me.key);
    const before = readProgress(await redis.get(me.key));
    const after = applyGuess(before, toTiles(picks, me.order), me.puzzle);
    const value = JSON.stringify(after);
    await transaction.multi();
    await transaction.set(me.key, value);
    await transaction.exec();

    // Only show a result that was really saved.
    if ((await redis.get(me.key)) !== value) {
      return c.json(error('That turn did not save. Try again.'), 409);
    }
    if (getStatus(before) === 'playing' && getStatus(after) !== 'playing') {
      await recordEnd(me, after);
    }
    return c.json<GameState>(
      await withExtras(me, toGameState(after, me.puzzle, me.order, me.name))
    );
  } catch (err) {
    console.error('Could not check the guess:', err);
    return c.json(error('That turn did not save. Try again.'), 500);
  }
});
