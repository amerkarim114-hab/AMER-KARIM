import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useLocale } from '../../locales';
import { Tag } from '../../components/Tag';
import { EmptyState } from '../../components/States';
import { categories, ecosystem, filterProjects, findEco, linkLabel, releases, stats, updates, type Release } from './data';
import { s } from './strings';
import { useInstallPrompt, useOnline, useSwActive } from './pwa';
import journey from '../../data/journey.json';
import { config } from '../../services/config';
import { checkForUpdate, enableNotifications, notifyUpdate, type UpdateResult } from './update';

const REPO = 'https://github.com/amerkarim114-hab/AMER-KARIM';
const useStrings = () => { const { locale } = useLocale(); return { locale, x: s[locale] }; };

function Head({ title, intro }: { title: string; intro: string }) {
  return (
    <header className="page__head">
      <p className="eyebrow">AMER KARIM</p>
      <h1>{title}</h1>
      <p className="muted">{intro}</p>
    </header>
  );
}

export function DashboardPage() {
  const { locale, x } = useStrings();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [link, setLink] = useState('all');
  const list = useMemo(() => filterProjects(ecosystem.projects, { query, category, link }), [query, category, link]);
  const st = stats(ecosystem.projects);
  return (
    <div className="page"><div className="container">
      <Head title={x.dashboard} intro={x.dashIntro} />
      <p className="mono muted">{x.snapshot}: {ecosystem.snapshotDate}. {ecosystem.note}</p>
      <div className="grid grid--3" role="list">
        {[[x.total, st.total], [x.deployed, st.deployed], [x.gitConnected, st.gitConnected], [x.nameOnly, st.nameOnly]].map(([label, n]) => (
          <div className="card" role="listitem" key={String(label)}><strong style={{ fontSize: 'var(--step-5)' }}>{n}</strong><p className="muted">{label}</p></div>
        ))}
      </div>
      <div className="filters">
        <div className="field"><label className="field__label" htmlFor="eco-q">{x.search}</label>
          <input id="eco-q" className="field__input" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={x.search} /></div>
        <div className="field"><label className="field__label" htmlFor="eco-c">{x.category}</label>
          <select id="eco-c" className="field__select" value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="all">{x.allCats}</option>{categories(ecosystem.projects).map((c) => <option key={c} value={c}>{c}</option>)}</select></div>
        <div className="field"><label className="field__label" htmlFor="eco-l">{x.deployment}</label>
          <select id="eco-l" className="field__select" value={link} onChange={(e) => setLink(e.target.value)}>
            <option value="all">{x.allLinks}</option>{(Object.keys(linkLabel) as (keyof typeof linkLabel)[]).map((k) => <option key={k} value={k}>{linkLabel[k][locale]}</option>)}</select></div>
      </div>
      {list.length === 0 ? <EmptyState title={x.empty} /> : (
        <div className="grid grid--3 project-grid">
          {list.map((p) => (
            <article key={p.repo} className="card card--hover project-card">
              <div className="row"><Tag tone={p.vercelLink === 'git-connected' ? 'ok' : 'neutral'}>{linkLabel[p.vercelLink][locale]}</Tag><Tag tone="neutral">{p.category}</Tag></div>
              <h3>{p.repo}</h3>
              <p className="muted">{x.evidence}: {p.evidence}</p>
              <Link className="link-arrow" to={`/${locale}/ecosystem/${p.repo}`}>→</Link>
            </article>
          ))}
        </div>
      )}
    </div></div>
  );
}

export function EcoDetailPage() {
  const { repo = '' } = useParams();
  const { locale, x } = useStrings();
  const p = findEco(repo);
  if (!p) return <div className="container page"><EmptyState title={x.notFound} action={<Link className="btn btn--secondary" to={`/${locale}/ecosystem`}>{x.back}</Link>} /></div>;
  return (
    <div className="page"><div className="container">
      <Head title={p.repo} intro={`${p.category}`} />
      <div className="card">
        <dl className="specs">
          <dt>{x.category}</dt><dd>{p.category}</dd>
          <dt>{x.lifecycle}</dt><dd>{p.lifecycle}</dd>
          <dt>{x.confidence}</dt><dd>{p.confidence}</dd>
          <dt>{x.evidence}</dt><dd>{p.evidence}</dd>
          <dt>{x.deployment}</dt><dd>{linkLabel[p.vercelLink][locale]}</dd>
        </dl>
        <div className="row">
          <a className="btn btn--secondary" href={p.repoUrl} target="_blank" rel="noreferrer noopener">{x.repo}</a>
          {p.deployUrl && <a className="btn btn--primary" href={p.deployUrl} target="_blank" rel="noreferrer noopener">{x.open}</a>}
        </div>
        <p className="mono muted">{x.snapshot}: {ecosystem.snapshotDate}</p>
      </div>
      <p><Link className="link-arrow" to={`/${locale}/ecosystem`}>← {x.back}</Link></p>
    </div></div>
  );
}

function ReleaseCard({ platform, title, list }: { platform: Release['platform']; title: string; list: Release[] }) {
  const { x } = useStrings();
  const r = list.filter((i) => i.platform === platform).sort((a, b) => b.date.localeCompare(a.date))[0];
  return (
    <article className="card">
      <h3>{title}</h3>
      {r ? (
        <>
          <p><Tag tone={r.channel === 'release' ? 'ok' : 'warn'}>{r.channel}</Tag> <span className="mono">v{r.version} · {r.date}</span></p>
          <p className="muted">{r.notes}{r.channel === 'debug' ? ` ${x.debugNote}` : ''}</p>
          {r.sha256 && <p className="mono muted" style={{ wordBreak: 'break-all' }}>{x.checksum}: {r.sha256}</p>}
          <a className="btn btn--primary" href={r.url} rel="noreferrer noopener">{x.download}</a>
        </>
      ) : <p className="muted">{x.noRelease}</p>}
    </article>
  );
}

export function DownloadsPage() {
  const { x } = useStrings();
  const { canInstall, installed, install } = useInstallPrompt();
  // Release list: bundled snapshot first, then the live releases.json next to the app (so a new release needs no rebuild).
  const [list, setList] = useState<Release[]>(releases.releases);
  useEffect(() => {
    fetch('./releases.json', { cache: 'no-store' }).then((r) => (r.ok ? r.json() : null)).then((d) => { if (d?.releases) setList(d.releases); }).catch(() => undefined);
  }, []);
  return (
    <div className="page"><div className="container">
      <Head title={x.downloads} intro={x.dlIntro} />
      <div className="grid grid--3">
        <article className="card">
          <h3>{x.web}</h3>
          {installed ? <Tag tone="ok">{x.installed}</Tag> : canInstall
            ? <button type="button" className="btn btn--primary" onClick={install}>{x.install}</button>
            : <p className="muted">{x.installHint}</p>}
        </article>
        <ReleaseCard platform="android" title={x.android} list={list} />
        <ReleaseCard platform="windows" title={x.windows} list={list} />
      </div>
      <p className="mono muted">{list.length} release(s) listed.</p>
    </div></div>
  );
}

const docs = [
  ['README', `${REPO}/blob/main/README.md`],
  ['Architecture', `${REPO}/tree/main/docs`],
  ['Run, build, test', `${REPO}/blob/main/docs/RUNBOOK.md`],
  ['Install and update (PWA, Android, Windows)', `${REPO}/blob/main/docs/INSTALL.md`],
  ['Backup and restore', `${REPO}/blob/main/docs/ROLLBACK.md`],
  ['Security rules', `${REPO}/blob/main/docs/SECURITY.md`],
];
export function DocsPage() {
  const { x } = useStrings();
  return (
    <div className="page"><div className="container">
      <Head title={x.docs} intro={x.docsIntro} />
      <ul className="list">{docs.map(([t, u]) => <li key={u}><a href={u} target="_blank" rel="noreferrer noopener">{t}</a></li>)}</ul>
    </div></div>
  );
}

export function StatusPage() {
  const { x } = useStrings();
  const [upd, setUpd] = useState<UpdateResult | null>(null);
  const [perm, setPerm] = useState<string>(typeof Notification === 'undefined' ? 'unsupported' : Notification.permission);
  const online = useOnline();
  const sw = useSwActive();
  const rows: [string, string][] = [
    [x.version, __APP_VERSION__],
    [x.online, online ? x.onlineYes : x.onlineNo],
    [x.sw, sw ? x.swYes : x.swNo],
    [x.api, config.isApiConfigured ? config.apiBaseUrl : x.apiNone],
    [x.dataDate, ecosystem.snapshotDate],
  ];
  return (
    <div className="page"><div className="container">
      <Head title={x.status} intro={x.statusIntro} />
      <div className="card"><dl className="specs">{rows.map(([k, v]) => <><dt key={k}>{k}</dt><dd>{v}</dd></>)}</dl></div>
      <div className="card row">
        <button type="button" className="btn btn--secondary" onClick={async () => { const r = await checkForUpdate(__APP_VERSION__, 'web'); setUpd(r); if (r.state === 'available') notifyUpdate(r.release); }}>{x.checkUpdate}</button>
        <button type="button" className="btn btn--secondary" disabled={perm === 'unsupported' || perm === 'granted'} onClick={async () => setPerm(await enableNotifications())}>{perm === 'granted' ? x.notifOn : x.notifEnable}</button>
        {upd && <p className="muted" role="status">{upd.state === 'available' ? `${x.updAvailable} ${upd.release.version}` : upd.state === 'up-to-date' ? x.updCurrent : x.updError}</p>}
      </div>
    </div></div>
  );
}

export function UpdatesPage() {
  const { x } = useStrings();
  return (
    <div className="page"><div className="container">
      <Head title={x.updates} intro={x.updatesIntro} />
      <div className="grid">
        {updates.updates.map((u) => (
          <article className="card" key={u.date + u.title}>
            <p className="mono muted">{u.date}</p><h3>{u.title}</h3><p className="muted">{u.detail}</p>
            {u.link && <a href={u.link} target="_blank" rel="noreferrer noopener">→</a>}
          </article>
        ))}
      </div>
    </div></div>
  );
}

export function JourneyPage() {
  const { locale, x } = useStrings();
  return (
    <div className="page"><div className="container">
      <Head title={x.journey} intro={x.journeyIntro} />
      <ol className="list" style={{ listStyle: 'none', padding: 0, display: 'grid', gap: 'var(--space-6)' }}>
        {journey.photos.map((p, i) => (
          <li key={p.file}>
            <figure className="card" style={{ margin: 0 }}>
              <img src={p.file} alt={p.alt[locale]} loading={i === 0 ? 'eager' : 'lazy'} style={{ display: 'block', width: '100%', maxWidth: 640, height: 'auto', margin: '0 auto', borderRadius: 'var(--radius-md)' }} />
              <figcaption className="mono muted" style={{ textAlign: 'center', marginTop: 'var(--space-3)' }}>{i + 1}. {p.stage[locale]}</figcaption>
            </figure>
          </li>
        ))}
      </ol>
    </div></div>
  );
}
