/**
 * OTP Verification Client Service
 * Calls server-side API endpoints exclusively (/api/otp/send, /api/otp/verify, /api/otp/resend).
 * All Twilio credentials and communications remain strictly on the backend server.
 */

import { getApiBaseUrl, DEFAULT_PROD_BACKEND_URL } from '../utils/apiConfig';

export interface OtpResponse {
  success: boolean;
  message: string;
  verificationToken?: string;
  isSimulated?: boolean;
}

/**
 * Executes an API POST request to the backend server with proper JSON parsing
 */
async function postApiRequest(path: string, bodyObj: any, defaultErrorMsg: string): Promise<OtpResponse> {
  const baseUrl = getApiBaseUrl();
  const targetUrl = `${baseUrl}${path}`;

  const requestInit: RequestInit = {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    },
    body: JSON.stringify(bodyObj)
  };

  try {
    const response = await fetch(targetUrl, requestInit);
    const contentType = response.headers.get('content-type') || '';

    if (contentType.includes('application/json')) {
      const data: OtpResponse = await response.json();
      return data;
    }

    // Secondary fallback in case custom URL configuration is misrouted
    if (!targetUrl.startsWith(DEFAULT_PROD_BACKEND_URL) && DEFAULT_PROD_BACKEND_URL) {
      console.info(`[OTP Service] Initial request to ${targetUrl} did not return JSON. Trying fallback to ${DEFAULT_PROD_BACKEND_URL}${path}`);
      const fallbackResponse = await fetch(`${DEFAULT_PROD_BACKEND_URL}${path}`, requestInit);
      const fallbackContentType = fallbackResponse.headers.get('content-type') || '';
      if (fallbackContentType.includes('application/json')) {
        return await fallbackResponse.json();
      }
    }

    return {
      success: false,
      message: defaultErrorMsg
    };
  } catch (err: any) {
    console.warn(`[OTP Service] Error calling ${targetUrl}:`, err);

    // If primary failed on relative path, attempt direct production backend
    if (!targetUrl.startsWith(DEFAULT_PROD_BACKEND_URL) && DEFAULT_PROD_BACKEND_URL) {
      try {
        const fallbackResponse = await fetch(`${DEFAULT_PROD_BACKEND_URL}${path}`, requestInit);
        const fallbackContentType = fallbackResponse.headers.get('content-type') || '';
        if (fallbackContentType.includes('application/json')) {
          return await fallbackResponse.json();
        }
      } catch (fallbackErr) {
        console.error("[OTP Service] Fallback request error:", fallbackErr);
      }
    }

    return {
      success: false,
      message: "Network error connecting to verification server. Please check your connection."
    };
  }
}

/**
 * Requests server to send OTP to the specified mobile number
 */
export async function sendOtp(phone: string): Promise<OtpResponse> {
  const cleanPhone = (phone || '').replace(/\D/g, '');
  if (!cleanPhone || cleanPhone.length !== 10) {
    return {
      success: false,
      message: "Please enter a valid 10-digit mobile number."
    };
  }

  return await postApiRequest(
    '/api/otp/send',
    { phone: cleanPhone },
    "Failed to send verification code. Please try again."
  );
}

/**
 * Requests server to verify the submitted OTP code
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
      message: "Please enter the complete verification code."
    };
  }

  return await postApiRequest(
    '/api/otp/verify',
    { phone: cleanPhone, otp: cleanOtp },
    "Verification failed. Please check the code and try again."
  );
}

/**
 * Requests server to resend the OTP code
 */
export async function resendOtp(phone: string): Promise<OtpResponse> {
  const cleanPhone = (phone || '').replace(/\D/g, '');
  if (!cleanPhone || cleanPhone.length !== 10) {
    return {
      success: false,
      message: "Please enter a valid 10-digit mobile number."
    };
  }

  return await postApiRequest(
    '/api/otp/resend',
    { phone: cleanPhone },
    "Failed to resend verification code. Please try again."
  );
}
