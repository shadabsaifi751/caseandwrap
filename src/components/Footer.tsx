'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Send,
  MapPin,
  Phone,
  Timer,
} from 'lucide-react';
import { InstagramIcon, TwitterIcon, YoutubeIcon } from '@/components/SocialIcons';
import { STORE_INFO } from '@/data/storeInfo';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-[#050608] border-t border-white/10 pt-16 pb-5 text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">

          {/* Column 1: Brand Info & Socials (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-block">
              <div className="relative w-48 h-10 md:h-12">
                <Image
                  src="/images/CW-logo.webp"
                  alt="Case&Wrap Official Logo"
                  fill
                  className="object-contain object-left"
                />
              </div>
            </Link>

            <p className="text-slate-400 max-w-sm text-sm">
              Give your device a new identity. Premium 3D textured skins precision-engineered for MacBooks, iPhones, Androids, and gaming rigs.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={STORE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-[#D4F828] hover:text-black text-slate-300 flex items-center justify-center transition-all"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>

              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-[#D4F828] hover:text-black text-slate-300 flex items-center justify-center transition-all"
                aria-label="Twitter / X"
              >
                <TwitterIcon className="w-4 h-4" />
              </a>

              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-[#D4F828] hover:text-black text-slate-300 flex items-center justify-center transition-all"
                aria-label="YouTube"
              >
                <YoutubeIcon className="w-4 h-4" />
              </a>
            </div>

            <div className="pt-2 text-slate-400 space-y-2">
              <p className="flex items-center gap-1.5 text-xs text-white">
                <MapPin className="w-3.5 h-3.5 text-[#D4F828]" />
                Rajouri Garden, New Delhi 110027
              </p>
              <p className="flex items-center gap-1.5 text-xs text-white">
                <Timer className="w-3.5 h-3.5 text-[#D4F828]" />
                Open All 7 Days: 12:00 PM – 9:30 PM
              </p>
              <p className="flex items-center gap-1.5 text-xs text-white">
                <Phone className="w-3.5 h-3.5 text-[#D4F828]" />
                +91 8586061101
              </p>
            </div>
          </div>

          {/* Column 2: SHOP (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-black uppercase tracking-wider text-white">
              SHOP
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="/laptop-skins" className="hover:text-[#D4F828] transition-colors">
                  Laptop Skins
                </Link>
              </li>
              <li>
                <Link href="/phone-skins" className="hover:text-[#D4F828] transition-colors">
                  Phone Skins
                </Link>
              </li>
              <li>
                <Link href="/shop?category=tablet" className="hover:text-[#D4F828] transition-colors">
                  Tablet Skins
                </Link>
              </li>
              <li>
                <Link href="/shop?category=gaming-laptop" className="hover:text-[#D4F828] transition-colors">
                  Gaming Skins
                </Link>
              </li>
              <li>
                <Link href="/shop?category=audio" className="hover:text-[#D4F828] transition-colors">
                  Earbuds &amp; Camera
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: EXPLORE (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-black uppercase tracking-wider text-white">
              EXPLORE
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="/shop" className="hover:text-[#D4F828] transition-colors">
                  Textures
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#D4F828] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/how-it-works" className="hover:text-[#D4F828] transition-colors">
                  How It Works
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: COMPANY & HELP (4 cols Newsletter) */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-xs font-black uppercase tracking-wider text-white">
              JOIN THE CLUB
            </h4>
            <p className="text-xs text-slate-300">
              Get early access to new limited edition drops, secret discount codes, and exclusive studio discounts.
            </p>

            <form onSubmit={handleSubscribe} className="flex items-center gap-2">
              <input
                type="email"
                required
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 bg-white/5 border border-white/10 focus:border-[#D4F828] rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Subscribe to newsletter"
                className="px-4 py-2.5 bg-[#D4F828] hover:bg-[#bce01e] text-black font-bold rounded-xl flex items-center justify-center transition-all hover:scale-105 active:scale-95"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>

            {subscribed && (
              <p className="text-xs text-[#D4F828] font-bold">
                ✓ Thank you for joining! Check your inbox for 10% off code.
              </p>
            )}

            <div className="flex items-center gap-4 text-[11px] pt-2 text-slate-500">
              <Link href="/contact" className="hover:text-white transition-colors">
                Rajouri Garden Studio
              </Link>
              <span>•</span>
              <Link href="/how-it-works" className="hover:text-white transition-colors">
                Shipping &amp; Returns
              </Link>
              <span>•</span>
              <Link href="/contact" className="hover:text-white transition-colors">
                Privacy
              </Link>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright */}
        <div className="pt-5 flex flex-col sm:flex-row items-center justify-center gap-4 text-slate-500 text-[11px]">
          <p>© 2026 CASE&amp;WRAP. All rights reserved. Precision Skins India.</p>
        </div>
      </div>
    </footer>
  );
}
