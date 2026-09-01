"use client";

import React, { useState } from "react";
import { faqData } from "@/config/site";
import { ChevronDown, HelpCircle } from "lucide-react";

export const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="section-py bg-white border-t border-subtle">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-10 xl:gap-14">
          {/* Header left */}
          <div className="lg:col-span-4">
            <div className="sticky top-28">
              <h2 className="text-3xl font-bold text-forest tracking-tight">
                Veelgestelde vragen
              </h2>
              <p className="text-muted-custom text-sm sm:text-base mt-3 leading-relaxed">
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
                  className={`rounded-md border transition-colors ${
                    isOpen
                      ? "border-green-brand bg-cream"
                      : "border-subtle bg-white hover:border-subtle"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggle(index)}
                    className="w-full py-4 sm:py-5 px-5 sm:px-6 text-left flex items-center justify-between gap-4 focus:outline-none cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span className="font-bold text-forest text-base sm:text-lg">
                      {item.question}
                    </span>
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${
                        isOpen
                          ? "bg-green-brand text-white rotate-180"
                          : "bg-surface text-muted-custom"
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-5 pt-1 text-muted-custom text-sm sm:text-base leading-relaxed border-t border-subtle/60 animate-in fade-in duration-200">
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
