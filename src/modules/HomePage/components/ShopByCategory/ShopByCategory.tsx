import { Link } from 'react-router-dom';

import type { Product } from '@/modules/shared/types/Product';

import styles from './ShopByCategory.module.scss';

const categories = [
  { id: 'phones', title: 'Phones', image: 'img/phones.png' },
  { id: 'tablets', title: 'Tablets', image: 'img/tablets.png' },
  { id: 'accessories', title: 'Accessories', image: 'img/accessories.png' },
];

export const ShopByCategory = ({ products }: { products: Product[] }) => {
  const categoryCounts = products.reduce<Record<string, number>>(
    (acc, product) => {
      acc[product.category] = (acc[product.category] ?? 0) + 1;
      return acc;
    },
    {},
  );

  return (
    <section className={styles['shop-by-category']}>
      <header className={styles['section-header']}>
        <h2>Shop by category</h2>
      </header>

      {categories.map(category => (
        <div key={category.id} className={styles['category-container']}>
          <Link to="/category">
            <img
              src={category.image}
              className={styles['category-image']}
              alt={category.title}
            />
          </Link>
          <h3 className={styles['category-title']}>{category.title}</h3>
          <p className={styles['product-count']}>
            {categoryCounts[category.id] ?? 0} products
          </p>
        </div>
      ))}
    </section>
  );
};
