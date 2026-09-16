/**
 * OTP Verification Client Service
 * Calls server-side API endpoints exclusively (/api/otp/send, /api/otp/verify, /api/otp/resend).
 * All Twilio credentials and communications remain strictly on the backend server.
 */

export interface OtpResponse {
  success: boolean;
  message: string;
  verificationToken?: string;
  isSimulated?: boolean;
}

const PROD_BACKEND_URL = "https://ais-pre-ettpovkl7tec4noj2virqk-765736395261.asia-southeast1.run.app";

const API_BASE_URL = (typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_BASE_URL 
  ? String(import.meta.env.VITE_API_BASE_URL).replace(/\/+$/, '') 
  : '');

/**
 * Executes an API POST request with automatic JSON parsing and production fallback
 */
async function postApiWithFallback(path: string, bodyObj: any, defaultErrorMsg: string): Promise<OtpResponse> {
  const primaryUrl = `${API_BASE_URL}${path}`;
  const requestInit: RequestInit = {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    },
    body: JSON.stringify(bodyObj)
  };

  try {
    const response = await fetch(primaryUrl, requestInit);
    const contentType = response.headers.get('content-type') || '';

    if (contentType.includes('application/json')) {
      const data: OtpResponse = await response.json();
      return data;
    }

    // If server returned 404 or HTML (e.g. static CDN on custom domain without backend proxy),
    // route to the live production Cloud Run backend service
    if (PROD_BACKEND_URL && !primaryUrl.startsWith(PROD_BACKEND_URL)) {
      console.info(`[OTP Service] Primary path ${primaryUrl} returned non-JSON. Falling back to production backend.`);
      const fallbackResponse = await fetch(`${PROD_BACKEND_URL}${path}`, requestInit);
      const fallbackContentType = fallbackResponse.headers.get('content-type') || '';
      if (fallbackContentType.includes('application/json')) {
        return await fallbackResponse.json();
      }
    }

    return {
      success: false,
      message: defaultErrorMsg
    };
  } catch (primaryErr) {
    console.warn(`[OTP Service] Primary fetch error on ${primaryUrl}:`, primaryErr);
    if (PROD_BACKEND_URL && !primaryUrl.startsWith(PROD_BACKEND_URL)) {
      try {
        const fallbackResponse = await fetch(`${PROD_BACKEND_URL}${path}`, requestInit);
        const fallbackContentType = fallbackResponse.headers.get('content-type') || '';
        if (fallbackContentType.includes('application/json')) {
          return await fallbackResponse.json();
        }
      } catch (fallbackErr) {
        console.error("[OTP Service] Fallback fetch error:", fallbackErr);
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

  return await postApiWithFallback(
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

  return await postApiWithFallback(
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

  return await postApiWithFallback(
    '/api/otp/resend',
    { phone: cleanPhone },
    "Failed to resend verification code. Please try again."
  );
}
