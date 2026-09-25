import React from "react";
import { Metadata } from "next";
import { siteConfig, getWhatsAppUrl, getPhoneUrl } from "@/config/site";
import { LeadForm } from "@/components/forms/LeadForm";
import { DarkCTASection } from "@/components/sections/DarkCTASection";
import { MessageSquare, Mail, MapPin, Clock, Phone } from "lucide-react";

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
            <h1 className="font-display text-3xl font-bold leading-tight tracking-tight text-forest sm:text-4xl lg:text-5xl mb-4">
              Neem contact op
            </h1>

            <p className="text-base sm:text-lg text-muted-custom leading-relaxed">
              Heeft u een vraag over woningisolatie, energielabels of de ISDE-subsidie? Stuur ons direct een bericht via WhatsApp of vul de gratis woningcheck in.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Content Grid */}
      <section className="section-py bg-cream max-md:py-10">
        <div className="container-custom">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12 xl:gap-16 2xl:gap-20">
            {/* Left: Contact Options */}
            <div className="lg:col-span-5 space-y-8">
              {/* Option 1: WhatsApp Primary */}
              <div className="space-y-4 rounded-2xl border border-subtle bg-lime-subtle p-5 sm:p-7">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-brand text-canary">
                    <MessageSquare className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-forest">Direct via WhatsApp</h3>
                    <p className="text-xs text-turf-green">De snelste manier om een vraag te stellen</p>
                  </div>
                </div>

                <p className="font-sans text-sm leading-relaxed text-carbon">
                  Heeft u een korte vraag of wilt u snel overleggen over uw woning? Stuur ons gerust
                  een WhatsApp-bericht.
                </p>

                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full font-display"
                >
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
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
                    <Phone className="w-5 h-5 text-green-brand shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-forest block">Telefoon:</strong>
                      <a
                        href={getPhoneUrl()}
                        className="text-muted-custom hover:text-forest transition-colors"
                      >
                        {siteConfig.phoneDisplayNumber}
                      </a>
                      <span className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-xs font-semibold">
                        <a href={getPhoneUrl()} className="text-turf-green hover:text-forest">
                          Bel ons
                        </a>
                        <a
                          href={getWhatsAppUrl()}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-turf-green hover:text-forest"
                        >
                          WhatsApp bericht
                        </a>
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-green-brand shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-forest block">E-mailadres:</strong>
                      <a
                        href={`mailto:${siteConfig.email}`}
                        className="text-muted-custom hover:text-forest transition-colors"
                      >
                        {siteConfig.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div>
                      <strong className="text-forest block">KVK-nummer:</strong>
                      <span className="text-muted-custom">{siteConfig.kvkNumber}</span>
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
