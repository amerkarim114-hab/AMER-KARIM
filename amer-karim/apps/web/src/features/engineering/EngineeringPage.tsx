import { useMemo, useState } from 'react';
import { useLocale } from '../../locales';
import { topics } from '../../content/engineering';
import { SectionHeader } from '../../components/SectionHeader';
import { Tag } from '../../components/Tag';
import { EmptyState } from '../../components/States';
import { Calculator } from './Calculator';

export function EngineeringPage() {
  const { t, locale } = useLocale();
  const [level, setLevel] = useState<'all' | 1 | 2 | 3>('all');
  const [openSlug, setOpenSlug] = useState<string | null>(topics[0]?.slug ?? null);

  const filtered = useMemo(() => (level === 'all' ? topics : topics.filter((topic) => topic.level === level)), [level]);
  const openTopic = topics.find((topic) => topic.slug === openSlug);

  return (
    <div className="page">
      <div className="container">
        <header className="page__head">
          <p className="eyebrow">{t('nav.engineering')}</p>
          <h1>{t('engineering.title')}</h1>
          <p className="muted">{t('engineering.intro')}</p>
        </header>

        <div className="row" style={{ marginBottom: 'var(--space-5)' }}>
          <span className="muted">{t('engineering.filterLevel')}</span>
          {(['all', 1, 2, 3] as const).map((value) => (
            <button key={String(value)} type="button" className={level === value ? 'btn btn--primary btn--sm' : 'btn btn--secondary btn--sm'} onClick={() => setLevel(value)}>
              {value === 'all' ? t('engineering.all') : value}
            </button>
          ))}
        </div>

        <div className="engineering-grid">
          <div className="stack">
            {filtered.length === 0 ? <EmptyState title={t('engineering.empty')} /> : null}
            {filtered.map((topic) => (
              <button key={topic.slug} type="button" className={openSlug === topic.slug ? 'card topic-row is-open' : 'card topic-row'} onClick={() => setOpenSlug(topic.slug)}>
                <div className="row">
                  <Tag tone="neutral">{`Level ${topic.level}`}</Tag>
                  <span className="mono muted">{topic.concepts.length} concepts</span>
                </div>
                <h3>{locale === 'ar' ? topic.titleAr : topic.titleEn}</h3>
                <p className="muted">{locale === 'ar' ? topic.summaryAr : topic.summaryEn}</p>
              </button>
            ))}
          </div>

          {openTopic ? (
            <article className="card topic-detail">
              <h2>{locale === 'ar' ? openTopic.titleAr : openTopic.titleEn}</h2>
              <p className="muted">{locale === 'ar' ? openTopic.summaryAr : openTopic.summaryEn}</p>

              <h3 className="subhead">{t('engineering.concepts')}</h3>
              <dl className="concepts">
                {openTopic.concepts.map((concept) => (
                  <div key={concept.termEn}>
                    <dt>{locale === 'ar' ? concept.termAr : concept.termEn}</dt>
                    <dd className="muted">{locale === 'ar' ? concept.definitionAr : concept.definitionEn}</dd>
                  </div>
                ))}
              </dl>

              {openTopic.calculator ? (
                <>
                  <h3 className="subhead">{t('engineering.calculator')}</h3>
                  <Calculator kind={openTopic.calculator} />
                </>
              ) : null}

              <h3 className="subhead">{t('engineering.resources')}</h3>
              <ul className="bullets">
                {openTopic.resources.map((resource) => (
                  <li key={resource.url}>
                    <a className="link-arrow" href={resource.url} target="_blank" rel="noreferrer">
                      {resource.title} ↗
                    </a>
                  </li>
                ))}
              </ul>
            </article>
          ) : (
            <SectionHeader title={t('engineering.empty')} />
          )}
        </div>
      </div>
    </div>
  );
}
