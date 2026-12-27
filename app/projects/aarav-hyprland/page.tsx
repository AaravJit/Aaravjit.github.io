import Link from 'next/link';
import ArchitectureDiagram from '../../../components/ArchitectureDiagram';
import CaseStudy from '../../../components/CaseStudy';
import { ShotImage } from '../../../components/ProjectVisual';
import { Code, external, Story } from '../../../components/ui';
import { projectBySlug } from '../../../data/projects';
import { pageMeta } from '../../../lib/meta';

const project = projectBySlug('aarav-hyprland');
const file = (path: string) => `${project.repository}/blob/main/${path}`;

export const metadata = pageMeta({
  title: 'Aarav Hyprland case study',
  description: 'A portable Arch Linux and Hyprland installer with hardware detection, a validated dry run, checksummed backups and a restore step that runs when an install fails.',
  path: '/projects/aarav-hyprland/',
  card: 'aarav-hyprland',
  type: 'article',
});

const oldDetector = `# Before: substring matching
if (
    "amd" in lowered
    or "advanced micro devices" in lowered
    or "ati" in lowered        # also true for "Corpor-ati-on"
    or "[1002:" in lowered
) and "amd" not in vendors:
    vendors.append("amd")`;

const newDetector = `PCI_VENDOR_MAP = {"10de": "nvidia", "1002": "amd", "8086": "intel"}

def detect_vendor(line: str) -> str | None:
    """Detect a display controller vendor without substring false positives."""
    # Prefer the actual PCI vendor ID, for example [10de:2882].
    for vendor_id, _device_id in re.findall(
        r"\\[([0-9a-fA-F]{4}):([0-9a-fA-F]{4})\\]", line,
    ):
        vendor = PCI_VENDOR_MAP.get(vendor_id.lower())
        if vendor:
            return vendor

    # Conservative fallback for unusual lspci output, on word boundaries.
    lowered = line.lower()
    if re.search(r"\\bnvidia\\b", lowered):
        return "nvidia"
    if re.search(r"\\badvanced micro devices\\b|\\bamd/ati\\b|\\bati technologies\\b", lowered):
        return "amd"
    if re.search(r"\\bintel\\b", lowered):
        return "intel"
    return None`;

const dropIn = `# systemd/user/waybar.service.d/10-aarav-hyprland-session.conf
[Unit]
After=graphical-session.target
PartOf=graphical-session.target

[Service]
ExecCondition=/usr/bin/sh -c 'case ":\${XDG_CURRENT_DESKTOP:-}:" in *:Hyprland:*) exit 0 ;; *) exit 1 ;; esac'`;

const rollback = `rollback() {
    if ! $backup_created || [[ -z "$backup_dir" ]]; then
        return
    fi
    echo "Installation failed after backup creation; restoring prior state..."
    python "$repo/tools/state-manager.py" restore \\
        --home "$HOME" --backup "$backup_dir" >/dev/null 2>&1 || true
    command -v hyprctl >/dev/null 2>&1 && hyprctl reload >/dev/null 2>&1 || true
}

on_exit() {
    status=$?
    trap - EXIT
    ((status == 0)) || rollback
    cleanup
    exit "$status"
}
trap on_exit EXIT`;

export default function HyprlandCaseStudy() {
  return (
    <CaseStudy
      project={project}
      lede="My Arch Linux and Hyprland desktop, rebuilt as an installer that detects the hardware, renders the right configuration, validates it before touching anything, and restores the old configuration if a later step fails."
      sections={[
        {
          id: 'problem', label: 'Problem', title: 'One desktop, two very different machines',
          body: <>
            <p>I ran Hyprland on an NVIDIA desktop and an HP OmniBook laptop. Monitor names, GPU environment variables, battery and brightness widgets, and absolute paths all differ between them, so a configuration copied from one machine breaks on the other. Hand-editing after every change didn’t scale, and a bad edit to a compositor config can leave you at a black screen.</p>
            <p><strong>Why it matters:</strong> this is a small version of a real infrastructure problem: one source of truth, many hosts with different hardware, and changes that must be safe to apply to a machine you depend on.</p>
          </>,
        },
        {
          id: 'requirements', label: 'Requirements', title: 'Constraints I set',
          body: <ul>
            <li>One command, no hand-editing per machine. Machine-specific values (<code>__HOME__</code>, <code>__MONITOR__</code>) are tokens rendered at install time.</li>
            <li>A dry run that changes nothing and shows the plan.</li>
            <li>Make failures recoverable: back up before changing configuration, and restore automatically when a later step fails.</li>
            <li>Don’t touch KDE Plasma or SDDM, which are installed on the same machines.</li>
          </ul>,
        },
        {
          id: 'architecture', label: 'Architecture', title: 'Detect, render, validate, install',
          body: <>
            <ArchitectureDiagram
              title="Aarav Hyprland installer pipeline"
              width={900}
              height={250}
              nodes={[
                { id: 'detect', label: 'detect-hardware.py', sub: 'lspci · hyprctl · /sys', x: 10, y: 30, w: 190, detail: 'Chooses a desktop or laptop profile and an NVIDIA, AMD, Intel or generic GPU path. Overridable with --profile and --gpu, or fed a JSON fixture with --hardware-json.' },
                { id: 'render', label: 'render-profile.py', sub: 'tokens → staging dir', x: 240, y: 30, w: 190, detail: 'Fills machine-specific tokens and writes a complete configuration into a staging directory, never directly into $HOME.' },
                { id: 'validate', label: 'validate-render.py', sub: 'Lua · JSON · TOML', x: 470, y: 30, w: 190, detail: 'Parses every rendered Lua, JSON and TOML file. A dry run stops here and prints the installation plan.' },
                { id: 'install', label: 'install.sh', sub: 'set -Eeuo pipefail', x: 700, y: 30, w: 190, detail: 'Takes a SHA-256 checksummed backup and the state of each systemd unit, installs, reloads, and checks hyprctl configerrors and doctor.sh.' },
                { id: 'backup', label: 'state-manager.py', sub: 'backup · restore', x: 470, y: 160, w: 190, detail: 'Captures and restores backups. Called by install.sh’s EXIT trap when a step fails after the backup, and by restore.sh by hand. It refuses to restore a backup whose checksums don’t match.' },
                { id: 'doctor', label: 'doctor.sh', sub: 'post-install checks', x: 700, y: 160, w: 190, detail: 'Re-checks the installed environment at any time; a failing check during install triggers rollback.' },
              ]}
              edges={[
                { from: 'detect', to: 'render', label: 'profile' },
                { from: 'render', to: 'validate' },
                { from: 'validate', to: 'install', label: 'plan' },
                { from: 'install', to: 'backup', label: 'on failure' },
                { from: 'install', to: 'doctor' },
              ]}
            />
            <p>Select a component to see what it does. Every script named here is in the <a href={project.repository} {...external}>repository</a>.</p>
          </>,
        },
        {
          id: 'debugging', label: 'Debugging', title: 'The detector that found AMD everywhere',
          body: <>
            <p>The first version of <a href={file('tools/detect-hardware.py')} {...external}><code>detect-hardware.py</code></a> identified GPU vendors by searching each <code>lspci</code> display-controller line for vendor names.</p>
            <Story steps={[
              ['Symptom', 'On a machine with no AMD hardware, the detector reported two GPU vendors. That sends the installer into its “Multiple GPU vendors detected” prompt, and unattended --yes runs exit instead of installing.'],
              ['Cause', 'The AMD check included the substring “ati”. lspci names vendors as “NVIDIA Corporation” and “Intel Corporation”, and “Corporation” contains “ati”, so every NVIDIA or Intel line also matched AMD.'],
              ['Fix', 'Identify the vendor from the PCI vendor ID that lspci -nn prints ([10de:…] NVIDIA, [1002:…] AMD, [8086:…] Intel), and fall back to word-boundary regexes only when no ID is present.'],
              ['Result', 'Each controller line maps to exactly one vendor, and single-vendor machines no longer get the multi-GPU prompt.'],
            ]} />
            <Code file="tools/detect-hardware.py" tone="before" code={oldDetector} />
            <Code file="tools/detect-hardware.py" href={file('tools/detect-hardware.py')} tone="after" code={newDetector} />
            <p>I wrote this up as a note: <Link href="/notes/match-the-identifier/">Match the identifier, not the name</Link>.</p>
          </>,
        },
        {
          id: 'reliability', label: 'Reliability', title: 'What happens when an install fails',
          body: <>
            <h3>Back up, then restore if a step fails</h3>
            <p>The installer runs with <code>set -Eeuo pipefail</code>. Before it changes any configuration it captures a backup with SHA-256 checksums and the previous state of each systemd unit. If the script exits with an error after that, including a failed <code>hyprctl configerrors</code> check or a failing <code>doctor.sh</code>, an <code>EXIT</code> trap restores that backup.</p>
            <Code file="install.sh" href={file('install.sh')} code={rollback} />
            <h3>What the restore step can’t undo</h3>
            <ul>
              <li>Packages: pacman installs missing packages before the backup, and they stay installed.</li>
              <li>A power loss or <code>SIGKILL</code>: the trap never runs. The backup is still on disk, so <code>restore.sh</code> with that backup’s path is the manual way back.</li>
              <li>A damaged backup: if the checksums don’t match, the restore stops and changes nothing.</li>
              <li>Its own errors: the trap currently hides them. It should report them and point to <code>restore.sh</code>.</li>
            </ul>
            <h3>Keep the other desktop out of it</h3>
            <p>Enabling Waybar or SwayNC as normal user services would start them inside Plasma too. Each service gets a drop-in with an <code>ExecCondition</code>, so systemd skips it unless the session is Hyprland.</p>
            <Code file="systemd drop-in" href={file('systemd/user/waybar.service.d/10-aarav-hyprland-session.conf')} code={dropIn} />
            <h3>Safer reloads</h3>
            <p><a href={file('scripts/hypr-safe-reload')} {...external}><code>hypr-safe-reload</code></a> copies the current config, checks every Lua file with <code>luac -p</code>, reloads, and reads <code>hyprctl configerrors</code>. If Hyprland rejects the config it restores the copy, keeps the broken files for inspection, and shows a notification. A systemd timer also snapshots the config daily.</p>
          </>,
        },
        {
          id: 'testing', label: 'Validation', title: 'How it was tested',
          body: <>
            <ul className="checklist">
              <li>Installed and used on my desktop, with an NVIDIA card at the time, and my HP OmniBook.</li>
              <li>Every install renders and validates in a dry run before anything is written.</li>
              <li>Backup and restore re-run for this page in a throwaway home directory (December 2026): after installing the Intel laptop profile and restoring, the original files were byte-identical, and a deliberately altered backup was refused.</li>
              <li>Two JSON hardware fixtures (<a href={file('tests/fixtures/intel-laptop.json')} {...external}>Intel laptop</a>, <a href={file('tests/fixtures/amd-laptop.json')} {...external}>AMD laptop</a>) render and validate profiles for hardware I don’t own.</li>
            </ul>
            <ul className="checklist todo">
              <li>No automated test suite runs in CI yet; validation is the dry run plus manual installs.</li>
              <li>The AMD and generic GPU paths have not been installed on real AMD hardware.</li>
            </ul>
          </>,
        },
        {
          id: 'outcome', label: 'Outcome', title: 'Screenshots and status',
          body: <>
            <figure className="visual">
              <div className="screen"><ShotImage shot={project.shots![0]} sizes="(max-width: 960px) calc(100vw - 32px), 860px" /></div>
              <figcaption>{project.shots![0].caption}</figcaption>
            </figure>
            <figure className="visual">
              <div className="screen terminal"><ShotImage shot={{ src: 'hyprland-terminal', alt: 'Terminal running fastfetch: Arch Linux, Hyprland 0.56.1, a 3440 by 1440 display, AMD Ryzen 5 5600X and NVIDIA GeForce RTX 4060' }} sizes="(max-width: 960px) calc(100vw - 32px), 860px" /></div>
              <figcaption>The same machine in fastfetch. Kitty takes its colors from the wallpaper through Matugen, and this site’s green comes from the same palette.</figcaption>
            </figure>
            <p>These captures show my earlier Arch setup. My primary system has been Fedora Linux since December 2026.</p>
            <p>The repository is the reference for how I structure safe, repeatable system changes.</p>
          </>,
        },
        {
          id: 'next', label: 'Next', title: 'Limitations and next steps',
          body: <ul>
            <li>Install on real AMD hardware to confirm that path.</li>
            <li>Run the dry run against both fixtures in GitHub Actions on every push.</li>
            <li>Cut a first tagged release.</li>
          </ul>,
        },
      ]}
    />
  );
}
