// The puzzle board: Mama T, the danger bar, 3 locks and 9 tiles.
import { useState } from 'react';
import { LOCKS, MAX_TRIES, type GameState } from '../shared/api';
import { MamaT } from './MamaT';

type BoardProps = {
  game: GameState;
  error: string;
  busy: boolean;
  onGuess: (picks: number[]) => Promise<GameState | null>;
};

// What Mama T says, based on the tries left.
const SPEECH = [
  'Oh no, I pressed SEND!',
  'Last chance, please!',
  'Hurry, my thumb is moving!',
  'My finger is on SEND o!',
];
// How close her finger is to SEND, based on the tries left.
const DANGER = ['100%', '80%', '55%', '25%'];
const TILE_COLOURS = [
  '#2EE6C5',
  '#FF9AA2',
  '#FFFFFF',
  '#9FD8FF',
  '#FFD23F',
  '#C9B6FF',
  '#FF9AA2',
  '#2EE6C5',
  '#FFD23F',
];

const countOpen = (slots: (number | null)[]) =>
  slots.filter((slot) => slot !== null).length;

export const Board = ({ game, error, busy, onGuess }: BoardProps) => {
  const [picks, setPicks] = useState(game.slots);
  const [active, setActive] = useState(() => game.slots.indexOf(null));
  const [note, setNote] = useState('Tap a lock, then tap the message for it.');

  const ready = picks.every((pick) => pick !== null);

  const chooseTile = (tile: number) => {
    if (busy || game.slots.includes(tile)) return;
    // A tile can sit in only one lock at a time.
    const next = picks.map((pick) => (pick === tile ? null : pick));
    next[active] = tile;
    setPicks(next);
    const empty = next.indexOf(null);
    if (empty !== -1) {
      setActive(empty);
      setNote(`Now pick the ${LOCKS[empty]?.name} message.`);
    } else {
      setNote('All keys are in. Turn them!');
    }
  };

  const turnKeys = async () => {
    const keys = picks.filter((pick) => pick !== null);
    if (busy || keys.length !== picks.length) return;
    const result = await onGuess(keys);
    if (!result || result.status !== 'playing') return;
    const gained = countOpen(result.slots) - countOpen(game.slots);
    setPicks(result.slots);
    setActive(result.slots.indexOf(null));
    setNote(
      gained > 0
        ? `${gained === 1 ? '1 lock' : `${gained} locks`} opened! Keep going.`
        : 'No new lock opened. Look again!'
    );
  };

  return (
    <main className="mx-auto flex h-dvh w-full max-w-md flex-col gap-2 px-3 py-2 short:gap-1">
      <div key={game.triesLeft} className="flex items-center gap-2">
        <MamaT className="size-14 shrink-0 short:size-9" />
        <p
          className={`rounded-2xl bg-white px-3 py-2 text-sm font-extrabold text-[#1E0F4F] ${game.triesLeft < MAX_TRIES ? 'shake' : ''}`}
        >
          {SPEECH[game.triesLeft]}
          {game.hint && (
            <span className="mt-0.5 block text-xs leading-snug font-bold text-[#3A1D8F]">
              💡 Hint for {game.hint}
            </span>
          )}
        </p>
      </div>

      <div>
        <div className="flex justify-between text-xs font-bold">
          <span>
            Tries left: {game.triesLeft} of {MAX_TRIES}
          </span>
          <span className="text-[#FFD23F]">SEND button</span>
        </div>
        <div className="mt-1 h-3 overflow-hidden rounded-full bg-[#1E0F4F]">
          <div
            className={`h-full rounded-full transition-all duration-500 ${game.triesLeft < MAX_TRIES ? 'bg-[#FF5A4E]' : 'bg-[#FFD23F]'}`}
            style={{ width: DANGER[game.triesLeft] }}
          />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {LOCKS.map((lock, i) => {
          const open = game.slots[i] !== null;
          const pick = picks[i] ?? null;
          const selected = !open && active === i;
          return (
            <button
              key={lock.name}
              type="button"
              disabled={open}
              aria-pressed={selected}
              onClick={() => {
                setActive(i);
                setNote(`Now pick the ${lock.name} message.`);
              }}
              className={`flex h-[17dvh] max-h-32 min-h-20 short:h-[4.5rem] short:min-h-0 short:gap-0 cursor-pointer flex-col items-center justify-center gap-0.5 rounded-2xl border-4 bg-[#1E0F4F] px-1 text-center disabled:cursor-default ${open ? 'pop border-[#2EE6C5]' : selected ? 'border-[#FFD23F]' : 'border-[#6E4FD0]'}`}
            >
              <span
                aria-hidden="true"
                className="text-xl leading-none short:hidden"
              >
                {open ? '🔓' : '🔒'}
              </span>
              <span className="text-sm font-extrabold text-[#FFD23F]">
                {lock.name}
              </span>
              <span className="text-[11px] leading-tight font-semibold short:text-[10px] short:leading-none">
                {pick === null ? lock.hint : game.tiles[pick]}
              </span>
            </button>
          );
        })}
      </div>

      <p
        aria-live="polite"
        className={`min-h-5 text-center text-sm font-bold ${error ? 'text-[#FF9AA2]' : 'text-[#2EE6C5]'}`}
      >
        {error || note}
      </p>

      <div className="grid min-h-0 flex-1 grid-cols-3 grid-rows-3 gap-2">
        {game.tiles.map((text, tile) => {
          const solved = game.slots.includes(tile);
          const lock = LOCKS[picks.indexOf(tile)];
          return (
            <button
              key={text}
              type="button"
              disabled={solved}
              aria-pressed={lock !== undefined}
              onClick={() => chooseTile(tile)}
              style={{ backgroundColor: TILE_COLOURS[tile] }}
              className={`relative cursor-pointer rounded-xl px-1 text-[13px] leading-tight short:text-xs short:leading-none font-extrabold text-[#1E0F4F] shadow-[0_4px_0_rgba(0,0,0,0.3)] active:translate-y-0.5 disabled:cursor-default disabled:opacity-40 ${lock ? 'pop ring-4 ring-white' : ''}`}
            >
              {text}
              {lock && (
                <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 rounded-full bg-[#1E0F4F] px-1.5 text-[10px] text-[#FFD23F] short:right-1 short:left-auto short:translate-x-0 short:text-[8px]">
                  {lock.name}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <button
        type="button"
        disabled={!ready || busy}
        onClick={() => void turnKeys()}
        className="mb-1 h-12 shrink-0 short:h-10 cursor-pointer rounded-full bg-[#FFD23F] text-lg font-extrabold text-[#1E0F4F] shadow-[0_5px_0_#C28A00] active:translate-y-1 active:shadow-[0_1px_0_#C28A00] disabled:cursor-default disabled:bg-[#6E4FD0] disabled:text-white disabled:shadow-none"
      >
        {busy ? 'TURNING...' : 'TURN THE KEYS'}
      </button>
    </main>
  );
};
