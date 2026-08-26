import React from "react";
import { ShieldCheck, Award, MapPin, Users, CheckCircle2 } from "lucide-react";

export const TrustStrip: React.FC = () => {
  const trustItems = [
    {
      icon: Award,
      title: "10+ jaar ervaring",
      sub: "In energiebesparing & isolatie"
    },
    {
      icon: ShieldCheck,
      title: "Kennis van subsidieregelingen",
      sub: "Actuele ISDE voorwaarden RVO"
    },
    {
      icon: Users,
      title: "Netwerk van ervaren uitvoerders",
      sub: "Gecertificeerde vakmensen"
    },
    {
      icon: CheckCircle2,
      title: "Eén vast aanspreekpunt",
      sub: "Van woningcheck tot subsidie"
    }
  ];

  return (
    <section className="bg-white border-y border-[#e2e8e3] py-6 sm:py-8">
      <div className="container-custom">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {trustItems.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#f4fce3] flex items-center justify-center shrink-0 text-[#1b633f]">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-[#0d2b1d] text-sm sm:text-base leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#4a5c53] mt-0.5">
                    {item.sub}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
