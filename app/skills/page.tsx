import Link from 'next/link';
import SkillsExplorer from '../../components/SkillsExplorer';
import { external, PageHead } from '../../components/ui';
import { basisLabels, cases, desktop, practice } from '../../data/practice';
import { levelLabels, roadmap, type Level } from '../../data/skills';
import { pageMeta } from '../../lib/meta';

export const metadata = pageMeta({
  title: 'Skills',
  description: 'Aarav Jit’s practical IT experience and technical skills, each linked to the project, file, coursework or job that shows it, with a separate learning roadmap.',
  path: '/skills/',
});

export default function SkillsPage() {
  return (
    <>
      <PageHead title="Skills, with the evidence attached.">
        Each skill says how I know it and links to where you can check. What I haven’t done yet is on the roadmap at the end.
      </PageHead>
      <div className="wrap page-end">
        <section aria-labelledby="practice" className="split skills-section">
          <div className="section-head">
            <h2 id="practice">Practical IT experience</h2>
            <p>Personal hands-on work, projects, coursework and retail. None of it is professional IT employment.</p>
            <p className="small"><b>My desktop:</b> {desktop.join(', ')}.</p>
          </div>
          <dl className="rows">
            {practice.map((item) => (
              <div key={item.area}>
                <dt>{item.area}<span>{basisLabels[item.basis]}</span></dt>
                <dd>{item.detail}{item.link && <> {item.link.href.startsWith('http') ? <a href={item.link.href} {...external}>{item.link.label} ↗</a> : <Link href={item.link.href}>{item.link.label}</Link>}</>}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="cases" className="skills-section">
          <div className="section-head"><h2 id="cases">Problems I traced and fixed</h2></div>
          <div className="cases">
            {cases.map((c) => (
              <article key={c.title}>
                <h3>{c.title}</h3>
                <dl>
                  <div><dt>Symptom</dt><dd>{c.symptom}</dd></div>
                  <div><dt>Cause</dt><dd>{c.cause}</dd></div>
                  <div><dt>Fix</dt><dd>{c.fix}</dd></div>
                </dl>
                <Link className="text-link" href={c.link.href}>{c.link.label}</Link>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="all-skills" className="skills-section">
          <div className="section-head">
            <h2 id="all-skills">All technical skills</h2>
          </div>
          <dl className="rows levels">
            {(Object.keys(levelLabels) as Level[]).map((level) => <div key={level}><dt>{levelLabels[level].label}</dt><dd>{levelLabels[level].description}</dd></div>)}
          </dl>
          <SkillsExplorer />
        </section>

        <section id="roadmap" aria-labelledby="roadmap-title" className="split skills-section">
          <div className="section-head">
            <h2 id="roadmap-title">Learning roadmap</h2>
            <p>Skills that roles I want ask for and that nothing on this site shows yet.</p>
          </div>
          <dl className="rows">{roadmap.map((item) => <div key={item.name}><dt>{item.name}</dt><dd>{item.why}</dd></div>)}</dl>
        </section>
      </div>
    </>
  );
}
