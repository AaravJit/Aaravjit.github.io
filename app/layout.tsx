import { focusScript } from '../lib/focus';
import type { Metadata, Viewport } from 'next';
import { Archivo, JetBrains_Mono } from 'next/font/google';
import SiteFooter from '../components/SiteFooter';
import SiteHeader from '../components/SiteHeader';
import { themeScript } from '../lib/theme';
import { profile } from '../data/profile';
import './globals.css';

/** One variable family for everything: headings use its width axis, so there is no second display font to load. */
const archivo = Archivo({ subsets: ['latin'], display: 'swap', axes: ['wdth'], variable: '--font-archivo' });
const mono = JetBrains_Mono({ subsets: ['latin'], display: 'swap', variable: '--font-mono', weight: ['400', '500'], preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(profile.url),
  title: { default: 'Aarav Jit', template: '%s | Aarav Jit' },
  applicationName: 'Aarav Jit Portfolio',
  authors: [{ name: profile.name, url: profile.url }],
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#0c1311' },
    { media: '(prefers-color-scheme: light)', color: '#f5f7f5' },
  ],
};

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  url: profile.url,
  sameAs: [profile.github, profile.linkedin],
  address: { '@type': 'PostalAddress', addressLocality: 'Sacramento', addressRegion: 'CA', addressCountry: 'US' },
  knowsAbout: ['Linux', 'TypeScript', 'PostgreSQL', 'Row-level security', 'Next.js', 'Bash', 'Python', 'Networking', 'Cybersecurity'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${archivo.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript + focusScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }} />
      </head>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
