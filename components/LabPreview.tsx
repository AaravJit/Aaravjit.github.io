import { simulate, DEFAULT_CONFIG } from '../lib/scheduler/simulate';

/**
 * A still of the Engineering Lab's worker timeline. It runs the real simulator at build time, so the
 * picture is actual output for the settings in the caption, and it ships no JavaScript.
 */
export const previewConfig = { ...DEFAULT_CONFIG, workers: 6, jobCount: 80, failureRate: 0.25 };

export default function LabPreview() {
  const { attempts, metrics } = simulate(previewConfig);
  const [width, lane, gap] = [720, 30, 6];
  const height = previewConfig.workers * (lane + gap) - gap;
  const x = (t: number) => (t / metrics.makespanMs) * width;
  const bars = (ok: boolean) => attempts.filter((a) => a.ok === ok).map((a) => `M${x(a.start).toFixed(1)} ${a.worker * (lane + gap)}h${Math.max(1, x(a.end) - x(a.start) - 1.5).toFixed(1)}v${lane}h-${Math.max(1, x(a.end) - x(a.start) - 1.5).toFixed(1)}z`).join('');
  const failed = attempts.filter((a) => !a.ok).length;
  return (
    <figure className="visual">
      <div className="screen lab-still">
        <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={`Simulated worker timeline: ${attempts.length} attempts on ${previewConfig.workers} workers, ${failed} of them failed and retried or dead-lettered.`}>
          {Array.from({ length: previewConfig.workers }, (_, w) => <rect key={w} className="l-lane" x="0" y={w * (lane + gap)} width={width} height={lane} />)}
          <path className="l-ok" d={bars(true)} />
          <path className="l-fail" d={bars(false)} />
        </svg>
      </div>
      <figcaption>
        <span className="key key-ok">Succeeded</span> <span className="key key-fail">Failed</span> Simulator output: {previewConfig.jobCount} jobs on {previewConfig.workers} workers with a {previewConfig.failureRate * 100}% attempt failure rate.
      </figcaption>
    </figure>
  );
}
