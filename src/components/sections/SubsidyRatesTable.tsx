import React from "react";
import { isdeSubsidyRates } from "@/config/site";

export const SubsidyRatesTable: React.FC = () => {
  return (
    <div className="overflow-x-auto rounded-2xl border border-subtle bg-white">
      <table className="w-full min-w-[640px] text-left text-sm xl:text-base">
        <thead>
          <tr className="border-b border-subtle bg-surface">
            <th className="px-4 py-3 font-semibold text-forest xl:px-6 xl:py-4">Isolatiemaatregel</th>
            <th className="px-4 py-3 font-semibold text-forest xl:px-6 xl:py-4">2024 per m²</th>
            <th className="px-4 py-3 font-semibold text-forest xl:px-6 xl:py-4">2025+ per m²</th>
            <th className="px-4 py-3 font-semibold text-forest xl:px-6 xl:py-4">Duurzaamheidsbonus***</th>
            <th className="px-4 py-3 font-semibold text-forest xl:px-6 xl:py-4">Oppervlakte</th>
          </tr>
        </thead>
        <tbody>
          {isdeSubsidyRates.map((row, i) => (
            <tr key={row.id} className={i % 2 === 0 ? "bg-cream" : "bg-white"}>
              <td className="border-b border-subtle px-4 py-3 font-medium text-forest xl:px-6 xl:py-4">
                {row.label}
              </td>
              <td className="border-b border-subtle px-4 py-3 text-muted-custom xl:px-6 xl:py-4">{row.rate2024}</td>
              <td className="border-b border-subtle px-4 py-3 text-muted-custom xl:px-6 xl:py-4">{row.rate2025}</td>
              <td className="border-b border-subtle px-4 py-3 text-muted-custom xl:px-6 xl:py-4">{row.bonus}</td>
              <td className="border-b border-subtle px-4 py-3 text-muted-custom xl:px-6 xl:py-4">{row.area}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="space-y-2 border-t border-subtle bg-surface px-4 py-4 text-xs leading-relaxed text-muted-custom">
        <p>
          * Worden bodemisolatie en vloerisolatie direct boven elkaar aangebracht, dan ontvangt u
          slechts het subsidiebedrag voor één van deze maatregelen.
        </p>
        <p>
          ** Worden dakisolatie en zolder/vlieringvloerisolatie direct boven elkaar aangebracht,
          dan ontvangt u slechts het subsidiebedrag voor één van deze maatregelen.
        </p>
        <p>
          *** De duurzaamheidsbonus ontvangt u wanneer u bio-based, milieuvriendelijk
          isolatiemateriaal gebruikt.
        </p>
      </div>
    </div>
  );
};
