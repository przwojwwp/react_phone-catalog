import { type MutableRefObject, useCallback, useEffect, useRef } from 'react';

type UseSliderAutoplayParams = {
  autoplayMs?: number;
  hasLoop: boolean;
  slidesLength: number;
  indexRef: MutableRefObject<number>;
  normalizeIndex: () => void;
  startTransition: (nextIndex: number) => boolean;
};

export const useSliderAutoplay = ({
  autoplayMs,
  hasLoop,
  slidesLength,
  indexRef,
  normalizeIndex,
  startTransition,
}: UseSliderAutoplayParams) => {
  const intervalRef = useRef<number | null>(null);

  const stopAutoplay = useCallback(() => {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const startAutoplay = useCallback(() => {
    if (!autoplayMs || !hasLoop) return;
    stopAutoplay();
    intervalRef.current = window.setInterval(() => {
      startTransition(indexRef.current + 1);
    }, autoplayMs);
  }, [autoplayMs, hasLoop, startTransition, stopAutoplay, indexRef]);

  useEffect(() => {
    if (!autoplayMs || !hasLoop) {
      stopAutoplay();
      return;
    }

    const syncAutoplayWithVisibility = () => {
      if (document.hidden) {
        stopAutoplay();
        return;
      }

      if (indexRef.current <= 0 || indexRef.current >= slidesLength - 1) {
        normalizeIndex();
      }

      startAutoplay();
    };

    syncAutoplayWithVisibility();
    document.addEventListener('visibilitychange', syncAutoplayWithVisibility);

    return () => {
      document.removeEventListener(
        'visibilitychange',
        syncAutoplayWithVisibility,
      );
      stopAutoplay();
    };
  }, [
    autoplayMs,
    hasLoop,
    indexRef,
    normalizeIndex,
    slidesLength,
    startAutoplay,
    stopAutoplay,
  ]);

  return { stopAutoplay, startAutoplay };
};
