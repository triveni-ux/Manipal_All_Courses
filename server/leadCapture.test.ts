import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildLeadSquaredRestPayload,
  dispatchLeadToCrms,
  isCrmDeliveryPaused,
  isOnlineManipalUniversity,
  mapNexusSource,
  sendToLeadSquaredRest,
  sendToUnextLapp,
  ServerLeadPayload,
  SHEETS_BACKUP_ENDPOINT,
} from './leadCapture.js';
import captureHandler from '../api/leadsquared/capture.js';

const sampleLead: ServerLeadPayload = {
  submissionId: 'sub-test-123',
  fullName: 'Aarav Sharma',
  email: 'aarav.sharma@example.com',
  phone: '9876543210',
  workExperience: '1-3 Years',
  specialization: 'Marketing Management',
  courseName: 'Online MBA in Marketing Management',
  courseDegree: 'Master of Business Administration',
  university: 'Manipal University Jaipur',
  universityCode: 'MUJ',
  formTrigger: 'hero_inline_form',
  pageUrl: 'https://admissions.marvelleducation.com/online-mba/marketing-management/?utm_source=paid&utm_medium=cpc&gclid=test_gclid_123',
  sourceReferrerUrl: 'https://www.google.com/search?q=online+mba',
  conversionReferrerUrl: 'https://admissions.marvelleducation.com/online-mba/marketing-management/',
  referrer: 'https://www.google.com/',
  utm_source: 'paid',
  utm_medium: 'cpc',
  utm_campaign: 'mba_2026',
  utm_adgroup: 'adgroup_mba',
  utm_term: 'online mba india',
  utm_content: 'ad_creative_1',
  gad_campaignid: '2200112233',
  gad_source: '1',
  gclid: 'test_gclid_123',
  otpVerified: 'Yes',
};

function createMockRes() {
  const res: any = {
    statusCode: 200,
    headers: {} as Record<string, string>,
    body: null as any,
    setHeader(name: string, value: string) {
      this.headers[name] = value;
      return this;
    },
    status(code: number) {
      this.statusCode = code;
      return this;
    },
    json(data: any) {
      this.body = data;
      return this;
    },
    end() {
      return this;
    },
  };
  return res;
}

async function withMockedCaptureEnv<T>(
  mockFetch: typeof fetch,
  fn: () => Promise<T>,
  pauseCrmDelivery: string | null = 'false'
): Promise<T> {
  const prevFetch = globalThis.fetch;
  const prevAccessKey = process.env.LEADSQUARED_ACCESS_KEY;
  const prevSecretKey = process.env.LEADSQUARED_SECRET_KEY;
  const prevXApiKey = process.env.LEADSQUARED_X_API_KEY;
  const prevPause = process.env.PAUSE_CRM_DELIVERY;

  globalThis.fetch = mockFetch;
  process.env.LEADSQUARED_ACCESS_KEY = 'test-access-key';
  process.env.LEADSQUARED_SECRET_KEY = 'test-secret-key';
  process.env.LEADSQUARED_X_API_KEY = 'test-x-api-key';
  if (pauseCrmDelivery === null) delete process.env.PAUSE_CRM_DELIVERY;
  else process.env.PAUSE_CRM_DELIVERY = pauseCrmDelivery;

  try {
    return await fn();
  } finally {
    globalThis.fetch = prevFetch;
    if (prevAccessKey === undefined) delete process.env.LEADSQUARED_ACCESS_KEY;
    else process.env.LEADSQUARED_ACCESS_KEY = prevAccessKey;
    if (prevSecretKey === undefined) delete process.env.LEADSQUARED_SECRET_KEY;
    else process.env.LEADSQUARED_SECRET_KEY = prevSecretKey;
    if (prevXApiKey === undefined) delete process.env.LEADSQUARED_X_API_KEY;
    else process.env.LEADSQUARED_X_API_KEY = prevXApiKey;
    if (prevPause === undefined) delete process.env.PAUSE_CRM_DELIVERY;
    else process.env.PAUSE_CRM_DELIVERY = prevPause;
  }
}

test('LeadSquared REST payload never includes SourceReferrer and preserves attribution', () => {
  const payload = buildLeadSquaredRestPayload(sampleLead);
  const attrNames = payload.map((item) => item.Attribute);

  assert.equal(
    attrNames.includes('SourceReferrer'),
    false,
    'SourceReferrer must never be sent to LeadSquared Lead.CreateOrUpdate'
  );

  const byAttr = Object.fromEntries(payload.map((item) => [item.Attribute, item.Value]));
  assert.equal(byAttr.Source, 'paid');
  assert.equal(byAttr.SourceMedium, 'cpc');
  assert.equal(byAttr.SourceCampaign, 'mba_2026');
  assert.equal(byAttr.SourceContent, 'ad_creative_1');
  assert.equal(byAttr.mx_utm_source, 'paid');
  assert.equal(byAttr.mx_utm_medium, 'cpc');
  assert.equal(byAttr.mx_utm_campaign, 'mba_2026');
  assert.equal(byAttr.mx_utm_ad_group, 'adgroup_mba');
  assert.equal(byAttr.mx_utm_term, 'online mba india');
  assert.equal(byAttr.mx_gclid, 'test_gclid_123');
  assert.match(byAttr.Notes, /Referrer: https:\/\/www\.google\.com\//);
  assert.match(byAttr.Notes, /Campaign ID: 2200112233/);
  assert.match(byAttr.Notes, /Keyword: online mba india/);
});

test('isOnlineManipalUniversity matches Manipal identifiers only and ignores course names', () => {
  assert.equal(isOnlineManipalUniversity('Manipal University Jaipur', 'MUJ'), true);
  assert.equal(isOnlineManipalUniversity('Sikkim Manipal University', 'SMU'), true);
  assert.equal(isOnlineManipalUniversity('Online Manipal', ''), true);
  assert.equal(isOnlineManipalUniversity('Online Manipal University', undefined), true);
  assert.equal(isOnlineManipalUniversity('', 'MUJ'), true);
  assert.equal(isOnlineManipalUniversity('N/A', 'SMU'), true);
  assert.equal(isOnlineManipalUniversity('Manipal Academy of Higher Education', 'MAHE'), true);

  assert.equal(isOnlineManipalUniversity('GLA University Online', 'GLA'), false);
  assert.equal(isOnlineManipalUniversity('GLA University Online', 'GLAONLINE'), false);
  assert.equal(isOnlineManipalUniversity('LPU Online', 'LPU'), false);
  assert.equal(isOnlineManipalUniversity('Amity University Online', 'AMITY_ONLINE_MBA'), false);
  assert.equal(isOnlineManipalUniversity('Arka Jain University', 'ArkaJain'), false);
  assert.equal(isOnlineManipalUniversity('Shoolini University', 'SHOOLINI'), false);
  assert.equal(isOnlineManipalUniversity('20+ Partner Universities', 'MULTI-UNIV'), false);
  assert.equal(isOnlineManipalUniversity('General', 'N/A'), false);
  assert.equal(isOnlineManipalUniversity('', ''), false);
});

test('1 & 5. Online Manipal lead sends to LeadSquared + Nexus + Google Sheets/email with unchanged Nexus payload and Source mapping', async () => {
  let lsqSentBody: Array<{ Attribute: string; Value: string }> = [];
  let nexusSentBody: Array<{ Attribute: string; Value: string }> = [];
  let sheetsCalled = 0;
  let lsqCalls = 0;
  let nexusCalls = 0;

  const mockFetch = (async (url: any, init: any) => {
    const urlStr = String(url);
    if (urlStr === SHEETS_BACKUP_ENDPOINT) {
      sheetsCalled += 1;
      return new Response(JSON.stringify({ status: 'success', duplicate: false }), { status: 200 });
    }
    const parsed = JSON.parse(init.body);
    if (urlStr.includes('Lead.CreateOrUpdate')) {
      lsqCalls += 1;
      lsqSentBody = parsed;
      return new Response(
        JSON.stringify({ Status: 'Success', Message: { Id: 'lsq-lead-001' } }),
        { status: 200 }
      );
    }
    if (urlStr.includes('executebylapptoken')) {
      nexusCalls += 1;
      nexusSentBody = parsed;
      return new Response(
        JSON.stringify({ statusCode: 200, message: { Status: 'Success', Message: { Id: 'nexus-lead-001' } } }),
        { status: 200 }
      );
    }
    throw new Error(`Unexpected URL: ${urlStr}`);
  }) as typeof fetch;

  const req = { method: 'POST', body: { ...sampleLead } };
  const res = createMockRes();
  await withMockedCaptureEnv(mockFetch, () => captureHandler(req, res));

  assert.equal(res.statusCode, 200);
  assert.equal(sheetsCalled, 1, 'Google Sheets & Apps Script email backup must run');
  assert.equal(lsqCalls, 1, 'LeadSquared REST API must run');
  assert.equal(nexusCalls, 1, 'Nexus API must run for Online Manipal leads');

  assert.equal(res.body.crmStatus, 'CapturedInCRM');
  assert.equal(res.body.delivery.leadSquared.success, true);
  assert.equal(res.body.delivery.leadSquared.leadId, 'lsq-lead-001');
  assert.equal(res.body.delivery.nexus.attempted, true);
  assert.equal(res.body.delivery.nexus.success, true);
  assert.equal(res.body.delivery.nexus.leadId, 'nexus-lead-001');
  assert.equal(res.body.delivery.sheetsBackup.success, true);

  assert.equal(
    lsqSentBody.some((a) => a.Attribute === 'SourceReferrer'),
    false,
    'LeadSquared HTTP payload must not contain SourceReferrer'
  );
  assert.equal(
    nexusSentBody.some((a) => a.Attribute === 'SourceReferrer'),
    false,
    'UNext LAPP HTTP payload must not contain SourceReferrer'
  );

  // Verify existing Nexus payload structure & Source mapping remain unchanged
  const nexusByAttr = Object.fromEntries(nexusSentBody.map((a) => [a.Attribute, a.Value]));
  assert.equal(nexusByAttr.FirstName, 'Aarav Sharma');
  assert.equal(nexusByAttr.Phone, '+91-9876543210');
  assert.equal(nexusByAttr.Mobile, '+91-9876543210');
  assert.equal(nexusByAttr.EmailAddress, 'aarav.sharma@example.com');
  assert.equal(nexusByAttr.mx_course_applying_for, 'MBA');
  assert.equal(nexusByAttr.mx_Enquired_University, 'MUJ');
  assert.equal(nexusByAttr.mx_OTP_Verified, 'Yes');
  assert.equal(nexusByAttr.Source, 'Agents');
  assert.equal(nexusByAttr.SourceMedium, 'cpc');
  assert.equal(nexusByAttr.SourceCampaign, 'mba_2026');
  assert.equal(nexusByAttr.SourceContent, 'ad_creative_1');
  assert.equal(nexusByAttr.mx_utm_source, 'paid');
  assert.equal(nexusByAttr.mx_gclid, 'test_gclid_123');
});

test('2. GLA University lead routes to LeadSquared + Google Sheets/email and skips Nexus before API call', async () => {
  let sheetsCalled = 0;
  let lsqCalls = 0;
  let nexusCalls = 0;

  const glaLead: ServerLeadPayload = {
    ...sampleLead,
    university: 'GLA University Online',
    universityCode: 'GLA',
    // Even if courseName mentions Online MBA or Manipal, university check must govern routing
    courseName: 'Online MBA (Manipal Comparison)',
  };

  const mockFetch = (async (url: any) => {
    const urlStr = String(url);
    if (urlStr === SHEETS_BACKUP_ENDPOINT) {
      sheetsCalled += 1;
      return new Response(JSON.stringify({ status: 'success', duplicate: false }), { status: 200 });
    }
    if (urlStr.includes('Lead.CreateOrUpdate')) {
      lsqCalls += 1;
      return new Response(
        JSON.stringify({ Status: 'Success', Message: { Id: 'lsq-gla-001' } }),
        { status: 200 }
      );
    }
    if (urlStr.includes('executebylapptoken')) {
      nexusCalls += 1;
      throw new Error('Nexus API must NOT be called for GLA University leads');
    }
    throw new Error(`Unexpected URL: ${urlStr}`);
  }) as typeof fetch;

  const directNexus = await sendToUnextLapp(glaLead, {
    fetchImpl: mockFetch,
    unextApiKey: 'xk',
    pauseCrmDelivery: false,
  });
  assert.equal(directNexus.attempted, false);
  assert.equal(directNexus.success, false);
  assert.equal(directNexus.skipped, true);
  assert.equal(directNexus.httpStatus, null);
  assert.match(directNexus.message, /Skipped UNext LAPP \/ Nexus/i);

  const req = { method: 'POST', body: glaLead };
  const res = createMockRes();
  await withMockedCaptureEnv(mockFetch, () => captureHandler(req, res));

  assert.equal(res.statusCode, 200);
  assert.equal(sheetsCalled, 1, 'Google Sheets & email notification must still run for GLA lead');
  assert.equal(lsqCalls, 1, 'LeadSquared REST must still run for GLA lead');
  assert.equal(nexusCalls, 0, 'Nexus API must never be called for GLA University lead');
  assert.equal(res.body.crmStatus, 'CapturedInCRM');
  assert.equal(res.body.delivery.leadSquared.success, true);
  assert.equal(res.body.delivery.sheetsBackup.success, true);
  assert.equal(res.body.delivery.nexus.attempted, false);
  assert.equal(res.body.delivery.nexus.success, false);
  assert.equal(res.body.delivery.nexus.httpStatus, null);
  assert.match(res.body.delivery.nexus.message, /Skipped UNext LAPP \/ Nexus/i);
});

test('3. Other non-Manipal university leads skip Nexus while keeping LeadSquared + Google Sheets/email', async () => {
  const otherUniversities = [
    { university: 'LPU Online', universityCode: 'LPU' },
    { university: 'Amity University Online', universityCode: 'AMITY_ONLINE_MBA' },
    { university: 'Arka Jain University', universityCode: 'ArkaJain' },
    { university: 'Shoolini University', universityCode: 'SHOOLINI' },
    { university: '20+ Partner Universities', universityCode: 'MULTI-UNIV' },
    { university: 'N/A', universityCode: 'N/A' },
  ];

  for (const univ of otherUniversities) {
    let sheetsCalled = 0;
    let lsqCalls = 0;
    let nexusCalls = 0;

    const mockFetch = (async (url: any) => {
      const urlStr = String(url);
      if (urlStr === SHEETS_BACKUP_ENDPOINT) {
        sheetsCalled += 1;
        return new Response(JSON.stringify({ status: 'success' }), { status: 200 });
      }
      if (urlStr.includes('Lead.CreateOrUpdate')) {
        lsqCalls += 1;
        return new Response(
          JSON.stringify({ Status: 'Success', Message: { Id: `lsq-${univ.universityCode}` } }),
          { status: 200 }
        );
      }
      if (urlStr.includes('executebylapptoken')) {
        nexusCalls += 1;
      }
      return new Response('Unexpected', { status: 500 });
    }) as typeof fetch;

    const lead: ServerLeadPayload = {
      ...sampleLead,
      university: univ.university,
      universityCode: univ.universityCode,
    };

    const req = { method: 'POST', body: lead };
    const res = createMockRes();
    await withMockedCaptureEnv(mockFetch, () => captureHandler(req, res));

    assert.equal(sheetsCalled, 1, `Sheets/email should run for ${univ.university}`);
    assert.equal(lsqCalls, 1, `LeadSquared should run for ${univ.university}`);
    assert.equal(nexusCalls, 0, `Nexus must be skipped for ${univ.university}`);
    assert.equal(res.body.delivery.leadSquared.success, true);
    assert.equal(res.body.delivery.sheetsBackup.success, true);
    assert.equal(res.body.delivery.nexus.attempted, false);
    assert.equal(res.body.delivery.nexus.success, false);
    assert.match(res.body.delivery.nexus.message, /Skipped UNext LAPP \/ Nexus/i);
  }
});

test('4. Nexus failure on Online Manipal lead does not affect LeadSquared or Google Sheets/email', async () => {
  let sheetsCalled = 0;
  let lsqCalls = 0;
  let nexusCalls = 0;

  const mockFetch = (async (url: any) => {
    const urlStr = String(url);
    if (urlStr === SHEETS_BACKUP_ENDPOINT) {
      sheetsCalled += 1;
      return new Response(JSON.stringify({ status: 'success', duplicate: false }), { status: 200 });
    }
    if (urlStr.includes('Lead.CreateOrUpdate')) {
      lsqCalls += 1;
      return new Response(
        JSON.stringify({ Status: 'Success', Message: { Id: 'lsq-manipal-ok' } }),
        { status: 200 }
      );
    }
    if (urlStr.includes('executebylapptoken')) {
      nexusCalls += 1;
      return new Response(
        JSON.stringify({ statusCode: 500, message: 'Nexus internal error' }),
        { status: 500 }
      );
    }
    throw new Error(`Unexpected URL: ${urlStr}`);
  }) as typeof fetch;

  const smuLead: ServerLeadPayload = {
    ...sampleLead,
    university: 'Sikkim Manipal University',
    universityCode: 'SMU',
  };

  const req = { method: 'POST', body: smuLead };
  const res = createMockRes();
  await withMockedCaptureEnv(mockFetch, () => captureHandler(req, res));

  assert.equal(sheetsCalled, 1);
  assert.equal(lsqCalls, 1);
  assert.equal(nexusCalls, 1);
  assert.equal(res.body.crmStatus, 'CapturedInCRM');
  assert.equal(res.body.delivery.leadSquared.success, true);
  assert.equal(res.body.delivery.leadSquared.leadId, 'lsq-manipal-ok');
  assert.equal(res.body.delivery.sheetsBackup.success, true);
  assert.equal(res.body.delivery.nexus.attempted, true);
  assert.equal(res.body.delivery.nexus.success, false);
  assert.equal(res.body.delivery.nexus.httpStatus, 500);
});

test('CRM deliveries remain independent when LeadSquared fails and Source mapping remains Agents', async () => {
  assert.equal(mapNexusSource('paid'), 'Agents');
  assert.equal(mapNexusSource('google'), 'Agents');
  assert.equal(mapNexusSource(''), 'Agents');
  assert.equal(mapNexusSource('Agents'), 'Agents');

  const lsqFailFetch = (async (url: any) => {
    if (String(url).includes('Lead.CreateOrUpdate')) {
      return new Response(
        JSON.stringify({ Status: 'Error', ExceptionMessage: 'Test LSQ failure' }),
        { status: 500 }
      );
    }
    return new Response(
      JSON.stringify({ statusCode: 200, message: { Status: 'Success', Message: { Id: 'nexus-ok-002' } } }),
      { status: 200 }
    );
  }) as typeof fetch;

  const r1 = await dispatchLeadToCrms(sampleLead, {
    fetchImpl: lsqFailFetch,
    accessKey: 'ak',
    secretKey: 'sk',
    unextApiKey: 'xk',
    pauseCrmDelivery: false,
  });
  assert.equal(r1.leadSquared.success, false);
  assert.equal(r1.nexus.success, true);
  assert.equal(r1.nexus.leadId, 'nexus-ok-002');
});

test('Temporary CRM pause: skips both LeadSquared and Nexus, sends only to Google Sheets/email', async () => {
  assert.equal(isCrmDeliveryPaused(), true, 'CRM delivery should default to paused during temporary 7-day window');
  assert.equal(isCrmDeliveryPaused(true), true);
  assert.equal(isCrmDeliveryPaused(false), false);

  for (const pauseEnv of [null, 'true'] as Array<string | null>) {
    let sheetsCalled = 0;
    let lsqCalls = 0;
    let nexusCalls = 0;
    let sheetsBody: any = null;

    const mockFetch = (async (url: any, init: any) => {
      const urlStr = String(url);
      if (urlStr === SHEETS_BACKUP_ENDPOINT) {
        sheetsCalled += 1;
        sheetsBody = JSON.parse(init.body);
        return new Response(JSON.stringify({ status: 'success', duplicate: false }), { status: 200 });
      }
      if (urlStr.includes('Lead.CreateOrUpdate')) {
        lsqCalls += 1;
        throw new Error('LeadSquared must NOT be called while PAUSE_CRM_DELIVERY is active');
      }
      if (urlStr.includes('executebylapptoken')) {
        nexusCalls += 1;
        throw new Error('UNext LAPP / Nexus must NOT be called while PAUSE_CRM_DELIVERY is active');
      }
      throw new Error(`Unexpected URL: ${urlStr}`);
    }) as typeof fetch;

    const directLsq = await sendToLeadSquaredRest(sampleLead, {
      fetchImpl: mockFetch,
      accessKey: 'ak',
      secretKey: 'sk',
    });
    assert.equal(directLsq.attempted, false);
    assert.equal(directLsq.success, false);
    assert.equal(directLsq.skipped, true);

    const directNexus = await sendToUnextLapp(sampleLead, {
      fetchImpl: mockFetch,
      unextApiKey: 'xk',
    });
    assert.equal(directNexus.attempted, false);
    assert.equal(directNexus.success, false);
    assert.equal(directNexus.skipped, true);

    const req = { method: 'POST', body: { ...sampleLead } };
    const res = createMockRes();
    await withMockedCaptureEnv(mockFetch, () => captureHandler(req, res), pauseEnv);

    assert.equal(res.statusCode, 200);
    assert.equal(res.body.success, true);
    assert.equal(res.body.crmStatus, 'SavedToBackup');
    assert.equal(sheetsCalled, 1, 'Google Sheets & email notification webhook must run');
    assert.equal(lsqCalls, 0, 'LeadSquared must NOT be called when paused');
    assert.equal(nexusCalls, 0, 'Nexus must NOT be called when paused');
    assert.equal(res.body.delivery.crmPaused, true);
    assert.equal(res.body.delivery.leadSquared.attempted, false);
    assert.equal(res.body.delivery.leadSquared.success, false);
    assert.equal(res.body.delivery.leadSquared.skipped, true);
    assert.equal(res.body.delivery.nexus.attempted, false);
    assert.equal(res.body.delivery.nexus.success, false);
    assert.equal(res.body.delivery.nexus.skipped, true);
    assert.equal(res.body.delivery.sheetsBackup.success, true);
    assert.equal(sheetsBody.full_name, 'Aarav Sharma');
    assert.equal(sheetsBody.phone, '9876543210');
    assert.equal(sheetsBody.spreadsheet_id, '1SWq2KgPO9RNsbkP4RMEiQdsmhxU2-kz45NsOkv2DwiQ');
  }
});

test('Temporary CRM pause: returns failure (no false success) when Google Sheets/email webhook fails', async () => {
  // Case 1: Apps Script HTTP 500
  const httpFailFetch = (async (url: any) => {
    if (String(url) === SHEETS_BACKUP_ENDPOINT) {
      return new Response('Internal Error', { status: 500 });
    }
    throw new Error('CRM endpoints must not be called while paused');
  }) as typeof fetch;

  const req1 = { method: 'POST', body: { ...sampleLead } };
  const res1 = createMockRes();
  await withMockedCaptureEnv(httpFailFetch, () => captureHandler(req1, res1), 'true');

  assert.equal(res1.statusCode, 502);
  assert.equal(res1.body.success, false);
  assert.equal(res1.body.delivery.crmPaused, true);
  assert.equal(res1.body.delivery.sheetsBackup.success, false);

  // Case 2: Apps Script returns HTTP 200 with { status: "error" }
  const appScriptErrFetch = (async (url: any) => {
    if (String(url) === SHEETS_BACKUP_ENDPOINT) {
      return new Response(JSON.stringify({ status: 'error', message: 'Quota exceeded' }), { status: 200 });
    }
    throw new Error('CRM endpoints must not be called while paused');
  }) as typeof fetch;

  const req2 = { method: 'POST', body: { ...sampleLead } };
  const res2 = createMockRes();
  await withMockedCaptureEnv(appScriptErrFetch, () => captureHandler(req2, res2), 'true');

  assert.equal(res2.statusCode, 502);
  assert.equal(res2.body.success, false);
  assert.equal(res2.body.delivery.crmPaused, true);
  assert.equal(res2.body.delivery.sheetsBackup.success, false);
});
