// Unified monument translations mapping for all 12 supported languages
import { LanguageCode, MonumentLocalizedContent } from '../../types';
import { MONUMENT_TRANSLATIONS_EN } from './en';
import { MONUMENT_TRANSLATIONS_HI } from './hi';
import { MONUMENT_TRANSLATIONS_FR } from './fr';
import { MONUMENT_TRANSLATIONS_JA } from './ja';
import { MONUMENT_TRANSLATIONS_ES } from './es';
import { MONUMENT_TRANSLATIONS_DE } from './de';
import { MONUMENT_TRANSLATIONS_IT } from './it';
import { MONUMENT_TRANSLATIONS_PT } from './pt';
import { MONUMENT_TRANSLATIONS_KO } from './ko';
import { MONUMENT_TRANSLATIONS_ZH } from './zh';
import { MONUMENT_TRANSLATIONS_RU } from './ru';
import { MONUMENT_TRANSLATIONS_AR } from './ar';

export const MONUMENT_TRANSLATIONS: Record<LanguageCode, Record<string, MonumentLocalizedContent>> = {
  en: MONUMENT_TRANSLATIONS_EN,
  hi: MONUMENT_TRANSLATIONS_HI,
  fr: MONUMENT_TRANSLATIONS_FR,
  ja: MONUMENT_TRANSLATIONS_JA,
  es: MONUMENT_TRANSLATIONS_ES,
  de: MONUMENT_TRANSLATIONS_DE,
  it: MONUMENT_TRANSLATIONS_IT,
  pt: MONUMENT_TRANSLATIONS_PT,
  ko: MONUMENT_TRANSLATIONS_KO,
  zh: MONUMENT_TRANSLATIONS_ZH,
  ru: MONUMENT_TRANSLATIONS_RU,
  ar: MONUMENT_TRANSLATIONS_AR,
};
