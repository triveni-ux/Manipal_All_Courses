import { google } from 'googleapis';
import { JWT } from 'google-auth-library';

const SPREADSHEET_ID = process.env.LEADS_SPREADSHEET_ID;
const SERVICE_ACCOUNT_JSON = process.env.GOOGLE_SERVICE_ACCOUNT_JSON;

// Helper to authenticate using Service Account
function getSheetsClient() {
  if (!SPREADSHEET_ID || !SERVICE_ACCOUNT_JSON) {
    throw new Error("Missing Google Sheets credentials or Spreadsheet ID");
  }

  const credentials = JSON.parse(SERVICE_ACCOUNT_JSON);
  const auth = new JWT({
    email: credentials.client_email,
    key: credentials.private_key,
    scopes: ['https://www.googleapis.com/auth/spreadsheets'],
  });

  return google.sheets({ version: 'v4', auth });
}

export async function appendLeadRow(data: any[]) {
  const sheets = getSheetsClient();
  await sheets.spreadsheets.values.append({
    spreadsheetId: SPREADSHEET_ID,
    range: 'Leads!A1',
    valueInputOption: 'USER_ENTERED',
    requestBody: { values: [data] },
  });
}

export async function updateLeadRow(rowIndex: number, data: any[]) {
  const sheets = getSheetsClient();
  await sheets.spreadsheets.values.update({
    spreadsheetId: SPREADSHEET_ID,
    range: `Leads!A${rowIndex}`,
    valueInputOption: 'USER_ENTERED',
    requestBody: { values: [data] },
  });
}

export async function getLeadsData() {
  const sheets = getSheetsClient();
  const response = await sheets.spreadsheets.values.get({
    spreadsheetId: SPREADSHEET_ID,
    range: 'Leads!A:U',
  });
  return response.data.values || [];
}
