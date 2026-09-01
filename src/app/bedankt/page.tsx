import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { getWhatsAppUrl } from "@/config/site";
import { CheckCircle2, MessageSquare, ArrowLeft, Shield } from "lucide-react";

export const metadata: Metadata = {
  title: "Bedankt voor uw aanvraag | Thuis Verduurzaamd",
  description: "Uw woningcheck is succesvol ontvangen. We nemen zo snel mogelijk contact met u op.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function ThankYouPage() {
  return (
    <section className="pt-32 sm:pt-40 pb-20 bg-cream min-h-[80vh] flex items-center">
      <div className="container-custom max-w-2xl">
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-subtle text-center shadow-sm">
          {/* Success Check Icon */}
          <div className="w-16 h-16 rounded-2xl bg-lime-subtle text-green-brand flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-9 h-9" />
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold text-forest tracking-tight mb-4">
            Bedankt voor uw aanvraag
          </h1>

          <p className="text-base sm:text-lg text-muted-custom leading-relaxed mb-8">
            Uw woningcheck is ontvangen. We bekijken uw gegevens en nemen zo snel mogelijk persoonlijk contact met u op om de mogelijkheden en eventuele subsidies te bespreken.
          </p>

          {/* Faster Action: WhatsApp Card */}
          <div className="bg-cream rounded-2xl p-6 border border-subtle mb-8 text-left">
            <h2 className="font-bold text-forest text-base mb-1">
              Wilt u sneller schakelen?
            </h2>
            <p className="text-xs sm:text-sm text-muted-custom mb-4">
              Heeft u al specifieke vragen over uw woning of wilt u direct foto&apos;s sturen van uw situatie?
            </p>
            <a
              href={getWhatsAppUrl("Hallo, ik heb zojuist de woningcheck ingevuld en wil graag direct aanvullende vragen stellen.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full bg-forest hover:bg-forest-light text-white font-semibold text-sm py-3 px-4 rounded-xl transition-all shadow-xs"
            >
              <MessageSquare className="w-4 h-4 text-lime-accent" />
              <span>Stuur ons een WhatsApp-bericht</span>
            </a>
          </div>

          {/* Return link */}
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-green-brand hover:text-forest transition-colors"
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
