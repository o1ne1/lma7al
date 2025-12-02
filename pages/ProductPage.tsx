import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getProductById } from '../services/mockApi';
import { Product } from '../types';
import ScoreGauge from '../components/ScoreGauge';
import { Check, Star, Truck, Shield, AlertCircle, ExternalLink, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const ProductPage = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);

  useEffect(() => {
    if (id) {
      getProductById(id).then(setProduct);
    }
  }, [id]);

  if (!product) return <div className="p-8 text-center">Loading...</div>;

  const { best_offer, offers, scoring_breakdown } = product;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link to="/results?q=brake" className="flex items-center text-sm text-gray-500 hover:text-brand-cyan mb-6">
        <ArrowLeft className="h-4 w-4 mr-1" /> Back to results
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Image & Specs */}
        <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 flex items-center justify-center">
                <img src={product.representative_image} alt={product.canonical_title} className="max-h-64 object-contain" />
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h3 className="font-bold text-gray-900 mb-4">Technical Specifications</h3>
                <div className="space-y-3">
                    {Object.entries(product.specs).map(([key, value]) => (
                        <div key={key} className="flex justify-between border-b border-gray-50 pb-2 last:border-0">
                            <span className="text-sm text-gray-500">{key}</span>
                            <span className="text-sm font-medium text-gray-900">{value}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>

        {/* Middle Column: Title, Scores, Breakdown */}
        <div className="lg:col-span-2 space-y-8">
            <div>
                <h2 className="text-sm font-bold text-brand-cyan uppercase tracking-wider mb-1">{product.canonical_brand}</h2>
                <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.canonical_title}</h1>
                
                {/* Confidence Bar */}
                <div className="flex items-center space-x-2 mb-6">
                    <span className="text-xs text-gray-500">Data Confidence:</span>
                    <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                            className={`h-full ${product.confidence_score > 0.8 ? 'bg-green-500' : 'bg-yellow-500'}`} 
                            style={{ width: `${product.confidence_score * 100}%` }}
                        ></div>
                    </div>
                    <span className="text-xs font-mono text-gray-400">{(product.confidence_score * 100).toFixed(0)}%</span>
                </div>

                <div className="flex space-x-8 py-6 border-y border-gray-100">
                    <ScoreGauge score={product.value_score} label="Value Score" type="value" size="lg" />
                    <ScoreGauge score={product.effectiveness_score} label="Effectiveness" type="effectiveness" size="lg" />
                    
                    {/* Breakdown Text */}
                    <div className="flex-1 pl-6 border-l border-gray-100 text-sm text-gray-600 space-y-1">
                        <div className="flex justify-between">
                            <span>Avg Rating</span>
                            <span className="font-medium text-gray-900 flex items-center"><Star className="w-3 h-3 text-brand-yellow mr-1" fill="currentColor" /> {scoring_breakdown.avg_rating} / 5</span>
                        </div>
                        <div className="flex justify-between">
                            <span>Review Volume</span>
                            <span className="font-medium text-gray-900">{scoring_breakdown.reviews_count} reviews</span>
                        </div>
                        <div className="flex justify-between">
                            <span>Warranty</span>
                            <span className="font-medium text-gray-900">{(scoring_breakdown.warranty_score * 100).toFixed(0)}/100</span>
                        </div>
                         <div className="flex justify-between">
                            <span>Brand Rep</span>
                            <span className="font-medium text-gray-900">{(scoring_breakdown.brand_reputation * 100).toFixed(0)}/100</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Offer Comparison List */}
            <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Compare Offers ({offers.length})</h3>
                <div className="space-y-3">
                    {offers.sort((a,b) => a.price_MAD - b.price_MAD).map((offer, idx) => (
                        <div key={idx} className="bg-white rounded-xl border border-gray-200 p-4 flex flex-col sm:flex-row items-center justify-between shadow-sm hover:border-brand-cyan transition-colors group">
                            <div className="flex items-center space-x-4 mb-4 sm:mb-0 w-full sm:w-auto">
                                <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center font-bold text-gray-400 text-xs uppercase">
                                    {offer.source_domain.charAt(0)}
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900">{offer.source_domain}</h4>
                                    <div className="flex items-center text-xs text-gray-500 space-x-2">
                                        <span className={`flex items-center ${offer.availability === 'in_stock' ? 'text-green-600' : 'text-brand-coral'}`}>
                                            {offer.availability === 'in_stock' ? <Check className="w-3 h-3 mr-1" /> : <AlertCircle className="w-3 h-3 mr-1" />}
                                            {offer.availability === 'in_stock' ? 'In Stock' : 'Out of Stock'}
                                        </span>
                                        {offer.shipping_info && (
                                            <span className="flex items-center">
                                                <Truck className="w-3 h-3 mr-1" />
                                                {offer.shipping_info}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center justify-between w-full sm:w-auto sm:space-x-6">
                                <div className="text-right">
                                    <div className="text-2xl font-bold text-gray-900">{offer.price_MAD.toFixed(0)} <span className="text-sm text-gray-500 font-normal">MAD</span></div>
                                    <div className="text-[10px] text-gray-400">Scraped: {new Date(offer.scraped_at).toLocaleDateString()}</div>
                                </div>
                                <a 
                                    href={offer.source_url} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className={`px-5 py-2.5 rounded-lg font-bold text-sm flex items-center shadow-md transition-all ${idx === 0 ? 'bg-brand-yellow hover:bg-yellow-400 text-brand-black' : 'bg-gray-100 hover:bg-gray-200 text-gray-800'}`}
                                >
                                    View Deal <ExternalLink className="w-4 h-4 ml-2" />
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
                
                <div className="mt-4 bg-blue-50 p-4 rounded-lg flex items-start space-x-3">
                    <Shield className="w-5 h-5 text-blue-600 mt-0.5" />
                    <p className="text-sm text-blue-800">
                        <strong>Transparency Note:</strong> Prices normalized to MAD. Availability status is based on our latest scrape and may have changed. Always verify on the seller's site.
                    </p>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;