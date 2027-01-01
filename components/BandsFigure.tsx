import { useId } from 'react';

/**
 * What RoadPing's server knows about a nearby driver next to what another driver is told.
 * Band edges (800, 1600 and 3200 m) and the ~250 m grid are the values in migration 012.
 * A diagram, labelled as one: the project has no real-device captures yet.
 */
export default function BandsFigure() {
  const grid = useId(); // unique per copy: a pattern inside a hidden role view doesn't paint
  const scale = 0.0335; // px per metre
  const [r1, r2, r3] = [800, 1600, 3200].map((m) => m * scale);
  const left = { x: 128, y: 150 };
  const right = { x: 392, y: 150 };
  const target = { dx: 33, dy: -24 };
  const ring = `M ${right.x} ${right.y - r2} a ${r2} ${r2} 0 1 0 0.01 0 Z M ${right.x} ${right.y - r1} a ${r1} ${r1} 0 1 0 0.01 0 Z`;
  return (
    <figure className="visual">
      <div className="screen bands">
        <svg viewBox="0 0 520 310" role="img" aria-label="Two maps side by side. On the left, what the server knows: the exact position of another driver. On the right, what a nearby driver is told: only that the other driver is somewhere in the ring between 800 and 1600 metres.">
          <defs>
            <pattern id={grid} width={250 * scale} height={250 * scale} patternUnits="userSpaceOnUse"><path d={`M ${250 * scale} 0 H 0 V ${250 * scale}`} className="b-grid" /></pattern>
          </defs>
          <text x="22" y="28" className="b-title">What the server knows</text>
          <text x="286" y="28" className="b-title">What another driver is told</text>
          <rect x="22" y="42" width="212" height="216" fill={`url(#${grid})`} className="b-frame" />
          <circle cx={left.x} cy={left.y} r="4" className="b-you" />
          <line x1={left.x} y1={left.y} x2={left.x + target.dx} y2={left.y + target.dy} className="b-line" />
          <circle cx={left.x + target.dx} cy={left.y + target.dy} r="5" className="b-target" />
          <rect x="286" y="42" width="212" height="216" className="b-frame" fill="none" />
          <path d={ring} className="b-band" fillRule="evenodd" />
          {[r1, r2, r3].map((r) => <circle key={r} cx={right.x} cy={right.y} r={r} className="b-ring" />)}
          <circle cx={right.x} cy={right.y} r="4" className="b-you" />
          <text x="22" y="282" className="b-code">exact position, one table</text>
          <text x="22" y="298" className="b-code">no client role can read</text>
          <text x="286" y="282" className="b-code">800m_to_1600m</text>
          <text x="286" y="298" className="b-code">held for 30 seconds</text>
        </svg>
      </div>
      <figcaption>Diagram, to scale, using the band edges from the database migration.</figcaption>
    </figure>
  );
}
