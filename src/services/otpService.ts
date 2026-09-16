/**
 * OTP Verification Client Service
 * Interacts with backend API endpoints (/api/otp/send, /api/otp/verify, /api/otp/resend).
 * All Twilio credentials remain strictly on the backend server.
 * Requires real Twilio verification.
 */

import { getApiBaseUrl, DEFAULT_PROD_BACKEND_URL } from '../utils/apiConfig';

export interface OtpResponse {
  success: boolean;
  message: string;
  verificationToken?: string;
}

/**
 * Executes a POST request to the backend OTP endpoint with automatic alternate endpoint fallback
 */
async function postOtpRequest(endpoint: string, payload: any, defaultErrorMsg: string): Promise<OtpResponse> {
  const baseUrl = getApiBaseUrl();
  const primaryUrl = `${baseUrl}${endpoint}`;

  const requestOptions: RequestInit = {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    },
    body: JSON.stringify(payload)
  };

  const tryFetch = async (url: string) => {
    const response = await fetch(url, requestOptions);
    const contentType = response.headers.get('content-type') || '';

    if (contentType.includes('application/json')) {
      const data: OtpResponse = await response.json();
      return { success: true, data, status: response.status };
    }

    const errorText = await response.text().catch(() => '');
    return { success: false, status: response.status, errorText, contentType };
  };

  try {
    const primaryResult = await tryFetch(primaryUrl);
    if (primaryResult.success && primaryResult.data) {
      return primaryResult.data;
    }

    // If primary returned non-JSON / 404, try alternative URL
    const altUrl = baseUrl !== '' ? endpoint : `${DEFAULT_PROD_BACKEND_URL}${endpoint}`;
    if (altUrl !== primaryUrl) {
      try {
        const altResult = await tryFetch(altUrl);
        if (altResult.success && altResult.data) {
          return altResult.data;
        }
      } catch (_) {}
    }

    if (primaryResult.status === 404) {
      return {
        success: false,
        message: "Verification service endpoint not found (404). Please ensure backend is accessible."
      };
    }

    if (primaryResult.status === 429) {
      return {
        success: false,
        message: "Too many attempts. Please wait a moment before trying again."
      };
    }

    return {
      success: false,
      message: defaultErrorMsg
    };
  } catch (err: any) {
    // If primary network request threw (e.g. CORS/Failed to fetch), try alternative URL
    const altUrl = baseUrl !== '' ? endpoint : `${DEFAULT_PROD_BACKEND_URL}${endpoint}`;
    if (altUrl !== primaryUrl) {
      try {
        const altResult = await tryFetch(altUrl);
        if (altResult.success && altResult.data) {
          return altResult.data;
        }
      } catch (altErr) {
        console.warn(`[OTP Service] Alt route failed as well:`, altErr);
      }
    }

    console.error(`[OTP Service] Network/CORS error requesting ${primaryUrl}:`, err);
    return {
      success: false,
      message: "Unable to connect to verification server. Please check your internet connection."
    };
  }
}

/**
 * Sends OTP via Twilio to the specified mobile number
 */
export async function sendOtp(phone: string): Promise<OtpResponse> {
  const cleanPhone = (phone || '').replace(/\D/g, '');
  if (!cleanPhone || cleanPhone.length !== 10) {
    return {
      success: false,
      message: "Please enter a valid 10-digit mobile number."
    };
  }

  return await postOtpRequest(
    '/api/otp/send',
    { phone: cleanPhone },
    "Failed to send verification code. Please check your number and try again."
  );
}

/**
 * Verifies submitted OTP code with Twilio backend
 */
export async function verifyOtp(phone: string, otp: string): Promise<OtpResponse> {
  const cleanPhone = (phone || '').replace(/\D/g, '');
  const cleanOtp = (otp || '').trim().replace(/\D/g, '');

  if (!cleanPhone || cleanPhone.length !== 10) {
    return {
      success: false,
      message: "Invalid mobile number."
    };
  }

  if (!cleanOtp || cleanOtp.length < 4 || cleanOtp.length > 8) {
    return {
      success: false,
      message: "Please enter the complete 6-digit verification code."
    };
  }

  return await postOtpRequest(
    '/api/otp/verify',
    { phone: cleanPhone, otp: cleanOtp },
    "Verification failed. Please check the code and try again."
  );
}

/**
 * Resends OTP code via Twilio
 */
export async function resendOtp(phone: string): Promise<OtpResponse> {
  const cleanPhone = (phone || '').replace(/\D/g, '');
  if (!cleanPhone || cleanPhone.length !== 10) {
    return {
      success: false,
      message: "Please enter a valid 10-digit mobile number."
    };
  }

  return await postOtpRequest(
    '/api/otp/resend',
    { phone: cleanPhone },
    "Failed to resend verification code. Please try again."
  );
}
