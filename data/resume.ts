/**
 * Résumé variants. These are different emphases of the same verified record, never different
 * histories: every variant draws employment and education from data/timeline.ts and project
 * facts from data/projects.ts. The generated PDFs (npm run resume:pdf) are printed from the
 * /resume/<id>/ pages built from this file.
 */
export type ResumeId = 'systems' | 'software' | 'it-support' | 'security';
/** The short key used in home-page URLs: /?focus=it|systems|software|security. */
export type FocusKey = 'it' | 'systems' | 'software' | 'security';

export interface ResumeProject {
  slug: string;
  name: string;
  link: string;
  dates: string;
  bullets: readonly string[];
}

export interface Highlight {
  title: string;
  detail: string;
  href: string;
}

export interface ResumeVariant {
  id: ResumeId;
  focus: FocusKey;
  label: string;
  /** Short form for buttons. */
  short: string;
  headline: string;
  summary: string;
  /** One sentence under the name on the home page for this view. */
  pitch: string;
  /** The strongest checkable facts for this role, strongest first. Each links to its evidence. */
  evidence: readonly Highlight[];
  /** Put work experience above projects when it is the stronger match for the role. */
  experienceFirst?: boolean;
  skills: readonly { label: string; items: string }[];
  /** Work on my own machines, printed under a heading that says so. Never employment. */
  handsOn?: readonly string[];
  projects: readonly string[];
  /** The cooler driver's bullets, worded for this role. The facts are the same in every version. */
  driverBullets: readonly string[];
  file: string;
}

export const DRIVER = 'asrock-rock-digital-linux';

/** A project's bullets as this résumé words them. */
export const bulletsFor = (variant: ResumeVariant, slug: string): readonly string[] =>
  slug === DRIVER ? variant.driverBullets : resumeProjects[slug].bullets;

/** Project bullets, keyed by slug. Written so that no bullet implies hand-written code it lacks. */
export const resumeProjects: Record<string, ResumeProject> = {
  'asrock-rock-digital-linux': {
    slug: 'asrock-rock-digital-linux',
    name: 'ASRock Rock Digital Linux Driver (unofficial)',
    link: 'github.com/AaravJit/asrock-rock-digital-linux',
    dates: '2026',
    bullets: [], // worded per role: see driverBullets
  },
  'aarav-hyprland': {
    slug: 'aarav-hyprland',
    name: 'Aarav Hyprland: portable Arch Linux desktop installer',
    link: 'github.com/AaravJit/aarav-hyprland',
    dates: '2026',
    bullets: [
      'Designed a Bash and Python installer that detects hardware (lspci, /sys), renders a per-machine configuration and validates its Lua, JSON and TOML files in a dry run; installed it on a desktop and a laptop.',
      'Made failed installs recoverable: a SHA-256 checksummed backup before configuration changes, and an EXIT trap that restores managed files and systemd unit states.',
      'Traced a GPU detection bug (“ati” matched “Corporation”) and fixed it by keying on PCI vendor IDs; limited systemd user services to Hyprland sessions with ExecCondition drop-ins.',
    ],
  },
  'pull-up': {
    slug: 'pull-up',
    name: 'Pull Up: native iOS app on Supabase',
    link: 'github.com/AaravJit/pull-up',
    dates: '2026–present',
    bullets: [
      'Directed a native Swift rebuild with privacy rules enforced in Postgres row-level security; database tests passed 262 of 262 checks on hosted staging (Oct 2026).',
      'Directed a written security assessment and the fixes for its 19 findings, including route leakage, location metadata in uploads and session-token storage.',
      'Uploaded a CI-signed build to App Store Connect (Oct 2026); in development, not yet tested on a physical device.',
    ],
  },
  roadping: {
    slug: 'roadping',
    name: 'RoadPing: push-to-talk app for nearby drivers',
    link: 'github.com/AaravJit/RoadPing',
    dates: '2026–present',
    bullets: [
      'Designed a location-privacy model where clients cannot read coordinates: nearby drivers return as one of four distance bands from grid-snapped positions, held 30 seconds per viewer.',
      'Backed it with a database test that replays 2,300 session restarts and checks that nothing finer than a band is returned; 15 Edge Functions, 13 SQL migrations.',
    ],
  },
  pathway: {
    slug: 'pathway',
    name: 'Pathway: AI-assisted resume tailoring app',
    link: 'aaravjit.github.io/projects/pathway',
    dates: '2026–present',
    bullets: [
      'Planned and delivered the app across 18 pull requests on Next.js, OpenAI, Supabase and Stripe; resume upload to PDF download works end to end (not yet launched).',
      'Specified server-side validation of job-fit model output (type checks, clamped score, allow-listed verdict) and per-user access with Postgres row-level security on all tables.',
      'Replaced headless Chromium PDF rendering with pdf-lib, removing two dependencies and 175 net lines of code.',
    ],
  },
  wrenchai: {
    slug: 'wrenchai',
    name: 'WrenchAI: aviation-maintenance study platform',
    link: 'wrenchai.base44.app',
    dates: '2025–present',
    bullets: [
      'Specified and tested a live, account-based study platform on Base44 (no-code) with verbal-exam practice, written-test prep, practical checklists and progress tracking.',
    ],
  },
  portfolio: {
    slug: 'portfolio',
    name: 'Portfolio and Engineering Lab',
    link: 'aaravjit.github.io',
    dates: '2025–present',
    bullets: [
      'Static Next.js site on GitHub Pages with CI for types, lint, unit tests, links and metadata; includes a deterministic job-queue simulator with retries, backoff and dead-lettering.',
    ],
  },
};

export const resumeVariants: readonly ResumeVariant[] = [
  {
    id: 'systems',
    focus: 'systems',
    short: 'systems',
    label: 'Systems and infrastructure',
    headline: 'Junior Systems Administration and Infrastructure | Cybersecurity Student',
    summary: 'Cybersecurity and Information Assurance student seeking a first systems or infrastructure role. Built an unprivileged systemd service that drives a USB cooler display, a Linux installer with dry runs, checksummed backups and restore, and cloud backends with access rules enforced and tested in Postgres. Two-plus years of high-volume, customer-facing retail operations.',
    pitch: 'Looking for a junior systems or infrastructure role. I turn a working Linux setup into something repeatable: detect, validate, back up, install, restore.',
    evidence: [
      { title: 'Linux installer, run on two machines', detail: 'Hardware detection, dry run, checksummed backup and restore.', href: '/projects/aarav-hyprland/' },
      { title: 'Unprivileged systemd service for USB hardware', detail: 'A device-specific udev rule instead of root, tested on my own cooler.', href: '/projects/asrock-rock-digital-linux/#security' },
      { title: 'Access rules tested in Postgres', detail: '262 of 262 database checks passed on Pull Up’s staging project.', href: '/projects/pull-up/#testing' },
      { title: 'CI that blocks a bad deploy', detail: 'Types, lint, tests, links and résumé freshness checked on every change here.', href: '/work/#portfolio' },
    ],
    skills: [
      { label: 'Linux and OS', items: 'Fedora Linux (primary), Arch Linux, systemd, udev, journalctl, pacman; Windows 10/11, PowerShell (basic)' },
      { label: 'Personal systems', items: 'UEFI and Secure Boot, fstab and NTFS mounts, Mesa/RADV/Vulkan validation, CoolerControl, sysfs' },
      { label: 'Backend and data', items: 'PostgreSQL, row-level security, Supabase (Auth, Edge Functions, Storage), PostGIS, Stripe webhooks' },
      { label: 'Languages', items: 'Bash, Python, TypeScript, SQL' },
      { label: 'Tooling', items: 'Git, GitHub Actions, Vitest, pgTAP, Vercel, AI coding agents (Claude Code, Codex)' },
      { label: 'Networking', items: 'TCP/IP, IPv4 addressing, DNS, DHCP, ICMP, switching and routing (fundamentals)' },
    ],
    projects: [DRIVER, 'aarav-hyprland', 'pull-up'],
    driverBullets: [
      'Built a Python systemd service that reads the CPU temperature from hwmon and sends it to a liquid cooler’s USB display, running as a dynamic unprivileged user with access granted by a device-specific udev rule.',
      'Wrote install and uninstall scripts, retry logic for device and sensor errors, and setup and troubleshooting documentation.',
      'Validated it on my own cooler under Fedora Linux: 10 of 10 test updates answered, about 8.4 MB RAM observed at startup.',
    ],
    file: 'aarav-jit-resume-systems.pdf',
  },
  {
    id: 'software',
    focus: 'software',
    short: 'software',
    label: 'Software and product engineering',
    headline: 'Entry-Level Software Development | Cybersecurity Student',
    summary: 'Cybersecurity and Information Assurance student seeking an entry-level software role. Takes applications from specification to deployment: authentication, data models with database-enforced access control, payments, background jobs and validated AI features. Works with AI coding agents and owns the architecture, review and testing.',
    pitch: 'Looking for an entry-level software role. I take apps from spec to deployment, and I test the parts that would hurt people if they were wrong.',
    evidence: [
      { title: 'Full app, upload to PDF', detail: 'Pathway: Next.js, OpenAI, Supabase and Stripe across 18 pull requests.', href: '/projects/pathway/' },
      { title: 'Model output treated as untrusted', detail: 'Each job-fit field is type-checked, clamped or dropped on the server.', href: '/projects/pathway/#decisions' },
      { title: 'Native iOS app with a tested backend', detail: 'Swift packages over Postgres; 262 of 262 database checks on staging.', href: '/projects/pull-up/' },
      { title: 'Deterministic queue simulator', detail: 'Retries, backoff, jitter and dead-lettering, with unit tests.', href: '/lab/scheduler/' },
    ],
    skills: [
      { label: 'Languages', items: 'TypeScript, SQL, Python, Bash; Swift (agent-implemented, reviewed)' },
      { label: 'Web and backend', items: 'React, Next.js, Supabase, PostgreSQL, Prisma, Stripe, OpenAI Responses API' },
      { label: 'Practices', items: 'Row-level security, server-side validation of model output, queued jobs, unit testing (Vitest), pgTAP' },
      { label: 'Tooling', items: 'Git, GitHub Actions, Vercel, Netlify, AI coding agents (Claude Code, Codex)' },
    ],
    projects: [DRIVER, 'pathway', 'pull-up'],
    driverBullets: [
      'Built a userspace USB HID driver in Python with no third-party packages: hwmon sensor reading, device discovery, 65-byte report encoding, non-blocking I/O with timeouts, and retry after device errors.',
      'Covered encoding, discovery and reply handling with three unit tests using a simulated sensor and device.',
      'Validated it on the physical cooler (10 of 10 test updates answered); released experimental v0.1.0 under MIT.',
    ],
    file: 'aarav-jit-resume-software.pdf',
  },
  {
    id: 'it-support',
    focus: 'it',
    short: 'IT support',
    label: 'IT and technical support',
    headline: 'Entry-Level IT Support | Cybersecurity and Networking Student',
    summary: 'Cybersecurity and Information Assurance student seeking a first IT support role. Personal hands-on experience with Windows and Linux setup, PC assembly, and hardware and USB device troubleshooting. Two-plus years of customer-facing, high-volume retail work built clear communication, accuracy under time pressure and disciplined escalation.',
    pitch: 'Looking for a first IT support role. I troubleshoot Windows, Linux and PC hardware, and I spent two-plus years solving problems face to face with customers.',
    evidence: [
      { title: 'Windows, Linux and PC hardware', detail: 'Installs, firmware, drivers, storage, cooling and services on my own machines.', href: '/skills/#practice' },
      { title: 'Two-plus years with customers', detail: 'Order problems, substitutions and handoffs at Walmart and Target.', href: '/timeline/#work' },
      { title: 'Bugs traced to the cause', detail: 'Symptom, cause, fix and result, written up from my own machines.', href: '/skills/#cases' },
      { title: 'Documentation people can follow', detail: 'Install, restore and health-check guides for the Linux installer.', href: 'https://github.com/AaravJit/aarav-hyprland/blob/main/docs/INSTALL.md' },
    ],
    experienceFirst: true,
    skills: [
      { label: 'Operating systems', items: 'Fedora Linux (primary), Arch Linux, Windows 10/11, Linux command line, PowerShell (foundational)' },
      { label: 'Troubleshooting', items: 'PC hardware, software installation, drivers, storage and memory, accounts and permissions, connectivity' },
      { label: 'Services and logs', items: 'systemd, udev, journalctl, Event Viewer, Task Manager, Device Manager' },
      { label: 'Networking', items: 'TCP/IP, IPv4 addressing, DNS, DHCP, ICMP, common ports, Ethernet, Wi-Fi (fundamentals)' },
      { label: 'Support', items: 'Customer communication, written documentation, prioritizing under time pressure, escalation' },
      { label: 'Tools', items: 'Bash, Python, Git, GitHub' },
    ],
    handsOn: [
      'Assembled, upgraded and set up cooling for a PC (Ryzen 5 5600X, Radeon RX 9070 XT, NVMe and SATA SSDs).',
      'Installed Windows 11, then migrated to Fedora Linux; configured UEFI and Secure Boot.',
      'Validated AMD graphics drivers (Mesa, RADV, Vulkan); set up persistent fstab mounts and NTFS access under Linux.',
      'Managed system services, set up CoolerControl monitoring and fans, and troubleshot USB power and wakeup in sysfs.',
    ],
    projects: [DRIVER, 'aarav-hyprland', 'wrenchai'],
    driverBullets: [
      'Got a liquid cooler’s USB temperature display working on Fedora Linux without its Windows utility; tested and troubleshot it on my own PC, with 10 of 10 test updates answered.',
      'Wrote the install, uninstall, log-checking and troubleshooting instructions, and listed which hardware is and isn’t confirmed.',
    ],
    file: 'aarav-jit-resume-it-support.pdf',
  },
  {
    id: 'security',
    focus: 'security',
    short: 'security',
    label: 'Cybersecurity',
    headline: 'Entry-Level Cybersecurity | Access Control and Data Privacy',
    summary: 'Cybersecurity and Information Assurance student seeking an entry-level security role. Projects cover access control, privacy and reverse engineering: Postgres row-level security, location-privacy threat modeling, USB protocol analysis, least-privilege services, and documented findings with fixes and regression tests. Early in formal security training; no certifications yet.',
    pitch: 'Looking for an entry-level security role. My projects are about access control and privacy: who can read which row, and what a patient attacker could still learn.',
    evidence: [
      { title: '19 security findings fixed', detail: 'Assessed, fixed and documented in the Pull Up repository.', href: '/projects/pull-up/#security' },
      { title: 'Location privacy, threat-modeled', detail: 'RoadPing returns distance bands; clients can’t read coordinates.', href: '/projects/roadping/#decision' },
      { title: 'USB protocol, reverse engineered', detail: 'Static analysis of a Windows utility, then a least-privilege Linux driver.', href: '/projects/asrock-rock-digital-linux/#investigation' },
      { title: 'Row-level security in three apps', detail: 'Ownership checked by the database, not only by the API.', href: '/decisions/#rls-in-database' },
    ],
    skills: [
      { label: 'Security', items: 'Static analysis, USB protocol reverse engineering, least-privilege services, threat modeling, row-level security, SECURITY DEFINER hardening, webhook signature verification, rate limiting' },
      { label: 'Data and backend', items: 'PostgreSQL, Supabase, PostGIS, pgTAP' },
      { label: 'Systems', items: 'Linux (Fedora, Arch, systemd, journalctl), Windows 10/11, UEFI and Secure Boot, Bash, Python' },
      { label: 'Networking', items: 'TCP/IP, DNS, DHCP, ICMP, network security (fundamentals)' },
    ],
    projects: [DRIVER, 'roadping', 'pull-up'],
    driverBullets: [
      'Identified a liquid cooler’s USB HID protocol through descriptor analysis and static analysis of its Windows utility, and documented it, including the reply fields that remain undecoded.',
      'Applied least privilege: USB vendor/product filtering, a device-specific udev rule, and a dynamic unprivileged systemd user with no capabilities; only two report types can be sent, with range-checked values.',
      'Validated it on the physical cooler (10 of 10 test updates answered) and recorded what remains unverified.',
    ],
    file: 'aarav-jit-resume-security.pdf',
  },
];

/** Evidence shown before a visitor picks a role. */
export const generalEvidence: readonly Highlight[] = [
  { title: 'Linux installer, run on two machines', detail: 'Hardware detection, dry run, checksummed backup and restore.', href: '/projects/aarav-hyprland/' },
  { title: '262 of 262 database checks', detail: 'Pull Up’s access rules, tested on hosted staging in October 2026.', href: '/projects/pull-up/#testing' },
  { title: 'Windows, Linux and PC hardware', detail: 'Installs, firmware, drivers, storage and cooling on my own machines.', href: '/skills/#practice' },
  { title: 'Two-plus years with customers', detail: 'High-volume order fulfillment at Walmart and Target.', href: '/timeline/#work' },
];

/** Order the recruiter page lists the roles in, each with its own anchor (#role-<id>). */
export const recruiterRoleOrder: readonly ResumeId[] = ['it-support', 'systems', 'software', 'security'];

/** The variant served at /resume/aarav-jit-resume.pdf and /resume.pdf. */
export const defaultResume: ResumeId = 'systems';
export const projectsNote = 'Built with AI coding assistance under my direction. I own requirements, design, review and testing, including all hardware tests.';
