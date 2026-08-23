import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { CartProvider } from '@/context/CartContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppFloating from '@/components/WhatsAppFloating';
import { STORE_INFO } from '@/data/storeInfo';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Case&Wrap | Premium 3D Textured Mobile & Laptop Skins | Delhi',
  description:
    'Custom precision-crafted 3D textured skins for MacBook, iPhone, Android, Gaming Laptops, and Consoles. Zero residue, bubble-free install. Visit our flagship store at Rajouri Garden, New Delhi or order online with Pan-India delivery.',
  keywords: [
    'mobile skins delhi',
    'laptop skins rajouri garden',
    'macbook 3d skins',
    'iphone 15 pro wrap',
    'custom laptop skins',
    'case and wrap delhi',
    'gaming laptop skins',
    'bubble free device wraps',
  ],
  authors: [{ name: 'Case&Wrap' }],
  creator: 'Case&Wrap',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://caseandwrap.in',
    title: 'CASE&WRAP - Design It. Wrap It. Own It.',
    description:
      'Precision 3D textured skins for MacBook, iPhone, iPad, Gaming Laptops. Visit our Rajouri Garden Delhi store or order via WhatsApp.',
    siteName: 'Case&Wrap Mobile & Laptop Skins',
  },
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'MobilePhoneRepairStore',
    name: STORE_INFO.name,
    alternateName: STORE_INFO.hindiName,
    description:
      'Specialist in high-precision 3D textured mobile skins, laptop wraps, console skins, and screen protection.',
    image: 'https://caseandwrap.in/images/products/spiderman-macbook.webp',
    telephone: STORE_INFO.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'A2/40, Vishal Cinema Rd, Block A, Rajouri Garden',
      addressLocality: 'New Delhi',
      addressRegion: 'Delhi',
      postalCode: '110027',
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: STORE_INFO.coordinates.lat,
      longitude: STORE_INFO.coordinates.lng,
    },
    url: 'https://caseandwrap.in',
    sameAs: [STORE_INFO.instagramUrl, STORE_INFO.googleMapsUrl],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '12:00',
        closes: '21:30',
      },
    ],
    priceRange: '₹399 - ₹2499',
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.0',
      reviewCount: '53',
    },
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} dark`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-[#08090C] text-slate-100 font-sans selection:bg-[#D4F828] selection:text-black">
        <CartProvider>
          {/* Top Announcement Bar - Marquee on Mobile, Centered on Desktop */}
          <div className="bg-gradient-to-r from-black via-[#14161F] to-black border-b border-white/10 text-xs py-2 px-3 tracking-wide overflow-hidden relative">
            
            {/* Mobile View: Infinite Smooth Marquee */}
            <div className="sm:hidden w-full overflow-hidden">
              <div className="animate-marquee-mobile flex items-center gap-6 whitespace-nowrap text-[11px] font-semibold">
                <div className="flex items-center gap-2">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#D4F828] animate-ping" />
                  <span className="text-[#D4F828] font-black">⚡ FREE SHIPPING</span>
                  <span>ON ALL ORDERS ACROSS INDIA | VISIT RAJOURI GARDEN STORE OR ORDER ONLINE</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#D4F828] animate-ping" />
                  <span className="text-[#D4F828] font-black">⚡ FREE SHIPPING</span>
                  <span>ON ALL ORDERS ACROSS INDIA | VISIT RAJOURI GARDEN STORE OR ORDER ONLINE</span>
                </div>
              </div>
            </div>

            {/* Desktop View: Centered Static Bar */}
            <div className="hidden sm:flex items-center justify-center gap-2 text-center font-medium">
              <span className="inline-block w-2 h-2 rounded-full bg-[#D4F828] animate-ping" />
              <span className="text-[#D4F828] font-bold">⚡ FREE SHIPPING</span>
              <span>ON ALL ORDERS ACROSS INDIA | VISIT RAJOURI GARDEN STORE OR ORDER ONLINE</span>
            </div>

          </div>

          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />

          <WhatsAppFloating />
        </CartProvider>
      </body>
    </html>
  );
}
