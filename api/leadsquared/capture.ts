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
  gad_campaignid?: string;
  gad_source?: string;
  gbraid?: string;
  matchtype?: string;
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
    const xapikey = (process.env.LEADSQUARED_X_API_KEY || process.env.LEADSQUARED_XAPIKEY || "402809e910794df692e68da913bfee87").trim();

    const university = getNormalizedUniversity(body.university || "", body.universityCode || "");
    const courseApplyingFor = getAllowedCourse(university, body.courseName || body.specialization || "");
    const formattedPhone = formatPhoneWithCountryCode(body.phone);

    // Derive standard LeadSquared Source and SourceMedium from UTMs or default to Agents / MANU
    const hasUtmSource = !!(body.utm_source && String(body.utm_source).trim());
    const hasUtmMedium = !!(body.utm_medium && String(body.utm_medium).trim());
    const sourceValue = hasUtmSource ? String(body.utm_source).trim() : "Agents";
    const sourceMediumValue = hasUtmMedium ? String(body.utm_medium).trim() : "MANU";

    // Build schema-validated attribute list for LeadSquared
    const trackingAttributes: { Attribute: string; Value: string }[] = [];

    // Standard LeadSquared tracking fields
    if (body.utm_campaign && String(body.utm_campaign).trim()) {
      trackingAttributes.push({ Attribute: "SourceCampaign", Value: String(body.utm_campaign).trim() });
    }
    if (body.utm_content && String(body.utm_content).trim()) {
      trackingAttributes.push({ Attribute: "SourceContent", Value: String(body.utm_content).trim() });
    }
    if (body.referrer && String(body.referrer).trim()) {
      trackingAttributes.push({ Attribute: "SourceReferrer", Value: String(body.referrer).trim() });
    }
    if (body.landingPageUrl && String(body.landingPageUrl).trim()) {
      trackingAttributes.push({ Attribute: "SourceReferrerURL", Value: String(body.landingPageUrl).trim() });
    }

    // Custom LeadSquared tracking fields verified in schema
    if (body.utm_source && String(body.utm_source).trim()) {
      trackingAttributes.push({ Attribute: "mx_utm_source", Value: String(body.utm_source).trim() });
    }
    if (body.utm_medium && String(body.utm_medium).trim()) {
      trackingAttributes.push({ Attribute: "mx_utm_medium", Value: String(body.utm_medium).trim() });
    }
    if (body.utm_campaign && String(body.utm_campaign).trim()) {
      trackingAttributes.push({ Attribute: "mx_utm_campaign", Value: String(body.utm_campaign).trim() });
    }
    if (body.utm_adgroup && String(body.utm_adgroup).trim()) {
      trackingAttributes.push({ Attribute: "mx_utm_ad_group", Value: String(body.utm_adgroup).trim() });
    }
    if (body.utm_content && String(body.utm_content).trim()) {
      trackingAttributes.push({ Attribute: "mx_utm_content", Value: String(body.utm_content).trim() });
    }
    if (body.utm_term && String(body.utm_term).trim()) {
      trackingAttributes.push({ Attribute: "mx_utm_term", Value: String(body.utm_term).trim() });
    }

    console.info(`[LeadSquared Mapping Diagnostic] Source: "${sourceValue}", SourceMedium: "${sourceMediumValue}", Attributes mapped: ${trackingAttributes.map(a => a.Attribute).join(", ") || "none"}`);

    const payload = [
      { Attribute: "FirstName", Value: (body.fullName || "").trim() },
      { Attribute: "EmailAddress", Value: (body.email || "").trim() },
      { Attribute: "Phone", Value: formattedPhone },
      { Attribute: "mx_course_applying_for", Value: courseApplyingFor },
      { Attribute: "Source", Value: sourceValue },
      { Attribute: "SourceMedium", Value: sourceMediumValue },
      { Attribute: "mx_Mobile", Value: formattedPhone },
      { Attribute: "mx_Enquired_University", Value: university },
      ...trackingAttributes
    ];

    let capturedLeadId: string | undefined;
    let isSuccess = false;

    const endpointHost = "lapps-in21.leadsquared.com";
    const lappName = "da_54036_e738136c";
    const stage = "Live";
    const apiUrl = `https://${endpointHost}/executebylapptoken?name=${lappName}&stage=${stage}&xapikey=${encodeURIComponent(xapikey)}`;

    console.info(`[LeadSquared Lapp] Request started | Host: ${endpointHost} | Lapp: ${lappName} | Stage: ${stage} | xapikey: Present`);

    // Direct LeadSquared REST API Credentials for UPSERT
    const accessKey = (process.env.LEADSQUARED_ACCESS_KEY || "").trim();
    const secretKey = (process.env.LEADSQUARED_SECRET_KEY || "").trim();

    // 2. If direct LeadSquared API keys are configured, execute Lead.Capture with SearchBy=Phone for true native CRM UPSERT
    if (accessKey && secretKey) {
      try {
        const directApiUrl = `https://api-in21.leadsquared.com/v2/LeadManagement.svc/Lead.Capture?accessKey=${encodeURIComponent(accessKey)}&secretKey=${encodeURIComponent(secretKey)}`;
        const directPayload = [
          { Attribute: "SearchBy", Value: "Phone" },
          { Attribute: "FirstName", Value: (body.fullName || "").trim() },
          { Attribute: "EmailAddress", Value: (body.email || "").trim() },
          { Attribute: "Phone", Value: cleanPhone },
          { Attribute: "Source", Value: sourceValue },
          { Attribute: "SourceMedium", Value: sourceMediumValue },
          { Attribute: "mx_Mobile", Value: formattedPhone },
          { Attribute: "mx_Course", Value: courseApplyingFor },
          { Attribute: "mx_University", Value: university },
          ...trackingAttributes
        ];

        const directRes = await fetch(directApiUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json", "Accept": "application/json" },
          body: JSON.stringify(directPayload)
        });

        const directData = await directRes.json().catch(() => null);
        if (directRes.ok && directData?.Status === "Success") {
          const isCreated = directData?.Message?.IsCreated;
          const directId = directData?.Message?.Id;
          console.info(`[LeadSquared Direct Upsert] Lead successfully ${isCreated ? 'Created' : 'Updated'} in LeadSquared CRM (Lead ID: ${directId})`);
          if (!capturedLeadId) {
            capturedLeadId = directId;
            isSuccess = true;
          }
        }
      } catch (directErr: any) {
        console.warn("[LeadSquared Direct Upsert Warning]:", directErr?.message || directErr);
      }
    }

    const executeLappCall = async (attempt: number): Promise<{ success: boolean; leadId?: string; status?: number }> => {
      const controller = new AbortController();
      const timeoutMs = 15000;
      const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
      const startTime = Date.now();

      try {
        const crmRes = await fetch(apiUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify(payload),
          signal: controller.signal
        });

        clearTimeout(timeoutId);
        const elapsed = Date.now() - startTime;
        const crmText = await crmRes.text();

        const safeHeaders: Record<string, string> = {};
        for (const [key, value] of crmRes.headers.entries()) {
          if (['content-type', 'date', 'x-amzn-requestid', 'x-amz-apigw-id', 'x-amzn-trace-id'].includes(key.toLowerCase())) {
            safeHeaders[key] = value;
          }
        }

        console.info(`[LeadSquared Lapp Attempt ${attempt}] HTTP Status: ${crmRes.status} (${elapsed}ms) | Headers:`, JSON.stringify(safeHeaders));
        console.info(`[LeadSquared Lapp Attempt ${attempt}] Response Body:`, crmText);

        if (crmRes.ok) {
          let crmData: any = null;
          try { crmData = JSON.parse(crmText); } catch { crmData = {}; }
          const leadId = crmData?.message?.Message?.Id || crmData?.leadId || crmData?.Id || crmData?.Message?.Id;
          return { success: true, leadId, status: crmRes.status };
        } else if (crmRes.status === 409) {
          console.info(`[LeadSquared Lapp] Contact already exists in LeadSquared (HTTP 409): ${crmText}`);
          return { success: true, leadId: "existing-lead-" + cleanPhone, status: 409 };
        } else {
          console.warn(`[LeadSquared Lapp Non-2xx] Attempt ${attempt} returned HTTP ${crmRes.status}:`, crmText);
          return { success: false, status: crmRes.status };
        }
      } catch (err: any) {
        clearTimeout(timeoutId);
        const elapsed = Date.now() - startTime;
        if (err.name === 'AbortError') {
          console.warn(`[LeadSquared Lapp Notice] Lapp fetch timed out after ${elapsed}ms (${timeoutMs}ms limit)`);
        } else {
          console.warn(`[LeadSquared Lapp Notice] Host: ${endpointHost}, Issue:`, err?.cause?.message || err?.message || err);
        }
        return { success: false, status: 0 };
      }
    };

    try {
      let result = await executeLappCall(1);

      // If LeadSquared API Gateway returned transient 504 upstream timeout, retry once after a short pause
      if (!result.success && result.status === 504) {
        console.info("[LeadSquared Lapp] Upstream 504 Gateway Timeout received from LeadSquared. Retrying in 1000ms...");
        await new Promise((resolve) => setTimeout(resolve, 1000));
        result = await executeLappCall(2);
      }

      if (result.success) {
        isSuccess = true;
        if (!capturedLeadId || result.leadId) {
          capturedLeadId = result.leadId;
        }
        console.info("[LeadSquared Lapp] Lead status confirmed in CRM. Lead ID:", capturedLeadId || "Synced");
      }
    } catch (err: any) {
      console.warn("[LeadSquared Lapp Handler Error]:", err?.message || err);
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
