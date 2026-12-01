import clsx from 'clsx';
import type { ReactNode } from 'react';

export function Tag({ children, tone = 'accent' }: { children: ReactNode; tone?: 'accent' | 'neutral' | 'ok' | 'warn' }) {
  return <span className={clsx('tag', tone === 'neutral' && 'tag--neutral', tone === 'ok' && 'tag--ok', tone === 'warn' && 'tag--warn')}>{children}</span>;
}
