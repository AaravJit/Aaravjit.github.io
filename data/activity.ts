/**
 * Repositories the home page's GitHub feed may show, with one line on what each is. The feed takes
 * push times from GitHub; it never adds a repository that isn't listed here, so experiments and
 * forks don't crowd out the work this site is about.
 */
export const feedRepos: Readonly<Record<string, string>> = {
  'asrock-rock-digital-linux': 'Linux userspace driver for a USB cooler display',
  'aarav-hyprland': 'Linux desktop installer in Bash and Python',
  'pull-up': 'Native iOS app with a Supabase backend',
  RoadPing: 'Push-to-talk app for nearby drivers, with location privacy',
  HireStudio: 'Resume-tailoring prototype with queued generation jobs',
  'dealai-web': 'Deal AI web app',
  'Aaravjit.github.io': 'This site, the Engineering Lab and the résumé build',
};
