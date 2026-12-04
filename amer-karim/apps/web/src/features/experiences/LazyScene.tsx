import { Suspense, lazy, useEffect, useState } from 'react';
import { useLocale } from '../../locales';

const Scene = lazy(() => import('./Scenes'));

function hasWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(window.WebGLRenderingContext && (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')));
  } catch {
    return false;
  }
}

interface Props {
  variant: 'orbit' | 'lattice' | 'field';
  compact?: boolean;
}

export function LazyScene({ variant, compact = false }: Props) {
  const { t } = useLocale();
  const [webgl, setWebgl] = useState<boolean | null>(null);

  useEffect(() => {
    setWebgl(hasWebGL());
  }, []);

  if (webgl === false) {
    return (
      <div className="state scene-fallback">
        <h3>{t(`experiences.scene${variant.charAt(0).toUpperCase()}${variant.slice(1)}`)}</h3>
        <p>{t('experiences.fallback')}</p>
      </div>
    );
  }

  return (
    <div className={compact ? 'scene scene--compact' : 'scene'}>
      <Suspense fallback={<div className="state"><p>{t('experiences.loading')}</p></div>}>
        {webgl ? <Scene variant={variant} /> : null}
      </Suspense>
      <p className="scene__hint mono">{t('experiences.controls')}</p>
    </div>
  );
}
