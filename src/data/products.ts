export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  images: string[];
  description: string;
  specs: Record<string, string>;
  variants: {
    colors: string[];
    storage?: string[];
  };
  inStock: boolean;
  isNew?: boolean;
  isFeatured?: boolean;
  discount?: number;
}

export const categories = [
  { id: 'smartphones', name: 'Smartphones', icon: '📱', count: 45 },
  { id: 'laptops', name: 'Laptops', icon: '💻', count: 32 },
  { id: 'audio', name: 'Audio', icon: '🎧', count: 28 },
  { id: 'wearables', name: 'Wearables', icon: '⌚', count: 19 },
  { id: 'accessories', name: 'Accessories', icon: '🔌', count: 67 },
  { id: 'gaming', name: 'Gaming', icon: '🎮', count: 24 },
];

export const brands = [
  'Apple', 'Samsung', 'Sony', 'Bose', 'Google', 'Microsoft', 'Dell', 'ASUS', 'OnePlus', 'JBL'
];

export const products: Product[] = [
  {
    id: '1',
    name: 'iPhone 15 Pro Max',
    brand: 'Apple',
    category: 'smartphones',
    price: 1199,
    originalPrice: 1299,
    rating: 4.9,
    reviews: 2847,
    image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600&q=80',
      'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=600&q=80',
      'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=600&q=80',
    ],
    description: 'The most advanced iPhone ever with A17 Pro chip, titanium design, and 5x optical zoom.',
    specs: {
      'Display': '6.7" Super Retina XDR OLED',
      'Processor': 'A17 Pro Chip',
      'RAM': '8GB',
      'Storage': '256GB / 512GB / 1TB',
      'Battery': '4422 mAh',
      'Camera': '48MP + 12MP + 12MP',
    },
    variants: {
      colors: ['Natural Titanium', 'Blue Titanium', 'White Titanium', 'Black Titanium'],
      storage: ['256GB', '512GB', '1TB'],
    },
    inStock: true,
    isNew: true,
    isFeatured: true,
    discount: 8,
  },
  {
    id: '2',
    name: 'MacBook Pro 16"',
    brand: 'Apple',
    category: 'laptops',
    price: 2499,
    originalPrice: 2699,
    rating: 4.8,
    reviews: 1923,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=80',
      'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=600&q=80',
    ],
    description: 'Supercharged by M3 Pro or M3 Max chip for unprecedented performance.',
    specs: {
      'Display': '16.2" Liquid Retina XDR',
      'Processor': 'Apple M3 Pro',
      'RAM': '18GB Unified Memory',
      'Storage': '512GB SSD',
      'Battery': 'Up to 22 hours',
      'Weight': '2.14 kg',
    },
    variants: {
      colors: ['Space Black', 'Silver'],
      storage: ['512GB', '1TB', '2TB'],
    },
    inStock: true,
    isFeatured: true,
    discount: 7,
  },
  {
    id: '3',
    name: 'Sony WH-1000XM5',
    brand: 'Sony',
    category: 'audio',
    price: 349,
    originalPrice: 399,
    rating: 4.7,
    reviews: 5621,
    image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600&q=80',
      'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600&q=80',
    ],
    description: 'Industry-leading noise cancellation with exceptional sound quality.',
    specs: {
      'Driver': '30mm',
      'Frequency': '4Hz-40,000Hz',
      'Battery': '30 hours',
      'Noise Cancellation': 'Adaptive',
      'Connectivity': 'Bluetooth 5.2',
      'Weight': '250g',
    },
    variants: {
      colors: ['Black', 'Silver', 'Midnight Blue'],
    },
    inStock: true,
    isFeatured: true,
    discount: 13,
  },
  {
    id: '4',
    name: 'Samsung Galaxy S24 Ultra',
    brand: 'Samsung',
    category: 'smartphones',
    price: 1299,
    rating: 4.8,
    reviews: 3421,
    image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600&q=80',
    ],
    description: 'Galaxy AI is here. Search like never before, Icons icons icons, Icons icons icons.',
    specs: {
      'Display': '6.8" Dynamic AMOLED 2X',
      'Processor': 'Snapdragon 8 Gen 3',
      'RAM': '12GB',
      'Storage': '256GB / 512GB / 1TB',
      'Battery': '5000 mAh',
      'Camera': '200MP + 12MP + 50MP + 10MP',
    },
    variants: {
      colors: ['Titanium Black', 'Titanium Gray', 'Titanium Violet', 'Titanium Yellow'],
      storage: ['256GB', '512GB', '1TB'],
    },
    inStock: true,
    isNew: true,
    isFeatured: true,
  },
  {
    id: '5',
    name: 'Apple Watch Ultra 2',
    brand: 'Apple',
    category: 'wearables',
    price: 799,
    rating: 4.9,
    reviews: 1876,
    image: 'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=600&q=80',
    ],
    description: 'The most rugged and capable Apple Watch pushes the limits.',
    specs: {
      'Display': '49mm Always-On Retina',
      'Processor': 'S9 SiP',
      'Battery': 'Up to 36 hours',
      'Water Resistance': '100m',
      'GPS': 'Precision dual-frequency',
      'Material': 'Titanium',
    },
    variants: {
      colors: ['Natural Titanium'],
    },
    inStock: true,
    isNew: true,
  },
  {
    id: '6',
    name: 'Dell XPS 15',
    brand: 'Dell',
    category: 'laptops',
    price: 1899,
    originalPrice: 2099,
    rating: 4.6,
    reviews: 2134,
    image: 'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=600&q=80',
    ],
    description: 'Premium ultrabook with stunning InfinityEdge display.',
    specs: {
      'Display': '15.6" OLED 3.5K',
      'Processor': 'Intel Core i7-13700H',
      'RAM': '16GB DDR5',
      'Storage': '512GB NVMe SSD',
      'Graphics': 'NVIDIA RTX 4050',
      'Weight': '1.86 kg',
    },
    variants: {
      colors: ['Platinum Silver', 'Frost White'],
      storage: ['512GB', '1TB'],
    },
    inStock: true,
    discount: 10,
  },
  {
    id: '7',
    name: 'AirPods Pro 2',
    brand: 'Apple',
    category: 'audio',
    price: 249,
    rating: 4.8,
    reviews: 8934,
    image: 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=600&q=80',
    ],
    description: 'Rebuilt from the sound up with H2 chip for smarter noise cancellation.',
    specs: {
      'Chip': 'Apple H2',
      'ANC': 'Active Noise Cancellation',
      'Battery': '6 hours (30 with case)',
      'Water Resistance': 'IPX4',
      'Connectivity': 'Bluetooth 5.3',
      'Spatial Audio': 'Yes',
    },
    variants: {
      colors: ['White'],
    },
    inStock: true,
    isFeatured: true,
  },
  {
    id: '8',
    name: 'PlayStation 5',
    brand: 'Sony',
    category: 'gaming',
    price: 499,
    rating: 4.9,
    reviews: 15234,
    image: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=600&q=80',
    ],
    description: 'Experience lightning-fast loading with an ultra-high speed SSD.',
    specs: {
      'CPU': 'AMD Zen 2 8-core',
      'GPU': 'AMD RDNA 2 10.28 TFLOPs',
      'RAM': '16GB GDDR6',
      'Storage': '825GB SSD',
      'Resolution': 'Up to 8K',
      'Frame Rate': 'Up to 120fps',
    },
    variants: {
      colors: ['Standard', 'Digital Edition'],
    },
    inStock: true,
    isFeatured: true,
  },
  {
    id: '9',
    name: 'Bose QuietComfort Ultra',
    brand: 'Bose',
    category: 'audio',
    price: 429,
    rating: 4.7,
    reviews: 2341,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80',
    ],
    description: 'World-class noise cancellation with immersive spatial audio.',
    specs: {
      'Driver': 'TriPort acoustic architecture',
      'Battery': '24 hours',
      'Noise Cancellation': 'Adjustable',
      'Connectivity': 'Bluetooth 5.3',
      'Weight': '250g',
      'Audio': 'Immersive Spatial Audio',
    },
    variants: {
      colors: ['Black', 'White Smoke', 'Sandstone'],
    },
    inStock: true,
    isNew: true,
  },
  {
    id: '10',
    name: 'Samsung Galaxy Tab S9 Ultra',
    brand: 'Samsung',
    category: 'accessories',
    price: 1199,
    originalPrice: 1299,
    rating: 4.6,
    reviews: 876,
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&q=80',
    ],
    description: 'The biggest, boldest Galaxy Tab with S Pen included.',
    specs: {
      'Display': '14.6" Dynamic AMOLED 2X',
      'Processor': 'Snapdragon 8 Gen 2',
      'RAM': '12GB',
      'Storage': '256GB',
      'Battery': '11200 mAh',
      'S Pen': 'Included',
    },
    variants: {
      colors: ['Graphite', 'Beige'],
      storage: ['256GB', '512GB', '1TB'],
    },
    inStock: true,
    discount: 8,
  },
  {
    id: '11',
    name: 'Google Pixel 8 Pro',
    brand: 'Google',
    category: 'smartphones',
    price: 999,
    rating: 4.7,
    reviews: 1567,
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&q=80',
    ],
    description: 'The best of Google with advanced AI features and pro-level camera.',
    specs: {
      'Display': '6.7" LTPO OLED',
      'Processor': 'Google Tensor G3',
      'RAM': '12GB',
      'Storage': '128GB / 256GB / 512GB',
      'Battery': '5050 mAh',
      'Camera': '50MP + 48MP + 48MP',
    },
    variants: {
      colors: ['Obsidian', 'Porcelain', 'Bay'],
      storage: ['128GB', '256GB', '512GB'],
    },
    inStock: true,
    isNew: true,
  },
  {
    id: '12',
    name: 'ASUS ROG Zephyrus G14',
    brand: 'ASUS',
    category: 'laptops',
    price: 1599,
    rating: 4.7,
    reviews: 1234,
    image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=600&q=80',
    ],
    description: 'Ultra-slim gaming powerhouse with AniMe Matrix display.',
    specs: {
      'Display': '14" QHD 165Hz',
      'Processor': 'AMD Ryzen 9 7940HS',
      'RAM': '16GB DDR5',
      'Storage': '1TB NVMe SSD',
      'Graphics': 'NVIDIA RTX 4060',
      'Weight': '1.72 kg',
    },
    variants: {
      colors: ['Moonlight White', 'Eclipse Gray'],
    },
    inStock: true,
    isFeatured: true,
  },
];

export const flashDeals = products.filter(p => p.discount && p.discount > 0).slice(0, 4);
export const featuredProducts = products.filter(p => p.isFeatured);
export const newArrivals = products.filter(p => p.isNew);
