export type Metal = "Gold" | "Silver" | "Platinum" | "Rose Gold" | "Diamond";
export type Occasion =
  | "Daily Wear"
  | "Wedding"
  | "Festive"
  | "Office"
  | "Gift";

export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string;
  imageGradient: string;
  productCount: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  categorySlug: string;
  description: string;
  longDescription: string;
  price: number;
  mrp: number;
  discountPercent: number;
  metal: Metal;
  purity?: string;
  weightGrams?: number;
  occasion: Occasion[];
  rating: number;
  reviewCount: number;
  inStock: boolean;
  stockCount: number;
  isBestseller: boolean;
  isNew: boolean;
  isCertified: boolean;
  tags: string[];
  imageGradient: string;
  highlights: string[];
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export type SortOption =
  | "relevance"
  | "price-asc"
  | "price-desc"
  | "rating"
  | "discount"
  | "newest";

export interface ProductFilters {
  category?: string;
  metal?: Metal[];
  occasion?: Occasion[];
  minPrice?: number;
  maxPrice?: number;
  minRating?: number;
  inStockOnly?: boolean;
  query?: string;
  sort?: SortOption;
  page?: number;
  pageSize?: number;
}

export interface PaginatedProducts {
  items: Product[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
