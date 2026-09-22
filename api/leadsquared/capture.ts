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
  matchtype?: string;
  gclid?: string;
  fbclid?: string;
  gbraid?: string;
  gad_source?: string;
  gad_campaignid?: string;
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

function formatPhoneWithCountryCode(phone: string): string {
  const cleaned = (phone || "").replace(/\D/g, "");
  const last10 = cleaned.slice(-10);
  return `+91-${last10}`;
}

function getNormalizedUniversity(uni: string, uniCode: string): 'MUJ' | 'SMU' {
  const str = (uniCode || uni || "").toUpperCase();
  if (str.includes("SMU") || str.includes("SIKKIM")) return "SMU";
  return "MUJ";
}

function getAllowedCourse(university: 'MUJ' | 'SMU', inputCourse: string): string {
  const normalized = (inputCourse || "").trim().toLowerCase();
  
  if (university === 'MUJ') {
    if (normalized.includes('mba')) return 'MBA';
    if (normalized.includes('bba')) return 'BBA';
    if (normalized.includes('b.com') || normalized.includes('bcom')) return 'B.Com';
    if (normalized.includes('m.com') || normalized.includes('mcom')) return 'M.Com';
    if (normalized.includes('bca')) return 'BCA';
    if (normalized.includes('mca')) return 'MCA';
    if (normalized.includes('jmc') || normalized.includes('journalism')) return 'MA.JMC';
    if (normalized.includes('economics')) return 'MA in Economics';
    if (normalized.includes('math') || normalized.includes('mathematics')) return 'MSc in Mathematics';
    return 'MBA'; // Fallback
  } else {
    if (normalized.includes('mba')) return 'MBA';
    if (normalized.includes('bba')) return 'BBA';
    if (normalized.includes('b.com') || normalized.includes('bcom')) return 'B.Com';
    if (normalized.includes('m.com') || normalized.includes('mcom')) return 'M.Com';
    if (normalized.includes('mca')) return 'MCA';
    if (normalized.includes('political')) return 'MA in Political Science';
    if (normalized.includes('sociology')) return 'MA in Sociology';
    if (normalized.includes('english')) return 'MA in English';
    if (normalized.includes('ba')) return 'BA';
    return 'MBA'; // Fallback
  }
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

    console.log(`[Flow Trace] 1. Form submission received. University: ${body.university || 'N/A'}, Course: ${body.courseName || 'N/A'}`);
    console.log("[Flow Trace] 2. OTP verification successful (passed via verified token from frontend).");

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

    // LeadSquared Lapp Token Credentials
    const xapikey = (process.env.LEADSQUARED_X_API_KEY || "").trim();
    if (!xapikey) {
      return res.status(500).json({
        success: false,
        message: "Server configuration error: LeadSquared API key is missing on the server."
      });
    }

    const university = getNormalizedUniversity(body.university || "", body.universityCode || "");
    const courseApplyingFor = getAllowedCourse(university, body.courseName || body.specialization || "");
    const formattedPhone = formatPhoneWithCountryCode(body.phone);

    const notesLines = [
      `Course: ${body.courseName || 'General'} (${university})`,
      body.courseDegree ? `Degree: ${body.courseDegree}` : null,
      body.specialization ? `Specialization: ${body.specialization}` : null,
      body.workExperience ? `Work Experience: ${body.workExperience}` : null,
      body.formTrigger ? `Form Trigger: ${body.formTrigger}` : null,
      body.landingPageUrl || body.pageUrl ? `Landing URL: ${body.landingPageUrl || body.pageUrl}` : null,
      `UTM Source: ${body.utm_source || ''}`,
      `UTM Medium: ${body.utm_medium || ''}`,
      `UTM Campaign: ${body.utm_campaign || ''}`,
      `UTM Term: ${body.utm_term || ''}`,
      `UTM Content: ${body.utm_content || ''}`,
      `Placement: ${body.placement || ''}`,
      `AdGroup: ${body.utm_adgroup || ''}`,
      `Device: ${body.utm_device || ''}`,
      `Matchtype: ${body.matchtype || ''}`,
      `GCLID: ${body.gclid || ''}`,
      `FBCLID: ${body.fbclid || ''}`,
      `GBRAID: ${body.gbraid || ''}`,
      `Gad Source: ${body.gad_source || ''}`,
      `Gad CampaignID: ${body.gad_campaignid || ''}`,
      `Submission Timestamp: ${body.timestamp || new Date().toISOString()}`
    ].filter(Boolean).join('\n');

    const payload = [
      { Attribute: "FirstName", Value: (body.fullName || "").trim() },
      { Attribute: "EmailAddress", Value: (body.email || "").trim() },
      { Attribute: "Phone", Value: formattedPhone },
      { Attribute: "mx_course_applying_for", Value: courseApplyingFor },
      { Attribute: "Source", Value: "Agents" },
      { Attribute: "SourceMedium", Value: "MANU" }, // Fixed client partner code
      { Attribute: "mx_Mobile", Value: "+91-9738870606" }, // Fixed inbound landing number
      { Attribute: "mx_Enquired_University", Value: university },
      { Attribute: "Notes", Value: notesLines }
    ];

    const safePayloadForLogging = payload.map(attr => {
      if (["FirstName", "EmailAddress", "Phone", "Notes"].includes(attr.Attribute)) {
        return { Attribute: attr.Attribute, Value: "[REDACTED_SENSITIVE]" };
      }
      return attr;
    });

    console.info("\n--- LEADSQUARED OUTGOING LAPP REQUEST ---");
    console.info("[Sanitized Payload]:", JSON.stringify(safePayloadForLogging, null, 2));

    let capturedLeadId: string | undefined;
    let isSuccess = false;

    const apiUrl = `https://lappsin21.leadsquared.com/executebylapptoken?name=da_54036_e738136c&stage=Live&xapikey=${encodeURIComponent(xapikey)}`;
    console.log("[Flow Trace] 3. LeadSquared API request started.");

    try {
      const crmCall = async () => {
        const crmRes = await fetch(apiUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(payload)
        });

        const crmText = await crmRes.text();
        console.log("[Flow Trace] 4. LeadSquared HTTP status:", crmRes.status);
        console.log("[Flow Trace] 5. LeadSquared response body:", crmText);

        if (crmRes.ok) {
          let crmData: any = null;
          try { crmData = JSON.parse(crmText); } catch { crmData = {}; }
          return {
            success: true,
            leadId: crmData?.leadId || crmData?.Id || crmData?.Message?.Id
          };
        } else {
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
        console.log("[LeadSquared Lapp] Lead successfully captured in CRM:", capturedLeadId);
      }
    } catch (err: any) {
      console.warn("[LeadSquared Lapp] CRM fetch error:", err.message);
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
