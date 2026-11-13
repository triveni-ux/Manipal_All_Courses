// Vercel Serverless Function: Verify OTP via Twilio Verify API v2 (VerificationCheck)
import crypto from 'crypto';

const TWILIO_TIMEOUT_MS = 8000;

function getOtpSecret(): string {
  return process.env.OTP_VERIFICATION_SECRET?.trim() || 'marvell-twilio-otp-secret-key-2026';
}

function sanitizePhoneNumber(phone: string): { raw10Digit: string; e164: string; valid: boolean } {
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
  const e164 = valid ? `+91${raw10}` : '';
  return { raw10Digit: raw10, e164, valid };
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

    const accountSid = process.env.TWILIO_ACCOUNT_SID?.trim();
    const authToken = process.env.TWILIO_AUTH_TOKEN?.trim();
    const verifySid = process.env.TWILIO_VERIFY_SERVICE_SID?.trim();

    if (!accountSid || !authToken || !verifySid) {
      console.error('[Twilio Verify Error] Missing required Twilio environment variables.');
      return res.status(500).json({
        success: false,
        message: 'OTP verification service is not configured on the server. Please configure Twilio environment variables.'
      });
    }

    const url = `https://verify.twilio.com/v2/Services/${encodeURIComponent(verifySid)}/VerificationCheck`;
    const authHeader = 'Basic ' + Buffer.from(`${accountSid}:${authToken}`).toString('base64');

    const params = new URLSearchParams();
    params.append('To', sanitized.e164);
    params.append('Code', otp);

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), TWILIO_TIMEOUT_MS);

    let response: Response;
    try {
      response = await fetch(url, {
        method: 'POST',
        headers: {
          'Authorization': authHeader,
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: params.toString(),
        signal: controller.signal
      });
    } finally {
      clearTimeout(timeoutId);
    }

    const data: any = await response.json().catch(() => ({}));

    if (response.ok && (data.status === 'approved' || data.valid === true)) {
      const token = createVerificationToken(sanitized.raw10Digit);
      return res.status(200).json({
        success: true,
        message: 'Mobile number verified successfully.',
        verificationToken: token
      });
    }

    let userMessage = 'Incorrect OTP code. Please check and try again.';
    if (data?.code === 20404 || (typeof data?.message === 'string' && data.message.toLowerCase().includes('not found'))) {
      userMessage = "Verification code expired or not found. Please click 'Resend OTP' to receive a new code.";
    } else if (data?.code === 60202 || (typeof data?.message === 'string' && data.message.toLowerCase().includes('max check attempts'))) {
      userMessage = "Maximum verification attempts reached. Please click 'Resend OTP' for a new code.";
    } else if (data?.status === 'pending') {
      userMessage = 'Incorrect verification code. Please enter the 6-digit code received on your phone.';
    } else if (data?.message && typeof data.message === 'string') {
      userMessage = data.message;
    }

    console.warn('[Twilio Verify Rejected]', {
      status: response.status,
      code: data?.code,
      twilioStatus: data?.status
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
