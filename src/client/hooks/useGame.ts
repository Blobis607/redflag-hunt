// Talks to the server: loads the game and sends guesses.
import { useCallback, useEffect, useState } from 'react';
import type { ErrorResponse, GameState, GuessRequest } from '../../shared/api';

const NO_CONNECTION = 'No connection. Check your network and try again.';

const request = async (
  url: string,
  options?: RequestInit
): Promise<GameState | ErrorResponse> => {
  try {
    const res = await fetch(url, options);
    const data: GameState | ErrorResponse = await res.json();
    return data;
  } catch (err) {
    console.error(`Request to ${url} failed`, err);
    return { type: 'error', message: NO_CONNECTION };
  }
};

export const useGame = () => {
  const [game, setGame] = useState<GameState | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const receive = useCallback((data: GameState | ErrorResponse) => {
    if (data.type === 'game') {
      setGame(data);
      setError('');
      return data;
    }
    setError(data.message);
    return null;
  }, []);

  const load = useCallback(() => request('/api/game').then(receive), [receive]);

  useEffect(() => {
    void load();
  }, [load]);

  const guess = useCallback(
    async (picks: number[]) => {
      setBusy(true);
      const body: GuessRequest = { picks };
      const data = await request('/api/guess', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      setBusy(false);
      return receive(data);
    },
    [receive]
  );

  // Posts the player's result comment (only when they tap the button).
  const share = useCallback(async () => {
    setBusy(true);
    const data = await request('/api/share', { method: 'POST' });
    setBusy(false);
    return receive(data);
  }, [receive]);

  return { game, error, busy, load, guess, share } as const;
};
