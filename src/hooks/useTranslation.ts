import { LanguageCode } from '../types';
import { TRANSLATIONS } from '../data/translations';

export function useTranslation(language?: LanguageCode | string) {
  const lang = (language && language in TRANSLATIONS) ? (language as LanguageCode) : 'en';
  return TRANSLATIONS[lang] || TRANSLATIONS.en;
}

