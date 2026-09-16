/**
 * OTP Verification Service
 * Communicates with backend endpoints (/api/otp/*) powered by Twilio Verify v2
 */

export interface OtpResponse {
  success: boolean;
  message: string;
  verificationToken?: string;
  isSimulated?: boolean;
}

/**
 * Sends OTP via the backend Twilio Verify integration
 */
export async function sendOtp(phone: string): Promise<OtpResponse> {
  const cleanPhone = (phone || '').replace(/\D/g, '');
  if (!cleanPhone || cleanPhone.length !== 10) {
    return {
      success: false,
      message: "Please enter a valid 10-digit mobile number."
    };
  }

  try {
    const response = await fetch('/api/otp/send', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ phone: cleanPhone })
    });

    const data: OtpResponse = await response.json();
    return data;
  } catch (err: any) {
    console.error("[OTP Service] Send OTP network error:", err);
    return {
      success: false,
      message: "Network error sending OTP. Please check your connection and try again."
    };
  }
}

/**
 * Verifies OTP with backend Twilio Verify integration and receives a signed verificationToken
 */
export async function verifyOtp(phone: string, otp: string): Promise<OtpResponse> {
  const cleanPhone = (phone || '').replace(/\D/g, '');
  const cleanOtp = (otp || '').trim().replace(/\D/g, '');

  if (!cleanPhone || cleanPhone.length !== 10) {
    return {
      success: false,
      message: "Invalid phone number."
    };
  }

  if (!cleanOtp || cleanOtp.length < 4 || cleanOtp.length > 8) {
    return {
      success: false,
      message: "Please enter a valid verification code."
    };
  }

  try {
    const response = await fetch('/api/otp/verify', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ phone: cleanPhone, otp: cleanOtp })
    });

    const data: OtpResponse = await response.json();
    return data;
  } catch (err: any) {
    console.error("[OTP Service] Verify OTP network error:", err);
    return {
      success: false,
      message: "Network error verifying OTP. Please try again."
    };
  }
}

/**
 * Resends OTP via Twilio Verify
 */
export async function resendOtp(phone: string): Promise<OtpResponse> {
  const cleanPhone = (phone || '').replace(/\D/g, '');
  if (!cleanPhone || cleanPhone.length !== 10) {
    return {
      success: false,
      message: "Please enter a valid 10-digit mobile number."
    };
  }

  try {
    const response = await fetch('/api/otp/resend', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ phone: cleanPhone })
    });

    const data: OtpResponse = await response.json();
    return data;
  } catch (err: any) {
    console.error("[OTP Service] Resend OTP network error:", err);
    return {
      success: false,
      message: "Network error resending OTP. Please try again."
    };
  }
}

