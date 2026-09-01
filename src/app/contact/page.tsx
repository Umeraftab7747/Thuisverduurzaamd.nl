import React from "react";
import { Metadata } from "next";
import { siteConfig, getWhatsAppUrl } from "@/config/site";
import { LeadForm } from "@/components/forms/LeadForm";
import { DarkCTASection } from "@/components/sections/DarkCTASection";
import { MessageSquare, Mail, MapPin, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact | Thuis Verduurzaamd",
  description: "Neem direct contact op met Thuis Verduurzaamd via WhatsApp of vraag een gratis woningcheck aan voor deskundig isolatieadvies.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-28 sm:pt-36 pb-14 bg-cream border-b border-subtle">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-forest leading-tight mb-4">
              Neem contact op
            </h1>

            <p className="text-base sm:text-lg text-muted-custom leading-relaxed">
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
              <div className="bg-lime-subtle rounded-2xl p-7 border border-[#d9f99d] space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-forest text-lime-accent flex items-center justify-center">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-forest text-lg">
                      Direct via WhatsApp
                    </h3>
                    <p className="text-xs text-green-brand">
                      De snelste manier om een vraag te stellen
                    </p>
                  </div>
                </div>

                <p className="text-sm text-forest/85 leading-relaxed">
                  Heeft u een korte vraag of wilt u snel overleggen over uw woning? Stuur ons gerust een WhatsApp-bericht.
                </p>

                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full bg-forest hover:bg-forest-light text-white font-semibold text-sm py-3 px-4 rounded-xl transition-all shadow-xs"
                >
                  <MessageSquare className="w-4 h-4 text-lime-accent" />
                  <span>Open WhatsApp</span>
                </a>
              </div>

              {/* Practical Details */}
              <div className="bg-cream rounded-2xl p-7 border border-subtle space-y-5">
                <h3 className="font-bold text-forest text-base border-b border-subtle pb-3">
                  Praktische gegevens
                </h3>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-green-brand shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-forest block">Adres:</strong>
                      <span className="text-muted-custom">{siteConfig.address.full}</span>
                      <span className="text-muted-custom block mt-1 text-xs">
                        Werkgebied: {siteConfig.region}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-green-brand shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-forest block">Bereikbaarheid:</strong>
                      <span className="text-muted-custom">{siteConfig.openingHours}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-green-brand shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-forest block">E-mailadres:</strong>
                      <span className="text-muted-custom">{siteConfig.email}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Modular Lead Form */}
            <div className="lg:col-span-7">
              <LeadForm sourceContext="contact_page" />
            </div>
          </div>
        </div>
      </section>

      {/* Dark CTA */}
      <DarkCTASection />
    </>
  );
}
