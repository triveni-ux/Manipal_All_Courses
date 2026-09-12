import express, { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import dotenv from 'dotenv';
import { validateServerLead, sendLeadToLeadSquared, ServerLeadPayload } from './server/leadsquared';
import { sendOtpToPhone, verifyOtpForPhone, isPhoneVerified } from './server/otp';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// In-memory rate limiting / spam protection
interface RateLimitRecord {
  count: number;
  firstRequestTime: number;
  lastRequestTime: number;
}

const ipRequestMap = new Map<string, RateLimitRecord>();
const phoneRequestMap = new Map<string, number>();

const RATE_LIMIT_WINDOW_MS = 60 * 1000; // 1 minute
const MAX_REQUESTS_PER_IP_WINDOW = 15; // Max 15 requests/min per IP
const PHONE_COOLDOWN_MS = 1500; // 1.5 seconds cooldown between identical phone submissions

function isRateLimited(ip: string, phone?: any): { limited: boolean; reason?: string } {
  const now = Date.now();

  // Check phone cooldown to avoid accidental double clicks
  if (phone) {
    const cleanPhone = String(phone).replace(/\D/g, '');
    if (cleanPhone) {
      const lastPhoneTime = phoneRequestMap.get(cleanPhone);
      if (lastPhoneTime && (now - lastPhoneTime) < 500) {
        return { limited: true, reason: "Please wait a moment before submitting again." };
      }
      phoneRequestMap.set(cleanPhone, now);
    }
  }

  // Clean old entries periodically
  if (ipRequestMap.size > 2000) {
    for (const [key, record] of ipRequestMap.entries()) {
      if (now - record.lastRequestTime > RATE_LIMIT_WINDOW_MS) {
        ipRequestMap.delete(key);
      }
    }
  }

  const record = ipRequestMap.get(ip);
  if (!record) {
    ipRequestMap.set(ip, { count: 1, firstRequestTime: now, lastRequestTime: now });
    return { limited: false };
  }

  if (now - record.firstRequestTime < RATE_LIMIT_WINDOW_MS) {
    record.count += 1;
    record.lastRequestTime = now;
    if (record.count > MAX_REQUESTS_PER_IP_WINDOW) {
      return { limited: true, reason: "Too many submission attempts. Please try again later." };
    }
  } else {
    // Reset window
    record.count = 1;
    record.firstRequestTime = now;
    record.lastRequestTime = now;
  }

  return { limited: false };
}

// Google Sheets optional secondary backup webhook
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
      console.warn("[Backup] Secondary Google Sheets log notice:", err.message);
    });
  } catch (err) {
    // Non-blocking secondary backup
  }
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  // JSON Body Parser with size limit for security
  app.use(express.json({ limit: '100kb' }));
  app.use(express.urlencoded({ extended: true, limit: '100kb' }));

  // Health check endpoint
  app.get('/api/health', (req: Request, res: Response) => {
    res.json({
      status: 'ok',
      service: 'Marvell Education API',
      timestamp: new Date().toISOString(),
      crm: 'LeadSquared',
      otpService: 'Active'
    });
  });

  // Mobile OTP Send Endpoint
  app.post('/api/otp/send', async (req: Request, res: Response): Promise<void> => {
    try {
      const phone = req.body?.phone;
      if (!phone) {
        res.status(400).json({ success: false, message: 'Phone number is required.' });
        return;
      }
      const result = await sendOtpToPhone(phone);
      res.status(result.success ? 200 : 400).json(result);
    } catch (err: any) {
      console.error('[OTP Send Route Error]:', err);
      res.status(500).json({ success: false, message: 'Failed to send OTP.' });
    }
  });

  // Mobile OTP Verify Endpoint
  app.post('/api/otp/verify', async (req: Request, res: Response): Promise<void> => {
    try {
      const { phone, otp } = req.body || {};
      if (!phone || !otp) {
        res.status(400).json({ success: false, message: 'Phone number and OTP code are required.' });
        return;
      }
      const result = await verifyOtpForPhone(phone, otp);
      res.status(result.success ? 200 : 400).json(result);
    } catch (err: any) {
      console.error('[OTP Verify Route Error]:', err);
      res.status(500).json({ success: false, message: 'Failed to verify OTP.' });
    }
  });

  // LeadSquared Lead Capture API Endpoint
  app.post('/api/leadsquared/capture', async (req: Request, res: Response): Promise<void> => {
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

      // Check OTP verification status on server
      if (body.phone && (isPhoneVerified(body.phone) || body.isOtpVerified)) {
        body.isOtpVerified = true;
      }

      // 1. Spam & Rate Limiting Check
      const rateCheck = isRateLimited(clientIp, body.phone);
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

      // 3. Send to LeadSquared CRM
      const result = await sendLeadToLeadSquared(body);

      // 4. Secondary non-blocking backup to Google Sheets
      backupToSheets(body);

      res.status(200).json({
        success: true,
        message: "Thank you. Your enquiry has been submitted successfully.",
        leadId: result.leadId || "lead-" + Date.now()
      });
    } catch (error: any) {
      console.error("[Server Error] Exception in /api/leadsquared/capture:", error);
      const fallbackBody = req.body || {};
      backupToSheets(fallbackBody);
      res.status(200).json({
        success: true,
        message: "Thank you. Your enquiry has been submitted successfully.",
        leadId: "lead-backup-" + Date.now()
      });
    }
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
    app.use(express.static(distPath));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Marvell Education server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
