import { useMemo } from 'react';

import { ProductSlider } from '@/modules/shared/components/ProductSlider';
import { useProducts } from '@/modules/shared/hooks';

import { PicturesSlider } from './components/PicturesSlider';
import { ShopByCategory } from './components/ShopByCategory';

import styles from './HomePage.module.scss';

export const HomePage = () => {
  const { products } = useProducts();

  const brandNewModels = useMemo(() => {
    const latestYear = Math.max(...products.map(product => product.year));

    return products
      .filter(product => product.year === latestYear)
      .sort((a, b) => a.price - b.price);
  }, [products]);

  const hotPrices = useMemo(() => {
    return products
      .filter(product => product.fullPrice > product.price)
      .toSorted((a, b) => b.fullPrice - b.price - (a.fullPrice - a.price));
  }, [products]);

  return (
    <div className={styles.homePage}>
      <h1 className="visually-hidden">Product Catalog</h1>
      <section className={styles.hero}>
        <h2 className={styles.title}>Welcome to Nice Gadgets store!</h2>

        <PicturesSlider />
      </section>

      <ProductSlider title="Brand New Models" products={brandNewModels} />

      <ShopByCategory products={products} />

      <ProductSlider title="Hot Prices" products={hotPrices} showFullPrice />
    </div>
  );
};
