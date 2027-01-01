import CaseStudy from '../../../components/CaseStudy';
import RockFlow from '../../../components/RockFlow';
import { Code, external } from '../../../components/ui';
import { projectBySlug } from '../../../data/projects';
import { pageMeta } from '../../../lib/meta';

const project = projectBySlug('asrock-rock-digital-linux');
const file = (path: string) => `${project.repository}/blob/main/${path}`;

export const metadata = pageMeta({
  title: 'ASRock Rock Digital Linux Driver case study',
  description: 'An unofficial Linux userspace driver for the display on an ASRock Rock Digital liquid cooler: USB HID protocol analysis, a sandboxed systemd service, and what was verified on real hardware.',
  path: '/projects/asrock-rock-digital-linux/',
  card: 'asrock-rock-digital-linux',
  type: 'article',
});

const packet = `def temperature_packet(celsius):
    if not isinstance(celsius, int) or not 0 <= celsius <= 125:
        raise ValueError("Invalid CPU temperature, refusing to send")
    report = bytearray(REPORT_SIZE)
    report[0] = 0x20
    report[1] = 0x01  # CPU temperature only
    report[5:7] = celsius.to_bytes(2, "big")
    return bytes(report)`;

const reconnect = `# Reopen after USB resets, sleep/resume, and temporary sensor failures.
while not STOP.is_set():
    try:
        session(args.interval)
    except (OSError, RuntimeError, ValueError) as exc:
        if not STOP.is_set():
            LOG.warning("%s; retrying in 5 seconds", exc)
            STOP.wait(5)`;

const openDevice = `def open_device():
    device, entry = find_device()
    fd = os.open(device, os.O_RDWR | os.O_NONBLOCK | os.O_CLOEXEC | os.O_NOFOLLOW)
    try:
        info = os.fstat(fd)
        expected = (entry / "dev").read_text().strip()
        actual = f"{os.major(info.st_rdev)}:{os.minor(info.st_rdev)}"
        if not stat.S_ISCHR(info.st_mode) or expected != actual:
            raise RuntimeError("HID device changed while opening")
        return fd, device
    except BaseException:
        os.close(fd)
        raise`;

const unit = `[Service]
Type=simple
DynamicUser=yes
SupplementaryGroups=rockdisplay
ExecStart=/usr/bin/python3 /usr/local/libexec/asrock-rock-display/rock-display.py --interval 1
Restart=on-failure
RestartSec=5s
NoNewPrivileges=yes
ProtectSystem=strict
ProtectHome=yes
PrivateTmp=yes
ProtectKernelTunables=yes
ProtectKernelModules=yes
ProtectControlGroups=yes
RestrictAddressFamilies=AF_UNIX
CapabilityBoundingSet=
AmbientCapabilities=`;

const udev = `SUBSYSTEM=="hidraw", ATTRS{idVendor}=="26ce", ATTRS{idProduct}=="0a14", GROUP="rockdisplay", MODE="0660"`;

export default function RockDriverCaseStudy() {
  return (
    <CaseStudy
      project={project}
      lede="An unofficial, native Linux driver that shows the live CPU temperature on the display of an ASRock Rock Digital liquid cooler. No Wine, no vendor software at runtime and no custom kernel module."
      sections={[
        {
          id: 'problem', label: 'Problem', title: 'A display that depended on Windows',
          body: <>
            <p>The Rock Digital cooler has a small display for the CPU temperature, but the cooler doesn’t measure it. Software on the PC has to send the number over USB, and the manufacturer’s utility for that is a Windows application. I had moved my desktop to Fedora Linux and found no confirmed manufacturer support for this display there.</p>
            <p><strong>Why it matters:</strong> the hardware was fine. What was missing was knowing how to talk to it, and a safe way to keep a program doing that in the background.</p>
            <p className="callout">This is an independent community project. It is not an ASRock product, and ASRock does not support or endorse it.</p>
          </>,
        },
        {
          id: 'investigation', label: 'Investigation', title: 'Working out what the cooler expects',
          body: <>
            <ul>
              <li><strong>Identify the device.</strong> The cooler appears on USB as <code>26ce:0a14</code>, a Human Interface Device, the same class as keyboards and mice. Linux already exposes those to programs through <code>hidraw</code>, so no kernel module was needed.</li>
              <li><strong>Read its descriptors.</strong> They give the report IDs and sizes: 65 bytes out and 64 bytes back, counting the ID.</li>
              <li><strong>Analyze the Windows utility.</strong> Static analysis of version 1.0.4.8 showed which report carries the temperature and how the bytes are laid out.</li>
              <li><strong>Confirm on the hardware.</strong> An identification request came back with the expected report ID, and temperature reports then changed the display.</li>
            </ul>
            <h3>The temperature report</h3>
            <dl className="rows">
              <div><dt>Byte 0</dt><dd><code>20</code>, the telemetry report ID</dd></div>
              <div><dt>Byte 1</dt><dd><code>01</code>, show the CPU temperature only</dd></div>
              <div><dt>Bytes 2–4</dt><dd>Zero: Celsius, no alarm, reserved</dd></div>
              <div><dt>Bytes 5–6</dt><dd>Whole degrees, high byte first. 39°C is <code>00 27</code></dd></div>
              <div><dt>Bytes 7–64</dt><dd>Zero: other metrics and padding</dd></div>
            </dl>
            <p>Not everything is decoded. Replies start with <code>21</code>, but two variants came back during successful updates and I don’t know what the difference means. The driver checks the ID and doesn’t guess at the rest. <a href={file('PROTOCOL.md')} {...external}>PROTOCOL.md</a> records both what is known and what isn’t, and the repository contains no vendor software or decompiled code.</p>
          </>,
        },
        {
          id: 'architecture', label: 'Architecture', title: 'From the CPU sensor to the cooler',
          body: <>
            <RockFlow detailed />
            <p>Two pieces of Linux surround that path. <strong>systemd</strong> starts the service, restarts it if it fails and limits what it can do. A <strong>udev</strong> rule gives the service’s group access to the cooler, and only the cooler.</p>
          </>,
        },
        {
          id: 'implementation', label: 'Implementation', title: 'One Python file, standard library only',
          body: <>
            <p>The driver sends one update a second by default. It finds the sensor and the cooler by identity each time it connects, because names like <code>hwmon4</code> and <code>/dev/hidraw10</code> can change between boots. If it finds no match, or more than one, it stops instead of picking.</p>
            <Code file="rock-display.py" href={file('rock-display.py')} code={packet} />
            <p>After any device or sensor error, the driver closes the connection, waits five seconds and starts again from discovery.</p>
            <Code file="rock-display.py, main loop" href={file('rock-display.py')} code={reconnect} />
            <p>It also has a dry run that never opens the USB device, a one-shot mode for a first test, an <a href={file('install.sh')} {...external}>installer</a> and an <a href={file('uninstall.sh')} {...external}>uninstaller</a>.</p>
          </>,
        },
        {
          id: 'security', label: 'Security', title: 'Small permissions for a small job',
          body: <>
            <p>Writing raw reports to USB hardware normally needs root. A background service that shows a number shouldn’t have it.</p>
            <h3>Limit who can reach the device</h3>
            <p>The udev rule matches the cooler’s vendor and product ID, so the group gets this device and no keyboard or other HID hardware.</p>
            <Code file="70-asrock-rock-display.rules" href={file('70-asrock-rock-display.rules')} code={udev} />
            <h3>Limit what the service can do</h3>
            <p>systemd creates a temporary user for it, removes every capability, makes the file system read-only, hides home directories and blocks network sockets.</p>
            <Code file="asrock-rock-display.service" href={file('asrock-rock-display.service')} code={unit} />
            <h3>Limit what gets sent</h3>
            <p>The code can send only two report types, identification and temperature, and rejects readings outside 0–125°C. Firmware, pump, fan and lighting commands are not implemented. Before writing, it confirms that the file it opened is still the device it found:</p>
            <Code file="rock-display.py" href={file('rock-display.py')} code={openDevice} />
            <h3>Possible future improvements</h3>
            <p>Today, device access is limited in two places: the driver only looks for this USB vendor and product ID, and udev gives the service’s group permission for this device alone. systemd could add a second layer, with a <code>DeviceAllow</code> list that blocks other device files and a system call filter. Neither is implemented yet.</p>
            <p>The installer itself needs root, and its steps are short enough to read first.</p>
          </>,
        },
        {
          id: 'results', label: 'Results', title: 'What is verified, and what isn’t',
          body: <>
            <h3>Verified on real hardware</h3>
            <ul className="checklist">
              <li>All 10 consecutive temperature updates in the first test got a valid reply, at 36–40°C.</li>
              <li>The setup was a Rock 360 Digital (<code>26ce:0a14</code>) and a Ryzen 5 5600X on Fedora Linux.</li>
              <li>The installed systemd service started and ran as an unprivileged user.</li>
              <li>It used about 8.4 MB of RAM at startup. That is one observation, not a benchmark.</li>
            </ul>
            <h3>Tested in software only</h3>
            <ul className="checklist">
              <li>All three <a href={file('test_driver.py')} {...external}>unit tests</a> pass. They cover packet encoding, sensor and device discovery, and replies with a timeout, using simulated files and a simulated device.</li>
            </ul>
            <h3>Written, but not verified on hardware</h3>
            <ul className="checklist todo">
              <li>Starting again after a reboot. The service is enabled for it, but this hasn’t been independently checked.</li>
              <li>Recovering after suspend and resume, or after the USB device disappears.</li>
            </ul>
            <h3>Untested or unsupported</h3>
            <ul className="checklist todo">
              <li>Other Rock models. They may not use the same USB ID or protocol.</li>
              <li>Intel CPUs. The driver looks for AMD’s <code>k10temp</code> sensor only.</li>
              <li>Fahrenheit, alarms and the display’s other metrics.</li>
            </ul>
            <p>The display is informational. The PC’s own thermal protection doesn’t depend on it.</p>
          </>,
        },
        {
          id: 'skills', label: 'Skills shown', title: 'My part, and what it demonstrates',
          body: <>
            <p>I built this with AI assistance. The hardware testing, troubleshooting and validation were mine, done on my own desktop with the physical cooler. An AI tool can suggest what the bytes mean; only the cooler can confirm it.</p>
            <dl className="rows">
              <div><dt>Reverse engineering</dt><dd>Static analysis of a Windows utility, and a USB protocol documented with its unknowns.</dd></div>
              <div><dt>Security</dt><dd>Least privilege, input checks before a hardware write, and a narrow set of allowed commands.</dd></div>
              <div><dt>Linux administration</dt><dd>systemd, udev, groups, sysfs and logs, with an installer and an uninstaller.</dd></div>
              <div><dt>Hardware interoperability</dt><dd>A Windows-oriented device working on Linux through standard kernel interfaces.</dd></div>
              <div><dt>Software development</dt><dd>A dependency-free Python service with unit tests, documentation and an MIT license.</dd></div>
            </dl>
          </>,
        },
        {
          id: 'next', label: 'Next', title: 'Next steps',
          body: <ul>
            <li>Check startup after a reboot, and recovery after suspend and a USB disconnect, then record the results.</li>
            <li>Consider systemd-level device restrictions and system call filtering as a second layer.</li>
            <li>Run the unit tests in GitHub Actions on every push.</li>
            <li>Get reports from people with other Rock Digital coolers before claiming support for them.</li>
          </ul>,
        },
      ]}
    />
  );
}
