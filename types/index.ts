export type ProductCategory = 'vegetable' | 'fruit' | 'herb' | 'bundle';

export interface Product {
  id: number;
  name: string;
  category: ProductCategory;
  price: number;
  unit: string;
  image: string;
  badge?: string;
  description: string;
  origin: string;
  inStock: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}
