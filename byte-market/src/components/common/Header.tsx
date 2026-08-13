'use client';

import React from 'react';
import { ShoppingCart, Cpu } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export const Header: React.FC = () => {
  const { totalItems, setIsCartOpen } = useCart();

  return (
    <header className="sticky top-0 z-40 bg-slate-900 border-b border-slate-800 text-white backdrop-blur-md bg-opacity-90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="bg-blue-600 p-2 rounded-lg">
            <Cpu className="h-6 w-6 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
            ByteMarket
          </span>
        </div>

        <button
          onClick={() => setIsCartOpen(true)}
          className="relative p-2 text-slate-300 hover:text-white transition-colors bg-slate-800 hover:bg-slate-700 rounded-full"
          aria-label="Abrir carrito de compras"
        >
          <ShoppingCart className="h-6 w-6" />
          {totalItems > 0 && (
            <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center border-2 border-slate-900 animate-pulse">
              {totalItems}
            </span>
          )}
        </button>
      </div>
    </header>
  );
};