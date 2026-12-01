import { createContext, useContext } from 'react';
import { en } from './en';
import { ar } from './ar';
import type { Dictionary, Locale } from './types';

export const dictionaries: Record<Locale, Dictionary> = { en, ar };

export type Direction = 'ltr' | 'rtl';

export interface LocaleValue {
  locale: Locale;
  dir: Direction;
  t: (path: string) => string;
  setLocale: (locale: Locale) => void;
  toggle: () => void;
}

export const LocaleContext = createContext<LocaleValue | null>(null);

export function getByPath(source: unknown, path: string): string {
  const value = path.split('.').reduce<unknown>((acc, key) => {
    if (acc && typeof acc === 'object' && key in (acc as Record<string, unknown>)) {
      return (acc as Record<string, unknown>)[key];
    }
    return undefined;
  }, source);
  return typeof value === 'string' ? value : path;
}

export function useLocale(): LocaleValue {
  const value = useContext(LocaleContext);
  if (!value) throw new Error('useLocale must be used inside LocaleProvider');
  return value;
}

export const LOCALES: Locale[] = ['en', 'ar'];
export const DEFAULT_LOCALE: Locale = 'en';
