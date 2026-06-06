export const categories = [
  { id: 'new-in', name: 'New In', description: 'Prendas recién llegadas con drops semanales.' },
  { id: 'streetwear', name: 'Streetwear', description: 'Oversized, cargo, denim y básicos urbanos.' },
  { id: 'essentials', name: 'Essentials', description: 'Camisetas, hoodies y conjuntos para todos los días.' },
  { id: 'party', name: 'Party Fits', description: 'Looks de noche, brillos y piezas statement.' }
];

export const products = [
  {
    id: 'sf-hoodie-onyx',
    name: 'Hoodie Oversize Onyx',
    category: 'streetwear',
    price: 49.9,
    compareAt: 64.9,
    rating: 4.8,
    badge: 'Best seller',
    colors: ['Negro', 'Grafito', 'Arena'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=80',
    description: 'Sudadera pesada con capucha doble, bolsillo canguro y caída relajada.'
  },
  {
    id: 'sf-denim-cargo',
    name: 'Cargo Denim Utility',
    category: 'streetwear',
    price: 59.9,
    compareAt: 74.9,
    rating: 4.6,
    badge: 'Trending',
    colors: ['Azul lavado', 'Negro vintage'],
    sizes: ['28', '30', '32', '34', '36'],
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=900&q=80',
    description: 'Pantalón cargo de denim rígido con bolsillos laterales y fit recto.'
  },
  {
    id: 'sf-slip-dress',
    name: 'Slip Dress Satin Glow',
    category: 'party',
    price: 45.5,
    compareAt: 58,
    rating: 4.7,
    badge: 'Nuevo',
    colors: ['Champagne', 'Rosa', 'Negro'],
    sizes: ['XS', 'S', 'M', 'L'],
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=900&q=80',
    description: 'Vestido satinado de tirantes regulables con escote fluido y largo midi.'
  },
  {
    id: 'sf-basic-tee',
    name: 'Pack 2 Camisetas Cloud',
    category: 'essentials',
    price: 24.9,
    compareAt: 32,
    rating: 4.9,
    badge: '2x pack',
    colors: ['Blanco/Negro', 'Arena/Oliva'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80',
    description: 'Camisetas de algodón peinado con cuello reforzado y tacto suave.'
  },
  {
    id: 'sf-blazer-crop',
    name: 'Blazer Crop Studio',
    category: 'new-in',
    price: 69.9,
    compareAt: 89.9,
    rating: 4.5,
    badge: 'Drop 05',
    colors: ['Marfil', 'Chocolate'],
    sizes: ['XS', 'S', 'M', 'L'],
    image: 'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=900&q=80',
    description: 'Blazer corto estructurado para combinar con jeans o pantalón sastre.'
  },
  {
    id: 'sf-knit-set',
    name: 'Conjunto Knit Weekend',
    category: 'essentials',
    price: 54.9,
    compareAt: 72,
    rating: 4.8,
    badge: 'Comfy',
    colors: ['Beige', 'Gris perla'],
    sizes: ['S', 'M', 'L'],
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80',
    description: 'Set de punto elástico con top relajado y pantalón wide leg.'
  }
];
