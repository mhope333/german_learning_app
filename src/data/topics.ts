import type { Topic } from '../types';

export const TOPICS: Topic[] = [
  {
    id: 'family',
    name: 'Family & the in-laws',
    nameDe: 'Familie',
    emoji: '👨‍👩‍👧',
    description: 'Introductions, relatives, Sie vs du and making a good impression.',
  },
  {
    id: 'food',
    name: 'Food & dinner',
    nameDe: 'Essen & Trinken',
    emoji: '🍰',
    description: 'Dinner at the in-laws, Kaffee & Kuchen, ordering and compliments to the chef.',
  },
  {
    id: 'smalltalk',
    name: 'Small talk',
    nameDe: 'Small Talk',
    emoji: '💬',
    description: 'Opinions, reactions and survival phrases for keeping a conversation going.',
  },
  {
    id: 'sports',
    name: 'Sports',
    nameDe: 'Sport',
    emoji: '⚽',
    description: 'Fußball, Golf and Tennis: talk about the match with your partner’s family.',
  },
  {
    id: 'work',
    name: 'Work & tech',
    nameDe: 'Arbeit & Technik',
    emoji: '💻',
    description: 'Explain what a software engineer does, in German.',
  },
  {
    id: 'daily',
    name: 'Daily life, time & weather',
    nameDe: 'Alltag',
    emoji: '⏰',
    description: 'Routine, telling the time (watch out for “halb”!), days and weather.',
  },
  {
    id: 'travel',
    name: 'Travel & getting around',
    nameDe: 'Reisen',
    emoji: '🚆',
    description: 'Trains, directions, hotels and the famous Deutsche Bahn delays.',
  },
  {
    id: 'koeln',
    name: 'Cologne & Kölsch',
    nameDe: 'Köln & Kölsch',
    emoji: '⛪',
    description: 'Standard German for visiting Cologne: landmarks, carnival, food and Kölsch beer. No dialect lessons.',
  },
];

export const topicById = (id: string) => TOPICS.find((t) => t.id === id);
