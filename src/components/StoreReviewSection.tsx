'use client';

import React, { useRef, useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import {
  Star,
  CheckCircle2,
  Quote,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { GOOGLE_REVIEWS } from '@/data/storeInfo';

export default function StoreReviewSection() {
  const easeCurve = [0.16, 1, 0.3, 1] as const;
  const scrollRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // Center exact review card in the container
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
    const total = GOOGLE_REVIEWS.length;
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
        const next = (prev + 1) % GOOGLE_REVIEWS.length;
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

  return (
    <section className="pt-10 sm:pt-15 bg-[#08090C] border-t border-white/5 relative overflow-hidden">

      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-purple-900/10 rounded-full blur-[150px] pointer-events-none -z-10" />

      {/* Header Row with Scroll Reveal */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.7, ease: easeCurve }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6"
        >
          <div>
            <span className="text-xs font-semibold text-[#D4F828] uppercase tracking-widest block">
              05 • CLIENT TESTIMONIALS
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-white mt-1">
              WHAT OUR CLIENTS SAY
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-2 max-w-4xl">
              Real stories and Google reviews from tech lovers across India who transformed their everyday devices with CASE&amp;WRAP.
            </p>
          </div>

          {/* Carousel Arrow Controls */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => handleManualScroll('left')}
              className="w-11 h-11 rounded-full bg-white/5 hover:bg-[#D4F828] border border-white/10 hover:border-[#D4F828] text-white hover:text-black flex items-center justify-center transition-all shadow-xl backdrop-blur-md active:scale-95 cursor-pointer"
              aria-label="Scroll Testimonials Left"
            >
              <ChevronLeft className="w-5 h-5 stroke-[2.5]" />
            </button>

            <button
              onClick={() => handleManualScroll('right')}
              className="w-11 h-11 rounded-full bg-white/5 hover:bg-[#D4F828] border border-white/10 hover:border-[#D4F828] text-white hover:text-black flex items-center justify-center transition-all shadow-xl backdrop-blur-md active:scale-95 cursor-pointer"
              aria-label="Scroll Testimonials Right"
            >
              <ChevronRight className="w-5 h-5 stroke-[2.5]" />
            </button>
          </div>
        </motion.div>
      </div>

      {/* Testimonials Auto-Play Carousel Slider with Center Snapping on Mobile */}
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
            transition={{ duration: 0.8, delay: 0.15, ease: easeCurve }}
            ref={scrollRef}
            className="flex pb-20 items-stretch gap-4 sm:gap-5 overflow-x-auto no-scrollbar py-4 scroll-smooth snap-x snap-mandatory px-[10vw] sm:px-6 lg:px-8"
          >
            {GOOGLE_REVIEWS.map((review, idx) => (
              <div
                key={review.id}
                onClick={() => scrollToCard(idx)}
                className={`snap-center flex-shrink-0 w-[80vw] max-w-[340px] sm:w-80 md:w-96 bg-gradient-to-b from-white/[0.08] via-white/[0.03] to-white/[0.01] border rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-500 backdrop-blur-2xl relative group overflow-hidden cursor-pointer ${
                  currentIndex === idx
                    ? 'border-[#D4F828]/60 shadow-[0_20px_45px_rgba(212,248,40,0.15),inset_0_1px_1px_rgba(255,255,255,0.3)] scale-[1.02]'
                    : 'border-white/15 opacity-85 sm:opacity-100 hover:border-white/30'
                }`}
              >
                {/* Glossy top edge light sheen */}
                <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-white/40 to-transparent pointer-events-none" />
                <div className="absolute -top-12 -right-12 w-28 h-28 bg-[#D4F828]/10 rounded-full blur-2xl pointer-events-none group-hover:bg-[#D4F828]/20 transition-colors" />

                <div className="relative z-10">
                  {/* Top: Name & Verified Badge + Stars */}
                  <div className="flex items-start justify-between gap-2 mb-4">
                    <div>
                      <h3 className="text-base font-black text-white flex items-center gap-1.5 drop-shadow">
                        <span>{review.name}</span>
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 fill-emerald-400/20 flex-shrink-0" />
                      </h3>
                      <span className="text-[11px] text-slate-400 font-medium block mt-0.5">
                        {review.badge || 'Verified Client'} {review.reviewCount && `• ${review.reviewCount}`}
                      </span>
                    </div>

                    {/* Glossy 5-Star Rating Pill */}
                    <div className="flex text-amber-400 items-center gap-0.5 bg-black/40 px-2.5 py-1 rounded-full border border-white/10 shadow-inner flex-shrink-0">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                  </div>

                  {/* Decorative Quotation Mark with Glow */}
                  <div className="text-white/15 mb-2">
                    <Quote className="w-6 h-6 rotate-180" />
                  </div>

                  {/* Review Comment Text */}
                  <p className="text-sm text-slate-200 leading-relaxed font-normal">
                    &ldquo;{review.comment}&rdquo;
                  </p>
                </div>

                {/* Bottom: Device Wrapped Tag + Date */}
                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs gap-2 relative z-10">
                  <div className="flex items-center gap-1.5 truncate bg-black/30 px-3 py-1.5 rounded-xl border border-white/5">
                    <span className="text-[10px] uppercase tracking-wider font-black text-[#D4F828] flex-shrink-0">
                      Wrapped:
                    </span>
                    <span className="text-slate-300 font-semibold text-xs truncate">
                      {review.deviceWrapped}
                    </span>
                  </div>

                  <span className="text-[11px] text-slate-400 font-medium flex-shrink-0">
                    {review.date}
                  </span>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  );
}
