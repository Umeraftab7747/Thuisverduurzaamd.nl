import { LeadFormData, NormalizedLead } from "../validation";
import { EmailNotificationAdapter, NotificationAdapter } from "./notification-adapter";
import { CRMAdapter, DefaultCRMAdapter } from "./crm-adapter";

export class LeadService {
  private notificationAdapter: NotificationAdapter;
  private crmAdapter: CRMAdapter;

  constructor(
    notificationAdapter: NotificationAdapter = new EmailNotificationAdapter(),
    crmAdapter: CRMAdapter = new DefaultCRMAdapter()
  ) {
    this.notificationAdapter = notificationAdapter;
    this.crmAdapter = crmAdapter;
  }

  public normalize(formData: LeadFormData, ipHash?: string): NormalizedLead {
    // Internal ICP identification: flag WOZ > 595,000 without rejecting
    const isHighWoz = formData.wozRange === "Meer dan €595.000";

    return {
      id: `lead_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`,
      wozRange: formData.wozRange,
      highWoz: isHighWoz,
      energyLabel: formData.energyLabel,
      postcode: formData.postcode.toUpperCase().replace(/\s+/g, " "),
      street: formData.street,
      houseNumber: formData.houseNumber,
      addition: formData.addition,
      phone: formData.phone,
      email: formData.email.toLowerCase(),
      preferredService: formData.preferredService,
      consent: formData.consent,
      landingPage: formData.landingPage,
      utmSource: formData.utmSource,
      utmMedium: formData.utmMedium,
      utmCampaign: formData.utmCampaign,
      utmContent: formData.utmContent,
      utmTerm: formData.utmTerm,
      timestamp: new Date().toISOString(),
      ipHash,
    };
  }

  public async processLead(lead: NormalizedLead): Promise<{ success: boolean; leadId: string }> {
    try {
      // 1. Send notification (e.g. email)
      await this.notificationAdapter.sendLeadNotification(lead);

      // 2. Dispatch to CRM if active
      await this.crmAdapter.createOrUpdateLead(lead);

      return {
        success: true,
        leadId: lead.id,
      };
    } catch (error) {
      console.error("[LeadService Error] Failed to process lead:", error);
      throw new Error("Er is een fout opgetreden bij het verwerken van uw aanvraag.");
    }
  }
}

export const leadService = new LeadService();
