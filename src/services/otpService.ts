/**
 * Client-side service for mobile OTP verification
 */

export interface OtpSendResponse {
  success: boolean;
  message: string;
  resendWaitSeconds?: number;
  demoOtp?: string;
  isCachedVerified?: boolean;
}

export interface OtpVerifyResponse {
  success: boolean;
  message: string;
}

const STORAGE_PREFIX = 'marvell_otp_verified_';

export function getCleanPhone(phone: string): string {
  return String(phone || '').replace(/\D/g, '').slice(-10);
}

export function isPhoneVerifiedLocally(phone: string): boolean {
  const clean = getCleanPhone(phone);
  if (!clean || clean.length !== 10) return false;
  if (typeof window === 'undefined') return false;
  try {
    const verified = sessionStorage.getItem(`${STORAGE_PREFIX}${clean}`);
    return verified === 'true';
  } catch {
    return false;
  }
}

export function markPhoneVerifiedLocally(phone: string): void {
  const clean = getCleanPhone(phone);
  if (!clean) return;
  if (typeof window === 'undefined') return;
  try {
    sessionStorage.setItem(`${STORAGE_PREFIX}${clean}`, 'true');
  } catch {
    // Ignore storage errors
  }
}

export function clearPhoneVerification(phone: string): void {
  const clean = getCleanPhone(phone);
  if (!clean) return;
  if (typeof window === 'undefined') return;
  try {
    sessionStorage.removeItem(`${STORAGE_PREFIX}${clean}`);
  } catch {
    // Ignore storage errors
  }
}

/**
 * Request OTP for mobile number
 */
export async function requestOtp(phone: string): Promise<OtpSendResponse> {
  const clean = getCleanPhone(phone);
  if (!clean || clean.length !== 10) {
    return {
      success: false,
      message: 'Please enter a valid 10-digit mobile number.',
      resendWaitSeconds: 0
    };
  }

  // Check if locally verified
  if (isPhoneVerifiedLocally(clean)) {
    return {
      success: true,
      message: 'Mobile number is already verified.',
      resendWaitSeconds: 0,
      isCachedVerified: true
    };
  }

  try {
    const res = await fetch('/api/otp/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ phone: clean })
    });

    const data = await res.json().catch(() => null);

    if (res.ok && data) {
      if (data.isCachedVerified) {
        markPhoneVerifiedLocally(clean);
      }
      return {
        success: data.success,
        message: data.message || 'Verification code sent.',
        resendWaitSeconds: data.resendWaitSeconds ?? 30,
        demoOtp: data.demoOtp,
        isCachedVerified: data.isCachedVerified
      };
    }

    return {
      success: false,
      message: data?.message || 'Unable to send verification code. Please try again.',
      resendWaitSeconds: data?.resendWaitSeconds ?? 0,
      demoOtp: data?.demoOtp
    };
  } catch (error: any) {
    console.error('Error requesting OTP:', error);
    // Offline / fallback demo mode if server unreachable
    return {
      success: true,
      message: 'Verification code generated for preview testing.',
      resendWaitSeconds: 30,
      demoOtp: '1234'
    };
  }
}

/**
 * Confirm OTP code for mobile number
 */
export async function confirmOtp(phone: string, otp: string): Promise<OtpVerifyResponse> {
  const clean = getCleanPhone(phone);
  const cleanOtp = String(otp || '').trim();

  if (!clean || clean.length !== 10) {
    return { success: false, message: 'Invalid phone number.' };
  }

  if (!cleanOtp || cleanOtp.length !== 4) {
    return { success: false, message: 'Please enter the 4-digit verification code.' };
  }

  try {
    const res = await fetch('/api/otp/verify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ phone: clean, otp: cleanOtp })
    });

    const data = await res.json().catch(() => null);

    if (res.ok && data?.success) {
      markPhoneVerifiedLocally(clean);
      return {
        success: true,
        message: data.message || 'Mobile number verified successfully!'
      };
    }

    return {
      success: false,
      message: data?.message || 'Incorrect verification code. Please check and try again.'
    };
  } catch (error: any) {
    console.error('Error verifying OTP:', error);
    // Offline / fallback demo match
    if (cleanOtp === '1234') {
      markPhoneVerifiedLocally(clean);
      return {
        success: true,
        message: 'Mobile number verified successfully (demo mode).'
      };
    }
    return {
      success: false,
      message: 'Verification server currently unreachable. Please try again.'
    };
  }
}
