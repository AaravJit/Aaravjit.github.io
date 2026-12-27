/**
 * Practical IT experience, for roles where the question is "can this person support our users?".
 * `basis` says where each item comes from, so nothing here reads as professional IT employment.
 */
export type Basis = 'project' | 'hands-on' | 'coursework' | 'work';

export const basisLabels: Record<Basis, string> = {
  project: 'Project',
  'hands-on': 'My own machines',
  coursework: 'Coursework',
  work: 'Retail work',
};

export const practice: readonly { area: string; detail: string; basis: Basis; link?: { label: string; href: string } }[] = [
  { area: 'Operating systems', detail: 'Installed and configured Arch Linux on a Ryzen and NVIDIA desktop and an HP OmniBook laptop. Set up and troubleshoot Windows 10 and 11.', basis: 'hands-on', link: { label: 'Linux installer', href: '/projects/aarav-hyprland/' } },
  { area: 'PC hardware', detail: 'PC building, GPU drivers, and storage and memory diagnostics.', basis: 'hands-on' },
  { area: 'Services and logs', detail: 'systemd units, drop-ins and a health-check script that reports failed services; journalctl and Event Viewer when something won’t start.', basis: 'project', link: { label: 'hypr-health', href: 'https://github.com/AaravJit/aarav-hyprland/blob/main/scripts/hypr-health' } },
  { area: 'Networking', detail: 'TCP/IP, IPv4 addressing, DNS, DHCP and ICMP fundamentals, and connectivity troubleshooting.', basis: 'coursework' },
  { area: 'Access control', detail: 'User accounts and permissions, plus database rules that decide which user can read which row, with tests.', basis: 'project', link: { label: 'Row-level security', href: '/decisions/#rls-in-database' } },
  { area: 'Customer communication', detail: 'Resolved order problems and explained substitutions in person, in a high-volume store.', basis: 'work', link: { label: 'Work history', href: '/timeline/#work' } },
  { area: 'Documentation and escalation', detail: 'Followed store procedures and escalated what needed a manager. Write install guides, decision records and troubleshooting notes for my own projects.', basis: 'work', link: { label: 'Notes', href: '/notes/' } },
];

/** Real problems from my projects, in the shape of a support ticket. */
export const cases: readonly { title: string; symptom: string; cause: string; fix: string; link: { label: string; href: string } }[] = [
  {
    title: 'The installer found an AMD GPU that wasn’t there',
    symptom: 'On a machine with no AMD hardware, setup asked which of two GPU vendors to use, and unattended runs quit.',
    cause: 'The check searched for “ati”, which also appears inside “Corporation”, so NVIDIA and Intel cards matched AMD.',
    fix: 'Read the numeric PCI vendor ID instead of the name.',
    link: { label: 'Full write-up', href: '/notes/match-the-identifier/' },
  },
  {
    title: 'One desktop’s services would start in the other',
    symptom: 'Enabling the Hyprland status bar and notification services as normal user units would also start them in KDE Plasma.',
    cause: 'systemd user units don’t know which desktop session they belong to.',
    fix: 'Add an ExecCondition drop-in that skips the unit unless the session is Hyprland.',
    link: { label: 'Case study', href: '/projects/aarav-hyprland/#reliability' },
  },
  {
    title: 'The build failed once it left my machine',
    symptom: 'Pathway’s resume parser broke the build on Vercel.',
    cause: 'The PDF library was imported at the top of the route, so the build had to load it too.',
    fix: 'Import it only when needed, on the Node.js runtime.',
    link: { label: 'Case study', href: '/projects/pathway/#role' },
  },
];
