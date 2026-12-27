import Link from 'next/link';
import { PageHead } from '../../components/ui';
import { notes } from '../../data/notes';
import { formatPartialDate, parsePartialDate } from '../../lib/time/dates';
import { pageMeta } from '../../lib/meta';

export const metadata = pageMeta({
  title: 'Engineering notes',
  description: 'Technical write-ups by Aarav Jit built from his own projects: location privacy, validating model output, parsing tool output, and retry behavior.',
  path: '/notes/',
});

export default function NotesPage() {
  return (
    <>
      <PageHead title="Engineering notes">
        Problems from my own projects, written up with the code and documentation they came from.
      </PageHead>
      <div className="wrap page-end">
        <ul className="note-list">
          {notes.map((note) => (
            <li key={note.slug}>
              <Link href={`/notes/${note.slug}/`}>
                <time className="when" dateTime={note.published ?? note.written}>{formatPartialDate(parsePartialDate(note.published ?? note.written), 'short')}</time>
                <div>
                  <h2>{note.title}</h2>
                  <p>{note.summary}</p>
                  <p className="small muted">{note.topics.join(', ')}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
