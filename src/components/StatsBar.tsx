'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Layers, Sparkles, ShieldCheck, Star } from 'lucide-react';

export default function StatsBar() {
  const smoothEase = [0.16, 1, 0.3, 1] as const;

  const stats = [
    {
      num: '50,000+',
      label: 'DEVICES WRAPPED',
      desc: 'Precision skins applied across India',
      icon: Layers,
      highlight: '#D4F828',
    },
    {
      num: '500+',
      label: '3D TEXTURES & DESIGNS',
      desc: 'Honeycomb, Forged Carbon & Matte',
      icon: Sparkles,
      highlight: '#D4F828',
    },
    {
      num: '100%',
      label: 'ZERO STICKY RESIDUE',
      desc: 'Authentic 3M automotive vinyl guarantee',
      icon: ShieldCheck,
      highlight: '#D4F828',
    },
    {
      num: '4.9/5',
      label: 'GOOGLE VERIFIED RATING',
      desc: 'Based on 500+ genuine customer reviews',
      icon: Star,
      highlight: '#FBBF24',
    },
  ];

  return (
    <section className="py-12 sm:py-16 bg-[#08090C] border-t border-white/5 relative overflow-hidden">
      
      {/* Background Ambient Lighting */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[250px] bg-[#D4F828]/5 rounded-full blur-[160px] pointer-events-none -z-10" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[500px] h-[250px] bg-purple-900/10 rounded-full blur-[160px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 4 Luxury Stat Cards Grid with Framer Motion Stagger on Scroll */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                whileHover={{ y: -4 }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.08,
                  ease: smoothEase,
                }}
                className="group relative bg-gradient-to-b from-white/[0.08] via-white/[0.03] to-white/[0.01] border border-white/15 hover:border-[#D4F828]/50 rounded-3xl p-6 sm:p-7 backdrop-blur-2xl transition-colors duration-200 shadow-[inset_0_1px_1px_rgba(255,255,255,0.2),0_10px_30px_rgba(0,0,0,0.4)] overflow-hidden cursor-default"
              >
                {/* Top Glass Light Sheen Reflection */}
                <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-white/30 to-transparent pointer-events-none" />
                <div className="absolute -top-10 -right-10 w-24 h-24 bg-[#D4F828]/10 rounded-full blur-2xl pointer-events-none group-hover:bg-[#D4F828]/20 transition-colors" />

                <div className="relative z-10 flex flex-col justify-between h-full space-y-4">
                  
                  {/* Top: Icon Capsule */}
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-2xl bg-black/60 border border-white/10 group-hover:border-[#D4F828]/40 flex items-center justify-center text-[#D4F828] shadow-inner transition-colors">
                      <Icon className={`w-5 h-5 ${stat.highlight === '#FBBF24' ? 'text-amber-400 fill-amber-400/20' : 'text-[#D4F828]'}`} />
                    </div>
                    {stat.num === '4.9/5' && (
                      <div className="flex text-amber-400 items-center gap-0.5 bg-black/40 px-2.5 py-1 rounded-full border border-white/10 shadow-inner">
                        {[...Array(5)].map((_, idx) => (
                          <Star key={idx} className="w-3 h-3 fill-amber-400 text-amber-400" />
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Stat Number */}
                  <div>
                    <div className="text-3xl sm:text-4xl font-bold tracking-tight text-white drop-shadow leading-none">
                      {stat.num}
                    </div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#D4F828] mt-2 block">
                      {stat.label}
                    </div>
                    <p className="text-xs text-slate-400 mt-1 font-normal leading-relaxed">
                      {stat.desc}
                    </p>
                  </div>

                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
