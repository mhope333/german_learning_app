import type { FillSet } from '../../types';
import { FILL_GRAMMAR } from './grammar';
import { FILL_WORDS } from './words';

export const FILL_SETS: FillSet[] = [FILL_WORDS, ...FILL_GRAMMAR];

export const fillSetById = (id: string) => FILL_SETS.find((s) => s.id === id);
