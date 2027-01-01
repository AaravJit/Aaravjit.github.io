import Link from 'next/link';
import ProjectRow from '../../components/ProjectRow';
import { PageHead } from '../../components/ui';
import { domains, projects, type Domain } from '../../data/projects';
import { pageMeta } from '../../lib/meta';

export const metadata = pageMeta({
  title: 'Work',
  description: 'Every project by Aarav Jit, with what it does, the evidence behind it, his role, current status and main limitation.',
  path: '/work/',
});

const studies = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight'][projects.filter((p) => p.caseStudy).length];

export default function WorkPage() {
  return (
    <>
      <PageHead title="Projects">
        What each one does, what I did, how far along it is and what’s still missing. {studies} have full case studies.
      </PageHead>
      <div className="wrap page-end">
        <nav aria-label="Projects by area" className="domains">
          {(Object.keys(domains) as Domain[]).map((domain) => (
            <section key={domain} id={`domain-${domain}`} aria-labelledby={`h-${domain}`}>
              <h2 id={`h-${domain}`}>{domains[domain].title}</h2>
              <ul>{projects.filter((p) => p.domains.includes(domain)).map((p) => <li key={p.slug}><Link href={`#${p.slug}`}>{p.name.replace(' (contributions)', '')}</Link></li>)}</ul>
            </section>
          ))}
        </nav>
        <div className="project-list">{projects.map((project) => <ProjectRow key={project.slug} project={project} />)}</div>
        <p className="muted small page-note">Not shown: private repositories and small experiments that aren’t substantial enough to judge.</p>
      </div>
    </>
  );
}
