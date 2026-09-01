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
        className="flex items-center gap-2 bg-whatsapp hover:opacity-90 text-white font-medium text-sm py-3 px-4 rounded-full shadow-subtle transition-opacity focus:outline-none focus:ring-3 focus:ring-whatsapp/40"
        aria-label="Direct WhatsApp contact opnemen"
      >
        <MessageSquare className="w-5 h-5" aria-hidden="true" />
        <span className="hidden sm:inline font-semibold">WhatsApp</span>
      </a>
    </div>
  );
};
