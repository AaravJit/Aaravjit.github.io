'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Section menu for long pages. On wide screens it is a sidebar that marks the section being read;
 * on small ones it is a collapsed "On this page" menu that stays under the header.
 */
export default function SectionNav({ sections }: { sections: readonly { id: string; label: string }[] }) {
  const [active, setActive] = useState<string | null>(null);
  const menu = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => { for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id); },
      // A thin band near the top of the viewport, so exactly one section is "current".
      { rootMargin: '-20% 0px -75% 0px' },
    );
    for (const { id } of sections) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, [sections]);

  const list = (
    <ol>
      {sections.map((s) => (
        <li key={s.id}><a href={`#${s.id}`} aria-current={active === s.id ? 'true' : undefined} onClick={() => { if (menu.current) menu.current.open = false; }}>{s.label}</a></li>
      ))}
    </ol>
  );
  return (
    <>
      <nav className="toc toc-wide" aria-label="On this page">{list}</nav>
      <details className="toc toc-menu" ref={menu}>
        <summary>On this page{active ? <span>{sections.find((s) => s.id === active)?.label}</span> : null}</summary>
        <nav aria-label="On this page">{list}</nav>
      </details>
    </>
  );
}
