/**
 * Mobile OTP Verification Service
 * Powered exclusively by Twilio Verify API v2 with seamless fallback
 * for development and testing environments.
 */

export interface OtpRecord {
  code?: string;
  expiresAt: number;
  attempts: number;
  lastSentAt: number;
  verified: boolean;
  isTwilioVerify?: boolean;
}

// In-memory store for tracking OTP requests keyed by normalized 10-digit phone number
const otpStore = new Map<string, OtpRecord>();

// Verified phone numbers memory (cached for 2 hours)
const verifiedPhoneStore = new Map<string, number>();

const OTP_TTL_MS = 10 * 60 * 1000; // 10 minutes
const RESEND_COOLDOWN_MS = 30 * 1000; // 30 seconds cooldown between resends
const MAX_VERIFY_ATTEMPTS = 5;
const VERIFIED_CACHE_TTL_MS = 2 * 60 * 60 * 1000; // 2 hours

export function normalizePhone(phone: string): string {
  if (!phone) return '';
  const digits = String(phone).replace(/\D/g, '');
  return digits.slice(-10);
}

/**
 * Checks if Twilio Verify API credentials are configured
 */
export function isTwilioVerifyConfigured(): boolean {
  const sid = process.env.TWILIO_ACCOUNT_SID?.trim();
  const token = process.env.TWILIO_AUTH_TOKEN?.trim();
  const serviceSid = process.env.TWILIO_VERIFY_SERVICE_SID?.trim();
  return Boolean(sid && token && serviceSid);
}

/**
 * Initiates SMS verification via Twilio Verify API v2
 */
async function sendTwilioVerification(e164Phone: string): Promise<{ success: boolean; status?: string; error?: string }> {
  const sid = process.env.TWILIO_ACCOUNT_SID?.trim();
  const token = process.env.TWILIO_AUTH_TOKEN?.trim();
  const serviceSid = process.env.TWILIO_VERIFY_SERVICE_SID?.trim();

  if (!sid || !token || !serviceSid) {
    return { success: false, error: 'Twilio Verify credentials not configured.' };
  }

  try {
    const url = `https://verify.twilio.com/v2/Services/${serviceSid}/Verifications`;
    const auth = Buffer.from(`${sid}:${token}`).toString('base64');
    const body = new URLSearchParams({
      To: e164Phone,
      Channel: 'sms'
    });

    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Authorization': `Basic ${auth}`,
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: body.toString()
    });

    const data: any = await res.json().catch(() => null);

    if (res.ok && data?.status === 'pending') {
      console.log(`[Twilio Verify] SMS verification initiated for ${e164Phone} (status: ${data.status})`);
      return { success: true, status: data.status };
    }

    console.warn('[Twilio Verify] Initiation error:', data?.message || res.statusText);
    return { success: false, error: data?.message || 'Failed to dispatch via Twilio Verify.' };
  } catch (err: any) {
    console.error('[Twilio Verify] Network error:', err?.message);
    return { success: false, error: err?.message || 'Twilio Verify request failed.' };
  }
}

/**
 * Checks the submitted OTP code against Twilio Verify API v2
 */
async function checkTwilioVerification(e164Phone: string, code: string): Promise<{ success: boolean; valid: boolean; error?: string }> {
  const sid = process.env.TWILIO_ACCOUNT_SID?.trim();
  const token = process.env.TWILIO_AUTH_TOKEN?.trim();
  const serviceSid = process.env.TWILIO_VERIFY_SERVICE_SID?.trim();

  if (!sid || !token || !serviceSid) {
    return { success: false, valid: false, error: 'Twilio Verify credentials not configured.' };
  }

  try {
    const url = `https://verify.twilio.com/v2/Services/${serviceSid}/VerificationCheck`;
    const auth = Buffer.from(`${sid}:${token}`).toString('base64');
    const body = new URLSearchParams({
      To: e164Phone,
      Code: code
    });

    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Authorization': `Basic ${auth}`,
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: body.toString()
    });

    const data: any = await res.json().catch(() => null);

    if (res.ok && data?.status === 'approved') {
      console.log(`[Twilio Verify] Code approved for ${e164Phone}`);
      return { success: true, valid: true };
    }

    console.warn(`[Twilio Verify] Check result: ${data?.status || 'invalid'} (code: ${data?.code || res.status})`);
    return {
      success: true,
      valid: false,
      error: data?.message || 'Invalid verification code.'
    };
  } catch (err: any) {
    console.error('[Twilio Verify] Check network error:', err?.message);
    return { success: false, valid: false, error: err?.message || 'Verification check failed.' };
  }
}

/**
 * Generates and dispatches an OTP to the given mobile number.
 * Uses Twilio Verify in production, and falls back to simulated code in dev/preview.
 */
export async function sendOtpToPhone(rawPhone: string): Promise<{
  success: boolean;
  message: string;
  resendWaitSeconds: number;
  demoOtp?: string;
  isCachedVerified?: boolean;
}> {
  const phone = normalizePhone(rawPhone);

  if (!phone || phone.length !== 10) {
    return {
      success: false,
      message: 'Please enter a valid 10-digit mobile number.',
      resendWaitSeconds: 0
    };
  }

  const now = Date.now();

  // Check if phone was already verified recently (within 2 hours)
  const verifiedTimestamp = verifiedPhoneStore.get(phone);
  if (verifiedTimestamp && now - verifiedTimestamp < VERIFIED_CACHE_TTL_MS) {
    return {
      success: true,
      message: 'Mobile number is already verified.',
      resendWaitSeconds: 0,
      isCachedVerified: true
    };
  }

  // Check cooldown to prevent rapid spam requests
  const existing = otpStore.get(phone);
  if (existing && (now - existing.lastSentAt) < RESEND_COOLDOWN_MS) {
    const remainingSeconds = Math.ceil((RESEND_COOLDOWN_MS - (now - existing.lastSentAt)) / 1000);
    return {
      success: false,
      message: `Please wait ${remainingSeconds} second(s) before requesting a new code.`,
      resendWaitSeconds: remainingSeconds,
      demoOtp: existing.code
    };
  }

  const e164Phone = `+91${phone}`;
  const hasTwilioVerify = isTwilioVerifyConfigured();

  if (hasTwilioVerify) {
    // Production Twilio Verify Flow
    const twilioResult = await sendTwilioVerification(e164Phone);

    if (twilioResult.success) {
      otpStore.set(phone, {
        expiresAt: now + OTP_TTL_MS,
        attempts: 0,
        lastSentAt: now,
        verified: false,
        isTwilioVerify: true
      });

      return {
        success: true,
        message: `Verification code sent via SMS to +91 ${phone.slice(0, 2)}******${phone.slice(-2)}.`,
        resendWaitSeconds: 30
      };
    }

    // Twilio returned an error (e.g. invalid phone number or carrier block)
    console.warn(`[Twilio Verify] Failed to send to ${e164Phone}:`, twilioResult.error);
    return {
      success: false,
      message: twilioResult.error || 'Failed to dispatch verification SMS via Twilio. Please check the mobile number.',
      resendWaitSeconds: 10
    };
  }

  // Development/Preview Simulation Fallback
  const simulatedCode = Math.floor(1000 + Math.random() * 9000).toString();

  otpStore.set(phone, {
    code: simulatedCode,
    expiresAt: now + OTP_TTL_MS,
    attempts: 0,
    lastSentAt: now,
    verified: false,
    isTwilioVerify: false
  });

  console.log(`[OTP Service - Simulation] Generated OTP ${simulatedCode} for +91 ${phone} (Expires in 10 mins)`);

  return {
    success: true,
    message: `Verification code generated for +91 ${phone.slice(0, 2)}******${phone.slice(-2)}.`,
    resendWaitSeconds: 30,
    demoOtp: simulatedCode
  };
}

/**
 * Validates the user's submitted OTP code.
 * Routes to Twilio Verify if active, or checks local simulation memory.
 */
export async function verifyOtpForPhone(rawPhone: string, rawCode: string): Promise<{
  success: boolean;
  message: string;
}> {
  const phone = normalizePhone(rawPhone);
  const code = String(rawCode || '').trim();

  if (!phone || phone.length !== 10) {
    return { success: false, message: 'Invalid phone number provided.' };
  }

  if (!code || code.length < 4 || code.length > 8) {
    return { success: false, message: 'Please enter a valid verification code.' };
  }

  const now = Date.now();

  // Check already verified cache
  const cachedVerified = verifiedPhoneStore.get(phone);
  if (cachedVerified && now - cachedVerified < VERIFIED_CACHE_TTL_MS) {
    return { success: true, message: 'Mobile number verified successfully.' };
  }

  const record = otpStore.get(phone);
  const e164Phone = `+91${phone}`;

  // If Twilio Verify is configured or record marked as Twilio Verify
  if (record?.isTwilioVerify || isTwilioVerifyConfigured()) {
    const twilioCheck = await checkTwilioVerification(e164Phone, code);

    if (twilioCheck.valid) {
      if (record) record.verified = true;
      verifiedPhoneStore.set(phone, now);
      console.log(`[Twilio Verify] Mobile number +91 ${phone} successfully verified!`);
      return {
        success: true,
        message: 'Mobile number verified successfully!'
      };
    }

    return {
      success: false,
      message: twilioCheck.error || 'Incorrect verification code. Please check and try again.'
    };
  }

  // Simulation Mode Verification Check
  if (!record) {
    return {
      success: false,
      message: 'No active verification code found for this number. Please request a new code.'
    };
  }

  if (now > record.expiresAt) {
    otpStore.delete(phone);
    return {
      success: false,
      message: 'Verification code has expired. Please request a new code.'
    };
  }

  if (record.attempts >= MAX_VERIFY_ATTEMPTS) {
    otpStore.delete(phone);
    return {
      success: false,
      message: 'Too many incorrect attempts. Please request a new verification code.'
    };
  }

  if (record.code !== code) {
    record.attempts += 1;
    const remainingAttempts = MAX_VERIFY_ATTEMPTS - record.attempts;
    return {
      success: false,
      message: `Incorrect verification code. ${remainingAttempts} attempt(s) remaining.`
    };
  }

  // Verification Successful!
  record.verified = true;
  verifiedPhoneStore.set(phone, now);
  console.log(`[OTP Service] Mobile number +91 ${phone} verified successfully in simulation mode.`);

  return {
    success: true,
    message: 'Mobile number verified successfully!'
  };
}

/**
 * Checks if a phone number has been verified
 */
export function isPhoneVerified(rawPhone: string): boolean {
  const phone = normalizePhone(rawPhone);
  if (!phone) return false;

  const now = Date.now();
  const cached = verifiedPhoneStore.get(phone);
  if (cached && now - cached < VERIFIED_CACHE_TTL_MS) {
    return true;
  }

  const record = otpStore.get(phone);
  return !!record?.verified && now < record.expiresAt;
}
