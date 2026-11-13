// Vercel Serverless Function: Verify OTP via MSG91 OTP API v5
import crypto from 'crypto';

const MSG91_TIMEOUT_MS = 8000;

function getOtpSecret(): string {
  return process.env.OTP_VERIFICATION_SECRET?.trim() || 'marvell-twilio-otp-secret-key-2026';
}

function sanitizePhoneNumber(phone: string): { raw10Digit: string; msg91Mobile: string; valid: boolean } {
  const digits = (phone || '').replace(/\D/g, '');
  let raw10 = '';
  if (digits.length === 10) {
    raw10 = digits;
  } else if (digits.length === 12 && digits.startsWith('91')) {
    raw10 = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith('0')) {
    raw10 = digits.slice(1);
  } else if (digits.length > 10) {
    raw10 = digits.slice(-10);
  }

  const valid = /^[6-9]\d{9}$/.test(raw10);
  const msg91Mobile = valid ? `91${raw10}` : '';
  return { raw10Digit: raw10, msg91Mobile, valid };
}

function createVerificationToken(phone10Digit: string): string {
  const timestamp = Date.now();
  const secret = getOtpSecret();
  const payload = `${phone10Digit}:${timestamp}`;
  const hmac = crypto.createHmac('sha256', secret).update(payload).digest('hex');
  return Buffer.from(JSON.stringify({ phone: phone10Digit, ts: timestamp, sig: hmac })).toString('base64');
}

export default async function handler(req: any, res: any) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PATCH, DELETE, PUT');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, Accept, X-Requested-With, Origin, X-CSRF-Token, X-Api-Version');
  res.setHeader('Access-Control-Max-Age', '86400');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method Not Allowed' });
  }

  try {
    let body = req.body;
    if (typeof body === 'string') {
      try {
        body = JSON.parse(body);
      } catch {
        return res.status(400).json({ success: false, message: 'Invalid JSON payload' });
      }
    }

    const phone = body?.phone || '';
    const otp = String(body?.otp || '').trim().replace(/\D/g, '');

    const sanitized = sanitizePhoneNumber(phone);
    if (!sanitized.valid) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid 10-digit Indian mobile number.'
      });
    }

    if (!otp || otp.length < 4 || otp.length > 8) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a valid OTP code.'
      });
    }

    const authKey = process.env.MSG91_AUTH_KEY?.trim();
    if (!authKey) {
      console.error('[MSG91 Verify Error] Missing required MSG91_AUTH_KEY environment variable.');
      return res.status(500).json({
        success: false,
        message: 'OTP verification service is not configured on the server.'
      });
    }

    const queryParams = new URLSearchParams({
      mobile: sanitized.msg91Mobile,
      otp
    });

    const url = `https://control.msg91.com/api/v5/otp/verify?${queryParams.toString()}`;
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), MSG91_TIMEOUT_MS);

    let response: Response;
    try {
      response = await fetch(url, {
        method: 'GET',
        headers: {
          'authkey': authKey,
          'Accept': 'application/json'
        },
        signal: controller.signal
      });
    } finally {
      clearTimeout(timeoutId);
    }

    const data: any = await response.json().catch(() => ({}));
    const isVerified = response.ok && String(data?.type || '').toLowerCase() === 'success';

    if (isVerified) {
      const token = createVerificationToken(sanitized.raw10Digit);
      return res.status(200).json({
        success: true,
        message: 'Mobile number verified successfully.',
        verificationToken: token
      });
    }

    const rawMsg = typeof data?.message === 'string' ? data.message.trim() : '';
    const lowerMsg = rawMsg.toLowerCase();
    let userMessage = 'Incorrect OTP code. Please check and try again.';

    if (lowerMsg.includes('expired')) {
      userMessage = "Verification code expired. Please click 'Resend OTP' to receive a new code.";
    } else if (lowerMsg.includes('max') && lowerMsg.includes('attempt')) {
      userMessage = "Maximum verification attempts reached. Please click 'Resend OTP' for a new code.";
    } else if (lowerMsg.includes('not match') || lowerMsg.includes('invalid otp')) {
      userMessage = 'Incorrect OTP code. Please check and try again.';
    } else if (rawMsg) {
      userMessage = rawMsg;
    }

    console.warn('[MSG91 Verify Rejected]', {
      status: response.status,
      type: data?.type,
      message: rawMsg || userMessage
    });

    const statusCode = response.ok ? 400 : (response.status || 400);
    return res.status(statusCode).json({
      success: false,
      message: userMessage
    });
  } catch (error: any) {
    console.error('[Vercel OTP Verify Error]:', error?.message || error);
    return res.status(500).json({
      success: false,
      message: 'Server error while verifying OTP. Please try again.'
    });
  }
}
