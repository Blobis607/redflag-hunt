// All puzzles and their answers. This file runs only on the server,
// so players cannot read the answers. All names and numbers are made up.
// To add a puzzle: copy one below, change it, and give it a new id.
// Only add puzzles marked REVIEWED in the puzzle bank.

export type Puzzle = {
  id: string;
  // 9 tiles, numbered from 0. "{player}" becomes the player's name.
  tiles: string[];
  // One answer per lock, in order: BAIT, RUSH, GRAB.
  answers: { lock: string; tile: number; reason: string }[];
  // Where this scam happens, shown in tomorrow's teaser.
  place: string;
  // The scam type and how it works.
  lesson: string;
  // A suspicious tile that is not a lock answer.
  bonus: { tile: number; reason: string };
};

// The first puzzle. Old posts without a puzzle id also use it.
const grantDesk: Puzzle = {
  id: 'grant-desk',
  place: 'Nigeria 🇳🇬',
  tiles: [
    'Dear Madam',
    'You’ve got ₦50,000!',
    'Ref: GD-204',
    'Send your BVN',
    'Our office opens Monday',
    'God bless your family',
    'From Grant Desk',
    'Only 1 hour left!',
    'Please keep this text',
  ],
  answers: [
    { lock: 'BAIT', tile: 1, reason: 'Surprise money pulls you in.' },
    { lock: 'RUSH', tile: 7, reason: 'Hurry stops you from checking.' },
    {
      lock: 'GRAB',
      tile: 3,
      reason: 'BVN is a private bank ID number. Never send it.',
    },
  ],
  lesson:
    'Fake grant: free money that needs your private bank details is never free.',
  bonus: {
    tile: 8,
    reason: 'Scammers want you to keep it secret, not show family.',
  },
};

export const puzzles: Puzzle[] = [
  grantDesk,
  {
    id: 'youth-cash-desk',
    place: 'Nigeria 🇳🇬',
    tiles: [
      'Hello friend',
      'You were selected for ₦50,000',
      'Ref: YCD-118',
      'Pay ₦3,000 activation fee',
      'From Youth Cash Desk',
      'Thank you for your patience',
      'Offer ends tonight',
      'Have a lovely day',
      'Reply STOP to opt out',
    ],
    answers: [
      {
        lock: 'BAIT',
        tile: 1,
        reason: 'You never applied, so why were you chosen?',
      },
      { lock: 'RUSH', tile: 6, reason: 'A deadline stops you asking anyone.' },
      {
        lock: 'GRAB',
        tile: 3,
        reason: 'Real grants never charge a fee to release money.',
      },
    ],
    lesson:
      'Advance-fee scam: you pay a small fee to “unlock” big money that never comes.',
    bonus: {
      tile: 0,
      reason: 'A stranger acting like a friend to lower your guard.',
    },
  },
  {
    id: 'bank-alert',
    place: 'Nigeria 🇳🇬',
    tiles: [
      'Dear Customer',
      'A ₦25,000 refund is waiting',
      'From: Bank Alert',
      'Account closes in 24 hours',
      'Ref: 0482',
      'Reply with your BVN and PIN',
      'Thank you for banking with us',
      'Visit any branch',
      'Customer care is open 24/7',
    ],
    answers: [
      { lock: 'BAIT', tile: 1, reason: 'Unexpected refunds are a hook.' },
      {
        lock: 'RUSH',
        tile: 3,
        reason: 'Fear of losing your account makes you act fast.',
      },
      {
        lock: 'GRAB',
        tile: 5,
        reason: 'Banks never ask for your PIN or BVN by text.',
      },
    ],
    lesson:
      'Bank impersonation: scammers pretend to be your bank to get your secret numbers.',
    bonus: {
      tile: 0,
      reason: 'A generic greeting: the sender may not know who you are.',
    },
  },
  {
    id: 'student-loan-desk',
    place: 'Nigeria 🇳🇬',
    tiles: [
      'Dear {player}',
      'Your 2026 loan is approved',
      'Session 2026/27',
      'Portal closes at midnight',
      'Student ID: STU-4471',
      'Enter your bank login here',
      'Good luck in your exams',
      'Check your school email',
      'From: Student Loan Desk',
    ],
    answers: [
      {
        lock: 'BAIT',
        tile: 1,
        reason: 'Approval for something you didn’t finish applying for.',
      },
      {
        lock: 'RUSH',
        tile: 3,
        reason: 'A midnight deadline stops you checking the official site.',
      },
      {
        lock: 'GRAB',
        tile: 5,
        reason: 'No loan portal needs your bank password.',
      },
    ],
    lesson:
      'Phishing portal: a fake website copies a real one to steal your login.',
    bonus: {
      tile: 0,
      reason:
        'Scammers can get your name from leaked data. Knowing your name doesn’t make it real.',
    },
  },
  {
    id: 'wrong-transfer',
    place: 'Kenya 🇰🇪',
    tiles: [
      'Hello sister',
      'Ksh 2,000 has entered your wallet',
      'I am Peter',
      'Please reverse it before 5pm',
      'God bless you',
      'Sorry for the trouble',
      'Send it to this new number',
      'Ref: MX-4471',
      'Thank you',
    ],
    answers: [
      {
        lock: 'BAIT',
        tile: 1,
        reason:
          'A fake alert (Ksh = Kenyan shilling). Check your real balance.',
      },
      {
        lock: 'RUSH',
        tile: 3,
        reason: 'Pressure to fix “his” mistake fast.',
      },
      {
        lock: 'GRAB',
        tile: 6,
        reason: 'Real reversals go through your provider, not a new number.',
      },
    ],
    lesson:
      'Reversal scam: a fake “money received” text tricks you into sending your own money.',
    bonus: { tile: 0, reason: 'Fake closeness from a stranger.' },
  },
  {
    id: 'quickbox-parcel',
    place: 'across Africa 🌍',
    tiles: [
      'Hi Mama',
      'A free gift parcel is waiting',
      'Tracking: PKG-2207',
      'Parcel returns in 2 hours',
      'From: QuickBox Delivery',
      'Pay ₦1,500 delivery fee by card',
      'Have a nice day',
      'Our van is nearby',
      'Reply HELP for help',
    ],
    answers: [
      { lock: 'BAIT', tile: 1, reason: 'You didn’t order a gift.' },
      {
        lock: 'RUSH',
        tile: 3,
        reason: 'A countdown stops you calling anyone.',
      },
      {
        lock: 'GRAB',
        tile: 5,
        reason: 'Small fees are how they get your card details.',
      },
    ],
    lesson:
      'Delivery scam: a small fee for a parcel you never ordered steals your card details.',
    bonus: {
      tile: 0,
      reason: 'Sweet names from a stranger make you trust them faster.',
    },
  },
];

// Day 0 of the puzzle calendar.
const FIRST_DAY = Date.UTC(2026, 10, 26);
const ONE_DAY = 24 * 60 * 60 * 1000;

// Today's date in UTC, like "2026-11-28". Same for every player.
export const todayUtc = (now = new Date()) => now.toISOString().slice(0, 10);

// Each day gets the next puzzle; after the last one, it starts again.
export const puzzleForDate = (date: string): Puzzle => {
  const day = Math.floor((Date.parse(date) - FIRST_DAY) / ONE_DAY);
  const index = ((day % puzzles.length) + puzzles.length) % puzzles.length;
  return puzzles[index] ?? grantDesk;
};

// The day after a date, like "2026-11-29" after "2026-11-28".
export const nextDay = (date: string) =>
  new Date(Date.parse(date) + ONE_DAY).toISOString().slice(0, 10);

// Old posts made before the puzzle bank have no id: they get puzzle 1.
export const findPuzzle = (id: unknown): Puzzle =>
  puzzles.find((puzzle) => puzzle.id === id) ?? grantDesk;
