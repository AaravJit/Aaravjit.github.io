import Link from 'next/link';
import { projects } from '../data/projects';
import { bulletsFor, resumeProjects, type ResumeVariant } from '../data/resume';

const projectLink = (slug: string) => projects.find((p) => p.slug === slug)?.caseStudy ?? `/work/#${slug}`;

/**
 * One role's skills, projects and matching PDF, built only from the résumé data so the page can't
 * drift from the download. Used on the recruiter page and in the home page's role views.
 */
export default function RoleQualifications({ variant, withProjects = false }: { variant: ResumeVariant; withProjects?: boolean }) {
  return (
    <div className="role">
      <dl className="rows">
        {variant.skills.map((skill) => <div key={skill.label}><dt>{skill.label}</dt><dd>{skill.items}</dd></div>)}
        {withProjects && variant.handsOn && <div><dt>Personal hands-on IT</dt><dd>{variant.handsOn.join(' ')}</dd></div>}
        {withProjects && variant.projects.map((slug) => {
          const project = resumeProjects[slug];
          return <div key={slug}><dt><Link href={projectLink(slug)}>{project.name.split(':')[0]}</Link></dt><dd>{bulletsFor(variant, slug)[0]}</dd></div>;
        })}
      </dl>
      <p className="role-links">
        <a href={`/resume/${variant.file}`} download>{variant.label} résumé (PDF)</a>
        {withProjects
          ? <Link href={`/resume/${variant.id}/`}>Read it in the browser</Link>
          : <Link href={`/recruiters/#role-${variant.id}`}>Projects and details for this role</Link>}
        {withProjects && <Link href={`/?focus=${variant.focus}`}>See the portfolio for this role</Link>}
      </p>
    </div>
  );
}
