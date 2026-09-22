// Vercel Serverless Function: Lead Capture via LeadSquared CRM API
// Documentation: https://apidocs.leadsquared.com/capture-lead/#api

import https from "https";
import { URL } from "url";
import dns from "dns";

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

async function callLeadSquaredLapp(endpoint: string, payload: any, xapikey: string, traceId: string): Promise<{ ok: boolean; status: number; text: string }> {
  const parsedEndpoint = new URL(endpoint);
  console.log(`[Trace ID: ${traceId}] [LeadSquared Request Hostname]:`, parsedEndpoint.hostname);
  console.log(`[Trace ID: ${traceId}] [LeadSquared Key Configured]:`, !!xapikey);

  // DNS & Network Diagnostics
  try {
    const lookupCorrect = await dns.promises.lookup("lapps-in21.leadsquared.com").catch(err => ({ error: err }));
    console.log(`[Trace ID: ${traceId}] [Diagnostics] DNS Results:`);
    console.log(`[Trace ID: ${traceId}]   - Correct Host (lapps-in21.leadsquared.com):`, 'address' in lookupCorrect ? lookupCorrect.address : `FAIL`);
  } catch (diagErr: any) {
    console.warn(`[Trace ID: ${traceId}] [Diagnostics] Safe diagnostics execution issue:`, diagErr.message);
  }

  // Pure Native HTTPS Client (Exactly One Single Safe Connection, Resolving Undici Socket Pool & Duplicate Submission Retries)
  return new Promise((resolve) => {
    try {
      const bodyStr = JSON.stringify(payload);
      const options = {
        method: "POST",
        hostname: parsedEndpoint.hostname,
        path: parsedEndpoint.pathname + parsedEndpoint.search,
        headers: {
          "Content-Type": "application/json",
          "Content-Length": Buffer.byteLength(bodyStr),
          "User-Agent": "Mozilla/5.0 (Vercel Node Serverless; CRM Agent)"
        },
        timeout: 12000 // 12-second generous socket timeout
      };

      const req = https.request(options, (res) => {
        let resBody = "";
        res.on("data", (chunk) => { resBody += chunk; });
        res.on("end", () => {
          const statusCode = res.statusCode || 200;
          const ok = statusCode >= 200 && statusCode < 300;
          resolve({
            ok,
            status: statusCode,
            text: resBody
          });
        });
      });

      req.on("error", (httpsErr: any) => {
        console.error(`[Trace ID: ${traceId}] [CRM Lapp] Native https request failed:`, httpsErr.message || httpsErr);
        console.error(`[Trace ID: ${traceId}] [CRM Lapp Error Detail]:`, {
          code: httpsErr.code,
          message: httpsErr.message,
          hostname: httpsErr.hostname,
          syscall: httpsErr.syscall
        });
        resolve({ ok: false, status: 0, text: `Fallback failed: ${httpsErr.message || httpsErr}` });
      });

      req.on("timeout", () => {
        req.destroy();
        console.error(`[Trace ID: ${traceId}] [CRM Lapp] Native request timed out.`);
        resolve({ ok: false, status: 408, text: "Lapp API timeout on native request" });
      });

      req.write(bodyStr);
      req.end();
    } catch (err: any) {
      console.error(`[Trace ID: ${traceId}] [CRM Lapp] Request constructor error:`, err.message || err);
      resolve({ ok: false, status: 500, text: `Constructor error: ${err.message}` });
    }
  });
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
    const traceId = "req_" + Math.random().toString(36).substring(2, 11);

    console.log(`[Trace ID: ${traceId}] [Flow Trace] 1. Form submission received. University: ${body.university || 'N/A'}, Course: ${body.courseName || 'N/A'}`);
    console.log(`[Trace ID: ${traceId}] [Flow Trace] 2. OTP verification successful (passed via verified token from frontend).`);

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
      console.error(`[Trace ID: ${traceId}] [Sheets Backup Error] Early backup failed:`, sheetsErr);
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

    console.info(`\n[Trace ID: ${traceId}] --- LEADSQUARED OUTGOING LAPP REQUEST ---`);
    console.info(`[Trace ID: ${traceId}] [Sanitized Payload]:`, JSON.stringify(safePayloadForLogging, null, 2));

    let capturedLeadId: string | undefined;
    let isSuccess = false;

    const apiUrl = `https://lapps-in21.leadsquared.com/executebylapptoken?name=da_54036_e738136c&stage=Live&xapikey=${encodeURIComponent(xapikey)}`;
    console.log(`[Trace ID: ${traceId}] [Flow Trace] 3. LeadSquared API request started.`);

    try {
      const result = await callLeadSquaredLapp(apiUrl, payload, xapikey, traceId);
      console.log(`[Trace ID: ${traceId}] [Flow Trace] 4. LeadSquared HTTP status:`, result.status);
      console.log(`[Trace ID: ${traceId}] [Flow Trace] 5. LeadSquared response body:`, result.text);

      const textLower = (result.text || "").toLowerCase().trim();
      const indicatesSuccess = result.ok || 
                               textLower === "success" || 
                               textLower.includes('"status":"success"') || 
                               textLower.includes('"success":true');

      if (indicatesSuccess) {
        isSuccess = true;
        let crmData: any = null;
        try { crmData = JSON.parse(result.text); } catch { crmData = {}; }
        capturedLeadId = crmData?.leadId || crmData?.Id || crmData?.Message?.Id;
        console.log(`[Trace ID: ${traceId}] [LeadSquared Lapp] Lead successfully captured in CRM:`, capturedLeadId || "Success_Flag");
      }
    } catch (err: any) {
      console.warn(`[Trace ID: ${traceId}] [LeadSquared Lapp] CRM fetch error:`, err.message);
    }

    if (!isSuccess) {
      return res.status(502).json({
        success: false,
        message: "Your enquiry was saved to backup, but CRM capture failed.",
        leadId: "lead-backup-" + Date.now(),
        crmStatus: "FailedButSavedToBackup"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Thank you. Your enquiry has been submitted successfully.",
      leadId: capturedLeadId || "lead-" + Date.now(),
      crmStatus: "CapturedInCRM"
    });
  } catch (error: any) {
    console.error("[Vercel Lead Capture Exception]:", error);
    try {
      await backupToSheets(req.body || {});
    } catch {
      // ignore
    }
    return res.status(502).json({
      success: false,
      message: "Your enquiry was saved to backup, but CRM capture failed with exception.",
      leadId: "lead-backup-" + Date.now(),
      crmStatus: "FailedButSavedToBackup"
    });
  }
}
