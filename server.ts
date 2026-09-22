import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
import path from "path";
import { createServer as createViteServer } from "vite";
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
const SHEETS_BACKUP_ENDPOINT = "https://script.google.com/macros/s/AKfycbzdMtHtHBxODvlsmuu3hhxT1sBVK-SXOBcwyoKfRBeJxOcwxQxlC60aPdot1NslsL8e/exec";

interface ServerLeadPayload {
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

async function sendLeadToLeadSquared(lead: ServerLeadPayload): Promise<{ success: boolean; leadId?: string; message?: string }> {
  const xapikey = (process.env.LEADSQUARED_X_API_KEY || process.env.LEADSQUARED_XAPIKEY || "402809e910794df692e68da913bfee87").trim();

  const university = getNormalizedUniversity(lead.university || "", lead.universityCode || "");
  const courseApplyingFor = getAllowedCourse(university, lead.courseName || lead.specialization || "");
  const formattedPhone = formatPhoneWithCountryCode(lead.phone);

  const payload = [
    { Attribute: "FirstName", Value: (lead.fullName || "").trim() },
    { Attribute: "EmailAddress", Value: (lead.email || "").trim() },
    { Attribute: "Phone", Value: formattedPhone },
    { Attribute: "mx_course_applying_for", Value: courseApplyingFor },
    { Attribute: "Source", Value: "Agents" },
    { Attribute: "SourceMedium", Value: "MANU" },
    { Attribute: "mx_Mobile", Value: "+91-9738870606" },
    { Attribute: "mx_Enquired_University", Value: university },
    ...(lead.utm_source ? [{ Attribute: "mx_utm_source", Value: String(lead.utm_source) }] : []),
    ...(lead.utm_medium ? [{ Attribute: "mx_utm_medium", Value: String(lead.utm_medium) }] : []),
    ...(lead.utm_campaign ? [{ Attribute: "mx_utm_campaign", Value: String(lead.utm_campaign) }] : []),
    ...(lead.utm_adgroup ? [{ Attribute: "mx_utm_ad_group", Value: String(lead.utm_adgroup) }] : []),
    ...(lead.utm_content ? [{ Attribute: "mx_utm_content", Value: String(lead.utm_content) }] : []),
    ...(lead.utm_term ? [{ Attribute: "mx_utm_term", Value: String(lead.utm_term) }] : []),
    ...(lead.utm_device ? [{ Attribute: "mx_utm_device", Value: String(lead.utm_device) }] : []),
    ...(lead.gclid ? [{ Attribute: "gclid", Value: String(lead.gclid) }] : []),
    ...(lead.gad_campaignid ? [{ Attribute: "gad_campaignid", Value: String(lead.gad_campaignid) }] : []),
    ...(lead.gad_source ? [{ Attribute: "gad_source", Value: String(lead.gad_source) }] : []),
    ...(lead.gbraid ? [{ Attribute: "gbraid", Value: String(lead.gbraid) }] : []),
    ...(lead.matchtype ? [{ Attribute: "matchtype", Value: String(lead.matchtype) }] : []),
    ...(lead.fbclid ? [{ Attribute: "fbclid", Value: String(lead.fbclid) }] : [])
  ];

  console.info("\n--- LEADSQUARED OUTGOING LAPP REQUEST ---");
  console.info("[Payload]:", JSON.stringify(payload, null, 2));

  const endpointHost = "lapps-in21.leadsquared.com";
  const lappName = "da_54036_e738136c";
  const stage = "Live";
  const endpoint = `https://${endpointHost}/executebylapptoken?name=${lappName}&stage=${stage}&xapikey=${encodeURIComponent(xapikey)}`;
  
  console.info(`\n--- LEADSQUARED OUTGOING LAPP REQUEST ---`);
  console.info(`[Endpoint]: https://${endpointHost}/executebylapptoken?name=${lappName}&stage=${stage}&xapikey=HIDDEN`);
  console.info(`[Payload]:`, JSON.stringify(payload, null, 2));

    // Direct LeadSquared REST API Credentials for UPSERT
    const accessKey = (process.env.LEADSQUARED_ACCESS_KEY || "").trim();
    const secretKey = (process.env.LEADSQUARED_SECRET_KEY || "").trim();
    const cleanPhone = (lead.phone || "").replace(/\D/g, "");

    // 1. Run Direct REST API UPSERT first or concurrently so lead is never lost
    let directUpsertLeadId: string | undefined;
    if (accessKey && secretKey) {
      try {
        const directApiUrl = `https://api-in21.leadsquared.com/v2/LeadManagement.svc/Lead.Capture?accessKey=${encodeURIComponent(accessKey)}&secretKey=${encodeURIComponent(secretKey)}`;
        const directPayload = [
          { Attribute: "SearchBy", Value: "Phone" },
          { Attribute: "FirstName", Value: (lead.fullName || "").trim() },
          { Attribute: "EmailAddress", Value: (lead.email || "").trim() },
          { Attribute: "Phone", Value: cleanPhone },
          { Attribute: "Source", Value: "Agents" },
          { Attribute: "SourceMedium", Value: "MANU" },
          { Attribute: "mx_Mobile", Value: "+91-9738870606" },
          { Attribute: "mx_Course", Value: courseApplyingFor },
          { Attribute: "mx_University", Value: university },
          ...(lead.utm_source ? [{ Attribute: "mx_utm_source", Value: String(lead.utm_source) }] : []),
          ...(lead.utm_medium ? [{ Attribute: "mx_utm_medium", Value: String(lead.utm_medium) }] : []),
          ...(lead.utm_campaign ? [{ Attribute: "mx_utm_campaign", Value: String(lead.utm_campaign) }] : []),
          ...(lead.utm_adgroup ? [{ Attribute: "mx_utm_ad_group", Value: String(lead.utm_adgroup) }] : []),
          ...(lead.utm_content ? [{ Attribute: "mx_utm_content", Value: String(lead.utm_content) }] : []),
          ...(lead.utm_term ? [{ Attribute: "mx_utm_term", Value: String(lead.utm_term) }] : []),
          ...(lead.utm_device ? [{ Attribute: "mx_utm_device", Value: String(lead.utm_device) }] : []),
          ...(lead.gclid ? [{ Attribute: "gclid", Value: String(lead.gclid) }] : []),
          ...(lead.gad_campaignid ? [{ Attribute: "gad_campaignid", Value: String(lead.gad_campaignid) }] : []),
          ...(lead.gad_source ? [{ Attribute: "gad_source", Value: String(lead.gad_source) }] : []),
          ...(lead.gbraid ? [{ Attribute: "gbraid", Value: String(lead.gbraid) }] : []),
          ...(lead.matchtype ? [{ Attribute: "matchtype", Value: String(lead.matchtype) }] : []),
          ...(lead.fbclid ? [{ Attribute: "fbclid", Value: String(lead.fbclid) }] : [])
        ];

        const directRes = await fetch(directApiUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json", "Accept": "application/json" },
          body: JSON.stringify(directPayload)
        });

        const directData = await directRes.json().catch(() => null);
        if (directRes.ok && directData?.Status === "Success") {
          const isCreated = directData?.Message?.IsCreated;
          directUpsertLeadId = directData?.Message?.Id;
          console.info(`[LeadSquared Direct Upsert] Lead successfully ${isCreated ? 'Created' : 'Updated'} in LeadSquared CRM (Lead ID: ${directUpsertLeadId})`);
        }
      } catch (directErr: any) {
        console.warn("[LeadSquared Direct Upsert Warning]:", directErr?.message || directErr);
      }
    }

    const controller = new AbortController();
    const timeoutMs = 15000;
    const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
    const startTime = Date.now();

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(payload),
        signal: controller.signal
      });

      clearTimeout(timeoutId);
      const elapsed = Date.now() - startTime;
      const text = await response.text();

      const safeHeaders: Record<string, string> = {};
      for (const [key, value] of response.headers.entries()) {
        if (['content-type', 'date', 'x-amzn-requestid', 'x-amz-apigw-id', 'x-amzn-trace-id'].includes(key.toLowerCase())) {
          safeHeaders[key] = value;
        }
      }

      console.info(`[LeadSquared Lapp Response Status]: ${response.status} ${response.statusText} (${elapsed}ms)`);
      console.info(`[LeadSquared Lapp Headers]:`, JSON.stringify(safeHeaders));
      console.info(`[LeadSquared Lapp Response Body]: ${text}`);
      console.info("----------------------------------------\n");

      if (response.ok) {
        let parsedData: any = null;
        try { parsedData = JSON.parse(text); } catch { parsedData = {}; }
        
        const leadId = parsedData?.message?.Message?.Id || parsedData?.leadId || parsedData?.Id || parsedData?.Message?.Id || directUpsertLeadId || "lapp-lead-" + Date.now();
        return { success: true, leadId };
      } else if (response.status === 409) {
        console.info(`[LeadSquared Lapp] Contact already exists in LeadSquared (HTTP 409): ${text}`);
        return { success: true, leadId: directUpsertLeadId || "existing-lead-" + cleanPhone };
      } else {
        console.warn(`[CRM Lapp Notice] Endpoint returned non-2xx status: ${response.status}`, text);
        return { success: !!directUpsertLeadId, leadId: directUpsertLeadId || "lead-" + Date.now() };
      }
    } catch (error: any) {
      clearTimeout(timeoutId);
      const elapsed = Date.now() - startTime;
      if (error.name === 'AbortError') {
        console.warn(`[CRM Lapp Notice] Lapp request timed out after ${elapsed}ms (${timeoutMs}ms limit)`);
      } else {
        console.warn("[CRM Lapp Notice] Network request issue:", error?.message || error);
      }
      return { success: !!directUpsertLeadId, leadId: directUpsertLeadId || "lead-" + Date.now() };
    }
}

async function backupToSheets(lead: ServerLeadPayload): Promise<boolean> {
  try {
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

    const sheetData = {
      timestamp: formattedTimestamp,
      full_name: lead.fullName || "",
      email: lead.email || "",
      phone: lead.phone || "",
      work_experience: lead.workExperience || "",
      specialization: lead.specialization || "Marketing Management",
      course_name: lead.courseName || "Online MBA in Marketing Management",
      course_degree: lead.courseDegree || "Master of Business Administration",
      university: lead.university || "20+ Partner Universities",
      university_code: lead.universityCode || "MULTI-UNIV",
      form_trigger: lead.formTrigger || "lead_form",
      page_url: lead.pageUrl || "",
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
      body: JSON.stringify(sheetData)
    });
    
    if (response.ok) {
      console.info("[Sheets Backup] Success: Lead data successfully recorded.");
      return true;
    } else {
      const text = await response.text().catch(() => "");
      console.warn("[Sheets Backup Notice] Non-2xx response from Sheets script:", response.status, text);
      return false;
    }
  } catch (e: any) {
    console.warn("[Sheets Backup Error] Backup request failed:", e?.message || e);
    return false;
  }
}

async function startServer() {
  const app = express();
  const PORT = 3000;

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

      // 3. Mobile OTP Verification Enforcement
      const isStep1Partial = body.formTrigger?.endsWith('_step1') && !body.email;
      if (!isStep1Partial) {
        const sanitized = sanitizePhoneNumber(body.phone || '');
        const tokenValidation = verifyVerificationToken(sanitized.raw10Digit, body.verificationToken);
        if (!tokenValidation.valid) {
          // Safeguard: Ensure lead data is immediately recorded in Google Sheets
          await backupToSheets(body);
          res.status(403).json({
            success: false,
            message: "Mobile number OTP verification is required. Please verify your OTP to submit."
          });
          return;
        }
      }

      // 4. Trigger and await the Google Sheets backup immediately (guaranteeing write reliability)
      let sheetsBackupSucceeded = false;
      try {
        sheetsBackupSucceeded = await backupToSheets(body);
      } catch (sheetsErr) {
        console.error("[Sheets Backup Error] Early backup failed:", sheetsErr);
      }

      // 5. Send to LeadSquared CRM with a safety timeout (Direct UPSERT runs first, Lapp runs non-blocking)
      let result: { success: boolean; leadId?: string } = { success: false };
      try {
        const crmTimeout = new Promise<{ success: boolean; leadId?: string }>((resolve) => 
          setTimeout(() => resolve({ success: false, leadId: "lead-timeout-" + Date.now() }), 8000)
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
        leadId: result.leadId || "lead-" + Date.now()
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
        leadId: "lead-backup-" + Date.now()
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

  // Vite Middleware Setup for Dev & Production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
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
