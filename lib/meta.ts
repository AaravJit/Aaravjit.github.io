import type { Metadata } from 'next';

/** Preview cards are 1200 × 630 JPEGs built by scripts/build-og.mjs. */
export type OgCard = 'default' | 'asrock-rock-digital-linux' | 'aarav-hyprland' | 'pull-up' | 'roadping' | 'pathway' | 'wrenchai';

const cardAlt: Record<OgCard, string> = {
  default: 'Aarav Jit, cybersecurity student. IT support, systems, security and software.',
  'asrock-rock-digital-linux': 'ASRock Rock Digital Linux Driver case study: an unofficial driver for a USB cooler display',
  'aarav-hyprland': 'Aarav Hyprland case study: a Linux desktop installer',
  'pull-up': 'Pull Up case study: a native iOS app with tested privacy rules',
  roadping: 'RoadPing case study: location privacy for a push-to-talk app',
  pathway: 'Pathway case study: resume tailoring with validated model output',
  wrenchai: 'WrenchAI case study: a live aviation-maintenance study platform',
};

/**
 * Title, description, canonical URL and link-preview tags for one page. Next.js replaces the
 * whole openGraph object per page, so building it here keeps every page's preview complete
 * instead of falling back to the home page's title and URL.
 */
export function pageMeta({ title, description, path, card = 'default', type = 'website' }: { title: string; description: string; path: string; card?: OgCard; type?: 'website' | 'article' }): Metadata {
  const images = [{ url: `/og/${card}.jpg`, width: 1200, height: 630, alt: cardAlt[card] }];
  const social = path === '/' ? title : `${title} | Aarav Jit`;
  return {
    title: path === '/' ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: { type, url: path, siteName: 'Aarav Jit', locale: 'en_US', title: social, description, images },
    twitter: { card: 'summary_large_image', title: social, description, images },
  };
}
