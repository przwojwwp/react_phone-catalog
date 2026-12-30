import { Link } from 'react-router-dom';

import HeartIcon from '@/assets/icons/heart.svg?react';

import { ProductImage } from '../ProductImage';
import type { Product } from '../../types/Product';

import styles from './ProductCard.module.scss';

type ProductCardProps = {
  product: Product;
  showFullPrice?: boolean;
};

export const ProductCard = ({
  product,
  showFullPrice = false,
}: ProductCardProps) => {
  const specs = [
    { label: 'Screen', value: product.screen },
    { label: 'Capacity', value: product.capacity },
    { label: 'RAM', value: product.ram },
  ];

  return (
    <li className={styles.item}>
      <Link to={`/products/${product.itemId}`}>
        <ProductImage
          src={product.image}
          alt={product.name}
          className={styles.image}
        />
      </Link>

      <h3 className={styles.name}>{product.name}</h3>

      <div className={styles.prices}>
        <span className={styles.price}>${product.price}</span>
        {showFullPrice && (
          <span className={`${styles.price} ${styles['full-price']}`}>
            ${product.fullPrice}
          </span>
        )}
      </div>
      <hr className={styles.divider} aria-hidden="true" />

      <dl className={styles.specs}>
        {specs.map(({ label, value }) => (
          <div key={label} className={styles.spec}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <footer className={styles.actions}>
        <button type="button" className={styles['add-to-cart-button']}>
          Add to cart
        </button>
        <button
          type="button"
          aria-label={`Add ${product.name} to favourites`}
          className={styles['favourite-button']}
        >
          <HeartIcon />
        </button>
      </footer>
    </li>
  );
};
