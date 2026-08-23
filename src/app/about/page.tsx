'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  Sparkles,
  Layers,
  Cpu,
  MapPin,
  Clock,
  Phone,
  ArrowRight,
  Award,
} from 'lucide-react';
import { WhatsAppIcon } from '@/components/SocialIcons';
import { STORE_INFO } from '@/data/storeInfo';

export default function AboutPage() {
  const easeCurve = [0.16, 1, 0.3, 1] as const;

  const pillars = [
    {
      icon: Cpu,
      title: 'Sub-MM Precision Fit',
      desc: 'Every skin is precision laser-measured for exact camera lens cutouts, Apple logos, speaker grilles, and tactile button clearances.',
    },
    {
      icon: Layers,
      title: 'True 3D Tactile Textures',
      desc: 'Not flat printed ink. Feel genuine embossed depth, carbon weaves, honeycombs, and luxury matte finishes in your hand.',
    },
    {
      icon: ShieldCheck,
      title: 'Zero Residue Guarantee',
      desc: 'Our premium 3M cast vinyl protects your device from daily scratches and peels off 100% clean without a trace of sticky glue.',
    },
    {
      icon: Award,
      title: 'Expert Studio Application',
      desc: 'Visit our Rajouri Garden studio for free expert application live in 15 minutes, or get easy DIY kits delivered Pan-India.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#08090C] text-white py-12 sm:py-20 relative overflow-hidden">

      {/* Background Ambient Glows */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-purple-900/10 rounded-full blur-[160px] pointer-events-none -z-10" />
      <div className="absolute top-2/3 right-10 w-[500px] h-[300px] bg-[#D4F828]/5 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Top Hero Section with Framer Motion Entrance */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: easeCurve }}
          className="text-center max-w-3xl mx-auto mb-16 sm:mb-24"
        >
          <div className="inline-flex items-center gap-2 bg-[#D4F828]/10 text-[#D4F828] text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full border border-[#D4F828]/25 mb-4 backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5" />
            OUR STORY &amp; CRAFTSMANSHIP
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white leading-tight">
            WE DON&apos;T JUST COVER DEVICES. <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4F828] to-emerald-400">
              WE REDEFINE THEM.
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-300 mt-5 leading-relaxed font-normal">
            Born out of a genuine obsession with technology and high-precision aesthetics, <strong className="text-white">CASE&amp;WRAP</strong> transforms ordinary laptops, phones, and gaming rigs into tactile works of art.
          </p>
        </motion.div>

        {/* Story & Philosophy Grid with Staggered Scroll Entrance */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.75, ease: easeCurve }}
            className="lg:col-span-6 space-y-5 text-sm text-slate-300 leading-relaxed"
          >
            <h2 className="text-2xl sm:text-3xl font-semibold capitalize text-white tracking-tight">
              Precision Engineering Meets Tactical Artistry
            </h2>
            <p>
              Founded in New Delhi, CASE&amp;WRAP started with a simple belief: gadget protection shouldn&apos;t be bulky, boring, or generic. Traditional plastic cases trap heat, scratch the finish, and add unwanted bulk.
            </p>
            <p>
              We engineered a superior alternative — custom laser-measured 3D textured skins crafted from authentic high-grade automotive vinyl. Every wrap features our proprietary micro-air-release channels for a 100% bubble-free application and guarantees zero sticky residue upon removal.
            </p>
            <div className="pt-2 grid grid-cols-2 gap-4">
              <div className="bg-gradient-to-b from-white/[0.08] via-white/[0.03] to-white/[0.01] p-5 rounded-2xl border border-white/15 hover:border-[#D4F828]/40 transition-all duration-300 backdrop-blur-2xl shadow-[inset_0_1px_1px_rgba(255,255,255,0.2),0_10px_25px_rgba(0,0,0,0.5)] relative overflow-hidden group">
                <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent pointer-events-none" />
                <span className="text-2xl sm:text-3xl font-bold text-[#D4F828] block tracking-tight drop-shadow">50,000+</span>
                <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider mt-1 block">Devices Wrapped</span>
              </div>
              <div className="bg-gradient-to-b from-white/[0.08] via-white/[0.03] to-white/[0.01] p-5 rounded-2xl border border-white/15 hover:border-[#D4F828]/40 transition-all duration-300 backdrop-blur-2xl shadow-[inset_0_1px_1px_rgba(255,255,255,0.2),0_10px_25px_rgba(0,0,0,0.5)] relative overflow-hidden group">
                <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent pointer-events-none" />
                <span className="text-2xl sm:text-3xl font-bold text-[#D4F828] block tracking-tight drop-shadow">500+</span>
                <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider mt-1 block">Device Templates</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.75, delay: 0.1, ease: easeCurve }}
            className="lg:col-span-6"
          >
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.7)] group">
              <Image
                src="/images/about-spiderman.webp"
                alt="Case&Wrap 3D Textured Skin Craftsmanship"
                fill
                priority
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase font-medium tracking-wider text-[#D4F828] bg-black/60 px-3 py-1 rounded-full border border-[#D4F828]/30">
                    Flagship Craftsmanship
                  </span>
                  <p className="text-sm font-semibold text-white mt-1">
                    Laser-Cut 3D Embossed Spiderman MacBook Wrap
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 4 Core Pillars (Glossy Glassmorphic Cards) with Staggered Entrance */}
        <div className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.65, ease: easeCurve }}
            className="text-center max-w-2xl mx-auto mb-10"
          >
            <span className="text-xs font-semibold text-[#D4F828] uppercase tracking-widest block">
              THE CASE&amp;WRAP DIFFERENCE
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold capitalize text-white tracking-tight mt-1">
              Built On Uncompromising Quality
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.6, delay: idx * 0.1, ease: easeCurve }}
                  className="bg-gradient-to-b from-white/[0.08] via-white/[0.03] to-white/[0.01] border border-white/15 hover:border-[#D4F828]/50 rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1.5 backdrop-blur-2xl shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)]"
                >
                  <div className="w-12 h-12 rounded-2xl bg-black/60 border border-[#D4F828]/30 flex items-center justify-center text-[#D4F828] mb-5 shadow-inner">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-semibold text-white uppercase tracking-wide">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-slate-300 mt-2 leading-relaxed font-normal">
                    {pillar.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Flagship Studio Card & CTA */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.75, ease: easeCurve }}
          className="bg-gradient-to-b from-white/[0.08] via-white/[0.03] to-white/[0.01] border border-white/15 rounded-3xl p-6 sm:p-10 shadow-2xl backdrop-blur-2xl relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-white/40 to-transparent pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-semibold text-[#D4F828] uppercase tracking-widest block">
                VISIT OUR DELHI FLAGSHIP STUDIO
              </span>
              <h3 className="text-2xl sm:text-4xl font-semibold capitalize text-white tracking-tight">
                Experience The Wrap Live At Rajouri Garden
              </h3>
              <p className="text-xs sm:text-sm text-slate-300">
                Walk in anytime to explore our full physical texture gallery, feel all materials in person, and watch our certified wrapping technicians wrap your device right before your eyes.
              </p>

              <div className="space-y-2 pt-2 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#D4F828] flex-shrink-0" />
                  <span>{STORE_INFO.address} ({STORE_INFO.landmark})</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#D4F828] flex-shrink-0" />
                  <span>Open All 7 Days: 12:00 PM – 9:30 PM</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#D4F828] flex-shrink-0" />
                  <span>Direct Hotline: {STORE_INFO.phone}</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3 justify-center">
              <a
                href="https://wa.me/918586061101?text=Hi%20Case%26Wrap!%20I%20want%20to%20visit%20your%20Rajouri%20Garden%20store%20or%20order%20a%20skin."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 px-6 bg-[#D4F828] hover:bg-[#bce01e] text-black font-black text-xs uppercase tracking-wider rounded-2xl flex items-center justify-center gap-2 transition-all active:scale-95 cursor-pointer"
              >
                <WhatsAppIcon className="w-4 h-4 fill-black text-black" />
                <span>Chat with us on WhatsApp</span>
              </a>

              <Link
                href="/shop"
                className="w-full py-4 px-6 bg-white/10 hover:bg-[#D4F828] text-white hover:text-black font-black text-xs uppercase tracking-wider rounded-2xl flex items-center justify-center gap-2 border border-white/15 hover:border-[#D4F828] transition-all cursor-pointer"
              >
                <span>Explore All Skins</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
