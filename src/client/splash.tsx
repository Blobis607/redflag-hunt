import './index.css';

import { context, requestExpandedMode } from '@devvit/web/client';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { MamaT } from './MamaT';

export const Splash = () => {
  // The puzzle's date (saved on the post), or today's for older posts.
  // UTC means every player sees the same day.
  const { postData } = context;
  const saved = typeof postData?.date === 'string' ? postData.date : null;
  const day = saved ? new Date(`${saved}T00:00:00Z`) : new Date();
  const today = day.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    timeZone: 'UTC',
  });

  return (
    <div className="flex h-screen flex-col items-center justify-center gap-[2.5vh] overflow-hidden bg-[#3A1D8F] px-4 py-3 text-center font-[ui-rounded,system-ui,sans-serif] text-white">
      <p className="rounded-full bg-[#1E0F4F] px-3 py-1 text-xs font-bold text-[#2EE6C5]">
        Daily scam puzzle · {today}
      </p>
      <MamaT className="h-[28vh] max-h-40 min-h-16 shrink" />
      <h1 className="text-3xl font-extrabold text-[#FFD23F]">Red Flag Hunt</h1>
      <p className="max-w-xs text-base font-semibold">
        {context.username ?? 'Friend'}, Mama T is about to press SEND! Find the
        3 traps before she does.
      </p>
      <button
        type="button"
        className="mb-1 h-12 cursor-pointer rounded-full bg-[#FFD23F] px-8 text-lg font-extrabold text-[#1E0F4F] shadow-[0_5px_0_#C28A00] active:translate-y-1 active:shadow-[0_1px_0_#C28A00]"
        onClick={(e) => requestExpandedMode(e.nativeEvent, 'game')}
      >
        SAVE MAMA T
      </button>
      <p className="text-xs text-[#C9B6FF]">Made by u/Blobis607</p>
    </div>
  );
};

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Splash />
  </StrictMode>
);
