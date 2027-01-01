import Link from 'next/link';
import PrintButton from '../../components/PrintButton';
import RoleDetails from '../../components/RoleDetails';
import RoleQualifications from '../../components/RoleQualifications';
import { LiveRange } from '../../components/time/Live';
import { external } from '../../components/ui';
import { buildDisclosure, profile } from '../../data/profile';
import { featuredProjects } from '../../data/projects';
import { recruiterRoleOrder, resumeVariants } from '../../data/resume';
import { education, employment } from '../../data/timeline';
import { pageMeta } from '../../lib/meta';

export const metadata = pageMeta({
  title: 'Recruiter summary',
  description: 'Aarav Jit in one page: entry-level IT support, systems, security and software candidate. Skills, project evidence, work history, education and résumés by role.',
  path: '/recruiters/',
});

const roles = recruiterRoleOrder.map((id) => resumeVariants.find((v) => v.id === id)!);

const skills: readonly [string, string][] = [
  ['Support', 'Personal hands-on work: Fedora and Arch Linux, Windows 10/11, PC assembly and upgrades, UEFI and Secure Boot, AMD graphics drivers, fstab and NTFS storage'],
  ['Systems', 'Bash, Python, systemd services, udev, USB device support, logs, backup and restore, GitHub Actions'],
  ['Networking', 'TCP/IP, IPv4 addressing, DNS, DHCP and ICMP fundamentals'],
  ['Security', 'Postgres row-level security, access-control testing, location-privacy threat modeling, USB protocol reverse engineering'],
  ['Software', 'TypeScript, React, Next.js, SQL, Supabase; built with AI coding agents'],
  ['Working with people', 'Two-plus years of customer-facing retail: clear explanations, accuracy under time pressure, early escalation'],
];

export default function RecruitersPage() {
  return (
    <div className="wrap recruiter">
      <header className="recruiter-head">
        <div>
          <h1>{profile.name}</h1>
          <p className="hero-role">Entry-level candidate for IT support, systems, security and software roles.</p>
          <p className="recruiter-summary">
            Cybersecurity and Information Assurance student at American River College in Sacramento. I troubleshoot Windows, Linux and PC hardware, and I’ve built a Linux installer and cloud-backed apps whose access rules are tested in the database. This would be my first professional technology role, after two-plus years in high-volume retail.
          </p>
          <div className="actions no-print">
            <a className="btn btn-primary" href={profile.linkedin} {...external}>Contact on LinkedIn ↗</a>
            <a className="btn" href={profile.github} {...external}>GitHub ↗</a>
            <PrintButton />
          </div>
          <p className="print-only">{profile.url.replace('https://', '')} | {profile.linkedin.replace('https://www.', '').replace(/\/$/, '')} | {profile.github.replace('https://', '')}</p>
        </div>
        <section className="no-print" aria-labelledby="resumes">
          <h2 id="resumes">Résumés by role</h2>
          <ul className="downloads">
            {roles.map((v) => <li key={v.id}><a href={`/resume/${v.file}`} download><b>{v.label}</b><span>PDF, one page</span></a></li>)}
          </ul>
        </section>
      </header>

      <div className="recruiter-grid">
        <section aria-labelledby="r-skills">
          <h2 id="r-skills">Skills</h2>
          <dl className="rows">{skills.map(([area, detail]) => <div key={area}><dt>{area}</dt><dd>{detail}</dd></div>)}</dl>
          <p className="small muted no-print"><Link href="/skills/">Every skill with its evidence</Link></p>
        </section>
        <section aria-labelledby="r-projects">
          <h2 id="r-projects">Strongest project evidence</h2>
          <dl className="rows">
            {featuredProjects.map((p) => <div key={p.slug}><dt><Link href={p.caseStudy!}>{p.name}</Link></dt><dd>{p.brief!.result}<span className="sub">{p.kicker}. {p.statusLine}.</span></dd></div>)}
          </dl>
          <p className="small muted">{buildDisclosure.short} <Link className="no-print" href="/about/#how-i-build">How I build</Link></p>
        </section>
        <section aria-labelledby="r-experience">
          <h2 id="r-experience">Experience</h2>
          <dl className="rows">
            {employment.map((job) => <div key={job.id}><dt>{job.organization}<span><LiveRange record={job} /></span></dt><dd><b>{job.title}</b><br />{job.summary}<span className="sub">{job.location}</span></dd></div>)}
          </dl>
        </section>
        <section aria-labelledby="r-education">
          <h2 id="r-education">Education</h2>
          <dl className="rows">
            {education.map((item) => <div key={item.id}><dt>{item.organization}<span>{item.start ? <LiveRange record={item} /> : item.startLabel}</span></dt><dd><b>{item.title}</b><br />{item.summary}</dd></div>)}
          </dl>
        </section>
        <section aria-labelledby="r-seeking">
          <h2 id="r-seeking">Looking for</h2>
          <p>{profile.availability}</p>
          <p className="muted small">{profile.seeking.join(', ')}.</p>
        </section>
      </div>

      <section className="role-section" aria-labelledby="by-role">
        <h2 id="by-role">Details by role</h2>
        <p className="muted">Open the role you’re hiring for. The history is the same in all four; only the emphasis changes.</p>
        <RoleDetails roles={roles.map((v) => ({ id: v.id, label: v.label, summary: v.summary, body: <RoleQualifications variant={v} withProjects /> }))} />
      </section>
    </div>
  );
}
