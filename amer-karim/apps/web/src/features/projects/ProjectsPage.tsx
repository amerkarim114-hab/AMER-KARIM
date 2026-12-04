import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useLocale } from '../../locales';
import { findProject, projectCategories, projectStatuses, projects, type ProjectStatus } from '../../content/projects';
import { EmptyState } from '../../components/States';
import { Tag } from '../../components/Tag';
import { Button } from '../../components/Button';

export function ProjectsPage() {
  const { t } = useLocale();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('all');
  const [status, setStatus] = useState<string>('all');

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return projects.filter((project) => {
      if (category !== 'all' && project.category !== category) return false;
      if (status !== 'all' && project.status !== status) return false;
      if (!needle) return true;
      return [project.name, project.summary, ...project.tech].join(' ').toLowerCase().includes(needle);
    });
  }, [query, category, status]);

  return (
    <div className="page">
      <div className="container">
        <header className="page__head">
          <p className="eyebrow">{t('nav.projects')}</p>
          <h1>{t('projects.title')}</h1>
          <p className="muted">{t('projects.intro')}</p>
        </header>

        <div className="filters">
          <div className="field" style={{ marginBottom: 0 }}>
            <label className="field__label" htmlFor="project-search">{t('projects.search')}</label>
            <input id="project-search" className="field__input" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t('projects.search')} />
          </div>
          <div className="field" style={{ marginBottom: 0 }}>
            <label className="field__label" htmlFor="project-category">{t('projects.allCategories')}</label>
            <select id="project-category" className="field__select" value={category} onChange={(event) => setCategory(event.target.value)}>
              <option value="all">{t('projects.allCategories')}</option>
              {projectCategories.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </div>
          <div className="field" style={{ marginBottom: 0 }}>
            <label className="field__label" htmlFor="project-status">{t('projects.allStatuses')}</label>
            <select id="project-status" className="field__select" value={status} onChange={(event) => setStatus(event.target.value)}>
              <option value="all">{t('projects.allStatuses')}</option>
              {projectStatuses.map((item: ProjectStatus) => (
                <option key={item} value={item}>{t(`projects.status.${item}`)}</option>
              ))}
            </select>
          </div>
        </div>

        {filtered.length === 0 ? (
          <EmptyState title={t('projects.empty')} action={<Button variant="secondary" onClick={() => { setQuery(''); setCategory('all'); setStatus('all'); }}>{t('common.retry')}</Button>} />
        ) : (
          <div className="grid grid--3 project-grid">
            {filtered.map((project) => (
              <article key={project.slug} className="card card--hover project-card">
                <div className="row">
                  <Tag tone={project.status === 'live' ? 'ok' : project.status === 'building' ? 'warn' : 'neutral'}>{t(`projects.status.${project.status}`)}</Tag>
                  <Tag tone="neutral">{project.category}</Tag>
                  <span className="mono muted">{project.year}</span>
                </div>
                <h3>{project.name}</h3>
                <p className="muted">{project.summary}</p>
                <div className="row">
                  {project.tech.map((tech) => (
                    <span key={tech} className="chip">{tech}</span>
                  ))}
                </div>
                <Link className="link-arrow" to={`../${project.slug}`} relative="path">{t('sections.viewAll')} →</Link>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function ProjectDetailPage() {
  const { slug = '' } = useParams();
  const { t, locale } = useLocale();
  const project = findProject(slug);

  if (!project) {
    return (
      <div className="container page">
        <EmptyState title={t('projects.notFound')} action={<Link className="btn btn--secondary" to={`/${locale}/projects`}>{t('projects.back')}</Link>} />
      </div>
    );
  }

  return (
    <div className="container page">
      <Link className="link-arrow" to={`/${locale}/projects`}>← {t('projects.back')}</Link>
      <header className="page__head">
        <div className="row">
          <Tag tone={project.status === 'live' ? 'ok' : 'warn'}>{t(`projects.status.${project.status}`)}</Tag>
          <Tag tone="neutral">{project.category}</Tag>
          <span className="mono muted">{project.year}</span>
        </div>
        <h1>{project.name}</h1>
        <p className="muted">{project.summary}</p>
      </header>

      <div className="detail-grid">
        <div className="stack">
          <section className="card">
            <h2>{t('projects.title')}</h2>
            <p className="muted">{project.description}</p>
          </section>
          <section className="card">
            <h2>Features</h2>
            <ul className="bullets">
              {project.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </section>
        </div>
        <aside className="stack">
          <section className="card">
            <h3>{t('projects.stack')}</h3>
            <div className="row">
              {project.tech.map((tech) => (
                <span key={tech} className="chip">{tech}</span>
              ))}
            </div>
          </section>
          <section className="card">
            <h3>Links</h3>
            <div className="stack">
              {project.liveUrl ? <a className="btn btn--primary" href={project.liveUrl} target="_blank" rel="noreferrer">{t('projects.live')}</a> : <span className="muted">—</span>}
              {project.repoUrl ? <a className="btn btn--secondary" href={project.repoUrl} target="_blank" rel="noreferrer">{t('projects.repo')}</a> : null}
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
