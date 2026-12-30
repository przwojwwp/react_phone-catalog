import { useEffect, useRef, useState } from 'react';

import { ProductCard } from '../ProductCard';
import type { Product } from '../../types/Product';

import styles from './ProductList.module.scss';

interface ProductListProps {
  products: Product[];
  index: number;
  onVisibleCardCountChange: (count: number) => void;
  showFullPrice?: boolean;
}

export const ProductList = ({
  products,
  index,
  onVisibleCardCountChange,
  showFullPrice,
}: ProductListProps) => {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const listRef = useRef<HTMLUListElement | null>(null);

  const [step, setStep] = useState(0);
  const [maxOffset, setMaxOffset] = useState(0);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const list = listRef.current;
    const card = list?.firstElementChild;

    if (!wrapper || !list) return;

    if (!card) {
      setStep(0);
      setMaxOffset(0);
      onVisibleCardCountChange(1);

      return;
    }

    const measure = () => {
      const wrapperWidth = wrapper.clientWidth;
      const listWidth = list.scrollWidth;
      const measuredCardWidth = card.getBoundingClientRect().width;
      const measuredGap = parseFloat(getComputedStyle(list).columnGap) || 0;

      if (!measuredCardWidth) return;

      const visibleCardCount = Math.max(
        1,
        Math.floor(
          (wrapperWidth + measuredGap) / (measuredCardWidth + measuredGap),
        ),
      );

      setStep(measuredCardWidth + measuredGap);
      setMaxOffset(Math.max(0, listWidth - wrapperWidth));
      onVisibleCardCountChange(visibleCardCount);
    };

    const observer = new ResizeObserver(measure);

    observer.observe(wrapper);
    observer.observe(card);

    return () => {
      observer.disconnect();
    };
  }, [products, onVisibleCardCountChange]);

  const offset = Math.min(index * step, maxOffset);

  return (
    <div ref={wrapperRef} className={styles['list-wrapper']}>
      <ul
        ref={listRef}
        className={styles.list}
        style={{ transform: `translateX(-${offset}px)` }}
      >
        {products.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            showFullPrice={showFullPrice}
          />
        ))}
      </ul>
    </div>
  );
};
