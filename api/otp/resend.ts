// Vercel Serverless Function: Resend OTP via Twilio Verify API v2

const TWILIO_TIMEOUT_MS = 8000;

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

export default async function handler(req: any, res: any) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PATCH, DELETE, PUT');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, Accept, X-Requested-With, Origin, X-CSRF-Token, X-Api-Version');
  res.setHeader('Access-Control-Max-Age', '86400');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({
      success: false,
      message: 'Method Not Allowed',
      error: 'Method not allowed'
    });
  }

  try {
    let body = req.body;
    if (typeof body === 'string') {
      try {
        body = JSON.parse(body);
      } catch {
        return res.status(400).json({
          success: false,
          message: 'Invalid JSON payload',
          error: 'Invalid JSON payload'
        });
      }
    }

    const phone = body?.phone || '';
    if (!phone) {
      return res.status(400).json({
        success: false,
        message: 'Phone number required',
        error: 'Phone number required'
      });
    }

    const sanitized = sanitizePhoneNumber(phone);
    if (!sanitized.valid) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid 10-digit Indian mobile number.',
        error: 'Invalid Indian mobile number'
      });
    }

    const accountSid = process.env.TWILIO_ACCOUNT_SID?.trim();
    const authToken = process.env.TWILIO_AUTH_TOKEN?.trim();
    const verifyServiceSid = process.env.TWILIO_VERIFY_SERVICE_SID?.trim();

    if (!accountSid || !authToken || !verifyServiceSid) {
      console.error('[Twilio Resend Error] Missing required Twilio environment variables.');
      return res.status(500).json({
        success: false,
        message: 'OTP service is not configured on the server. Please configure Twilio environment variables.',
        error: 'Twilio configuration is missing on the server'
      });
    }

    const authHeader = 'Basic ' + Buffer.from(`${accountSid}:${authToken}`).toString('base64');
    const url = `https://verify.twilio.com/v2/Services/${encodeURIComponent(verifyServiceSid)}/Verifications`;

    const params = new URLSearchParams();
    params.append('To', sanitized.e164);
    params.append('Channel', 'sms');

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

    if (response.ok && (data.status === 'pending' || data.sid)) {
      return res.status(200).json({
        success: true,
        message: `OTP resent successfully to +91 ${sanitized.raw10Digit}`,
        sid: data.sid
      });
    }

    const upstreamMessage = typeof data?.message === 'string' && data.message.trim()
      ? data.message.trim()
      : 'Twilio rejected the resend request';

    console.error('[Twilio Resend Error]', {
      status: response.status,
      code: data?.code,
      message: upstreamMessage
    });

    return res.status(response.status || 400).json({
      success: false,
      message: upstreamMessage,
      error: upstreamMessage,
      code: data?.code
    });
  } catch (error: any) {
    console.error('[Vercel OTP Resend Error]:', error?.message || error);
    return res.status(500).json({
      success: false,
      message: 'Server error while resending OTP. Please try again.',
      error: error?.message || 'Failed to resend OTP'
    });
  }
}