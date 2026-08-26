import React from "react";
import { Hero } from "@/components/sections/Hero";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { ProblemSolutionSection } from "@/components/sections/ProblemSolutionSection";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { HouseSystemDiagram } from "@/components/sections/HouseSystemDiagram";
import { SubsidyEducation } from "@/components/sections/SubsidyEducation";
import { Benefits } from "@/components/sections/Benefits";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { LeadForm } from "@/components/forms/LeadForm";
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

      {/* 4. Core Services (6 Isolatie items) */}
      <ServicesGrid />

      {/* 5. Design Differentiator: De woning als systeem */}
      <section className="section-py bg-white">
        <div className="container-custom">
          <HouseSystemDiagram />
        </div>
      </section>

      {/* 6. Subsidy Education (ISDE & RVO) */}
      <SubsidyEducation />

      {/* 7. Benefits */}
      <Benefits />

      {/* 8. How It Works (4 steps) */}
      <HowItWorks />

      {/* 9. Conversion Section: #woningcheck Form */}
      <section className="section-py bg-[#faf9f5]">
        <div className="container-custom max-w-4xl">
          <LeadForm sourceContext="homepage" />
        </div>
      </section>

      {/* 10. FAQ Accordion */}
      <FAQSection />

      {/* 11. Final Dark Conversion Banner */}
      <DarkCTASection />
    </>
  );
}
