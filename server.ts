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
  fbclid?: string;
  gbraid?: string;
  gad_source?: string;
  gad_campaignid?: string;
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
  const xapikey = (process.env.LEADSQUARED_X_API_KEY || "").trim();
  if (!xapikey) {
    throw new Error("Server configuration error: LeadSquared API key is missing.");
  }

  const university = getNormalizedUniversity(lead.university || "", lead.universityCode || "");
  const courseApplyingFor = getAllowedCourse(university, lead.courseName || lead.specialization || "");
  const formattedPhone = formatPhoneWithCountryCode(lead.phone);

  const notesLines = [
    `Course: ${lead.courseName || 'General'} (${university})`,
    lead.courseDegree ? `Degree: ${lead.courseDegree}` : null,
    lead.specialization ? `Specialization: ${lead.specialization}` : null,
    lead.workExperience ? `Work Experience: ${lead.workExperience}` : null,
    lead.formTrigger ? `Form Trigger: ${lead.formTrigger}` : null,
    lead.landingPageUrl || lead.pageUrl ? `Landing URL: ${lead.landingPageUrl || lead.pageUrl}` : null,
    `UTM Source: ${lead.utm_source || ''}`,
    `UTM Medium: ${lead.utm_medium || ''}`,
    `UTM Campaign: ${lead.utm_campaign || ''}`,
    `UTM Term: ${lead.utm_term || ''}`,
    `UTM Content: ${lead.utm_content || ''}`,
    `Placement: ${lead.placement || ''}`,
    `AdGroup: ${lead.utm_adgroup || ''}`,
    `Device: ${lead.utm_device || ''}`,
    `Matchtype: ${lead.matchtype || ''}`,
    `GCLID: ${lead.gclid || ''}`,
    `FBCLID: ${lead.fbclid || ''}`,
    `GBRAID: ${lead.gbraid || ''}`,
    `Gad Source: ${lead.gad_source || ''}`,
    `Gad CampaignID: ${lead.gad_campaignid || ''}`,
    `Submission Timestamp: ${lead.timestamp || new Date().toISOString()}`
  ].filter(Boolean).join('\n');

  const payload = [
    { Attribute: "FirstName", Value: (lead.fullName || "").trim() },
    { Attribute: "EmailAddress", Value: (lead.email || "").trim() },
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

  const endpoint = `https://lappsin21.leadsquared.com/executebylapptoken?name=da_54036_e738136c&stage=Live&xapikey=${encodeURIComponent(xapikey)}`;
  console.info("[Endpoint]:", `https://lappsin21.leadsquared.com/executebylapptoken?name=da_54036_e738136c&stage=Live&xapikey=HIDDEN`);
  console.log("[Flow Trace] 3. LeadSquared API request started.");

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });

    const text = await response.text();
    console.log("[Flow Trace] 4. LeadSquared HTTP status:", response.status);
    console.log("[Flow Trace] 5. LeadSquared response body:", text);
    console.info("----------------------------------------\n");

    if (response.ok) {
      let parsedData: any = null;
      try { parsedData = JSON.parse(text); } catch { parsedData = {}; }
      
      const leadId = parsedData?.leadId || parsedData?.Id || parsedData?.Message?.Id || "lapp-lead-" + Date.now();
      return { success: true, leadId };
    } else {
      console.warn("[CRM Lapp Error] Endpoint returned non-2xx status:", response.status, text);
      return { success: false, message: `Lapp API returned ${response.status}: ${text}` };
    }
  } catch (error: any) {
    console.error("[CRM Lapp Error] Network request failed:", error);
    return { success: false, message: error?.message || "Lapp API network error" };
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

      console.log(`[Flow Trace] 1. Form submission received. University: ${body.university || 'N/A'}, Course: ${body.courseName || 'N/A'}`);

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

      // 2b. Verify LeadSquared API Configuration
      const xapikey = (process.env.LEADSQUARED_X_API_KEY || "").trim();
      if (!xapikey) {
        res.status(500).json({
          success: false,
          message: "Server configuration error: LeadSquared API key is missing on the server."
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
        console.log("[Flow Trace] 2. OTP verification successful.");
      } else {
        console.log("[Flow Trace] 2. Skipping OTP check (Step 1 partial submission).");
      }

      // 4. Trigger and await the Google Sheets backup immediately (guaranteeing write reliability)
      let sheetsBackupSucceeded = false;
      try {
        sheetsBackupSucceeded = await backupToSheets(body);
      } catch (sheetsErr) {
        console.error("[Sheets Backup Error] Early backup failed:", sheetsErr);
      }

      // 5. Send to LeadSquared CRM with a safety timeout (CRM delay/failure won't block response)
      let result: { success: boolean; leadId?: string } = { success: false };
      try {
        const crmTimeout = new Promise<{ success: boolean; leadId?: string }>((resolve) => 
          setTimeout(() => resolve({ success: false, leadId: "lead-timeout-" + Date.now() }), 4500)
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
