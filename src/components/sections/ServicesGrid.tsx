import React from "react";
import Link from "next/link";
import { servicesData } from "@/config/site";
import { ArrowRight, Layers, Shield, Sparkles } from "lucide-react";

export const ServicesGrid: React.FC = () => {
  return (
    <section id="isolatie-diensten" className="section-py bg-[#faf9f5]">
      <div className="container-custom">
        {/* Section Header */}
        <div className="max-w-2xl mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0d2b1d] tracking-tight">
            Waar kunnen we uw woning verbeteren?
          </h2>
          <p className="text-[#4a5c53] text-base sm:text-lg mt-3">
            Van vloer tot dak bekijken we welke isolatiemaatregelen passen bij uw woning, gewenste wooncomfort en de actuele mogelijkheden voor subsidie.
          </p>
        </div>

        {/* 6 Restrained Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {servicesData.map((service, index) => (
            <div
              key={service.id}
              className="bg-white rounded-2xl border border-[#e2e8e3] p-7 flex flex-col justify-between hover:border-[#1b633f] transition-all duration-200 shadow-xs hover:shadow-sm group"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="text-xs font-bold text-[#1b633f] tracking-widest uppercase">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[#0d2b1d] group-hover:text-[#1b633f] transition-colors mb-2.5">
                  {service.title}
                </h3>

                <p className="text-sm text-[#4a5c53] leading-relaxed mb-6">
                  {service.shortDescription}
                </p>
              </div>

              <div className="pt-4 border-t border-[#f3f6f3] flex items-center justify-between">
                <Link
                  href={`/${service.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1b633f] group-hover:text-[#0d2b1d] transition-colors"
                >
                  <span>Bekijk de mogelijkheden</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
