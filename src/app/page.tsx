import React from "react";
import { Hero } from "@/components/sections/Hero";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { ProblemSolutionSection } from "@/components/sections/ProblemSolutionSection";
import { CertificationStrip } from "@/components/sections/CertificationStrip";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { HouseSystemDiagram } from "@/components/sections/HouseSystemDiagram";
import { SubsidyEducation } from "@/components/sections/SubsidyEducation";
import { Benefits } from "@/components/sections/Benefits";
import { LeadForm } from "@/components/forms/LeadForm";
import { WhyInsulateSection } from "@/components/sections/WhyInsulateSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { DarkCTASection } from "@/components/sections/DarkCTASection";

export default function HomePage() {
  return (
    <>
      {/* 1. Hero */}
      <Hero />

      {/* 2. Quick Trust Strip */}
      <TrustStrip />

      {/* 3. Problem / Solution positioning */}
      <ProblemSolutionSection />

      {/* 4. Certificeringen */}
      <CertificationStrip />

      {/* 5. Core Services */}
      <ServicesGrid />

      {/* 5. Design Differentiator: De woning als systeem — compact on mobile */}
      <section className="section-py bg-white max-md:py-8">
        <div className="container-custom">
          <HouseSystemDiagram />
        </div>
      </section>

      {/* 6. Subsidy Education (ISDE & RVO) */}
      <SubsidyEducation />

      {/* 7. Benefits */}
      <Benefits />

      {/* 8. Conversion Section: #woningcheck Form */}
      <section className="section-py bg-white max-md:py-10">
        <div className="container-custom">
          <LeadForm sourceContext="homepage" />
        </div>
      </section>

      {/* 9. Waarom isoleren — above FAQ */}
      <WhyInsulateSection />

      {/* 10. FAQ Accordion */}
      <FAQSection />

      {/* 10. Final Dark Conversion Banner — hidden on mobile (form + WhatsApp already visible) */}
      <div className="hidden md:block">
        <DarkCTASection />
      </div>
    </>
  );
}
