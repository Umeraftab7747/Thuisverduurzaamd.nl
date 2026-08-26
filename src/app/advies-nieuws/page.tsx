import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { articlesData } from "@/config/site";
import { DarkCTASection } from "@/components/sections/DarkCTASection";
import { BookOpen, ArrowRight, Clock, Calendar } from "lucide-react";

export const metadata: Metadata = {
  title: "Advies & Nieuws over Woningisolatie | Thuisverduurzaamd",
  description: "Praktische artikelen, subsidiegidsen en technisch advies over vloer-, spouwmuur- en dakisolatie voor Nederlandse woningen.",
  alternates: {
    canonical: "/advies-nieuws",
  },
};

export default function AdviesNieuwsPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-28 sm:pt-36 pb-16 bg-[#faf9f5] border-b border-[#e2e8e3]">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0d2b1d] leading-tight mb-4">
              Advies & Nieuws
            </h1>

            <p className="text-base sm:text-lg text-[#4a5c53] leading-relaxed">
              Onafhankelijke achtergrondinformatie over isolatietechnieken, ISDE-subsidievoorwaarden, energielabels en praktische tips om uw woning energiezuinig te maken.
            </p>
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="section-py bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {articlesData.map((article) => (
              <article
                key={article.slug}
                className="bg-[#faf9f5] rounded-2xl border border-[#e2e8e3] p-7 sm:p-8 flex flex-col justify-between hover:border-[#1b633f] transition-all group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#4a5c53] mb-4">
                    <span className="font-semibold px-2.5 py-1 rounded-md bg-white border border-[#e2e8e3] text-[#1b633f]">
                      {article.category}
                    </span>
                    <div className="flex items-center gap-3">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {article.readTime}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {article.date}
                      </span>
                    </div>
                  </div>

                  <h2 className="text-xl sm:text-2xl font-bold text-[#0d2b1d] group-hover:text-[#1b633f] transition-colors mb-3 leading-snug">
                    <Link href={`/advies-nieuws/${article.slug}`}>
                      {article.title}
                    </Link>
                  </h2>

                  <p className="text-sm sm:text-base text-[#4a5c53] leading-relaxed mb-6">
                    {article.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#e2e8e3] flex items-center justify-between">
                  <Link
                    href={`/advies-nieuws/${article.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1b633f] group-hover:text-[#0d2b1d] transition-colors"
                  >
                    <span>Lees het volledige artikel</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Dark CTA */}
      <DarkCTASection />
    </>
  );
}
