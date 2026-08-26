import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { servicesData, getWhatsAppUrl } from "@/config/site";
import { LeadForm } from "@/components/forms/LeadForm";
import { FAQSection } from "@/components/sections/FAQSection";
import { DarkCTASection } from "@/components/sections/DarkCTASection";
import { CheckCircle2, ShieldCheck, ArrowRight, MessageSquare, Sparkles, HelpCircle, Layers } from "lucide-react";

interface ServicePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return servicesData.map((s) => ({
    slug: s.slug,
  }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);
  if (!service) return { title: "Dienst niet gevonden" };

  return {
    title: `${service.title} | Subsidie & Uitvoering`,
    description: service.shortDescription,
    alternates: {
      canonical: `/${service.slug}`,
    },
    openGraph: {
      title: `${service.title} | Thuisverduurzaamd`,
      description: service.shortDescription,
      url: `https://thuisverduurzaamd.nl/${service.slug}`,
      type: "article",
    },
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": service.title,
    "description": service.shortDescription,
    "provider": {
      "@type": "Organization",
      "name": "Thuisverduurzaamd",
      "url": "https://thuisverduurzaamd.nl"
    },
    "areaServed": "Nederland"
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />

      {/* Hero Section */}
      <section className="pt-28 sm:pt-36 pb-14 bg-[#faf9f5] border-b border-[#e2e8e3]">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0d2b1d] leading-tight mb-4">
              {service.title} voor uw woning
            </h1>

            <p className="text-base sm:text-lg text-[#4a5c53] leading-relaxed mb-8">
              {service.fullDescription}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#woningcheck"
                className="inline-flex items-center gap-2 bg-[#1b633f] hover:bg-[#16402c] text-white font-semibold text-sm px-6 py-3.5 rounded-xl transition-all shadow-xs"
              >
                <span>Vraag vrijblijvende offerte aan</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={getWhatsAppUrl(`Hallo, ik heb een vraag over ${service.title.toLowerCase()} voor mijn woning.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white hover:bg-[#f3f6f3] text-[#0d2b1d] font-semibold text-sm px-6 py-3.5 rounded-xl border border-[#e2e8e3] transition-all"
              >
                <MessageSquare className="w-4 h-4 text-[#84cc16]" />
                <span>Vraag via WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Content Details Grid */}
      <section className="section-py bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-10">
              {/* Suitable for */}
              <div>
                <h2 className="text-2xl font-bold text-[#0d2b1d] mb-4">
                  Wanneer is {service.title.toLowerCase()} geschikt?
                </h2>
                <ul className="space-y-3">
                  {service.suitableFor.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm sm:text-base text-[#0c1a13]">
                      <CheckCircle2 className="w-5 h-5 text-[#1b633f] mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Benefits */}
              <div>
                <h2 className="text-2xl font-bold text-[#0d2b1d] mb-4">
                  De voordelen voor uw wooncomfort
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {service.expectedBenefits.map((b, idx) => (
                    <div key={idx} className="p-4 bg-[#faf9f5] rounded-xl border border-[#e2e8e3]">
                      <div className="text-sm font-semibold text-[#0d2b1d]">
                        {b}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Subsidy specifics */}
              <div className="bg-[#f3f6f3] rounded-2xl p-6 sm:p-7 border border-[#e2e8e3]">
                <div className="flex items-center gap-2 text-lg font-bold text-[#0d2b1d] mb-2">
                  <ShieldCheck className="w-5 h-5 text-[#1b633f]" />
                  <span>Subsidiemogelijkheden (ISDE)</span>
                </div>
                <p className="text-sm text-[#4a5c53] leading-relaxed mb-4">
                  {service.subsidyNote}
                </p>
                <div className="text-xs text-[#0d2b1d] bg-white p-3.5 rounded-lg border border-[#e2e8e3]">
                  <strong>Let op:</strong> De RVO beoordeelt de subsidieaanvraag op basis van werkelijke uitvoering, meldcodes en facturen. Thuisverduurzaamd stelt dit dossier zorgvuldig met u samen.
                </div>
              </div>

              {/* Specs Table */}
              <div>
                <h3 className="text-xl font-bold text-[#0d2b1d] mb-4">
                  Specificaties & Richtlijnen
                </h3>
                <div className="rounded-xl border border-[#e2e8e3] overflow-hidden">
                  <table className="w-full text-left text-sm">
                    <tbody>
                      {service.specs.map((spec, i) => (
                        <tr
                          key={spec.label}
                          className={i % 2 === 0 ? "bg-[#faf9f5]" : "bg-white"}
                        >
                          <td className="py-3 px-4 font-semibold text-[#0d2b1d] w-1/2 border-b border-[#e2e8e3]">
                            {spec.label}
                          </td>
                          <td className="py-3 px-4 text-[#4a5c53] border-b border-[#e2e8e3]">
                            {spec.value}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Right: Embedded Modular Lead Form */}
            <div className="lg:col-span-5">
              <div className="sticky top-28">
                <LeadForm
                  defaultService={service.title}
                  sourceContext={`service_${service.slug}`}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <FAQSection />

      {/* Dark CTA */}
      <DarkCTASection />
    </>
  );
}
