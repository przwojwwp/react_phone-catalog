import { useEffect, useState } from 'react';

export const usePrefersReducedMotion = () => {
  const query = '(prefers-reduced-motion: reduce)';

  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window === 'undefined') return false;

    return window.matchMedia(query).matches;
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia(query);

    const updatePrefersReducedMotion = () =>
      setPrefersReducedMotion(mediaQuery.matches);

    updatePrefersReducedMotion();

    mediaQuery.addEventListener('change', updatePrefersReducedMotion);

    return () =>
      mediaQuery.removeEventListener('change', updatePrefersReducedMotion);
  }, [query]);

  return prefersReducedMotion;
};
