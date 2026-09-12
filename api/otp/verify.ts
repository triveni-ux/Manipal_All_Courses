// Vercel Serverless Function: Verify Mobile OTP
import { verifyOtpForPhone } from '../../server/otp';

export default async function handler(req: any, res: any) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method Not Allowed' });
  }

  try {
    let body = req.body;
    if (typeof body === 'string') {
      try {
        body = JSON.parse(body);
      } catch {
        return res.status(400).json({ success: false, message: 'Invalid JSON body' });
      }
    }

    const { phone, otp } = body || {};
    if (!phone || !otp) {
      return res.status(400).json({
        success: false,
        message: 'Phone number and OTP code are required.'
      });
    }

    const result = await verifyOtpForPhone(phone, otp);
    return res.status(result.success ? 200 : 400).json(result);
  } catch (error: any) {
    console.error('[Vercel OTP Verify Error]:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to verify code. Please try again.'
    });
  }
}
