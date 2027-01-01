import Link from 'next/link';
import type { Project } from '../data/projects';
import ProjectVisual from './ProjectVisual';
import { external, Status } from './ui';

/** A featured project on the home page: picture first, then the four-line brief. */
export default function ProjectFeature({ project }: { project: Project }) {
  const brief = project.brief!;
  return (
    <article className="feature" aria-labelledby={`feature-${project.slug}`}>
      <ProjectVisual project={project} />
      <div className="feature-copy">
        <h3 id={`feature-${project.slug}`}><Link href={project.caseStudy!}>{project.name}</Link></h3>
        <p className="feature-kicker">{project.kicker}</p>
        <dl className="brief">
          <div><dt>Problem</dt><dd>{brief.problem}</dd></div>
          <div><dt>My part</dt><dd>{brief.contribution}</dd></div>
          <div><dt>Solution</dt><dd>{brief.solution}</dd></div>
          <div className="brief-result"><dt>Result</dt><dd>{brief.result}</dd></div>
        </dl>
        <p className="feature-stack">{project.stack.join(', ')}</p>
        <p className="feature-foot">
          <Status stage={project.stage} text={project.statusLine} />
          <span className="feature-links">
            <Link href={project.caseStudy!} aria-label={`${project.name} case study`}>Case study</Link>
            {project.repository && <a href={project.repository} aria-label={`${project.name} source on GitHub`} {...external}>Source ↗</a>}
            {project.live && <a href={project.live} aria-label={`${project.name} live site`} {...external}>Live site ↗</a>}
          </span>
        </p>
      </div>
    </article>
  );
}
