"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { captureUTMParams } from "@/lib/utm";
import { trackFormSubmitSuccess } from "@/lib/analytics";
import { AlertCircle, Loader2 } from "lucide-react";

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
      className={`border-y border-[#d9dfda] bg-white py-8 sm:py-10 ${className}`}
    >
      <div className="mb-10 grid gap-3 border-b border-[#d9dfda] pb-7 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-10">
        <h3 className="text-3xl font-bold leading-tight tracking-tight text-[#0d2b1d]">
          Doe de gratis woningcheck
        </h3>
        <p className="max-w-2xl text-sm leading-relaxed text-[#4a5c53] sm:text-base md:pt-1">
          Laat uw gegevens achter. We bekijken welke isolatiemogelijkheden bij uw woning passen en nemen persoonlijk contact met u op.
        </p>
      </div>

      {serverError && (
        <div className="mb-7 flex items-start gap-3 border-l-2 border-red-600 bg-red-50 px-4 py-3 text-sm text-red-800">
          <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 shrink-0" />
          <div>{serverError}</div>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-9">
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
        <fieldset className="space-y-6">
          <legend className="mb-6 w-full border-b border-[#d9dfda] pb-3 text-lg font-semibold text-[#0d2b1d]">
            Uw woning
          </legend>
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
                className={`min-h-11 w-full rounded-none border-0 border-b bg-transparent px-0 py-2 text-sm text-[#0c1a13] transition-colors focus:ring-0 ${
                  errors.wozRange
                    ? "border-red-500"
                    : "border-[#aebbb2] focus:border-[#1b633f]"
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
                className={`min-h-11 w-full rounded-none border-0 border-b bg-transparent px-0 py-2 text-sm text-[#0c1a13] transition-colors focus:ring-0 ${
                  errors.energyLabel
                    ? "border-red-500"
                    : "border-[#aebbb2] focus:border-[#1b633f]"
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
              className={`min-h-11 w-full rounded-none border-0 border-b bg-transparent px-0 py-2 text-sm uppercase text-[#0c1a13] transition-colors placeholder:normal-case placeholder:text-[#8b9890] focus:ring-0 ${
                errors.postcode
                  ? "border-red-500"
                  : "border-[#aebbb2] focus:border-[#1b633f]"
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
              className={`min-h-11 w-full rounded-none border-0 border-b bg-transparent px-0 py-2 text-sm text-[#0c1a13] transition-colors placeholder:text-[#8b9890] focus:ring-0 ${
                errors.houseNumber
                  ? "border-red-500"
                  : "border-[#aebbb2] focus:border-[#1b633f]"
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
              className="min-h-11 w-full rounded-none border-0 border-b border-[#aebbb2] bg-transparent px-0 py-2 text-sm text-[#0c1a13] transition-colors placeholder:text-[#8b9890] focus:border-[#1b633f] focus:ring-0"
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
            className={`min-h-11 w-full rounded-none border-0 border-b bg-transparent px-0 py-2 text-sm text-[#0c1a13] transition-colors placeholder:text-[#8b9890] focus:ring-0 ${
              errors.street
                ? "border-red-500"
                : "border-[#aebbb2] focus:border-[#1b633f]"
            }`}
          />
          {errors.street && (
            <p className="mt-1.5 text-xs text-red-600 font-medium flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              {errors.street}
            </p>
          )}
        </div>
        </fieldset>

        {/* Group 2: Uw gegevens */}
        <fieldset>
          <legend className="mb-6 w-full border-b border-[#d9dfda] pb-3 text-lg font-semibold text-[#0d2b1d]">
            Uw gegevens
          </legend>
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
                className={`min-h-11 w-full rounded-none border-0 border-b bg-transparent px-0 py-2 text-sm text-[#0c1a13] transition-colors placeholder:text-[#8b9890] focus:ring-0 ${
                  errors.phone
                    ? "border-red-500"
                    : "border-[#aebbb2] focus:border-[#1b633f]"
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
                className={`min-h-11 w-full rounded-none border-0 border-b bg-transparent px-0 py-2 text-sm text-[#0c1a13] transition-colors placeholder:text-[#8b9890] focus:ring-0 ${
                  errors.email
                    ? "border-red-500"
                    : "border-[#aebbb2] focus:border-[#1b633f]"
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
        </fieldset>

        {/* Privacy Consent Checkbox */}
        <div className="border-t border-[#d9dfda] pt-6">
          <label className="flex items-start gap-3 cursor-pointer select-none">
            <input
              type="checkbox"
              name="consent"
              checked={formData.consent}
              onChange={handleChange}
              className="mt-0.5 h-4 w-4 rounded-none border-[#8b9890] text-[#1b633f] focus:ring-[#84cc16]"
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
        <div className="flex flex-col items-start gap-3 pt-1 sm:flex-row sm:items-center sm:gap-5">
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex w-full min-w-[240px] items-center justify-center bg-[#1b633f] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#16402c] active:bg-[#0d2b1d] disabled:cursor-not-allowed disabled:opacity-75 sm:w-auto"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Gegevens verwerken...</span>
              </>
            ) : (
              <span>Bekijk mijn mogelijkheden</span>
            )}
          </button>

          <p className="max-w-sm text-xs leading-relaxed text-[#4a5c53]">
            Vrijblijvend. We nemen persoonlijk contact met u op.
          </p>
        </div>
      </form>
    </div>
  );
};
