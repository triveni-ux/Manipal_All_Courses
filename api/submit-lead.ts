import { VercelRequest, VercelResponse } from '@vercel/node';
import { appendLeadRow, updateLeadRow, getLeadsData } from '../src/lib/sheets';
import { Resend } from 'resend';
import { verifyVerificationToken } from '../server/twilio';
import { sendLeadToLeadSquared } from '../server/leadsquared';

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const lead = req.body;
  const submissionId = lead.submissionId;

  if (!submissionId) {
    return res.status(400).json({ success: false, message: 'Missing submissionId' });
  }

  try {
    // 1. Verify OTP status
    const phone = lead.phone.replace(/\D/g, '').slice(-10);
    const tokenValidation = verifyVerificationToken(phone, lead.verificationToken);
    const isVerified = lead.otpVerified === 'Yes' || tokenValidation.valid;

    // 2. Fetch existing data for duplicate prevention
    const data = await getLeadsData();
    const existingRowIndex = data.findIndex(row => row[19] === submissionId); // Submission ID is column 20

    const formattedTimestamp = new Date().toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      hour12: true,
    });

    const rowData = [
      formattedTimestamp,
      lead.fullName || "",
      lead.email || "",
      lead.phone || "",
      lead.gclid || "",
      isVerified ? 'Yes' : 'No',
      lead.workExperience || "",
      lead.specialization || "Marketing Management",
      lead.courseName || "General",
      lead.courseDegree || "",
      lead.university || "N/A",
      lead.universityCode || "N/A",
      lead.formTrigger || "unknown",
      lead.pageUrl || "",
      lead.utm_source || "",
      lead.utm_medium || "",
      lead.utm_campaign || "",
      lead.utm_term || "",
      lead.utm_content || "",
      submissionId, // Col 20
      "Pending"     // Col 21
    ];

    // 3. Insert or Update
    if (existingRowIndex !== -1) {
      await updateLeadRow(existingRowIndex + 1, rowData);
    } else {
      await appendLeadRow(rowData);
    }

    // 4. Send Email if fully completed
    if (isVerified) {
      if (resend) {
        await resend.emails.send({
          from: 'onboarding@resend.dev',
          to: ['marvellleads@gmail.com', 'analytics@unifiedplatforms.com', 'manoj@marvelleducation.com'],
          subject: `New Marvell Education Lead – ${lead.fullName}`,
          html: `<p>New lead details:</p><ul>
            <li>Name: ${lead.fullName}</li>
            <li>Phone: ${lead.phone}</li>
            <li>OTP Verified: Yes</li>
            <li>Course: ${lead.courseName}</li>
            </ul>`
        });
        rowData[20] = "Sent";
      } else {
        rowData[20] = "Failed (No API Key)";
      }
      
      // Update with email status
      const updatedData = await getLeadsData();
      const rowIndex = updatedData.findIndex(row => row[19] === submissionId);
      await updateLeadRow(rowIndex + 1, rowData);
    }

    // 5. Send all valid leads to LeadSquared CRM (preserving actual OTP status, isolated & non-blocking)
    try {
      let lsqTimeoutId: ReturnType<typeof setTimeout> | undefined;
      const lsqTimeoutPromise = new Promise<never>((_, reject) => {
        lsqTimeoutId = setTimeout(
          () => reject(new Error('LeadSquared API request timed out after 8000ms')),
          8000
        );
      });

      try {
        const lsqResult = await Promise.race([
          sendLeadToLeadSquared({
            ...lead,
            otpVerified: isVerified ? 'Yes' : 'No'
          }),
          lsqTimeoutPromise
        ]);

        console.info('[submit-lead] LeadSquared sync result:', {
          submissionId,
          otpVerified: isVerified ? 'Yes' : 'No',
          success: lsqResult.success,
          crmStatus: lsqResult.crmStatus,
          httpStatus: lsqResult.httpStatus,
          leadId: lsqResult.leadId,
          status: lsqResult.status,
          message: lsqResult.message
        });
      } finally {
        if (lsqTimeoutId) clearTimeout(lsqTimeoutId);
      }
    } catch (lsqError: any) {
      console.error('[submit-lead] LeadSquared integration error (Google Sheets & Email unaffected):', lsqError?.message || lsqError);
    }

    return res.status(200).json({ success: true });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: 'Internal server error' });
  }
}
