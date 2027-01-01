import type { ImageName } from '../lib/image-loader';
import type { DatedRange } from '../lib/time/dates';

export type Domain = 'systems' | 'product' | 'ai' | 'security';
export type Stage = 'live' | 'development' | 'prototype' | 'complete';

export const domains: Record<Domain, { title: string; summary: string }> = {
  systems: {
    title: 'Systems and Linux',
    summary: 'Operating-system configuration, hardware detection, services, installers and the failure handling around them.',
  },
  product: {
    title: 'Software and product engineering',
    summary: 'Full applications: authentication, data models, payments, background work and deployment.',
  },
  ai: {
    title: 'AI integration and developer tools',
    summary: 'Model calls with validated, structured output, provider abstraction, and agent-driven development workflows.',
  },
  security: {
    title: 'Security and infrastructure',
    summary: 'Authorization in the database, privacy by design, least-privilege services, protocol analysis and tested security findings.',
  },
};

export const stageLabels: Record<Stage, string> = {
  live: 'Live',
  development: 'In development',
  prototype: 'Prototype',
  complete: 'Complete',
};

/** Four sentences a recruiter can read in ten seconds. Shown on the home page and at the top of each case study. */
export interface Brief {
  problem: string;
  contribution: string;
  solution: string;
  result: string;
}

export interface Shot {
  src: ImageName;
  alt: string;
  caption: string;
}

export interface Project {
  slug: string;
  name: string;
  kicker: string;
  summary: string;
  stage: Stage;
  /** Where the project actually stands today, in a few words. */
  statusLine: string;
  domains: readonly Domain[];
  period: DatedRange;
  stack: readonly string[];
  /** What I personally did, in one line. */
  role: string;
  /** How the code was produced, in one line. The full explanation lives at /about/#how-i-build. */
  authorship: string;
  /** Verifiable facts an interviewer can check. */
  evidence: readonly string[];
  /** The honest current gap. */
  limitation: string;
  brief?: Brief;
  repository?: string;
  repositoryVisibility: 'public' | 'private' | 'none';
  live?: string;
  caseStudy?: string;
  /** Real captures only. A project without one shows a labelled diagram instead. */
  shots?: readonly Shot[];
  /** What was and wasn't confirmed on real hardware, for projects where that line matters. */
  verified?: readonly string[];
  unverified?: readonly string[];
  featured: boolean;
}

export const projects: readonly Project[] = [
  {
    slug: 'asrock-rock-digital-linux',
    name: 'ASRock Rock Digital Linux Driver',
    kicker: 'Unofficial Linux userspace driver for a USB cooler display',
    summary: 'A native Linux service that shows the live CPU temperature on an ASRock Rock Digital liquid cooler. I worked out the USB protocol from the Windows utility, then tested the driver on my own cooler.',
    stage: 'development',
    statusLine: 'v0.1.0, experimental; works on my cooler',
    domains: ['systems', 'security'],
    period: { start: '2026-12', end: '2026-12' },
    stack: ['Python standard library', 'USB HID', 'Linux hidraw', 'hwmon and k10temp', 'systemd', 'udev', 'Bash'],
    role: 'Owner and developer, working with AI assistance. I did the hardware testing, troubleshooting and validation on my own machine.',
    authorship: 'AI-assisted development. The hardware testing, troubleshooting and validation were mine.',
    evidence: [
      'The cooler returned a valid reply to all 10 temperature updates in the first hardware test (36–40°C).',
      'The service runs as a temporary unprivileged user, and a udev rule gives its group access to this one USB device.',
      'The protocol is documented byte by byte, including the reply fields that are still not understood.',
      'Three unit tests cover packet encoding, sensor and device discovery, and reply handling with a timeout.',
    ],
    limitation: 'Confirmed on one cooler (Rock 360 Digital), one AMD CPU and Fedora Linux. Other Rock models and Intel CPUs are untested, and recovery after a reboot or suspend has not been verified.',
    brief: {
      problem: 'The cooler’s display gets its temperature from a Windows utility. I found no confirmed manufacturer support for it on Linux.',
      contribution: 'Developed the driver with AI assistance, and did the testing, troubleshooting and validation on my own cooler.',
      solution: 'A small Python service reads the CPU sensor and sends it to the display over USB, as an unprivileged user.',
      result: 'All 10 updates in the first hardware test got a valid reply. Published under the MIT license.',
    },
    verified: [
      '10 of 10 temperature updates answered in the first test',
      'Fedora Linux with a Ryzen 5 5600X and a Rock 360 Digital',
      'systemd service running unprivileged, at about 8.4 MB of RAM when observed at startup',
    ],
    unverified: [
      'Recovery after a reboot or suspend',
      'Other Rock models and Intel CPUs',
    ],
    repository: 'https://github.com/AaravJit/asrock-rock-digital-linux',
    repositoryVisibility: 'public',
    caseStudy: '/projects/asrock-rock-digital-linux/',
    featured: true,
  },
  {
    slug: 'aarav-hyprland',
    name: 'Aarav Hyprland',
    kicker: 'Linux desktop installer',
    summary: 'My Arch Linux and Hyprland desktop turned into an installer that detects the hardware, renders the right configuration, validates it in a dry run, and backs up the old setup so a failed install can be undone.',
    stage: 'complete',
    statusLine: 'Published; no tagged release yet',
    domains: ['systems'],
    period: { start: '2026-07', end: '2026-07' },
    stack: ['Bash', 'Python', 'Arch Linux', 'Hyprland', 'systemd', 'Lua'],
    role: 'Sole owner: designed the installer, the hardware detection and the restore model, and installed and debugged it on an NVIDIA desktop and an HP OmniBook laptop.',
    authorship: 'AI coding assistants wrote parts of the implementation; the design and all hardware testing were mine.',
    evidence: [
      'Before changing any configuration, install.sh takes a SHA-256 checksummed backup; an EXIT trap restores it if a later step fails.',
      'GPU detection keyed on PCI vendor IDs, after a substring bug matched “ati” inside “Corporation”.',
      'Hardware fixtures let AMD and Intel laptop profiles render and validate without owning that hardware.',
    ],
    limitation: 'Restore covers managed config files and systemd units, not packages pacman already installed, and can’t run after a power loss. The AMD path has only been validated from fixtures.',
    brief: {
      problem: 'One desktop setup, two very different machines. A config copied from one broke on the other.',
      contribution: 'Designed the installer, hardware detection and restore model, then installed and debugged it on both machines.',
      solution: 'Detect the hardware, render a config for it, validate every file in a dry run, back up, then install.',
      result: 'One repository installed on both my desktop, with an NVIDIA card at the time, and my HP OmniBook laptop.',
    },
    repository: 'https://github.com/AaravJit/aarav-hyprland',
    repositoryVisibility: 'public',
    caseStudy: '/projects/aarav-hyprland/',
    shots: [{ src: 'hyprland-desktop', alt: 'Hyprland desktop on a 3440 by 1440 monitor, with a Waybar status bar showing GPU temperature, volume, CPU, memory and the time', caption: 'The installed desktop on my ultrawide monitor.' }],
    featured: true,
  },
  {
    slug: 'pull-up',
    name: 'Pull Up',
    kicker: 'Native iOS app, Supabase backend',
    summary: 'A social map and garage for car and motorcycle enthusiasts: record drives, share builds, find meets. Rebuilt from an Expo prototype into a native Swift app whose privacy rules are enforced and tested in Postgres.',
    stage: 'development',
    statusLine: 'In development; signed build uploaded, not yet tested on a device',
    domains: ['product', 'security'],
    period: { start: '2026-08', end: null },
    stack: ['Swift 6', 'SwiftUI', 'Supabase', 'PostgreSQL', 'pgTAP', 'Deno', 'GitHub Actions'],
    role: 'Product owner and engineering lead: defined each phase and its security requirements, reviewed and merged every pull request, and did the Apple and Supabase account setup.',
    authorship: 'AI coding agents wrote most of the code on branches I reviewed; the case study has the commit breakdown.',
    evidence: [
      '30 pgTAP test files cover row-level security, privacy, messaging, rate limits and moderation. Files 001–014 passed 262 of 262 checks on the hosted staging project (2026-10-20).',
      'A written security assessment with 19 fixed findings; the report notes where a test can’t fully exercise a fix.',
      'Signed build 0.1.0 (233) archived in CI and accepted by App Store Connect on 2026-10-24.',
    ],
    limitation: 'Nothing has run on a physical iPhone yet, no production Supabase project exists, and Pro subscriptions are not configured in App Store Connect.',
    brief: {
      problem: 'Sharing a drive can reveal where someone lives, so the server has to decide what others see.',
      contribution: 'Set the product scope and security requirements, and reviewed and merged every pull request.',
      solution: 'A native Swift app over Postgres row-level security, with database tests for the access rules.',
      result: '262 of 262 database checks passed on staging, and 19 security findings were fixed and documented.',
    },
    repository: 'https://github.com/AaravJit/pull-up',
    repositoryVisibility: 'public',
    caseStudy: '/projects/pull-up/',
    shots: [
      { src: 'pull-up-live-drive', alt: 'Pull Up recording a drive: a speedometer at 60 miles per hour with distance, elapsed time, climb and GPS accuracy', caption: 'Live drive' },
      { src: 'pull-up-summary', alt: 'Pull Up drive summary with a route map, distance, moving time, top speed and a speed chart', caption: 'Drive summary' },
      { src: 'pull-up-meets', alt: 'Pull Up list of upcoming car and motorcycle meets grouped by day', caption: 'Meets' },
    ],
    featured: true,
  },
  {
    slug: 'roadping',
    name: 'RoadPing',
    kicker: 'Push-to-talk app for nearby drivers',
    summary: 'Hold a button to talk to drivers near you or to a private Drive Room, without the app giving anyone your exact position.',
    stage: 'development',
    statusLine: 'In development; not yet on TestFlight',
    domains: ['product', 'security'],
    period: { start: '2026-06', end: null },
    stack: ['Expo', 'React Native', 'Supabase', 'PostGIS', 'Agora', 'Deno'],
    role: 'Designed the privacy model (no client read access to coordinates, private zones, mutual blocking, expiring presence) and directed the implementation.',
    authorship: 'Recent hardening and redesign work was done by an AI coding agent on reviewed branches.',
    evidence: [
      'location_presence has no SELECT policy for any client role. Nearby drivers come back as one of four distance bands from grid-snapped positions, held for 30 seconds per viewer.',
      'A pgTAP test restarts an attacker’s session at 100 ranges against 23 target distances and checks that nothing finer than the band comes back.',
      '15 Edge Functions and 13 SQL migrations, including server-minted, short-lived Agora tokens.',
    ],
    limitation: 'Not yet through TestFlight; production deployment and real-device testing are the next steps. Coarse bands slow down location inference; they don’t make it impossible.',
    brief: {
      problem: 'The first version returned distances rounded to 50 m, enough to work out where a driver is by polling.',
      contribution: 'Designed the location-privacy model and directed and reviewed the implementation.',
      solution: 'Snap positions to a grid, return one of four distance bands, and hold each answer for 30 seconds.',
      result: 'A database test replays 2,300 session restarts and learns nothing finer than the band.',
    },
    repository: 'https://github.com/AaravJit/RoadPing',
    repositoryVisibility: 'public',
    caseStudy: '/projects/roadping/',
    featured: true,
  },
  {
    slug: 'pathway',
    name: 'Pathway',
    kicker: 'AI-assisted career app',
    summary: 'Upload a resume and paste a job post. Pathway scores the fit with evidence, tailors the resume under a rule against inventing experience, and renders a PDF.',
    stage: 'development',
    statusLine: 'In development; works end to end, not launched',
    domains: ['product', 'ai', 'security'],
    period: { start: '2026-01', end: null },
    stack: ['Next.js', 'TypeScript', 'OpenAI', 'Supabase', 'Stripe', 'pdf-lib'],
    role: 'Planned the product as 18 pull requests, wrote the job-fit prompt and its server-side validation rules, designed the schema and row-level security, and fixed the Vercel deployment failures.',
    authorship: 'Built with AI coding agents from specs I wrote; I reviewed and merged every pull request.',
    evidence: [
      'Every job-fit response passes a sanitizer that type-checks each field, clamps the score and caps list lengths.',
      'Row-level security on all four tables; every policy checks auth.uid() against the row owner.',
      'PDF rendering moved from headless Chromium to pdf-lib: two dependencies removed, 450 lines deleted for 275 added.',
    ],
    limitation: 'Free-tier usage is tracked in a cookie, so clearing cookies resets it. Stripe flows are not yet tested end to end. The repository is private.',
    brief: {
      problem: 'AI resume tools add skills the candidate doesn’t have, which falls apart in an interview.',
      contribution: 'Planned 18 pull requests, wrote the prompt and validation rules, and debugged the deployment.',
      solution: 'Treat model output as untrusted: check every field on the server, and keep each user’s rows private in Postgres.',
      result: 'Upload, job fit, tailoring and PDF download work end to end.',
    },
    repositoryVisibility: 'private',
    caseStudy: '/projects/pathway/',
    shots: [{ src: 'pathway-landing', alt: 'Pathway landing page with the headline “A better resume without the homework” and a sample job-fit card', caption: 'Landing page; the job-fit card is the page’s built-in example.' }],
    featured: true,
  },
  {
    slug: 'wrenchai',
    name: 'WrenchAI',
    kicker: 'Live study platform, built on Base44',
    summary: 'An aviation-maintenance study platform with verbal-exam practice, written-test prep, practical checklists and progress tracking across General, Airframe and Powerplant.',
    stage: 'live',
    statusLine: 'Live',
    domains: ['product', 'ai'],
    period: { start: '2025', end: null },
    stack: ['Base44', 'AI app builder', 'Product design'],
    role: 'Chose the problem, specified every study mode and how they share one dashboard, defined the account and progress data, and tested each flow on the live app.',
    authorship: 'Base44 generates and hosts the code and database from natural-language specs. My work is product specification and testing, not code.',
    evidence: [
      'Live with public sign-up at wrenchai.base44.app.',
      'Four study modes organized around the three A&P knowledge areas.',
    ],
    limitation: 'No source repository exists because the platform owns the code. There are no published usage numbers.',
    repositoryVisibility: 'none',
    live: 'https://wrenchai.base44.app/',
    caseStudy: '/projects/wrenchai/',
    brief: {
      problem: 'Aviation-maintenance students prepare for written, oral and practical exams from scattered material.',
      contribution: 'Chose the problem, specified every study mode, and tested each flow on the live app.',
      solution: 'One account-based dashboard for verbal practice, written tests and practical checklists.',
      result: 'Live with public sign-up. No usage numbers are published.',
    },
    shots: [{ src: 'wrenchai-dashboard', alt: 'WrenchAI dashboard with study navigation and General, Airframe and Powerplant sections', caption: 'The dashboard of a new account.' }],
    featured: false,
  },
  {
    slug: 'hirestudio',
    name: 'HireStudio',
    kicker: 'SaaS prototype, tailored resumes',
    summary: 'One master profile, many tailored resumes: generation runs as queued jobs processed by a cron-triggered worker, with ATS checks and PDF, DOCX and ZIP export.',
    stage: 'prototype',
    statusLine: 'Prototype, last worked on January 2026',
    domains: ['product', 'ai'],
    period: { start: '2025-12', end: '2026-01' },
    stack: ['Next.js', 'Prisma', 'PostgreSQL', 'Auth.js', 'OpenAI', 'Stripe', 'Vitest'],
    role: 'Specified the job model and plan limits and reviewed the generated implementation.',
    authorship: 'Implemented through AI coding agent branches.',
    evidence: [
      'The AI provider sits behind a small interface in src/lib/ai so it can be swapped.',
      'Free and Pro limits are enforced on the server before generation and export.',
    ],
    limitation: 'The worker claims jobs with a read-then-update that two workers could race, and failed jobs are never retried. The Engineering Lab and a decision record explore the fix.',
    repository: 'https://github.com/AaravJit/HireStudio',
    repositoryVisibility: 'public',
    featured: false,
  },
  {
    slug: 'deal-ai',
    name: 'Deal AI',
    kicker: 'Web app, vehicle deal finder',
    summary: 'Version 1 scores a single vehicle-listing screenshot. Version 2 turns marketplace listings into a ranked feed with deal and risk scores.',
    stage: 'prototype',
    statusLine: 'Prototype',
    domains: ['product', 'ai', 'security'],
    period: { start: '2025-12', end: '2025-12' },
    stack: ['Next.js', 'Supabase', 'OpenAI', 'Stripe', 'Netlify'],
    role: 'Designed both versions and the v2 data model, including the race-safe unlock function.',
    authorship: 'Implemented through AI coding agent branches.',
    evidence: [
      'Every v2 source plugs into one adapter base class that upserts on (source, listing id), so re-imports never duplicate.',
      'Free-tier unlocks go through one Postgres function that locks the user’s row, so two clicks cannot spend the same unlock.',
    ],
    limitation: 'v2’s live marketplace adapters are stubs. v2 is in a private repository; v1 is public.',
    repository: 'https://github.com/AaravJit/dealai-web',
    repositoryVisibility: 'public',
    featured: false,
  },
  {
    slug: 'beamng-earth',
    name: 'BeamNG.Earth (contributions)',
    kicker: 'Open-source fork, Python and Lua tests',
    summary: 'A fork of TecnaGamer’s BeamNG.Earth, a mod and local server that stream a 1:1 Earth into BeamNG.drive. My part is three small pull requests in my fork, around the project’s test runner and server settings.',
    stage: 'development',
    statusLine: 'Three pull requests in my fork',
    domains: ['systems'],
    period: { start: '2026-10', end: '2026-10' },
    stack: ['Python', 'Lua', 'pytest'],
    role: 'Contributor, not author: the project and almost all of its 1,699 commits are TecnaGamer’s and other contributors’. I opened and merged PRs #1–#3 in my fork.',
    authorship: 'Four commits under my name in the fork. The project itself is someone else’s MIT-licensed work.',
    evidence: [
      'PR #3: the test runner writes a complete manifest of each run, marks partial runs, and fails when a selected module has no tests (about 380 lines with tests).',
      'PR #2: an explicit road-worker process count is now respected instead of being overridden, with a regression test.',
      'PR #1: aligned a cache-agreement test with the numeric settings contract between the Lua mod and the Python server.',
    ],
    limitation: 'The changes are in my fork. Nothing here claims they were merged upstream, and they are small next to the project as a whole.',
    repository: 'https://github.com/AaravJit/BeamNG.Earth',
    repositoryVisibility: 'public',
    featured: false,
  },
  {
    slug: 'portfolio',
    name: 'This portfolio',
    kicker: 'Static site, Next.js',
    summary: 'A statically exported Next.js site with a tested date system, a deterministic queue simulator, generated résumés and CI checks for links, metadata and data integrity.',
    stage: 'live',
    statusLine: 'Live',
    domains: ['product', 'systems'],
    period: { start: '2025-12', end: null },
    stack: ['Next.js 16', 'TypeScript', 'Vitest', 'Playwright', 'GitHub Actions'],
    role: 'Owner. The November and December 2026 rebuilds were implemented by an AI coding agent to my written briefs.',
    authorship: 'AI-agent implementation to my brief; nothing deploys without my approval.',
    evidence: [
      'Unit tests for calendar arithmetic, time zones and the scheduler simulation run in CI on every pull request.',
      'A post-build check fails on broken internal links, missing metadata or images without alt text.',
    ],
    limitation: 'GitHub activity is fetched from the public API in the browser, so it is hidden when the API rate-limits the visitor.',
    repository: 'https://github.com/AaravJit/Aaravjit.github.io',
    repositoryVisibility: 'public',
    featured: false,
  },
];

/** Leads the home page, above the other featured projects. */
export const spotlightSlug = 'asrock-rock-digital-linux';
export const featuredProjects = projects.filter((project) => project.featured);
export const projectBySlug = (slug: string) => {
  const project = projects.find((item) => item.slug === slug);
  if (!project) throw new Error(`Unknown project "${slug}"`);
  return project;
};
