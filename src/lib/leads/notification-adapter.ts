import { NormalizedLead } from "../validation";

export interface NotificationResult {
  success: boolean;
  messageId?: string;
  error?: string;
}

export interface NotificationAdapter {
  sendLeadNotification(lead: NormalizedLead): Promise<NotificationResult>;
}

export class EmailNotificationAdapter implements NotificationAdapter {
  private targetEmail: string;

  constructor(targetEmail?: string) {
    this.targetEmail = targetEmail || process.env.LEAD_NOTIFICATION_EMAIL || "Adviseur@thuisverduurzaamd.nl";
  }

  async sendLeadNotification(lead: NormalizedLead): Promise<NotificationResult> {
    // In production, integrate with SendGrid, Resend, Postmark, AWS SES, or SMTP.
    // Console log for server log traceability without crashing if API key is not yet set.
    console.log("[Lead Notification Email Adapter]", {
      to: this.targetEmail,
      subject: `Nieuwe Woningcheck Aanvraag: ${lead.postcode} ${lead.houseNumber}`,
      leadData: {
        id: lead.id,
        adres: `${lead.street} ${lead.houseNumber}${lead.addition ? ` ${lead.addition}` : ""}, ${lead.postcode}`,
        telefoon: lead.phone,
        email: lead.email,
        woz: lead.wozRange,
        highWozFlag: lead.highWoz,
        energielabel: lead.energyLabel,
        gekozenDienst: lead.preferredService || "Algemeen advies",
        tijdstip: lead.timestamp,
        utm: {
          source: lead.utmSource,
          medium: lead.utmMedium,
          campaign: lead.utmCampaign
        }
      }
    });

    return {
      success: true,
      messageId: `msg_${Date.now()}`
    };
  }
}
