import React from "react";

export const Benefits: React.FC = () => {
  const benefits = [
    {
      title: "Meer comfort",
      description: "Minder tocht en koude oppervlakken."
    },
    {
      title: "Minder warmteverlies",
      description: "Uw woning houdt warmte beter vast."
    },
    {
      title: "Minder uitzoekwerk",
      description: "Eén duidelijk aanspreekpunt."
    },
    {
      title: "Subsidiebegeleiding",
      description: "Hulp bij het aanvraagproces."
    }
  ];

  return (
    <section className="section-py bg-[#faf9f5]">
      <div className="container-custom">
        {/* Header */}
        <div className="max-w-2xl mb-14">
          <span className="text-xs font-bold uppercase tracking-wider text-[#1b633f] block mb-2">
            Praktisch resultaat
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-bold text-[#0d2b1d] tracking-tight leading-tight">
            Wat merkt u ervan in huis?
          </h2>
        </div>

        {/* 2x2 Editorial Layout separated by clean structural lines */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12 border-t border-[#e2e8e3] pt-12">
          {benefits.map((item, index) => (
            <div
              key={item.title}
              className="space-y-2 p-6 rounded-2xl transition-all duration-300 hover:bg-white hover:shadow-sm hover:-translate-y-1 group"
            >
              <span className="text-xs font-bold text-[#1b633f] tracking-wider uppercase block transition-transform duration-200 group-hover:scale-105 origin-left">
                0{index + 1}
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#0d2b1d] tracking-tight group-hover:text-[#1b633f] transition-colors duration-200">
                {item.title}
              </h3>
              <p className="text-base sm:text-lg text-[#4a5c53] leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
