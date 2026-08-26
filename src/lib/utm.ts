export interface UTMParams {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
}

const STORAGE_KEY = "thuisverduurzaamd_utm";

export function captureUTMParams(): UTMParams {
  if (typeof window === "undefined") return {};

  try {
    const searchParams = new URLSearchParams(window.location.search);
    const utmKeys: (keyof UTMParams)[] = [
      "utm_source",
      "utm_medium",
      "utm_campaign",
      "utm_term",
      "utm_content",
    ];

    const foundUTMs: UTMParams = {};
    let hasNewUTM = false;

    utmKeys.forEach((key) => {
      const val = searchParams.get(key);
      if (val) {
        foundUTMs[key] = val;
        hasNewUTM = true;
      }
    });

    if (hasNewUTM) {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(foundUTMs));
      return foundUTMs;
    }

    const saved = sessionStorage.getItem(STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (e) {
    console.warn("Could not access sessionStorage for UTM parameters", e);
  }

  return {};
}
