import { INITIAL_PRODUCTS } from '@/data/db';
import { Product, ProductFilters } from '@/types';

export class ProductService {
  public static async getProducts(filters?: ProductFilters): Promise<Product[]> {
    // Simula una latencia de red para demostrar comportamiento asíncrono
    await new Promise((resolve) => setTimeout(resolve, 100));

    let products = [...INITIAL_PRODUCTS];

    if (!filters) return products;

    // Filtrado por categoría
    if (filters.category && filters.category !== 'Todos') {
      products = products.filter((p) => p.category === filters.category);
    }

    // Búsqueda por texto
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      products = products.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query)
      );
    }

    // Ordenamiento por precio
    if (filters.sortByPrice === 'asc') {
      products.sort((a, b) => a.price - b.price);
    } else if (filters.sortByPrice === 'desc') {
      products.sort((a, b) => b.price - a.price);
    }

    return products;
  }
}