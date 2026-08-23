import React from 'react';
import HeroSection from '@/components/HeroSection';
import DeviceCarousel from '@/components/DeviceCarousel';
import FeaturedSkins from '@/components/FeaturedSkins';
import VideoReelsShowcase from '@/components/VideoReelsShowcase';
import ComparisonSection from '@/components/ComparisonSection';
import StatsBar from '@/components/StatsBar';
import StoreReviewSection from '@/components/StoreReviewSection';

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#08090C] text-white">
      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. Section 01: Choose Your Device Carousel */}
      <DeviceCarousel />

      {/* 3. Section 02: Featured Skins */}
      <FeaturedSkins />

      {/* 4. Section 03: Made To Impress (Reels / Application Video) */}
      <VideoReelsShowcase />

      {/* 5. Section 04: Compare. Decide (Interactive Drag Slider & Feature Matrix) */}
      <ComparisonSection />


      {/* 7. Rajouri Garden Delhi Flagship Store & Google Reviews */}
      <StoreReviewSection />

      {/* 6. Stats & Trust Bar */}
      <StatsBar />
    </div>
  );
}
