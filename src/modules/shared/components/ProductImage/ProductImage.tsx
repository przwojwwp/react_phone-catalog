import { useEffect, useRef } from 'react';

type ProductImageProps = {
  src: string;
  alt: string;
  className?: string;
};

export const ProductImage = ({ src, alt, className }: ProductImageProps) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) return;

    const context = canvas.getContext('2d');

    if (!context) return;

    const image = new Image();

    image.crossOrigin = 'anonymous';

    image.onload = () => {
      const sourceCanvas = document.createElement('canvas');
      const sourceContext = sourceCanvas.getContext('2d');

      if (!sourceContext) return;

      sourceCanvas.width = image.naturalWidth;
      sourceCanvas.height = image.naturalHeight;

      sourceContext.drawImage(image, 0, 0);

      const imageData = sourceContext.getImageData(
        0,
        0,
        sourceCanvas.width,
        sourceCanvas.height,
      );

      const { data, width, height } = imageData;

      let minX = width;
      let minY = height;
      let maxX = -1;
      let maxY = -1;

      const alphaThreshold = 10;

      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          const index = (y * width + x) * 4;

          const alpha = data[index + 3];

          if (alpha > alphaThreshold) {
            minX = Math.min(minX, x);
            minY = Math.min(minY, y);

            maxX = Math.max(maxX, x);
            maxY = Math.max(maxY, y);
          }
        }
      }

      if (maxX < minX || maxY < minY) return;

      const cropWidth = maxX - minX + 1;
      const cropHeight = maxY - minY + 1;

      const rect = canvas.getBoundingClientRect();

      const dpr = window.devicePixelRatio || 1;

      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;

      context.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetWidth = rect.width;
      const targetHeight = rect.height;

      const scale = Math.min(
        targetWidth / cropWidth,
        targetHeight / cropHeight,
      );

      const renderedWidth = cropWidth * scale;
      const renderedHeight = cropHeight * scale;

      const x = (targetWidth - renderedWidth) / 2;
      const y = (targetHeight - renderedHeight) / 2;

      context.clearRect(0, 0, targetWidth, targetHeight);

      context.drawImage(
        image,

        minX,
        minY,
        cropWidth,
        cropHeight,

        x,
        y,
        renderedWidth,
        renderedHeight,
      );
    };

    image.onerror = () => {
      console.error(`Failed to load product image: ${src}`);
    };

    image.src = src;

    return () => {
      image.onload = null;
      image.onerror = null;
    };
  }, [src]);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label={alt}
      className={className}
    ></canvas>
  );
};
