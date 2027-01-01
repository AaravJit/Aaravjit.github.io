'use client';

import { useEffect, useRef, type ReactNode } from 'react';

/**
 * One native <details> per role. Links such as /recruiters/#role-systems open the matching one,
 * because browsers scroll to a closed <details> but don't open it.
 */
export default function RoleDetails({ roles }: { roles: readonly { id: string; label: string; summary: string; body: ReactNode }[] }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const openTarget = () => {
      const id = window.location.hash.slice(1);
      if (!id.startsWith('role-')) return;
      const target = document.getElementById(id);
      if (target instanceof HTMLDetailsElement && root.current?.contains(target)) {
        target.open = true;
        target.scrollIntoView({ block: 'start' });
      }
    };
    openTarget();
    window.addEventListener('hashchange', openTarget);
    return () => window.removeEventListener('hashchange', openTarget);
  }, []);

  return (
    <div className="role-details" ref={root}>
      {roles.map((role) => (
        <details key={role.id} id={`role-${role.id}`}>
          <summary><h3>{role.label}</h3></summary>
          <p className="role-summary">{role.summary}</p>
          {role.body}
        </details>
      ))}
    </div>
  );
}
