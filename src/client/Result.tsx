// The result card: did you save Mama T, what were the traps, what next.
import { exitExpandedMode, navigateTo } from '@devvit/web/client';
import { MAX_TRIES, type GameState } from '../shared/api';
import { MamaT } from './MamaT';

// Time until the next daily post (00:05 UTC), like "10h 24m".
const timeToNext = (now = new Date()) => {
  const next = Date.UTC(
    now.getUTCFullYear(),
    now.getUTCMonth(),
    now.getUTCDate() +
      (now.getUTCHours() === 0 && now.getUTCMinutes() < 5 ? 0 : 1),
    0,
    5
  );
  const minutes = Math.max(0, Math.round((next - now.getTime()) / 60000));
  return `${Math.floor(minutes / 60)}h ${minutes % 60}m`;
};

const Confetti = () => (
  <div aria-hidden="true" className="pointer-events-none fixed inset-0">
    {Array.from({ length: 28 }, (_, i) => (
      <span
        key={i}
        className="confetti"
        style={{
          left: `${(i * 37) % 100}%`,
          animationDelay: `${(i % 7) * 0.12}s`,
          backgroundColor: ['#FFD23F', '#2EE6C5', '#FF7A85', '#FFFFFF'][i % 4],
        }}
      />
    ))}
  </div>
);

type ResultProps = {
  game: GameState;
  error: string;
  busy: boolean;
  onShare: () => Promise<GameState | null>;
};

export const Result = ({ game, error, busy, onShare }: ResultProps) => {
  const won = game.status === 'won';
  const triesUsed = MAX_TRIES - game.triesLeft;
  const found = game.reveal?.filter((item) => item.found).length ?? 0;

  return (
    <main className="mx-auto flex h-dvh w-full max-w-md flex-col overflow-y-auto px-3 py-3 text-center short:py-1">
      {won && <Confetti />}
      {/* "my-auto" keeps the card in the middle of tall screens */}
      <div className="my-auto flex w-full flex-col items-center gap-2 short:gap-1">
        <MamaT
          happy={won}
          className="pop h-[14dvh] max-h-28 min-h-16 shrink-0 short:hidden"
        />
        <h1 className="text-2xl font-extrabold text-[#FFD23F]">
          {won ? 'You saved Mama T!' : 'Mama T pressed SEND!'}
        </h1>
        <p className="text-sm font-bold">
          {won
            ? `Solved in ${triesUsed} of ${MAX_TRIES} tries.`
            : `You found ${found} of 3 traps. Now you know all of them.`}
        </p>
        {game.streak !== null && (
          <p className="rounded-full bg-[#1E0F4F] px-3 py-0.5 text-sm font-extrabold text-[#FFD23F]">
            {game.streak > 0
              ? `🔥 ${game.streak} ${game.streak === 1 ? 'day' : 'days'} in a row!`
              : '🔥 Streak: 0. Save her tomorrow to start one!'}
          </p>
        )}
        {game.community && game.community.lock && (
          <p className="text-xs font-bold text-[#C9B6FF]">
            📊 {game.community.percent}% of {game.community.players}{' '}
            {game.community.players === 1 ? 'player' : 'players'} fell for{' '}
            {game.community.lock} on this post.
          </p>
        )}

        <ul className="flex w-full flex-col gap-1.5 text-left">
          {game.reveal?.map((item) => (
            <li
              key={item.lock}
              className={`rounded-xl border-2 bg-[#1E0F4F] px-3 py-1.5 ${item.found ? 'border-[#2EE6C5]' : 'border-[#FF7A85]'}`}
            >
              <p className="text-sm font-extrabold">
                <span className="text-[#FFD23F]">{item.lock}</span> “{item.text}
                ”{' '}
                <span className="sr-only">
                  {item.found ? '(you found it)' : '(you missed it)'}
                </span>
                <span aria-hidden="true">{item.found ? '✅' : '❌'}</span>
              </p>
              <p className="text-xs text-[#C9B6FF]">{item.reason}</p>
            </li>
          ))}
        </ul>

        {game.bonus && (
          <div className="w-full rounded-xl border-2 border-dashed border-[#FFD23F] bg-[#1E0F4F] px-3 py-1.5 text-left">
            <p className="text-sm font-extrabold">
              <span aria-hidden="true">🚩 </span>
              <span className="text-[#FFD23F]">Bonus flag</span> “
              {game.bonus.text}”
            </p>
            <p className="text-xs text-[#C9B6FF]">{game.bonus.reason}</p>
          </div>
        )}

        {game.lesson && (
          <p className="w-full rounded-xl bg-[#2EE6C5] px-3 py-1.5 text-left text-sm font-bold text-[#1E0F4F]">
            <span aria-hidden="true">📚 </span>
            {game.lesson}
          </p>
        )}

        {game.tomorrow && (
          <p className="text-xs font-bold text-[#2EE6C5]">
            ⏰ Next puzzle in {timeToNext()}. Tomorrow: a scam from{' '}
            {game.tomorrow}
          </p>
        )}

        {game.share && (
          <div className="mt-2 w-full rounded-xl border-2 border-[#C9B6FF] bg-[#1E0F4F] px-3 py-2 text-left short:mt-0">
            <p className="text-xs font-bold text-[#C9B6FF]">
              {game.share.posted
                ? '✅ Posted to the comments:'
                : 'Share your result? This comment will be posted:'}
            </p>
            <p className="text-sm font-bold">{game.share.text}</p>
            {!game.share.posted && (
              <button
                type="button"
                disabled={busy}
                onClick={() => void onShare()}
                className="mt-2 h-10 w-full cursor-pointer rounded-full bg-[#2EE6C5] text-base font-extrabold text-[#1E0F4F] disabled:cursor-default disabled:opacity-60"
              >
                {busy ? 'POSTING...' : 'POST MY RESULT'}
              </button>
            )}
            {error && (
              <p
                aria-live="polite"
                className="mt-1 text-xs font-bold text-[#FF9AA2]"
              >
                {error}
              </p>
            )}
          </div>
        )}

        <p className="mt-2 text-sm font-bold short:mt-0">
          Did you save her? Tell everyone in the comments.
        </p>
        <p className="text-xs text-[#C9B6FF]">
          No spoilers, and never post real bank details.
        </p>
        <button
          type="button"
          onClick={(e) => {
            // Opens the pinned question; older posts just go back to the post.
            if (game.commentsUrl) {
              navigateTo(game.commentsUrl);
              return;
            }
            try {
              exitExpandedMode(e.nativeEvent);
            } catch (err) {
              console.error('Already on the post', err);
            }
          }}
          className="mb-1 h-12 shrink-0 short:h-10 cursor-pointer rounded-full bg-[#FFD23F] px-8 text-lg font-extrabold text-[#1E0F4F] shadow-[0_5px_0_#C28A00] active:translate-y-1 active:shadow-[0_1px_0_#C28A00]"
        >
          GO TO COMMENTS
        </button>
      </div>
    </main>
  );
};
