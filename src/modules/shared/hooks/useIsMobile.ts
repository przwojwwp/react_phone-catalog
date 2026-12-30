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

    const check = () => setIsMobile(!mediaQuery.matches);

    check();

    mediaQuery.addEventListener('change', check);

    return () => mediaQuery.removeEventListener('change', check);
  }, [query]);

  return isMobile;
};
