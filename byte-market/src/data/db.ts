import { Product } from '@/types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'NVIDIA GeForce RTX 4080 Super',
    category: 'Tarjetas de Video',
    price: 1199.99,
    image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=600&q=80',
    description: '16GB GDDR6X, arquitectura Ada Lovelace y DLSS 3.5.',
    specs: ['16GB GDDR6X', 'Ray Tracing Gen 3', 'DLSS 3.5']
  },
  {
    id: '2',
    name: 'AMD Ryzen 9 7950X',
    category: 'Procesadores',
    price: 589.00,
    image: 'https://images.unsplash.com/photo-1555680202-c86f0e12f086?auto=format&fit=crop&w=600&q=80',
    description: '16 núcleos y 32 hilos con frecuencia boost de hasta 5.7 GHz.',
    specs: ['16 Núcleos / 32 Hilos', 'Socket AM5', 'Zen 4']
  },
  {
    id: '3',
    name: 'Monitor ASUS ROG Swift 27" OLED 240Hz',
    category: 'Monitores',
    price: 899.50,
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=600&q=80',
    description: 'Panel QHD OLED, 0.03ms de tiempo de respuesta.',
    specs: ['2560 x 1440 QHD', '240Hz Refresh Rate', 'OLED 0.03ms']
  },
  {
    id: '4',
    name: 'Teclado Mecánico Logitech G Pro X TKL',
    category: 'Periféricos',
    price: 149.99,
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=600&q=80',
    description: 'Conectividad inalámbrica LIGHTSPEED y switches GX Red.',
    specs: ['Inalámbrico', 'Switches GX Red', 'RGB LIGHTSYNC']
  },
  {
    id: '5',
    name: 'SSD NVMe Samsung 990 PRO 2TB',
    category: 'Almacenamiento',
    price: 179.99,
    image: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=600&q=80',
    description: 'Velocidades de lectura secuencial de hasta 7450 MB/s.',
    specs: ['PCIe 4.0 NVMe', '2TB Capacidad', 'Lectura 7450 MB/s']
  },
  {
    id: '6',
    name: 'Intel Core i7-14700K',
    category: 'Procesadores',
    price: 409.99,
    image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&w=600&q=80',
    description: '20 núcleos (8P + 12E) y 28 hilos hasta 5.6 GHz.',
    specs: ['20 Núcleos', 'Socket LGA1700', 'PCIe 5.0']
  }
];