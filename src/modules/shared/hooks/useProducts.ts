import { useState, useEffect } from 'react';

import type { Product } from '../types/Product';

export const useProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    const controller = new AbortController();

    const fetchProducts = async () => {
      try {
        const response = await fetch('api/products.json', {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`HTTP error: ${response.status}`);
        }

        const data: Product[] = await response.json();

        setProducts(data);
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error('Error fetching products:', error);
        }
      }
    };

    fetchProducts();

    return () => controller.abort();
  }, []);

  return { products };
};
