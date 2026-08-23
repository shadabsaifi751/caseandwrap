'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Layers,
  ShieldCheck,
  Feather,
  CheckCircle2,
  Cpu,
} from 'lucide-react';
import { WhatsAppIcon } from '@/components/SocialIcons';

export default function HeroSection() {
  const easeCurve = [0.16, 1, 0.3, 1] as const;

  const features = [
    { icon: Cpu, title: 'Precision Fit', desc: 'Exact device cutting' },
    { icon: Layers, title: '3D Textured', desc: 'Real depth. Real feel.' },
    { icon: Feather, title: 'Ultra Thin', desc: 'Feels like nothing' },
    { icon: ShieldCheck, title: 'Scratch Resistant', desc: 'Everyday protection' },
    { icon: CheckCircle2, title: 'Easy Removal', desc: 'No residue. Ever.' },
  ];

  return (
    <section className="relative overflow-hidden min-h-[620px] lg:min-h-[680px] bg-black flex flex-col justify-between pt-6 pb-12">

      {/* Full Background Banner Image with subtle scale entrance */}
      <motion.div 
        initial={{ scale: 1.08, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.2, ease: easeCurve }}
        className="absolute inset-0 z-0"
      >
        <Image
          src="/images/hero/hero-spiderman1.webp"
          alt="Case&Wrap 3D Spiderman Metallic Laptop and Phone Wraps"
          fill
          priority
          className="object-cover object-center"
        />
        {/* Subtle Light Dark Overlay */}
        <div className="absolute inset-0 bg-black/30 pointer-events-none" />
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 my-auto py-8">

        {/* Main Grid: Left Headline & Copy */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center min-h-[440px]">

          {/* Left Column: Headline & CTAs */}
          <div className="lg:col-span-8 z-10 text-left">
            
            {/* Top Pill Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: easeCurve }}
            >
              <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-widest text-[#D4F828] bg-[#D4F828]/10 px-3.5 py-1.5 rounded-full border border-[#D4F828]/30 mb-5 backdrop-blur-md">
                PREMIUM 3D TEXTURED SKINS
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.2, ease: easeCurve }}
              className="text-4xl sm:text-6xl lg:text-7xl italic font-bold uppercase tracking-normal leading-[1.15] text-white drop-shadow-2xl"
            >
              DESIGN <span className="text-[#D4F828]">IT.</span><br />
              WRAP <span className="text-[#D4F828]">IT.</span><br />
              OWN <span className="text-[#D4F828]">IT.</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35, ease: easeCurve }}
              className="mt-5 text-sm sm:text-base text-slate-200 max-w-lg font-normal leading-relaxed drop-shadow"
            >
              Precision-crafted 3D skins that elevate your device&apos;s style and protect it every day. Hand-applied in Rajouri Garden, New Delhi &amp; shipped across India.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45, ease: easeCurve }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <Link
                href="/shop"
                className="px-8 py-4 flex items-center gap-3 bg-gradient-to-b from-white/[0.08] to-white/[0.02] border border-[#D4F828]/25 hover:border-[#D4F828]/50 backdrop-blur-xl shadow-[inset_0_1px_1px_rgba(255,255,255,0.15),0_8px_20px_rgba(0,0,0,0.4)] transition-all duration-300 hover:-translate-y-0.5 group font-bold text-xs uppercase tracking-wider rounded-xl flex items-center gap-2 transition-all shadow-[0_0_30px_rgba(212,248,40,0.4)] hover:scale-105 cursor-pointer"
              >
                EXPLORE SKINS
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href="https://wa.me/918586061101?text=Hi%20Case%26Wrap!%20I%20want%20to%20inquire%20about%20a%20skin%20wrap."
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 bg-[#D4F828] hover:bg-[#D4F828] text-black font-bold text-xs uppercase tracking-wider rounded-xl border border-emerald-400/40 flex items-center gap-2.5 transition-all hover:scale-105 shadow-[0_4px_20px_rgba(16,208,101,0.4)] cursor-pointer"
              >
                <WhatsAppIcon className="w-4 h-4 fill-black text-black" />
                <span>ORDER ON WHATSAPP</span>
              </a>
            </motion.div>
          </div>

        </div>

        {/* Bottom Feature Badges Staggered Reveal - Stable Glossy Base (No Flash/Disappearing) */}
        <div className="mt-10 pt-6 border-t border-white/10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-3.5 text-slate-200">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ y: -3 }}
                transition={{
                  duration: 0.5,
                  delay: 0.35 + idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`relative overflow-hidden flex items-center gap-2.5 sm:gap-3 bg-[#111319]/95 bg-gradient-to-b from-white/[0.10] to-transparent p-2.5 sm:p-3 rounded-2xl border border-[#D4F828]/25 hover:border-[#D4F828]/60 backdrop-blur-xl shadow-[inset_0_1px_1px_rgba(255,255,255,0.2),0_10px_25px_rgba(0,0,0,0.6)] group cursor-default transition-colors duration-200 ${
                  idx === 4 ? 'col-span-2 sm:col-span-1' : ''
                }`}
              >
                {/* Top Glassy Sheen Line */}
                <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/35 to-transparent pointer-events-none" />

                <div className="w-8 h-8 rounded-xl bg-black/70 border border-[#D4F828]/25 flex items-center justify-center text-[#D4F828] flex-shrink-0 group-hover:scale-105 transition-transform duration-300 shadow-inner relative z-10">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="min-w-0 relative z-10">
                  <h4 className="text-xs font-bold text-white uppercase tracking-wide truncate">{feat.title}</h4>
                  <p className="text-[10px] text-slate-400 truncate">{feat.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
