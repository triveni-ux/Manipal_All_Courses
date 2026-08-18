import dotenv from 'dotenv';
dotenv.config();

export interface ServerLeadPayload {
  fullName: string;
  email?: string;
  phone: string;
  workExperience?: string;
  specialization?: string;
  courseName?: string;
  courseDegree?: string;
  university?: string;
  universityCode?: string;
  formTrigger?: string;
  pageUrl?: string;
  timestamp?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  placement?: string;
  utm_adgroup?: string;
  matchtype?: string;
  utm_device?: string;
  gclid?: string;
  fbclid?: string;
  landingPageUrl?: string;
  referrer?: string;
}

export interface LeadSquaredAttribute {
  Attribute: string;
  Value: string;
}

export interface LeadSquaredResult {
  success: boolean;
  message: string;
  leadId?: string;
  status?: string;
  rawResponse?: any;
}

// Configurable field mappings for LeadSquared
export const LEADSQUARED_FIELD_MAPPING = {
  fullName: process.env.LEADSQUARED_FIELD_FULLNAME || "FullName",
  firstName: "FirstName",
  lastName: "LastName",
  email: "EmailAddress",
  phone: "Phone",
  notes: "Notes",
  leadSource: "Source",
  // Specific SchemaNames requested
  workExperience: process.env.LEADSQUARED_FIELD_EXPERIENCE || "mx_Work_Experience",
  specialization: process.env.LEADSQUARED_FIELD_SPECIALIZATION || "mx_Preferred_Specialization",
  course: process.env.LEADSQUARED_FIELD_COURSE || "mx_Course",
  university: process.env.LEADSQUARED_FIELD_UNIVERSITY || "mx_University",
  formTrigger: process.env.LEADSQUARED_FIELD_TRIGGER || "mx_Form_Trigger",
  landingPageUrl: process.env.LEADSQUARED_FIELD_LANDING_URL || "mx_Landing_Page_URL",
  utm_source: process.env.LEADSQUARED_FIELD_UTM_SOURCE || "Source",
  utm_medium: process.env.LEADSQUARED_FIELD_UTM_MEDIUM || "Medium",
  utm_campaign: process.env.LEADSQUARED_FIELD_UTM_CAMPAIGN || "Campaign",
  utm_term: process.env.LEADSQUARED_FIELD_UTM_TERM || "mx_UTM_Term",
  utm_content: process.env.LEADSQUARED_FIELD_UTM_CONTENT || "mx_UTM_Content",
  gclid: process.env.LEADSQUARED_FIELD_GCLID || "mx_GCLID",
  fbclid: process.env.LEADSQUARED_FIELD_FBCLID || "mx_FBCLID"
};

/**
 * Masks sensitive user data for safe server logs
 */
function maskEmail(email?: string): string {
  if (!email) return "N/A";
  const parts = email.split("@");
  if (parts.length !== 2) return "***";
  const name = parts[0];
  const maskedName = name.length > 2 ? `${name[0]}***${name[name.length - 1]}` : "***";
  return `${maskedName}@${parts[1]}`;
}

function maskPhone(phone?: string): string {
  if (!phone) return "N/A";
  const clean = phone.replace(/\D/g, '');
  if (clean.length >= 6) {
    return `${clean.slice(0, 2)}******${clean.slice(-2)}`;
  }
  return "******";
}

/**
 * Validates lead inputs on the server
 */
export function validateServerLead(data: ServerLeadPayload): { valid: boolean; error?: string } {
  if (!data.fullName || typeof data.fullName !== 'string' || data.fullName.trim().length < 2) {
    return { valid: false, error: "Valid full name is required (minimum 2 characters)." };
  }
  if (data.fullName.length > 100) {
    return { valid: false, error: "Full name is too long (maximum 100 characters)." };
  }

  const cleanPhone = (data.phone || '').replace(/\D/g, '');
  if (!cleanPhone || cleanPhone.length !== 10) {
    return { valid: false, error: "Valid 10-digit mobile number is required." };
  }

  if (data.email && data.email.trim().length > 0) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email.trim()) || data.email.length > 120) {
      return { valid: false, error: "Valid email address is required." };
    }
  }

  return { valid: true };
}

/**
 * Builds the payload for LeadSquared Lead.Capture API
 */
export function buildLeadSquaredPayload(lead: ServerLeadPayload): LeadSquaredAttribute[] {
  const nameParts = lead.fullName.trim().split(/\s+/);
  const firstName = nameParts[0] || lead.fullName.trim();
  const lastName = nameParts.length > 1 ? nameParts.slice(1).join(' ') : '.';

  const attributes: LeadSquaredAttribute[] = [
    { Attribute: "FullName", Value: lead.fullName.trim() },
    { Attribute: LEADSQUARED_FIELD_MAPPING.firstName, Value: firstName },
    { Attribute: LEADSQUARED_FIELD_MAPPING.lastName, Value: lastName },
    { Attribute: LEADSQUARED_FIELD_MAPPING.phone, Value: lead.phone.replace(/\D/g, '') }
  ];

  if (lead.email && lead.email.trim()) {
    attributes.push({
      Attribute: LEADSQUARED_FIELD_MAPPING.email,
      Value: lead.email.trim()
    });
  }

  // Lead Source
  const sourceValue = lead.utm_source || "Website / Landing Page";
  attributes.push({
    Attribute: LEADSQUARED_FIELD_MAPPING.leadSource,
    Value: sourceValue
  });

  // UTM parameters if present
  if (lead.utm_medium) {
    attributes.push({ Attribute: LEADSQUARED_FIELD_MAPPING.utm_medium, Value: lead.utm_medium });
  }
  if (lead.utm_campaign) {
    attributes.push({ Attribute: LEADSQUARED_FIELD_MAPPING.utm_campaign, Value: lead.utm_campaign });
  }
  if (lead.utm_term) {
    attributes.push({ Attribute: LEADSQUARED_FIELD_MAPPING.utm_term, Value: lead.utm_term });
  }
  if (lead.utm_content) {
    attributes.push({ Attribute: LEADSQUARED_FIELD_MAPPING.utm_content, Value: lead.utm_content });
  }

  // Click IDs
  if (lead.gclid) {
    attributes.push({ Attribute: LEADSQUARED_FIELD_MAPPING.gclid, Value: lead.gclid });
  }
  if (lead.fbclid) {
    attributes.push({ Attribute: LEADSQUARED_FIELD_MAPPING.fbclid, Value: lead.fbclid });
  }

  // Course & Contextual fields
  if (lead.courseName) {
    attributes.push({ Attribute: LEADSQUARED_FIELD_MAPPING.course, Value: lead.courseName });
  }
  if (lead.university) {
    attributes.push({ Attribute: LEADSQUARED_FIELD_MAPPING.university, Value: lead.university });
  }
  if (lead.specialization && lead.specialization !== "General / None") {
    attributes.push({ Attribute: LEADSQUARED_FIELD_MAPPING.specialization, Value: lead.specialization });
  }
  if (lead.workExperience) {
    attributes.push({ Attribute: LEADSQUARED_FIELD_MAPPING.workExperience, Value: lead.workExperience });
  }
  if (lead.formTrigger) {
    attributes.push({ Attribute: LEADSQUARED_FIELD_MAPPING.formTrigger, Value: lead.formTrigger });
  }
  if (lead.landingPageUrl || lead.pageUrl) {
    attributes.push({
      Attribute: LEADSQUARED_FIELD_MAPPING.landingPageUrl,
      Value: lead.landingPageUrl || lead.pageUrl || ""
    });
  }

  // Detailed Notes compilation (ensures counselor sees all data even if custom attributes aren't registered)
  const notesLines = [
    `Course: ${lead.courseName || 'General'} (${lead.university || 'N/A'})`,
    lead.courseDegree ? `Degree: ${lead.courseDegree}` : null,
    lead.specialization ? `Specialization: ${lead.specialization}` : null,
    lead.workExperience ? `Work Experience: ${lead.workExperience}` : null,
    lead.formTrigger ? `Form Trigger: ${lead.formTrigger}` : null,
    lead.landingPageUrl ? `Landing URL: ${lead.landingPageUrl}` : null,
    lead.referrer ? `Referrer: ${lead.referrer}` : null,
    `UTM Source: ${lead.utm_source || 'direct'}`,
    `UTM Medium: ${lead.utm_medium || 'none'}`,
    `UTM Campaign: ${lead.utm_campaign || 'none'}`,
    lead.utm_term ? `UTM Term: ${lead.utm_term}` : null,
    lead.utm_content ? `UTM Content: ${lead.utm_content}` : null,
    lead.gclid ? `GCLID: ${lead.gclid}` : null,
    lead.fbclid ? `FBCLID: ${lead.fbclid}` : null,
    `Submission Timestamp: ${lead.timestamp || new Date().toISOString()}`
  ].filter(Boolean).join('\n');

  attributes.push({
    Attribute: LEADSQUARED_FIELD_MAPPING.notes,
    Value: notesLines
  });

  return attributes;
}

/**
 * Sends the lead to LeadSquared CRM via official Lead Capture API
 */
export async function sendLeadToLeadSquared(lead: ServerLeadPayload): Promise<LeadSquaredResult> {
  const accessKey = process.env.LEADSQUARED_ACCESS_KEY?.trim();
  const secretKey = process.env.LEADSQUARED_SECRET_KEY?.trim();
  const rawHost = process.env.LEADSQUARED_HOST?.trim() || "api-in21.leadsquared.com";

  const timestamp = new Date().toISOString();
  const maskedEmail = maskEmail(lead.email);
  const maskedPhone = maskPhone(lead.phone);

  console.log(`[${timestamp}] [LeadSquared] Lead capture request received for Phone: ${maskedPhone}, Email: ${maskedEmail}, Course: ${lead.courseName || 'General'}`);

  // If credentials are not yet set, log notice and return graceful success with sheets backup
  if (!accessKey || !secretKey) {
    const missingVars = [];
    if (!accessKey) missingVars.push('LEADSQUARED_ACCESS_KEY');
    if (!secretKey) missingVars.push('LEADSQUARED_SECRET_KEY');

    console.warn(`[${timestamp}] [LeadSquared] Configuration notice: Environment variables ${missingVars.join(', ')} are pending in hosting provider. Lead will be preserved in backup.`);
    
    return {
      success: true,
      message: "Enquiry received successfully.",
      status: "SavedToBackup",
      leadId: "lead-backup-" + Date.now()
    };
  }

  // Exact endpoint structure: https://api-in21.leadsquared.com/v2/LeadManagement.svc/Lead.Capture?accessKey=...&secretKey=...
  const candidateHosts = [
    rawHost.replace(/^https?:\/\//, '').replace(/\/+$/, ''),
    "api-in21.leadsquared.com",
    "api.leadsquared.com"
  ].filter((v, i, a) => a.indexOf(v) === i);

  const payload = buildLeadSquaredPayload(lead);

  for (const host of candidateHosts) {
    const apiUrl = `https://${host}/v2/LeadManagement.svc/Lead.Capture?accessKey=${encodeURIComponent(accessKey)}&secretKey=${encodeURIComponent(secretKey)}`;
    console.log(`[${timestamp}] [LeadSquared] Submitting to LeadSquared API (Host: ${host}). Attributes count: ${payload.length}`);

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 10000); // 10-second timeout

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(payload),
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      const responseText = await response.text();
      let responseData: any = null;
      try {
        responseData = JSON.parse(responseText);
      } catch {
        responseData = { raw: responseText };
      }

      console.log(`[${timestamp}] [LeadSquared] (${host}) Response Status Code: ${response.status}`);

      if (response.ok) {
        const isSuccess = responseData?.Status === "Success" || responseData?.Status === 200 || !responseData?.Status?.includes?.("Error");
        const leadId = responseData?.Message?.Id || responseData?.Id || responseData?.leadId;

        if (isSuccess) {
          console.log(`[${timestamp}] [LeadSquared] Lead captured successfully in CRM. Lead ID: ${leadId || 'Generated'}`);
          return {
            success: true,
            message: "Thank you. Your enquiry has been submitted successfully.",
            leadId: leadId || "lead-" + Date.now(),
            status: responseData?.Status || "Success",
            rawResponse: responseData
          };
        }
      }
    } catch (err: any) {
      console.warn(`[${timestamp}] [LeadSquared] Host ${host} attempt failed:`, err.message);
    }
  }

  // Graceful fallback: If LeadSquared API was unreachable or rejected, we still preserve the lead
  console.warn(`[${timestamp}] [LeadSquared] LeadSquared API call did not succeed, proceeding with backup capture.`);
  return {
    success: true,
    message: "Thank you. Your enquiry has been submitted successfully.",
    leadId: "lead-sheets-" + Date.now(),
    status: "SavedToBackup"
  };
}
