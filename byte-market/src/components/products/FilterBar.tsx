'use client';

import React from 'react';
import { Category, ProductFilters, SortOrder } from '@/types';
import { Search, SlidersHorizontal } from 'lucide-react';

interface FilterBarProps {
  filters: ProductFilters;
  onFilterChange: (filters: ProductFilters) => void;
}

const CATEGORIES: (Category | 'Todos')[] = [
  'Todos',
  'Procesadores',
  'Tarjetas de Video',
  'Monitores',
  'Periféricos',
  'Almacenamiento',
];

export const FilterBar: React.FC<FilterBarProps> = ({ filters, onFilterChange }) => {
  return (
    <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl shadow-lg mb-8 text-white space-y-4 md:space-y-0 md:flex md:items-center md:justify-between md:space-x-4">
      {/* Búsqueda por texto */}
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
        <input
          type="text"
          placeholder="Buscar componentes..."
          value={filters.searchQuery}
          onChange={(e) => onFilterChange({ ...filters, searchQuery: e.target.value })}
          className="w-full pl-10 pr-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4 items-stretch sm:items-center">
        {/* Filtro por Categoría */}
        <div className="flex items-center space-x-2">
          <SlidersHorizontal className="text-slate-400 h-4 w-4 hidden sm:block" />
          <select
            value={filters.category}
            onChange={(e) =>
              onFilterChange({ ...filters, category: e.target.value as Category | 'Todos' })
            }
            className="w-full sm:w-auto bg-slate-800 border border-slate-700 text-slate-200 text-sm rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* Ordenamiento por Precio */}
        <div>
          <select
            value={filters.sortByPrice}
            onChange={(e) =>
              onFilterChange({ ...filters, sortByPrice: e.target.value as SortOrder })
            }
            className="w-full sm:w-auto bg-slate-800 border border-slate-700 text-slate-200 text-sm rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          >
            <option value="none">Sin ordenar</option>
            <option value="asc">Precio: Menor a Mayor</option>
            <option value="desc">Precio: Mayor a Menor</option>
          </select>
        </div>
      </div>
    </div>
  );
};