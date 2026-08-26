import { NormalizedLead } from "../validation";

export interface CRMResult {
  success: boolean;
  contactId?: string;
  dealId?: string;
  error?: string;
}

export interface CRMAdapter {
  createOrUpdateLead(lead: NormalizedLead): Promise<CRMResult>;
}

export class DefaultCRMAdapter implements CRMAdapter {
  async createOrUpdateLead(lead: NormalizedLead): Promise<CRMResult> {
    // Modular adapter ready for HubSpot / GoHighLevel / Pipedrive webhook
    console.log("[CRM Adapter] Staging lead object for CRM dispatch:", {
      id: lead.id,
      highWoz: lead.highWoz,
      postcode: lead.postcode
    });
    return {
      success: true,
      contactId: `crm_${Date.now()}`
    };
  }
}
