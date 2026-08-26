import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { articlesData } from "@/config/site";
import { LeadForm } from "@/components/forms/LeadForm";
import { DarkCTASection } from "@/components/sections/DarkCTASection";
import { ArrowLeft, Clock, Calendar, Bookmark, Share2 } from "lucide-react";

interface ArticlePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return articlesData.map((a) => ({
    slug: a.slug,
  }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = articlesData.find((a) => a.slug === slug);
  if (!article) return { title: "Artikel niet gevonden" };

  return {
    title: `${article.title} | Advies & Nieuws`,
    description: article.excerpt,
    alternates: {
      canonical: `/advies-nieuws/${article.slug}`,
    },
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
    },
  };
}

export default async function ArticleDetailPage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = articlesData.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": article.title,
    "description": article.excerpt,
    "publisher": {
      "@type": "Organization",
      "name": "Thuisverduurzaamd",
      "url": "https://thuisverduurzaamd.nl"
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <section className="pt-28 sm:pt-36 pb-14 bg-[#faf9f5] border-b border-[#e2e8e3]">
        <div className="container-custom max-w-4xl">
          <Link
            href="/advies-nieuws"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#1b633f] hover:text-[#0d2b1d] mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Terug naar overzicht Advies & Nieuws</span>
          </Link>

          <div className="flex items-center gap-3 text-xs text-[#4a5c53] mb-4">
            <span className="font-semibold px-2.5 py-1 rounded-md bg-white border border-[#e2e8e3] text-[#1b633f]">
              {article.category}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {article.readTime}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {article.date}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0d2b1d] leading-tight mb-4">
            {article.title}
          </h1>

          <p className="text-lg sm:text-xl text-[#4a5c53] leading-relaxed font-medium">
            {article.excerpt}
          </p>
        </div>
      </section>

      {/* Article Body Content */}
      <section className="section-py bg-white">
        <div className="container-custom max-w-4xl">
          <div className="prose max-w-none text-[#0c1a13] space-y-6 text-base sm:text-lg leading-relaxed">
            {article.content.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-16 pt-12 border-t border-[#e2e8e3]">
            <h3 className="text-2xl font-bold text-[#0d2b1d] mb-4 text-center">
              Weten wat dit voor uw woning betekent?
            </h3>
            <p className="text-[#4a5c53] text-center max-w-xl mx-auto mb-8 text-sm sm:text-base">
              Vul de gratis woningcheck in en ontvang een helder inzicht in de isolatiemogelijkheden en eventuele subsidies.
            </p>
            <LeadForm defaultService={article.title} sourceContext={`article_${article.slug}`} />
          </div>
        </div>
      </section>

      <DarkCTASection />
    </>
  );
}
