/**
 * Static quote and fact catalogs for the design preview.
 * Production would serve these from the backend; saved quotes are persisted per user.
 */
import type { Fact, Quote } from './types';

export const QUOTE_CATEGORIES = ['Motivation', 'Life', 'Success', 'Knowledge', 'Creativity', 'Friendship'] as const;
export const FACT_CATEGORIES = ['Science', 'Technology', 'Nature', 'History', 'General Knowledge'] as const;

export const quotes: Quote[] = [
  { key: 'q1', text: 'Simplicity is the ultimate sophistication.', author: 'Leonardo da Vinci', category: 'Life' },
  { key: 'q2', text: 'Quiet tools respect the person using them.', author: null, category: 'Creativity' },
  { key: 'q3', text: 'Small steps, taken daily, become momentum.', author: null, category: 'Motivation' },
  { key: 'q4', text: 'Knowledge shared is knowledge doubled.', author: null, category: 'Knowledge' },
  { key: 'q5', text: 'Success is a series of small wins nobody claps for.', author: null, category: 'Success' },
  { key: 'q6', text: 'A friend who listens is a library of comfort.', author: null, category: 'Friendship' },
  { key: 'q7', text: 'What we do every day matters more than what we do once in a while.', author: 'Gretchen Rubin', category: 'Motivation' },
  { key: 'q8', text: 'The details are not the details. They make the design.', author: 'Charles Eames', category: 'Creativity' },
  { key: 'q9', text: 'Learning is never wasted, even when it is not useful yet.', author: null, category: 'Knowledge' },
  { key: 'q10', text: 'Do the hard thing while it is still small.', author: null, category: 'Success' },
  { key: 'q11', text: 'Life is short, but it is also wide.', author: null, category: 'Life' },
  { key: 'q12', text: 'Good company turns an ordinary evening into a memory.', author: null, category: 'Friendship' },
];

export const facts: Fact[] = [
  { key: 'f1', text: 'Honey never spoils. Edible honey has been found in ancient tombs over 3,000 years old.', category: 'Nature', source: 'Smithsonian Magazine' },
  { key: 'f2', text: 'The first computer bug was an actual moth, taped into a logbook by Grace Hopper\'s team in 1947.', category: 'Technology', source: 'Naval History and Heritage Command' },
  { key: 'f3', text: 'Octopuses have three hearts, and two of them stop beating when they swim.', category: 'Science', source: 'Natural History Museum, London' },
  { key: 'f4', text: 'The Great Library of Alexandria offered travelling scholars meals and a salary, making it an ancient research hub.', category: 'History', source: 'Encyclopaedia Britannica' },
  { key: 'f5', text: 'A day on Venus is longer than its year - it rotates once every 243 Earth days.', category: 'Science', source: 'NASA' },
  { key: 'f6', text: 'Bananas are berries, but strawberries are not.', category: 'General Knowledge', source: 'Royal Botanic Gardens, Kew' },
];

/** Deterministic pick based on the day, so the same entry shows all day. */
export function dailyQuote(dayKey: string, categories?: string[]): Quote {
  const pool = categories && categories.length ? quotes.filter((q) => categories.includes(q.category)) : quotes;
  const list = pool.length ? pool : quotes;
  let hash = 0;
  for (let i = 0; i < dayKey.length; i++) hash = (hash * 31 + dayKey.charCodeAt(i)) >>> 0;
  return list[hash % list.length];
}

export function dailyFact(dayKey: string): Fact {
  let hash = 7;
  for (let i = 0; i < dayKey.length; i++) hash = (hash * 33 + dayKey.charCodeAt(i)) >>> 0;
  return facts[hash % facts.length];
}
