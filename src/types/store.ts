export type Department = 'masculino' | 'feminino';

export type MaleCategorySlug =
  | 'camisetas'
  | 'camisas'
  | 'calcas'
  | 'bermudas'
  | 'calcados'
  | 'acessorios';

export type FemaleCategorySlug =
  | 'blusas'
  | 'vestidos'
  | 'calcas'
  | 'conjuntos'
  | 'bolsas'
  | 'acessorios';

export type CategorySlug = MaleCategorySlug | FemaleCategorySlug;

export interface CategoryInfo {
  id: string;
  slug: CategorySlug;
  department: Department;
  name: string;
  shortSubtitle: string;
  description: string;
  image: string;
}

export interface ProductColor {
  name: string;
  hex: string;
}

export interface ProductImage {
  url: string;
  alt: string;
  caption?: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  department: Department;
  categorySlug: CategorySlug;
  categoryLabel: string;
  price: number;
  promotionalPrice?: number;
  description: string;
  fabric: string;
  careNote: string;
  highlights: string[];
  images: ProductImage[];
  sizes: string[];
  colors: ProductColor[];
  isFeatured?: boolean;
  isNew?: boolean;
  createdAtOrder: number;
}

export interface CartItem {
  key: string;
  productId: string;
  slug: string;
  name: string;
  image: string;
  department: Department;
  categoryLabel: string;
  unitPrice: number;
  originalPrice: number;
  size: string;
  color: ProductColor;
  quantity: number;
}

export type SortOption =
  | 'recent'
  | 'price-asc'
  | 'price-desc'
  | 'discount-desc'
  | 'alpha-asc';

export type PriceRangeKey = 'all' | 'up-to-180' | '180-to-280' | '280-to-380' | 'above-380';
