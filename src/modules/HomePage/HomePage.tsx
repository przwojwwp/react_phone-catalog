import { PicturesSlider } from './components/PicturesSlider';
import { ShopByCategory } from './components/ShopByCategory';
import { ProductSlider } from '../shared/components/ProductSlider';

import { useProducts } from '../HomePage/hooks/useProducts';

import styles from './HomePage.module.scss';

export const HomePage = () => {
  const { products } = useProducts();

  const latestYear = Math.max(...products.map(product => product.year));

  const brandNewModels = [...products]
    .filter(product => product.year === latestYear)
    .sort((a, b) => a.price - b.price);

  const hotPrices = [...products].sort(
    (a, b) => b.fullPrice - b.price - (a.fullPrice - a.price),
  );

  return (
    <div className={styles.homePage}>
      <section className={styles.hero}>
        <h1 className={styles.title}>Welcome to Nice Gadgets store!</h1>

        <PicturesSlider />
      </section>

      <ProductSlider title={<>Brand New Models</>} products={brandNewModels} />

      <ShopByCategory products={products} />

      <ProductSlider title={<>Hot Prices</>} products={hotPrices} hotPrice />
    </div>
  );
};
