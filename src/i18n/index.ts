import { Language } from '../types/app';
import { en } from './en';
import { hi } from './hi';
import { mr } from './mr';
import { TranslationDictionary } from './types';

export const TRANSLATIONS: Record<Language, TranslationDictionary> = {
  en,
  hi,
  mr,
};

export type { TranslationDictionary };
