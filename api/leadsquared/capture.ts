// Vercel Serverless Function: Lead Capture via LeadSquared CRM API
// Documentation: https://apidocs.leadsquared.com/capture-lead/#api

interface ServerLeadPayload {
  submissionId?: string;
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
  otpVerified?: string;
  verificationToken?: string;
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
  mobile: "Mobile",
  notes: "Notes",
  leadSource: "Source",
  utm_medium: "SourceMedium",
  utm_campaign: "SourceCampaign",
  utm_content: "SourceContent",
  course: "mx_Course",
  university: "mx_University",
  universityName: "mx_UNIVERSITYNAME",
  specialization: "mx_Preferred_Specialization",
  workExperience: "mx_Work_Experience",
  qualification: "mx_Qualification",
  gclid: "mx_gclid"
};

// Verified exact dropdown options from Marvell LeadSquared Schema (LeadsMetaData.Get)
const ALLOWED_WORK_EXPERIENCE = new Set<string>([
  "10+ years",
  "1-3 Years",
  "Less than 1 year",
  "Fresher (0 years)",
  "1–2 years",
  "5–10 years",
  "2–5 years",
  "5+ Years",
  "3-5 Years",
  "Post Graduation / Master's Degree",
  "Diploma Holder",
  "Graduation / Bachelor's Degree",
  "12th / Higher Secondary",
  "Student (Postgraduate)",
  "Student (Undergraduate)",
  "Student (Final Yr UG)"
]);

const ALLOWED_PREFERRED_SPECIALIZATIONS = new Set<string>([
  "Marketing",
  "General / None",
  "Finance",
  "Healthcare Management",
  "English + Political Science + Sociology",
  "Retail Management",
  "Logistics & Supply Chain",
  "Operations Management",
  "Project Management",
  "Marketing Management",
  "Human Resources",
  "MBA in Marketing Management",
  "Software Engineering",
  "IT Management",
  "Human Resource Management"
]);

// Google Sheets secondary backup webhook
const SHEETS_BACKUP_ENDPOINT = "https://script.google.com/macros/s/AKfycbyLB3GtX0OT1IdY08K5JDgUHCMNy9WGPkUjkc3KZ8Fsu7Zg8X7-gpBygpqTeFbd_NrB/exec";

async function backupToSheets(lead: ServerLeadPayload): Promise<boolean> {
  try {
    const sheetsPayload = {
      submissionId: lead.submissionId || "",
      timestamp: lead.timestamp || new Date().toISOString(),
      full_name: lead.fullName,
      email: lead.email || "",
      phone: lead.phone,
      gclid: lead.gclid || "",
      otp_verified: lead.otpVerified === 'Yes' ? 'Yes' : 'No',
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

    // 1. Trigger Google Sheets backup in parallel with LeadSquared processing
    const sheetsPromise = backupToSheets(body).catch((sheetsErr) => {
      console.error("[Sheets Backup Error] Parallel backup failed:", sheetsErr);
      return false;
    });

    // Derive OTP status ('Yes' if explicitly passed or verified, otherwise 'No')
    const otpVerifiedStatus: 'Yes' | 'No' = body.otpVerified === 'Yes' ? 'Yes' : 'No';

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
    if (body.gclid && String(body.gclid).trim()) {
      trackingAttributes.push({ Attribute: "mx_gclid", Value: String(body.gclid).trim() });
    }

    console.info(`[LeadSquared Mapping Diagnostic] Phone: ${cleanPhone}, OTP Verified: ${otpVerifiedStatus}, Source: "${sourceValue}", SourceMedium: "${sourceMediumValue}"`);

    // Direct LeadSquared REST API Credentials for UPSERT (PRIMARY)
    const accessKey = (process.env.LEADSQUARED_ACCESS_KEY || "").trim();
    const secretKey = (process.env.LEADSQUARED_SECRET_KEY || "").trim();

    let restSuccess = false;
    let restLeadId: string | undefined;

    if (accessKey && secretKey) {
      try {
        console.info(`[LeadSquared REST] Request started for phone: ${cleanPhone}`);
        const directApiUrl = `https://api-in21.leadsquared.com/v2/LeadManagement.svc/Lead.CreateOrUpdate?accessKey=${encodeURIComponent(accessKey)}&secretKey=${encodeURIComponent(secretKey)}`;
        const directPayload: { Attribute: string; Value: string }[] = [
          { Attribute: "SearchBy", Value: "Phone" },
          { Attribute: "FirstName", Value: (body.fullName || "").trim() },
          { Attribute: "Phone", Value: formattedPhone },
          { Attribute: "Mobile", Value: formattedPhone },
          { Attribute: "Source", Value: sourceValue },
          { Attribute: "SourceMedium", Value: sourceMediumValue },
          { Attribute: "mx_Course", Value: courseApplyingFor },
          { Attribute: "mx_course_applying_for", Value: courseApplyingFor },
          { Attribute: "mx_University", Value: university },
          { Attribute: "mx_Enquired_University", Value: university },
          { Attribute: "mx_OTP_Verified", Value: otpVerifiedStatus },
          ...trackingAttributes
        ];

        if (body.email && body.email.trim()) {
          directPayload.push({ Attribute: "EmailAddress", Value: body.email.trim() });
        }

        const notesParts: string[] = [];
        if (body.submissionId) {
          notesParts.push(`Submission ID: ${body.submissionId.trim()}`);
        }

        // Handle Work Experience:
        // 1. Always preserve original selection in open text field mx_Qualification
        // 2. Validate against exact CRM dropdown options for mx_Work_Experience; omit if no accurate match
        // 3. Preserve in Notes
        if (body.workExperience && body.workExperience.trim()) {
          const rawWorkExp = body.workExperience.trim();
          directPayload.push({ Attribute: "mx_Qualification", Value: rawWorkExp });
          notesParts.push(`Work Experience: ${rawWorkExp}`);

          if (ALLOWED_WORK_EXPERIENCE.has(rawWorkExp)) {
            directPayload.push({ Attribute: "mx_Work_Experience", Value: rawWorkExp });
          } else {
            console.info(`[LeadSquared REST] Omitted optional mx_Work_Experience dropdown (unmatched value: "${rawWorkExp}"). Preserved in mx_Qualification and Notes.`);
          }
        }

        // Handle Specialization:
        // 1. Validate against exact CRM options for mx_Preferred_Specialization
        // 2. Use "General / None" as fallback for unsupported options
        // 3. Preserve original selection in Notes
        if (body.specialization && body.specialization.trim()) {
          const rawSpec = body.specialization.trim();
          if (ALLOWED_PREFERRED_SPECIALIZATIONS.has(rawSpec)) {
            directPayload.push({ Attribute: "mx_Preferred_Specialization", Value: rawSpec });
          } else {
            directPayload.push({ Attribute: "mx_Preferred_Specialization", Value: "General / None" });
            notesParts.push(`Specialization: ${rawSpec}`);
            console.info(`[LeadSquared REST] Mapped unsupported specialization "${rawSpec}" to "General / None". Preserved original in Notes.`);
          }
        }

        if (body.formTrigger && body.formTrigger.trim()) {
          notesParts.push(`Trigger: ${body.formTrigger.trim()}`);
        }

        if (notesParts.length > 0) {
          directPayload.push({ Attribute: "Notes", Value: notesParts.join(" | ") });
        }

        const directRes = await fetch(directApiUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json", "Accept": "application/json" },
          body: JSON.stringify(directPayload)
        });

        const directStatus = directRes.status;
        const directText = await directRes.text();

        console.info(`[LeadSquared REST] Response status: ${directStatus}`);
        console.info(`[LeadSquared REST] Response body: ${directText}`);

        let directData: any = null;
        try { directData = JSON.parse(directText); } catch { directData = {}; }

        const extractedLeadId = directData?.Message?.Id || directData?.Message?.RelatedId;
        const hasValidLeadId = typeof extractedLeadId === 'string' && extractedLeadId.trim().length > 0;

        if (directRes.ok && directData?.Status === "Success" && hasValidLeadId) {
          restLeadId = extractedLeadId.trim();
          restSuccess = true;
          console.info(`[LeadSquared REST] Lead captured successfully: ${restLeadId}`);
        } else {
          console.warn(`[LeadSquared REST Error] Lead.CreateOrUpdate failed or returned invalid response (status ${directStatus}): ${directText}`);
        }
      } catch (directErr: any) {
        console.warn("[LeadSquared REST Exception]:", directErr?.message || directErr);
      }
    } else {
      console.warn("[LeadSquared REST Notice] LEADSQUARED_ACCESS_KEY or LEADSQUARED_SECRET_KEY missing in environment.");
    }

    // SECONDARY Integration: UNext LAPP Token Request (Non-blocking secondary integration)
    let lappSuccess = false;
    let lappLeadId: string | undefined;

    const endpointHost = "lapps-in21.leadsquared.com";
    const lappName = "da_54036_e738136c";
    const stage = "Live";
    const endpoint = `https://${endpointHost}/executebylapptoken?name=${lappName}&stage=${stage}&xapikey=${encodeURIComponent(xapikey)}`;

    // For UNext LAPP, map "paid" or empty source to "Agents" (the strict dropdown value supported by UNext LAPP)
    // The actual marketing attribution (utm_source=paid, utm_medium, utm_campaign, etc.) is preserved in mx_utm_source and trackingAttributes
    const lappSourceValue = (sourceValue.toLowerCase() === "paid" || !sourceValue) ? "Agents" : sourceValue;

    const payload: { Attribute: string; Value: string }[] = [
      { Attribute: "FirstName", Value: (body.fullName || "").trim() },
      { Attribute: "Phone", Value: formattedPhone },
      { Attribute: "mx_course_applying_for", Value: courseApplyingFor },
      { Attribute: "Source", Value: lappSourceValue },
      { Attribute: "SourceMedium", Value: sourceMediumValue },
      { Attribute: "Mobile", Value: formattedPhone },
      { Attribute: "mx_Enquired_University", Value: university },
      { Attribute: "mx_OTP_Verified", Value: otpVerifiedStatus },
      ...trackingAttributes
    ];

    if (body.email && body.email.trim()) {
      payload.push({ Attribute: "EmailAddress", Value: body.email.trim() });
    }

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 3000);

      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(payload),
        signal: controller.signal
      });

      clearTimeout(timeoutId);
      const text = await response.text();

      console.info(`[UNext LAPP Response Status]: ${response.status} ${response.statusText}`);
      console.info(`[UNext LAPP Response Body]: ${text}`);

      let parsedData: any = null;
      try { parsedData = JSON.parse(text); } catch { parsedData = {}; }

      const isNested409 = parsedData?.message?.statusCode === 409 || parsedData?.statusCode === 409 || parsedData?.message?.Status === "Failed";

      if (response.ok && !isNested409) {
        lappLeadId = parsedData?.message?.Message?.Id || parsedData?.leadId || parsedData?.Id;
        lappSuccess = true;
      } else if (response.status === 409 || isNested409) {
        console.info(`[UNext LAPP] Contact already exists in LeadSquared - handled via Phone UPSERT.`);
        lappSuccess = true;
      } else {
        console.warn(`[UNext LAPP Notice] Endpoint returned non-2xx status ${response.status}: ${text}`);
      }
    } catch (error: any) {
      console.warn("[UNext LAPP Exception]:", error?.message || error);
    }

    // Ensure parallel Google Sheets write has completed before returning
    await sheetsPromise;

    // UNext LAPP response must never be treated as proof of capture in Marvell CRM.
    // Only direct Marvell REST success sets crmStatus to "CapturedInCRM".
    const finalLeadId = restLeadId || (lappSuccess ? lappLeadId : undefined) || ("lead-" + Date.now());

    return res.status(200).json({
      success: true,
      message: "Thank you. Your enquiry has been submitted successfully.",
      leadId: finalLeadId,
      crmStatus: restSuccess ? "CapturedInCRM" : "SavedToBackup"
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
