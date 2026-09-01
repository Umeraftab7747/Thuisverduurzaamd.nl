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
      title: `${service.title} | Thuis Verduurzaamd`,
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
      "name": "Thuis Verduurzaamd",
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
      <section className="pt-28 sm:pt-36 pb-14 bg-cream border-b border-subtle">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-forest leading-tight mb-4">
              {service.title} voor uw woning
            </h1>

            <p className="text-base sm:text-lg text-muted-custom leading-relaxed mb-8">
              {service.fullDescription}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#woningcheck"
                className="inline-flex items-center gap-2 bg-green-brand hover:bg-forest-light text-white font-semibold text-sm px-6 py-3.5 rounded-xl transition-all shadow-xs"
              >
                <span>Vraag vrijblijvende offerte aan</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={getWhatsAppUrl(`Hallo, ik heb een vraag over ${service.title.toLowerCase()} voor mijn woning.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white hover:bg-surface text-forest font-semibold text-sm px-6 py-3.5 rounded-xl border border-subtle transition-all"
              >
                <MessageSquare className="w-4 h-4 text-lime-accent" />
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
              {/* Extended content sections (e.g. zolder/vlieringvloer) */}
              {service.contentSections?.map((section) => (
                <div key={section.heading}>
                  <h2 className="text-2xl font-bold text-forest mb-4">{section.heading}</h2>
                  {section.paragraphs?.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="text-sm sm:text-base text-muted-custom leading-relaxed mb-3 last:mb-0"
                    >
                      {paragraph}
                    </p>
                  ))}
                  {section.diagram && (
                    <p className="mt-3 rounded-xl border border-subtle bg-cream px-4 py-3 text-sm font-medium text-forest">
                      {section.diagram}
                    </p>
                  )}
                  {section.list && (
                    <ul className="space-y-2 mt-3">
                      {section.list.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-ink">
                          <CheckCircle2 className="w-5 h-5 text-green-brand mt-0.5 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {section.note && (
                    <p className="mt-3 text-sm text-muted-custom italic">{section.note}</p>
                  )}
                </div>
              ))}

              {service.images && service.images.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {service.images.map((image) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      key={image.src}
                      src={image.src}
                      alt={image.alt}
                      className="w-full rounded-xl border border-subtle object-cover aspect-[4/3]"
                      loading="lazy"
                    />
                  ))}
                </div>
              )}

              {/* Suitable for */}
              <div>
                <h2 className="text-2xl font-bold text-forest mb-4">
                  Wanneer is {service.title.toLowerCase()} geschikt?
                </h2>
                <ul className="space-y-3">
                  {service.suitableFor.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm sm:text-base text-ink">
                      <CheckCircle2 className="w-5 h-5 text-green-brand mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Benefits */}
              <div>
                <h2 className="text-2xl font-bold text-forest mb-4">
                  De voordelen voor uw wooncomfort
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {service.expectedBenefits.map((b, idx) => (
                    <div key={idx} className="p-4 bg-cream rounded-xl border border-subtle">
                      <div className="text-sm font-semibold text-forest">
                        {b}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Subsidy specifics */}
              <div className="bg-surface rounded-2xl p-6 sm:p-7 border border-subtle">
                <div className="flex items-center gap-2 text-lg font-bold text-forest mb-2">
                  <ShieldCheck className="w-5 h-5 text-green-brand" />
                  <span>Subsidiemogelijkheden (ISDE)</span>
                </div>
                <p className="text-sm text-muted-custom leading-relaxed mb-4">
                  {service.subsidyNote}
                </p>
                <div className="text-xs text-forest bg-white p-3.5 rounded-lg border border-subtle">
                  <strong>Let op:</strong> De RVO beoordeelt de subsidieaanvraag op basis van werkelijke uitvoering, meldcodes en facturen. Thuis Verduurzaamd stelt dit dossier zorgvuldig met u samen.
                </div>
              </div>

              {/* Specs Table */}
              <div>
                <h3 className="text-xl font-bold text-forest mb-4">
                  Specificaties & Richtlijnen
                </h3>
                <div className="rounded-xl border border-subtle overflow-hidden">
                  <table className="w-full text-left text-sm">
                    <tbody>
                      {service.specs.map((spec, i) => (
                        <tr
                          key={spec.label}
                          className={i % 2 === 0 ? "bg-cream" : "bg-white"}
                        >
                          <td className="py-3 px-4 font-semibold text-forest w-1/2 border-b border-subtle">
                            {spec.label}
                          </td>
                          <td className="py-3 px-4 text-muted-custom border-b border-subtle">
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
