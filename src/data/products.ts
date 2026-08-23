export interface Product {
  id: string;
  name: string;
  category: 'laptop' | 'phone' | 'tablet' | 'gaming' | 'audio';
  deviceModel: string;
  price: number;
  originalPrice: number;
  texture: string;
  tag?: string;
  rating: number;
  reviewsCount: number;
  image: string;
  accentColor: string;
  description: string;
  features: string[];
}

export const PRODUCTS: Product[] = [
  {
    id: 'spiderman-red',
    name: 'Spiderman Red Edition',
    category: 'laptop',
    deviceModel: 'MacBook Air 13" / 15" & Pro',
    price: 1699,
    originalPrice: 2199,
    texture: '3D Embossed Web Texture',
    tag: 'Bestseller',
    rating: 5.0,
    reviewsCount: 342,
    image: '/images/products/spiderman-macbook.webp',
    accentColor: '#E62429',
    description: 'Precision cut 3D honeycomb embossed Spiderman suit texture with matte finish and metallic emblem depth.',
    features: ['3D Micro-Embossed Finish', 'Air-Release Bubble Free Channels', 'Zero Residue 3M Vinyl', 'Heat-Activated Edge Wrap']
  },
  {
    id: 'superman-steel',
    name: 'Superman Steel Armor',
    category: 'laptop',
    deviceModel: 'MacBook Pro 14" / 16"',
    price: 1699,
    originalPrice: 2299,
    texture: 'Kryptonian Mesh & Metallic Crest',
    tag: 'Trending',
    rating: 4.9,
    reviewsCount: 218,
    image: '/images/products/superman-macbook.webp',
    accentColor: '#0055A5',
    description: 'Deep navy armor texture with metallic red & golden Kryptonian crest for an invincible aesthetic.',
    features: ['3D Textured Armor Plates', 'Scratch Resistant Lamination', 'Precision Trackpad + Top + Bottom Fit', 'Easy Repositioning']
  },
  {
    id: 'sportscard-legend',
    name: 'Sportscard Legend 23',
    category: 'laptop',
    deviceModel: 'MacBook Air 13" / 15"',
    price: 1699,
    originalPrice: 2099,
    texture: 'Vintage Collage Matte Texture',
    tag: 'Iconic',
    rating: 4.8,
    reviewsCount: 184,
    image: '/images/products/sportscard-macbook.webp',
    accentColor: '#CE1141',
    description: 'Chicago 23 championship collage with retro grunge tones and ultra-matte protective coating.',
    features: ['Matte Anti-Glare Shield', 'Ultra High-Def 1200DPI Print', 'Precision Apple Logo Cutout', 'Waterproof Surface']
  },
  {
    id: 'black-gold-marble',
    name: 'Black Gold Marble Luxury',
    category: 'phone',
    deviceModel: 'iPhone 15 / 16 Pro Max',
    price: 899,
    originalPrice: 1299,
    texture: 'Deep Obsidian with Gold Veins',
    tag: 'Premium Luxury',
    rating: 5.0,
    reviewsCount: 489,
    image: '/images/products/marble-phone.webp',
    accentColor: '#D4AF37',
    description: 'Italian Nero Portoro marble recreation featuring shimmering metallic gold veins on deep obsidian matte.',
    features: ['Gold Leaf Metallic Accent', 'Camera Island & Lens Precision Fit', 'Enhanced Grip Texture', 'No Glue Residue']
  },
  {
    id: 'hexa-armor',
    name: 'Hexa Armor Tactical',
    category: 'gaming',
    deviceModel: 'ASUS ROG / Lenovo Legion / Dell',
    price: 1999,
    originalPrice: 2599,
    texture: '3D Geometric Hexagon Matrix',
    tag: 'Gamer Choice',
    rating: 4.9,
    reviewsCount: 310,
    image: '/images/products/hexa-laptop.webp',
    accentColor: '#CCFF00',
    description: 'Tactical geometric hex-matrix with real tactile depth that prevents fingerprint smudges and heat buildup.',
    features: ['True 3D Tactile Hex Grip', 'Thermal Dissipation Friendly', 'Full Body Wrap (Top, Palmrest, Bottom)', 'Lifetime Fade Guarantee']
  },
  {
    id: 'cyber-matrix-neon',
    name: 'Cyberpunk Neon Matrix',
    category: 'phone',
    deviceModel: 'Samsung S24 Ultra / OnePlus 12',
    price: 899,
    originalPrice: 1199,
    texture: 'Neon Circuit Glow Lamination',
    tag: 'Cyber Glow',
    rating: 4.9,
    reviewsCount: 165,
    image: '/images/products/cyber-phone.webp',
    accentColor: '#00F0FF',
    description: 'Futuristic glowing circuit paths inspired by Night City cyberware with anti-fingerprint silky touch.',
    features: ['UV Reactive Pigments', 'Ultra Thin 0.22mm Profile', 'Precision Speaker & Port Cutouts', 'Fingerprint Shield']
  },
  {
    id: 'dark-forged-carbon',
    name: 'Forged Carbon Fiber Stealth',
    category: 'laptop',
    deviceModel: 'MacBook / ThinkPad / XPS',
    price: 1499,
    originalPrice: 1999,
    texture: 'Hypercar Forged Carbon Grain',
    tag: 'Stealth Matte',
    rating: 5.0,
    reviewsCount: 520,
    image: '/images/products/forged-carbon.webp',
    accentColor: '#71717A',
    description: 'Raw marbled forged composite texture replicating supercar aerodynamics and ultimate scratch defense.',
    features: ['Light Reflection Shift Effect', 'Military Grade Scratch Armor', '100% Bubble-Free Application', 'Smooth Beveled Edges']
  },
  {
    id: 'anime-samurai-ghost',
    name: 'Ghost Samurai Blade',
    category: 'phone',
    deviceModel: 'iPhone 14/15/16 Series',
    price: 899,
    originalPrice: 1299,
    texture: 'Japanese Ink Art & Foil Stamping',
    tag: 'Anime Edition',
    rating: 4.9,
    reviewsCount: 275,
    image: '/images/products/samurai-phone.webp',
    accentColor: '#FF3366',
    description: 'Traditional Japanese Ukiyo-e ink artwork with glowing crimson foil accents and ultra-tough lamination.',
    features: ['Ultra-Vibrant Fade-Proof Inks', 'Slim Case Compatible', 'Camera Bump Protection', 'Easy Application Kit Included']
  }
];

export const DEVICE_CATEGORIES = [
  { id: 'macbook', name: 'MacBook', subtitle: 'Air & Pro M1/M2/M3/M4', icon: 'Laptop', count: '45+ Designs', image: '/images/devices/macbook.webp' },
  { id: 'iphone', name: 'iPhone', subtitle: 'Series 11 to 16 Pro Max', icon: 'Smartphone', count: '120+ Designs', image: '/images/devices/iphone.webp' },
  { id: 'android', name: 'Android', subtitle: 'Samsung, OnePlus, Pixel, Nothing', icon: 'Smartphone', count: '90+ Designs', image: '/images/devices/android.webp' },
  { id: 'ipad', name: 'iPad', subtitle: 'Pro, Air, Mini Series', icon: 'Tablet', count: '30+ Designs', image: '/images/devices/ipad.webp' },
  { id: 'gaming-laptop', name: 'Gaming Laptop', subtitle: 'ROG, Legion, Alienware, Predator', icon: 'Flame', count: '50+ Designs', image: '/images/devices/gaming-laptop.webp' },
  { id: 'gaming-console', name: 'Gaming Console', subtitle: 'PS5, Xbox Series X, Steam Deck', icon: 'Gamepad2', count: '35+ Designs', image: '/images/devices/console.webp' },
  { id: 'tablet', name: 'Tablet & iPad', subtitle: 'Galaxy Tab, Surface Pro', icon: 'Layers', count: '25+ Designs', image: '/images/devices/tablet.webp' },
];

export const TEXTURE_TYPES = [
  { id: '3d-embossed', name: '3D Embossed Depth', desc: 'Real tactile feel and deep grooves' },
  { id: 'forged-carbon', name: 'Forged Carbon Fiber', desc: 'Matte marbled composite texture' },
  { id: 'matte-velvet', name: 'Matte Velvet Lamination', desc: 'Silky smooth anti-glare finish' },
  { id: 'leather-grain', name: 'Raw Leather Grain', desc: 'Classic vintage luxury grip' },
  { id: 'gold-marble', name: 'Luxury Veined Marble', desc: 'Glossy & metallic stone finish' },
  { id: 'honeycomb-matrix', name: 'Honeycomb Hex Matrix', desc: 'Tactical cyberpunk grip' },
];
