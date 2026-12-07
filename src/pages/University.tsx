import React, { useMemo, useState, useEffect, lazy, Suspense } from 'react';
import { useParams, Navigate, Link, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  FileCheck2,
  GraduationCap,
  Laptop,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { COURSES } from '../data/courses';
import { HIRING_PARTNERS } from '../data/images';
import { UNIVERSITY_ALIAS_MAP, UNIVERSITY_PROFILES, UniversityProfile } from '../data/universities';
import { useModal } from '../context/ModalContext';
import { getWhatsAppURL } from '../utils/whatsapp';
import { UniversityOfficialHighlightsSection, UniversityHighlightsId } from '../components/mba-marketing/UniversityOfficialHighlightsSection';
import { UniversityCertificateSection, UniversityCertificateId } from '../components/mba-marketing/UniversityCertificateSection';
import { MarketingFacultySection } from '../components/mba-marketing/MarketingFacultySection';
import { MarketingReviewsSection, UniversityReviewsConfig } from '../components/mba-marketing/MarketingReviewsSection';

const UniversityCourses = lazy(() =>
  import('../components/UniversityCourses').then((m) => ({ default: m.UniversityCourses }))
);

const CODE_TO_COMPONENT_ID: Record<UniversityProfile['code'], UniversityHighlightsId & UniversityCertificateId & UniversityReviewsConfig['id']> = {
  MUJ: 'muj',
  SMU: 'smu',
  AMITY: 'amity',
  LPU: 'lpu',
  GLA: 'gla',
  AJU: 'arkajain',
};

const PHOTO_CAMPUS_CODES = new Set<UniversityProfile['code']>(['MUJ', 'AMITY', 'LPU', 'AJU']);

type DegreeFilter = 'all' | 'pg' | 'ug';

export function University() {
  const { code } = useParams<{ code: string }>();
  const location = useLocation();
  const { openModal } = useModal();

  const normalizedCode = code?.toLowerCase().trim().replace(/\/$/, '') || '';
  const canonicalSlug = UNIVERSITY_ALIAS_MAP[normalizedCode];
  const universityInfo = canonicalSlug ? UNIVERSITY_PROFILES[canonicalSlug] : undefined;

  const [degreeFilter, setDegreeFilter] = useState<DegreeFilter>('all');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [campusImgError, setCampusImgError] = useState(false);
  const [logoImgError, setLogoImgError] = useState(false);

  // Reset local interactive state when switching universities
  useEffect(() => {
    setDegreeFilter('all');
    setOpenFaqIdx(0);
    setCampusImgError(false);
    setLogoImgError(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [canonicalSlug]);

  // Redirect shorthand aliases to canonical slug
  if (canonicalSlug && normalizedCode !== canonicalSlug) {
    return <Navigate to={`/university/${canonicalSlug}`} replace />;
  }

  const universityCourses = useMemo(() => {
    if (!universityInfo) return [];
    if (universityInfo.courses && universityInfo.courses.length > 0) {
      return universityInfo.courses;
    }
    return COURSES.filter((course) => course.universityCode === universityInfo.code);
  }, [universityInfo]);

  const pgCourses = useMemo(
    () => universityCourses.filter((c) => c.duration.includes('24')),
    [universityCourses]
  );
  const ugCourses = useMemo(
    () => universityCourses.filter((c) => !c.duration.includes('24')),
    [universityCourses]
  );

  const filteredCourses = useMemo(() => {
    if (degreeFilter === 'pg') return pgCourses;
    if (degreeFilter === 'ug') return ugCourses;
    return universityCourses;
  }, [degreeFilter, pgCourses, ugCourses, universityCourses]);

  // Dynamic SEO Metadata & JSON-LD Structured Data
  useEffect(() => {
    if (!universityInfo) return;

    const prevTitle = document.title;
    document.title = universityInfo.seoTitle;

    const setMetaTag = (attr: 'name' | 'property', key: string, content: string) => {
      let tag = document.querySelector(`meta[${attr}="${key}"]`);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute(attr, key);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
    };

    setMetaTag('name', 'description', universityInfo.seoDescription);
    setMetaTag('name', 'keywords', universityInfo.seoKeywords);
    setMetaTag('property', 'og:title', universityInfo.seoTitle);
    setMetaTag('property', 'og:description', universityInfo.seoDescription);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', universityInfo.canonicalUrl);

    const scriptId = 'university-page-jsonld';
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }

    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'CollegeOrUniversity',
      name: universityInfo.name,
      description: universityInfo.seoDescription,
      url: universityInfo.canonicalUrl,
      sameAs: universityInfo.officialUrl,
      address: {
        '@type': 'PostalAddress',
        addressLocality: universityInfo.location,
        addressCountry: 'IN',
      },
    });

    return () => {
      document.title = prevTitle;
      document.getElementById(scriptId)?.remove();
    };
  }, [universityInfo]);

  if (!universityInfo) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F5F5F5]">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-[#1A1A1A] mb-4">University Not Found</h1>
          <p className="text-[#666666] mb-8">The university code "{code}" could not be found.</p>
          <Link to="/courses" className="text-[#F26522] font-bold hover:underline">
            View All Programs
          </Link>
        </div>
      </div>
    );
  }

  const componentKeyId = CODE_TO_COMPONENT_ID[universityInfo.code];
  const hasPhotoCampus = PHOTO_CAMPUS_CODES.has(universityInfo.code) && !campusImgError;
  const whatsappUrl = getWhatsAppURL(location.pathname);

  const handleOpenUniversityModal = (trigger: string, title?: string, subtitle?: string) => {
    openModal({
      university: universityInfo.name,
      university_code: universityInfo.code,
      form_trigger: trigger,
      title: title || `Get ${universityInfo.shortName} Fee & Admission Guide`,
      subtitle:
        subtitle ||
        `Receive verified ${universityInfo.name} programme details, eligibility criteria, and zero-cost EMI options.`,
      page_url: window.location.href,
    });
  };

  return (
    <div key={canonicalSlug} className="bg-white min-h-screen text-[#1A1A1A]">
      {/* 1. University Hero Banner + 4-Column Quick Credentials Strip */}
      <section className={`bg-gradient-to-br ${universityInfo.theme} text-white pt-14 pb-12 sm:pt-16 sm:pb-14 px-4 sm:px-6 lg:px-8 relative overflow-hidden`}>
        <div aria-hidden="true" className="absolute inset-0 overflow-hidden opacity-10 pointer-events-none">
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full border-[40px] border-white/30" />
          <div className="absolute -bottom-24 left-10 w-64 h-64 rounded-full border-[24px] border-white/20" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch mb-10">
            {/* Hero Left: Institutional Identity & Action */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-xs sm:text-sm font-medium text-white/90 tracking-wide mb-3">
                {universityInfo.features.join(' · ')}
              </p>

              <h1 className="text-3xl sm:text-4xl lg:text-[3.1rem] font-extrabold tracking-tight leading-[1.12] mb-4 [text-wrap:balance]">
                {universityInfo.name}
              </h1>

              <p className="text-sm sm:text-base text-white/90 leading-relaxed max-w-2xl mb-7">
                {universityInfo.description}
              </p>

              <div className="flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => handleOpenUniversityModal('university_hero_counselling')}
                  className="bg-white text-[#1A1A1A] hover:bg-gray-100 font-bold text-sm px-6 py-3.5 rounded-xl shadow-lg transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
                >
                  <span>Get Free Counselling</span>
                  <ArrowRight className="w-4 h-4 text-[#F26522]" />
                </button>

                <a
                  href="#university-programs"
                  className="bg-white/10 hover:bg-white/20 text-white border border-white/30 font-semibold text-sm px-5 py-3.5 rounded-xl transition-colors inline-flex items-center gap-2 whitespace-nowrap"
                >
                  <span>Browse {universityCourses.length} Programmes</span>
                </a>
              </div>
            </div>

            {/* Hero Right: University Campus & Official Portal Identity Card */}
            <div className="lg:col-span-5 flex flex-col">
              <div className="bg-white text-[#1A1A1A] rounded-2xl overflow-hidden shadow-xl border border-white/20 flex flex-col h-full">
                <div className="relative h-48 sm:h-56 bg-slate-100 overflow-hidden flex items-center justify-center">
                  {hasPhotoCampus ? (
                    <img
                      src={universityInfo.campusImage}
                      alt={`${universityInfo.name} Campus`}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                      onError={() => setCampusImgError(true)}
                    />
                  ) : !campusImgError && universityInfo.campusImage ? (
                    <img
                      src={universityInfo.campusImage}
                      alt={`${universityInfo.name} Online Showcase`}
                      className="w-full h-full object-contain p-5 bg-gradient-to-br from-slate-50 to-orange-50/40"
                      referrerPolicy="no-referrer"
                      onError={() => setCampusImgError(true)}
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 text-slate-600 p-6 text-center">
                      <Building2 className="w-10 h-10 text-[#F26522] mb-2" />
                      <span className="font-bold text-sm">{universityInfo.name}</span>
                      <span className="text-xs text-slate-500 mt-1">{universityInfo.location}</span>
                    </div>
                  )}
                </div>

                <div className="p-5 flex items-center justify-between gap-4 bg-white border-t border-slate-100 mt-auto">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-14 h-14 rounded-xl border border-slate-200 bg-white p-1.5 flex items-center justify-center shrink-0">
                      {!logoImgError ? (
                        <img
                          src={universityInfo.logo}
                          alt={`${universityInfo.name} Logo`}
                          className="max-w-full max-h-full object-contain"
                          referrerPolicy="no-referrer"
                          onError={() => setLogoImgError(true)}
                        />
                      ) : (
                        <span className="text-xs font-extrabold text-[#0B1B48]">{universityInfo.code}</span>
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold text-[#F26522] truncate">
                        {universityInfo.portalExperience.portalName}
                      </p>
                      <p className="text-sm font-bold text-[#0B1B48] truncate">
                        {universityInfo.location}
                      </p>
                      <p className="text-xs text-slate-500 truncate mt-0.5">
                        {universityInfo.portalExperience.intakeCycles}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Column Quick Credentials Strip (Full-Width Below Split) */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 pt-6 border-t border-white/20">
            {universityInfo.quickStats.map((stat, idx) => (
              <div
                key={idx}
                className="bg-black/15 backdrop-blur-xs rounded-xl px-4 py-3.5 border border-white/15"
              >
                <div className="text-xs text-white/75 font-medium">{stat.label}</div>
                <div className="text-base sm:text-lg font-extrabold text-white mt-0.5 tabular-nums">
                  {stat.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Online Degree Programmes Offered by University */}
      <section id="university-programs" className="py-14 sm:py-16 bg-[#FAFAFA] border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#F26522] mb-1.5">
                UGC-Entitled Online Degrees
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1B48] tracking-tight">
                Programmes Offered by {universityInfo.shortName}
              </h2>
              <p className="text-sm text-gray-600 mt-1.5 max-w-2xl">
                Compare degree duration, specializations, eligibility, and monthly EMI plans offered through {universityInfo.name}.
              </p>
            </div>

            {pgCourses.length > 0 && ugCourses.length > 0 && (
              <div className="inline-flex items-center gap-1 p-1 bg-white border border-gray-200 rounded-xl self-start md:self-auto">
                <button
                  type="button"
                  onClick={() => setDegreeFilter('all')}
                  className={`px-3.5 py-2 text-xs font-bold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    degreeFilter === 'all'
                      ? 'bg-[#0B1B48] text-white'
                      : 'text-gray-600 hover:text-[#0B1B48]'
                  }`}
                >
                  All ({universityCourses.length})
                </button>
                <button
                  type="button"
                  onClick={() => setDegreeFilter('pg')}
                  className={`px-3.5 py-2 text-xs font-bold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    degreeFilter === 'pg'
                      ? 'bg-[#0B1B48] text-white'
                      : 'text-gray-600 hover:text-[#0B1B48]'
                  }`}
                >
                  Postgraduate ({pgCourses.length})
                </button>
                <button
                  type="button"
                  onClick={() => setDegreeFilter('ug')}
                  className={`px-3.5 py-2 text-xs font-bold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    degreeFilter === 'ug'
                      ? 'bg-[#0B1B48] text-white'
                      : 'text-gray-600 hover:text-[#0B1B48]'
                  }`}
                >
                  Undergraduate ({ugCourses.length})
                </button>
              </div>
            )}
          </div>

          <Suspense fallback={<div className="h-40 flex items-center justify-center text-sm text-gray-500">Loading Programmes...</div>}>
            <UniversityCourses courses={filteredCourses} />
          </Suspense>
        </div>
      </section>

      {/* 3. Official Portal Highlights (Rankings, Accreditations & Key Ecosystem) */}
      <UniversityOfficialHighlightsSection
        universityId={componentKeyId}
        onOpenLeadModal={handleOpenUniversityModal}
      />

      {/* 4. Official LMS, Learning Experience & Eligibility Snapshot */}
      <section className="py-14 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <p className="text-xs font-bold uppercase tracking-wider text-[#F26522] mb-1.5">
              {universityInfo.portalExperience.portalName}
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1B48] tracking-tight [text-wrap:balance]">
              {universityInfo.portalExperience.portalHeadline}
            </h2>
            <p className="text-sm text-gray-600 mt-2.5 leading-relaxed">
              {universityInfo.portalExperience.portalDescription}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left 7 Cols: 4 Numbered Official Learning Pillars */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {universityInfo.portalExperience.pillars.map((pillar) => (
                <div
                  key={pillar.number}
                  className="bg-[#FAFAFA] border border-gray-200 rounded-2xl p-6 hover:border-[#F26522]/60 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-sm font-extrabold text-[#F26522] font-mono tabular-nums">
                        {pillar.number}.
                      </span>
                      <span className="text-[11px] font-medium text-gray-500">
                        {pillar.subtitle}
                      </span>
                    </div>
                    <h3 className="text-base font-extrabold text-[#0B1B48] mb-2">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Right 5 Cols: Academic Format, Eligibility & Documents */}
            <div className="lg:col-span-5 bg-[#F8FAFC] border border-slate-200 rounded-2xl p-6 sm:p-7 space-y-6">
              <div>
                <h3 className="text-base font-extrabold text-[#0B1B48] mb-3 flex items-center gap-2">
                  <Laptop className="w-4 h-4 text-[#F26522] shrink-0" />
                  <span>Academic Delivery &amp; Exam Format</span>
                </h3>
                <dl className="space-y-2.5 text-xs sm:text-sm">
                  <div className="flex flex-col border-b border-slate-200/80 pb-2">
                    <dt className="text-slate-500 font-medium">Learning Format</dt>
                    <dd className="font-semibold text-[#0B1B48] mt-0.5">{universityInfo.portalExperience.learningMode}</dd>
                  </div>
                  <div className="flex flex-col border-b border-slate-200/80 pb-2">
                    <dt className="text-slate-500 font-medium">Assessment Pattern</dt>
                    <dd className="font-semibold text-[#0B1B48] mt-0.5">{universityInfo.portalExperience.evaluationModel}</dd>
                  </div>
                  <div className="flex flex-col">
                    <dt className="text-slate-500 font-medium">Batch Intakes</dt>
                    <dd className="font-semibold text-[#0B1B48] mt-0.5">{universityInfo.portalExperience.intakeCycles}</dd>
                  </div>
                </dl>
              </div>

              <div className="pt-4 border-t border-slate-200">
                <h3 className="text-base font-extrabold text-[#0B1B48] mb-3 flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-[#F26522] shrink-0" />
                  <span>Eligibility Criteria</span>
                </h3>
                <div className="space-y-3">
                  {universityInfo.eligibilityList.map((item, idx) => (
                    <div key={idx} className="text-xs sm:text-sm">
                      <p className="font-bold text-[#0B1B48]">{item.program}</p>
                      <p className="text-slate-600 mt-0.5 leading-relaxed">{item.criteria}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200">
                <h3 className="text-sm font-extrabold text-[#0B1B48] mb-2.5 flex items-center gap-2">
                  <FileCheck2 className="w-4 h-4 text-[#F26522] shrink-0" />
                  <span>Documents Required for Enrolment</span>
                </h3>
                <ul className="space-y-1.5 text-xs text-slate-600">
                  {universityInfo.documentsRequired.map((doc, dIdx) => (
                    <li key={dIdx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() =>
                  handleOpenUniversityModal(
                    'university_eligibility_check',
                    `Check Eligibility for ${universityInfo.shortName}`,
                    'Get a free eligibility verification and DEB-ID assistance from our academic advisor.'
                  )
                }
                className="w-full bg-[#0B1B48] hover:bg-[#162d6e] text-white font-bold text-xs sm:text-sm py-3 px-4 rounded-xl transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Check Eligibility &amp; DEB-ID Support</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Tuition Fees, EMI Plans & 5-Step Admission Process */}
      <section className="py-14 sm:py-16 bg-[#FAFAFA] border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Fee Overview Table */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#F26522] mb-1.5">
                  Fee Structure &amp; Zero-Cost EMI
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1B48] tracking-tight">
                  {universityInfo.shortName} Programme Fees &amp; Financing
                </h2>
              </div>
              <button
                type="button"
                onClick={() =>
                  handleOpenUniversityModal(
                    'university_fee_scholarship',
                    `${universityInfo.shortName} Scholarship & EMI Breakdown`,
                    'Explore applicable scholarships, defense/merit grants, and monthly EMI tenures.'
                  )
                }
                className="bg-[#F26522] hover:bg-[#d95314] text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-xl transition-colors inline-flex items-center gap-2 self-start sm:self-auto cursor-pointer whitespace-nowrap"
              >
                <span>Request Official Fee Sheet</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#0B1B48] text-white text-xs uppercase tracking-wider">
                      <th className="py-3.5 px-5 font-bold">Programme</th>
                      <th className="py-3.5 px-5 font-bold">Duration</th>
                      <th className="py-3.5 px-5 font-bold">Tuition Summary</th>
                      <th className="py-3.5 px-5 font-bold">Monthly EMI / Plan</th>
                      <th className="py-3.5 px-5 font-bold text-right">Details</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 text-xs sm:text-sm">
                    {universityInfo.feeOverview.map((fee, idx) => (
                      <tr key={idx} className="hover:bg-orange-50/30 transition-colors">
                        <td className="py-4 px-5 font-bold text-[#0B1B48]">{fee.program}</td>
                        <td className="py-4 px-5 text-gray-600 tabular-nums whitespace-nowrap">{fee.duration}</td>
                        <td className="py-4 px-5 font-semibold text-gray-800 tabular-nums">{fee.feeSummary}</td>
                        <td className="py-4 px-5 text-gray-700 tabular-nums">{fee.emiInfo}</td>
                        <td className="py-4 px-5 text-right">
                          <button
                            type="button"
                            onClick={() =>
                              handleOpenUniversityModal(
                                `fee_table_${idx}`,
                                `${fee.program} — Fee & EMI Plan`,
                                `${universityInfo.name} · ${fee.feeSummary}`
                              )
                            }
                            className="text-xs font-bold text-[#F26522] hover:text-[#d95314] hover:underline cursor-pointer whitespace-nowrap"
                          >
                            Get EMI Plan
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* 5-Step Admission Process */}
          <div>
            <div className="mb-6">
              <p className="text-xs font-bold uppercase tracking-wider text-[#F26522] mb-1.5">
                Online Admission Workflow
              </p>
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#0B1B48]">
                How to Apply for {universityInfo.shortName} Online
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {universityInfo.admissionSteps.map((st) => (
                <div
                  key={st.step}
                  className="bg-white border border-gray-200 rounded-2xl p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="text-lg font-extrabold text-[#F26522] font-mono tabular-nums mb-2">
                      {st.step}
                    </div>
                    <h4 className="text-sm font-extrabold text-[#0B1B48] mb-1.5">
                      {st.title}
                    </h4>
                    <p className="text-xs text-gray-600 leading-relaxed">
                      {st.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Sample Degree Certificate Showcase */}
      <UniversityCertificateSection
        universityId={componentKeyId}
        onOpenLeadModal={handleOpenUniversityModal}
      />

      {/* 7. Career Services & Hiring Partners */}
      <section className="py-14 sm:py-16 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#F26522] mb-1.5">
                Placement &amp; Career Support
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1B48] tracking-tight mb-3 [text-wrap:balance]">
                Career Services &amp; Corporate Hiring Network
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed mb-5">
                {universityInfo.placementSummary}
              </p>

              <p className="text-xs font-bold text-[#0B1B48] mb-3">
                {universityInfo.portalExperience.careerPartnersStat}
              </p>

              <ul className="space-y-2.5 mb-6">
                {universityInfo.placementHighlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() =>
                  handleOpenUniversityModal(
                    'university_placement_support',
                    `${universityInfo.shortName} Career Services & Brochure`,
                    'Explore corporate placement readiness, alumni outcomes, and resume workshops.'
                  )
                }
                className="bg-[#0B1B48] hover:bg-[#162d6e] text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-xl transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Talk to Career Counsellor</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-[#FAFAFA] border border-gray-200 rounded-2xl p-5 sm:p-6">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-xs font-bold text-[#0B1B48]">
                    Representative Corporate Recruiters &amp; Alumni Employers
                  </span>
                  <span className="text-[11px] text-gray-500">
                    Placement Assistance Network
                  </span>
                </div>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                  {HIRING_PARTNERS.slice(0, 12).map((partner) => (
                    <div
                      key={partner.name}
                      className="bg-white border border-gray-200/80 rounded-xl h-16 px-3 flex items-center justify-center"
                    >
                      <img
                        src={partner.logo}
                        alt={partner.name}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="max-h-8 max-w-full object-contain"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Academic Faculty Showcase (when available for MUJ, SMU, AMITY, LPU, GLA) */}
      {universityInfo.code !== 'AJU' && (
        <div className="py-14 sm:py-16 bg-white">
          <MarketingFacultySection
            universityId={componentKeyId}
            title={`Learn From ${universityInfo.shortName} Faculty & Academic Leaders`}
            subtitle={`Watch faculty introductions and subject walkthroughs from professors teaching online programmes at ${universityInfo.name}.`}
          />
        </div>
      )}

      {/* 9. Verified Student & Alumni Testimonials */}
      <MarketingReviewsSection
        defaultUnivId={componentKeyId}
        reviewsTitle={`${universityInfo.name} Student & Alumni Reviews`}
        reviewsSubtitle={`Verified experiences shared by learners enrolled in ${universityInfo.name} online degree programmes.`}
      />

      {/* 10. Frequently Asked Questions + Final Counselling CTA */}
      <section className="py-14 sm:py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <p className="text-xs font-bold uppercase tracking-wider text-[#F26522] mb-1.5">
              Common Questions
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1B48] tracking-tight">
              {universityInfo.shortName} Online Admissions FAQs
            </h2>
          </div>

          <div className="space-y-3 mb-12">
            {universityInfo.faqs.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={idx}
                  className="border border-gray-200 rounded-xl bg-[#FAFAFA] overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-[#0B1B48] hover:text-[#F26522] transition-colors cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#F26522] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 pt-1 text-xs sm:text-sm text-gray-600 leading-relaxed border-t border-gray-200/70 bg-white">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Bottom Conversion Strip */}
          <div className="bg-gradient-to-r from-[#0B1B48] to-[#162d6e] rounded-2xl p-6 sm:p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-lg">
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2 text-xs font-semibold text-orange-300 mb-1.5">
                <ShieldCheck className="w-4 h-4" />
                <span>Free Official Admission &amp; DEB-ID Counselling</span>
              </div>
              <h3 className="text-lg sm:text-xl font-extrabold">
                Need Help Choosing a {universityInfo.shortName} Programme?
              </h3>
              <p className="text-xs sm:text-sm text-gray-200 mt-1 max-w-xl">
                Speak with an advisor for latest intake dates, semester fee options, and scholarship eligibility.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => handleOpenUniversityModal('university_bottom_cta')}
                className="bg-[#F26522] hover:bg-[#d95314] text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-xl transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <Phone className="w-4 h-4" />
                <span>Request Callback</span>
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold text-xs sm:text-sm px-5 py-3 rounded-xl transition-colors inline-flex items-center gap-2 whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
                <span>WhatsApp Advisor</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
