'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ChevronRight, ArrowRight } from 'lucide-react';

const DEVICE_ITEMS = [
  { id: 'macbook', name: 'MacBook', image: '/images/devices/macbook.webp' },
  { id: 'iphone', name: 'iPhone', image: '/images/devices/iphone.webp' },
  { id: 'android', name: 'Android', image: '/images/devices/android.webp' },
  { id: 'ipad', name: 'iPad', image: '/images/devices/ipad.webp' },
  { id: 'gaming-laptop', name: 'Gaming Laptop', image: '/images/devices/gaming-laptop.webp' },
  { id: 'gaming-console', name: 'Gaming Console', image: '/images/devices/console.webp' },
  { id: 'tablet', name: 'Tablet', image: '/images/devices/tablet.webp' },
];

export default function DeviceCarousel() {
  const easeCurve = [0.16, 1, 0.3, 1] as const;
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 280, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-10 sm:py-16 bg-[#08090C] border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Main Light Section Container with Framer Motion Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.75, ease: easeCurve }}
          className="bg-[#F2F3F6] text-black rounded-3xl p-6 sm:p-10 shadow-2xl relative"
        >

          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div>
              <span className="text-sm font-black text-[#7AA800] uppercase tracking-widest block">
                01
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold uppercase tracking-tight text-slate-900 mt-0.5">
                CHOOSE YOUR DEVICE
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Find the perfect fit for your everyday tech.
              </p>
            </div>

            <Link
              href="/shop"
              className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase text-slate-800 hover:text-black transition-colors"
            >
              <span>BROWSE ALL DEVICES</span>
              <ArrowRight className="w-4 h-4 text-slate-900" />
            </Link>
          </div>

          {/* Horizontal Devices Carousel */}
          <div className="relative">
            <div
              ref={scrollContainerRef}
              className="flex items-center gap-3.5 sm:gap-4 overflow-x-auto no-scrollbar py-2 scroll-smooth"
            >
              {DEVICE_ITEMS.map((device, idx) => (
                <motion.div
                  key={device.id}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.06,
                    ease: easeCurve,
                  }}
                  className="flex-shrink-0"
                >
                  <Link
                    href={`/shop?category=${device.id}`}
                    className="flex-shrink-0 block w-36 sm:w-44 md:w-48 bg-white border border-slate-200/80 hover:border-slate-400 rounded-3xl p-3 sm:p-4 flex flex-col items-center justify-between text-center transition-all duration-300 hover:-translate-y-[4px] hover:shadow-xl group cursor-pointer"
                  >
                    {/* Device Image Preview Box */}
                    <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-white">
                      <Image
                        src={device.image}
                        alt={device.name}
                        fill
                        sizes="(max-width: 768px) 160px, 100px"
                        className="object-contain object-center group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    <div className="mt-3.5 pb-1">
                      <h3 className="text-xs sm:text-sm font-black text-slate-900 tracking-tight group-hover:text-black">
                        {device.name}
                      </h3>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* Right Dark Arrow Circle Navigation Button */}
            <button
              onClick={scrollRight}
              className="hidden sm:flex absolute -right-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#101422] text-white hover:bg-black items-center justify-center transition-all shadow-2xl border border-white/20 z-20 cursor-pointer"
              aria-label="Scroll Devices Right"
            >
              <ChevronRight className="w-6 h-6 stroke-[2.5]" />
            </button>
          </div>

        </motion.div>

      </div>
    </section>
  );
}
