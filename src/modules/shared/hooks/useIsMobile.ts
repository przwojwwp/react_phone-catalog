import { useEffect, useState } from 'react';

import variables from '@/styles/exportedVariables.module.scss';

export const useIsMobile = (
  breakpoint = parseFloat(variables['breakpoint-tablet']),
) => {
  const query = `(min-width: ${breakpoint}px)`;

  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window === 'undefined') return false;

    return !window.matchMedia(query).matches;
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia(query);

    const updateIsMobile = () => setIsMobile(!mediaQuery.matches);

    updateIsMobile();

    mediaQuery.addEventListener('change', updateIsMobile);

    return () => mediaQuery.removeEventListener('change', updateIsMobile);
  }, [query]);

  return isMobile;
};
