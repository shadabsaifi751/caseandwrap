'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Menu,
  X,
  Flame,
  PhoneCall,
  Sparkles,
} from 'lucide-react';
import { WhatsAppIcon } from '@/components/SocialIcons';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const easeCurve = [0.16, 1, 0.3, 1] as const;

  const menuItems = [
    { href: '/', label: 'HOME' },
    { href: '/shop', label: 'ALL SKINS & WRAPS', icon: Flame },
    { href: '/shop?filter=textures', label: 'TEXTURES GALLERY', icon: Sparkles },
    { href: '/how-it-works', label: 'HOW IT WORKS & APPLICATION' },
    { href: '/about', label: 'ABOUT US' },
    { href: '/contact', label: 'CONTACT US', icon: PhoneCall, highlight: true },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#08090C]/90 backdrop-blur-xl border-b border-white/10 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">

          {/* Official Brand Logo */}
          <Link href="/" className="flex items-center gap-2 group py-1">
            <div className="relative w-48 sm:w-60 h-10 md:h-12">
              <Image
                src="/images/CW-logo.webp"
                alt="Case&Wrap Official Logo"
                fill
                priority
                className="object-contain object-left group-hover:scale-105 transition-transform duration-300"
              />
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8 text-xs font-semibold uppercase tracking-wider text-slate-300">
            <Link
              href="/"
              className="hover:text-[#D4F828] transition-colors py-2"
            >
              Home
            </Link>
            <Link
              href="/shop"
              className="hover:text-[#D4F828] transition-colors py-2"
            >
              SHOP
            </Link>

            <Link
              href="/shop?filter=textures"
              className="hover:text-[#D4F828] transition-colors py-2"
            >
              TEXTURES
            </Link>

            <Link
              href="/how-it-works"
              className="hover:text-[#D4F828] transition-colors py-2"
            >
              HOW IT WORKS
            </Link>

            <Link
              href="/about"
              className="hover:text-[#D4F828] transition-colors py-2"
            >
              ABOUT US
            </Link>

            <Link
              href="/contact"
              className="hover:text-[#D4F828] transition-colors py-2"
            >
              CONTACT US
            </Link>
          </nav>

          {/* Right Action Icons */}
          <div className="flex items-center gap-3">
            <a
              href="https://wa.me/918586061101?text=Hi%20Case%26Wrap!%20I%20have%20an%20inquiry%20about%20a%20skin."
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-2 px-4 py-2 bg-[#D4F828] text-black font-semibold text-xs uppercase tracking-wider rounded-full hover:bg-[#bce01e] transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 fill-black text-black" />
              <span>WHATSAPP</span>
            </a>

            {/* Mobile Hamburger Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 lg:hidden cursor-pointer border border-white/10"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu with Framer Motion Spring Animations */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 lg:hidden bg-black/90 backdrop-blur-2xl flex flex-col justify-between p-6 overflow-y-auto"
          >
            {/* Top Bar with Logo & Close */}
            <div className="flex items-center justify-between pb-6 border-b border-white/10">
              <div className="relative w-40 h-10">
                <Image
                  src="/images/CW-logo.webp"
                  alt="Case&Wrap Official Logo"
                  fill
                  className="object-contain object-left"
                />
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 text-slate-300 hover:text-white rounded-full bg-white/5 border border-white/10 cursor-pointer active:scale-95"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Staggered Navigation Items */}
            <div className="flex flex-col gap-2 py-4 text-sm sm:text-base font-medium tracking-wide">
              {menuItems.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.35, delay: 0.05 + idx * 0.05, ease: easeCurve }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`py-2 px-3 rounded-2xl flex items-center justify-between transition-colors ${item.highlight
                        ? 'text-[#D4F828] bg-[#D4F828]/10 border border-[#D4F828]/30'
                        : 'hover:text-[#D4F828] text-white hover:bg-white/5'
                        }`}
                    >
                      <span>{item.label}</span>
                      {Icon && <Icon className="w-5 h-5 text-[#D4F828]" />}
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            {/* Bottom Contact CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.35, ease: easeCurve }}
              className="pt-6 border-t border-white/10 flex flex-col gap-3"
            >
              <a
                href="https://wa.me/918586061101"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 bg-[#D4F828] hover:bg-[#bce01e] text-black font-extrabold text-sm uppercase rounded-2xl flex items-center justify-center gap-2 transition-all active:scale-95 shadow-lg"
              >
                <WhatsAppIcon className="w-4 h-4 fill-black text-black" />
                <span>Direct WhatsApp Inquiry</span>
              </a>
              <p className="text-center text-xs text-slate-400">
                A2/40, Vishal Cinema Rd, Rajouri Garden, New Delhi
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
