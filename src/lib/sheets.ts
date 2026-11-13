import { google } from 'googleapis';

function getSheetsClient() {
  const spreadsheetId = process.env.LEADS_SPREADSHEET_ID;
  const serviceAccountJson = process.env.GOOGLE_SERVICE_ACCOUNT_JSON;

  if (!spreadsheetId || !serviceAccountJson) {
    return null;
  }

  try {
    const credentials = JSON.parse(serviceAccountJson);
    const auth = new google.auth.JWT({
      email: credentials.client_email,
      key: credentials.private_key,
      scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    });
    return {
      sheets: google.sheets({ version: 'v4', auth }),
      spreadsheetId,
    };
  } catch (err) {
    console.error('[Sheets] Invalid GOOGLE_SERVICE_ACCOUNT_JSON:', err);
    return null;
  }
}

export async function appendLeadRow(data: any[]) {
  const client = getSheetsClient();
  if (!client) {
    throw new Error('Google Sheets client is not configured (missing LEADS_SPREADSHEET_ID or GOOGLE_SERVICE_ACCOUNT_JSON)');
  }
  await client.sheets.spreadsheets.values.append({
    spreadsheetId: client.spreadsheetId,
    range: 'Leads!A1',
    valueInputOption: 'USER_ENTERED',
    requestBody: { values: [data] },
  });
}

export async function updateLeadRow(rowIndex: number, data: any[]) {
  const client = getSheetsClient();
  if (!client) {
    throw new Error('Google Sheets client is not configured (missing LEADS_SPREADSHEET_ID or GOOGLE_SERVICE_ACCOUNT_JSON)');
  }
  await client.sheets.spreadsheets.values.update({
    spreadsheetId: client.spreadsheetId,
    range: `Leads!A${rowIndex}`,
    valueInputOption: 'USER_ENTERED',
    requestBody: { values: [data] },
  });
}

export async function getLeadsData() {
  const client = getSheetsClient();
  if (!client) {
    throw new Error('Google Sheets client is not configured (missing LEADS_SPREADSHEET_ID or GOOGLE_SERVICE_ACCOUNT_JSON)');
  }
  const response = await client.sheets.spreadsheets.values.get({
    spreadsheetId: client.spreadsheetId,
    range: 'Leads!A:U',
  });
  return response.data.values || [];
}
