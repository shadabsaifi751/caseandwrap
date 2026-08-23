'use client';

import React, { useState } from 'react';
import { X } from 'lucide-react';
import { WhatsAppIcon } from '@/components/SocialIcons';

export default function WhatsAppFloating() {
  const [tooltipVisible, setTooltipVisible] = useState(true);

  const defaultMsg = encodeURIComponent(
    'Hi Case&Wrap! I want to get a skin wrapped for my device. Please guide me with design options and pricing.'
  );

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2 group">

      {/* Tooltip speech bubble */}
      {tooltipVisible && (
        <div className="relative bg-[#181B26] border border-[#25D366]/40 text-white p-3 rounded-2xl shadow-2xl max-w-xs animate-in fade-in slide-in-from-bottom-2 duration-300 hidden sm:flex items-center gap-2.5">
          <div className="w-2.5 h-2.5 rounded-full bg-[#25D366] animate-ping flex-shrink-0" />
          <div className="text-xs">
            <p className="font-extrabold text-[#25D366] flex items-center gap-1">
              <span>Case&amp;Wrap Studio Online</span>
            </p>
            <p className="text-slate-300 text-[11px] mt-0.5">
              Need an instant wrap quote or design inquiry? Chat with us!
            </p>
          </div>
          <button
            onClick={() => setTooltipVisible(false)}
            className="text-slate-400 hover:text-white p-1 ml-1 cursor-pointer"
            aria-label="Close tooltip"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Floating Button - Exact Replica of Attached User Image */}
      <a
        href={`https://wa.me/918586061101?text=${defaultMsg}`}
        target="_blank"
        rel="noopener noreferrer"
        className="relative w-14 h-14 rounded-full bg-[#10D065] hover:bg-[#10D065] text-white flex items-center justify-center shadow-[0_6px_28px_rgba(16,208,101,0.55)] transform hover:scale-110 active:scale-95 transition-all duration-300 whatsapp-pulse cursor-pointer"
        aria-label="Chat with Case&Wrap on WhatsApp"
        title="Direct WhatsApp: 085860 61101"
      >
        {/* White Chat Speech Bubble Center Icon */}
        <WhatsAppIcon className="w-7 h-7 fill-white" />
      </a>
    </div>
  );
}
