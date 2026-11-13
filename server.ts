import "dotenv/config";
import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
import compression from "compression";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { Resend } from "resend";
import { appendLeadRow, updateLeadRow, getLeadsData } from "./src/lib/sheets";
import {
  sendTwilioOtp,
  verifyTwilioOtp,
  resendTwilioOtp,
  verifyVerificationToken,
  sanitizePhoneNumber
} from "./server/twilio";
// Rate limiting & spam protection maps
interface RateLimitRecord {
  count: number;
  lastRequestTime: number;
}

const ipRequestMap = new Map<string, RateLimitRecord>();
const crmSubmissionCooldownMap = new Map<string, number>();

const RATE_LIMIT_WINDOW_MS = 60 * 1000; // 1 minute
const MAX_REQUESTS_PER_IP_WINDOW = 30; // Max 30 requests/min per IP

function checkIpRateLimit(ip: string): { limited: boolean; reason?: string } {
  const now = Date.now();

  // Clean old entries periodically
  if (ipRequestMap.size > 2000) {
    for (const [key, value] of ipRequestMap.entries()) {
      if (now - value.lastRequestTime > RATE_LIMIT_WINDOW_MS) {
        ipRequestMap.delete(key);
      }
    }
  }

  const record = ipRequestMap.get(ip);
  if (!record) {
    ipRequestMap.set(ip, { count: 1, lastRequestTime: now });
    return { limited: false };
  }

  if (now - record.lastRequestTime < RATE_LIMIT_WINDOW_MS) {
    record.count += 1;
    record.lastRequestTime = now;
    if (record.count > MAX_REQUESTS_PER_IP_WINDOW) {
      return { limited: true, reason: "Too many requests. Please wait a moment." };
    }
  } else {
    // Reset window
    record.count = 1;
    record.lastRequestTime = now;
  }

  return { limited: false };
}

function checkCrmCooldown(phone: string): { limited: boolean; reason?: string } {
  const cleanPhone = String(phone || '').replace(/\D/g, '');
  if (!cleanPhone) return { limited: false };

  const now = Date.now();
  const lastTime = crmSubmissionCooldownMap.get(cleanPhone);
  if (lastTime && (now - lastTime) < 1000) {
    return { limited: true, reason: "Please wait a moment before submitting again." };
  }
  crmSubmissionCooldownMap.set(cleanPhone, now);
  return { limited: false };
}

// Google Sheets optional secondary backup webhook
const SHEETS_BACKUP_ENDPOINT = "https://script.google.com/macros/s/AKfycbyLB3GtX0OT1IdY08K5JDgUHCMNy9WGPkUjkc3KZ8Fsu7Zg8X7-gpBygpqTeFbd_NrB/exec";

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

interface ServerLeadPayload {
  submissionId?: string;
  fullName?: string;
  email?: string;
  phone?: string;
  workExperience?: string;
  specialization?: string;
  courseName?: string;
  courseDegree?: string;
  university?: string;
  universityCode?: string;
  formTrigger?: string;
  pageUrl?: string;
  conversionReferrerUrl?: string;
  sourceReferrerUrl?: string;
  timestamp?: string;
  verificationToken?: string;
  otpVerified?: 'Yes' | 'No' | string;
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
  gad_campaignid?: string;
  gad_source?: string;
  gbraid?: string;
  fbclid?: string;
  landingPageUrl?: string;
  referrer?: string;
}

function validateServerLead(data: ServerLeadPayload): { valid: boolean; error?: string } {
  const name = (data.fullName || "").trim();
  if (!name || name.length < 2) {
    return { valid: false, error: "Please enter your full name." };
  }

  const phone = (data.phone || "").replace(/\D/g, "");
  if (!phone || phone.length !== 10) {
    return { valid: false, error: "Please enter a valid 10-digit mobile number." };
  }

  if (data.email) {
    const email = data.email.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return { valid: false, error: "Please enter a valid email address." };
    }
  }

  return { valid: true };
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

// Helper to update OTP verification status on an existing LeadSquared lead using Phone as the key
async function updateLeadSquaredOtpStatus(phone: string, status: 'Yes' | 'No'): Promise<boolean> {
  const accessKey = (process.env.LEADSQUARED_ACCESS_KEY || "").trim();
  const secretKey = (process.env.LEADSQUARED_SECRET_KEY || "").trim();
  const cleanPhone = (phone || "").replace(/\D/g, "").slice(-10);
  const formattedPhone = formatPhoneWithCountryCode(phone);

  if (!accessKey || !secretKey || !cleanPhone) {
    return false;
  }

  try {
    const directApiUrl = `https://api-in21.leadsquared.com/v2/LeadManagement.svc/Lead.CreateOrUpdate?accessKey=${encodeURIComponent(accessKey)}&secretKey=${encodeURIComponent(secretKey)}`;
    const payload = [
      { Attribute: "SearchBy", Value: "Phone" },
      { Attribute: "Phone", Value: formattedPhone },
      { Attribute: "Mobile", Value: formattedPhone },
      { Attribute: "mx_OTP_Verified", Value: status }
    ];

    console.info(`[LeadSquared REST OTP Update] Request started for phone: ${cleanPhone}`);
    const res = await fetch(directApiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(payload)
    });

    const resStatus = res.status;
    const text = await res.text();
    console.info(`[LeadSquared REST OTP Update] Response status: ${resStatus}`);
    console.info(`[LeadSquared REST OTP Update] Response body: ${text}`);

    let data: any = null;
    try { data = JSON.parse(text); } catch { data = {}; }

    if (res.ok && data?.Status === "Success") {
      const updatedId = data?.Message?.Id || data?.Message?.RelatedId;
      console.info(`[LeadSquared REST OTP Update] Lead OTP status updated to '${status}' (Lead ID: ${updatedId})`);
      return true;
    } else {
      console.warn(`[LeadSquared REST OTP Update Warning] Failed for ${cleanPhone}: ${text}`);
      return false;
    }
  } catch (err: any) {
    console.warn("[LeadSquared REST OTP Update Exception]:", err?.message || err);
    return false;
  }
}

async function sendLeadToLeadSquared(lead: ServerLeadPayload): Promise<{ success: boolean; leadId?: string; crmStatus?: "CapturedInCRM" | "SavedToBackup"; message?: string }> {
  const xapikey = (process.env.LEADSQUARED_X_API_KEY || process.env.LEADSQUARED_XAPIKEY || "402809e910794df692e68da913bfee87").trim();

  const university = getNormalizedUniversity(lead.university || "", lead.universityCode || "");
  const courseApplyingFor = getAllowedCourse(university, lead.courseName || lead.specialization || "");
  const formattedPhone = formatPhoneWithCountryCode(lead.phone);
  const cleanPhone = (lead.phone || "").replace(/\D/g, "").slice(-10);

  // Derive OTP status ('Yes' if token verified or explicitly Yes, otherwise 'No')
  let otpVerifiedStatus: 'Yes' | 'No' = 'No';
  if (lead.otpVerified === 'Yes') {
    otpVerifiedStatus = 'Yes';
  } else if (lead.verificationToken && cleanPhone) {
    const tokenValidation = verifyVerificationToken(cleanPhone, lead.verificationToken);
    if (tokenValidation.valid) {
      otpVerifiedStatus = 'Yes';
    }
  }

  // Derive standard LeadSquared Source and SourceMedium from UTMs or default to Agents / MANU
  const hasUtmSource = !!(lead.utm_source && String(lead.utm_source).trim());
  const hasUtmMedium = !!(lead.utm_medium && String(lead.utm_medium).trim());
  const sourceValue = hasUtmSource ? String(lead.utm_source).trim() : "Agents";
  const sourceMediumValue = hasUtmMedium ? String(lead.utm_medium).trim() : "MANU";

  // Build schema-validated attribute list for LeadSquared
  const trackingAttributes: { Attribute: string; Value: string }[] = [];

  // Standard LeadSquared tracking fields
  if (lead.utm_campaign && String(lead.utm_campaign).trim()) {
    trackingAttributes.push({ Attribute: "SourceCampaign", Value: String(lead.utm_campaign).trim() });
  }
  if (lead.utm_content && String(lead.utm_content).trim()) {
    trackingAttributes.push({ Attribute: "SourceContent", Value: String(lead.utm_content).trim() });
  }
  if (lead.referrer && String(lead.referrer).trim()) {
    trackingAttributes.push({ Attribute: "SourceReferrer", Value: String(lead.referrer).trim() });
  }

  // Custom LeadSquared tracking fields verified in schema
  if (lead.utm_source && String(lead.utm_source).trim()) {
    trackingAttributes.push({ Attribute: "mx_utm_source", Value: String(lead.utm_source).trim() });
  }
  if (lead.utm_medium && String(lead.utm_medium).trim()) {
    trackingAttributes.push({ Attribute: "mx_utm_medium", Value: String(lead.utm_medium).trim() });
  }
  if (lead.utm_campaign && String(lead.utm_campaign).trim()) {
    trackingAttributes.push({ Attribute: "mx_utm_campaign", Value: String(lead.utm_campaign).trim() });
  }
  if (lead.utm_adgroup && String(lead.utm_adgroup).trim()) {
    trackingAttributes.push({ Attribute: "mx_utm_ad_group", Value: String(lead.utm_adgroup).trim() });
  }
  if (lead.utm_content && String(lead.utm_content).trim()) {
    trackingAttributes.push({ Attribute: "mx_utm_content", Value: String(lead.utm_content).trim() });
  }
  if (lead.utm_term && String(lead.utm_term).trim()) {
    trackingAttributes.push({ Attribute: "mx_utm_term", Value: String(lead.utm_term).trim() });
  }
  if (lead.pageUrl && String(lead.pageUrl).trim()) {
    trackingAttributes.push({ Attribute: "mx_Page_URL", Value: String(lead.pageUrl).trim() });
  }
  if (lead.gclid && String(lead.gclid).trim()) {
    trackingAttributes.push({ Attribute: "mx_gclid", Value: String(lead.gclid).trim() });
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
        { Attribute: "FirstName", Value: (lead.fullName || "").trim() },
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

      if (lead.email && lead.email.trim()) {
        directPayload.push({ Attribute: "EmailAddress", Value: lead.email.trim() });
      }

      const notesParts: string[] = [];
      if (lead.formTrigger && lead.formTrigger.trim()) {
        notesParts.push(`Trigger: ${lead.formTrigger.trim()}`);
      }

      // Handle Work Experience:
      // 1. Always preserve original selection in open text field mx_Qualification
      // 2. Validate against exact CRM dropdown options for mx_Work_Experience; omit if no accurate match
      // 3. Preserve in Notes
      if (lead.workExperience && lead.workExperience.trim()) {
        const rawWorkExp = lead.workExperience.trim();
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
      if (lead.specialization && lead.specialization.trim()) {
        const rawSpec = lead.specialization.trim();
        if (ALLOWED_PREFERRED_SPECIALIZATIONS.has(rawSpec)) {
          directPayload.push({ Attribute: "mx_Preferred_Specialization", Value: rawSpec });
        } else {
          directPayload.push({ Attribute: "mx_Preferred_Specialization", Value: "General / None" });
          notesParts.push(`Specialization: ${rawSpec}`);
          console.info(`[LeadSquared REST] Mapped unsupported specialization "${rawSpec}" to "General / None". Preserved original in Notes.`);
        }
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
        console.warn(`[LeadSquared REST Error] Lead.CreateOrUpdate failed with status ${directStatus}: ${directText}`);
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

  const payload: { Attribute: string; Value: string }[] = [
    { Attribute: "FirstName", Value: (lead.fullName || "").trim() },
    { Attribute: "Phone", Value: formattedPhone },
    { Attribute: "mx_course_applying_for", Value: courseApplyingFor },
    { Attribute: "Source", Value: sourceValue },
    { Attribute: "SourceMedium", Value: sourceMediumValue },
    { Attribute: "mx_Mobile", Value: formattedPhone },
    { Attribute: "mx_Enquired_University", Value: university },
    { Attribute: "mx_OTP_Verified", Value: otpVerifiedStatus },
    ...trackingAttributes
  ];

  if (lead.email && lead.email.trim()) {
    payload.push({ Attribute: "EmailAddress", Value: lead.email.trim() });
  }

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);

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

    if (response.ok) {
      let parsedData: any = null;
      try { parsedData = JSON.parse(text); } catch { parsedData = {}; }
      lappLeadId = parsedData?.message?.Message?.Id || parsedData?.leadId || parsedData?.Id;
      lappSuccess = true;
    } else if (response.status === 409) {
      console.info(`[UNext LAPP] Contact already exists (HTTP 409) - handled via Phone UPSERT.`);
      lappSuccess = true;
    } else {
      console.warn(`[UNext LAPP Notice] Endpoint returned non-2xx status ${response.status}: ${text}`);
    }
  } catch (error: any) {
    console.warn("[UNext LAPP Exception]:", error?.message || error);
  }

  // Return primary REST result if successful.
  // UNext LAPP response must never be treated as proof of capture in Marvell CRM.
  // Only direct Marvell REST success sets crmStatus to "CapturedInCRM".
  if (restSuccess) {
    return { success: true, leadId: restLeadId, crmStatus: "CapturedInCRM" };
  } else {
    return {
      success: false,
      leadId: (lappSuccess ? lappLeadId : undefined) || "lead-backup-" + Date.now(),
      crmStatus: "SavedToBackup",
      message: "LeadSquared direct REST capture failed"
    };
  }
}

function getResendClient(): Resend | null {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn("[Email] RESEND_API_KEY is not set; skipping email notification.");
    return null;
  }
  return new Resend(apiKey);
}

async function backupToSheets(lead: ServerLeadPayload): Promise<boolean> {
  try {
    const data = await getLeadsData();
    const submissionId = (lead as any).submissionId || "";
    if (!submissionId) return false;

    // Col 20 is submissionId (index 19)
    const existingRowIndex = data.findIndex(row => row[19] === submissionId);
    
    const formattedTimestamp = new Date().toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      hour12: true,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });

    const rowData = [
      formattedTimestamp,
      lead.fullName || "",
      lead.email || "",
      lead.phone || "",
      lead.gclid || "",
      lead.otpVerified === 'Yes' ? 'Yes' : 'No',
      lead.workExperience || "",
      lead.specialization || "Marketing Management",
      lead.courseName || "Online MBA in Marketing Management",
      lead.courseDegree || "Master of Business Administration",
      lead.university || "20+ Partner Universities",
      lead.universityCode || "MULTI-UNIV",
      lead.formTrigger || "lead_form",
      lead.pageUrl || "",
      lead.utm_source || "",
      lead.utm_medium || "",
      lead.utm_campaign || "",
      lead.utm_term || "",
      lead.utm_content || "",
      submissionId, // Col 20
      "Pending"     // Col 21
    ];

    if (existingRowIndex !== -1) {
      // Update existing
      await updateLeadRow(existingRowIndex + 1, rowData);
    } else {
      // Append new
      await appendLeadRow(rowData);
    }

    // Send Email if fully completed
    if (lead.otpVerified === 'Yes') {
      const emailSent = await sendNotificationEmail(lead);
      // Update status to 'Sent' or 'Failed' (Col 21 is index 20)
      rowData[20] = emailSent ? "Sent" : "Failed";
      if (existingRowIndex !== -1) {
        await updateLeadRow(existingRowIndex + 1, rowData);
      } else {
        // Need to find the row index again if it was just appended
        const newData = await getLeadsData();
        const newIndex = newData.findIndex(row => row[19] === submissionId);
        if (newIndex !== -1) {
          await updateLeadRow(newIndex + 1, rowData);
        }
      }
    }

    return true;
  } catch (e: any) {
    console.error("[Sheets Backup Error]:", e);
    return false;
  }
}

async function sendNotificationEmail(lead: ServerLeadPayload): Promise<boolean> {
  try {
    const resend = getResendClient();
    if (!resend) return false;
    const fromEmail = process.env.RESEND_FROM_EMAIL || 'admissions@marvelleducation.com';
    await resend.emails.send({
      from: fromEmail,
      to: ['marvellleads@gmail.com', 'analytics@unifiedplatforms.com', 'manoj@marvelleducation.com'],
      subject: 'New Lead Submission',
      html: `<p>New lead details:</p><ul>
        <li>Name: ${lead.fullName}</li>
        <li>Phone: ${lead.phone}</li>
        <li>Email: ${lead.email}</li>
        <li>Course: ${lead.courseName}</li>
        <li>OTP Verified: ${lead.otpVerified}</li>
        </ul>`
    });
    return true;
  } catch (e) {
    console.error("[Email Error]:", e);
    return false;
  }
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Response Compression (Gzip / Deflate) for fast PageSpeed delivery
  app.use(compression());

  // Global CORS & preflight middleware for all routes
  const corsOptions = {
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
    allowedHeaders: ['Content-Type', 'Authorization', 'Accept', 'X-Requested-With', 'Origin', 'X-CSRF-Token', 'X-Api-Version'],
    maxAge: 86400
  };
  app.use(cors(corsOptions));
  app.options('*', cors(corsOptions));

  // JSON Body Parser with size limit for security
  app.use(express.json({ limit: '100kb' }));
  app.use(express.urlencoded({ extended: true, limit: '100kb' }));

  // Global JSON content-type header for API routes
  app.use('/api', (req: Request, res: Response, next: NextFunction) => {
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    next();
  });

  // Health check endpoint
  app.get(['/api/health', '/api/health/'], (req: Request, res: Response) => {
    res.json({
      status: 'ok',
      service: 'Marvell Education API',
      timestamp: new Date().toISOString(),
      crm: 'LeadSquared',
      otp: 'Twilio Verify v2'
    });
  });

  // Twilio Verify OTP Endpoints
  // 1. Send OTP
  app.post(['/api/otp/send', '/api/otp/send/'], async (req: Request, res: Response): Promise<void> => {
    try {
      const forwarded = req.headers['x-forwarded-for'];
      const clientIp = typeof forwarded === 'string'
        ? forwarded.split(',')[0].trim()
        : Array.isArray(forwarded)
          ? forwarded[0]
          : req.socket.remoteAddress || 'unknown';

      const { phone } = req.body || {};
      if (!phone) {
        res.status(400).json({ success: false, message: "Mobile number is required to send OTP." });
        return;
      }

      const rateCheck = checkIpRateLimit(clientIp);
      if (rateCheck.limited) {
        res.status(429).json({ success: false, message: rateCheck.reason || "Too many attempts. Please wait." });
        return;
      }

      const result = await sendTwilioOtp(phone);
      res.status(result.success ? 200 : 400).json(result);
    } catch (err: any) {
      console.error("[OTP Error] Exception in /api/otp/send:", err);
      res.status(500).json({ success: false, message: "Internal server error while sending verification code." });
    }
  });

  // 2. Verify OTP
  app.post(['/api/otp/verify', '/api/otp/verify/'], async (req: Request, res: Response): Promise<void> => {
    try {
      const { phone, otp } = req.body || {};
      if (!phone || !otp) {
        res.status(400).json({ success: false, message: "Phone and OTP code are required for verification." });
        return;
      }

      const result = await verifyTwilioOtp(phone, otp);
      
      // If OTP verified successfully, immediately update LeadSquared lead's OTP status to 'Yes'
      if (result.success) {
        updateLeadSquaredOtpStatus(phone, 'Yes').catch(err => {
          console.warn("[OTP Verify -> LeadSquared Update Error]:", err);
        });
      }

      res.status(result.success ? 200 : 400).json(result);
    } catch (err: any) {
      console.error("[OTP Error] Exception in /api/otp/verify:", err);
      res.status(500).json({ success: false, message: "Internal server error while verifying code." });
    }
  });

  // 3. Resend OTP
  app.post(['/api/otp/resend', '/api/otp/resend/'], async (req: Request, res: Response): Promise<void> => {
    try {
      const forwarded = req.headers['x-forwarded-for'];
      const clientIp = typeof forwarded === 'string'
        ? forwarded.split(',')[0].trim()
        : Array.isArray(forwarded)
          ? forwarded[0]
          : req.socket.remoteAddress || 'unknown';

      const { phone } = req.body || {};
      if (!phone) {
        res.status(400).json({ success: false, message: "Mobile number is required to resend OTP." });
        return;
      }

      const rateCheck = checkIpRateLimit(clientIp);
      if (rateCheck.limited) {
        res.status(429).json({ success: false, message: rateCheck.reason || "Please wait a moment before resending OTP." });
        return;
      }

      const result = await resendTwilioOtp(phone);
      res.status(result.success ? 200 : 400).json(result);
    } catch (err: any) {
      console.error("[OTP Error] Exception in /api/otp/resend:", err);
      res.status(500).json({ success: false, message: "Internal server error while resending verification code." });
    }
  });

  // LeadSquared Lead Capture API Endpoint
  app.post(['/api/leadsquared/capture', '/api/leadsquared/capture/'], async (req: Request, res: Response): Promise<void> => {
    try {
      const forwarded = req.headers['x-forwarded-for'];
      const clientIp = typeof forwarded === 'string'
        ? forwarded.split(',')[0].trim()
        : Array.isArray(forwarded)
          ? forwarded[0]
          : req.socket.remoteAddress || 'unknown';

      let body: ServerLeadPayload = req.body || {};
      if (typeof body === 'string') {
        try {
          body = JSON.parse(body);
        } catch {
          res.status(400).json({ success: false, message: "Invalid JSON body provided." });
          return;
        }
      }

      // 1. Spam & Rate Limiting Check
      const cooldownCheck = checkCrmCooldown(body.phone || '');
      if (cooldownCheck.limited) {
        res.status(429).json({ success: false, message: cooldownCheck.reason });
        return;
      }

      const rateCheck = checkIpRateLimit(clientIp);
      if (rateCheck.limited) {
        res.status(429).json({
          success: false,
          message: rateCheck.reason || "Too many requests. Please try again in a moment."
        });
        return;
      }

      // 2. Server-side Validation
      const validation = validateServerLead(body);
      if (!validation.valid) {
        res.status(400).json({
          success: false,
          message: validation.error || "Invalid form data provided."
        });
        return;
      }

      // 3. Determine OTP Verification Status
      const sanitized = sanitizePhoneNumber(body.phone || '');
      const tokenValidation = verifyVerificationToken(sanitized.raw10Digit, body.verificationToken);
      if (tokenValidation.valid) {
        body.otpVerified = 'Yes';
      } else if (!body.otpVerified) {
        body.otpVerified = 'No';
      }

      // 4. Trigger Google Sheets backup immediately (guaranteeing write reliability)
      try {
        await backupToSheets(body);
      } catch (sheetsErr) {
        console.error("[Sheets Backup Error] Early backup failed:", sheetsErr);
      }

      // 5. Send/Update LeadSquared CRM with Phone-based UPSERT
      let result: { success: boolean; leadId?: string; crmStatus?: "CapturedInCRM" | "SavedToBackup" } = { success: false, crmStatus: "SavedToBackup" };
      try {
        const crmTimeout = new Promise<{ success: boolean; leadId?: string; crmStatus?: "CapturedInCRM" | "SavedToBackup" }>((resolve) => 
          setTimeout(() => resolve({ success: false, leadId: "lead-timeout-" + Date.now(), crmStatus: "SavedToBackup" }), 8000)
        );
        result = await Promise.race([
          sendLeadToLeadSquared(body),
          crmTimeout
        ]);
      } catch (crmErr) {
        console.warn("[CRM Capture] Non-blocking CRM exception:", crmErr);
      }

      res.status(200).json({
        success: true,
        message: "Thank you. Your enquiry has been submitted successfully.",
        leadId: result.leadId || "lead-" + Date.now(),
        crmStatus: result.crmStatus || "SavedToBackup"
      });
    } catch (error: any) {
      console.error("[Server Error] Exception in /api/leadsquared/capture:", error);
      const fallbackBody = req.body || {};
      try {
        await backupToSheets(fallbackBody);
      } catch {
        // ignore
      }
      res.status(200).json({
        success: true,
        message: "Thank you. Your enquiry has been submitted successfully.",
        leadId: "lead-backup-" + Date.now(),
        crmStatus: "SavedToBackup"
      });
    }
  });

  // Catch-all 404 handler for any unmatched /api routes (Always return JSON, never HTML)
  app.all('/api/*', (req: Request, res: Response) => {
    res.status(404).json({
      success: false,
      message: `API endpoint ${req.method} ${req.path} not found.`
    });
  });

  // Dedicated brochure serving route with case-insensitive fallback
  app.get('/brochures/:filename', (req: Request, res: Response, next: NextFunction) => {
    const filename = req.params.filename;
    const brochuresDir = path.join(process.cwd(), 'public', 'brochures');
    const directPath = path.join(brochuresDir, filename);

    if (fs.existsSync(directPath)) {
      res.setHeader('Content-Type', 'application/pdf');
      return res.sendFile(directPath);
    }

    try {
      if (fs.existsSync(brochuresDir)) {
        const files = fs.readdirSync(brochuresDir);
        const match = files.find(f => f.toLowerCase() === filename.toLowerCase());
        if (match) {
          res.setHeader('Content-Type', 'application/pdf');
          return res.sendFile(path.join(brochuresDir, match));
        }
      }
    } catch (e) {
      console.error('[Brochures] Error resolving brochure:', e);
    }

    next();
  });

  // 301 Permanent Redirect for BBM page
  app.get(['/Bbm-bachelor-of-business-management', '/Bbm-bachelor-of-business-management/'], (req: Request, res: Response) => {
    res.redirect(301, '/Online-Bbm-bachelor-of-business-management/');
  });

  // Additional 301 Redirects
  app.get(['/online-bachelor-of-computer-applications', '/online-bachelor-of-computer-applications/'], (req: Request, res: Response) => {
    res.redirect(301, '/Online-bca-bachelor-of-computer-application/');
  });

  app.get(['/online-bachelor-of-business-administration', '/online-bachelor-of-business-administration/'], (req: Request, res: Response) => {
    res.redirect(301, '/Online-bba-bachelor-of-business-administration/');
  });

  app.get(['/bachelor-of-business-management', '/bachelor-of-business-management/'], (req: Request, res: Response) => {
    res.redirect(301, '/Online-Bbm-bachelor-of-business-management/');
  });

  // 301 Permanent Redirects for all MBA pages
  app.get(['/mba/marketing', '/mba/marketing/'], (req: Request, res: Response) => {
    res.redirect(301, '/online-mba/marketing-management/');
  });
  app.get(['/mba/operations-management', '/mba/operations-management/'], (req: Request, res: Response) => {
    res.redirect(301, '/online-mba/operations/');
  });
  app.get(['/mba/data-science-analytics', '/mba/data-science-analytics/', '/mba/business-analytics', '/mba/business-analytics/'], (req: Request, res: Response) => {
    res.redirect(301, '/online-mba/data-science/');
  });
  app.get(['/mba/information-systems-management', '/mba/information-systems-management/'], (req: Request, res: Response) => {
    res.redirect(301, '/online-mba/information-systems/');
  });
  app.get(['/mba/human-resource-management', '/mba/human-resource-management/', '/mba/hr', '/mba/hr/'], (req: Request, res: Response) => {
    res.redirect(301, '/online-mba/human-resource/');
  });
  app.get('/mba/:subpath*', (req: Request, res: Response) => {
    const rawSubpath = req.params.subpath ? `${req.params.subpath}${req.params[0] || ''}` : '';
    const cleanSubpath = rawSubpath.replace(/^\/+|\/+$/g, '');
    res.redirect(301, cleanSubpath ? `/online-mba/${cleanSubpath}/` : '/online-mba/');
  });
  app.get(['/mba', '/mba/'], (req: Request, res: Response) => {
    res.redirect(301, '/online-mba/');
  });

  // 301 Permanent Redirects for all MCA pages
  app.get(['/mca/cyber-security', '/mca/cyber-security/'], (req: Request, res: Response) => {
    res.redirect(301, '/online-mca/cybersecurity/');
  });
  app.get(['/mca/ai-ml', '/mca/ai-ml/'], (req: Request, res: Response) => {
    res.redirect(301, '/online-mca/artificial-intelligence-machine-learning/');
  });
  app.get(['/mca/muj', '/mca/muj/'], (req: Request, res: Response) => {
    res.redirect(301, '/online-mca/manipal-university-jaipur/');
  });
  app.get(['/mca/smu', '/mca/smu/'], (req: Request, res: Response) => {
    res.redirect(301, '/online-mca/sikkim-manipal-university/');
  });
  app.get('/mca/:subpath*', (req: Request, res: Response) => {
    const rawSubpath = req.params.subpath ? `${req.params.subpath}${req.params[0] || ''}` : '';
    const cleanSubpath = rawSubpath.replace(/^\/+|\/+$/g, '');
    res.redirect(301, cleanSubpath ? `/online-mca/${cleanSubpath}/` : '/online-mca/');
  });
  app.get(['/mca', '/mca/'], (req: Request, res: Response) => {
    res.redirect(301, '/online-mca/');
  });

  // Vite Middleware Setup for Dev & Production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Serve public directory files first
    app.use(express.static(path.join(process.cwd(), 'public'), {
      maxAge: '1h',
      immutable: false
    }));
    
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath, {
      maxAge: '1y',
      immutable: true,
      setHeaders: (res: Response, filePath: string) => {
        if (filePath.endsWith('.html')) {
          res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
        } else if (filePath.includes('/assets/') || filePath.match(/\.(js|css|webp|png|jpg|jpeg|svg|woff2|woff|ttf|eot)$/)) {
          res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
        }
      }
    }));
    app.get('*', (req: Request, res: Response) => {
      res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  const server = app.listen(PORT, "0.0.0.0", () => {
    console.log(`Marvell Education server running on http://0.0.0.0:${PORT}`);
  });

  server.on('error', (err: any) => {
    console.error(`[Server Error] Listen error on port ${PORT}:`, err);
  });
}

process.on('uncaughtException', (err) => {
  console.error('[Process] Uncaught exception:', err);
});

process.on('unhandledRejection', (reason) => {
  console.error('[Process] Unhandled rejection:', reason);
});

startServer().catch((err) => {
  console.error('[Server] Failed to start:', err);
});
