import type { ReactNode } from 'react';

interface Props {
  eyebrow?: string;
  title: string;
  body?: string;
  action?: ReactNode;
}

export function SectionHeader({ eyebrow, title, body, action }: Props) {
  return (
    <div className="section-head">
      <div>
        {eyebrow ? <p className="section-head__eyebrow">{eyebrow}</p> : null}
        <h2>{title}</h2>
        {body ? <p>{body}</p> : null}
      </div>
      {action}
    </div>
  );
}
