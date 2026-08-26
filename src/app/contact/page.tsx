import React from "react";
import { Metadata } from "next";
import { siteConfig, getWhatsAppUrl } from "@/config/site";
import { LeadForm } from "@/components/forms/LeadForm";
import { DarkCTASection } from "@/components/sections/DarkCTASection";
import { MessageSquare, Mail, MapPin, Clock, ShieldCheck, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact | Thuisverduurzaamd",
  description: "Neem direct contact op met Thuisverduurzaamd via WhatsApp of vraag een gratis woningcheck aan voor deskundig isolatieadvies.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-28 sm:pt-36 pb-14 bg-[#faf9f5] border-b border-[#e2e8e3]">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0d2b1d] leading-tight mb-4">
              Neem contact op
            </h1>

            <p className="text-base sm:text-lg text-[#4a5c53] leading-relaxed">
              Heeft u een vraag over woningisolatie, energielabels of de ISDE-subsidie? Stuur ons direct een bericht via WhatsApp of vul de gratis woningcheck in.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Content Grid */}
      <section className="section-py bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left: Contact Options */}
            <div className="lg:col-span-5 space-y-8">
              {/* Option 1: WhatsApp Primary */}
              <div className="bg-[#f4fce3] rounded-2xl p-7 border border-[#d9f99d] space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#0d2b1d] text-[#84cc16] flex items-center justify-center">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#0d2b1d] text-lg">
                      Direct via WhatsApp
                    </h3>
                    <p className="text-xs text-[#1b633f]">
                      De snelste manier om een vraag te stellen
                    </p>
                  </div>
                </div>

                <p className="text-sm text-[#0d2b1d]/85 leading-relaxed">
                  Heeft u een korte vraag of wilt u snel overleggen over uw woning? Stuur ons gerust een WhatsApp-bericht.
                </p>

                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full bg-[#0d2b1d] hover:bg-[#16402c] text-white font-semibold text-sm py-3 px-4 rounded-xl transition-all shadow-xs"
                >
                  <MessageSquare className="w-4 h-4 text-[#84cc16]" />
                  <span>Open WhatsApp</span>
                </a>
              </div>

              {/* Practical Details */}
              <div className="bg-[#faf9f5] rounded-2xl p-7 border border-[#e2e8e3] space-y-5">
                <h3 className="font-bold text-[#0d2b1d] text-base border-b border-[#e2e8e3] pb-3">
                  Praktische gegevens
                </h3>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#1b633f] shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-[#0d2b1d] block">Werkgebied:</strong>
                      <span className="text-[#4a5c53]">{siteConfig.region}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-[#1b633f] shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-[#0d2b1d] block">Bereikbaarheid:</strong>
                      <span className="text-[#4a5c53]">{siteConfig.openingHours}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-[#1b633f] shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-[#0d2b1d] block">E-mailadres:</strong>
                      <span className="text-[#4a5c53]">{siteConfig.email}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Modular Lead Form */}
            <div className="lg:col-span-7">
              <div className="bg-[#faf9f5] p-2 sm:p-4 rounded-3xl border border-[#e2e8e3]">
                <LeadForm sourceContext="contact_page" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dark CTA */}
      <DarkCTASection />
    </>
  );
}
