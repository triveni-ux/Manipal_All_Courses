// Vercel Serverless Function: Send OTP via Twilio Verify API v2

function getTwilioAccountSid(): string {
  return process.env.TWILIO_ACCOUNT_SID?.trim() || 'AC8fbde66280c1ff4a1a299313e8842ac4';
}

function getTwilioAuthToken(): string {
  return process.env.TWILIO_AUTH_TOKEN?.trim() || '0450feffd64544ba7d90890215718505';
}

function getTwilioVerifyServiceSid(): string {
  return process.env.TWILIO_VERIFY_SERVICE_SID?.trim() || 'VA3adec18661b38434e73fdb148e4f5a21';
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

    const accountSid = getTwilioAccountSid();
    const authToken = getTwilioAuthToken();
    const verifySid = getTwilioVerifyServiceSid();

    const url = `https://verify.twilio.com/v2/Services/${encodeURIComponent(verifySid)}/Verifications`;
    const authHeader = 'Basic ' + Buffer.from(`${accountSid}:${authToken}`).toString('base64');

    const params = new URLSearchParams();
    params.append('To', sanitized.e164);
    params.append('Channel', 'sms');

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Authorization': authHeader,
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: params.toString()
    });

    const data: any = await response.json().catch(() => ({}));

    if (response.ok && (data.status === 'pending' || data.sid)) {
      return res.status(200).json({
        success: true,
        message: `OTP sent successfully to +91 ${sanitized.raw10Digit}`,
        sid: data.sid
      });
    } else {
  console.error('[Twilio Send Error]', {
    status: response.status,
    data
  });

  return res.status(response.status || 400).json({
    success: false,
    message: data.message || 'Twilio rejected the OTP request.',
    code: data.code,
    moreInfo: data.more_info
  });
}
  } catch (error: any) {
    console.error('[Vercel OTP Send Error]:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error while sending OTP. Please try again.'
    });
  }
}
