import Image from 'next/image';
import type { Project, Shot } from '../data/projects';
import manifest from '../data/images.json';
import BandsFigure from './BandsFigure';

/** One real capture at its recorded size. */
export function ShotImage({ shot, sizes, eager = false }: { shot: Pick<Shot, 'src' | 'alt'>; sizes: string; eager?: boolean }) {
  const { width, height } = manifest[shot.src];
  return <Image src={shot.src} width={width} height={height} alt={shot.alt} sizes={sizes} {...(eager ? { loading: 'eager' as const, fetchPriority: 'high' as const } : {})} />;
}

/** The project's picture: real captures where they exist, a labelled diagram for RoadPing, else nothing. */
export default function ProjectVisual({ project }: { project: Project }) {
  if (project.slug === 'roadping') return <BandsFigure />;
  const shots = project.shots;
  if (!shots?.length) return null;
  if (shots.length > 1) {
    return (
      <figure className="visual">
        <div className="phones">{shots.map((shot) => <ShotImage key={shot.src} shot={shot} sizes="(max-width: 900px) 30vw, 220px" />)}</div>
        <figcaption>{shots.map((s) => s.caption).join(', ')}. iOS Simulator captures from CI, with demo data.</figcaption>
      </figure>
    );
  }
  return (
    <figure className="visual">
      <div className="screen"><ShotImage shot={shots[0]} sizes="(max-width: 900px) calc(100vw - 32px), 720px" /></div>
      <figcaption>{shots[0].caption}</figcaption>
    </figure>
  );
}
