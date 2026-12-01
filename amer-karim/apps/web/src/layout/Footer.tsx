import { Link } from 'react-router-dom';
import { useLocale } from '../locales';

export function Footer() {
  const { t, locale } = useLocale();
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div>
          <p className="site-footer__brand">{t('hero.name')}</p>
          <p className="muted">{t('common.footerNote')}</p>
        </div>
        <nav className="site-footer__links" aria-label={t('nav.menu')}>
          <Link to={`/${locale}/projects`}>{t('nav.projects')}</Link>
          <Link to={`/${locale}/engineering`}>{t('nav.engineering')}</Link>
          <Link to={`/${locale}/library`}>{t('nav.library')}</Link>
          <Link to={`/${locale}/contact`}>{t('nav.contact')}</Link>
        </nav>
        <p className="muted site-footer__legal">
          © {year} · {t('common.builtBy')}
        </p>
      </div>
    </footer>
  );
}
