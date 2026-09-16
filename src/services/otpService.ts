/**
 * OTP Verification Client Service
 * Interacts with backend API endpoints (/api/otp/send, /api/otp/verify, /api/otp/resend).
 * All Twilio credentials remain strictly on the backend server.
 * Requires real Twilio SMS verification only.
 */

import { getApiBaseUrl } from '../utils/apiConfig';

export interface OtpResponse {
  success: boolean;
  message: string;
  verificationToken?: string;
  isSimulated?: boolean;
}

/**
 * Executes a POST request to the backend OTP endpoint with robust error handling
 */
async function postOtpRequest(endpoint: string, payload: any, defaultErrorMsg: string): Promise<OtpResponse> {
  const baseUrl = getApiBaseUrl();
  const targetUrl = `${baseUrl}${endpoint}`;

  const requestOptions: RequestInit = {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    },
    body: JSON.stringify(payload)
  };

  try {
    const response = await fetch(targetUrl, requestOptions);
    const contentType = response.headers.get('content-type') || '';

    if (contentType.includes('application/json')) {
      const data: OtpResponse = await response.json();
      return data;
    }

    const errorText = await response.text().catch(() => '');
    console.warn(`[OTP Service] Server returned status ${response.status} (${contentType}):`, errorText.slice(0, 150));

    if (response.status === 404) {
      return {
        success: false,
        message: "Verification server endpoint not found (404). Please verify backend proxy configuration."
      };
    }

    if (response.status === 429) {
      return {
        success: false,
        message: "Too many attempts. Please wait a moment before trying again."
      };
    }

    if (response.status >= 500) {
      return {
        success: false,
        message: "Server error during verification. Please try again in a moment."
      };
    }

    return {
      success: false,
      message: defaultErrorMsg
    };
  } catch (err: any) {
    console.error(`[OTP Service] Network error requesting ${targetUrl}:`, err);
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
