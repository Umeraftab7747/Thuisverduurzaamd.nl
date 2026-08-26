import { NextRequest, NextResponse } from "next/server";
import { leadFormSchema } from "@/lib/validation";
import { leadService } from "@/lib/leads/service";
import { checkRateLimit } from "@/lib/rate-limit";

export async function POST(request: NextRequest) {
  try {
    const ip = request.headers.get("x-forwarded-for") || request.headers.get("x-real-ip") || "127.0.0.1";
    
    // Rate limit check
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: "Te veel verzoeken. Probeer het over een minuut nogmaals." },
        { status: 429 }
      );
    }

    const body = await request.json();

    // Honeypot spam trap
    if (body.website_hp && body.website_hp.length > 0) {
      // Silently accept spam bot without executing or failing noisy
      return NextResponse.json({ success: true, leadId: "spam_filtered" }, { status: 200 });
    }

    // Zod schema server validation
    const validationResult = leadFormSchema.safeParse(body);
    if (!validationResult.success) {
      const formattedErrors = validationResult.error.flatten().fieldErrors;
      return NextResponse.json(
        {
          error: "Validatie mislukt. Controleer de ingevoerde gegevens.",
          fieldErrors: formattedErrors
        },
        { status: 400 }
      );
    }

    // Normalize and process lead
    const normalized = leadService.normalize(validationResult.data, ip);
    const result = await leadService.processLead(normalized);

    return NextResponse.json({
      success: true,
      leadId: result.leadId,
      message: "Aanvraag succesvol ontvangen."
    });
  } catch (error) {
    console.error("[API /api/leads Error]:", error);
    return NextResponse.json(
      { error: "Er is een technische fout opgetreden bij het verwerken van uw aanvraag." },
      { status: 500 }
    );
  }
}
