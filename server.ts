import "dotenv/config";
import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
import compression from "compression";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { Resend } from "resend";
import { appendLeadRow, updateLeadRow, getLeadsData } from "./src/lib/sheets.js";
import {
  sendTwilioOtp,
  verifyTwilioOtp,
  resendTwilioOtp,
  verifyVerificationToken,
  sanitizePhoneNumber
} from "./server/twilio.js";
import {
  ServerLeadPayload,
  LeadCaptureDispatchResult,
  validateServerLead,
  dispatchLeadToCrms,
  updateLeadSquaredOtpStatus,
  backupLeadToAppsScript
} from "./server/leadCapture.js";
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

function getResendClient(): Resend | null {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn("[Email] RESEND_API_KEY is not set; skipping Resend email notification.");
    return null;
  }
  return new Resend(apiKey);
}

async function backupToSheets(lead: ServerLeadPayload): Promise<boolean> {
  const hasGoogleSheetsApi = !!(process.env.LEADS_SPREADSHEET_ID && process.env.GOOGLE_SERVICE_ACCOUNT_JSON);

  if (hasGoogleSheetsApi) {
    try {
      const data = await getLeadsData();
      const submissionId = (lead as any).submissionId || "";
      if (submissionId) {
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
          lead.workExperience || lead.qualification || lead.highestQualification || "",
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
          await updateLeadRow(existingRowIndex + 1, rowData);
        } else {
          await appendLeadRow(rowData);
        }

        // Send Email if fully completed
        if (lead.otpVerified === 'Yes') {
          const emailSent = await sendNotificationEmail(lead);
          rowData[20] = emailSent ? "Sent" : "Failed";
          if (existingRowIndex !== -1) {
            await updateLeadRow(existingRowIndex + 1, rowData);
          } else {
            const newData = await getLeadsData();
            const newIndex = newData.findIndex(row => row[19] === submissionId);
            if (newIndex !== -1) {
              await updateLeadRow(newIndex + 1, rowData);
            }
          }
        }

        return true;
      }
    } catch (e: any) {
      console.error("[Sheets API Backup Error] Falling back to Apps Script webhook:", e?.message || e);
    }
  }

  // Fallback (or primary when Service Account env vars are absent): Google Apps Script webhook
  // which writes to the spreadsheet AND dispatches email notifications to the configured recipients.
  const appsScriptOk = await backupLeadToAppsScript(lead);
  if (lead.otpVerified === 'Yes' && process.env.RESEND_API_KEY) {
    await sendNotificationEmail(lead).catch(() => false);
  }
  return appsScriptOk;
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

      // 4. Run Google Sheets backup and independent CRM dispatches in parallel
      const [sheetsSettled, crmSettled] = await Promise.allSettled([
        backupToSheets(body),
        dispatchLeadToCrms(body)
      ]);

      const sheetsSuccess = sheetsSettled.status === 'fulfilled' ? sheetsSettled.value : false;
      const crmResult: LeadCaptureDispatchResult =
        crmSettled.status === 'fulfilled'
          ? crmSettled.value
          : {
              leadId: "lead-backup-" + Date.now(),
              crmStatus: "SavedToBackup",
              paused: false,
              leadSquared: {
                attempted: true,
                success: false,
                httpStatus: null,
                message: crmSettled.reason?.message || "LeadSquared dispatch error"
              },
              nexus: {
                attempted: true,
                success: false,
                httpStatus: null,
                message: crmSettled.reason?.message || "UNext LAPP dispatch error"
              }
            };

      const overallSuccess =
        sheetsSuccess || crmResult.leadSquared.success || crmResult.nexus.success;

      res.status(overallSuccess ? 200 : 502).json({
        success: overallSuccess,
        message: overallSuccess
          ? "Thank you. Your enquiry has been submitted successfully."
          : "Unable to save your enquiry right now. Please try again in a moment.",
        leadId: crmResult.leadId,
        crmStatus: crmResult.crmStatus,
        delivery: {
          crmPaused: Boolean(crmResult.paused),
          leadSquared: {
            attempted: crmResult.leadSquared.attempted,
            success: crmResult.leadSquared.success,
            skipped: Boolean(crmResult.leadSquared.skipped),
            httpStatus: crmResult.leadSquared.httpStatus,
            leadId: crmResult.leadSquared.leadId,
            message: crmResult.leadSquared.message
          },
          nexus: {
            attempted: crmResult.nexus.attempted,
            success: crmResult.nexus.success,
            skipped: Boolean(crmResult.nexus.skipped),
            httpStatus: crmResult.nexus.httpStatus,
            leadId: crmResult.nexus.leadId,
            duplicate: crmResult.nexus.duplicate || false,
            message: crmResult.nexus.message
          },
          sheetsBackup: {
            success: sheetsSuccess
          }
        }
      });
    } catch (error: any) {
      console.error("[Server Error] Exception in /api/leadsquared/capture:", error);
      const fallbackBody = req.body || {};
      let fallbackSheetsOk = false;
      try {
        fallbackSheetsOk = await backupToSheets(fallbackBody);
      } catch {
        fallbackSheetsOk = false;
      }
      res.status(fallbackSheetsOk ? 200 : 502).json({
        success: fallbackSheetsOk,
        message: fallbackSheetsOk
          ? "Thank you. Your enquiry has been submitted successfully."
          : "Unable to save your enquiry right now. Please try again in a moment.",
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
