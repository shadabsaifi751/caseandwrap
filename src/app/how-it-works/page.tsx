'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Zap,
} from 'lucide-react';

export default function HowItWorksPage() {
  const easeCurve = [0.16, 1, 0.3, 1] as const;

  const steps = [
    {
      num: '01',
      title: 'CLEAN YOUR DEVICE',
      desc: 'Use the included microfiber cloth and alcohol prep pad to completely remove oil, fingerprints, and dust from your device surface.',
      tip: 'Make sure the surface is 100% dry before applying.',
    },
    {
      num: '02',
      title: 'ALIGN WITH LOGO & CAMERA',
      desc: 'Peel 20% of the 3M skin backing paper. Align perfectly with the Apple logo or camera bump cutouts before pressing down.',
      tip: 'Do not stretch the vinyl while aligning; let it lay naturally.',
    },
    {
      num: '03',
      title: 'APPLY & AIR-RELEASE',
      desc: 'Firmly swipe from the center outwards using your thumb or a soft squeegee. Micro-channels automatically push trapped air out.',
      tip: '100% Bubble-Free technology guarantees flat adherence.',
    },
    {
      num: '04',
      title: 'HEAT-ACTIVATE CORNERS',
      desc: 'Use a household hair dryer on medium heat for 4-5 seconds on corners and curved edges. Press down smoothly for seamless wrap.',
      tip: 'Heat activates the 3M pressure adhesive for permanent grip without residue.',
    },
  ];

  return (
    <div className="py-12 bg-[#08090C] min-h-screen text-white relative overflow-hidden">
      
      {/* Background Ambient Glow */}
      <div className="absolute top-1/4 left-10 w-[500px] h-[300px] bg-[#D4F828]/5 rounded-full blur-[160px] pointer-events-none -z-10" />
      <div className="absolute top-3/4 right-10 w-[500px] h-[300px] bg-purple-900/10 rounded-full blur-[160px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header with Framer Motion Entrance */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: easeCurve }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-[#D4F828]/10 text-[#D4F828] text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full border border-[#D4F828]/20 mb-3 backdrop-blur-md">
            <Zap className="w-3.5 h-3.5" />
            STEP-BY-STEP APPLICATION GUIDE
          </div>
          <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white">
            HOW TO WRAP YOUR DEVICE LIKE A PRO
          </h1>
          <p className="text-sm text-slate-300 mt-3 max-w-2xl mx-auto">
            Every Case&amp;Wrap skin is cut to 0.01mm tolerance with air-release adhesive. Follow these 4 easy steps or visit our Rajouri Garden studio for free application!
          </p>
        </motion.div>

        {/* 4 Steps Grid - Ultra Glossy Cards with Scroll Reveal */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {steps.map((step, idx) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.65, delay: idx * 0.1, ease: easeCurve }}
              className="group/card bg-gradient-to-b from-white/[0.08] via-white/[0.03] to-white/[0.01] border border-white/15 hover:border-[#D4F828]/50 rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 backdrop-blur-2xl shadow-[inset_0_1px_1px_rgba(255,255,255,0.2),0_20px_45px_rgba(0,0,0,0.7)] relative overflow-hidden"
            >
              {/* Top Glossy Light Sheen */}
              <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-white/30 to-transparent pointer-events-none" />
              <div className="absolute -top-10 -right-10 w-24 h-24 bg-[#D4F828]/10 rounded-full blur-2xl pointer-events-none group-hover/card:bg-[#D4F828]/20 transition-colors" />

              <div className="relative z-10">
                <div className="w-12 h-12 rounded-2xl bg-black/60 border border-[#D4F828]/30 flex items-center justify-center text-[#D4F828] font-bold text-xl mb-5 shadow-inner">
                  {step.num}
                </div>
                <h3 className="text-base font-semibold uppercase text-white mb-2 tracking-wide">
                  {step.title}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed font-normal">
                  {step.desc}
                </p>
              </div>

              <div className="mt-6 pt-3.5 border-t border-white/10 bg-black/40 p-3.5 rounded-2xl border border-white/5 relative z-10">
                <span className="text-[10px] font-semibold uppercase text-[#D4F828] block mb-0.5 tracking-wider">
                  PRO TIP
                </span>
                <p className="text-[11px] text-slate-400 font-normal">
                  {step.tip}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Zero Residue Removal Guarantee Box - Ultra Glossy Banner Card */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.75, ease: easeCurve }}
          className="bg-gradient-to-b from-white/[0.08] via-white/[0.03] to-white/[0.01] border border-white/15 rounded-3xl p-8 sm:p-12 mb-16 relative overflow-hidden backdrop-blur-2xl shadow-[inset_0_1px_1px_rgba(255,255,255,0.2),0_20px_45px_rgba(0,0,0,0.7)]"
        >
          {/* Top Sheen Line */}
          <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-white/30 to-transparent pointer-events-none" />
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#D4F828]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-8 space-y-3">
              <span className="text-xs font-semibold uppercase text-[#D4F828] tracking-widest block">
                100% PEACE OF MIND
              </span>
              <h2 className="text-2xl sm:text-4xl font-semibold capitalize text-white tracking-tight">
                Zero Residue Removal Guarantee
              </h2>
              <p className="text-sm text-slate-300 mt-3 leading-relaxed">
                Unlike cheap Chinese stickers that leave sticky gum on your expensive laptop or phone, Case&amp;Wrap uses authentic 3M automotive-grade cast vinyl. When you peel it off (even after 3 years), your device looks brand new without a single drop of sticky residue.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-3">
              <Link
                href="/shop"
                className="py-4 bg-[#D4F828] text-black font-black text-xs uppercase tracking-wider rounded-2xl text-center hover:bg-[#bce01e] transition-colors active:scale-95 cursor-pointer"
              >
                Browse All Skins
              </Link>
              <Link
                href="/contact"
                className="py-3.5 bg-white/10 text-white font-bold text-xs uppercase tracking-wider rounded-2xl text-center hover:bg-white/20 border border-white/15 transition-all active:scale-95 cursor-pointer"
              >
                Get it Applied at Delhi Studio
              </Link>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
