import { useEffect, useRef } from 'react';

import { getCropBounds, renderImage } from '../utils/canvasImage.utils';

export const useProductImage = (src: string) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) return;

    const context = canvas.getContext('2d');

    if (!context) return;

    const image = new Image();

    let observer: ResizeObserver | null = null;

    image.crossOrigin = 'anonymous';

    image.onload = () => {
      try {
        const bounds = getCropBounds(image);

        if (!bounds) return;

        const render = () => {
          try {
            renderImage(canvas, context, image, bounds);
          } catch (error) {
            console.error(`Failed to render product image: ${src}`, error);
          }
        };

        render();

        observer = new ResizeObserver(render);
        observer.observe(canvas);
      } catch (error) {
        console.error(`Failed to process product image: ${src}`, error);
      }
    };

    image.onerror = () => {
      console.error(`Failed to load product image: ${src}`);
    };

    context.resetTransform();
    context.clearRect(0, 0, canvas.width, canvas.height);

    image.src = src;

    return () => {
      image.onload = null;
      image.onerror = null;

      observer?.disconnect();
    };
  }, [src]);

  return canvasRef;
};
