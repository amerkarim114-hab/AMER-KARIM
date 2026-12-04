import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { DEFAULT_LOCALE, LocaleContext, dictionaries, getByPath, type Direction } from '../locales';
import type { Locale } from '../locales/types';

const STORAGE_KEY = 'ak.locale';

function isLocale(value: string | undefined): value is Locale {
  return value === 'en' || value === 'ar';
}

function detectLocale(): Locale {
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (isLocale(stored ?? undefined)) return stored as Locale;
  return DEFAULT_LOCALE;
}

interface Props {
  children: ReactNode;
}

export function LocaleProvider({ children }: Props) {
  const location = useLocation();
  const navigate = useNavigate();
  const pathLocale = location.pathname.split('/')[1];
  const [locale, setLocaleState] = useState<Locale>(() => (isLocale(pathLocale) ? pathLocale : detectLocale()));

  const dir: Direction = locale === 'ar' ? 'rtl' : 'ltr';

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
    window.localStorage.setItem(STORAGE_KEY, locale);
    document.title = dictionaries[locale].meta.title;
  }, [locale, dir]);

  useEffect(() => {
    if (!isLocale(pathLocale)) return;
    if (pathLocale !== locale) setLocaleState(pathLocale);
  }, [pathLocale, locale]);

  const setLocale = useCallback(
    (next: Locale) => {
      setLocaleState(next);
      const segments = location.pathname.split('/');
      if (isLocale(segments[1])) {
        segments[1] = next;
        navigate(segments.join('/') || `/${next}`, { replace: true });
      } else {
        navigate(`/${next}${location.pathname === '/' ? '' : location.pathname}`, { replace: true });
      }
    },
    [location.pathname, navigate],
  );

  const value = useMemo(
    () => ({
      locale,
      dir,
      setLocale,
      toggle: () => setLocale(locale === 'en' ? 'ar' : 'en'),
      t: (path: string) => {
        const primary = getByPath(dictionaries[locale], path);
        if (primary !== path) return primary;
        return getByPath(dictionaries.en, path);
      },
    }),
    [locale, dir, setLocale],
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}
