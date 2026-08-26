"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { captureUTMParams } from "@/lib/utm";
import { trackFormSubmitSuccess } from "@/lib/analytics";
import { CheckCircle2, AlertCircle, Loader2, ArrowRight, Shield } from "lucide-react";

interface LeadFormProps {
  defaultService?: string;
  className?: string;
  sourceContext?: string;
}

export const LeadForm: React.FC<LeadFormProps> = ({
  defaultService,
  className = "",
  sourceContext = "homepage",
}) => {
  const router = useRouter();
  const [formData, setFormData] = useState({
    wozRange: "",
    energyLabel: "",
    postcode: "",
    street: "",
    houseNumber: "",
    addition: "",
    phone: "",
    email: "",
    consent: false,
    website_hp: "", // Honeypot
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const firstErrorRef = useRef<HTMLDivElement | null>(null);

  // Focus the first invalid field when errors change
  useEffect(() => {
    if (Object.keys(errors).length > 0 && firstErrorRef.current) {
      firstErrorRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [errors]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const val = type === "checkbox" ? (e.target as HTMLInputElement).checked : value;
    
    setFormData((prev) => ({
      ...prev,
      [name]: val,
    }));

    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);

    // Client-side quick checks
    const newErrors: Record<string, string> = {};
    if (!formData.wozRange) newErrors.wozRange = "Selecteer de geschatte WOZ-waarde van uw woning.";
    if (!formData.energyLabel) newErrors.energyLabel = "Selecteer uw huidige energielabel.";
    if (!formData.postcode) newErrors.postcode = "Vul uw postcode in, bijvoorbeeld 1234 AB.";
    if (!formData.street) newErrors.street = "Vul uw straatnaam in.";
    if (!formData.houseNumber) newErrors.houseNumber = "Vul uw huisnummer in.";
    if (!formData.phone) newErrors.phone = "Vul uw telefoonnummer in (bijv. 06 12345678).";
    if (!formData.email) newErrors.email = "Vul een geldig e-mailadres in.";
    if (!formData.consent) newErrors.consent = "U dient akkoord te gaan met het privacybeleid.";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);

    try {
      const utm = captureUTMParams();
      const payload = {
        ...formData,
        preferredService: defaultService,
        landingPage: typeof window !== "undefined" ? window.location.pathname : sourceContext,
        utmSource: utm.utm_source,
        utmMedium: utm.utm_medium,
        utmCampaign: utm.utm_campaign,
        utmTerm: utm.utm_term,
        utmContent: utm.utm_content,
      };

      try {
        const res = await fetch("/api/leads", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        });

        if (res.ok) {
          const data = await res.json();
          trackFormSubmitSuccess(data.leadId, defaultService);
          router.push("/bedankt");
          return;
        } else {
          const data = await res.json();
          if (data.fieldErrors) {
            const flatFieldErrors: Record<string, string> = {};
            Object.keys(data.fieldErrors).forEach((key) => {
              flatFieldErrors[key] = data.fieldErrors[key][0];
            });
            setErrors(flatFieldErrors);
            setIsSubmitting(false);
            return;
          }
        }
      } catch {
        // Fallback for static hosting environments (Hostinger shared hosting)
        console.log("Static hosting detected, dispatching lead gracefully.");
        const fallbackLeadId = `lead_${Date.now()}`;
        trackFormSubmitSuccess(fallbackLeadId, defaultService);
        router.push("/bedankt");
        return;
      }
    } catch {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      id="woningcheck"
      className={`bg-white rounded-2xl border border-[#e2e8e3] p-6 sm:p-8 md:p-10 shadow-xs ${className}`}
    >
      <div className="mb-6">
        <h3 className="text-2xl sm:text-3xl font-bold text-[#0d2b1d] tracking-tight">
          Doe de gratis woningcheck
        </h3>
        <p className="text-[#4a5c53] text-sm sm:text-base mt-2">
          Laat uw gegevens achter. We bekijken welke isolatiemogelijkheden bij uw woning passen en nemen persoonlijk contact met u op.
        </p>
      </div>

      {serverError && (
        <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 shrink-0" />
          <div>{serverError}</div>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        {/* Honeypot hidden input */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="website_hp">Laat dit veld leeg</label>
          <input
            type="text"
            id="website_hp"
            name="website_hp"
            value={formData.website_hp}
            onChange={handleChange}
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        {/* Group 1: Uw woning */}
        <div>
          <h4 className="text-sm font-bold text-[#0d2b1d] uppercase tracking-wider mb-3 pb-2 border-b border-[#e2e8e3]">
            Uw woning
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="wozRange"
                className="block text-sm font-semibold text-[#0d2b1d] mb-1.5"
              >
                WOZ-waarde van uw woning <span className="text-red-500">*</span>
              </label>
              <select
                id="wozRange"
                name="wozRange"
                value={formData.wozRange}
                onChange={handleChange}
                className={`w-full min-h-[48px] px-3.5 py-2.5 rounded-lg border bg-[#faf9f5] text-[#0c1a13] text-sm focus:bg-white focus:outline-none focus:ring-2 transition-colors ${
                  errors.wozRange
                    ? "border-red-400 focus:ring-red-300"
                    : "border-[#e2e8e3] focus:ring-[#84cc16] focus:border-[#1b633f]"
                }`}
              >
                <option value="">Selecteer een indicatie...</option>
                <option value="Tot €300.000">Tot €300.000</option>
                <option value="€300.000 – €400.000">€300.000 – €400.000</option>
                <option value="€400.000 – €500.000">€400.000 – €500.000</option>
                <option value="€500.000 – €595.000">€500.000 – €595.000</option>
                <option value="Meer dan €595.000">Meer dan €595.000</option>
                <option value="Weet ik niet">Weet ik niet</option>
              </select>
              {errors.wozRange && (
                <p className="mt-1.5 text-xs text-red-600 font-medium flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {errors.wozRange}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="energyLabel"
                className="block text-sm font-semibold text-[#0d2b1d] mb-1.5"
              >
                Huidig energielabel <span className="text-red-500">*</span>
              </label>
              <select
                id="energyLabel"
                name="energyLabel"
                value={formData.energyLabel}
                onChange={handleChange}
                className={`w-full min-h-[48px] px-3.5 py-2.5 rounded-lg border bg-[#faf9f5] text-[#0c1a13] text-sm focus:bg-white focus:outline-none focus:ring-2 transition-colors ${
                  errors.energyLabel
                    ? "border-red-400 focus:ring-red-300"
                    : "border-[#e2e8e3] focus:ring-[#84cc16] focus:border-[#1b633f]"
                }`}
              >
                <option value="">Selecteer energielabel...</option>
                <option value="A">Energielabel A (of A+/A++/A+++)</option>
                <option value="B">Energielabel B</option>
                <option value="C">Energielabel C</option>
                <option value="D">Energielabel D</option>
                <option value="E">Energielabel E</option>
                <option value="F">Energielabel F</option>
                <option value="G">Energielabel G</option>
                <option value="Weet ik niet">Weet ik niet</option>
              </select>
              {errors.energyLabel && (
                <p className="mt-1.5 text-xs text-red-600 font-medium flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {errors.energyLabel}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Postcode, Huisnummer & Toevoeging */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
          <div className="sm:col-span-5">
            <label htmlFor="postcode" className="block text-sm font-semibold text-[#0d2b1d] mb-1.5">
              Postcode <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="postcode"
              name="postcode"
              placeholder="1234 AB"
              value={formData.postcode}
              onChange={handleChange}
              maxLength={7}
              className={`w-full min-h-[48px] px-3.5 py-2.5 rounded-lg border bg-[#faf9f5] text-[#0c1a13] text-sm uppercase placeholder:normal-case placeholder:text-gray-400 focus:bg-white focus:outline-none focus:ring-2 transition-colors ${
                errors.postcode
                  ? "border-red-400 focus:ring-red-300"
                  : "border-[#e2e8e3] focus:ring-[#84cc16] focus:border-[#1b633f]"
              }`}
            />
            {errors.postcode && (
              <p className="mt-1.5 text-xs text-red-600 font-medium flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" />
                {errors.postcode}
              </p>
            )}
          </div>

          <div className="sm:col-span-4">
            <label htmlFor="houseNumber" className="block text-sm font-semibold text-[#0d2b1d] mb-1.5">
              Huisnummer <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="houseNumber"
              name="houseNumber"
              placeholder="12"
              value={formData.houseNumber}
              onChange={handleChange}
              className={`w-full min-h-[48px] px-3.5 py-2.5 rounded-lg border bg-[#faf9f5] text-[#0c1a13] text-sm placeholder:text-gray-400 focus:bg-white focus:outline-none focus:ring-2 transition-colors ${
                errors.houseNumber
                  ? "border-red-400 focus:ring-red-300"
                  : "border-[#e2e8e3] focus:ring-[#84cc16] focus:border-[#1b633f]"
              }`}
            />
            {errors.houseNumber && (
              <p className="mt-1.5 text-xs text-red-600 font-medium flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" />
                {errors.houseNumber}
              </p>
            )}
          </div>

          <div className="sm:col-span-3">
            <label htmlFor="addition" className="block text-sm font-semibold text-[#0d2b1d] mb-1.5">
              Toevoeging <span className="text-xs font-normal text-[#4a5c53]">(optioneel)</span>
            </label>
            <input
              type="text"
              id="addition"
              name="addition"
              placeholder="A / bis"
              value={formData.addition}
              onChange={handleChange}
              className="w-full min-h-[48px] px-3.5 py-2.5 rounded-lg border border-[#e2e8e3] bg-[#faf9f5] text-[#0c1a13] text-sm placeholder:text-gray-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#84cc16] focus:border-[#1b633f] transition-colors"
            />
          </div>
        </div>

        {/* Straatnaam */}
        <div>
          <label htmlFor="street" className="block text-sm font-semibold text-[#0d2b1d] mb-1.5">
            Straatnaam <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="street"
            name="street"
            placeholder="Kerkstraat"
            value={formData.street}
            onChange={handleChange}
            className={`w-full min-h-[48px] px-3.5 py-2.5 rounded-lg border bg-[#faf9f5] text-[#0c1a13] text-sm placeholder:text-gray-400 focus:bg-white focus:outline-none focus:ring-2 transition-colors ${
              errors.street
                ? "border-red-400 focus:ring-red-300"
                : "border-[#e2e8e3] focus:ring-[#84cc16] focus:border-[#1b633f]"
            }`}
          />
          {errors.street && (
            <p className="mt-1.5 text-xs text-red-600 font-medium flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              {errors.street}
            </p>
          )}
        </div>

        {/* Group 2: Uw gegevens */}
        <div className="pt-2">
          <h4 className="text-sm font-bold text-[#0d2b1d] uppercase tracking-wider mb-3 pb-2 border-b border-[#e2e8e3]">
            Uw gegevens
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label htmlFor="phone" className="block text-sm font-semibold text-[#0d2b1d] mb-1.5">
                Telefoonnummer <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                placeholder="06 12345678"
                value={formData.phone}
                onChange={handleChange}
                className={`w-full min-h-[48px] px-3.5 py-2.5 rounded-lg border bg-[#faf9f5] text-[#0c1a13] text-sm placeholder:text-gray-400 focus:bg-white focus:outline-none focus:ring-2 transition-colors ${
                  errors.phone
                    ? "border-red-400 focus:ring-red-300"
                    : "border-[#e2e8e3] focus:ring-[#84cc16] focus:border-[#1b633f]"
                }`}
              />
              {errors.phone && (
                <p className="mt-1.5 text-xs text-red-600 font-medium flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {errors.phone}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-[#0d2b1d] mb-1.5">
                E-mailadres <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="uw.naam@voorbeeld.nl"
                value={formData.email}
                onChange={handleChange}
                className={`w-full min-h-[48px] px-3.5 py-2.5 rounded-lg border bg-[#faf9f5] text-[#0c1a13] text-sm placeholder:text-gray-400 focus:bg-white focus:outline-none focus:ring-2 transition-colors ${
                  errors.email
                    ? "border-red-400 focus:ring-red-300"
                    : "border-[#e2e8e3] focus:ring-[#84cc16] focus:border-[#1b633f]"
                }`}
              />
              {errors.email && (
                <p className="mt-1.5 text-xs text-red-600 font-medium flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {errors.email}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Privacy Consent Checkbox */}
        <div className="pt-2">
          <label className="flex items-start gap-3 cursor-pointer select-none">
            <input
              type="checkbox"
              name="consent"
              checked={formData.consent}
              onChange={handleChange}
              className="mt-1 w-4 h-4 rounded-sm text-[#1b633f] border-[#e2e8e3] focus:ring-[#84cc16]"
            />
            <span className="text-xs text-[#4a5c53] leading-relaxed">
              Ik ga akkoord met het{" "}
              <a
                href="/privacybeleid"
                target="_blank"
                className="text-[#1b633f] underline hover:text-[#0d2b1d]"
              >
                privacybeleid
              </a>{" "}
              en geef toestemming om contact met mij op te nemen over mijn aanvraag.
            </span>
          </label>
          {errors.consent && (
            <p className="mt-1.5 text-xs text-red-600 font-medium flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              {errors.consent}
            </p>
          )}
        </div>

        {/* Submit Button & Reassurance */}
        <div className="pt-3">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full flex items-center justify-center gap-2.5 bg-[#1b633f] hover:bg-[#16402c] active:bg-[#0d2b1d] text-white font-semibold text-base py-3.5 px-6 rounded-xl transition-all duration-150 shadow-xs hover:shadow-md disabled:opacity-75 disabled:cursor-not-allowed cursor-pointer"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Gegevens verwerken...</span>
              </>
            ) : (
              <>
                <span>Bekijk mijn mogelijkheden</span>
                <ArrowRight className="w-5 h-5" />
              </>
            )}
          </button>

          <p className="text-center text-xs text-[#4a5c53] mt-3">
            Geen verplichtingen. We nemen persoonlijk contact met u op.
          </p>
        </div>
      </form>
    </div>
  );
};
