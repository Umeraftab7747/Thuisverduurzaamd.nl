import { z } from "zod";

// Standard Dutch Postcode regex: 4 digits + space + 2 letters (ignoring SS/SD/SA history optionally, clean 4 digits + 2 uppercase letters)
const dutchPostcodeRegex = /^[1-9][0-9]{3}\s?[a-zA-Z]{2}$/;
// Dutch phone regex: supports 06..., +31..., 0031..., standard landlines & mobile
const dutchPhoneRegex = /^(\+31|0031|0)[1-9][0-9\s-]{7,11}$/;

export const leadFormSchema = z.object({
  wozRange: z.enum([
    "Tot €300.000",
    "€300.000 – €400.000",
    "€400.000 – €500.000",
    "€500.000 – €595.000",
    "Meer dan €595.000",
    "Weet ik niet"
  ], {
    message: "Selecteer de geschatte WOZ-waarde van uw woning.",
  }),
  energyLabel: z.enum(["A", "B", "C", "D", "E", "F", "G", "Weet ik niet"], {
    message: "Selecteer uw huidige energielabel.",
  }),
  postcode: z.string().trim().regex(dutchPostcodeRegex, {
    message: "Vul een geldige Nederlandse postcode in (bijv. 1234 AB)."
  }),
  street: z.string().trim().min(2, {
    message: "Vul uw straatnaam in."
  }),
  houseNumber: z.string().trim().min(1, {
    message: "Vul uw huisnummer in."
  }),
  addition: z.string().trim().optional(),
  phone: z.string().trim().regex(dutchPhoneRegex, {
    message: "Vul een geldig Nederlands telefoonnummer in (bijv. 06 12345678)."
  }),
  email: z.string().trim().email({
    message: "Vul een geldig e-mailadres in."
  }),
  preferredService: z.string().optional(),
  consent: z.boolean().refine(val => val === true, {
    message: "U dient akkoord te gaan met het privacybeleid om uw aanvraag te versturen."
  }),
  // Honeypot field for anti-spam protection (should be left empty by legitimate users)
  website_hp: z.string().max(0, { message: "Spam gedetecteerd." }).optional(),
  // Attribution & context fields
  landingPage: z.string().optional(),
  utmSource: z.string().optional(),
  utmMedium: z.string().optional(),
  utmCampaign: z.string().optional(),
  utmTerm: z.string().optional(),
  utmContent: z.string().optional(),
});

export type LeadFormData = z.infer<typeof leadFormSchema>;

export interface NormalizedLead {
  id: string;
  wozRange: string;
  highWoz: boolean;
  energyLabel: string;
  postcode: string;
  street: string;
  houseNumber: string;
  addition?: string;
  phone: string;
  email: string;
  preferredService?: string;
  consent: boolean;
  landingPage?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmContent?: string;
  utmTerm?: string;
  timestamp: string;
  ipHash?: string;
}
