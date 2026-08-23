'use client';

import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  Play,
  ArrowRight,
  Eye,
  Heart,
  ChevronUp,
  ChevronDown,
} from 'lucide-react';
import { InstagramIcon } from '@/components/SocialIcons';
import { INSTAGRAM_REELS } from '@/data/storeInfo';

export default function VideoReelsShowcase() {
  const easeCurve = [0.16, 1, 0.3, 1] as const;
  const [activeReel, setActiveReel] = useState<number>(0);
  const [isPlayingInline, setIsPlayingInline] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);

  const scrollCarousel = (direction: 'up' | 'down') => {
    if (carouselRef.current) {
      const scrollOffset = direction === 'up' ? -180 : 180;
      carouselRef.current.scrollBy({ top: scrollOffset, behavior: 'smooth' });
    }
  };

  const handlePlay = (e?: React.MouseEvent | React.TouchEvent) => {
    if (e) {
      e.stopPropagation();
    }
    setIsPlayingInline(true);
    if (videoRef.current) {
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          if (videoRef.current) {
            videoRef.current.muted = true;
            videoRef.current.play().then(() => {
              if (videoRef.current) videoRef.current.muted = false;
            }).catch(() => {});
          }
        });
      }
    }
  };

  const handleSelectReel = (idx: number) => {
    setActiveReel(idx);
    setIsPlayingInline(true);
    if (videoRef.current) {
      videoRef.current.src = INSTAGRAM_REELS[idx].videoUrl;
      videoRef.current.load();
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          if (videoRef.current) {
            videoRef.current.muted = true;
            videoRef.current.play().catch(() => {});
          }
        });
      }
    }
  };

  // Sync video source when activeReel changes
  useEffect(() => {
    if (videoRef.current && isPlayingInline) {
      videoRef.current.play().catch(() => {});
    }
  }, [activeReel, isPlayingInline]);

  return (
    <section className="py-10 sm:py-15 bg-[#08090C] border-t border-white/5 relative overflow-hidden">

      {/* Background Glow */}
      <div className="absolute top-1/3 right-1/4 w-[600px] h-[350px] bg-[#D4F828]/5 rounded-full blur-[160px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header with Scroll Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.7, ease: easeCurve }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4"
        >
          <div>
            <span className="text-xs font-semibold text-[#D4F828] uppercase tracking-widest block">
              03 • BEHIND THE SCENES
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold uppercase tracking-tight text-white mt-1">
              MADE TO IMPRESS
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Watch how our precision wraps are laser-measured, crafted &amp; applied live at our studio.
            </p>
          </div>

          <a
            href="https://www.instagram.com/caseandwrap/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase text-slate-300 hover:text-[#D4F828] transition-colors"
          >
            <InstagramIcon className="w-4 h-4 text-[#D4F828]" />
            <span>FOLLOW @CASEANDWRAP ON INSTAGRAM</span>
            <ArrowRight className="w-4 h-4 text-[#D4F828]" />
          </a>
        </motion.div>

        {/* Video Showcase Grid */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.75, delay: 0.15, ease: easeCurve }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
        >

          {/* Main Featured Video Container on Left (Exact Original 16/10 aspect ratio) */}
          <div 
            onClick={!isPlayingInline ? handlePlay : undefined}
            className="lg:col-span-8 relative aspect-video md:aspect-[16/10] rounded-3xl overflow-hidden border border-white/15 bg-black group shadow-[0_20px_50px_rgba(0,0,0,0.8)] backdrop-blur-2xl cursor-pointer"
          >
            
            {/* HTML5 Video Element */}
            <video
              ref={videoRef}
              src={INSTAGRAM_REELS[activeReel].videoUrl}
              poster={INSTAGRAM_REELS[activeReel].thumbnail}
              controls={isPlayingInline}
              playsInline
              preload="auto"
              onPlay={() => setIsPlayingInline(true)}
              onPause={() => {
                if (videoRef.current && videoRef.current.ended) {
                  setIsPlayingInline(false);
                }
              }}
              onEnded={() => setIsPlayingInline(false)}
              className={`w-full h-full object-cover transition-opacity duration-300 ${
                isPlayingInline ? 'opacity-100 relative z-20' : 'opacity-0 absolute inset-0 -z-10'
              }`}
            />

            {/* Thumbnail Poster & Play Overlay */}
            {!isPlayingInline && (
              <div 
                onClick={handlePlay}
                className="absolute inset-0 z-20 cursor-pointer w-full h-full"
              >
                {/* Background Video Thumbnail */}
                <div className="relative w-full h-full">
                  <Image
                    src={INSTAGRAM_REELS[activeReel].thumbnail}
                    alt={INSTAGRAM_REELS[activeReel].title}
                    fill
                    priority
                    className="object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                </div>

                {/* Big Center Play Button */}
                <button
                  type="button"
                  onClick={handlePlay}
                  className="absolute inset-0 m-auto w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#D4F828] hover:bg-white text-black flex items-center justify-center shadow-[0_0_35px_rgba(212,248,40,0.7)] transform group-hover:scale-110 active:scale-95 transition-all duration-300 z-30 cursor-pointer pointer-events-auto"
                  aria-label="Play Reel Video"
                >
                  <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-black text-black translate-x-0.5" />
                </button>

                {/* Top Sheen */}
                <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-white/40 to-transparent pointer-events-none" />

                {/* Bottom Overlay Info Tag */}
                <div className="absolute bottom-5 sm:bottom-6 left-5 sm:left-6 right-5 sm:right-6 flex items-end justify-between z-20 pointer-events-none">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase text-[#D4F828] bg-black/70 px-3 py-1 rounded-full border border-[#D4F828]/40 mb-2 backdrop-blur-md">
                      <InstagramIcon className="w-3.5 h-3.5" />
                      {INSTAGRAM_REELS[activeReel].badge}
                    </span>
                    <h3 className="text-sm sm:text-2xl font-semibold text-white leading-snug drop-shadow-md">
                      {INSTAGRAM_REELS[activeReel].title}
                    </h3>
                    <p className="text-xs text-slate-300 mt-1 drop-shadow">
                      Handcrafted live at Case&amp;Wrap Studio • Rajouri Garden, New Delhi
                    </p>
                  </div>

                  <div className="hidden sm:flex items-center gap-3 text-xs text-slate-300 font-bold bg-black/60 px-3 py-1.5 rounded-xl border border-white/10 backdrop-blur-md">
                    <span className="flex items-center gap-1">
                      <Eye className="w-3.5 h-3.5 text-[#D4F828]" /> {INSTAGRAM_REELS[activeReel].views}
                    </span>
                    <span className="flex items-center gap-1">
                      <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" /> {INSTAGRAM_REELS[activeReel].likes}
                    </span>
                  </div>
                </div>
              </div>
            )}

          </div>

          {/* Right Side Video Carousel Container (Exact Original Structure) */}
          <div className="lg:col-span-4 flex flex-col justify-between relative bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/10 rounded-3xl p-4 backdrop-blur-2xl md:my-3">

            {/* Header & Scroll Controls for the Carousel */}
            <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-2 px-1">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-200">
                PLAYLIST ({INSTAGRAM_REELS.length} VIDEOS)
              </span>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => scrollCarousel('up')}
                  className="w-7 h-7 rounded-lg bg-white/5 hover:bg-[#D4F828] text-white hover:text-black border border-white/10 flex items-center justify-center transition-colors cursor-pointer active:scale-95"
                  aria-label="Scroll Playlist Up"
                >
                  <ChevronUp className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollCarousel('down')}
                  className="w-7 h-7 rounded-lg bg-white/5 hover:bg-[#D4F828] text-white hover:text-black border border-white/10 flex items-center justify-center transition-colors cursor-pointer active:scale-95"
                  aria-label="Scroll Playlist Down"
                >
                  <ChevronDown className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Carousel List */}
            <div
              ref={carouselRef}
              className="flex flex-col gap-2.5 overflow-y-auto max-h-[400px] lg:max-h-[460px] no-scrollbar pr-0.5 scroll-smooth"
            >
              {INSTAGRAM_REELS.map((reel, idx) => (
                <button
                  key={reel.id}
                  type="button"
                  onClick={() => handleSelectReel(idx)}
                  className={`w-full text-left p-2.5 rounded-2xl border transition-all duration-300 flex items-center gap-3.5 group/item cursor-pointer active:scale-98 ${
                    activeReel === idx
                      ? 'bg-gradient-to-r from-white/[0.12] to-white/[0.04] border-[#D4F828] shadow-[0_0_20px_rgba(212,248,40,0.2)]'
                      : 'bg-white/[0.03] border-white/10 hover:border-white/20 hover:bg-white/[0.06]'
                  }`}
                >
                  {/* Thumbnail with Play Icon & Duration */}
                  <div className="relative w-24 h-16 rounded-xl overflow-hidden flex-shrink-0 bg-black/80 border border-white/10 shadow-inner">
                    <Image
                      src={reel.thumbnail}
                      alt={reel.title}
                      fill
                      className="object-cover group-hover/item:scale-105 transition-transform duration-300"
                    />
                    <span className="absolute bottom-1 right-1 bg-black/80 text-white text-[9px] font-bold px-1.5 py-0.5 rounded">
                      {reel.duration}
                    </span>
                    <div className="absolute inset-0 flex items-center justify-center bg-black/25 group-hover/item:bg-black/40 transition-colors">
                      <Play className={`w-5 h-5 ${activeReel === idx ? 'fill-[#D4F828] text-[#D4F828]' : 'fill-white text-white opacity-80'}`} />
                    </div>
                  </div>

                  {/* Text Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#D4F828]">
                        {reel.badge}
                      </span>
                      {activeReel === idx && (
                        <span className="text-[9px] font-black text-black bg-[#D4F828] px-1.5 py-0.5 rounded uppercase">
                          {isPlayingInline ? 'Playing' : 'Selected'}
                        </span>
                      )}
                    </div>

                    <h4 className="text-xs font-semibold text-white group-hover/item:text-[#D4F828] transition-colors truncate mt-0.5">
                      {reel.title}
                    </h4>
                    <p className="text-[10px] text-slate-400 mt-0.5">
                      {reel.views} views • Rajouri Garden
                    </p>
                  </div>
                </button>
              ))}
            </div>

            {/* Bottom Tip for more videos */}
            <div className="pt-3 border-t border-white/10 mt-2 flex items-center justify-between text-[11px] text-slate-400 px-1">
              <span>More reels added weekly</span>
              <a
                href="https://www.instagram.com/caseandwrap/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#D4F828] font-bold hover:underline"
              >
                Explore Reels →
              </a>
            </div>

          </div>

        </motion.div>

      </div>
    </section>
  );
}
