'use client';

import React, { useState, useRef, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Check,
  X,
  Sparkles,
  ArrowRight,
  ChevronsLeftRight,
} from 'lucide-react';

const COMPARISON_ROWS = [
  { feature: 'Authentic 3M Cast Vinyl', us: true, others: false },
  { feature: 'True 3D Tactile Embossed Textures', us: true, others: false },
  { feature: '0.01mm Laser Precision Cut', us: true, others: false },
  { feature: '100% Zero Sticky Residue Guarantee', us: true, others: false },
  { feature: 'Patented Air-Release Bubble Free Channels', us: true, others: false },
  { feature: 'Heat-Activated Edge & Corner Hugging', us: true, others: false },
  { feature: 'Free Installation at Flagship Studio', us: true, others: false },
];

export default function ComparisonSection() {
  const easeCurve = [0.16, 1, 0.3, 1] as const;
  const [sliderPosition, setSliderPosition] = useState(50); // percentage (0 to 100)
  const isDragging = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = useCallback((e: React.PointerEvent) => {
    if (!isDragging.current || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
    const percent = Math.max(0, Math.min((x / rect.width) * 100, 100));
    setSliderPosition(percent);
  }, []);

  const handlePointerDown = (e: React.PointerEvent) => {
    isDragging.current = true;
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    handlePointerMove(e);
  };

  const handlePointerUp = () => {
    isDragging.current = false;
  };

  return (
    <section className="py-12 sm:py-18 bg-[#08090C] border-t border-white/5 relative overflow-hidden">

      {/* Subtle Background Glow */}
      <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[600px] h-[300px] bg-[#D4F828]/5 rounded-full blur-[160px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.7, ease: easeCurve }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4"
        >
          <div>
            <span className="text-xs font-semibold text-[#D4F828] uppercase tracking-widest block">
              04 • QUALITY BENCHMARK
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold uppercase tracking-tight text-white mt-1">
              ORDINARY STICKERS VS CASE&amp;WRAP
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Drag the interactive slider below to see how our 3D textured skins transform ordinary devices.
            </p>
          </div>

          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase text-slate-300 hover:text-[#D4F828] transition-colors"
          >
            <span>SEE THE DIFFERENCE</span>
            <ArrowRight className="w-4 h-4 text-[#D4F828]" />
          </Link>
        </motion.div>

        {/* 2-Column Comparison Layout with Staggered Entrance */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left Column: Glossy Comparison Matrix Table Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.75, ease: easeCurve }}
            className="lg:col-span-5 bg-gradient-to-b from-white/[0.08] via-white/[0.03] to-white/[0.01] border border-white/15 rounded-3xl p-4 sm:p-7 shadow-[inset_0_1px_1px_rgba(255,255,255,0.2),0_20px_45px_rgba(0,0,0,0.7)] backdrop-blur-2xl relative overflow-hidden"
          >
            {/* Top Sheen */}
            <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-white/30 to-transparent pointer-events-none" />

            {/* Table Header - Perfectly Scaled for 360px Mobile */}
            <div className="grid grid-cols-12 pb-3.5 border-b border-white/10 text-[10px] sm:text-xs font-black tracking-wider uppercase items-center gap-1">
              <span className="col-span-6 text-slate-400 text-[11px] sm:text-xs">
                FEATURES
              </span>
              <div className="col-span-3 text-center">
                <span className="inline-block w-full text-[#D4F828] text-center bg-[#D4F828]/15 py-1 px-1 sm:py-1.5 sm:px-2 rounded-lg sm:rounded-xl border border-[#D4F828]/40 shadow-sm text-[9px] sm:text-xs font-black tracking-tight truncate">
                  CASE&amp;WRAP
                </span>
              </div>
              <div className="col-span-3 text-center">
                <span className="text-slate-400 text-center text-[9px] sm:text-xs font-bold leading-tight block">
                  OTHERS
                </span>
              </div>
            </div>

            {/* Matrix Rows */}
            <div className="divide-y divide-white/5 text-xs">
              {COMPARISON_ROWS.map((row, i) => (
                <div key={i} className="grid grid-cols-12 py-3 sm:py-3.5 items-center gap-1">
                  <span className="col-span-6 font-bold text-slate-200 text-[11px] sm:text-xs leading-snug pr-1">
                    {row.feature}
                  </span>

                  {/* Case&Wrap column */}
                  <div className="col-span-3 flex justify-center">
                    <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#D4F828]/20 text-[#D4F828] border border-[#D4F828]/40 flex items-center justify-center font-bold shadow-[0_0_10px_rgba(16,208,101,0.2)]">
                      <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5 stroke-[3]" />
                    </span>
                  </div>

                  {/* Other skins column */}
                  <div className="col-span-3 flex justify-center">
                    <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-red-500/10 text-red-400 border border-red-500/20 flex items-center justify-center font-bold">
                      <X className="w-3 h-3 sm:w-3.5 sm:h-3.5 stroke-[2.5]" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Glossy Interactive Draggable Before / After Split Slider Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.75, delay: 0.1, ease: easeCurve }}
            className="lg:col-span-7"
          >
            <div className="bg-gradient-to-b from-white/[0.08] via-white/[0.03] to-white/[0.01] p-4 sm:p-7 rounded-3xl border border-white/15 shadow-[inset_0_1px_1px_rgba(255,255,255,0.2),0_20px_45px_rgba(0,0,0,0.7)] backdrop-blur-2xl relative overflow-hidden">
              {/* Top Sheen */}
              <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-white/30 to-transparent pointer-events-none" />

              {/* Header Badges */}
              <div className="flex items-center justify-between mb-3 sm:mb-4 text-xs font-extrabold uppercase tracking-wider">
                <button
                  onClick={() => setSliderPosition(100)}
                  className={`flex items-center gap-1 sm:gap-1.5 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-xl transition-colors cursor-pointer text-[10px] sm:text-xs ${
                    sliderPosition > 80
                      ? 'bg-white/15 text-white font-black border border-white/20'
                      : 'text-slate-400 hover:text-white bg-black/40 border border-white/5'
                  }`}
                >
                  <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-slate-400" />
                  <span>BEFORE</span>
                </button>

                <button
                  onClick={() => setSliderPosition(0)}
                  className={`flex items-center gap-1 sm:gap-1.5 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-xl transition-colors cursor-pointer text-[10px] sm:text-xs ${
                    sliderPosition < 20
                      ? 'bg-[#D4F828]/20 text-[#D4F828] font-black border border-[#D4F828]/40'
                      : 'text-slate-400 hover:text-[#D4F828] bg-black/40 border border-white/5'
                  }`}
                >
                  <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#D4F828]" />
                  <span>AFTER</span>
                </button>
              </div>

              {/* Slider Canvas Area */}
              <div
                ref={containerRef}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden cursor-ew-resize select-none bg-black border border-white/10 touch-none shadow-2xl"
              >
                {/* AFTER Image: 3D Spiderman Wrap (Full Background Base) */}
                <div className="absolute inset-0 w-full h-full pointer-events-none">
                  <Image
                    src="/images/compare/after.webp"
                    alt="After Case&Wrap 3D Spiderman Skin"
                    fill
                    priority
                    className="object-cover object-center"
                  />
                  <div className="hidden sm:block absolute top-3 right-3 bg-black/80 backdrop-blur-md border border-[#D4F828]/50 text-[#D4F828] text-[9px] sm:text-[10px] font-black uppercase px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-md z-10 shadow-lg">
                    AFTER: 3D Spiderman
                  </div>
                </div>

                {/* BEFORE Image: Plain Grey MacBook (Clipped with Smooth CSS ClipPath) */}
                <div
                  className="absolute inset-0 w-full h-full pointer-events-none will-change-[clip-path]"
                  style={{
                    clipPath: `polygon(0% 0%, ${sliderPosition}% 0%, ${sliderPosition}% 100%, 0% 100%)`,
                  }}
                >
                  <Image
                    src="/images/compare/before.webp"
                    alt="Before Ordinary Laptop"
                    fill
                    priority
                    className="object-cover object-center"
                  />
                  <div className="hidden sm:block absolute top-3 left-3 bg-black/80 backdrop-blur-md border border-white/30 text-white text-[9px] sm:text-[10px] font-black uppercase px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-md z-10 shadow-lg">
                    BEFORE: Plain Grey
                  </div>
                </div>

                {/* Draggable Divider Line & Knob */}
                <div
                  className="absolute top-0 bottom-0 w-1 bg-[#D4F828] shadow-[0_0_20px_#D4F828] z-20 pointer-events-none will-change-transform"
                  style={{
                    left: `${sliderPosition}%`,
                    transform: 'translateX(-50%)',
                  }}
                >
                  <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 left-1/2 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#D4F828] text-black flex items-center justify-center shadow-[0_0_25px_rgba(212,248,40,0.65),0_8px_20px_rgba(0,0,0,0.8)] border-2 border-black">
                    <ChevronsLeftRight className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.5]" />
                  </div>
                </div>
              </div>

              {/* Slider Helper Instruction - Single Clean Line on 360px Mobile */}
              <div className="flex items-center justify-between text-slate-400 text-[10px] sm:text-[11px] font-medium mt-3 sm:mt-4 px-1">
                <span>👈 Swipe</span>
                <span className="text-[#D4F828] font-bold">{Math.round(100 - sliderPosition)}% Wrapped</span>
                <span>3D Live 👉</span>
              </div>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
