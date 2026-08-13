'use client';

import React from 'react';
import Image from 'next/image';
import { useCart } from '@/context/CartContext';
import { CartItem } from '@/types'; // <-- ASEGÚRATE DE QUE ESTA LÍNEA ESTÉ PRESENTE
import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';

export const CartDrawer: React.FC = () => {
  const { cart, isCartOpen, setIsCartOpen, updateQuantity, removeFromCart, totalPrice, clearCart } =
    useCart();

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-slate-900 border-l border-slate-800 text-white flex flex-col shadow-2xl">
          {/* Header */}
          <div className="p-4 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <ShoppingBag className="h-5 w-5 text-blue-400" />
              <h2 className="text-lg font-bold">Carrito de Compras</h2>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Lista de productos */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {cart.length === 0 ? (
              <div className="text-center py-12 text-slate-500">
                <ShoppingBag className="h-12 w-12 mx-auto mb-3 opacity-30" />
                <p>El carrito está vacío</p>
              </div>
            ) : (
              cart.map(({ product, quantity }: CartItem) => (
                <div
                  key={product.id}
                  className="flex items-center space-x-3 bg-slate-800/50 border border-slate-800 p-3 rounded-lg"
                >
                  <div className="relative h-16 w-16 bg-slate-950 rounded flex-shrink-0 overflow-hidden">
                    <Image src={product.image} alt={product.name} fill className="object-cover" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-semibold truncate text-slate-200">
                      {product.name}
                    </h4>
                    <p className="text-xs text-blue-400 font-bold mt-1">
                      ${product.price.toFixed(2)}
                    </p>

                    <div className="flex items-center space-x-2 mt-2">
                      <button
                        onClick={() => updateQuantity(product.id, quantity - 1)}
                        className="p-1 rounded bg-slate-700 hover:bg-slate-600 text-slate-200"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="text-xs font-bold w-4 text-center">{quantity}</span>
                      <button
                        onClick={() => updateQuantity(product.id, quantity + 1)}
                        className="p-1 rounded bg-slate-700 hover:bg-slate-600 text-slate-200"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                  </div>

                  <button
                    onClick={() => removeFromCart(product.id)}
                    className="p-2 text-slate-500 hover:text-red-400 transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Footer del Carrito */}
          {cart.length > 0 && (
            <div className="p-4 border-t border-slate-800 space-y-4 bg-slate-950/50">
              <div className="flex items-center justify-between text-base font-bold">
                <span className="text-slate-400">Total a Pagar:</span>
                <span className="text-2xl text-blue-400">${totalPrice.toFixed(2)}</span>
              </div>

              <div className="flex space-x-2">
                <button
                  onClick={clearCart}
                  className="w-1/3 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold rounded-lg transition-colors"
                >
                  Vaciar
                </button>
                <button
                  onClick={() => alert('¡Compra procesada con éxito!')}
                  className="w-2/3 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-lg transition-colors shadow-lg shadow-blue-600/30"
                >
                  Finalizar Compra
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};