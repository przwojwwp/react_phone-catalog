import { useCallback, useLayoutEffect, useMemo, useRef, useState } from 'react';

import { usePrefersReducedMotion } from '@/modules/shared/hooks';

import { useSliderAutoplay } from './useSliderAutoplay';
import { useSliderSwipe } from './useSliderSwipe';
import {
  buildSlides,
  clamp,
  clampFiniteIndex,
  getNormalizedLoopIndex,
} from '../utils/slider.utils';

type UseInfiniteSliderParams = {
  images: string[];
  autoplayMs?: number;
  startDot?: number;
};

export const useInfiniteSlider = ({
  images,
  autoplayMs = 5000,
  startDot = 0,
}: UseInfiniteSliderParams) => {
  const length = images.length;
  const hasLoop = length > 1;

  const prefersReducedMotion = usePrefersReducedMotion();

  const safeStartDot = Math.max(0, Math.min(length - 1, startDot));

  const [index, setIndex] = useState(() =>
    hasLoop ? safeStartDot + 1 : safeStartDot,
  );

  const [withTransition, setWithTransition] = useState(!prefersReducedMotion);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const indexRef = useRef(index);
  const isTransitioningRef = useRef(false);
  const resetFrameRef = useRef<number | null>(null);

  // ================= SLIDES =================
  const slides = useMemo(() => buildSlides(images, hasLoop), [images, hasLoop]);

  const updateIndex = useCallback((nextIndex: number) => {
    indexRef.current = nextIndex;
    setIndex(nextIndex);
  }, []);

  const cancelResetFrame = useCallback(() => {
    if (resetFrameRef.current !== null) {
      cancelAnimationFrame(resetFrameRef.current);
      resetFrameRef.current = null;
    }
  }, []);

  const resetTransition = useCallback(() => {
    cancelResetFrame();
    setWithTransition(false);

    if (prefersReducedMotion) {
      isTransitioningRef.current = false;
      return;
    }

    isTransitioningRef.current = true;

    resetFrameRef.current = requestAnimationFrame(() => {
      resetFrameRef.current = requestAnimationFrame(() => {
        setWithTransition(true);
        isTransitioningRef.current = false;
        resetFrameRef.current = null;
      });
    });
  }, [cancelResetFrame, prefersReducedMotion]);

  const finishImmediateJump = useCallback(
    (nextIndex: number) => {
      updateIndex(nextIndex);
      resetTransition();
    },
    [updateIndex, resetTransition],
  );

  const normalizeIndex = useCallback(() => {
    if (!hasLoop || !length) {
      isTransitioningRef.current = false;
      return;
    }

    const nextIndex = getNormalizedLoopIndex(indexRef.current, length);

    if (nextIndex === indexRef.current) {
      isTransitioningRef.current = false;
      return;
    }

    finishImmediateJump(nextIndex);
  }, [finishImmediateJump, hasLoop, length]);

  const startTransition = useCallback(
    (nextIndex: number) => {
      if (!length || isTransitioningRef.current) return false;

      const resolvedIndex = hasLoop
        ? nextIndex
        : clampFiniteIndex(nextIndex, length);

      const targetIndex =
        prefersReducedMotion && hasLoop
          ? getNormalizedLoopIndex(resolvedIndex, length)
          : resolvedIndex;

      if (targetIndex === indexRef.current) return false;

      const shouldAnimate = !prefersReducedMotion;

      isTransitioningRef.current = shouldAnimate;
      setWithTransition(shouldAnimate);
      updateIndex(targetIndex);

      return true;
    },
    [hasLoop, length, prefersReducedMotion, updateIndex],
  );

  // ================= REDUCED MOTION =================
  useLayoutEffect(() => {
    cancelResetFrame();

    const normalizedIndex = hasLoop
      ? getNormalizedLoopIndex(indexRef.current, length)
      : clampFiniteIndex(indexRef.current, length);

    setWithTransition(false);
    updateIndex(length ? normalizedIndex : 0);
    isTransitioningRef.current = false;

    return cancelResetFrame;
  }, [prefersReducedMotion, hasLoop, length, cancelResetFrame, updateIndex]);

  // ================= AUTOPLAY =================
  const { startAutoplay, stopAutoplay } = useSliderAutoplay({
    autoplayMs: prefersReducedMotion ? 0 : autoplayMs,
    hasLoop,
    slidesLength: slides.length,
    indexRef,
    normalizeIndex,
    startTransition,
  });

  // ================= TRANSITION =================
  const onTransitionEnd = useCallback(() => {
    if (prefersReducedMotion || !isTransitioningRef.current) {
      return;
    }

    normalizeIndex();
  }, [normalizeIndex, prefersReducedMotion]);

  // ================= NAV =================
  const runNavigationTransition = useCallback(
    (nextIndex: number) => {
      stopAutoplay();
      startTransition(nextIndex);
      startAutoplay();
    },
    [startTransition, startAutoplay, stopAutoplay],
  );

  const goTo = useCallback(
    (dot: number) => {
      runNavigationTransition(hasLoop ? dot + 1 : dot);
    },
    [hasLoop, runNavigationTransition],
  );

  const nextSlide = useCallback(() => {
    runNavigationTransition(indexRef.current + 1);
  }, [runNavigationTransition]);

  const prevSlide = useCallback(() => {
    runNavigationTransition(indexRef.current - 1);
  }, [runNavigationTransition]);

  const activeDot = length
    ? hasLoop
      ? getNormalizedLoopIndex(index, length) - 1
      : clampFiniteIndex(index, length)
    : 0;

  // ================= SWIPE =================
  const {
    onPointerDown,
    onPointerMove,
    onPointerUp,
    onPointerCancel,
    dragOffset,
    isDraggingRef,
  } = useSliderSwipe({
    containerRef,
    isTransitioningRef,
    startTransition,
    indexRef,
    setWithTransition,
    stopAutoplay,
    startAutoplay,
    prefersReducedMotion,
    clamp,
  });

  return {
    slides,
    index,
    withTransition: !prefersReducedMotion && withTransition,
    onTransitionEnd,
    goTo,
    nextSlide,
    prevSlide,
    activeDot,
    startAutoplay,
    stopAutoplay,
    containerRef,
    onPointerDown,
    onPointerMove,
    onPointerUp,
    onPointerCancel,
    dragOffset,
    isDraggingRef,
  };
};
