import { useProductImage } from './hooks/useProductImage';

type ProductImageProps = {
  src: string;
  alt: string;
  className?: string;
};

export const ProductImage = ({ src, alt, className }: ProductImageProps) => {
  const canvasRef = useProductImage(src);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label={alt}
      className={className}
    ></canvas>
  );
};
