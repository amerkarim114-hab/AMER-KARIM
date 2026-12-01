import { useState } from 'react';
import { useLocale } from '../../locales';
import { experiments, prompts, tools } from '../../content/ai';
import { Tabs } from '../../components/Tabs';
import { Tag } from '../../components/Tag';
import { Button } from '../../components/Button';
import { config } from '../../services/config';

export function AiLabPage() {
  const { t, locale } = useLocale();
  const [tab, setTab] = useState('chat');
  const [copied, setCopied] = useState<string | null>(null);
  const [draft, setDraft] = useState('');

  const tabs = [
    { id: 'chat', label: t('ai.tabs.chat') },
    { id: 'prompts', label: t('ai.tabs.prompts') },
    { id: 'experiments', label: t('ai.tabs.experiments') },
    { id: 'tools', label: t('ai.tabs.tools') },
  ];

  const copy = async (id: string, body: string) => {
    try {
      await navigator.clipboard.writeText(body);
      setCopied(id);
      window.setTimeout(() => setCopied(null), 1600);
    } catch {
      setCopied(null);
    }
  };

  return (
    <div className="page">
      <div className="container">
        <header className="page__head">
          <p className="eyebrow">{t('nav.ai')}</p>
          <h1>{t('ai.title')}</h1>
          <p className="muted">{t('ai.intro')}</p>
        </header>

        <Tabs tabs={tabs} active={tab} onChange={setTab} label={t('ai.title')} />

        {tab === 'chat' ? (
          <div className="chat">
            <div className="chat__log" aria-live="polite">
              <div className="chat__notice">
                <Tag tone="warn">{t('common.offlineTitle')}</Tag>
                <p>{t('ai.chatOffline')}</p>
                <p className="mono muted">AI_PROVIDER_API_KEY {config.isApiConfigured ? '· server configured, model key unset' : '· API not connected'}</p>
              </div>
            </div>
            <div className="chat__composer">
              <label className="field__label" htmlFor="chat-input">{t('ai.chatTitle')}</label>
              <textarea
                id="chat-input"
                className="field__textarea"
                placeholder={t('ai.chatPlaceholder')}
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
              />
              <div className="row" style={{ justifyContent: 'space-between' }}>
                <span className="field__hint">{draft.length} / 2000</span>
                <Button disabled>{t('ai.send')}</Button>
              </div>
            </div>
          </div>
        ) : null}

        {tab === 'prompts' ? (
          <div className="grid grid--2">
            {prompts.map((prompt) => (
              <article key={prompt.id} className="card">
                <div className="row">
                  <h3>{locale === 'ar' ? prompt.titleAr : prompt.titleEn}</h3>
                </div>
                <p className="prompt-body mono">{prompt.body}</p>
                <div className="row" style={{ justifyContent: 'space-between' }}>
                  <div className="row">
                    {prompt.tags.map((tag) => (
                      <span key={tag} className="chip">{tag}</span>
                    ))}
                  </div>
                  <Button variant="secondary" size="sm" onClick={() => void copy(prompt.id, prompt.body)}>
                    {copied === prompt.id ? t('ai.copied') : t('ai.promptCopy')}
                  </Button>
                </div>
              </article>
            ))}
          </div>
        ) : null}

        {tab === 'experiments' ? (
          <div className="stack">
            {experiments.map((experiment) => (
              <article key={experiment.id} className="card experiment">
                <div className="row">
                  <Tag tone={experiment.status === 'done' ? 'ok' : experiment.status === 'running' ? 'warn' : 'neutral'}>
                    {t(`ai.status.${experiment.status}`)}
                  </Tag>
                  <h3>{locale === 'ar' ? experiment.titleAr : experiment.titleEn}</h3>
                </div>
                <p className="muted">{experiment.goal}</p>
              </article>
            ))}
          </div>
        ) : null}

        {tab === 'tools' ? (
          <div className="grid grid--3">
            {tools.map((tool) => (
              <a key={tool.name} className="card card--hover" href={tool.url} target="_blank" rel="noreferrer">
                <Tag tone="neutral">{tool.kind}</Tag>
                <h3>{tool.name}</h3>
                <p className="muted">{tool.what}</p>
              </a>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}
