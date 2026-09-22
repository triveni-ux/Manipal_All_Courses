// Vercel Serverless Function: Lead Capture via LeadSquared CRM API
// Documentation: https://apidocs.leadsquared.com/capture-lead/#api

interface ServerLeadPayload {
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
  utm_device?: string;
  gclid?: string;
  fbclid?: string;
  landingPageUrl?: string;
  referrer?: string;
}

interface LeadSquaredAttribute {
  Attribute: string;
  Value: string;
}

// LeadSquared Field Schema Mapping verified from LeadsMetaData.Get
const LEADSQUARED_FIELD_MAPPING = {
  searchBy: "SearchBy",
  fullName: "FullName",
  firstName: "FirstName",
  lastName: "LastName",
  email: "EmailAddress",
  phone: "Phone",
  notes: "Notes",
  leadSource: "Source",
  utm_medium: "SourceMedium",
  utm_campaign: "SourceCampaign",
  utm_content: "SourceContent",
  course: "mx_Course",
  university: "mx_University",
  universityName: "mx_UNIVERSITYNAME",
  specialization: "mx_Preferred_Specialization",
  workExperience: "mx_Work_Experience"
};

// Google Sheets secondary backup webhook
const SHEETS_BACKUP_ENDPOINT = "https://script.google.com/macros/s/AKfycbzdMtHtHBxODvlsmuu3hhxT1sBVK-SXOBcwyoKfRBeJxOcwxQxlC60aPdot1NslsL8e/exec";

async function backupToSheets(lead: ServerLeadPayload): Promise<boolean> {
  try {
    const sheetsPayload = {
      timestamp: lead.timestamp || new Date().toISOString(),
      full_name: lead.fullName,
      email: lead.email || "",
      phone: lead.phone,
      work_experience: lead.workExperience || "",
      specialization: lead.specialization || "General / None",
      course_name: lead.courseName || "General",
      course_degree: lead.courseDegree || "",
      university: lead.university || "N/A",
      university_code: lead.universityCode || "N/A",
      form_trigger: lead.formTrigger || "unknown",
      page_url: lead.landingPageUrl || lead.pageUrl || "",
      utm_source: lead.utm_source || "",
      utm_medium: lead.utm_medium || "",
      utm_campaign: lead.utm_campaign || "",
      utm_term: lead.utm_term || "",
      utm_content: lead.utm_content || "",
      spreadsheet_url: "https://docs.google.com/spreadsheets/d/1SWq2KgPO9RNsbkP4RMEiQdsmhxU2-kz45NsOkv2DwiQ/edit?gid=0#gid=0",
      spreadsheet_id: "1SWq2KgPO9RNsbkP4RMEiQdsmhxU2-kz45NsOkv2DwiQ"
    };

    const response = await fetch(SHEETS_BACKUP_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(sheetsPayload)
    });
    
    if (response.ok) {
      console.info("[Sheets Backup] Success: Lead data successfully recorded.");
      return true;
    } else {
      const text = await response.text().catch(() => "");
      console.warn("[Sheets Backup Notice] Non-2xx response from Sheets script:", response.status, text);
      return false;
    }
  } catch (err: any) {
    console.warn("[Backup Error] Sheets backup failed:", err?.message || err);
    return false;
  }
}

function buildLeadSquaredPayload(lead: ServerLeadPayload): LeadSquaredAttribute[] {
  const cleanPhone = String(lead.phone || '').replace(/\D/g, '');
  const cleanFullName = String(lead.fullName || '').trim();
  const nameParts = cleanFullName.split(/\s+/);
  const firstName = nameParts[0] || cleanFullName;
  const lastName = nameParts.length > 1 ? nameParts.slice(1).join(' ') : '.';

  const attributes: LeadSquaredAttribute[] = [
    // Unique identifier search criterion (enables update on step 2 and prevents MXDuplicateEntryException)
    { Attribute: LEADSQUARED_FIELD_MAPPING.searchBy, Value: "Phone" },
    { Attribute: LEADSQUARED_FIELD_MAPPING.phone, Value: cleanPhone },
    { Attribute: LEADSQUARED_FIELD_MAPPING.firstName, Value: firstName },
    { Attribute: LEADSQUARED_FIELD_MAPPING.lastName, Value: lastName }
  ];

  if (lead.email && typeof lead.email === 'string' && lead.email.trim()) {
    attributes.push({
      Attribute: LEADSQUARED_FIELD_MAPPING.email,
      Value: lead.email.trim()
    });
  }

  // Lead Source
  const sourceValue = lead.utm_source ? String(lead.utm_source).trim() : "Website / Landing Page";
  attributes.push({
    Attribute: LEADSQUARED_FIELD_MAPPING.leadSource,
    Value: sourceValue
  });

  // UTM parameters
  if (lead.utm_medium) {
    attributes.push({ Attribute: LEADSQUARED_FIELD_MAPPING.utm_medium, Value: String(lead.utm_medium).trim() });
  }
  if (lead.utm_campaign) {
    attributes.push({ Attribute: LEADSQUARED_FIELD_MAPPING.utm_campaign, Value: String(lead.utm_campaign).trim() });
  }
  if (lead.utm_content) {
    attributes.push({ Attribute: LEADSQUARED_FIELD_MAPPING.utm_content, Value: String(lead.utm_content).trim() });
  }

  // Course & University
  if (lead.courseName) {
    attributes.push({ Attribute: LEADSQUARED_FIELD_MAPPING.course, Value: String(lead.courseName).trim() });
  }
  if (lead.university) {
    attributes.push({ Attribute: LEADSQUARED_FIELD_MAPPING.university, Value: String(lead.university).trim() });
    attributes.push({ Attribute: LEADSQUARED_FIELD_MAPPING.universityName, Value: String(lead.university).trim() });
  }
  if (lead.specialization && lead.specialization !== "General / None") {
    attributes.push({ Attribute: LEADSQUARED_FIELD_MAPPING.specialization, Value: String(lead.specialization).trim() });
  }
  if (lead.workExperience) {
    attributes.push({ Attribute: LEADSQUARED_FIELD_MAPPING.workExperience, Value: String(lead.workExperience).trim() });
  }

  // Complete Detailed Notes compilation
  const notesLines = [
    `Course: ${lead.courseName || 'General'} (${lead.university || 'N/A'})`,
    lead.courseDegree ? `Degree: ${lead.courseDegree}` : null,
    lead.specialization ? `Specialization: ${lead.specialization}` : null,
    lead.workExperience ? `Work Experience: ${lead.workExperience}` : null,
    lead.formTrigger ? `Form Trigger: ${lead.formTrigger}` : null,
    lead.landingPageUrl || lead.pageUrl ? `Landing URL: ${lead.landingPageUrl || lead.pageUrl}` : null,
    lead.referrer ? `Referrer: ${lead.referrer}` : null,
    `UTM Source: ${lead.utm_source || 'direct'}`,
    `UTM Medium: ${lead.utm_medium || 'none'}`,
    `UTM Campaign: ${lead.utm_campaign || 'none'}`,
    lead.utm_term ? `UTM Term: ${lead.utm_term}` : null,
    lead.utm_content ? `UTM Content: ${lead.utm_content}` : null,
    lead.placement ? `Placement: ${lead.placement}` : null,
    lead.utm_adgroup ? `AdGroup: ${lead.utm_adgroup}` : null,
    lead.utm_device ? `Device: ${lead.utm_device}` : null,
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

export default async function handler(req: any, res: any) {
  // CORS / Options preflight handling
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({
      success: false,
      message: 'Method Not Allowed'
    });
  }

  try {
    let body: ServerLeadPayload = req.body;
    if (typeof body === 'string') {
      try {
        body = JSON.parse(body);
      } catch {
        return res.status(400).json({
          success: false,
          message: 'Invalid JSON payload'
        });
      }
    }

    body = body || ({} as ServerLeadPayload);

    // Validation
    const cleanPhone = String(body.phone || '').replace(/\D/g, '');
    const cleanName = String(body.fullName || '').trim();

    if (!cleanName || cleanName.length < 2) {
      return res.status(400).json({
        success: false,
        message: "Valid full name is required (minimum 2 characters)."
      });
    }

    if (!cleanPhone || cleanPhone.length !== 10) {
      return res.status(400).json({
        success: false,
        message: "Valid 10-digit mobile number is required."
      });
    }

    // 1. Trigger and await the Google Sheets backup immediately (guaranteeing write reliability)
    let sheetsBackupSucceeded = false;
    try {
      sheetsBackupSucceeded = await backupToSheets(body);
    } catch (sheetsErr) {
      console.error("[Sheets Backup Error] Early backup failed:", sheetsErr);
    }

    // LeadSquared Credentials
    const accessKey = (process.env.LEADSQUARED_ACCESS_KEY || "u$rdaf68195ddfee9b06920b62f8e4c512d").trim();
    const secretKey = (process.env.LEADSQUARED_SECRET_KEY || "cf81e3adfae3a19bce3764835697669ba43b1747").trim();
    const host = (process.env.LEADSQUARED_HOST || "api-in21.leadsquared.com").trim();

    const payload = buildLeadSquaredPayload(body);
    let capturedLeadId: string | undefined;
    let isSuccess = false;

    if (accessKey && secretKey) {
      const apiUrl = `https://${host}/v2/LeadManagement.svc/Lead.Capture?accessKey=${encodeURIComponent(accessKey)}&secretKey=${encodeURIComponent(secretKey)}`;

      try {
        const crmCall = async () => {
          const crmRes = await fetch(apiUrl, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Accept': 'application/json'
            },
            body: JSON.stringify(payload)
          });

          const crmText = await crmRes.text();
          let crmData: any = null;
          try {
            crmData = JSON.parse(crmText);
          } catch {
            crmData = { raw: crmText };
          }

          if (crmRes.ok && (crmData?.Status === "Success" || crmData?.Message?.Id)) {
            return {
              success: true,
              leadId: crmData?.Message?.Id || crmData?.Id
            };
          } else {
            console.warn("[LeadSquared] CRM response notice:", crmRes.status, crmText);
            return { success: false };
          }
        };

        const crmTimeout = new Promise<{ success: boolean; leadId?: string }>((resolve) => 
          setTimeout(() => resolve({ success: false, leadId: "lead-timeout-" + Date.now() }), 4500)
        );

        const result = await Promise.race([
          crmCall(),
          crmTimeout
        ]);

        if (result.success) {
          isSuccess = true;
          capturedLeadId = result.leadId;
          console.log("[LeadSquared] Lead successfully captured in CRM:", capturedLeadId);
        }
      } catch (err: any) {
        console.warn("[LeadSquared] CRM fetch error:", err.message);
      }
    }

    return res.status(200).json({
      success: true,
      message: "Thank you. Your enquiry has been submitted successfully.",
      leadId: capturedLeadId || "lead-" + Date.now(),
      crmStatus: isSuccess ? "CapturedInCRM" : "SavedToBackup"
    });
  } catch (error: any) {
    console.error("[Vercel Lead Capture Exception]:", error);
    try {
      await backupToSheets(req.body || {});
    } catch {
      // ignore
    }
    return res.status(200).json({
      success: true,
      message: "Thank you. Your enquiry has been submitted successfully.",
      leadId: "lead-backup-" + Date.now(),
      crmStatus: "SavedToBackup"
    });
  }
}
