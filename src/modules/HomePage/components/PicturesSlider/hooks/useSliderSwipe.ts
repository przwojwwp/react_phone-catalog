import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type Dispatch,
  type MutableRefObject,
  type PointerEvent,
  type RefObject,
  type SetStateAction,
} from 'react';

type UseSliderSwipeParams = {
  containerRef: RefObject<HTMLDivElement | null>;
  isTransitioningRef: MutableRefObject<boolean>;
  startTransition: (nextIndex: number) => boolean;
  indexRef: MutableRefObject<number>;
  setWithTransition: Dispatch<SetStateAction<boolean>>;
  stopAutoplay: () => void;
  startAutoplay: () => void;
  prefersReducedMotion: boolean;
  clamp: (value: number, max: number) => number;
};

export const useSliderSwipe = ({
  containerRef,
  isTransitioningRef,
  startTransition,
  indexRef,
  setWithTransition,
  stopAutoplay,
  startAutoplay,
  prefersReducedMotion,
  clamp,
}: UseSliderSwipeParams) => {
  const [dragOffset, setDragOffset] = useState(0);

  const pointerIdRef = useRef<number | null>(null);
  const startXRef = useRef(0);
  const startYRef = useRef(0);
  const startTimeRef = useRef(0);
  const containerWidthRef = useRef(1);
  const pendingDragOffsetRef = useRef(0);
  const moveFrameRef = useRef<number | null>(null);
  const isDraggingRef = useRef(false);

  const cancelMoveFrame = useCallback(() => {
    if (moveFrameRef.current !== null) {
      cancelAnimationFrame(moveFrameRef.current);
      moveFrameRef.current = null;
    }
  }, []);

  useEffect(
    () => () => {
      cancelMoveFrame();
    },
    [cancelMoveFrame],
  );

  const onPointerDown = useCallback(
    (e: PointerEvent<HTMLDivElement>) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      if (isTransitioningRef.current) return;
      if (pointerIdRef.current !== null) return;

      const el = containerRef.current;

      if (!el) return;

      pointerIdRef.current = e.pointerId;

      try {
        el.setPointerCapture(e.pointerId);
      } catch {}

      containerWidthRef.current = el.clientWidth || 1;
      startXRef.current = e.clientX;
      startYRef.current = e.clientY;
      startTimeRef.current = performance.now();

      isDraggingRef.current = false;

      cancelMoveFrame();

      pendingDragOffsetRef.current = 0;

      setDragOffset(0);
      setWithTransition(false);
      stopAutoplay();
    },
    [
      cancelMoveFrame,
      containerRef,
      isTransitioningRef,
      setWithTransition,
      stopAutoplay,
    ],
  );

  const onPointerMove = useCallback(
    (e: PointerEvent<HTMLDivElement>) => {
      if (
        pointerIdRef.current === null ||
        e.pointerId !== pointerIdRef.current
      ) {
        return;
      }

      const dx = e.clientX - startXRef.current;
      const dy = e.clientY - startYRef.current;

      if (Math.abs(dy) > Math.abs(dx)) return;

      isDraggingRef.current = true;
      pendingDragOffsetRef.current = clamp(dx, containerWidthRef.current);

      if (moveFrameRef.current === null) {
        moveFrameRef.current = requestAnimationFrame(() => {
          setDragOffset(pendingDragOffsetRef.current);
          moveFrameRef.current = null;
        });
      }
    },
    [clamp],
  );

  const finishDrag = useCallback(() => {
    pointerIdRef.current = null;

    cancelMoveFrame();

    pendingDragOffsetRef.current = 0;
    isDraggingRef.current = false;

    setDragOffset(0);
    startAutoplay();
  }, [cancelMoveFrame, startAutoplay]);

  const onPointerUp = useCallback(
    (e: PointerEvent<HTMLDivElement>) => {
      if (e.pointerId !== pointerIdRef.current) return;

      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {}

      const dx = e.clientX - startXRef.current;
      const dy = e.clientY - startYRef.current;
      const dt = Math.max(1, performance.now() - startTimeRef.current);

      const velocity = dx / dt;
      const thresholdPx = containerWidthRef.current * 0.15;

      const isHorizontal = Math.abs(dx) > Math.abs(dy);
      const isFlick = Math.abs(velocity) > 0.5;

      const shouldSlide =
        isHorizontal && (Math.abs(dx) > thresholdPx || isFlick);

      const shouldAnimate = !prefersReducedMotion;

      setWithTransition(shouldAnimate);

      const hasStartedTransition = shouldSlide
        ? startTransition(indexRef.current + (dx < 0 ? 1 : -1))
        : false;

      if (!hasStartedTransition) {
        isTransitioningRef.current = shouldAnimate && dragOffset !== 0;
      }

      finishDrag();
    },
    [
      dragOffset,
      finishDrag,
      indexRef,
      isTransitioningRef,
      prefersReducedMotion,
      setWithTransition,
      startTransition,
    ],
  );

  const onPointerCancel = useCallback(
    (e: PointerEvent<HTMLDivElement>) => {
      if (e.pointerId !== pointerIdRef.current) return;

      const shouldAnimate = !prefersReducedMotion;

      setWithTransition(shouldAnimate);

      isTransitioningRef.current = shouldAnimate && dragOffset !== 0;

      finishDrag();
    },
    [
      dragOffset,
      finishDrag,
      isTransitioningRef,
      prefersReducedMotion,
      setWithTransition,
    ],
  );

  return {
    onPointerDown,
    onPointerMove,
    onPointerUp,
    onPointerCancel,
    dragOffset,
    isDraggingRef,
  };
};
