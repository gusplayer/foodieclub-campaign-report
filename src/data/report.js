export const BEFORE = [
  { k: 'Positive', v: 22, color: 'var(--pos)' },
  { k: 'Neutral', v: 22, color: 'var(--neu)' },
  { k: 'Negative', v: 56, color: 'var(--neg)' },
];

export const AFTER = [
  { k: 'Positive', v: 71, color: 'var(--pos)' },
  { k: 'Neutral', v: 15, color: 'var(--neu)' },
  { k: 'Negative', v: 14, color: 'var(--neg)' },
];

export const POSTS = [
  {
    title: 'Is Foodieclub actually legit?',
    sub: 'r/san_francisco',
    status: 'Live',
    upvotes: 127,
    comments: '6 seeded · 4 organic',
    sentiment: 71,
    date: 'Apr 14',
  },
  { title: '—', sub: 'r/LosAngeles', status: 'Scheduled', upvotes: null, comments: null, sentiment: null, date: 'Apr 22' },
  { title: '—', sub: 'r/sandiego', status: 'Scheduled', upvotes: null, comments: null, sentiment: null, date: 'Apr 26' },
  { title: '—', sub: 'r/AskSF', status: 'Scheduled', upvotes: null, comments: null, sentiment: null, date: 'Apr 29' },
];

export const OBJECTIONS = [
  { q: 'Is it legit?', addressed: 4, note: 'Direct replies with user examples' },
  { q: 'What’s the catch?', addressed: 2, note: 'Off-hours model explained' },
  { q: '50% off too good to be true', addressed: 3, note: 'Margin logic walked through' },
];
