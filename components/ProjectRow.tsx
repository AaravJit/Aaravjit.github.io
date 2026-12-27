import Link from 'next/link';
import type { Project } from '../data/projects';
import ProjectVisual from './ProjectVisual';
import { LiveRange } from './time/Live';
import { external, Status } from './ui';

/** One project on /work/: the brief facts, the evidence and the main limitation. */
export default function ProjectRow({ project }: { project: Project }) {
  const title = project.caseStudy ? <Link href={project.caseStudy}>{project.name}</Link> : project.name;
  const visual = project.shots?.length || project.slug === 'roadping';
  return (
    <article className={visual ? 'project' : 'project project-plain'} id={project.slug} aria-labelledby={`${project.slug}-title`}>
      <header className="project-head">
        <h2 id={`${project.slug}-title`}>{title}</h2>
        <p className="feature-kicker">{project.kicker}</p>
        <Status stage={project.stage} text={project.statusLine} />
        <p className="project-links">
          {project.caseStudy && <Link href={project.caseStudy} aria-label={`${project.name} case study`}>Case study</Link>}
          {project.repository && <a href={project.repository} aria-label={`${project.name} source on GitHub`} {...external}>Source ↗</a>}
          {project.live && <a href={project.live} aria-label={`${project.name} live site`} {...external}>Live site ↗</a>}
        </p>
      </header>
      <div className="project-body">
        <p className="summary">{project.summary}</p>
        {visual ? <ProjectVisual project={project} /> : null}
        <ul className="points" aria-label="Evidence">{project.evidence.map((item) => <li key={item}>{item}</li>)}</ul>
        <dl className="rows">
          <div><dt>My role</dt><dd>{project.role}</dd></div>
          <div><dt>Main limitation</dt><dd>{project.limitation}</dd></div>
          <div><dt>Code</dt><dd>{project.authorship}{project.repositoryVisibility === 'private' ? ' The repository is private; I can walk through it in an interview.' : ''}</dd></div>
          <div><dt>Built with</dt><dd>{project.stack.join(', ')}</dd></div>
          <div><dt>Dates</dt><dd><LiveRange record={project.period} /></dd></div>
        </dl>
      </div>
    </article>
  );
}
