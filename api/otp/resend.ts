// Vercel Serverless Function: Resend OTP via Twilio Verify API v2

export default async function handler(req: any, res: any) {
  if (req.method !== "POST") {
    return res.status(405).json({
      success: false,
      error: "Method not allowed"
    });
  }

  try {
    const { phone } = req.body || {};

    if (!phone) {
      return res.status(400).json({
        success: false,
        error: "Phone number required"
      });
    }

    // Clean phone number
    const digits = String(phone).replace(/\D/g, "");

    let mobile = digits;

    if (mobile.length === 12 && mobile.startsWith("91")) {
      mobile = mobile.slice(2);
    }

    if (mobile.length === 11 && mobile.startsWith("0")) {
      mobile = mobile.slice(1);
    }

    if (!/^[6-9]\d{9}$/.test(mobile)) {
      return res.status(400).json({
        success: false,
        error: "Invalid Indian mobile number"
      });
    }

    const e164Phone = `+91${mobile}`;

    // Check environment variables
    const accountSid = process.env.TWILIO_ACCOUNT_SID?.trim();
    const authToken = process.env.TWILIO_AUTH_TOKEN?.trim();
    const verifyServiceSid = process.env.TWILIO_VERIFY_SERVICE_SID?.trim();

    if (!accountSid || !authToken || !verifyServiceSid) {
      console.error("Missing Twilio environment variables");

      return res.status(500).json({
        success: false,
        error: "Twilio configuration is missing on the server"
      });
    }

    const authHeader =
      "Basic " +
      Buffer.from(`${accountSid}:${authToken}`).toString("base64");

    const url =
      `https://verify.twilio.com/v2/Services/` +
      `${encodeURIComponent(verifyServiceSid)}/Verifications`;

    const params = new URLSearchParams();

    params.append("To", e164Phone);
    params.append("Channel", "sms");

    const response = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: authHeader,
        "Content-Type": "application/x-www-form-urlencoded"
      },
      body: params.toString()
    });

    const data = await response.json().catch(() => ({}));

    console.log("Twilio resend response:", {
      status: response.status,
      data
    });

    if (!response.ok) {
      return res.status(response.status).json({
        success: false,
        error: data?.message || "Twilio rejected the resend request",
        code: data?.code
      });
    }

    return res.status(200).json({
      success: true,
      message: `OTP resent successfully to +91 ${mobile}`,
      sid: data?.sid
    });

  } catch (error: any) {
    console.error("RESEND OTP ERROR:", error);

    return res.status(500).json({
      success: false,
      error: error?.message || "Failed to resend OTP"
    });
  }
}