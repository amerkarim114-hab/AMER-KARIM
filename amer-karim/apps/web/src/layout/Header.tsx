import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useLocale } from '../locales';

const items = [
  { to: '/ecosystem', key: 'nav.ecosystem' },
  { to: '/downloads', key: 'nav.downloads' },
  { to: '/my-journey', key: 'nav.journey' },
  { to: '/docs', key: 'nav.docs' },
  { to: '/status', key: 'nav.status' },
  { to: '/engineering', key: 'nav.engineering' },
  { to: '/ai', key: 'nav.ai' },
  { to: '/projects', key: 'nav.projects' },
  { to: '/experiences', key: 'nav.experiences' },
  { to: '/library', key: 'nav.library' },
  { to: '/contact', key: 'nav.contact' },
];

export function Header() {
  const { t, locale, toggle } = useLocale();
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const [theme, setTheme] = useState<'dark' | 'light'>(
    () => (window.localStorage.getItem('ak.theme') as 'dark' | 'light') ?? 'dark',
  );

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem('ak.theme', theme);
  }, [theme]);

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link to={`/${locale}`} className="brand" aria-label={t('hero.name')}>
          <span className="brand__mark" aria-hidden="true">AK</span>
          <span className="brand__text">
            <strong>{t('hero.name')}</strong>
            <span>{t('common.footerNote')}</span>
          </span>
        </Link>

        <nav className="site-nav" aria-label={t('nav.menu')}>
          {items.map((item) => (
            <NavLink key={item.to} to={`/${locale}${item.to}`} className={({ isActive }) => (isActive ? 'site-nav__link is-active' : 'site-nav__link')}>
              {t(item.key)}
            </NavLink>
          ))}
        </nav>

        <div className="site-header__tools">
          <button type="button" className="icon-btn" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label={t('common.theme')}>
            {theme === 'dark' ? '☾' : '☀'}
          </button>
          <button type="button" className="btn btn--secondary btn--sm" onClick={toggle}>
            {t('common.language')}
          </button>
          <button
            type="button"
            className="icon-btn nav-toggle"
            aria-expanded={open}
            aria-label={open ? t('nav.close') : t('nav.menu')}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {open ? (
        <div className="mobile-nav">
          <div className="container stack">
            {items.map((item) => (
              <Link key={item.to} to={`/${locale}${item.to}`} className="mobile-nav__link">
                {t(item.key)}
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}
