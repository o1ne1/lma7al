import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { searchProducts } from '../services/mockApi';
import { Product } from '../types';
import ProductCard from '../components/ProductCard';
import { Filter, SlidersHorizontal } from 'lucide-react';

const ResultsPage = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const make = searchParams.get('make') || '';
  const model = searchParams.get('model') || '';

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState<'value' | 'price_asc' | 'effectiveness'>('value');

  useEffect(() => {
    const fetchResults = async () => {
      setLoading(true);
      try {
        const results = await searchProducts({ query, make, model });
        setProducts(results);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchResults();
  }, [query, make, model]);

  // Sorting Logic
  const sortedProducts = [...products].sort((a, b) => {
    if (sortBy === 'value') return b.value_score - a.value_score;
    if (sortBy === 'effectiveness') return b.effectiveness_score - a.effectiveness_score;
    if (sortBy === 'price_asc') return a.best_offer.price_MAD - b.best_offer.price_MAD;
    return 0;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-brand-black mb-2">
            Results for <span className="text-brand-cyan">"{query}"</span>
        </h1>
        <div className="flex items-center space-x-2 text-sm text-gray-500">
            {make && <span className="bg-gray-200 px-2 py-1 rounded text-gray-700 font-medium">{make}</span>}
            {model && <span className="bg-gray-200 px-2 py-1 rounded text-gray-700 font-medium">{model}</span>}
            <span>• {products.length} canonical products found</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Filters Sidebar (Mock) */}
        <div className="hidden lg:block space-y-6">
            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 sticky top-24">
                <div className="flex items-center space-x-2 mb-4 text-gray-900 font-bold">
                    <Filter className="h-5 w-5" />
                    <span>Filters</span>
                </div>
                
                <div className="space-y-4">
                    <div>
                        <label className="text-xs font-bold text-gray-500 uppercase">Price Range (MAD)</label>
                        <div className="mt-2 flex items-center space-x-2">
                            <input type="number" placeholder="Min" className="w-full p-2 bg-gray-50 rounded border text-sm" />
                            <span>-</span>
                            <input type="number" placeholder="Max" className="w-full p-2 bg-gray-50 rounded border text-sm" />
                        </div>
                    </div>

                    <div>
                        <label className="text-xs font-bold text-gray-500 uppercase">Brand</label>
                        <div className="mt-2 space-y-2">
                            {['Bosch', 'Valeo', 'Ridex', 'Brembo'].map(b => (
                                <label key={b} className="flex items-center space-x-2 text-sm text-gray-700">
                                    <input type="checkbox" className="rounded text-brand-cyan focus:ring-brand-cyan" />
                                    <span>{b}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    <div>
                        <label className="text-xs font-bold text-gray-500 uppercase">Availability</label>
                        <div className="mt-2 space-y-2">
                            <label className="flex items-center space-x-2 text-sm text-gray-700">
                                <input type="checkbox" className="rounded text-brand-cyan focus:ring-brand-cyan" defaultChecked />
                                <span>In Stock Only</span>
                            </label>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        {/* Results List */}
        <div className="lg:col-span-3 space-y-4">
            {/* Toolbar */}
            <div className="flex justify-between items-center bg-white p-3 rounded-xl border border-gray-100 shadow-sm mb-4">
                <div className="flex items-center space-x-2 text-sm text-gray-500">
                    <SlidersHorizontal className="h-4 w-4" />
                    <span className="hidden sm:inline">Sort by:</span>
                </div>
                <div className="flex space-x-2">
                    <button 
                        onClick={() => setSortBy('value')}
                        className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${sortBy === 'value' ? 'bg-brand-black text-white' : 'text-gray-600 hover:bg-gray-100'}`}
                    >
                        Best Value
                    </button>
                    <button 
                         onClick={() => setSortBy('price_asc')}
                        className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${sortBy === 'price_asc' ? 'bg-brand-black text-white' : 'text-gray-600 hover:bg-gray-100'}`}
                    >
                        Lowest Price
                    </button>
                    <button 
                         onClick={() => setSortBy('effectiveness')}
                        className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${sortBy === 'effectiveness' ? 'bg-brand-black text-white' : 'text-gray-600 hover:bg-gray-100'}`}
                    >
                        Highest Quality
                    </button>
                </div>
            </div>

            {loading ? (
                // Skeleton Loader
                [1,2,3].map(i => (
                    <div key={i} className="bg-white rounded-xl h-48 animate-pulse shadow-sm border border-gray-100"></div>
                ))
            ) : sortedProducts.length > 0 ? (
                sortedProducts.map(p => (
                    <ProductCard key={p.canonical_id} product={p} />
                ))
            ) : (
                <div className="text-center py-20 bg-white rounded-xl border border-gray-100 border-dashed">
                    <p className="text-gray-500">No results found for "{query}". Try "brake pads".</p>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default ResultsPage;