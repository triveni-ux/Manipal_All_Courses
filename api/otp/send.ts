// Vercel Serverless Function: Send OTP via MSG91 OTP API v5

const MSG91_TIMEOUT_MS = 8000;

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
    const sanitized = sanitizePhoneNumber(phone);

    if (!sanitized.valid) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid 10-digit Indian mobile number.'
      });
    }

    const authKey = process.env.MSG91_AUTH_KEY?.trim();
    const templateId = process.env.MSG91_TEMPLATE_ID?.trim();
    const otpExpiry = process.env.MSG91_OTP_EXPIRY?.trim();
    const otpLength = process.env.MSG91_OTP_LENGTH?.trim() || '6';

    if (!authKey || !templateId) {
      console.error('[MSG91 Send Error] Missing required MSG91_AUTH_KEY or MSG91_TEMPLATE_ID environment variable.');
      return res.status(500).json({
        success: false,
        message: 'OTP service is not configured on the server.'
      });
    }

    const queryParams = new URLSearchParams({
      template_id: templateId,
      mobile: sanitized.msg91Mobile,
      otp_length: otpLength
    });
    if (otpExpiry) {
      queryParams.set('otp_expiry', otpExpiry);
    }

    const url = `https://control.msg91.com/api/v5/otp?${queryParams.toString()}`;
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), MSG91_TIMEOUT_MS);

    let response: Response;
    try {
      response = await fetch(url, {
        method: 'POST',
        headers: {
          'authkey': authKey,
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        signal: controller.signal
      });
    } finally {
      clearTimeout(timeoutId);
    }

    const data: any = await response.json().catch(() => ({}));
    const isSuccess = response.ok && String(data?.type || '').toLowerCase() === 'success';

    if (isSuccess) {
      return res.status(200).json({
        success: true,
        message: `OTP sent successfully to +91 ${sanitized.raw10Digit}`,
        requestId: data.request_id
      });
    }

    const upstreamMessage = typeof data?.message === 'string' && data.message.trim()
      ? data.message.trim()
      : 'Failed to send verification code. Please try again.';

    console.error('[MSG91 Send Error]', {
      status: response.status,
      type: data?.type,
      message: upstreamMessage
    });

    const statusCode = response.ok ? 400 : (response.status || 400);
    return res.status(statusCode).json({
      success: false,
      message: upstreamMessage
    });
  } catch (error: any) {
    console.error('[Vercel OTP Send Error]:', error?.message || error);
    return res.status(500).json({
      success: false,
      message: 'Server error while sending OTP. Please try again.'
    });
  }
}
