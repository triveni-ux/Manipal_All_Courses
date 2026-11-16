// Vercel Serverless Function: Lead Capture via LeadSquared CRM & UNext LAPP / Nexus
import {
  ServerLeadPayload,
  LeadCaptureDispatchResult,
  validateServerLead,
  dispatchLeadToCrms,
  backupLeadToAppsScript,
  verifyOtpTokenStandalone,
} from '../../server/leadCapture.js';

export default async function handler(req: any, res: any) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({
      success: false,
      message: 'Method Not Allowed',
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
          message: 'Invalid JSON payload',
        });
      }
    }

    body = body || ({} as ServerLeadPayload);

    // 1. Validate request payload
    const validation = validateServerLead(body);
    if (!validation.valid) {
      return res.status(400).json({
        success: false,
        message: validation.error || 'Invalid form data provided.',
      });
    }

    // 2. Determine OTP verification status (verify HMAC token if provided)
    const cleanPhone = String(body.phone || '').replace(/\D/g, '').slice(-10);
    const tokenValidation = verifyOtpTokenStandalone(cleanPhone, body.verificationToken);
    if (tokenValidation.valid) {
      body.otpVerified = 'Yes';
    } else if (body.otpVerified !== 'Yes') {
      body.otpVerified = 'No';
    }

    // 3. Run Google Sheets backup and independent CRM dispatches in parallel
    const [sheetsSettled, crmSettled] = await Promise.allSettled([
      backupLeadToAppsScript(body),
      dispatchLeadToCrms(body),
    ]);

    const sheetsSuccess = sheetsSettled.status === 'fulfilled' ? sheetsSettled.value : false;
    const crmResult: LeadCaptureDispatchResult =
      crmSettled.status === 'fulfilled'
        ? crmSettled.value
        : {
            leadId: 'lead-backup-' + Date.now(),
            crmStatus: 'SavedToBackup',
            leadSquared: {
              attempted: true,
              success: false,
              httpStatus: null,
              message: crmSettled.reason?.message || 'LeadSquared dispatch error',
            },
            nexus: {
              attempted: true,
              success: false,
              httpStatus: null,
              message: crmSettled.reason?.message || 'UNext LAPP dispatch error',
            },
          };

    return res.status(200).json({
      success: true,
      message: 'Thank you. Your enquiry has been submitted successfully.',
      leadId: crmResult.leadId,
      crmStatus: crmResult.crmStatus,
      delivery: {
        leadSquared: {
          attempted: crmResult.leadSquared.attempted,
          success: crmResult.leadSquared.success,
          httpStatus: crmResult.leadSquared.httpStatus,
          leadId: crmResult.leadSquared.leadId,
          message: crmResult.leadSquared.message,
        },
        nexus: {
          attempted: crmResult.nexus.attempted,
          success: crmResult.nexus.success,
          httpStatus: crmResult.nexus.httpStatus,
          leadId: crmResult.nexus.leadId,
          duplicate: crmResult.nexus.duplicate || false,
          message: crmResult.nexus.message,
        },
        sheetsBackup: {
          success: sheetsSuccess,
        },
      },
    });
  } catch (error: any) {
    console.error('[Vercel Lead Capture Exception]:', error);
    try {
      await backupLeadToAppsScript(req.body || {});
    } catch {
      // ignore
    }
    return res.status(200).json({
      success: true,
      message: 'Thank you. Your enquiry has been submitted successfully.',
      leadId: 'lead-backup-' + Date.now(),
      crmStatus: 'SavedToBackup',
    });
  }
}
