# Changelog

Notable changes to the portfolio. Dates are in America/Los_Angeles.

## Unreleased: ASRock Rock Digital Linux Driver (December 2026)

- New case study for the cooler display driver: problem, investigation, protocol, architecture, implementation, security, and results split into verified on hardware, tested in software and not verified.
- The driver leads the home page in its own section, with a data path diagram that runs across on wide screens and down on phones.
- It also appears on the work, skills, recruiter, about and timeline pages and in the GitHub feed. Résumé content is unchanged; the PDFs were regenerated because the timeline file they share changed.
- Case study repository buttons now read "GitHub repository".

## Unreleased: redesign and content update (December 2026)

### Content
- Walmart is now July 2024 to December 2026, stored to the day, with past-tense descriptions on every page and résumé. Regression tests hold the dates, the fixed duration and the wording.
- Home page: one hero with evidence beside it, four featured projects told as problem, part, solution and result, a practical IT section and résumé downloads. Role views change the picture, evidence, skills and project order.
- Practical IT section covers Fedora Linux as the primary system, the current desktop, firmware, drivers, storage, monitoring and USB power, all labeled as personal hands-on work. The IT support résumé gains a section with the same label.
- Fall 2026 courses are listed by number, without claiming completion.
- Recruiter page leads with a one-screen overview; role details open on request and the old deep links open the right one. Prints as one page.
- One AI disclosure sentence with a link to the full explanation, instead of a disclaimer on every page.
- Case studies open with a four-part summary and gain a section menu, real Pull Up simulator captures, a RoadPing diagram drawn to scale and what the Hyprland restore step can't undo. Absolute claims were checked against the repositories and qualified.
- GitHub feed shows a chosen list of project repositories with GitHub's own push times.

### Design
- New visual system from my own desktop's palette: one variable typeface, flat surfaces, rows instead of cards, no blur or gradients. Larger type on very wide displays.
- Résumés use Arial-compatible embedded fonts, real links and at least 9.5 pt text; IT support puts experience first.

### Technical
- Responsive WebP images through a small static loader, per-page canonical and link-preview data, new preview cards.
- Dependencies updated within their ranges; `npm audit` reports 0.
- Site check also fails on a missing preview image; the résumé build fails if a PDF is longer than one page.

## November 2026: portfolio rebuild

Released 2026-11-13.

### Platform and security
- Upgraded Next.js 14.2 → 16.4 and React 18 → 19 to clear a critical Next.js advisory. Production dependencies report 0 known vulnerabilities (`npm audit --omit=dev`).
- Moved linting to ESLint 9 flat config; added Vitest; Node 20.9+ required.
- `sitemap.xml` and `robots.txt` are now generated from the route list instead of hand-edited.
- New CI workflow runs type check, lint, unit tests, build, post-build site checks and the résumé freshness check on every pull request. The deploy workflow runs the same checks before publishing and rebuilds monthly.

### Release hardening
- Résumé PDF build now serves `out/` from a loopback-only static server (`scripts/static-server.mjs`) that only answers GET/HEAD, rejects malformed URLs, `..` segments and symlinks that leave the export, and always closes Chromium and the server. Private résumé copies must be written outside the repository. PDFs are byte-for-byte reproducible. 19 regression tests.
- GitHub Actions: least-privilege permissions, actions pinned to commit SHAs, Dependabot for actions and npm. Pull requests only run checks; only `main` can deploy.
- GitHub feed rebuilds repository links from validated names instead of trusting API URLs, caps descriptions, versions its cache and shows a clear message when the API is rate-limited.
- Scheduler share links ignore out-of-range values. JSON-LD escapes `<`.
- Dev-only dependency advisories cleared (`npm audit` reports 0).

### Role views
- Home page "View as" selector: `/?focus=it`, `systems`, `software` or `security` adapts the headline, summary, skills, project order, evidence and the résumé download to that role. Missing or unknown values show the general view. Applied before first paint, works with back/forward, no reload. One source of truth in `data/resume.ts` and `lib/focus.ts`.

### Design
- New dark-first design system with a light theme, theme toggle without a flash on load, and print styles.
- Command palette (Ctrl/Cmd + K or `/`) for jumping to any page, project, decision or note.

### Content
- Home page rebuilt around evidence: what each area of work is, which project backs it, and each project's biggest limitation.
- New pages: Work, About (including how I build with AI coding agents), Timeline, Skills (with evidence levels and a learning roadmap), Decisions (10 architecture decision records), Notes (4 engineering write-ups), Recruiters (one-page summary with role-specific résumés).
- New case study: Pull Up. Existing case studies (Aarav Hyprland, Pathway, RoadPing, WrenchAI) restructured as problem, role, architecture, decision, validation, limits and next steps.
- Interactive architecture diagrams on case studies.
- GitHub activity feed fetched live from the public API.

### Engineering Lab
- Job-queue scheduler simulator: deterministic, seeded discrete-event simulation with FIFO / shortest-first / priority scheduling, retries with capped exponential backoff and jitter, and dead-lettering. Shareable URLs. Labelled as a simulation. 20 unit tests.

### Dates
- Every date is computed from canonical records with explicit precision, in Pacific time, and updates in the browser without a hydration mismatch. See [docs/date-system.md](docs/date-system.md). 24 unit tests.

### Résumé
- Four résumé versions (systems, software, IT support, security) generated from the same data as the site and printed to one-page, tagged PDFs. A check fails the build if the PDFs are older than their data.

### Corrections
- RoadPing: nearby drivers are returned as distance bands, not coordinates rounded to 50 m; migration count updated to 13.
- Pull Up: described as the native Swift app it now is, with its security assessment, test counts and App Store Connect upload, and its limits (no device testing yet, no production backend).
- Education dates and wording aligned with the timeline data; removed a structured-data claim of alumni status.
- Claims that couldn't be verified from a repository were removed or softened.

### Review corrections (13 Nov 2026)
- Walmart title is now "Digital Personal Shopper (Online Grocery Pickup)". Start stays June 2024 at month precision, the only precision any record supports.
- American River College Fall 2026 enrollment confirmed.
- Pull Up: the case study says the repository root is still the original Expo prototype and the Swift app lives in `native/ios`, attributes commits (about 300 of 341 by AI agents, 41 merges by Aarav), and describes the App Store Connect milestone as an accepted upload with processing unconfirmed, citing `docs/PROGRESS.md`.
- BeamNG.Earth added as a scoped open-source contribution (three PRs in Aarav's fork of TecnaGamer's project), not as Aarav's own project.
- Removed the claim that Aarav's current machine runs Windows 11; the site no longer states a current primary OS.
- Résumés now show Aarav's professional email; the phone number stays off every public file. The site check allows that one address and still fails on any other email or phone number.
- Engineering notes carry a "written" month and a null publication date until they actually go live; a test fails on a future publication date.
- Mobile home page: removed a below-the-fold image preload, and phones skip the hero grid and entrance motion. Median simulated LCP with compression went from 2.52 s (before the rebuild) to 2.25 s.
- Recruiter page: a "Qualifications by role" section with a standalone card for IT support, systems, software engineering and cybersecurity, each with its skills, evidence and résumé, linked from the top of the page and the command palette.
