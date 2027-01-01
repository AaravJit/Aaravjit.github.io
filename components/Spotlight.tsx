import Link from 'next/link';
import type { Project } from '../data/projects';
import ProjectVisual from './ProjectVisual';
import { external, Status } from './ui';

/** The lead project on the home page: its diagram at full width, then the brief beside what was and wasn't verified. */
export default function Spotlight({ project }: { project: Project }) {
  const brief = project.brief!;
  return (
    <article className="spotlight" aria-labelledby="spotlight-title">
      <header>
        <p className="feature-kicker">Featured project</p>
        <h2 id="spotlight-title"><Link href={project.caseStudy!}>{project.name}</Link></h2>
        <p className="lede">{project.summary}</p>
        <div className="actions">
          <Link className="btn btn-primary" href={project.caseStudy!}>Read the case study</Link>
          <a className="btn" href={project.repository} {...external}>GitHub repository ↗</a>
          <Status stage={project.stage} text={project.statusLine} />
        </div>
      </header>
      <ProjectVisual project={project} />
      <div className="spotlight-body">
        <dl className="brief">
          <div><dt>Problem</dt><dd>{brief.problem}</dd></div>
          <div><dt>My part</dt><dd>{brief.contribution}</dd></div>
          <div><dt>Solution</dt><dd>{brief.solution}</dd></div>
          <div className="brief-result"><dt>Result</dt><dd>{brief.result}</dd></div>
        </dl>
        <div>
          <h3>Checked on the real cooler</h3>
          <ul className="checklist">{project.verified!.map((item) => <li key={item}>{item}</li>)}</ul>
          <h3>Not verified yet</h3>
          <ul className="checklist todo">{project.unverified!.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
      </div>
      <p className="feature-stack">{project.stack.join(', ')}. Unofficial: not affiliated with or endorsed by ASRock.</p>
    </article>
  );
}
