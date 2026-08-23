'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  Phone,
  Clock,
  Navigation,
} from 'lucide-react';
import { STORE_INFO } from '@/data/storeInfo';
import { WhatsAppIcon } from '@/components/SocialIcons';

export default function ContactPage() {
  const easeCurve = [0.16, 1, 0.3, 1] as const;
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    device: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `*📍 STORE INQUIRY / APPOINTMENT*%0A%0A` +
      `• *Name:* ${formData.name}%0A` +
      `• *Phone:* ${formData.phone}%0A` +
      `• *Device:* ${formData.device}%0A` +
      `• *Message:* ${formData.message}%0A%0A` +
      `Requesting store visit details for Rajouri Garden, New Delhi.`;

    window.open(`https://wa.me/918586061101?text=${text}`, '_blank');
  };

  return (
    <div className="py-12 bg-[#08090C] min-h-screen text-white relative overflow-hidden">
      
      {/* Background Ambient Glow */}
      <div className="absolute top-1/4 right-10 w-[500px] h-[300px] bg-[#D4F828]/5 rounded-full blur-[160px] pointer-events-none -z-10" />
      <div className="absolute top-3/4 left-10 w-[500px] h-[300px] bg-purple-900/10 rounded-full blur-[160px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header with Framer Motion Entrance */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: easeCurve }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <div className="inline-flex items-center gap-2 bg-[#D4F828]/10 text-[#D4F828] text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full border border-[#D4F828]/25 mb-3 backdrop-blur-md">
            <MapPin className="w-3.5 h-3.5" />
            FLAGSHIP STORE &amp; WRAP STUDIO
          </div>
          <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white">
            VISIT US IN RAJOURI GARDEN, NEW DELHI
          </h1>
          <p className="text-sm text-slate-300 mt-3 max-w-2xl mx-auto">
            Walk in for live precision wrap applications, screen guard fitting, or pick up your custom printed skin orders.
          </p>
        </motion.div>

        {/* 2-Column Store & Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">

          {/* Store Location & Map (7 cols) with Scroll Reveal */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.75, ease: easeCurve }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Google Map Embed Container - Glossy Glass Box */}
            <div className="rounded-3xl overflow-hidden border border-white/15 aspect-[16/10] relative shadow-[0_20px_50px_rgba(0,0,0,0.8)] bg-black/60 backdrop-blur-2xl">
              <iframe
                title="Case&Wrap Rajouri Garden Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.597405786725!2d77.1194161!3d28.6484531!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d03f01306f23b%3A0xd6b44ee6d35b4472!2sCase%26wrap%20MOBILE%20SKINS%20%26%20LAPTOP%20SKINS!5e0!3m2!1sen!2sin!4v1708600000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) brightness(85%) contrast(120%)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-md border border-[#D4F828]/40 px-3.5 py-1.5 rounded-xl text-xs font-bold text-[#D4F828] shadow-lg">
                📍 Rajouri Garden, Delhi
              </div>
            </div>

            {/* Address Details Card - Ultra Glossy Glassmorphic */}
            <div className="bg-gradient-to-b from-white/[0.08] via-white/[0.03] to-white/[0.01] border border-white/15 rounded-3xl p-6 sm:p-8 space-y-5 backdrop-blur-2xl shadow-[inset_0_1px_1px_rgba(255,255,255,0.2),0_20px_45px_rgba(0,0,0,0.7)] relative overflow-hidden">
              {/* Top Sheen Line */}
              <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-white/30 to-transparent pointer-events-none" />
              <div className="absolute -top-10 -right-10 w-28 h-28 bg-[#D4F828]/10 rounded-full blur-2xl pointer-events-none" />

              <div className="flex items-start gap-4 relative z-10">
                <div className="w-12 h-12 rounded-2xl bg-black/60 border border-[#D4F828]/25 text-[#D4F828] flex items-center justify-center flex-shrink-0 shadow-inner">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-white">Full Address</h3>
                  <p className="text-sm text-slate-300 mt-0.5">{STORE_INFO.address}</p>
                  <p className="text-xs text-slate-400 mt-1">Landmark: {STORE_INFO.landmark}</p>
                  <p className="text-xs text-[#D4F828] font-bold mt-0.5">Plus Code: {STORE_INFO.plusCode}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 pt-4 border-t border-white/10 relative z-10">
                <div className="w-12 h-12 rounded-2xl bg-black/60 border border-[#D4F828]/25 text-[#D4F828] flex items-center justify-center flex-shrink-0 shadow-inner">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-white">Studio Timing</h3>
                  <p className="text-sm text-slate-300 mt-0.5">{STORE_INFO.hours}</p>
                </div>
              </div>

              <div className="pt-3 flex flex-wrap gap-3 relative z-10">
                <a
                  href={STORE_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3.5 px-4 bg-[#D4F828] hover:bg-[#bce01e] text-black font-extrabold text-xs uppercase tracking-wider rounded-2xl flex items-center justify-center gap-2 transition-all active:scale-95 cursor-pointer"
                >
                  <Navigation className="w-4 h-4" />
                  <span>Open Google Maps</span>
                </a>
                <a
                  href={`tel:${STORE_INFO.phone}`}
                  className="flex-1 py-3.5 px-4 bg-white/10 hover:bg-white/20 text-white font-extrabold text-xs uppercase tracking-wider rounded-2xl flex items-center justify-center gap-2 border border-white/15 transition-all active:scale-95 cursor-pointer"
                >
                  <Phone className="w-4 h-4 text-[#D4F828]" />
                  <span>Call {STORE_INFO.phone}</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Quick Appointment / Inquiry Form (5 cols) - Ultra Glossy Card with Scroll Reveal */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.75, delay: 0.1, ease: easeCurve }}
            className="lg:col-span-5 bg-gradient-to-b from-white/[0.08] via-white/[0.03] to-white/[0.01] border border-white/15 rounded-3xl p-6 sm:p-8 backdrop-blur-2xl shadow-[inset_0_1px_1px_rgba(255,255,255,0.2),0_20px_45px_rgba(0,0,0,0.7)] relative overflow-hidden"
          >
            {/* Top Sheen Line */}
            <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-white/30 to-transparent pointer-events-none" />
            <div className="absolute -top-12 -right-12 w-32 h-32 bg-purple-600/10 rounded-full blur-2xl pointer-events-none" />

            <div className="relative z-10">
              <span className="text-xs font-semibold text-[#D4F828] uppercase tracking-widest block mb-1">
                DIRECT INQUIRY
              </span>
              <h2 className="text-xl sm:text-2xl font-bold uppercase text-white tracking-tight mb-2">
                BOOK A WRAP SESSION
              </h2>
              <p className="text-xs text-slate-400 mb-6">
                Get an instant quotation or book your time slot at our Rajouri Garden studio.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-300 mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rahul Sharma"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-black/50 border border-white/15 rounded-2xl px-4 py-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#D4F828] focus:bg-black/70 backdrop-blur-md transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-300 mb-1.5">
                    Phone / WhatsApp Number
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 9876543210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-black/50 border border-white/15 rounded-2xl px-4 py-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#D4F828] focus:bg-black/70 backdrop-blur-md transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-300 mb-1.5">
                    Device Model
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. MacBook Pro M3 / iPhone 16 Pro / PS5"
                    value={formData.device}
                    onChange={(e) => setFormData({ ...formData, device: e.target.value })}
                    className="w-full bg-black/50 border border-white/15 rounded-2xl px-4 py-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#D4F828] focus:bg-black/70 backdrop-blur-md transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-300 mb-1.5">
                    Specific Request / Preferred Time
                  </label>
                  <textarea
                    rows={3}
                    placeholder="e.g. Need 3D Spiderman skin + Screen guard applied tomorrow at 3 PM"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-black/50 border border-white/15 rounded-2xl px-4 py-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#D4F828] focus:bg-black/70 backdrop-blur-md transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-[#D4F828] hover:bg-[#bce01e] text-black font-bold text-xs uppercase tracking-wider rounded-2xl flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-95 cursor-pointer mt-2"
                >
                  <WhatsAppIcon className="w-4 h-4 fill-black" />
                  <span>Submit &amp; Open WhatsApp Chat</span>
                </button>
              </form>
            </div>
          </motion.div>

        </div>

      </div>
    </div>
  );
}
