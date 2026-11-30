// All puzzles and their answers. This file runs only on the server,
// so players cannot read the answers. All names and numbers are made up.
// Generated from the puzzle bank; each puzzle teaches one real scam pattern.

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
  // Mama T's hints after a wrong try, one per lock: BAIT, RUSH, GRAB.
  hints: string[];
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
    'Never share your PIN',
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
  hints: [
    'Which tile dangles money she never asked for?',
    'Office hours are normal. Which clock is racing?',
    '“Never share” is a warning. Which tile asks her to hand something over?',
  ],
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
      'Results out by 15 January',
      'Offer ends tonight',
      'We never ask for your PIN',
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
    hints: [
      'Did she apply for anything? Find the surprise prize.',
      'Two tiles mention time. Only one says “today”.',
      'Scammers say “we never ask for your PIN” too. Who asks for money?',
    ],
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
      'Your statement is ready',
      'Branches open 8am to 4pm',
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
    hints: [
      'A statement is normal. Which tile offers surprise money?',
      'Opening hours are normal. Which time is a threat?',
      'Which tile asks for her secret numbers?',
    ],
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
      'Exams start 12 January',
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
    hints: [
      'Good news she didn’t finish applying for is the hook.',
      'One date is a timetable. The other is a door slamming shut.',
      'A loan portal never needs this password.',
    ],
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
      { lock: 'RUSH', tile: 3, reason: 'Pressure to fix “his” mistake fast.' },
      {
        lock: 'GRAB',
        tile: 6,
        reason: 'Real reversals go through your provider, not a new number.',
      },
    ],
    lesson:
      'Reversal scam: a fake “money received” text tricks you into sending your own money.',
    bonus: { tile: 0, reason: 'Fake closeness from a stranger.' },
    hints: [
      'The “gift” is a message about money arriving. Is it real?',
      'Which tile sets a deadline?',
      'Reversals go through the provider. Which tile sends money elsewhere?',
    ],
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
      'Delivery: Mon to Sat, 9 to 5',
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
    hints: [
      'Did she order anything? Find the surprise.',
      'Delivery hours are normal. Which tile is a countdown?',
      'Which tile asks for her card?',
    ],
  },
  {
    id: 'easy-remote-job',
    place: 'online, worldwide 🌐',
    tiles: [
      'Hiring: social media helper',
      'Earn $100 a week, no experience',
      '100% remote',
      'Only 3 spots left today',
      'DM me to apply',
      'Pay a $20 training fee',
      'Flexible hours',
      'Basic computer skills',
      'Please read carefully',
    ],
    answers: [
      {
        lock: 'BAIT',
        tile: 1,
        reason: 'Easy money for no skills is the hook.',
      },
      {
        lock: 'RUSH',
        tile: 3,
        reason: 'Fake scarcity stops you checking the “company”.',
      },
      {
        lock: 'GRAB',
        tile: 5,
        reason: 'Real employers pay you. They never charge you to start.',
      },
    ],
    lesson:
      'Fake job scam: easy pay hooks you, then fees or your bank details are taken.',
    bonus: {
      tile: 4,
      reason: 'Moving you to private chat hides the scam from moderators.',
    },
    hints: [
      'Which tile promises easy money for no skills?',
      '“Flexible hours” is normal. Which tile is about running out?',
      'A real job pays her. Which tile makes her pay?',
    ],
  },
  {
    id: 'civic-patrol-shortlist',
    place: 'Nigeria 🇳🇬',
    tiles: [
      'Congratulations {player}',
      'You made the final shortlist',
      'Aptitude test: Thu 3 Dec',
      'Slot fee ₦7,500 to confirm',
      'Slot is lost after 6pm today',
      'From: Civic Patrol Board',
      'Applicant No: CPB-7731',
      'Bring a pen and your ID',
      'Sent via official WhatsApp',
    ],
    answers: [
      { lock: 'BAIT', tile: 1, reason: 'A government job you only hoped for.' },
      {
        lock: 'RUSH',
        tile: 4,
        reason: 'A same-day deadline stops you checking the real website.',
      },
      {
        lock: 'GRAB',
        tile: 3,
        reason: 'Government recruitment is free. Any “fee” is the scam.',
      },
    ],
    lesson:
      'Fake recruitment notice: fraudsters copy an agency’s name and charge job seekers for “test slots”.',
    bonus: {
      tile: 8,
      reason:
        'Agencies post updates on their own website, not forwarded WhatsApp messages.',
    },
    hints: [
      'The hook is the job she dreamed of. Which tile gives it?',
      'A test date is normal. Which time is a threat?',
      'Bringing ID to a test is normal. Which tile takes money?',
    ],
  },
  {
    id: 'billionaire-video',
    place: 'Nigeria 🇳🇬',
    tiles: [
      'Watch: famous billionaire speaks',
      'Turn ₦300k into ₦4m in 7 days',
      'Powered by AI trading',
      'Only 50 spaces this week',
      'Pay ₦300,000 to start',
      'As seen on TV news',
      'Comments are turned off',
      'Withdraw any time',
      '12,000 members joined',
    ],
    answers: [
      {
        lock: 'BAIT',
        tile: 1,
        reason: 'No real investment grows 13 times in a week.',
      },
      {
        lock: 'RUSH',
        tile: 3,
        reason: 'Fake limited spaces push you to pay before thinking.',
      },
      {
        lock: 'GRAB',
        tile: 4,
        reason: 'Your “starting deposit” goes straight to the scammer.',
      },
    ],
    lesson:
      'Deepfake investment scam: AI fakes a famous person’s face and voice to sell a fake scheme.',
    bonus: {
      tile: 6,
      reason:
        'Turning comments off hides warnings from people who already lost money.',
    },
    hints: [
      'Which tile promises impossible growth?',
      'Which tile says spaces are running out?',
      'Which tile asks for her money?',
    ],
  },
  {
    id: 'speed-camera-fine',
    place: 'Ghana 🇬🇭',
    tiles: [
      'Traffic Notice',
      'You were caught speeding',
      'Pay today: 50% off your fine',
      'Fine doubles after 24 hrs',
      'Enter card number and CVV',
      'From: RoadFine-GH',
      'Camera ID: CAM-208',
      'Fine: GH¢120',
      'Reply YES to dispute',
    ],
    answers: [
      {
        lock: 'BAIT',
        tile: 2,
        reason: 'A discount makes paying fast feel smart.',
      },
      {
        lock: 'RUSH',
        tile: 3,
        reason: 'Fear of a bigger fine stops you checking.',
      },
      {
        lock: 'GRAB',
        tile: 4,
        reason:
          'CVV is the 3-digit code on your card. They want your card, not your fine.',
      },
    ],
    lesson:
      'Fake fine scam: a scary “you broke the law” text sends you to a fake payment page.',
    bonus: {
      tile: 5,
      reason:
        'Check the sender on the agency’s own website (GH¢ = Ghana cedi).',
    },
    hints: [
      'The fine amount isn’t the bait. Which tile sounds like a deal?',
      'Which tile makes waiting sound costly?',
      'Which tile wants her card details?',
    ],
  },
  {
    id: 'old-grant-money',
    place: 'South Africa 🇿🇦',
    tiles: [
      'Dear Beneficiary',
      'Unpaid grants since 2021: R3,700',
      'Claims close this Friday',
      'Send your ID number and card PIN',
      'From: Grants Help Desk',
      'WhatsApp agent: Thandi',
      'Ref: SG-0921',
      'Collect at any SaveMore store',
      'Stay blessed',
    ],
    answers: [
      {
        lock: 'BAIT',
        tile: 1,
        reason: '“Lost” money you never knew about (R = South African rand).',
      },
      {
        lock: 'RUSH',
        tile: 2,
        reason: 'A closing date stops you asking the grant office.',
      },
      {
        lock: 'GRAB',
        tile: 3,
        reason: 'With these they can empty your grant card.',
      },
    ],
    lesson:
      'Fake grant recovery: scammers promise “back pay” to steal ID and card details.',
    bonus: {
      tile: 5,
      reason:
        'Grant offices don’t handle claims through a named person on WhatsApp.',
    },
    hints: [
      'Which tile offers money from the past?',
      'Which tile closes the door soon?',
      'Collecting at a store is normal. Which tile takes secrets?',
    ],
  },
  {
    id: 'double-sim',
    place: 'Kenya 🇰🇪',
    tiles: [
      'Hello customer',
      'Your SIM is double registered',
      'Line blocked in 2 hours',
      'Verify now, get Ksh 500 airtime',
      'Reply with your mobile money PIN',
      'From: LineOne Care',
      'Ref: LN-6620',
      'Call back on this number',
      'We value your safety',
    ],
    answers: [
      {
        lock: 'BAIT',
        tile: 3,
        reason:
          'Free airtime (phone credit) makes “verifying” feel like a reward.',
      },
      {
        lock: 'RUSH',
        tile: 2,
        reason: 'Fear of losing your number makes you obey fast.',
      },
      {
        lock: 'GRAB',
        tile: 4,
        reason: 'No phone company ever asks for your PIN.',
      },
    ],
    lesson:
      'SIM-swap scam: with your PIN and details they move your number to their SIM and empty your wallet.',
    bonus: {
      tile: 7,
      reason:
        'Real customer care uses one official number, not the one that texted you.',
    },
    hints: [
      'A problem isn’t a prize. Which tile offers a reward?',
      'Which tile threatens a time limit?',
      'Which tile asks for her secret code?',
    ],
  },
  {
    id: 'dg-contract',
    place: 'Nigeria 🇳🇬',
    tiles: [
      'I am the Director General',
      'Your firm gets a ₦12m supply deal',
      'Approval list closes tomorrow',
      'Pay ₦85,000 to my personal account',
      'Account made 2 weeks ago',
      'Letter No: DG/0411',
      'Office: Abuja HQ',
      'God bless Nigeria',
      'Let’s talk on WhatsApp',
    ],
    answers: [
      { lock: 'BAIT', tile: 1, reason: 'A big contract you never bid for.' },
      {
        lock: 'RUSH',
        tile: 2,
        reason: 'A deadline stops you calling the real office.',
      },
      {
        lock: 'GRAB',
        tile: 3,
        reason: 'Officials never take fees into personal accounts.',
      },
    ],
    lesson:
      'Official impersonation: a fake “big boss” profile (DG = Director General) sells contracts or jobs for a fee.',
    bonus: {
      tile: 4,
      reason: 'A brand-new profile claiming to be a top official is fake.',
    },
    hints: [
      'Which tile hands her a big deal she never asked for?',
      'Which tile says time is almost up?',
      'Which tile moves money to a person, not an office?',
    ],
  },
  {
    id: 'jollof-by-maps',
    place: 'Ghana 🇬🇭',
    tiles: [
      'Hi, thanks for ordering!',
      'Jollof combo: 50% off today',
      'Kitchen closes in 20 mins',
      'Send GH¢180 by MoMo first',
      'Golden Spoon Eats',
      'Found us on Maps',
      'MoMo name: Kofi A.',
      'Rider will call you',
      'Enjoy your meal',
    ],
    answers: [
      {
        lock: 'BAIT',
        tile: 1,
        reason: 'A big discount on food you already want.',
      },
      {
        lock: 'RUSH',
        tile: 2,
        reason: 'Hunger plus a countdown means no checking.',
      },
      {
        lock: 'GRAB',
        tile: 3,
        reason:
          'You pay first (MoMo = mobile money), and the food never comes.',
      },
    ],
    lesson:
      'Business impersonation: scammers put their number on a real shop’s map listing and take orders.',
    bonus: {
      tile: 6,
      reason:
        'The payment name doesn’t match the restaurant. Stop and call the shop.',
    },
    hints: [
      'Which tile is the deal that’s too sweet?',
      'Which tile is a countdown?',
      'Which tile takes her money before any food?',
    ],
  },
  {
    id: 'momo-blocked',
    place: 'Rwanda 🇷🇼',
    tiles: [
      'MoMo Alert',
      'Unblock today, get RWF 5,000 bonus',
      'Your account is under review',
      'Account frozen in 30 minutes',
      'Tell the agent your PIN to unblock',
      'Agent: Eric, Customer Service',
      'Case No: RW-5503',
      'Never lend your phone to strangers',
      'Murakoze (thank you)',
    ],
    answers: [
      {
        lock: 'BAIT',
        tile: 1,
        reason:
          'A bonus for fixing a “problem” is the hook (RWF = Rwandan franc).',
      },
      {
        lock: 'RUSH',
        tile: 3,
        reason:
          'A 30-minute freeze threat stops you calling the real helpline.',
      },
      { lock: 'GRAB', tile: 4, reason: 'No real agent ever needs your PIN.' },
    ],
    lesson:
      'Fake account block: scammers pose as mobile money staff, scare you, then take your PIN.',
    bonus: {
      tile: 5,
      reason:
        'Real providers don’t send a named agent to fix your account by text.',
    },
    hints: [
      '“Under review” is just news. Which tile offers a reward?',
      'Which tile threatens a freeze soon?',
      'Safety tips are normal. Which tile asks for her PIN?',
    ],
  },
  {
    id: 'mp-scholarship',
    place: 'Uganda 🇺🇬',
    tiles: [
      'Hon. Member’s Office here',
      'Full scholarship to study abroad',
      'List goes to ministry on Friday',
      'Facilitation fee: UGX 150,000',
      'Only for bright students',
      'Bring your school certificates',
      'Ref: SCH/2026/88',
      'For God and my country',
      'We found you on TikTok',
    ],
    answers: [
      { lock: 'BAIT', tile: 1, reason: 'A dream offer you never applied for.' },
      {
        lock: 'RUSH',
        tile: 2,
        reason: 'A Friday cut-off stops you checking with the real office.',
      },
      {
        lock: 'GRAB',
        tile: 3,
        reason: 'A “facilitation fee” is the scam (UGX = Ugandan shilling).',
      },
    ],
    lesson:
      'Leader impersonation: fake profiles of officials sell jobs and scholarships for upfront “fees”.',
    bonus: {
      tile: 4,
      reason: 'Flattery makes you feel chosen, so you don’t question it.',
    },
    hints: [
      'Which tile is the dream offer?',
      'Which tile sets a cut-off?',
      'Certificates are normal. Which tile asks for money?',
    ],
  },
  {
    id: 'job-abroad',
    place: 'Southern Africa 🌍',
    tiles: [
      'Customer care job abroad',
      'Salary $1,500 a month + flat',
      'Ticket expires in 48 hours',
      'Pay $300 visa processing fee',
      'Interview by video call',
      'We keep your passport safe',
      'English skills needed',
      'Agent: Grace, recruiter',
      'Contract sent by email',
    ],
    answers: [
      {
        lock: 'BAIT',
        tile: 1,
        reason: 'Big pay plus free housing is the hook.',
      },
      {
        lock: 'RUSH',
        tile: 2,
        reason: 'A 48-hour ticket deadline stops you checking the employer.',
      },
      {
        lock: 'GRAB',
        tile: 3,
        reason: 'Real employers pay visa costs. Fees go to the scammer.',
      },
    ],
    lesson:
      'Fake job abroad: you pay fees, and some victims are trapped and forced to work in scam centres.',
    bonus: {
      tile: 5,
      reason:
        'Taking your passport is a trafficking warning sign. Never hand it over.',
    },
    hints: [
      'Which tile promises the dream pay?',
      'Which tile has a fast deadline?',
      'A video interview is normal. Which tile takes her money?',
    ],
  },
  {
    id: 'hacked-whatsapp',
    place: 'Nigeria & Uganda 🌍',
    tiles: [
      'Hi dear, it’s me Ada',
      '₦450,000 just landed for me!',
      'I can’t call, network is bad',
      'Link stops working at midnight',
      'Enter the 6-digit code I sent',
      'It’s from a youth fund',
      'See you at church Sunday',
      'God did it 🙌',
      'Love you, stay safe',
    ],
    answers: [
      {
        lock: 'BAIT',
        tile: 1,
        reason: 'Your “friend’s” lucky money is the hook.',
      },
      {
        lock: 'RUSH',
        tile: 3,
        reason: 'A midnight cut-off pushes you to click fast.',
      },
      {
        lock: 'GRAB',
        tile: 4,
        reason: 'That code lets them take over YOUR WhatsApp next.',
      },
    ],
    lesson:
      'Hijacked account: scammers take over a friend’s WhatsApp and use your trust to steal your account.',
    bonus: {
      tile: 2,
      reason: 'Avoiding a call stops you hearing it isn’t really her.',
    },
    hints: [
      'Which tile shows off surprise money?',
      'Church on Sunday is normal. Which time is a trap?',
      'Which tile asks her for a secret code?',
    ],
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
