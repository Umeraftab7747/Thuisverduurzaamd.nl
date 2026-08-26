"use client";

import React, { useState } from "react";
import { faqData } from "@/config/site";
import { ChevronDown, HelpCircle } from "lucide-react";

export const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="section-py bg-white border-t border-[#e2e8e3]">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Header left */}
          <div className="lg:col-span-4">
            <div className="sticky top-28">
              <h2 className="text-3xl font-bold text-[#0d2b1d] tracking-tight">
                Veelgestelde vragen
              </h2>
              <p className="text-[#4a5c53] text-sm sm:text-base mt-3 leading-relaxed">
                Heeft u een andere vraag over uw woning, energielabel of de ISDE-aanvraag? Neem gerust contact met ons op via WhatsApp.
              </p>
            </div>
          </div>

          {/* Accordion right */}
          <div className="lg:col-span-8 space-y-3">
            {faqData.map((item, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={item.question}
                  className={`rounded-2xl border transition-colors ${
                    isOpen
                      ? "border-[#1b633f] bg-[#faf9f5]"
                      : "border-[#e2e8e3] bg-white hover:border-[#cbd5e1]"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggle(index)}
                    className="w-full py-4 sm:py-5 px-5 sm:px-6 text-left flex items-center justify-between gap-4 focus:outline-none cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span className="font-bold text-[#0d2b1d] text-base sm:text-lg">
                      {item.question}
                    </span>
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${
                        isOpen
                          ? "bg-[#1b633f] text-white rotate-180"
                          : "bg-[#f3f6f3] text-[#4a5c53]"
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-5 pt-1 text-[#4a5c53] text-sm sm:text-base leading-relaxed border-t border-[#e2e8e3]/60 animate-in fade-in duration-200">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
