// Vercel Serverless Function: Resend OTP via Twilio Verify API v2
import sendHandler from './send';

export default async function handler(req: any, res: any) {
  return sendHandler(req, res);
}
