import { Link } from 'react-router-dom';
import { ecosystem } from '../ecosystem/data';
import { motion } from 'framer-motion';
import { useLocale } from '../../locales';
import { projects } from '../../content/projects';
import { topics } from '../../content/engineering';
import { libraryItems } from '../../content/library';
import { prompts } from '../../content/ai';
import { SectionHeader } from '../../components/SectionHeader';
import { Tag } from '../../components/Tag';
import { LazyScene } from '../experiences/LazyScene';

const fade = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
};

export function HomePage() {
  const { t, locale } = useLocale();
  const featured = projects.filter((project) => project.featured).slice(0, 3);
  const previewItems = libraryItems.slice(0, 4);

  return (
    <div className="home">
      <section className="hero">
        <div className="container hero__inner">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="hero__eyebrow">{t('hero.claim')}</p>
            <h1 className="hero__name">{t('hero.name')}</h1>
            <p className="hero__lines">
              <span>{t('hero.line1')}</span>
              <span>{t('hero.line2')}</span>
              <span>{t('hero.line3')}</span>
              <span>{t('hero.line4')}</span>
            </p>
            <p className="hero__intro">{t('hero.intro')}</p>
            <div className="row hero__actions">
              <Link to={`/${locale}/projects`} className="btn btn--primary">{t('hero.ctaProjects')}</Link>
              <Link to={`/${locale}/ai`} className="btn btn--secondary">{t('hero.ctaLab')}</Link>
            </div>
            <dl className="hero__stats">
              <div><dt className="mono">9</dt><dd>{t('hero.statSections')}</dd></div>
              <div><dt className="mono">{ecosystem.count}</dt><dd>{t('hero.statProjects')}</dd></div>
              <div><dt className="mono">{topics.length}</dt><dd>{t('hero.statTopics')}</dd></div>
              <div><dt className="mono">{libraryItems.length}</dt><dd>{t('hero.statLibrary')}</dd></div>
            </dl>
          </motion.div>

          <motion.div className="hero__visual" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.15 }}>
            <LazyScene variant="orbit" compact />
          </motion.div>
        </div>
      </section>

      <section className="band">
        <div className="container">
          <SectionHeader eyebrow="01" title={t('sections.visionTitle')} body={t('sections.visionBody')} />
          <div className="grid grid--3">
            {[
              { title: t('sections.featuredTitle'), body: t('sections.featuredBody'), to: '/projects' },
              { title: t('sections.aiTitle'), body: t('sections.aiBody'), to: '/ai' },
              { title: t('sections.libraryTitle'), body: t('sections.libraryBody'), to: '/library' },
            ].map((item) => (
              <motion.article key={item.to} className="card card--hover" {...fade}>
                <h3>{item.title}</h3>
                <p className="muted">{item.body}</p>
                <Link className="link-arrow" to={`/${locale}${item.to}`}>{t('sections.viewAll')} →</Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="band band--alt">
        <div className="container">
          <SectionHeader
            eyebrow="02"
            title={t('sections.featuredTitle')}
            body={t('sections.featuredBody')}
            action={<Link className="btn btn--ghost" to={`/${locale}/projects`}>{t('sections.viewAll')} →</Link>}
          />
          <div className="grid grid--3">
            {featured.map((project) => (
              <motion.article key={project.slug} className="card card--hover project-card" {...fade}>
                <div className="row">
                  <Tag tone={project.status === 'live' ? 'ok' : 'warn'}>{t(`projects.status.${project.status}`)}</Tag>
                  <Tag tone="neutral">{project.category}</Tag>
                </div>
                <h3>{project.name}</h3>
                <p className="muted">{project.summary}</p>
                <div className="row">
                  {project.tech.slice(0, 4).map((tech) => (
                    <span key={tech} className="chip">{tech}</span>
                  ))}
                </div>
                <Link className="link-arrow" to={`/${locale}/projects/${project.slug}`}>{t('sections.viewAll')} →</Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="container">
          <SectionHeader eyebrow="03" title={t('sections.aiTitle')} body={t('sections.aiBody')} action={<Link className="btn btn--ghost" to={`/${locale}/ai`}>{t('sections.viewAll')} →</Link>} />
          <div className="grid grid--3">
            {prompts.slice(0, 3).map((prompt) => (
              <motion.article key={prompt.id} className="card" {...fade}>
                <h3>{locale === 'ar' ? prompt.titleAr : prompt.titleEn}</h3>
                <p className="muted clamp-3">{prompt.body}</p>
                <div className="row">
                  {prompt.tags.map((tag) => (
                    <span key={tag} className="chip">{tag}</span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="band band--alt">
        <div className="container">
          <SectionHeader eyebrow="04" title={t('sections.threeTitle')} body={t('sections.threeBody')} action={<Link className="btn btn--ghost" to={`/${locale}/experiences`}>{t('sections.viewAll')} →</Link>} />
          <div className="scene-strip">
            <LazyScene variant="lattice" />
          </div>
        </div>
      </section>

      <section className="band">
        <div className="container">
          <SectionHeader eyebrow="05" title={t('sections.libraryTitle')} body={t('sections.libraryBody')} action={<Link className="btn btn--ghost" to={`/${locale}/library`}>{t('sections.viewAll')} →</Link>} />
          <ul className="library-preview">
            {previewItems.map((item) => (
              <motion.li key={item.slug} {...fade}>
                <span className="chip">{t(`library.kinds.${item.kind}`)}</span>
                <div>
                  <strong>{item.title}</strong>
                  <p className="muted">{item.author}</p>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band band--alt">
        <div className="container philosophy">
          <SectionHeader eyebrow="06" title={t('sections.philosophyTitle')} />
          <ol className="philosophy__list">
            <li>{t('sections.philosophy1')}</li>
            <li>{t('sections.philosophy2')}</li>
            <li>{t('sections.philosophy3')}</li>
          </ol>
        </div>
      </section>

      <section className="band">
        <div className="container contact-band">
          <div>
            <h2>{t('sections.contactTitle')}</h2>
            <p className="muted">{t('sections.contactBody')}</p>
          </div>
          <Link to={`/${locale}/contact`} className="btn btn--primary">{t('nav.contact')}</Link>
        </div>
      </section>
    </div>
  );
}
