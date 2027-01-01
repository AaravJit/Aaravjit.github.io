import Link from 'next/link';
import LabPreview from '../../components/LabPreview';
import { PageHead } from '../../components/ui';
import { pageMeta } from '../../lib/meta';

export const metadata = pageMeta({
  title: 'Engineering Lab',
  description: 'Working, tested technical experiments by Aarav Jit, starting with a deterministic job-queue scheduler simulator.',
  path: '/lab/',
});

export default function LabPage() {
  return (
    <>
      <PageHead title="Engineering Lab">
        Small programs that run, with tests and documentation. Anything simulated is labeled as a simulation.
      </PageHead>
      <div className="wrap page-end">
        <article className="feature" aria-labelledby="scheduler-title">
          <LabPreview />
          <div className="feature-copy">
            <h2 id="scheduler-title"><Link href="/lab/scheduler/">Job queue scheduler</Link></h2>
            <p className="feature-kicker">Simulation, November 2026</p>
            <p className="lab-text">Workers pull jobs from a queue. Change the number of workers, the scheduling order, the failure rate, the retry limit and the backoff, and compare latency, throughput and dead letters on identical workloads.</p>
            <p className="feature-stack">TypeScript, 20 unit tests, runs in the browser</p>
            <div className="actions"><Link className="btn btn-primary" href="/lab/scheduler/">Open the simulator</Link></div>
          </div>
        </article>
        <section className="callout lab-next" aria-labelledby="next-title">
          <h2 id="next-title">Proposed next, not built</h2>
          <p>A row-level security explorer: which role can read which row in Pathway and RoadPing, what a SECURITY DEFINER function changes, and how a request is refused. It goes up here once it runs against a real local Postgres test suite.</p>
        </section>
      </div>
    </>
  );
}
