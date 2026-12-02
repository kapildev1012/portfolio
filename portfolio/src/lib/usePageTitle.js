import { useEffect } from 'react';

const DEFAULT_TITLE = 'Kapil Dev — Full-Stack Engineer & MERN Specialist';

/** Sets the browser tab title for a page and restores the default on leave. */
export function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · Kapil Dev` : DEFAULT_TITLE;
    return () => { document.title = DEFAULT_TITLE; };
  }, [title]);
}
