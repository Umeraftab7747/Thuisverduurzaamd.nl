"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { getWhatsAppUrl } from "@/config/site";
import { trackWhatsAppClick } from "@/lib/analytics";
import { MessageSquare, ArrowRight, ShieldCheck, Zap, Coins, Check } from "lucide-react";

export const Hero: React.FC = () => {
  return (
    <section className="pt-28 sm:pt-36 pb-16 lg:pb-24 bg-[#faf9f5] border-b border-[#e2e8e3]/60 overflow-hidden">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column (approx 50%): High-impact value proposition & clear conversion flow */}
          <div className="lg:col-span-6 space-y-7 animate-fade-in-up">
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-[62px] font-bold tracking-tight text-[#0d2b1d] leading-[1.06]">
                Slimmer wonen. <br />
                <span className="text-[#1b633f]">Beter leven.</span>
              </h1>

              <p className="text-lg sm:text-xl text-[#4a5c53] leading-relaxed max-w-xl font-normal pt-1">
                Wij isoleren uw woning en begeleiden u bij de subsidieaanvraag. Van eerste woningcheck tot gecertificeerde uitvoering.
              </p>
            </div>

            {/* Concise 3-Key Value Pills: Visual explanation with minimal text */}
            <div className="grid grid-cols-3 gap-3 pt-1">
              <div className="bg-white p-3.5 rounded-xl border border-[#e2e8e3] hover:border-[#1b633f] transition-all duration-200 shadow-2xs hover-lift">
                <ShieldCheck className="w-5 h-5 text-[#1b633f] mb-1.5" />
                <div className="font-bold text-xs sm:text-sm text-[#0d2b1d] leading-tight">Vakkundig</div>
                <div className="text-[11px] text-[#4a5c53] mt-0.5">Erkend netwerk</div>
              </div>

              <div className="bg-white p-3.5 rounded-xl border border-[#e2e8e3] hover:border-[#1b633f] transition-all duration-200 shadow-2xs hover-lift">
                <Coins className="w-5 h-5 text-[#1b633f] mb-1.5" />
                <div className="font-bold text-xs sm:text-sm text-[#0d2b1d] leading-tight">ISDE Hulp</div>
                <div className="text-[11px] text-[#4a5c53] mt-0.5">Aanvraagservice</div>
              </div>

              <div className="bg-white p-3.5 rounded-xl border border-[#e2e8e3] hover:border-[#1b633f] transition-all duration-200 shadow-2xs hover-lift">
                <Zap className="w-5 h-5 text-[#1b633f] mb-1.5" />
                <div className="font-bold text-xs sm:text-sm text-[#0d2b1d] leading-tight">Comfort</div>
                <div className="text-[11px] text-[#4a5c53] mt-0.5">Direct warmer</div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
              <Link
                href="#woningcheck"
                className="inline-flex items-center justify-center gap-2.5 bg-[#1b633f] hover:bg-[#16402c] active:bg-[#0d2b1d] text-white font-semibold text-base px-7 py-4 rounded-xl transition-all duration-200 shadow-sm hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 cursor-pointer group"
              >
                <span>Doe de gratis woningcheck</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>

              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick({ ctaLocation: "hero" })}
                className="inline-flex items-center justify-center gap-2.5 bg-white hover:bg-[#f3f6f3] text-[#0d2b1d] font-semibold text-base px-6 py-4 rounded-xl border border-[#e2e8e3] hover:border-[#cbd5e1] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
              >
                <MessageSquare className="w-5 h-5 text-[#25D366]" />
                <span>WhatsApp ons</span>
              </a>
            </div>
          </div>

          {/* Right Column (approx 50%): Large Premium Dutch Residential Real Image */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-[#e2e8e3] aspect-[4/3] group hover-lift">
              {/* Actual Dutch Home Photo from public/herosection/1.png */}
              <Image
                src="/herosection/1.png"
                alt="Nederlandse woning isolatie en verduurzaming"
                fill
                priority
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />

              {/* Real Dutch Atmospheric Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d2b1d]/90 via-[#0d2b1d]/20 to-transparent"></div>

              {/* Polished Editorial Overlay Element with micro-badge */}
              <div className="absolute bottom-6 left-6 right-6 sm:right-auto z-10 bg-white/95 backdrop-blur-md rounded-2xl p-4 sm:p-5 border border-white/80 shadow-xl max-w-xs transition-transform duration-300 group-hover:-translate-y-1">
                <span className="text-xs font-bold text-[#1b633f] uppercase tracking-wider block mb-1.5">
                  Van isolatie tot subsidie
                </span>
                <div className="space-y-1.5 text-xs sm:text-sm font-semibold text-[#0d2b1d]">
                  <div className="flex items-center gap-2.5">
                    <span className="w-4 h-4 rounded-full bg-[#f4fce3] text-[#1b633f] flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </span>
                    <span>1. Gratis Woningcheck</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="w-4 h-4 rounded-full bg-[#f4fce3] text-[#1b633f] flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </span>
                    <span>2. Vakkundige Uitvoering</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="w-4 h-4 rounded-full bg-[#f4fce3] text-[#1b633f] flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </span>
                    <span>3. Subsidieaanvraag Hulp</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
