import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { getWhatsAppUrl } from "@/config/site";
import { CheckCircle2, MessageSquare, ArrowLeft, Shield } from "lucide-react";

export const metadata: Metadata = {
  title: "Bedankt voor uw aanvraag | Thuisverduurzaamd",
  description: "Uw woningcheck is succesvol ontvangen. We nemen zo snel mogelijk contact met u op.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function ThankYouPage() {
  return (
    <section className="pt-32 sm:pt-40 pb-20 bg-[#faf9f5] min-h-[80vh] flex items-center">
      <div className="container-custom max-w-2xl">
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#e2e8e3] text-center shadow-sm">
          {/* Success Check Icon */}
          <div className="w-16 h-16 rounded-2xl bg-[#f4fce3] text-[#1b633f] flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-9 h-9" />
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold text-[#0d2b1d] tracking-tight mb-4">
            Bedankt voor uw aanvraag
          </h1>

          <p className="text-base sm:text-lg text-[#4a5c53] leading-relaxed mb-8">
            Uw woningcheck is ontvangen. We bekijken uw gegevens en nemen zo snel mogelijk persoonlijk contact met u op om de mogelijkheden en eventuele subsidies te bespreken.
          </p>

          {/* Faster Action: WhatsApp Card */}
          <div className="bg-[#faf9f5] rounded-2xl p-6 border border-[#e2e8e3] mb-8 text-left">
            <h2 className="font-bold text-[#0d2b1d] text-base mb-1">
              Wilt u sneller schakelen?
            </h2>
            <p className="text-xs sm:text-sm text-[#4a5c53] mb-4">
              Heeft u al specifieke vragen over uw woning of wilt u direct foto&apos;s sturen van uw situatie?
            </p>
            <a
              href={getWhatsAppUrl("Hallo, ik heb zojuist de woningcheck ingevuld en wil graag direct aanvullende vragen stellen.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full bg-[#0d2b1d] hover:bg-[#16402c] text-white font-semibold text-sm py-3 px-4 rounded-xl transition-all shadow-xs"
            >
              <MessageSquare className="w-4 h-4 text-[#84cc16]" />
              <span>Stuur ons een WhatsApp-bericht</span>
            </a>
          </div>

          {/* Return link */}
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1b633f] hover:text-[#0d2b1d] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Terug naar home</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
