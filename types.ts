export interface ScoringBreakdown {
  avg_rating: number;
  reviews_count: number;
  warranty_score: number;
  brand_reputation: number;
  spec_match_score: number;
}

export interface Offer {
  source_domain: string;
  source_url: string;
  price_MAD: number;
  availability: 'in_stock' | 'out_of_stock' | 'preorder' | 'unknown';
  condition?: string;
  shipping_info?: string;
  scraped_at: string;
}

export interface Product {
  canonical_id: string;
  canonical_title: string;
  canonical_brand: string;
  representative_image: string;
  effectiveness_score: number; // 0-100
  value_score: number; // 0-100
  price_performance_rank: number;
  best_offer: Offer;
  offers: Offer[];
  scoring_breakdown: ScoringBreakdown;
  specs: Record<string, string>;
  confidence_score: number; // 0-1
}

export interface SearchParams {
  query: string;
  make: string;
  model: string;
  year?: string;
  type?: string;
}

export interface FilterState {
  minPrice: number;
  maxPrice: number;
  brands: string[];
  onlyInStock: boolean;
}