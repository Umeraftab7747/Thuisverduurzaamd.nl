"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { getWhatsAppUrl } from "@/config/site";
import { trackWhatsAppClick } from "@/lib/analytics";
import { MessageSquare } from "lucide-react";

export const Hero: React.FC = () => {
  return (
    <section className="pt-24 sm:pt-32 pb-10 sm:pb-14 lg:pb-20 bg-cream border-b border-subtle">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 2xl:gap-20 items-center">
          <div className="lg:col-span-6 space-y-5 sm:space-y-6 xl:space-y-7">
            <div className="space-y-3">
              <h1 className="text-display text-forest">
                Slimmer wonen.{" "}
                <span className="text-green-brand">Beter leven.</span>
              </h1>

              <p className="text-base sm:text-body-lg text-muted-custom max-w-xl xl:max-w-2xl">
                Wij isoleren uw woning en begeleiden u bij de subsidieaanvraag. Van eerste woningcheck tot gecertificeerde uitvoering.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <Link href="#woningcheck" className="btn-primary">
                Doe de gratis woningcheck
              </Link>

              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick({ ctaLocation: "hero" })}
                className="btn-secondary"
              >
                <MessageSquare className="w-5 h-5 text-whatsapp" aria-hidden="true" />
                WhatsApp ons
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure className="relative overflow-hidden border border-subtle aspect-[16/10] sm:aspect-[4/3]">
              <Image
                src="/herosection/1.png"
                alt="Nederlandse woning isolatie en verduurzaming"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, (max-width: 1536px) 50vw, 720px"
              />
              <figcaption className="sr-only">
                Nederlandse woning — van isolatie tot subsidiebegeleiding
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
};
