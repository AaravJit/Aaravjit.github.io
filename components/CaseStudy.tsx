import Link from 'next/link';
import type { ReactNode } from 'react';
import type { Project } from '../data/projects';
import { projects } from '../data/projects';
import SectionNav from './SectionNav';
import { LiveRange } from './time/Live';
import { external, Status } from './ui';

export interface CaseSection { id: string; label: string; title: string; body: ReactNode }

/** Shared case-study layout: a four-part summary up top, then the detail with a section menu. */
export default function CaseStudy({ project, lede, sections }: { project: Project; lede: ReactNode; sections: readonly CaseSection[] }) {
  const studies = projects.filter((p) => p.caseStudy);
  const next = studies[(studies.findIndex((p) => p.slug === project.slug) + 1) % studies.length];
  const brief = project.brief!;
  const toc = sections.map(({ id, label }) => ({ id, label }));
  return (
    <article>
      <header className="page-head case-head wrap">
        <Link className="back-link" href="/work/">← All work</Link>
        <h1>{project.name}</h1>
        <p className="lede">{lede}</p>
        <div className="actions">
          {project.repository && <a className="btn btn-primary" href={project.repository} {...external}>GitHub repository ↗</a>}
          {project.live && <a className="btn btn-primary" href={project.live} {...external}>Open live app ↗</a>}
          <Status stage={project.stage} text={project.statusLine} />
        </div>
        {project.repositoryVisibility === 'private' && <p className="small muted">The repository is private. I’m glad to walk through it in an interview.</p>}
        <dl className="case-brief" aria-label="Summary">
          <div><dt>Problem</dt><dd>{brief.problem}</dd></div>
          <div><dt>My part</dt><dd>{brief.contribution}</dd></div>
          <div><dt>Solution</dt><dd>{brief.solution}</dd></div>
          <div><dt>Result</dt><dd>{brief.result}</dd></div>
        </dl>
      </header>
      <div className="wrap case-layout">
        <aside className="case-aside">
          <SectionNav sections={toc} />
          <dl className="case-facts" aria-label="Project facts">
            <div><dt>Dates</dt><dd><LiveRange record={project.period} /></dd></div>
            <div><dt>Built with</dt><dd>{project.stack.join(', ')}</dd></div>
            <div><dt>Code</dt><dd>{project.authorship} <Link href="/about/#how-i-build">How I build</Link></dd></div>
          </dl>
        </aside>
        <div className="case-main">
          {sections.map((section) => (
            <section className="case-section" key={section.id} id={section.id} aria-labelledby={`${section.id}-h`}>
              <h2 id={`${section.id}-h`}>{section.title}</h2>
              <div className="prose">{section.body}</div>
            </section>
          ))}
          <nav className="next-study" aria-label="Next case study">
            <span>Next case study</span>
            <Link href={next.caseStudy!}>{next.name}</Link>
            <span>{next.kicker}</span>
          </nav>
        </div>
      </div>
    </article>
  );
}
