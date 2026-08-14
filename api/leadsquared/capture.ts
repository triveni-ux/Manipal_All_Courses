import { validateServerLead, sendLeadToLeadSquared, ServerLeadPayload } from '../../server/leadsquared';

// Backup Google Sheets secondary webhook
const SHEETS_BACKUP_ENDPOINT = "https://script.google.com/macros/s/AKfycbzdMtHtHBxODvlsmuu3hhxT1sBVK-SXOBcwyoKfRBeJxOcwxQxlC60aPdot1NslsL8e/exec";

async function backupToSheets(lead: ServerLeadPayload) {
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

    fetch(SHEETS_BACKUP_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(sheetsPayload)
    }).catch(err => {
      console.warn("[Backup] Secondary Sheets log notice:", err.message);
    });
  } catch (err) {
    // Non-blocking
  }
}

export default async function handler(req: any, res: any) {
  // CORS / Options preflight handling
  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({
      success: false,
      message: 'Method Not Allowed'
    });
  }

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

  // 1. Validation
  const validation = validateServerLead(body || ({} as ServerLeadPayload));
  if (!validation.valid) {
    return res.status(400).json({
      success: false,
      message: validation.error || "Invalid form data provided."
    });
  }

  // 2. Submit to LeadSquared
  try {
    const result = await sendLeadToLeadSquared(body);

    // 3. Secondary backup log
    backupToSheets(body);

    if (result.success) {
      return res.status(200).json({
        success: true,
        message: "Thank you. Your enquiry has been submitted successfully.",
        leadId: result.leadId
      });
    } else {
      return res.status(502).json({
        success: false,
        message: result.message || "Unable to submit your enquiry. Please try again."
      });
    }
  } catch (error: any) {
    console.error("[Vercel LeadSquared API Error]:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to submit your enquiry. Please try again."
    });
  }
}
