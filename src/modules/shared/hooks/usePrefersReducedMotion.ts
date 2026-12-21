import { useEffect, useState } from 'react';

export const usePrefersReducedMotion = () => {
  const query = '(prefers-reduced-motion: reduce)';

  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window === 'undefined') return false;

    return window.matchMedia(query).matches;
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia(query);

    const check = () => setPrefersReducedMotion(mediaQuery.matches);

    check();

    mediaQuery.addEventListener('change', check);

    return () => mediaQuery.removeEventListener('change', check);
  }, [query]);

  return prefersReducedMotion;
};
