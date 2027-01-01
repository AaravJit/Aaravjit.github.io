/**
 * Evidence-backed skills. No percentages. Each entry says how it is known:
 *
 * - built: used in a project I own, with the evidence linked. (AI agents may have typed
 *   some of the code; see the site-wide build disclosure.)
 * - directed: implemented in my project by an AI agent to my spec and reviewed by me. I can
 *   explain the design and tradeoffs; I would not claim fluency writing it unaided.
 * - foundational: coursework, daily use, or troubleshooting experience without a public artifact.
 */
export type Level = 'built' | 'directed' | 'foundational';

export const levelLabels: Record<Level, { label: string; description: string }> = {
  built: { label: 'In my projects', description: 'Used in a project I own, usually with an AI coding agent writing part of the code. Evidence linked.' },
  directed: { label: 'Agent-built', description: 'An AI agent wrote it to my spec and I reviewed it. I can explain the design; I don’t claim I could write it unaided.' },
  foundational: { label: 'Foundational', description: 'Coursework, daily use or hands-on troubleshooting, without a public artifact yet.' },
};

export interface Skill {
  name: string;
  level: Level;
  evidence?: { label: string; href: string };
}

export interface SkillGroup {
  id: string;
  title: string;
  skills: readonly Skill[];
}

const hypr = (label: string, path = '') => ({ label, href: `https://github.com/AaravJit/aarav-hyprland${path}` });

const rock = (label: string, path = '') => ({ label, href: `https://github.com/AaravJit/asrock-rock-digital-linux${path}` });

export const skillGroups: readonly SkillGroup[] = [
  {
    id: 'software',
    title: 'Programming and software engineering',
    skills: [
      { name: 'TypeScript', level: 'built', evidence: { label: 'Pathway, HireStudio, this site', href: '/projects/pathway/' } },
      { name: 'React and Next.js', level: 'built', evidence: { label: 'Pathway and this site', href: '/projects/pathway/' } },
      { name: 'Bash', level: 'built', evidence: hypr('install.sh', '/blob/main/install.sh') },
      { name: 'Python', level: 'built', evidence: hypr('detect-hardware.py, render-profile.py', '/tree/main/tools') },
      { name: 'Python device I/O (standard library)', level: 'built', evidence: rock('rock-display.py', '/blob/main/rock-display.py') },
      { name: 'SQL and PostgreSQL', level: 'built', evidence: { label: 'RLS policies and functions', href: '/decisions/#location-bands' } },
      { name: 'Unit testing (Vitest)', level: 'built', evidence: { label: 'Date and scheduler tests', href: '/lab/scheduler/#tests' } },
      { name: 'Swift and SwiftUI', level: 'directed', evidence: { label: 'Pull Up native app', href: '/projects/pull-up/' } },
      { name: 'React Native and Expo', level: 'directed', evidence: { label: 'RoadPing', href: '/projects/roadping/' } },
    ],
  },
  {
    id: 'linux',
    title: 'Linux and operating systems',
    skills: [
      { name: 'Fedora Linux (primary system since December 2026)', level: 'foundational' },
      { name: 'Arch Linux', level: 'built', evidence: { label: 'Installed on two machines', href: '/projects/aarav-hyprland/' } },
      { name: 'systemd user units and drop-ins', level: 'built', evidence: hypr('Session-scoped ExecCondition drop-ins', '/tree/main/systemd/user') },
      { name: 'systemd services with sandboxing', level: 'built', evidence: rock('Unprivileged cooler service', '/blob/main/asrock-rock-display.service') },
      { name: 'udev rules and device permissions', level: 'built', evidence: rock('Single-device udev rule', '/blob/main/70-asrock-rock-display.rules') },
      { name: 'Kernel interfaces from user space (hwmon, hidraw, sysfs)', level: 'built', evidence: { label: 'Cooler display driver', href: '/projects/asrock-rock-digital-linux/#architecture' } },
      { name: 'Service health checks', level: 'built', evidence: hypr('hypr-health script', '/blob/main/scripts/hypr-health') },
      { name: 'Reading logs (journalctl, Event Viewer)', level: 'foundational' },
      { name: 'Package management (pacman)', level: 'built', evidence: hypr('Package manifests', '/tree/main/packages') },
      { name: 'Windows 10 and 11 setup and troubleshooting', level: 'foundational' },
      { name: 'Windows 11 to Linux migration', level: 'foundational' },
      { name: 'UEFI and Secure Boot configuration', level: 'foundational' },
      { name: 'Persistent mounts (fstab) and NTFS access under Linux', level: 'foundational' },
      { name: 'User accounts and permissions', level: 'foundational' },
      { name: 'PowerShell', level: 'foundational' },
    ],
  },
  {
    id: 'backend',
    title: 'Cloud and backend systems',
    skills: [
      { name: 'Supabase Auth, Postgres and Storage', level: 'built', evidence: { label: 'Pathway and RoadPing', href: '/projects/roadping/' } },
      { name: 'Edge Functions (Deno)', level: 'directed', evidence: { label: 'RoadPing: 15 functions', href: '/projects/roadping/' } },
      { name: 'PostGIS', level: 'directed', evidence: { label: 'RoadPing proximity', href: '/decisions/#location-bands' } },
      { name: 'Stripe Checkout and webhooks', level: 'built', evidence: { label: 'Pathway signature-verified webhook', href: '/projects/pathway/' } },
      { name: 'Prisma', level: 'directed', evidence: { label: 'HireStudio', href: '/work/#hirestudio' } },
      { name: 'Background jobs and cron workers', level: 'built', evidence: { label: 'HireStudio, Deal AI v2', href: '/decisions/#job-claims' } },
      { name: 'Vercel and Netlify deploys', level: 'built', evidence: { label: 'Pathway deployment fixes', href: '/projects/pathway/' } },
    ],
  },
  {
    id: 'networking',
    title: 'Networking',
    skills: [
      { name: 'TCP/IP and IPv4 addressing', level: 'foundational' },
      { name: 'DNS, DHCP and ICMP', level: 'foundational' },
      { name: 'Ethernet and Wi-Fi troubleshooting', level: 'foundational' },
      { name: 'Switching and routing', level: 'foundational' },
    ],
  },
  {
    id: 'security',
    title: 'Security',
    skills: [
      { name: 'Row-level security design', level: 'built', evidence: { label: 'Pathway, RoadPing', href: '/decisions/#rls-in-database' } },
      { name: 'Location-privacy threat modeling', level: 'built', evidence: { label: 'RoadPing distance bands', href: '/notes/location-privacy-distance-bands/' } },
      { name: 'Static analysis and protocol reverse engineering', level: 'built', evidence: { label: 'Cooler USB protocol', href: '/projects/asrock-rock-digital-linux/#investigation' } },
      { name: 'Least-privilege service design', level: 'built', evidence: { label: 'Cooler driver security', href: '/projects/asrock-rock-digital-linux/#security' } },
      { name: 'Webhook signature verification', level: 'built', evidence: { label: 'Pathway Stripe webhook', href: '/projects/pathway/' } },
      { name: 'Security review with regression tests (pgTAP)', level: 'directed', evidence: { label: 'Pull Up security report', href: '/projects/pull-up/' } },
      { name: 'Network security fundamentals', level: 'foundational' },
    ],
  },
  {
    id: 'ai',
    title: 'AI integration and automation',
    skills: [
      { name: 'OpenAI Responses API with structured output', level: 'built', evidence: { label: 'Pathway job fit', href: '/decisions/#untrusted-model-output' } },
      { name: 'Output validation and prompt constraints', level: 'built', evidence: { label: 'Model output note', href: '/notes/model-output-is-untrusted-input/' } },
      { name: 'Provider abstraction', level: 'directed', evidence: { label: 'HireStudio src/lib/ai', href: 'https://github.com/AaravJit/HireStudio/tree/main/src/lib/ai' } },
      { name: 'Agent-driven development (Claude Code, Codex)', level: 'built', evidence: { label: 'How I build', href: '/about/#how-i-build' } },
    ],
  },
  {
    id: 'hardware',
    title: 'Hardware and troubleshooting',
    skills: [
      { name: 'PC assembly, upgrades and cooling', level: 'foundational' },
      { name: 'AMD driver validation (Mesa, RADV, Vulkan)', level: 'foundational' },
      { name: 'Hardware monitoring and fan control (CoolerControl)', level: 'foundational' },
      { name: 'USB power and wakeup troubleshooting (sysfs)', level: 'foundational' },
      { name: 'USB HID descriptors and device testing', level: 'built', evidence: rock('PROTOCOL.md', '/blob/main/PROTOCOL.md') },
      { name: 'GPU driver configuration (NVIDIA, AMD, Intel)', level: 'built', evidence: { label: 'Hyprland GPU paths', href: '/projects/aarav-hyprland/' } },
      { name: 'Laptop power and display configuration', level: 'built', evidence: { label: 'HP OmniBook profile', href: '/projects/aarav-hyprland/' } },
      { name: 'Storage and memory diagnostics', level: 'foundational' },
    ],
  },
  {
    id: 'workflow',
    title: 'Developer workflow and tooling',
    skills: [
      { name: 'Git and pull-request review', level: 'built', evidence: { label: 'GitHub profile', href: 'https://github.com/AaravJit' } },
      { name: 'GitHub Actions', level: 'built', evidence: { label: 'This site’s CI and deploy', href: 'https://github.com/AaravJit/Aaravjit.github.io/tree/main/.github/workflows' } },
      { name: 'iOS CI with signed archives', level: 'directed', evidence: { label: 'Pull Up TestFlight workflow', href: 'https://github.com/AaravJit/pull-up/tree/main/.github/workflows' } },
      { name: 'Technical writing', level: 'built', evidence: { label: 'Engineering notes', href: '/notes/' } },
    ],
  },
];

/** Things worth learning next. Deliberately kept out of the skills above. */
export const roadmap: readonly { name: string; why: string }[] = [
  { name: 'C and systems programming', why: 'Most systems and infrastructure roles expect C or C++ fundamentals; no project here shows them yet.' },
  { name: 'Linux kernel internals', why: 'Processes, memory, file systems and networking from the kernel side. My cooler driver uses kernel interfaces from user space; I haven’t written kernel code.' },
  { name: 'Containers and Kubernetes', why: 'Standard deployment substrate for infrastructure roles; not used in any project yet.' },
  { name: 'Windows hardening and PowerShell automation', why: 'A planned read-only audit script for Windows 11, mapped to CIS benchmark items.' },
  { name: 'Performance measurement', why: 'Profiling and benchmarking real code paths, not just simulations.' },
  { name: 'CompTIA Security+ or Network+', why: 'Common requirement for IT and security roles. Not started; not claimed.' },
];
