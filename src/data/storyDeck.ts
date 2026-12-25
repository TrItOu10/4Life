import type { LifeCard } from '../types/game';
import { EARLY_CARDS } from './cardsEarly';
import { PRIME_CARDS } from './cardsPrime';
import { MID_CARDS } from './cardsMid';
import { LATE_CARDS } from './cardsLate';

export const STORY_DECK: LifeCard[] = [
  ...EARLY_CARDS,
  ...PRIME_CARDS,
  ...MID_CARDS,
  ...LATE_CARDS,
];

export const TOTAL_CHOICES = STORY_DECK.length; // 320

export function getCardAt(index: number): LifeCard | undefined {
  return STORY_DECK[index];
}
