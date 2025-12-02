import { Product } from './types';

export const SEED_DOMAINS = [
  "https://www.cartec.ma/",
  "https://www.mister-auto.ma/",
  "https://www.centralauto.ma/",
  "https://piassaty.ma/",
  "https://autoplus.net.ma/",
  "https://www.capram.ma/"
];

// Mock Data for "Brake Pads" search for "Peugeot 208"
export const MOCK_PRODUCTS: Product[] = [
  {
    canonical_id: "canon-001",
    canonical_title: "Bosch Front Brake Pads Set - Peugeot 208",
    canonical_brand: "Bosch",
    representative_image: "https://picsum.photos/400/400?random=1",
    effectiveness_score: 94.5,
    value_score: 88.0,
    price_performance_rank: 2,
    confidence_score: 0.98,
    best_offer: {
      source_domain: "mister-auto.ma",
      source_url: "#",
      price_MAD: 350.00,
      availability: "in_stock",
      scraped_at: new Date().toISOString()
    },
    offers: [
      {
        source_domain: "mister-auto.ma",
        source_url: "#",
        price_MAD: 350.00,
        availability: "in_stock",
        scraped_at: new Date().toISOString(),
        shipping_info: "24h Delivery"
      },
      {
        source_domain: "cartec.ma",
        source_url: "#",
        price_MAD: 385.00,
        availability: "in_stock",
        scraped_at: new Date().toISOString(),
        shipping_info: "Free shipping > 500MAD"
      },
      {
        source_domain: "centralauto.ma",
        source_url: "#",
        price_MAD: 345.00,
        availability: "out_of_stock",
        scraped_at: new Date().toISOString()
      }
    ],
    scoring_breakdown: {
      avg_rating: 4.8,
      reviews_count: 342,
      warranty_score: 1.0,
      brand_reputation: 0.99,
      spec_match_score: 1.0
    },
    specs: {
      "Position": "Front Axle",
      "Thickness": "17.2 mm",
      "Width": "137 mm",
      "System": "Bosch"
    }
  },
  {
    canonical_id: "canon-002",
    canonical_title: "Valeo Brake Pad Kit",
    canonical_brand: "Valeo",
    representative_image: "https://picsum.photos/400/400?random=2",
    effectiveness_score: 89.0,
    value_score: 95.2,
    price_performance_rank: 1,
    confidence_score: 0.95,
    best_offer: {
      source_domain: "autoplus.net.ma",
      source_url: "#",
      price_MAD: 290.00,
      availability: "in_stock",
      scraped_at: new Date().toISOString()
    },
    offers: [
      {
        source_domain: "autoplus.net.ma",
        source_url: "#",
        price_MAD: 290.00,
        availability: "in_stock",
        scraped_at: new Date().toISOString()
      },
      {
        source_domain: "piassaty.ma",
        source_url: "#",
        price_MAD: 310.00,
        availability: "in_stock",
        scraped_at: new Date().toISOString()
      }
    ],
    scoring_breakdown: {
      avg_rating: 4.6,
      reviews_count: 156,
      warranty_score: 0.8,
      brand_reputation: 0.95,
      spec_match_score: 1.0
    },
    specs: {
      "Position": "Front Axle",
      "Thickness": "17 mm",
      "Width": "136.8 mm",
      "System": "Lucas"
    }
  },
  {
    canonical_id: "canon-003",
    canonical_title: "Ridex Budget Brake Pads",
    canonical_brand: "Ridex",
    representative_image: "https://picsum.photos/400/400?random=3",
    effectiveness_score: 65.0,
    value_score: 72.0,
    price_performance_rank: 3,
    confidence_score: 0.85,
    best_offer: {
      source_domain: "capram.ma",
      source_url: "#",
      price_MAD: 180.00,
      availability: "in_stock",
      scraped_at: new Date().toISOString()
    },
    offers: [
      {
        source_domain: "capram.ma",
        source_url: "#",
        price_MAD: 180.00,
        availability: "in_stock",
        scraped_at: new Date().toISOString()
      }
    ],
    scoring_breakdown: {
      avg_rating: 3.9,
      reviews_count: 24,
      warranty_score: 0.3,
      brand_reputation: 0.6,
      spec_match_score: 0.9
    },
    specs: {
      "Position": "Front Axle",
      "Thickness": "17 mm",
      "Warning Contact": "Without"
    }
  },
  {
    canonical_id: "canon-004",
    canonical_title: "Brembo Premium Ceramic Pads",
    canonical_brand: "Brembo",
    representative_image: "https://picsum.photos/400/400?random=4",
    effectiveness_score: 98.0,
    value_score: 60.0,
    price_performance_rank: 4,
    confidence_score: 0.99,
    best_offer: {
      source_domain: "mister-auto.ma",
      source_url: "#",
      price_MAD: 650.00,
      availability: "preorder",
      scraped_at: new Date().toISOString()
    },
    offers: [
      {
        source_domain: "mister-auto.ma",
        source_url: "#",
        price_MAD: 650.00,
        availability: "preorder",
        scraped_at: new Date().toISOString()
      }
    ],
    scoring_breakdown: {
      avg_rating: 4.9,
      reviews_count: 512,
      warranty_score: 1.0,
      brand_reputation: 1.0,
      spec_match_score: 1.0
    },
    specs: {
      "Position": "Front Axle",
      "Material": "Ceramic",
      "Feature": "Low Dust"
    }
  }
];

export const MAKES = [
  "Peugeot", "Renault", "Dacia", "Volkswagen", "Citroen", "Fiat", 
  "Ford", "Hyundai", "Kia", "Toyota", "BMW", "Mercedes-Benz", 
  "Audi", "Land Rover", "Seat", "Skoda"
];

export const MODELS: Record<string, string[]> = {
  "Peugeot": ["106", "206", "207", "208", "301", "307", "308", "407", "508", "2008", "3008", "5008", "Partner", "Rifter", "Boxer", "Expert", "Traveller"],
  "Renault": ["Clio 2", "Clio 3", "Clio 4", "Clio 5", "Megane 2", "Megane 3", "Megane 4", "Fluence", "Kangoo", "Kadjar", "Captur", "Talisman", "Symbol", "Traffic", "Master", "Koleos"],
  "Dacia": ["Logan", "Sandero", "Sandero Stepway", "Duster", "Dokker", "Lodgy", "Spring", "Jogger"],
  "Volkswagen": ["Polo", "Golf 4", "Golf 5", "Golf 6", "Golf 7", "Golf 8", "Passat", "Tiguan", "Touareg", "Caddy", "Transporter", "Amarok", "Arteon", "T-Roc"],
  "Citroen": ["C3", "C3 Aircross", "C4", "C4 Cactus", "C5", "C5 Aircross", "Berlingo", "Jumpy", "C-Elysée", "Nemo", "Jumper"],
  "Fiat": ["500", "500X", "Panda", "Punto", "Tipo", "Doblo", "Ducato", "Fiorino", "Fullback"],
  "Ford": ["Fiesta", "Focus", "Fusion", "Mondeo", "Kuga", "EcoSport", "Ranger", "Transit", "Tourneo", "Everest", "Mustang"],
  "Hyundai": ["i10", "i20", "i30", "Accent", "Elantra", "Sonata", "Tucson", "Santa Fe", "Creta", "H-1", "Kona"],
  "Kia": ["Picanto", "Rio", "Ceed", "Cerato", "Sportage", "Sorento", "K2700", "Seltos"],
  "Toyota": ["Yaris", "Corolla", "Auris", "C-HR", "RAV4", "Land Cruiser", "Prado", "Hilux", "Hiace", "Fortuner"],
  "BMW": ["1 Series", "2 Series", "3 Series", "4 Series", "5 Series", "7 Series", "X1", "X3", "X5", "X6", "X7"],
  "Mercedes-Benz": ["A-Class", "B-Class", "C-Class", "E-Class", "S-Class", "CLA", "GLA", "GLC", "GLE", "Vito", "Sprinter", "G-Class"],
  "Audi": ["A1", "A3", "A4", "A5", "A6", "A8", "Q2", "Q3", "Q5", "Q7", "Q8"],
  "Land Rover": ["Range Rover", "Range Rover Sport", "Range Rover Evoque", "Velar", "Discovery", "Defender"],
  "Seat": ["Ibiza", "Leon", "Arona", "Ateca", "Tarraco"],
  "Skoda": ["Fabia", "Octavia", "Superb", "Kodiaq", "Karoq"]
};