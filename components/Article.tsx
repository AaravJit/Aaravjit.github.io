import Link from 'next/link';
import type { ReactNode } from 'react';
import { notes } from '../data/notes';
import { formatPartialDate, parsePartialDate } from '../lib/time/dates';
import { RelativeTime } from './time/Live';
import { external } from './ui';

export default function Article({ slug, children }: { slug: string; children: ReactNode }) {
  const note = notes.find((n) => n.slug === slug)!;
  return (
    <article>
      <header className="page-head wrap wrap-narrow">
        <Link className="back-link" href="/notes/">← Engineering notes</Link>
        <h1>{note.title}</h1>
        <p className="lede">{note.summary}</p>
        <p className="article-meta">
          <span>Aarav Jit</span>
          <span>{note.topics.join(', ')}</span>
          {note.published
            ? <span>Published <RelativeTime iso={`${note.published}T12:00:00-08:00`} /></span>
            : <span>Written <time dateTime={note.written}>{formatPartialDate(parsePartialDate(note.written), 'long')}</time></span>}
        </p>
      </header>
      <div className="wrap wrap-narrow page-end">
        <div className="prose">{children}</div>
        <aside className="callout sources" aria-label="Sources">
          <strong>Sources.</strong>{' '}
          {note.sources.map((source, i) => (
            <span key={source.label}>{i > 0 && '; '}{source.href ? <a href={source.href} {...external}>{source.label}</a> : source.label}</span>
          ))}
          . Prose drafted with an AI assistant from these sources and reviewed by me.
        </aside>
      </div>
    </article>
  );
}
