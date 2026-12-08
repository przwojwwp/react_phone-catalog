type CropBounds = {
  minX: number;
  minY: number;
  cropWidth: number;
  cropHeight: number;
};

export const getCropBounds = (image: HTMLImageElement): CropBounds | null => {
  const sourceCanvas = document.createElement('canvas');
  const sourceContext = sourceCanvas.getContext('2d');

  if (!sourceContext) return null;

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

  if (maxX < minX || maxY < minY) return null;

  return {
    minX,
    minY,
    cropWidth: maxX - minX + 1,
    cropHeight: maxY - minY + 1,
  };
};

export const renderImage = (
  canvas: HTMLCanvasElement,
  context: CanvasRenderingContext2D,
  image: HTMLImageElement,
  bounds: CropBounds,
): void => {
  const { minX, minY, cropWidth, cropHeight } = bounds;

  const targetWidth = canvas.clientWidth;
  const targetHeight = canvas.clientHeight;

  if (!targetWidth || !targetHeight) return;

  const dpr = window.devicePixelRatio || 1;

  const pixelWidth = Math.round(targetWidth * dpr);
  const pixelHeight = Math.round(targetHeight * dpr);

  canvas.width = pixelWidth;
  canvas.height = pixelHeight;

  context.setTransform(
    pixelWidth / targetWidth,
    0,
    0,
    pixelWidth / targetWidth,
    0,
    0,
  );

  const scale = Math.min(targetWidth / cropWidth, targetHeight / cropHeight);

  const renderedWidth = cropWidth * scale;
  const renderedHeight = cropHeight * scale;

  const x = (targetWidth - renderedWidth) / 2;
  const y = (targetHeight - renderedHeight) / 2;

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
