import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { CartProvider } from '@/context/CartContext';
import { Header } from '../components/common/Header';
import { CartDrawer } from '../components/cart/CartDrawer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'ByteMarket - Tienda de Hardware & Componentes',
  description: 'Componentes de alta gama para PC gamer y estaciones de trabajo.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className={`${inter.className} bg-slate-950 text-slate-100 min-h-screen flex flex-col`}>
        <CartProvider>
          <Header />
          <div className="flex-grow">{children}</div>
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}