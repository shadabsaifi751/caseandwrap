'use client';

import React, { useRef, useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { WhatsAppIcon } from '@/components/SocialIcons';
import { PRODUCTS, Product } from '@/data/products';

export default function FeaturedSkins() {
  const smoothEase = [0.16, 1, 0.3, 1] as const;
  const scrollRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // Scroll exact card to center of viewport
  const scrollToCard = useCallback((index: number) => {
    if (scrollRef.current) {
      const container = scrollRef.current;
      const cards = container.children;
      const targetCard = cards[index] as HTMLElement;

      if (targetCard) {
        const targetScroll = targetCard.offsetLeft - (container.clientWidth - targetCard.clientWidth) / 2;
        container.scrollTo({ left: targetScroll, behavior: 'smooth' });
        setCurrentIndex(index);
      }
    }
  }, []);

  const handleManualScroll = (direction: 'left' | 'right') => {
    const total = PRODUCTS.length;
    const nextIdx = direction === 'left'
      ? (currentIndex - 1 + total) % total
      : (currentIndex + 1) % total;
    scrollToCard(nextIdx);
  };

  // Auto-play interval effect with card centering
  useEffect(() => {
    if (isHovered) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        const next = (prev + 1) % PRODUCTS.length;
        if (scrollRef.current) {
          const container = scrollRef.current;
          const cards = container.children;
          const targetCard = cards[next] as HTMLElement;
          if (targetCard) {
            const targetScroll = targetCard.offsetLeft - (container.clientWidth - targetCard.clientWidth) / 2;
            container.scrollTo({ left: targetScroll, behavior: 'smooth' });
          }
        }
        return next;
      });
    }, 3800);

    return () => clearInterval(interval);
  }, [isHovered]);

  const handleWhatsAppQuickBuy = (product: Product, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const msg = `Hi Case&Wrap! I want to order the *${product.name}* (Price: ₹${product.price}) for my device. Please share details.`;
    window.open(`https://wa.me/918586061101?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <section className="py-10 sm:py-15 bg-[#08090C] border-t border-white/5 relative overflow-hidden">

      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[300px] bg-red-900/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      {/* Header Row with Framer Motion Entrance */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.7, ease: smoothEase }}
          className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4"
        >
          <div>
            <span className="text-xs font-semibold text-[#D4F828] uppercase tracking-widest block">
              02 • OUR FAVORITES
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold uppercase tracking-tight text-white mt-1">
              FEATURED SKINS
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Handpicked designs loved by thousands across India.
            </p>
          </div>

          {/* Navigation Controls & View All Link */}
          <div className="flex items-center justify-between sm:justify-end gap-3 w-full sm:w-auto pt-2 sm:pt-0 border-t border-white/5 sm:border-none">
            <Link
              href="/shop"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase text-slate-300 hover:text-[#D4F828] transition-colors"
            >
              <span>VIEW ALL COLLECTIONS</span>
              <ArrowRight className="w-4 h-4 text-[#D4F828]" />
            </Link>

            <div className="flex items-center gap-2.5">
              <button
                onClick={() => handleManualScroll('left')}
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/5 hover:bg-[#D4F828] border border-white/10 hover:border-[#D4F828] text-white hover:text-black flex items-center justify-center transition-all shadow-xl backdrop-blur-md active:scale-95 cursor-pointer"
                aria-label="Scroll Featured Left"
              >
                <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.5]" />
              </button>

              <button
                onClick={() => handleManualScroll('right')}
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/5 hover:bg-[#D4F828] border border-white/10 hover:border-[#D4F828] text-white hover:text-black flex items-center justify-center transition-all shadow-xl backdrop-blur-md active:scale-95 cursor-pointer"
                aria-label="Scroll Featured Right"
              >
                <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.5]" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Product Carousel with Center Alignment on Mobile */}
      <div className="max-w-8xl mx-auto">
        <div
          className="relative"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onTouchStart={() => setIsHovered(true)}
          onTouchEnd={() => setIsHovered(false)}
        >
          {/* Left & Right Soft Fade Gradients */}
          <div className="pointer-events-none absolute -left-1 top-0 bottom-0 w-8 sm:w-20 md:w-32 bg-gradient-to-r from-[#08090C] via-[#08090C]/80 to-transparent z-20" />
          <div className="pointer-events-none absolute -right-1 top-0 bottom-0 w-8 sm:w-20 md:w-32 bg-gradient-to-l from-[#08090C] via-[#08090C]/80 to-transparent z-20" />

          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8, delay: 0.15, ease: smoothEase }}
            ref={scrollRef}
            className="flex items-stretch gap-4 sm:gap-5 overflow-x-auto no-scrollbar py-4 scroll-smooth snap-x snap-mandatory px-[11vw] sm:px-6 lg:px-8"
          >
            {PRODUCTS.map((product, idx) => (
              <div
                key={product.id}
                onClick={() => scrollToCard(idx)}
                className={`snap-center flex-shrink-0 w-[78vw] max-w-[310px] sm:w-72 md:w-80 group/card bg-gradient-to-b from-white/[0.08] via-white/[0.03] to-white/[0.01] border rounded-3xl p-5 flex flex-col justify-between transition-all duration-500 backdrop-blur-2xl relative overflow-hidden cursor-pointer ${
                  currentIndex === idx
                    ? 'border-[#D4F828]/60 shadow-[0_20px_45px_rgba(212,248,40,0.15),inset_0_1px_1px_rgba(255,255,255,0.3)] scale-[1.02]'
                    : 'border-white/15 opacity-85 sm:opacity-100 hover:border-white/30'
                }`}
              >
                {/* Top glossy sheen reflection line */}
                <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-white/30 to-transparent pointer-events-none" />
                <div className="absolute -top-10 -right-10 w-24 h-24 bg-[#D4F828]/10 rounded-full blur-2xl pointer-events-none group-hover/card:bg-[#D4F828]/20 transition-colors" />

                <div className="relative z-10">
                  {/* Top Rating & Tag Pills */}
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full bg-black/40 text-white border border-white/10 backdrop-blur-md shadow-inner">
                      {product.tag || 'Popular'}
                    </span>
                    <div className="flex items-center gap-1 text-[11px] font-bold text-amber-400 bg-black/40 px-2.5 py-1 rounded-full border border-white/10 shadow-inner">
                      <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                      <span>{product.rating}</span>
                    </div>
                  </div>

                  {/* Product Visual Image Box */}
                  <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-black/80 border border-white/10 my-2 shadow-inner">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 320px"
                      className="object-cover group-hover/card:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Product Details */}
                  <div className="mt-3">
                    <h3 className="text-base font-bold tracking-wide text-white group-hover/card:text-[#D4F828] transition-colors leading-tight drop-shadow">
                      {product.name}
                    </h3>
                    <p className="text-xs text-slate-300 mt-1 line-clamp-1 font-medium">
                      {product.deviceModel}
                    </p>
                  </div>
                </div>

                {/* Price & Direct WhatsApp Order Button */}
                <div className="mt-5 pt-3.5 border-t border-white/10 flex items-center justify-between gap-2 relative z-10">
                  <div>
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-lg font-black text-white drop-shadow">
                        ₹{product.price.toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={(e) => handleWhatsAppQuickBuy(product, e)}
                    className="px-4 py-2 bg-[#D4F828] hover:bg-[#bce01e] text-black font-black text-[11px] uppercase tracking-wider rounded-xl flex items-center gap-1.5 transition-all hover:scale-105 active:scale-95 cursor-pointer"
                  >
                    <WhatsAppIcon className="w-3.5 h-3.5 fill-black" />
                    <span>Order</span>
                  </button>
                </div>

              </div>
            ))}
          </motion.div>
        </div>
      </div>

    </section>
  );
}
