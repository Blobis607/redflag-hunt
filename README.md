# Red Flag Hunt 🚩🔓

A daily scam-spotting puzzle that lives inside a Reddit post. Every day, a fictional aunty, Mama T, is about to send money because of a suspicious message. Your job: break the scammer's trap before she presses SEND.

Built for Reddit's Game of the Day hackathon on Devvit (Devvit Web: React, Hono server, Redis).

## How to play (about 1 minute)

1. Open today's post and tap **START**.
2. You see **9 message tiles** and **3 locks**:
   - 🔒 **BAIT**: what tempts her (the hook)
   - 🔒 **RUSH**: what hurries her (the pressure)
   - 🔒 **GRAB**: what they take (the thing the scammer wants)
3. Tap a lock, then tap the tile you think fits it. Do this for all three locks.
4. Press **TURN THE KEYS**. Correct locks stay open. You have **3 tries**.
5. After a wrong try, **Mama T gives a hint** (💡) for a lock that is still shut. Hints never give away the answer.
6. At the end you see why each answer is right, a short **lesson** about how that kind of scam works, and a **bonus flag** (a suspicious detail that is not a lock answer).

Some tiles are "twin decoys": things that look like answers but are normal, such as "Never share your PIN". Real scammers write those lines too, so read carefully.

## Why it is different from a quiz

It is a hunt, not trivia. Every scam has the same three parts (bait, rush, grab), so the game teaches a pattern you can use on any message, not facts to memorise. Each puzzle also has a lesson and a bonus flag.

## Daily and community features

- **A new puzzle every day.** The same puzzle for every player, with the tiles shuffled differently for each player. 18 puzzles rotate, and a new post goes up automatically each day.
- **Puzzles from across Africa:** Nigeria, Ghana, Kenya, South Africa, Rwanda, Uganda and Southern Africa, plus online job and investment scams that appear worldwide. Local terms (BVN, Ksh, GH¢, MoMo, UGX, RWF) are explained in the answers.
- **Your name in the puzzle.** Some tiles use your Reddit username, like a real scam message would.
- **Streaks.** Play on consecutive days to build a streak.
- **Community stat.** See how many players saved Mama T today.
- **Countdown and teaser** for tomorrow's puzzle.
- **Pinned question** in the comments: "Did you save Mama T?"
- **Share your result.** A preview shows exactly what will be posted. The comment is only posted when you tap **POST MY RESULT**, and it never reveals the answers.

## Safe by design

- Every name, number, bank and link in the puzzles is **fictional**. No real people, companies or phone numbers.
- Answers are checked **on the server**. The correct tiles are never sent to your phone before you submit.
- No cash rewards, no sign-ups outside Reddit.

## How it is built

- **Devvit Web 0.15.6** (Interactive Posts), **React 19**, **Tailwind CSS 4**, **Vite**, **TypeScript**
- **Hono** server routes: `GET /game`, `POST /guess`, `POST /share`
- **Redis** (via Devvit) for progress, streaks, daily stats and once-only counters
- **Scheduler** task posts the daily puzzle at 00:05 UTC
- Puzzle bank: `src/server/core/puzzle.ts`. Game rules: `src/server/core/game.ts`. Screens: `src/client/`

## Run it yourself

```
npm install
npm run dev
```

Then use the subreddit menu item **"Post today's puzzle"** in the playtest subreddit to create a post.

## Credits and honesty

- The scam patterns come from public warnings by police, regulators and fact-checkers in several African countries. The scam knowledge also draws on the author's earlier project ScamEye (wording only, no code reused).
- Built with help from Claude, an AI assistant, for coding and for drafting and reviewing puzzles. No AI runs inside the game.
- Early test results (Reddit Post Insights, 26 to 29 Nov 2026): over 400 views across three demo posts, with a 100% upvote ratio. These are views, not unique players.
