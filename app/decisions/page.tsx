import Link from 'next/link';
import { Code, PageHead } from '../../components/ui';
import { decisions } from '../../data/decisions';
import { pageMeta } from '../../lib/meta';

export const metadata = pageMeta({
  title: 'Architecture decisions',
  description: 'Architecture decision records from Aarav Jit’s projects: context, options, decision, tradeoffs and result, with source excerpts.',
  path: '/decisions/',
});

export default function DecisionsPage() {
  return (
    <>
      <PageHead title="Architecture decisions">
        Choices I made in real repositories: the options, what each one cost, and how it turned out. Where a decision was wrong, the record says so.
      </PageHead>
      <div className="wrap page-end">
        <nav aria-label="Decisions on this page">
          <ol className="toc-list">
            {decisions.map((d) => <li key={d.id}><a href={`#${d.id}`}>{d.title}</a></li>)}
          </ol>
        </nav>
        {decisions.map((d, index) => (
          <article className="adr" id={d.id} key={d.id} aria-labelledby={`${d.id}-title`}>
            <div className="adr-head">
              Decision {index + 1}, <Link href={d.projectHref}>{d.project}</Link>
            </div>
            <h2 id={`${d.id}-title`}>{d.title}</h2>
            <div className="adr-flow">
              <div><h3>Context</h3><p>{d.context}</p></div>
              <div><h3>Options</h3><ul>{d.options.map((o) => <li key={o}>{o}</li>)}</ul></div>
              <div><h3>Decision</h3><p>{d.decision}</p></div>
              <div><h3>Tradeoffs</h3><p>{d.tradeoffs}</p></div>
              <div><h3>Result</h3><p>{d.result}</p></div>
            </div>
            {d.revisit && <p className="callout callout-warn"><strong>Would revisit:</strong> {d.revisit}</p>}
            {d.excerpt && <Code code={d.excerpt.code} file={d.excerpt.file} href={d.excerpt.href} />}
          </article>
        ))}
      </div>
    </>
  );
}
