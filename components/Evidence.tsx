import Link from 'next/link';
import type { Highlight } from '../data/resume';
import { external } from './ui';

/** Short, checkable facts; each one links to where it can be checked. */
export default function Evidence({ items, label }: { items: readonly Highlight[]; label: string }) {
  return (
    <ul className="evidence" aria-label={label}>
      {items.map((item) => {
        const body = <><b>{item.title}</b><span>{item.detail}</span></>;
        return <li key={item.title}>{item.href.startsWith('http') ? <a href={item.href} {...external}>{body}</a> : <Link href={item.href}>{body}</Link>}</li>;
      })}
    </ul>
  );
}
