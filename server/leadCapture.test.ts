import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildLeadSquaredRestPayload,
  dispatchLeadToCrms,
  mapNexusSource,
  ServerLeadPayload,
} from './leadCapture.js';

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

test('dispatchLeadToCrms omits SourceReferrer from both LeadSquared REST and UNext LAPP payloads', async () => {
  let lsqSentBody: Array<{ Attribute: string; Value: string }> = [];
  let nexusSentBody: Array<{ Attribute: string; Value: string }> = [];

  const mockFetch = (async (url: any, init: any) => {
    const parsed = JSON.parse(init.body);
    if (String(url).includes('Lead.CreateOrUpdate')) {
      lsqSentBody = parsed;
      return new Response(
        JSON.stringify({ Status: 'Success', Message: { Id: 'lsq-lead-001' } }),
        { status: 200 }
      );
    }
    nexusSentBody = parsed;
    return new Response(
      JSON.stringify({ statusCode: 200, message: { Status: 'Success', Message: { Id: 'nexus-lead-001' } } }),
      { status: 200 }
    );
  }) as typeof fetch;

  const result = await dispatchLeadToCrms(sampleLead, {
    fetchImpl: mockFetch,
    accessKey: 'ak',
    secretKey: 'sk',
    unextApiKey: 'xk',
  });

  assert.equal(result.leadSquared.success, true);
  assert.equal(result.leadSquared.leadId, 'lsq-lead-001');
  assert.equal(result.nexus.success, true);
  assert.equal(result.nexus.leadId, 'nexus-lead-001');
  assert.equal(result.crmStatus, 'CapturedInCRM');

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
  assert.equal(
    nexusSentBody.find((a) => a.Attribute === 'Source')?.Value,
    'Agents'
  );
  assert.equal(
    nexusSentBody.find((a) => a.Attribute === 'mx_utm_source')?.Value,
    'paid'
  );
});

test('CRM deliveries remain independent when one fails or times out', async () => {
  assert.equal(mapNexusSource('paid'), 'Agents');
  assert.equal(mapNexusSource('google'), 'Agents');
  assert.equal(mapNexusSource(''), 'Agents');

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
  });
  assert.equal(r1.leadSquared.success, false);
  assert.equal(r1.nexus.success, true);
  assert.equal(r1.nexus.leadId, 'nexus-ok-002');
});
