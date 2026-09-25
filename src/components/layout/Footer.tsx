"use client";

import React from "react";
import Link from "next/link";
import { siteConfig, getWhatsAppUrl, getPhoneUrl, servicesData } from "@/config/site";
import { trackWhatsAppClick } from "@/lib/analytics";
import { MessageSquare, ArrowUpRight, ShieldCheck, Mail, MapPin, Clock, Phone } from "lucide-react";
import { Logo } from "@/components/ui/Logo";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-forest text-white pt-16 pb-12 border-t border-forest-dark">
      <div className="container-custom">
        {/* Isolatie Partner */}
        <section aria-labelledby="isolatie-partner-title" className="pb-12">
          <div className="mx-auto flex max-w-3xl items-center gap-4 sm:gap-7">
            <span aria-hidden="true" className="h-px flex-1 bg-mint/30" />
            <h2
              id="isolatie-partner-title"
              className="shrink-0 text-sm font-semibold tracking-wide text-mint/85 sm:text-base"
            >
              Isolatie Partner
            </h2>
            <span aria-hidden="true" className="h-px flex-1 bg-mint/30" />
          </div>

          <a
            href="https://blommestein.nl/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Bezoek Blommestein Gevelonderhoud en Isolatie"
            className="mx-auto mt-6 flex max-w-2xl items-center justify-center bg-white px-6 py-5 transition-opacity hover:opacity-95 sm:px-10 sm:py-7"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://blommestein.nl/wp-content/uploads/2019/09/Blommestein_gevelonderhoud_isolatie-1024x206.png"
              alt="Blommestein Gevelonderhoud en Isolatie"
              width="1024"
              height="206"
              loading="lazy"
              className="h-auto w-full max-w-[520px] object-contain"
            />
          </a>
        </section>

        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-forest-dark xl:gap-12 2xl:gap-16">
          {/* Brand & Purpose Col */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div>
              <Logo variant="light" className="mb-5" />
              <p className="text-mint/85 text-sm sm:text-base leading-relaxed max-w-sm">
                Thuis Verduurzaamd helpt Nederlandse woningeigenaren met vakkundige woningisolatie en professionele subsidiebegeleiding (o.a. ISDE). Eén vast aanspreekpunt voor een comfortabeler en energiezuiniger huis.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-forest-dark/60">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick({ ctaLocation: "footer" })}
                className="inline-flex items-center gap-2.5 rounded-lg bg-canary px-4 py-2.5 font-display text-sm font-semibold text-carbon transition-colors hover:bg-lime-bright"
              >
                <MessageSquare className="w-4 h-4 text-forest" />
                <span>Stel een vraag via WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Quick Nav Links */}
          <div className="lg:col-span-2">
            <h3 className="text-white font-semibold text-sm mb-4">
              Navigatie
            </h3>
            <ul className="space-y-2.5 text-sm text-mint/75">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/over-ons" className="hover:text-white transition-colors">
                  Over ons
                </Link>
              </li>
              <li>
                <Link href="/#woningcheck" className="hover:text-white transition-colors">
                  Gratis woningcheck
                </Link>
              </li>
              <li>
                <Link href="/advies-nieuws" className="hover:text-white transition-colors">
                  Advies & Nieuws
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Isolatie Diensten Links */}
          <div className="lg:col-span-3">
            <h3 className="text-white font-semibold text-sm mb-4">
              Isolatiemaatregelen
            </h3>
            <ul className="space-y-2.5 text-sm text-mint/75">
              {servicesData.map((s) => (
                <li key={s.id}>
                  <Link href={`/${s.slug}`} className="hover:text-white transition-colors flex items-center gap-1 group">
                    <span>{s.title}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-lime-accent" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Practical Info & Transparency */}
          <div className="lg:col-span-3">
            <h3 className="text-white font-semibold text-sm mb-4">
              Bereikbaarheid & Info
            </h3>
            <ul className="space-y-3 text-sm text-mint/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-lime-accent mt-0.5 shrink-0" />
                <span>
                  {siteConfig.address.full}
                  <span className="block text-mint/60 text-xs mt-0.5">
                    Werkgebied: {siteConfig.region}
                  </span>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-lime-accent mt-0.5 shrink-0" />
                <span>{siteConfig.openingHours}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-lime-accent mt-0.5 shrink-0" />
                <span>
                  <a
                    href={getPhoneUrl()}
                    className="text-white hover:text-lime-accent transition-colors"
                  >
                    {siteConfig.phoneDisplayNumber}
                  </a>
                  <span className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-xs">
                    <a
                      href={getPhoneUrl()}
                      className="font-semibold text-lime-accent hover:text-white transition-colors"
                    >
                      Bel ons
                    </a>
                    <a
                      href={getWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackWhatsAppClick({ ctaLocation: "footer" })}
                      className="font-semibold text-lime-accent hover:text-white transition-colors"
                    >
                      WhatsApp bericht
                    </a>
                  </span>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-lime-accent mt-0.5 shrink-0" />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="hover:text-white transition-colors"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5 pt-2">
                <ShieldCheck className="w-4 h-4 text-lime-accent mt-0.5 shrink-0" />
                <span className="text-xs text-mint/70">
                  Subsidiebegeleiding conform de geldende RVO en ISDE richtlijnen.
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Copyright */}
        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-mint/60">
          <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-6">
            <span>© {new Date().getFullYear()} Thuis Verduurzaamd. Alle rechten voorbehouden.</span>
            <span>kvk nummer: {siteConfig.kvkNumber}</span>
          </div>

          <div className="flex items-center gap-6">
            <Link href="/privacybeleid" className="hover:text-white transition-colors">
              Privacybeleid
            </Link>
            <Link href="/privacybeleid#cookies" className="hover:text-white transition-colors">
              Cookiebeleid
            </Link>
            <Link href="/privacybeleid#voorwaarden" className="hover:text-white transition-colors">
              Algemene voorwaarden
            </Link>
          </div>
        </div>

        {/* Powered by ROAS Solutions */}
        <div className="mt-10 pt-8 border-t border-forest-dark/60 flex items-center justify-center">
          <a
            href="https://roassolutions.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3.5 text-sm sm:text-base font-semibold text-mint/85 hover:text-white transition-all duration-200 group px-4 py-2 rounded-xl hover:bg-white/5"
          >
            <span>Powered by</span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://roassolutions.com/wp-content/uploads/2025/10/roas-solution-logo.png"
              alt="ROAS Solutions Logo"
              className="h-7 sm:h-8 w-auto object-contain brightness-0 invert opacity-90 hover:opacity-100 transition-opacity"
            />
          </a>
        </div>
      </div>
    </footer>
  );
};
