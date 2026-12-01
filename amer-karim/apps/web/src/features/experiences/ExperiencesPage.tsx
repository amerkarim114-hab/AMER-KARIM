import { useState } from 'react';
import { useLocale } from '../../locales';
import { Tabs } from '../../components/Tabs';
import { LazyScene } from './LazyScene';

export function ExperiencesPage() {
  const { t } = useLocale();
  const [scene, setScene] = useState<'orbit' | 'lattice' | 'field'>('orbit');

  const tabs = [
    { id: 'orbit', label: t('experiences.sceneOrbit') },
    { id: 'lattice', label: t('experiences.sceneLattice') },
    { id: 'field', label: t('experiences.sceneField') },
  ];

  const body =
    scene === 'orbit' ? t('experiences.sceneOrbitBody') : scene === 'lattice' ? t('experiences.sceneLatticeBody') : t('experiences.sceneFieldBody');

  return (
    <div className="page">
      <div className="container">
        <header className="page__head">
          <p className="eyebrow">{t('nav.experiences')}</p>
          <h1>{t('experiences.title')}</h1>
          <p className="muted">{t('experiences.intro')}</p>
        </header>

        <Tabs tabs={tabs} active={scene} onChange={(id) => setScene(id as 'orbit' | 'lattice' | 'field')} label={t('experiences.title')} />

        <div className="scene-stage">
          <LazyScene key={scene} variant={scene} />
        </div>
        <p className="muted scene-body">{body}</p>
      </div>
    </div>
  );
}
