import './index.css';

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Board } from './Board';
import { useGame } from './hooks/useGame';
import { Result } from './Result';

export const App = () => {
  const { game, error, busy, load, guess, share } = useGame();

  return (
    <div className="h-dvh overflow-hidden bg-[#3A1D8F] font-[ui-rounded,system-ui,sans-serif] text-white">
      {!game ? (
        <div className="flex h-full flex-col items-center justify-center gap-4 px-6 text-center">
          <p className="text-lg font-bold">{error || 'Finding Mama T...'}</p>
          {error && (
            <button
              type="button"
              onClick={() => void load()}
              className="h-12 cursor-pointer rounded-full bg-[#FFD23F] px-8 font-extrabold text-[#1E0F4F]"
            >
              TRY AGAIN
            </button>
          )}
        </div>
      ) : game.status === 'playing' ? (
        <Board game={game} error={error} busy={busy} onGuess={guess} />
      ) : (
        <Result game={game} error={error} busy={busy} onShare={share} />
      )}
    </div>
  );
};

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
