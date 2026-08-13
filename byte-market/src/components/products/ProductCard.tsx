'use client';

import React from 'react';
import Image from 'next/image';
import { Product } from '@/types';
import { useCart } from '@/context/CartContext';
import { ShoppingCart } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-md hover:shadow-xl hover:border-slate-700 transition-all duration-300 flex flex-col h-full group">
      <div className="relative h-48 w-full bg-slate-950 overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <span className="absolute top-2 right-2 bg-blue-600/90 backdrop-blur-md text-white text-xs font-semibold px-2.5 py-1 rounded-full">
          {product.category}
        </span>
      </div>

      <div className="p-5 flex flex-col flex-grow text-white">
        <h3 className="text-lg font-bold text-slate-100 line-clamp-1 mb-2 group-hover:text-blue-400 transition-colors">
          {product.name}
        </h3>
        <p className="text-slate-400 text-xs mb-4 line-clamp-2 flex-grow">
          {product.description}
        </p>

        <div className="flex flex-wrap gap-1 mb-4">
          {product.specs.map((spec, i) => (
            <span
              key={i}
              className="bg-slate-800 text-slate-300 text-[10px] px-2 py-0.5 rounded border border-slate-700"
            >
              {spec}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between mt-auto pt-3 border-t border-slate-800">
          <div>
            <span className="text-xs text-slate-500 block">Precio</span>
            <span className="text-xl font-extrabold text-blue-400">
              ${product.price.toFixed(2)}
            </span>
          </div>

          <button
            onClick={() => addToCart(product)}
            className="flex items-center space-x-1.5 bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white text-xs font-bold px-3 py-2 rounded-lg transition-colors shadow-sm"
          >
            <ShoppingCart className="h-4 w-4" />
            <span>Agregar</span>
          </button>
        </div>
      </div>
    </div>
  );
};