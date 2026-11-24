// Unified State translations mapping for all 12 supported languages
import { LanguageCode, StateLocalizedContent, IndianState } from '../../types';
import { STATE_TRANSLATIONS_EN } from './en';
import { STATE_TRANSLATIONS_HI } from './hi';
import { STATE_TRANSLATIONS_FR } from './fr';
import { STATE_TRANSLATIONS_JA } from './ja';
import { STATE_TRANSLATIONS_ES } from './es';
import { STATE_TRANSLATIONS_DE } from './de';
import { STATE_TRANSLATIONS_IT } from './it';
import { STATE_TRANSLATIONS_PT } from './pt';
import { STATE_TRANSLATIONS_KO } from './ko';
import { STATE_TRANSLATIONS_ZH } from './zh';
import { STATE_TRANSLATIONS_RU } from './ru';
import { STATE_TRANSLATIONS_AR } from './ar';
import { ALL_INDIAN_STATES_AND_UTS_NAMES } from './allStatesNames';

export { ALL_INDIAN_STATES_AND_UTS_NAMES };

export const STATE_TRANSLATIONS: Record<LanguageCode, Record<string, StateLocalizedContent>> = {
  en: STATE_TRANSLATIONS_EN,
  hi: STATE_TRANSLATIONS_HI,
  fr: STATE_TRANSLATIONS_FR,
  ja: STATE_TRANSLATIONS_JA,
  es: STATE_TRANSLATIONS_ES,
  de: STATE_TRANSLATIONS_DE,
  it: STATE_TRANSLATIONS_IT,
  pt: STATE_TRANSLATIONS_PT,
  ko: STATE_TRANSLATIONS_KO,
  zh: STATE_TRANSLATIONS_ZH,
  ru: STATE_TRANSLATIONS_RU,
  ar: STATE_TRANSLATIONS_AR,
};

export function getLocalizedState(state: IndianState, language: LanguageCode | string = 'en'): IndianState {
  if (!state) return state;
  const lang = (language || 'en') as LanguageCode;
  const t = state.translations?.[lang] || STATE_TRANSLATIONS[lang]?.[state.code];
  const nameMapping = ALL_INDIAN_STATES_AND_UTS_NAMES[lang]?.[state.name] || state.name;

  if (!t) {
    return {
      ...state,
      name: nameMapping,
    };
  }

  return {
    ...state,
    name: t.name || nameMapping,
    capital: t.capital || state.capital,
    region: (t.region as any) || state.region,
    tagline: t.tagline || state.tagline,
    description: t.description || state.description,
    traditionalFood: t.traditionalFood && t.traditionalFood.length > 0 ? t.traditionalFood : state.traditionalFood,
    keyCulture: t.keyCulture && t.keyCulture.length > 0 ? t.keyCulture : state.keyCulture,
    bestMonths: t.bestMonths && t.bestMonths.length > 0 ? t.bestMonths : state.bestMonths,
  };
}

export function getLocalizedStateName(stateName: string, language: LanguageCode | string = 'en'): string {
  const lang = (language || 'en') as LanguageCode;
  return ALL_INDIAN_STATES_AND_UTS_NAMES[lang]?.[stateName] || stateName;
}
