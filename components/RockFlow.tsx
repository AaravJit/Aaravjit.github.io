'use client';

import { useEffect, useRef } from 'react';

const steps = [
  { layer: 'Kernel', name: 'CPU sensor', via: 'k10temp, Tctl', value: '39.2°C', detail: 'The kernel’s k10temp driver reads the AMD CPU’s control temperature.' },
  { layer: 'Kernel interface', name: 'hwmon', via: '/sys/class/hwmon', value: '39200', detail: 'The reading appears as a file, in thousandths of a degree.' },
  { layer: 'User space', name: 'Python service', via: 'rock-display.py, systemd', value: '39', detail: 'The service checks the range, rounds it and builds a 65-byte report.' },
  { layer: 'USB', name: 'USB HID', via: '/dev/hidrawN, 26ce:0a14', value: '20 01 00 00 00 00 27', detail: 'The report goes out through hidraw. 0x27 is 39 in hexadecimal.' },
  { layer: 'Cooler', name: 'AIO display', via: 'Rock 360 Digital', value: '39°C', detail: 'The display shows the number and sends back a reply, which the service waits for.' },
] as const;

/**
 * One temperature update, from the CPU sensor to the cooler. The numbers are the example values in
 * the driver's unit tests and PROTOCOL.md. The compact form runs across when its container is
 * wide; otherwise steps run down. They light up in order once, the first time the diagram is seen.
 */
export default function RockFlow({ detailed = false }: { detailed?: boolean }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const figure = ref.current;
    if (!figure) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      figure.dataset.seen = '';
      observer.disconnect();
    }, { threshold: 0.4 });
    observer.observe(figure);
    return () => observer.disconnect();
  }, []);
  return (
    <figure className={detailed ? 'visual flow' : 'visual flow flow-compact'} ref={ref}>
      <ol className="flow-steps" aria-label="Path of one temperature update, from the CPU sensor to the cooler’s display">
        {steps.map((step) => (
          <li key={step.name}>
            <span className="flow-layer">{step.layer}</span>
            <b>{step.name}</b>
            <span className="flow-via">{step.via}</span>
            <code className="flow-value">{step.value}</code>
            {detailed && <span className="flow-detail">{step.detail}</span>}
          </li>
        ))}
      </ol>
      <figcaption>Diagram with the example values from the driver’s tests and protocol notes, not a live reading.</figcaption>
    </figure>
  );
}
