import { MOCK_PRODUCTS, SEED_DOMAINS } from '../constants';
import { Product, SearchParams } from '../types';

export const searchProducts = async (params: SearchParams): Promise<Product[]> => {
  return new Promise((resolve) => {
    // Simulate network latency
    setTimeout(() => {
      // In a real app, we would filter by make/model/query from DB
      // Here we just return the mock list if the query resembles "brake"
      const isMockQuery = params.query.toLowerCase().includes("brake");
      if (isMockQuery) {
        resolve(MOCK_PRODUCTS);
      } else {
        // Return empty or generic for other queries in this demo
        resolve([]);
      }
    }, 800);
  });
};

export const getProductById = async (id: string): Promise<Product | undefined> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const product = MOCK_PRODUCTS.find(p => p.canonical_id === id);
      resolve(product);
    }, 400);
  });
};

export const runScraper = async (domainIndex: number): Promise<boolean> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(true);
    }, 2000);
  });
};

export const getScraperStatus = async () => {
    return SEED_DOMAINS.map((d, i) => ({
        domain: d,
        status: i % 2 === 0 ? 'idle' : 'scraping',
        lastRun: new Date(Date.now() - Math.random() * 10000000).toISOString(),
        items: Math.floor(Math.random() * 5000)
    }));
}