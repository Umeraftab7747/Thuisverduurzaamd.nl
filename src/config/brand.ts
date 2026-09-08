/**
 * Thuis Verduurzaamd — client brand tokens
 * Source: client brand manual (see DESIGN_SYSTEM.md § Client Brand Guide)
 * Logo assets: public/branding/ (from public/Branding Logo/)
 * All UI must use these tokens — never raw hex in components.
 */

export const brandColors = {
  /** Primary — client brand manual */
  evergreen: "#0C3321",
  turfGreen: "#0A713C",
  canaryYellow: "#EAF960",

  /** Secondary */
  carbonBlack: "#1A1A1A",
  brightSnow: "#F9F9F7",

  /** Derived (tints / interaction — do not replace primary values) */
  turfGreenHover: "#085A30",
  evergreenLight: "#0F4029",
  canaryYellowSubtle: "#F5FBC4",
  surface: "#F0F0EE",
  surfaceCard: "#FFFFFF",
  muted: "#5C5C58",
  mutedAlt: "#6B6B66",
  border: "#E5E5E1",
  borderDark: "#0C3321",
  borderMuted: "#DADAD6",
  linkDecoration: "#9CA89F",

  /** External / semantic only */
  whatsapp: "#25D366",

  /** House diagram illustration tints (derived — not logo colors) */
  diagramGroundLine: "#CBD5E1",
  diagramInteriorLine: "#E2E8E3",
  diagramZoneSpouw: "#F1F5F9",
  diagramZoneGevel: "#F8FAFC",
  diagramZoneGlass: "#BAE6FD",
  diagramGlassAccent: "#0284C7",
  diagramZoneFloor: "#CBD5E1",
  diagramLabelMuted: "#64748B",
  diagramLabelSlate: "#475569",
  diagramLabelDark: "#334155",
} as const;

/** Client typography — Poppins for the full site (headings + body) */
export const brandTypography = {
  display: {
    family: "Poppins",
    variable: "--font-display",
    weights: [600, 700] as const,
  },
  body: {
    family: "Poppins",
    variable: "--font-sans",
    weights: [400, 500, 600, 700] as const,
  },
  scale: {
    utility: { size: "0.75rem", lineHeight: "1rem" },
    small: { size: "0.875rem", lineHeight: "1.25rem" },
    body: { size: "1rem", lineHeight: "1.5rem" },
    bodyLg: { size: "1.125rem", lineHeight: "1.75rem" },
    h6: { size: "1.25rem", lineHeight: "1.75rem" },
    h5: { size: "1.5rem", lineHeight: "2rem" },
    h4: { size: "1.875rem", lineHeight: "2.375rem" },
    h3: { size: "2.25rem", lineHeight: "2.75rem" },
    h2: { size: "3rem", lineHeight: "3.25rem" },
    h1: { size: "3.75rem", lineHeight: "4rem" },
  },
} as const;

/** Semantic aliases used in CSS utility classes */
export const brandAliases = {
  forest: brandColors.evergreen,
  green: brandColors.turfGreen,
  lime: brandColors.canaryYellow,
  cream: brandColors.brightSnow,
  ink: brandColors.carbonBlack,
} as const;
