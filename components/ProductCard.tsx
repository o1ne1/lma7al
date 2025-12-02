import React from 'react';
import { Product } from '../types';
import { Link } from 'react-router-dom';
import ScoreGauge from './ScoreGauge';
import { ExternalLink, CheckCircle, AlertTriangle, Clock } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const isBestValue = product.value_score > 90;
  const isBestPrice = product.offers.every(o => o.price_MAD >= product.best_offer.price_MAD); // Simplistic check

  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 overflow-hidden flex flex-col md:flex-row relative group">
      {/* Badges */}
      <div className="absolute top-0 left-0 z-10 flex flex-col gap-1 p-2">
        {isBestValue && (
          <span className="bg-brand-cyan text-brand-black text-xs font-bold px-2 py-1 rounded shadow-sm">
            BEST VALUE
          </span>
        )}
        {product.price_performance_rank === 1 && (
          <span className="bg-brand-yellow text-brand-black text-xs font-bold px-2 py-1 rounded shadow-sm">
            #1 RANKED
          </span>
        )}
      </div>

      {/* Image Section */}
      <div className="md:w-1/4 p-6 flex items-center justify-center bg-gray-50">
        <img 
          src={product.representative_image} 
          alt={product.canonical_title} 
          className="max-h-32 object-contain mix-blend-multiply"
        />
      </div>

      {/* Content Section */}
      <div className="flex-1 p-5 flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-gray-500 font-medium mb-1">{product.canonical_brand}</p>
              <h3 className="text-lg font-bold text-gray-900 leading-tight mb-2 group-hover:text-brand-cyan transition-colors">
                <Link to={`/product/${product.canonical_id}`}>
                  {product.canonical_title}
                </Link>
              </h3>
            </div>
            {/* Scores for Mobile/Desktop */}
            <div className="flex space-x-3 ml-4">
              <ScoreGauge score={product.effectiveness_score} label="Quality" type="effectiveness" size="sm" />
              <ScoreGauge score={product.value_score} label="Value" type="value" size="sm" />
            </div>
          </div>
          
          <div className="mt-3 flex items-center space-x-4 text-sm text-gray-600">
            <span className="flex items-center">
              {product.best_offer.availability === 'in_stock' ? (
                <CheckCircle className="w-4 h-4 text-green-500 mr-1.5" />
              ) : (
                <Clock className="w-4 h-4 text-brand-coral mr-1.5" />
              )}
              {product.best_offer.availability === 'in_stock' ? 'In Stock' : 'Check Availability'}
            </span>
            <span className="text-gray-300">|</span>
            <span>{product.offers.length} offers from {product.offers.length} stores</span>
          </div>
        </div>

        {/* Price & CTA */}
        <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
            <div className="flex flex-col">
                <span className="text-xs text-gray-500">Best Price</span>
                <span className="text-2xl font-bold text-gray-900">
                    {product.best_offer.price_MAD.toFixed(0)} <span className="text-sm font-normal text-gray-500">MAD</span>
                </span>
            </div>
            <Link 
                to={`/product/${product.canonical_id}`}
                className="bg-brand-black hover:bg-gray-800 text-white px-5 py-2.5 rounded-lg font-medium text-sm transition-all flex items-center shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
                View Details
            </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;