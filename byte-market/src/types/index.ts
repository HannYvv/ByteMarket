export type Category = 'Procesadores' | 'Tarjetas de Video' | 'Monitores' | 'Periféricos' | 'Almacenamiento';

export interface Product {
  id: string;
  name: string;
  category: Category;
  price: number;
  image: string;
  description: string;
  specs: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type SortOrder = 'asc' | 'desc' | 'none';

export interface ProductFilters {
  category: Category | 'Todos';
  sortByPrice: SortOrder;
  searchQuery: string;
}