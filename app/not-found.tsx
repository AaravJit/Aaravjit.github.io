import Link from 'next/link';
import { PageHead } from '../components/ui';

export const metadata = { title: 'Page not found', description: 'This address doesn’t match a page on Aarav Jit’s portfolio.', robots: { index: false } };

export default function NotFound() {
  return (
    <>
      <PageHead title="That page doesn’t exist.">
        The address may be mistyped, or the page may have moved. Try the <Link href="/work/">work index</Link>, or press <kbd>Ctrl</kbd> <kbd>K</kbd> to search.
      </PageHead>
      <div className="wrap page-end"><Link className="btn btn-primary" href="/">Go home</Link></div>
    </>
  );
}
