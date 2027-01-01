/**
 * Canonical identity and contact facts. Every page and the generated résumés read from here.
 * Email and phone are deliberately absent: the public site uses LinkedIn for contact
 * (commit f13c5c2, "Use LinkedIn for public portfolio contact").
 */
export const profile = {
  name: 'Aarav Jit',
  shortName: 'AJ',
  location: 'Sacramento, California',
  locationShort: 'Sacramento, CA',
  url: 'https://aaravjit.github.io',
  github: 'https://github.com/AaravJit',
  githubUser: 'AaravJit',
  linkedin: 'https://www.linkedin.com/in/aarav-jit-499a93293/',
  /** Professional email. Shown on the résumés only (Aarav's decision, 2026-11-13); the phone number stays private. */
  resumeEmail: 'aaravjit16@gmail.com',
  portfolioRepo: 'https://github.com/AaravJit/Aaravjit.github.io',
  /** One line under the name: who I am and what I want. */
  headline: 'Cybersecurity student looking for a first role in IT support, systems, security or software.',
  intro: 'I set up and troubleshoot Linux and Windows machines, build apps that keep access rules in the database, and document how each one works and fails.',
  why:
    'When something breaks I follow it down through the logs, services, permissions, network and hardware until the cause is plain, then I write it down so it stays fixed.',
  seeking: [
    'IT and technical support',
    'Junior systems and Linux administration',
    'Security operations (entry level)',
    'Infrastructure and DevOps (junior)',
    'Software engineering (entry level)',
  ],
  availability: 'Actively seeking entry-level roles and internships in the Sacramento area, hybrid or remote.',
} as const;

/**
 * How code in these projects was produced. /about/#how-i-build carries the full version; other
 * pages show one line and link there, so nothing implies hand-written code it does not have.
 */
export const buildDisclosure = {
  short: 'I build with AI coding agents (Claude Code and OpenAI Codex). They write most of the code; I own the requirements, architecture, security rules, review, testing and debugging.',
  responsibilities: [
    ['Requirements', 'Choose the problem and write the specification for each change.'],
    ['Architecture', 'Decide how the pieces fit and where the trust boundaries are.'],
    ['Security', 'Set the access rules and what has to be tested before a merge.'],
    ['Review', 'Read each change and send back what doesn’t hold up.'],
    ['Testing and debugging', 'Run it on real hardware and real services, and trace what breaks.'],
    ['Deployment and docs', 'Handle accounts, releases, runbooks and decision records.'],
  ],
  limits: [
    'Most of the code in my recent repositories was written by those agents, on branches I reviewed and merged. Commit history in each public repository shows who wrote what, and each case study has a one-line note.',
    'WrenchAI is different: it runs on Base44, a no-code platform that generates and owns the code. My work there is product specification and testing.',
  ],
} as const;
