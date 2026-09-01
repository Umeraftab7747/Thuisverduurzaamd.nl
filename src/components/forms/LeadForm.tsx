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

function fieldClass(hasError: boolean) {
  return `form-field${hasError ? " form-field-error" : ""}`;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="form-error" role="alert">
      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{message}</span>
    </p>
  );
}

export const LeadForm: React.FC<LeadFormProps> = ({
  defaultService,
  className = "",
  sourceContext = "homepage",
}) => {
  const router = useRouter();
  const [activeStep, setActiveStep] = useState<1 | 2>(1);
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
    website_hp: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const formTopRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (Object.keys(errors).length > 0 || serverError) {
      formTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [errors, serverError]);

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

      const apiEndpoint = process.env.NEXT_PUBLIC_LEAD_API_URL || "/api/leads.php";

      const res = await fetch(apiEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        const data = await res.json();
        trackFormSubmitSuccess(data.leadId, defaultService);
        router.push("/bedankt");
        return;
      }

      const data = await res.json().catch(() => null);
      if (data?.fieldErrors) {
        const flatFieldErrors: Record<string, string> = {};
        Object.keys(data.fieldErrors).forEach((key) => {
          flatFieldErrors[key] = data.fieldErrors[key][0];
        });
        setErrors(flatFieldErrors);
        setIsSubmitting(false);
        return;
      }

      setServerError(
        data?.error || "Er is een technische fout opgetreden bij het verwerken van uw aanvraag.",
      );
      setIsSubmitting(false);
    } catch {
      setServerError(
        "Er is een technische fout opgetreden. Probeer het opnieuw of neem contact op via WhatsApp.",
      );
      setIsSubmitting(false);
    }
  };

  return (
    <div
      id="woningcheck"
      ref={formTopRef}
      className={`form-shell scroll-mt-24 px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-10 ${className}`}
    >
      <div className="mb-5 space-y-2 border-b border-muted pb-5 sm:mb-8 sm:space-y-3 sm:pb-7 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-12 lg:space-y-0 xl:gap-16">
        <h3 className="font-display text-[1.625rem] font-bold leading-tight tracking-tight text-forest sm:text-3xl xl:text-4xl">
          Doe de gratis woningcheck
        </h3>
        <p className="font-sans text-base leading-relaxed text-muted-custom sm:text-base lg:pt-1 xl:max-w-3xl xl:text-lg">
          Laat uw gegevens achter. We bekijken welke isolatiemogelijkheden bij uw woning passen en
          nemen persoonlijk contact met u op.
        </p>
      </div>

      <div className="mb-6 flex flex-wrap items-center gap-2 font-display text-sm font-semibold text-forest sm:mb-8 sm:gap-3">
        <span
          className={`inline-flex h-8 min-w-8 items-center justify-center rounded-full px-2 ${
            activeStep === 1 ? "bg-canary text-carbon" : "border border-subtle bg-cream text-muted-custom"
          }`}
        >
          1
        </span>
        <span className={activeStep === 1 ? "text-forest" : "text-muted-custom"}>Uw woning</span>
        <span className="text-muted-alt" aria-hidden="true">
          →
        </span>
        <span
          className={`inline-flex h-8 min-w-8 items-center justify-center rounded-full px-2 ${
            activeStep === 2 ? "bg-canary text-carbon" : "border border-subtle bg-cream text-muted-custom"
          }`}
        >
          2
        </span>
        <span className={activeStep === 2 ? "text-forest" : "text-muted-custom"}>Uw gegevens</span>
      </div>

      {serverError && (
        <div
          className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-relaxed text-red-800 sm:mb-7"
          role="alert"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" aria-hidden="true" />
          <div>{serverError}</div>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-8 sm:space-y-10">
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

        <fieldset className="form-section form-section-card" onFocus={() => setActiveStep(1)}>
          <legend className="form-legend">Stap 1 · Uw woning</legend>
          <div className="space-y-5 sm:grid sm:grid-cols-2 sm:gap-5 sm:space-y-0">
            <div>
              <label htmlFor="wozRange" className="form-label">
                WOZ-waarde van uw woning <span className="text-red-500">*</span>
              </label>
              <select
                id="wozRange"
                name="wozRange"
                value={formData.wozRange}
                onChange={handleChange}
                className={fieldClass(Boolean(errors.wozRange))}
                autoComplete="off"
              >
                <option value="">Selecteer een indicatie...</option>
                <option value="Tot €300.000">Tot €300.000</option>
                <option value="€300.000 – €400.000">€300.000 – €400.000</option>
                <option value="€400.000 – €500.000">€400.000 – €500.000</option>
                <option value="€500.000 – €595.000">€500.000 – €595.000</option>
                <option value="Meer dan €595.000">Meer dan €595.000</option>
                <option value="Weet ik niet">Weet ik niet</option>
              </select>
              <FieldError message={errors.wozRange} />
            </div>

            <div>
              <label htmlFor="energyLabel" className="form-label">
                Huidig energielabel <span className="text-red-500">*</span>
              </label>
              <select
                id="energyLabel"
                name="energyLabel"
                value={formData.energyLabel}
                onChange={handleChange}
                className={fieldClass(Boolean(errors.energyLabel))}
                autoComplete="off"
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
              <FieldError message={errors.energyLabel} />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 sm:grid-cols-12">
            <div className="min-[420px]:col-span-1 sm:col-span-5">
              <label htmlFor="postcode" className="form-label">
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
                autoComplete="postal-code"
                inputMode="text"
                className={`${fieldClass(Boolean(errors.postcode))} uppercase`}
              />
              <FieldError message={errors.postcode} />
            </div>

            <div className="min-[420px]:col-span-1 sm:col-span-4">
              <label htmlFor="houseNumber" className="form-label">
                Huisnr. <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="houseNumber"
                name="houseNumber"
                placeholder="12"
                value={formData.houseNumber}
                onChange={handleChange}
                autoComplete="off"
                inputMode="numeric"
                className={fieldClass(Boolean(errors.houseNumber))}
              />
              <FieldError message={errors.houseNumber} />
            </div>

            <div className="min-[420px]:col-span-2 sm:col-span-3">
              <label htmlFor="addition" className="form-label">
                Toevoeging{" "}
                <span className="font-normal text-muted-custom">(optioneel)</span>
              </label>
              <input
                type="text"
                id="addition"
                name="addition"
                placeholder="A / bis"
                value={formData.addition}
                onChange={handleChange}
                autoComplete="off"
                className="form-field"
              />
            </div>
          </div>

          <div>
            <label htmlFor="street" className="form-label">
              Straatnaam <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="street"
              name="street"
              placeholder="Kerkstraat"
              value={formData.street}
              onChange={handleChange}
              autoComplete="street-address"
              className={fieldClass(Boolean(errors.street))}
            />
            <FieldError message={errors.street} />
          </div>
        </fieldset>

        <fieldset className="form-section form-section-card" onFocus={() => setActiveStep(2)}>
          <legend className="form-legend">Stap 2 · Uw gegevens</legend>

          <div className="space-y-5 sm:grid sm:grid-cols-2 sm:gap-5 sm:space-y-0">
            <div>
              <label htmlFor="phone" className="form-label">
                Telefoonnummer <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                placeholder="06 12345678"
                value={formData.phone}
                onChange={handleChange}
                autoComplete="tel"
                inputMode="tel"
                className={fieldClass(Boolean(errors.phone))}
              />
              <FieldError message={errors.phone} />
            </div>

            <div>
              <label htmlFor="email" className="form-label">
                E-mailadres <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="uw.naam@voorbeeld.nl"
                value={formData.email}
                onChange={handleChange}
                autoComplete="email"
                inputMode="email"
                className={fieldClass(Boolean(errors.email))}
              />
              <FieldError message={errors.email} />
            </div>
          </div>
        </fieldset>

        <div className="rounded-xl border border-green-brand/20 bg-white px-4 py-4 sm:px-5 sm:py-5">
          <label className="flex cursor-pointer items-start gap-3 select-none">
            <input
              type="checkbox"
              name="consent"
              checked={formData.consent}
              onChange={handleChange}
              className="mt-1 h-5 w-5 shrink-0 rounded border-muted text-green-brand focus:ring-canary"
            />
            <span className="text-sm leading-relaxed text-ink sm:text-base">
              Ik ga akkoord met het{" "}
              <a
                href="/privacybeleid"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-green-brand underline hover:text-forest"
              >
                privacybeleid
              </a>{" "}
              en geef toestemming om contact met mij op te nemen over mijn aanvraag.
            </span>
          </label>
          <FieldError message={errors.consent} />
        </div>

        <div className="space-y-3 border-t border-muted pt-2 sm:flex sm:items-center sm:gap-5 sm:space-y-0 sm:pt-1">
          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-primary btn-primary-lg font-display disabled:cursor-not-allowed disabled:opacity-75"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                <span>Gegevens verwerken...</span>
              </>
            ) : (
              <span>Bekijk mijn mogelijkheden</span>
            )}
          </button>

          <p className="text-center text-sm leading-relaxed text-muted-custom sm:max-w-sm sm:text-left sm:text-xs">
            Vrijblijvend. We nemen persoonlijk contact met u op.
          </p>
        </div>
      </form>
    </div>
  );
};
