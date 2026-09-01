import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { articlesData } from "@/config/site";
import { DarkCTASection } from "@/components/sections/DarkCTASection";

export const metadata: Metadata = {
  title: "Advies & Nieuws over Woningisolatie | Thuis Verduurzaamd",
  description: "Praktische artikelen, subsidiegidsen en technisch advies over vloer-, spouwmuur- en dakisolatie voor Nederlandse woningen.",
  alternates: {
    canonical: "/advies-nieuws",
  },
};

export default function AdviesNieuwsPage() {
  return (
    <>
      <section className="pt-24 sm:pt-32 pb-10 sm:pb-14 bg-cream border-b border-subtle">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="text-heading text-forest mb-3">Advies & Nieuws</h1>
            <p className="text-base sm:text-body-lg text-muted-custom leading-relaxed">
              Onafhankelijke achtergrondinformatie over isolatietechnieken, ISDE-subsidievoorwaarden, energielabels en praktische tips om uw woning energiezuinig te maken.
            </p>
          </div>
        </div>
      </section>

      <section className="section-py bg-surface-card">
        <div className="container-custom">
          <ul className="editorial-list border-b border-subtle">
            {articlesData.map((article) => (
              <li key={article.slug} className="py-6 sm:py-8">
                <p className="text-label mb-2">
                  {article.category} · {article.readTime} · {article.date}
                </p>
                <h2 className="text-xl sm:text-2xl font-semibold text-forest leading-snug">
                  <Link href={`/advies-nieuws/${article.slug}`} className="hover:text-green-brand transition-colors">
                    {article.title}
                  </Link>
                </h2>
                <p className="text-sm sm:text-base text-muted-custom leading-relaxed mt-2 max-w-3xl">
                  {article.excerpt}
                </p>
                <p className="mt-4">
                  <Link href={`/advies-nieuws/${article.slug}`} className="text-link">
                    Lees het volledige artikel
                  </Link>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <DarkCTASection />
    </>
  );
};
