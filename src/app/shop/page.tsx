'use client';

import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Star,
  SlidersHorizontal,
} from 'lucide-react';
import { PRODUCTS, Product } from '@/data/products';
import { WhatsAppIcon } from '@/components/SocialIcons';

export default function ShopPage() {
  const smoothEase = [0.16, 1, 0.3, 1] as const;
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('popular');

  const categories = [
    { id: 'all', label: 'All Wraps' },
    { id: 'laptop', label: 'MacBook & Laptops' },
    { id: 'phone', label: 'iPhone & Android' },
    { id: 'gaming', label: 'Gaming Rigs & ROG' },
  ];

  const filteredProducts = useMemo(() => {
    let list = [...PRODUCTS];

    if (selectedCategory !== 'all') {
      list = list.filter((p) => p.category === selectedCategory);
    }

    return list.sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return b.reviewsCount - a.reviewsCount;
    });
  }, [selectedCategory, sortBy]);

  const handleWhatsAppQuickBuy = (product: Product, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const msg = `Hi Case&Wrap! I want to order the *${product.name}* (₹${product.price}) from the shop collection.`;
    window.open(`https://wa.me/918586061101?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <div className="py-12 bg-[#08090C] min-h-screen text-white relative overflow-hidden">
      
      {/* Background Ambient Glow */}
      <div className="absolute top-1/4 right-10 w-[500px] h-[300px] bg-[#D4F828]/5 rounded-full blur-[160px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header with Framer Motion Entrance */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: smoothEase }}
          className="mb-10 text-left"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-[#D4F828]">
            COLLECTIONS &amp; TEXTURES
          </span>
          <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight mt-1">
            ALL SKINS &amp; WRAPS
          </h1>
          <p className="text-sm text-slate-400 mt-3 max-w-3xl">
            Explore 500+ precision-cut 3D textured skins for Apple, Samsung, OnePlus, Dell, Lenovo, and gaming setups.
          </p>
        </motion.div>

        {/* Filter Controls Bar */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: smoothEase }}
          className="bg-[#11131B] border border-white/10 p-4 rounded-2xl mb-8 flex flex-wrap items-center justify-between gap-4 backdrop-blur-xl"
        >

          {/* Category Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => setSelectedCategory(c.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  selectedCategory === c.id
                    ? 'bg-[#D4F828] text-black shadow-md'
                    : 'bg-white/5 text-slate-300 hover:text-white hover:bg-white/10'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          {/* Sort dropdown */}
          <div className="flex items-center gap-3">
            <span className="text-xs text-slate-400 font-semibold flex items-center gap-1">
              <SlidersHorizontal className="w-3.5 h-3.5" /> Sort:
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-[#181B26] border border-white/10 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none cursor-pointer"
            >
              <option value="popular">Most Popular</option>
              <option value="rating">Highest Rated</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </motion.div>

        {/* Products Grid with Silky Staggered Motion */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product, idx) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                whileHover={{ y: -5 }}
                transition={{
                  duration: 0.55,
                  delay: Math.min(idx * 0.04, 0.4),
                  ease: smoothEase,
                }}
                className="group/card bg-gradient-to-b from-white/[0.08] via-white/[0.03] to-white/[0.01] border border-white/15 hover:border-[#D4F828]/60 rounded-3xl p-5 flex flex-col justify-between backdrop-blur-2xl shadow-[inset_0_1px_1px_rgba(255,255,255,0.2),0_15px_35px_rgba(0,0,0,0.5)] relative overflow-hidden cursor-pointer"
              >
                <div className="relative z-10">
                  {/* Badges */}
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full bg-black/40 text-white border border-white/10 shadow-inner">
                      {product.tag || 'Trending'}
                    </span>
                    <div className="flex items-center gap-1 text-[11px] font-bold text-amber-400 bg-black/40 px-2.5 py-1 rounded-full border border-white/10 shadow-inner">
                      <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                      <span>{product.rating}</span>
                    </div>
                  </div>

                  {/* Product Image */}
                  <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-black/80 border border-white/10 my-2 shadow-inner">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                      className="object-cover group-hover/card:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Product Info */}
                  <div className="mt-3">
                    <h3 className="text-base font-bold text-white group-hover/card:text-[#D4F828] transition-colors leading-tight">
                      {product.name}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1 line-clamp-1">
                      {product.deviceModel}
                    </p>
                    <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-1">
                      Texture: {product.texture}
                    </p>
                  </div>
                </div>

                {/* Price & Action Button */}
                <div className="mt-5 pt-3.5 border-t border-white/10 flex items-center justify-between gap-2 relative z-10">
                  <div>
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-lg font-black text-white">
                        ₹{product.price.toLocaleString('en-IN')}
                      </span>
                      <span className="text-xs text-slate-500 line-through">
                        ₹{product.originalPrice.toLocaleString('en-IN')}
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

                {/* Glossy top sheen reflection line */}
                <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent pointer-events-none" />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
