import { useEffect, useState } from 'react';

import { ArrowButton } from '../ArrowButton';
import { ProductList } from '../ProductList';
import type { Product } from '../../types/Product';

import styles from './ProductSlider.module.scss';

type ProductSliderProps = {
  title: string;
  products: Product[];
  showFullPrice?: boolean;
};

export const ProductSlider = ({
  title,
  products,
  showFullPrice,
}: ProductSliderProps) => {
  const [index, setIndex] = useState(0);
  const [visibleCardCount, setVisibleCardCount] = useState(1);

  const maxIndex = Math.max(0, products.length - visibleCardCount);

  useEffect(() => {
    setIndex(current => Math.min(current, maxIndex));
  }, [maxIndex]);

  const handlePrev = () => {
    setIndex(current => Math.max(0, current - visibleCardCount));
  };

  const handleNext = () => {
    setIndex(current => Math.min(maxIndex, current + visibleCardCount));
  };

  return (
    <section>
      <header className={styles['section-header']}>
        <h2>{title}</h2>

        <div className={styles.controls}>
          <ArrowButton
            direction="left"
            ariaLabel="Previous products"
            disabled={index === 0}
            onClick={handlePrev}
          />

          <ArrowButton
            direction="right"
            ariaLabel="Next products"
            disabled={index >= maxIndex}
            onClick={handleNext}
          />
        </div>
      </header>

      <ProductList
        products={products}
        index={index}
        onVisibleCardCountChange={setVisibleCardCount}
        showFullPrice={showFullPrice}
      />
    </section>
  );
};
