import twilio from "twilio";

export default async function handler(req: any, res: any) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { phone } = req.body || {};

    if (!phone) {
      return res.status(400).json({
        success: false,
        error: "Phone number required"
      });
    }

    const client = twilio(
      process.env.TWILIO_ACCOUNT_SID,
      process.env.TWILIO_AUTH_TOKEN
    );

    const result = await client.verify.v2
      .services(process.env.TWILIO_VERIFY_SERVICE_SID!)
      .verifications.create({
        to: phone.startsWith("+") ? phone : `+91${phone}`,
        channel: "sms"
      });

    return res.status(200).json({
      success: true,
      message: "OTP resent successfully",
      sid: result.sid
    });

  } catch (error: any) {
    console.error("RESEND OTP ERROR:", error);

    return res.status(500).json({
      success: false,
      error: error?.message || "Failed to resend OTP"
    });
  }
}