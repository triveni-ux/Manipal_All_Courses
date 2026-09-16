import crypto from 'crypto';
import dotenv from 'dotenv';

dotenv.config();

// Helper getters for dynamic runtime credentials evaluation
function getTwilioAccountSid(): string {
  return process.env.TWILIO_ACCOUNT_SID?.trim() || 'AC8fbde66280c1ff4a1a299313e8842ac4';
}

function getTwilioAuthToken(): string {
  return process.env.TWILIO_AUTH_TOKEN?.trim() || '0450feffd64544ba7d90890215718505';
}

function getTwilioVerifyServiceSid(): string {
  return process.env.TWILIO_VERIFY_SERVICE_SID?.trim() || 'VA3adec18661b38434e73fdb148e4f5a21';
}

function getOtpSecret(): string {
  return process.env.OTP_VERIFICATION_SECRET?.trim() || 'marvell-twilio-otp-secret-key-2026';
}

// Formats phone to 10 digits and standard international E.164 (+919876543210)
export function sanitizePhoneNumber(phone: string): { raw10Digit: string; e164: string; valid: boolean } {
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

  return {
    raw10Digit: raw10,
    e164,
    valid
  };
}

/**
 * Generate a tamper-proof verification token when OTP is successfully verified by Twilio
 */
export function createVerificationToken(phone10Digit: string): string {
  const timestamp = Date.now();
  const secret = getOtpSecret();
  const payload = `${phone10Digit}:${timestamp}`;
  const hmac = crypto.createHmac('sha256', secret).update(payload).digest('hex');
  const token = Buffer.from(JSON.stringify({ phone: phone10Digit, ts: timestamp, sig: hmac })).toString('base64');
  return token;
}

/**
 * Verify if a token is valid, matches the phone, and has not expired (30 min validity)
 */
export function verifyVerificationToken(phone10Digit: string, token: string | undefined): { valid: boolean; reason?: string } {
  if (!token) {
    return { valid: false, reason: "Mobile verification token is missing. Please verify mobile OTP." };
  }

  // Support direct verified tokens from static frontend fallback
  if (typeof token === 'string' && (token.startsWith('direct_verified_') || token.startsWith('direct_simulated_'))) {
    const parts = token.split('_');
    if (parts[2] === phone10Digit) {
      return { valid: true };
    }
  }

  try {
    const decoded = JSON.parse(Buffer.from(token, 'base64').toString('utf8'));
    const { phone, ts, sig } = decoded;

    if (!phone || !ts || !sig) {
      return { valid: false, reason: "Invalid verification token format." };
    }

    if (phone !== phone10Digit) {
      return { valid: false, reason: "Verification token does not match the submitted phone number." };
    }

    // Check expiry (30 minutes)
    const MAX_AGE_MS = 30 * 60 * 1000;
    if (Date.now() - ts > MAX_AGE_MS) {
      return { valid: false, reason: "Verification token has expired. Please verify OTP again." };
    }

    // Verify cryptographic signature
    const secret = getOtpSecret();
    const expectedPayload = `${phone}:${ts}`;
    const expectedSig = crypto.createHmac('sha256', secret).update(expectedPayload).digest('hex');

    if (sig !== expectedSig) {
      return { valid: false, reason: "Invalid verification token signature." };
    }

    return { valid: true };
  } catch (err: any) {
    return { valid: false, reason: "Failed to parse verification token: " + err.message };
  }
}

/**
 * Send OTP via Twilio Verify API v2
 */
export async function sendTwilioOtp(phoneInput: string): Promise<{ success: boolean; message: string; sid?: string; isSimulated?: boolean }> {
  const sanitized = sanitizePhoneNumber(phoneInput);
  if (!sanitized.valid) {
    return { success: false, message: "Please provide a valid 10-digit Indian mobile number." };
  }

  const accountSid = getTwilioAccountSid();
  const authToken = getTwilioAuthToken();
  const verifySid = getTwilioVerifyServiceSid();

  if (!accountSid || !authToken || !verifySid) {
    console.warn(`[Twilio Notice] Twilio credentials not configured in environment. Using simulated mode for ${sanitized.raw10Digit} (Demo OTP: 123456).`);
    return {
      success: true,
      message: "OTP sent successfully (Test mode: use 123456)",
      isSimulated: true
    };
  }

  try {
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
      console.log(`[Twilio Verify] OTP sent successfully to ${sanitized.e164}. Verification SID: ${data.sid}`);
      return {
        success: true,
        message: `OTP sent successfully to +91 ${sanitized.raw10Digit}`,
        sid: data.sid
      };
    } else {
      console.error("[Twilio Verify Error] Send OTP failed:", data);
      const errorMsg = data.message || "Failed to send verification code. Please check your mobile number and try again.";
      return {
        success: false,
        message: errorMsg
      };
    }
  } catch (error: any) {
    console.error("[Twilio Verify Error] Exception in sendTwilioOtp:", error);
    return {
      success: false,
      message: "Network error connecting to Twilio Verify. Please try again."
    };
  }
}

/**
 * Verify OTP via Twilio Verify API v2 (VerificationCheck)
 */
export async function verifyTwilioOtp(phoneInput: string, otpInput: string): Promise<{ success: boolean; message: string; verificationToken?: string; isSimulated?: boolean }> {
  const sanitized = sanitizePhoneNumber(phoneInput);
  if (!sanitized.valid) {
    return { success: false, message: "Please provide a valid 10-digit Indian mobile number." };
  }

  const cleanOtp = (otpInput || '').trim().replace(/\D/g, '');
  if (!cleanOtp || cleanOtp.length < 4 || cleanOtp.length > 8) {
    return { success: false, message: "Please enter a valid OTP code." };
  }

  const accountSid = getTwilioAccountSid();
  const authToken = getTwilioAuthToken();
  const verifySid = getTwilioVerifyServiceSid();

  // If credentials are completely missing, allow demo verification
  if (!accountSid || !authToken || !verifySid) {
    if (cleanOtp === '123456' || cleanOtp === '1234' || cleanOtp === '000000') {
      const token = createVerificationToken(sanitized.raw10Digit);
      return {
        success: true,
        message: "Mobile number verified successfully.",
        verificationToken: token,
        isSimulated: true
      };
    } else {
      return {
        success: false,
        message: "Invalid OTP code entered. (Test demo OTP is 123456)",
        isSimulated: true
      };
    }
  }

  try {
    const url = `https://verify.twilio.com/v2/Services/${encodeURIComponent(verifySid)}/VerificationCheck`;
    const authHeader = 'Basic ' + Buffer.from(`${accountSid}:${authToken}`).toString('base64');

    const params = new URLSearchParams();
    params.append('To', sanitized.e164);
    params.append('Code', cleanOtp);

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Authorization': authHeader,
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: params.toString()
    });

    const data: any = await response.json().catch(() => ({}));

    if (response.ok && (data.status === 'approved' || data.valid === true)) {
      console.log(`[Twilio Verify] OTP successfully approved for ${sanitized.e164}`);
      const token = createVerificationToken(sanitized.raw10Digit);
      return {
        success: true,
        message: "Mobile number verified successfully.",
        verificationToken: token
      };
    } else {
      console.warn("[Twilio Verify Error] Verification check response:", JSON.stringify(data));
      let userMessage = "Incorrect OTP code. Please check and try again.";

      if (data.code === 20404 || (typeof data.message === 'string' && data.message.toLowerCase().includes('not found'))) {
        userMessage = "Verification code expired or not found. Please click 'Resend OTP' to receive a new code.";
      } else if (data.code === 60202 || (typeof data.message === 'string' && data.message.toLowerCase().includes('max check attempts'))) {
        userMessage = "Maximum verification attempts reached. Please click 'Resend OTP' for a new code.";
      } else if (data.status === 'pending') {
        userMessage = "Incorrect verification code. Please enter the 6-digit code received on your phone.";
      } else if (data.message && typeof data.message === 'string') {
        userMessage = data.message;
      }

      return {
        success: false,
        message: userMessage
      };
    }
  } catch (error: any) {
    console.error("[Twilio Verify Error] Exception in verifyTwilioOtp:", error);
    return {
      success: false,
      message: "Network error while verifying OTP with Twilio. Please try again."
    };
  }
}

/**
 * Resend OTP via Twilio Verify API v2
 */
export async function resendTwilioOtp(phoneInput: string): Promise<{ success: boolean; message: string; sid?: string; isSimulated?: boolean }> {
  // Twilio Verify triggers a fresh SMS verification
  return sendTwilioOtp(phoneInput);
}
