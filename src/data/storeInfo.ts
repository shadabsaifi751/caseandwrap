export const STORE_INFO = {
  name: 'Case&wrap MOBILE SKINS & LAPTOP SKINS',
  hindiName: '',
  tagline: 'Design It. Wrap It. Own It.',
  address: 'A2/40, Vishal Cinema Rd, Block A, Rajouri Garden, New Delhi, Delhi, 110027',
  landmark: 'Opposite Vishal Cinema, Rajouri Garden Market',
  plusCode: 'J4XC+9Q New Delhi, Delhi',
  phone: '085860 61101',
  phoneRaw: '+918586061101',
  whatsappUrl: 'https://wa.me/918586061101?text=Hi%20Case%26Wrap!%20I%20want%20to%20get%20a%20skin%20wrapped%20for%20my%20device.%20Please%20guide%20me.',
  instagram: 'caseandwrap',
  instagramUrl: 'https://www.instagram.com/caseandwrap/',
  googleMapsUrl: 'https://www.google.com/maps/place/Case%26wrap+MOBILE+SKINS+%26+LAPTOP+SKINS/@28.6484531,77.1219657,17z',
  googleRating: 4.0,
  googleReviewCount: 53,
  hours: 'Open Today: 12:00 PM – 9:30 PM (Mon-Sun)',
  coordinates: {
    lat: 28.6483961,
    lng: 77.121991,
  },
  stats: [
    { label: 'Happy Customers', value: '25K+', icon: 'Users' },
    { label: 'Unique Designs', value: '500+', icon: 'Sparkles' },
    { label: 'Device Models', value: '100+', icon: 'Cpu' },
    { label: 'Verified Reviews', value: '4.9/5 ★', sub: '23,000+ Ratings', icon: 'Star' }
  ]
};

export interface Review {
  id: string;
  name: string;
  badge?: string;
  rating: number;
  date: string;
  reviewCount?: string;
  photosCount?: string;
  comment: string;
  deviceWrapped: string;
  verified: boolean;
}

export const GOOGLE_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    name: 'Ashish Kumar Padhi',
    badge: 'Local Guide',
    reviewCount: '40 reviews',
    photosCount: '117 photos',
    rating: 5,
    date: '3 months ago',
    comment: 'Absolutely love my new skin from Case&wrap! The black carbon fiber finish looks amazing, and the precision is flawless—perfect on every edge with no bubbles. Highly recommended!',
    deviceWrapped: 'MacBook Pro + MX Master 3 + AirPods Pro (Forged Carbon)',
    verified: true,
  },
  {
    id: 'rev-2',
    name: 'Bharat Mehta',
    badge: 'Regular Customer',
    reviewCount: '8 reviews',
    photosCount: '3 photos',
    rating: 5,
    date: '3 months ago',
    comment: 'Best place to get your device wrapped. You need a lot of time here but best things take time. I am his regular customer. Coming to him since last two years. The finishing quality beats every online brand in India.',
    deviceWrapped: 'iPhone 15 Pro & Legion Gaming Laptop',
    verified: true,
  },
  {
    id: 'rev-3',
    name: 'Mayank Bhargav',
    badge: 'Verified Buyer',
    reviewCount: '2 reviews',
    rating: 5,
    date: '3 months ago',
    comment: 'Writing Absolutely loved the quality and finish of the mobile accessories and laptop skin work! The matte finish lamination gives a super premium look and feels amazing in hands.',
    deviceWrapped: 'Samsung S24 Ultra & MacBook Air M2',
    verified: true,
  },
  {
    id: 'rev-4',
    name: 'Rohan Malhotra',
    badge: 'Local Guide',
    reviewCount: '19 reviews',
    rating: 5,
    date: '1 month ago',
    comment: 'Great collection, professional work, and very satisfying service. They have 3D textured skins that you cannot find anywhere else in West Delhi. Spiderman honeycomb skin on my MacBook is insane!',
    deviceWrapped: 'MacBook Pro 16" (Spiderman 3D Red)',
    verified: true,
  },
  {
    id: 'rev-5',
    name: 'Karanvir Singh',
    badge: 'Verified Buyer',
    reviewCount: '5 reviews',
    rating: 5,
    date: '2 weeks ago',
    comment: 'Coolest wraps and skins for your gadgets 🤘🏻🔥😍. Applied right in front of you at the Rajouri Garden studio with laser precision. 10/10 recommended!',
    deviceWrapped: 'PS5 Digital + DualSense Controllers',
    verified: true,
  },
  {
    id: 'rev-6',
    name: 'Yashika Sharma',
    badge: 'Verified Client',
    reviewCount: '12 reviews',
    rating: 5,
    date: '1 month ago',
    comment: 'Got the Black Gold Marble wrap for my iPhone 15 Pro Max. The metallic gold veins catch the light so beautifully and provide great grip. Zero bubbles, flawless cutout around camera lenses!',
    deviceWrapped: 'iPhone 15 Pro Max (Black Gold Marble)',
    verified: true,
  },
  {
    id: 'rev-7',
    name: 'Sahil Arora',
    badge: 'Tech Enthusiast',
    reviewCount: '15 reviews',
    rating: 5,
    date: '3 weeks ago',
    comment: 'The tactile hex texture on my ASUS ROG laptop is next level! Keeps fingerprints completely away and protects the metal lid from scratches during travel. Best skin studio in Delhi NCR.',
    deviceWrapped: 'ASUS ROG Strix G16 (Hexa Armor Matrix)',
    verified: true,
  },
  {
    id: 'rev-8',
    name: 'Deepanshu Gupta',
    badge: 'Local Guide',
    reviewCount: '27 reviews',
    rating: 5,
    date: '4 weeks ago',
    comment: 'Ordered custom skin through WhatsApp and received it within 2 days with complete application guide. Premium quality 3M vinyl, no sticky residue left on removal.',
    deviceWrapped: 'Samsung S24 Ultra (Cyberpunk Neon)',
    verified: true,
  }
];

export const INSTAGRAM_REELS = [
  {
    id: 'reel-1',
    title: 'Spiderman 3D MacBook Wrap Application',
    duration: '0:24',
    views: '142K',
    likes: '9.8K',
    thumbnail: '/images/reels/video-1.webp',
    videoUrl: '/videos/video-1.mp4',
    badge: 'Trending Wrap'
  },
  {
    id: 'reel-2',
    title: 'Custom Precision Laptop Skin Installation',
    duration: '0:18',
    views: '98K',
    likes: '7.1K',
    thumbnail: '/images/reels/video-2.webp',
    videoUrl: '/videos/video-2.mp4',
    badge: 'Customer Favorite'
  },
  {
    id: 'reel-3',
    title: '3D Embossed Texture Showcase Live',
    duration: '0:22',
    views: '84K',
    likes: '6.4K',
    thumbnail: '/images/reels/video-3.webp',
    videoUrl: '/videos/video-3.mp4',
    badge: 'Staff Pick'
  },
  {
    id: 'reel-4',
    title: 'Flagship Studio Wrap Showcase Rajouri Garden',
    duration: '0:19',
    views: '110K',
    likes: '8.2K',
    thumbnail: '/images/reels/video-4.webp',
    videoUrl: '/videos/video-4.mp4',
    badge: 'Studio Special'
  },
  {
    id: 'reel-5',
    title: 'Hand-Crafted Precision Skin Detailing',
    duration: '0:26',
    views: '76K',
    likes: '5.9K',
    thumbnail: '/images/reels/video-5.webp',
    videoUrl: '/videos/video-5.mp4',
    badge: 'Craftsmanship'
  }
];
