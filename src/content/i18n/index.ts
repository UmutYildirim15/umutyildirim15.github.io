import { en } from './en';
import { tr } from './tr';
import { it } from './it';
import type { Locale, SiteCopy } from './types';

export type { Locale, SiteCopy };

export const locales: Locale[] = ['en', 'tr', 'it'];

const dictionaries: Record<Locale, SiteCopy> = {
  en,
  tr,
  it,
};

export function getCopy(locale: Locale): SiteCopy {
  return dictionaries[locale];
}

export function getLocalizedPath(locale: Locale, route: 'home' | 'thesis'): string {
  if (locale === 'en') {
    return route === 'home' ? '/' : '/thesis';
  }
  return route === 'home' ? `/${locale}/` : `/${locale}/thesis`;
}
