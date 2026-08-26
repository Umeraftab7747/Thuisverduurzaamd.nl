"use client";

import React from "react";
import Link from "next/link";
import { getWhatsAppUrl } from "@/config/site";
import { trackWhatsAppClick } from "@/lib/analytics";
import { MessageSquare, ArrowRight } from "lucide-react";

export const DarkCTASection: React.FC = () => {
  return (
    <section className="bg-[#0d2b1d] text-white section-py relative overflow-hidden">
      <div className="container-custom relative z-10">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
            Benieuwd wat er mogelijk is voor uw woning?
          </h2>

          <p className="text-lg sm:text-xl text-[#d1fae5]/80 max-w-xl mx-auto leading-relaxed">
            Doe de woningcheck of stuur ons direct een WhatsApp-bericht.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              href="/#woningcheck"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#84cc16] hover:bg-[#a3e635] text-[#0d2b1d] font-bold text-base px-8 py-4 rounded-xl transition-all shadow-md"
            >
              <span>Doe de gratis woningcheck</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick({ ctaLocation: "cta_section" })}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#16402c] hover:bg-[#1f4f37] text-white font-semibold text-base px-7 py-4 rounded-xl border border-[#1f3b2d] transition-all"
            >
              <MessageSquare className="w-5 h-5 text-[#84cc16]" />
              <span>WhatsApp ons</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
