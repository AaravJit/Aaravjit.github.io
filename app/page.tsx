import Link from 'next/link';
import ActivityFeed from '../components/ActivityFeed';
import Evidence from '../components/Evidence';
import FocusOrderedList from '../components/focus/FocusOrderedList';
import FocusSelector from '../components/focus/FocusSelector';
import Fv from '../components/focus/Fv';
import LabPreview from '../components/LabPreview';
import ProjectFeature from '../components/ProjectFeature';
import Spotlight from '../components/Spotlight';
import { ShotImage } from '../components/ProjectVisual';
import RoleQualifications from '../components/RoleQualifications';
import { LiveRange } from '../components/time/Live';
import { Code, external, SectionHead } from '../components/ui';
import { decisions } from '../data/decisions';
import { notes } from '../data/notes';
import { basisLabels, practice } from '../data/practice';
import { buildDisclosure, profile } from '../data/profile';
import { featuredProjects, projectBySlug, projects, spotlightSlug } from '../data/projects';
import { generalEvidence, recruiterRoleOrder, resumeVariants } from '../data/resume';
import { education, employment } from '../data/timeline';
import { pageMeta } from '../lib/meta';

export const metadata = pageMeta({
  title: 'Aarav Jit | IT support, systems, security and software',
  description: 'Cybersecurity student in Sacramento seeking a first role in IT support, systems, security or software. Linux tooling, tested access control and documented troubleshooting.',
  path: '/',
});

const terminal = { src: 'hyprland-terminal', alt: 'Terminal on Aarav’s desktop showing an earlier setup: Arch Linux, Hyprland, an AMD Ryzen 5 5600X, an NVIDIA GeForce RTX 4060 and 32 GB of memory' } as const;

const bands = decisions.find((d) => d.excerpt?.code.includes('distance_band_for'))!;

/** First sentence large, the rest as body text. */
const splitPitch = (pitch: string) => {
  const end = pitch.indexOf('. ') + 1;
  return [pitch.slice(0, end), pitch.slice(end + 1)];
};

const TerminalShot = () => (
  <figure className="visual hero-visual">
    <div className="screen terminal"><ShotImage shot={terminal} eager sizes="(max-width: 960px) calc(100vw - 32px), 620px" /></div>
    <figcaption>My earlier Arch Linux desktop, set up with <Link href="/projects/aarav-hyprland/">my installer</Link>. I now run Fedora Linux.</figcaption>
  </figure>
);

export default function Home() {
  const inFeed = projects.filter((p) => p.brief && p.caseStudy && p.slug !== spotlightSlug);
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <h1 id="hero-title">{profile.name}</h1>
            <Fv view="general">
              <p className="hero-role">{profile.headline}</p>
              <p className="hero-intro">{profile.intro}</p>
            </Fv>
            {resumeVariants.map((v) => {
              const [lead, rest] = splitPitch(v.pitch);
              return <Fv key={v.id} view={v.focus}><p className="hero-role">{lead}</p><p className="hero-intro">{rest}</p></Fv>;
            })}
            <div className="actions">
              <Fv view="general" as="span"><a className="btn btn-primary" href="/resume/aarav-jit-resume.pdf" download>Download résumé</a></Fv>
              {resumeVariants.map((v) => <Fv key={v.id} view={v.focus} as="span"><a className="btn btn-primary" href={`/resume/${v.file}`} download>Download {v.short} résumé</a></Fv>)}
              <Link className="btn" href="/recruiters/">Recruiter summary</Link>
            </div>
            <p className="hero-contact">
              <a href={profile.linkedin} {...external}>LinkedIn ↗</a>
              <a href={profile.github} {...external}>GitHub ↗</a>
              <span>{profile.location}</span>
            </p>
          </div>
          <div className="hero-side">
            {(['general', 'it', 'systems'] as const).map((view) => <Fv key={view} view={view}><TerminalShot /></Fv>)}
            <Fv view="software">
              <figure className="visual">
                <div className="screen"><ShotImage shot={{ src: 'pathway-job-fit', alt: 'Pathway job-fit page with a resume upload area and a job posting text box' }} sizes="(max-width: 900px) calc(100vw - 32px), 620px" /></div>
                <figcaption>The job-fit page of <Link href="/projects/pathway/">Pathway</Link>, my resume-tailoring app.</figcaption>
              </figure>
            </Fv>
            <Fv view="security">
              <figure className="hero-code">
                <Code code={bands.excerpt!.code} file="RoadPing migration 012" href={bands.excerpt!.href} />
                <figcaption>Nearby drivers get one of four bands instead of a distance. <Link href={`/decisions/#${bands.id}`}>Why</Link></figcaption>
              </figure>
            </Fv>
          </div>
        </div>
        <div className="wrap">
          <FocusSelector />
          <Fv view="general"><Evidence items={generalEvidence} label="Evidence at a glance" /></Fv>
          {resumeVariants.map((v) => <Fv key={v.id} view={v.focus}><Evidence items={v.evidence} label={`Evidence for ${v.label}`} /></Fv>)}
        </div>
      </section>

      {resumeVariants.map((v) => (
        <Fv key={v.id} view={v.focus}>
          <section className="section" aria-labelledby={`focus-${v.focus}-title`}>
            <div className="wrap split">
              <SectionHead title={`Skills for ${v.label.toLowerCase().replace(/^it /, 'IT ')}`} id={`focus-${v.focus}-title`}>
                Taken from the matching résumé. The history is the same in every view; only the emphasis changes.
              </SectionHead>
              <RoleQualifications variant={v} />
            </div>
          </section>
        </Fv>
      ))}

      <section className="section" aria-labelledby="spotlight-title">
        <div className="wrap"><Spotlight project={projectBySlug(spotlightSlug)} /></div>
      </section>

      <section className="section" aria-labelledby="work-title">
        <div className="wrap">
          <SectionHead title="More selected projects" id="work-title" link={{ href: '/work/', label: `All ${projects.length} projects` }}>
            {buildDisclosure.short} <Link href="/about/#how-i-build">How I build</Link>
          </SectionHead>
          <FocusOrderedList
            className="features"
            general={featuredProjects.filter((p) => p.slug !== spotlightSlug).map((p) => p.slug)}
            items={Object.fromEntries(inFeed.map((p) => [p.slug, <ProjectFeature key={p.slug} project={p} />]))}
          />
        </div>
      </section>

      <section className="section" aria-labelledby="practice-title">
        <div className="wrap split">
          <SectionHead title="Practical IT skills" id="practice-title" link={{ href: '/skills/', label: 'All skills, with evidence' }}>
            I’m looking for my first professional technology role. This is what I can already do, and where each skill comes from.
          </SectionHead>
          <dl className="rows">
            {practice.map((item) => (
              <div key={item.area}>
                <dt>{item.area}<span>{basisLabels[item.basis]}</span></dt>
                <dd>{item.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section" aria-labelledby="timeline-title">
        <div className="wrap split">
          <SectionHead title="Experience and education" id="timeline-title" link={{ href: '/timeline/', label: 'Full timeline' }}>
            Retail operations taught me to stay accurate under time pressure, explain problems plainly and escalate early.
          </SectionHead>
          <dl className="rows">
            {[...employment, ...education].map((record) => (
              <div key={record.id}>
                <dt>{record.organization}<span>{record.start ? <LiveRange record={record} /> : record.startLabel}</span></dt>
                <dd><b>{record.title}</b><br />{record.summary}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section" aria-labelledby="lab-title">
        <div className="wrap">
          <SectionHead title="Engineering Lab and writing" id="lab-title" link={{ href: '/lab/', label: 'Open the Lab' }}>
            Small experiments that run, and notes on problems from my own projects.
          </SectionHead>
          <div className="lab-grid">
            <div>
              <LabPreview />
              <h3 className="lab-name"><Link href="/lab/scheduler/">Job-queue simulator</Link></h3>
              <p>Change the worker count, scheduling order, failure rate and retry backoff, and see what happens to latency and dead letters. It models the fix for a race condition in one of my prototypes, with unit tests.</p>
            </div>
            <div>
              <ul className="writing">
                {notes.map((note) => <li key={note.slug}><Link href={`/notes/${note.slug}/`}>{note.title}</Link><span>{note.topics.join(', ')}</span></li>)}
                <li><Link href="/decisions/">{decisions.length} architecture decision records</Link><span>Context, options, tradeoffs and result</span></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="activity-title">
        <div className="wrap split">
          <SectionHead title="Recent engineering work on GitHub" id="activity-title">
            The projects on this site, by last push. Times come from GitHub’s API when you load the page.
          </SectionHead>
          <div><ActivityFeed user={profile.githubUser} /></div>
        </div>
      </section>

      <section className="section contact" aria-labelledby="contact-title">
        <div className="wrap split">
          <div className="section-head">
            <h2 id="contact-title">Hiring for an entry-level role?</h2>
            <p>{profile.availability}</p>
            <div className="actions">
              <a className="btn btn-primary" href={profile.linkedin} {...external}>Message me on LinkedIn ↗</a>
              <Link className="btn" href="/recruiters/">Recruiter summary</Link>
            </div>
          </div>
          <ul className="downloads" aria-label="Résumés by role">
            {recruiterRoleOrder.map((id) => resumeVariants.find((v) => v.id === id)!).map((v) => (
              <li key={v.id}><a href={`/resume/${v.file}`} download><b>{v.label}</b><span>Résumé, PDF</span></a></li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
