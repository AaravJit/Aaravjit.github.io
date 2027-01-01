import Link from 'next/link';
import { LiveRange } from '../../components/time/Live';
import { external, PageHead } from '../../components/ui';
import { buildDisclosure, profile } from '../../data/profile';
import { employment } from '../../data/timeline';
import { pageMeta } from '../../lib/meta';

export const metadata = pageMeta({
  title: 'About',
  description: 'Aarav Jit is a cybersecurity student in Sacramento looking for a first technology role. Background, how the projects are built with AI coding agents, and what comes next.',
  path: '/about/',
});

export default function AboutPage() {
  return (
    <>
      <PageHead title="I want to know how it works underneath.">{profile.why}</PageHead>
      <div className="wrap case-layout page-end">
        <aside className="case-aside">
          <dl className="case-facts" aria-label="Quick facts">
            <div><dt>Based in</dt><dd>{profile.location}</dd></div>
            <div><dt>Studying</dt><dd>Cybersecurity and Information Assurance, American River College</dd></div>
            <div><dt>Looking for</dt><dd>A first role in IT support, systems, security or software</dd></div>
            {employment.map((job) => <div key={job.id}><dt>{job.end ? 'Previously' : 'Working'}</dt><dd>{job.organization}, {job.title}<br /><LiveRange record={job} /></dd></div>)}
            <div><dt>Contact</dt><dd><a href={profile.linkedin} {...external}>LinkedIn ↗</a></dd></div>
          </dl>
        </aside>
        <div className="prose">
          <h2>Where I am now</h2>
          <p>I’m studying Cybersecurity and Information Assurance at American River College, after earlier computer science coursework at Sacramento State, and I’m actively looking for my first professional technology role in the Sacramento area, hybrid or remote.</p>
          <p>Outside class I build things: a Linux driver for the display on my CPU cooler, a desktop installer that I’ve run on two of my own machines, a resume-tailoring app, and two location-aware mobile apps with their privacy rules enforced in Postgres.</p>
          <p>I’m early in my career. What I can show is that I pick real problems, get working versions running, write down what I decided and why, and know where each project still falls short.</p>

          <h2>What retail operations taught me</h2>
          <p>I worked in online grocery pickup at Walmart and seasonal fulfillment at Target. Orders had deadlines, substitutions needed a clear explanation, inventory systems disagreed with the shelf, and some problems had to reach a manager early.</p>
          <p>A help desk asks for the same habits: listen first, explain without jargon, follow the procedure, write it down, and escalate instead of guessing.</p>

          <h2 id="how-i-build">How I build</h2>
          <p>{buildDisclosure.short}</p>
          <dl className="rows">{buildDisclosure.responsibilities.map(([area, detail]) => <div key={area}><dt>{area}</dt><dd>{detail}</dd></div>)}</dl>
          {buildDisclosure.limits.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <p>Agents are fast at producing plausible code and poor at noticing when a requirement is wrong. Most of my time goes into deciding boundaries, reading what changed and testing it for real.</p>

          <h2>What I’m working on next</h2>
          <p>Networking and security depth through coursework, and the gaps on my <Link href="/skills/#roadmap">learning roadmap</Link>: Windows hardening with PowerShell, containers, and a first certification.</p>
        </div>
      </div>
    </>
  );
}
