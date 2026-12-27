import Link from 'next/link';
import type { ReactNode } from 'react';
import { highlight } from '../lib/highlight';
import { stageLabels, type Stage } from '../data/projects';

export const external = { target: '_blank', rel: 'noopener noreferrer' } as const;

export function Status({ stage, text }: { stage: Stage; text?: string }) {
  return <span className={`status status-${stage}`}>{text ?? stageLabels[stage]}</span>;
}

export function SectionHead({ title, children, id, link }: { link?: { href: string; label: string }; title: ReactNode; children?: ReactNode; id?: string }) {
  return (
    <div className="section-head">
      <h2 id={id}>{title}</h2>
      {children && <p>{children}</p>}
      {link && <Link className="text-link" href={link.href}>{link.label}</Link>}
    </div>
  );
}

export function PageHead({ title, children, back }: { title: ReactNode; children?: ReactNode; back?: { href: string; label: string } }) {
  return (
    <header className="page-head wrap">
      {back && <Link className="back-link" href={back.href}>← {back.label}</Link>}
      <h1>{title}</h1>
      {children && <div className="lede">{children}</div>}
    </header>
  );
}

export function Code({ code, file, href, tone }: { code: string; file?: string; href?: string; tone?: 'before' | 'after' }) {
  return (
    <figure className={tone ? `code code-${tone}` : 'code'}>
      {(file || href) && (
        <figcaption className="code-bar">
          <span>{tone && <b>{tone === 'before' ? 'Before' : 'After'}</b>}{file}</span>
          {href && <a href={href} {...external}>View source ↗</a>}
        </figcaption>
      )}
      <pre tabIndex={0}><code>{highlight(code).map((token, index) => token.kind ? <span key={index} className={`tok-${token.kind}`}>{token.text}</span> : token.text)}</code></pre>
    </figure>
  );
}

export function Story({ steps }: { steps: readonly (readonly [string, ReactNode])[] }) {
  return <dl className="story">{steps.map(([term, text]) => <div key={term}><dt>{term}</dt><dd>{text}</dd></div>)}</dl>;
}
