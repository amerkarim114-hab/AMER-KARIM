import type { ReactNode } from 'react';

export function EmptyState({ title, body, action }: { title: string; body?: string; action?: ReactNode }) {
  return (
    <div className="state">
      <h3>{title}</h3>
      {body ? <p>{body}</p> : null}
      {action ? <div className="state__actions">{action}</div> : null}
    </div>
  );
}

export function ErrorState({ title, body, action }: { title: string; body?: string; action?: ReactNode }) {
  return (
    <div className="state state--error" role="alert">
      <h3>{title}</h3>
      {body ? <p>{body}</p> : null}
      {action ? <div className="state__actions">{action}</div> : null}
    </div>
  );
}

export function Skeleton({ height = 120, radius }: { height?: number; radius?: number }) {
  return <div className="skeleton" style={{ height, borderRadius: radius }} aria-hidden="true" />;
}

export function SkeletonList({ count = 3 }: { count?: number }) {
  return (
    <div className="stack" aria-hidden="true">
      {Array.from({ length: count }).map((_, index) => (
        <Skeleton key={index} height={96} />
      ))}
    </div>
  );
}
