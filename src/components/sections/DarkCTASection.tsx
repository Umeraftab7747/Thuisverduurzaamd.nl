"use client";

import React from "react";
import Link from "next/link";
import { getWhatsAppUrl } from "@/config/site";
import { trackWhatsAppClick } from "@/lib/analytics";
import { MessageSquare } from "lucide-react";

export const DarkCTASection: React.FC = () => {
  return (
    <section className="bg-forest text-white section-py-tight">
      <div className="container-custom">
        <div className="max-w-2xl">
          <h2 className="text-heading text-white font-display">
            Benieuwd wat er mogelijk is voor uw woning?
          </h2>
          <p className="text-base sm:text-body-lg text-mint/80 mt-3 max-w-xl leading-relaxed">
            Doe de woningcheck of stuur ons direct een WhatsApp-bericht.
          </p>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mt-6">
            <Link
              href="/#woningcheck"
              className="btn-accent"
            >
              Doe de gratis woningcheck
            </Link>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick({ ctaLocation: "cta_section" })}
              className="inline-flex items-center justify-center gap-2 bg-forest-light hover:bg-forest text-white font-semibold text-[15px] px-6 py-3.5 rounded-md border border-forest-dark transition-colors"
            >
              <MessageSquare className="w-5 h-5 text-lime-accent" aria-hidden="true" />
              WhatsApp ons
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
