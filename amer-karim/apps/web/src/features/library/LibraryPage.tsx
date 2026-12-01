import { useEffect, useMemo, useState } from 'react';
import { useLocale } from '../../locales';
import { libraryItems, libraryKinds, type LibraryKind } from '../../content/library';
import { EmptyState } from '../../components/States';
import { Tag } from '../../components/Tag';

const FAV_KEY = 'ak.library.favorites';
const PROGRESS_KEY = 'ak.library.progress';

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function LibraryPage() {
  const { t } = useLocale();
  const [query, setQuery] = useState('');
  const [kind, setKind] = useState<'all' | LibraryKind>('all');
  const [favorites, setFavorites] = useState<string[]>(() => readJson<string[]>(FAV_KEY, []));
  const [progress, setProgress] = useState<Record<string, number>>(() => readJson<Record<string, number>>(PROGRESS_KEY, {}));

  useEffect(() => {
    window.localStorage.setItem(FAV_KEY, JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  }, [progress]);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return libraryItems.filter((item) => {
      if (kind !== 'all' && item.kind !== kind) return false;
      if (!needle) return true;
      return [item.title, item.author, item.description, ...item.tags].join(' ').toLowerCase().includes(needle);
    });
  }, [query, kind]);

  return (
    <div className="page">
      <div className="container">
        <header className="page__head">
          <p className="eyebrow">{t('nav.library')}</p>
          <h1>{t('library.title')}</h1>
          <p className="muted">{t('library.intro')}</p>
        </header>

        <div className="filters">
          <div className="field" style={{ marginBottom: 0 }}>
            <label className="field__label" htmlFor="library-search">{t('library.search')}</label>
            <input id="library-search" className="field__input" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t('library.search')} />
          </div>
          <div className="field" style={{ marginBottom: 0 }}>
            <label className="field__label" htmlFor="library-kind">{t('library.kinds.all')}</label>
            <select id="library-kind" className="field__select" value={kind} onChange={(event) => setKind(event.target.value as 'all' | LibraryKind)}>
              <option value="all">{t('library.kinds.all')}</option>
              {libraryKinds.map((item) => (
                <option key={item} value={item}>{t(`library.kinds.${item}`)}</option>
              ))}
            </select>
          </div>
        </div>

        {filtered.length === 0 ? (
          <EmptyState title={t('library.empty')} />
        ) : (
          <div className="stack">
            {filtered.map((item) => {
              const percent = progress[item.slug] ?? 0;
              const isFavorite = favorites.includes(item.slug);
              return (
                <article key={item.slug} className="card library-row">
                  <div className="library-row__main">
                    <div className="row">
                      <Tag tone="neutral">{t(`library.kinds.${item.kind}`)}</Tag>
                      <span className="mono muted">{item.language.toUpperCase()}</span>
                      {item.pages ? <span className="mono muted">{item.pages}p</span> : null}
                    </div>
                    <h3>{item.title}</h3>
                    <p className="muted">{item.author} · {item.description}</p>
                    <div className="row">
                      {item.tags.map((tag) => (
                        <span key={tag} className="chip">{tag}</span>
                      ))}
                    </div>
                  </div>
                  <div className="library-row__side">
                    <div className="progress" aria-label={t('library.progress')}>
                      <span style={{ width: `${percent}%` }} />
                    </div>
                    <div className="row">
                      <button type="button" className="btn btn--secondary btn--sm" onClick={() => setProgress((prev) => ({ ...prev, [item.slug]: Math.min(100, (prev[item.slug] ?? 0) + 25) }))}>
                        +25%
                      </button>
                      <button type="button" className={isFavorite ? 'btn btn--primary btn--sm' : 'btn btn--secondary btn--sm'} onClick={() => setFavorites((prev) => (prev.includes(item.slug) ? prev.filter((slug) => slug !== item.slug) : [...prev, item.slug]))}>
                        {isFavorite ? t('library.saved') : t('library.favorite')}
                      </button>
                      {item.externalUrl ? (
                        <a className="btn btn--ghost btn--sm" href={item.externalUrl} target="_blank" rel="noreferrer">{t('library.open')} ↗</a>
                      ) : null}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
