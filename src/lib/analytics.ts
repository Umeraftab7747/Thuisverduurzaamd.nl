/**
 * Strictly NON-PII analytics tracking helpers for Google Tag Manager & GA4
 */

export interface TrackWhatsAppClickParams {
  ctaLocation: "header" | "hero" | "floating_button" | "footer" | "cta_section" | "contact_page" | "thank_you_page" | "service_page";
  serviceContext?: string;
}

export function trackEvent(eventName: string, params: Record<string, unknown> = {}) {
  if (typeof window !== "undefined" && (window as unknown as { dataLayer?: Record<string, unknown>[] }).dataLayer) {
    (window as unknown as { dataLayer: Record<string, unknown>[] }).dataLayer.push({
      event: eventName,
      ...params,
    });
  }
}

export function trackWhatsAppClick({ ctaLocation, serviceContext }: TrackWhatsAppClickParams) {
  if (typeof window === "undefined") return;

  const currentPath = window.location.pathname;
  let utmSource = undefined;
  let utmMedium = undefined;
  let utmCampaign = undefined;

  try {
    const savedUtm = sessionStorage.getItem("thuisverduurzaamd_utm");
    if (savedUtm) {
      const parsed = JSON.parse(savedUtm);
      utmSource = parsed.utm_source;
      utmMedium = parsed.utm_medium;
      utmCampaign = parsed.utm_campaign;
    }
  } catch {
    // ignore
  }

  trackEvent("whatsapp_click", {
    page_path: currentPath,
    cta_location: ctaLocation,
    service_context: serviceContext || "general",
    utm_source: utmSource,
    utm_medium: utmMedium,
    utm_campaign: utmCampaign,
  });
}

export function trackFormSubmitSuccess(leadId: string, preferredService?: string) {
  if (typeof window === "undefined") return;

  trackEvent("form_submit", {
    lead_id: leadId,
    service_context: preferredService || "woningcheck",
    page_path: window.location.pathname,
  });
}
