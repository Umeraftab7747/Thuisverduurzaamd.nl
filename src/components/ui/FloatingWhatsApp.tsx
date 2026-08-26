"use client";

import React, { useEffect, useState } from "react";
import { getWhatsAppUrl } from "@/config/site";
import { trackWhatsAppClick } from "@/lib/analytics";
import { MessageSquare } from "lucide-react";

export const FloatingWhatsApp: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Show after slight scroll or small initial timeout for clean UX
    const timer = setTimeout(() => setIsVisible(true), 1200);
    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-40 print:hidden">
      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackWhatsAppClick({ ctaLocation: "floating_button" })}
        className="flex items-center gap-2.5 bg-[#25D366] hover:bg-[#20bd5a] text-white font-medium text-sm py-3 px-4 rounded-full shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 focus:outline-none focus:ring-3 focus:ring-[#25D366]/40 group"
        aria-label="Direct WhatsApp contact opnemen"
      >
        <MessageSquare className="w-5 h-5 fill-white/20 stroke-white transition-transform group-hover:scale-110" />
        <span className="hidden sm:inline font-semibold">WhatsApp</span>
      </a>
    </div>
  );
};
