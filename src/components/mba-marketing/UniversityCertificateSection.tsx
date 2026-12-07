import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Eye,
  QrCode,
  ShieldCheck,
  X
} from 'lucide-react';
import { IMAGES } from '../../data/images';

export type UniversityCertificateId =
  | 'muj'
  | 'smu'
  | 'gla'
  | 'amity'
  | 'lpu'
  | 'arkajain';

interface CertificateSpec {
  id: UniversityCertificateId;
  universityName: string;
  universitySubTitle: string;
  locationLabel: string;
  logo: string;
  accreditationLine: string;
  heading: string;
  description: string;
  highlights: string[];
  verificationNote: string;
  ctaLabel: string;
  ctaSubtitle: string;
  /** Real certificate image asset when available */
  certificateImage?: string;
  /** Sample degree fields for specimen preview card */
  sampleStudentName: string;
  sampleDegreeTitle: string;
  sampleSpecialization: string;
  sampleSealGrade: string;
  sampleRegNo: string;
  accentHex: string;
}

const CERTIFICATE_DATA: Record<UniversityCertificateId, CertificateSpec> = {
  muj: {
    id: 'muj',
    universityName: 'Manipal University Jaipur',
    universitySubTitle: 'Faculty of Management & Commerce',
    locationLabel: 'Jaipur, Rajasthan · NAAC A+ Accredited',
    logo: IMAGES.mujLogo,
    accreditationLine:
      'UGC-DEB Entitled · NAAC A+ Accredited · NIRF #58 University · WES Eligible',
    heading: 'Earn a Campus-Equivalent MUJ Online MBA Degree',
    description:
      'Upon completing all four semesters and capstone requirements, graduates are conferred the official Master of Business Administration (MBA) degree by Manipal University Jaipur — identical in academic standing and corporate recognition to the full-time campus degree.',
    highlights: [
      'Bears the official Manipal University Jaipur seal with Vice-Chancellor and Registrar signatures',
      'Evaluated and recognized by World Education Services (WES) for overseas careers and immigration',
      'Eligible for PSU, government examinations, and doctoral (PhD) progression across India',
      'Conferred at the MUJ Jaipur convocation ceremony or delivered via insured postal dispatch'
    ],
    verificationNote:
      'Sample MUJ MBA degree format shown for illustration. Official degree carries student serial number & university authentication.',
    ctaLabel: 'Verify Sample Degree & Eligibility',
    ctaSubtitle:
      'Get the official MUJ Online MBA brochure, sample marksheet format, and intake schedule',
    certificateImage: '/images/mba-certificate-muj.svg',
    sampleStudentName: 'Aarav Kulkarni',
    sampleDegreeTitle: 'Master of Business Administration',
    sampleSpecialization: 'Finance & Analytics',
    sampleSealGrade: 'NAAC A+',
    sampleRegNo: 'MUJ/MBA/OL/2026-0418',
    accentHex: '#F26522'
  },
  smu: {
    id: 'smu',
    universityName: 'Sikkim Manipal University',
    universitySubTitle: 'Directorate of Distance & Online Education',
    locationLabel: 'Gangtok, Sikkim · Established 1995',
    logo: IMAGES.smuLogo,
    accreditationLine:
      'UGC-DEB Entitled · NAAC A+ Accredited · AIU Member · Estd. 1995',
    heading: 'Official SMU Dual-Specialization MBA Degree Certificate',
    description:
      'Graduating learners receive the statutory Master of Business Administration (MBA) degree from Sikkim Manipal University under Section 2(f) of the UGC Act, carrying full equivalence with on-campus postgraduate degrees.',
    highlights: [
      'Awarded by Sikkim Manipal University with dual-specialization academic transcript recognition',
      'Built-in serial and QR verification markers for effortless corporate HR background checks',
      'Backed by AIU membership and 30 years of Manipal distance and online academic credibility',
      'Accepted by multinational recruiters, public sector organizations, and higher-study boards'
    ],
    verificationNote:
      'Official SMU sample degree certificate shown. Final parchment records chosen dual specializations and CGPA.',
    ctaLabel: 'Request SMU Degree & Fee Guide',
    ctaSubtitle:
      'Receive official degree verification details, dual-track syllabus, and scholarship rules',
    certificateImage: '/images/smu-certificate.svg',
    sampleStudentName: 'Priyanka Sharma',
    sampleDegreeTitle: 'Master of Business Administration',
    sampleSpecialization: 'Marketing & Human Resource Management',
    sampleSealGrade: 'NAAC A+',
    sampleRegNo: 'SMU/OL/MBA/2026-1192',
    accentHex: '#F26522'
  },
  gla: {
    id: 'gla',
    universityName: 'GLA University, Mathura',
    universitySubTitle: 'Centre for Distance & Online Education',
    locationLabel: 'Mathura, Uttar Pradesh · NAAC A+ (3.46)',
    logo: IMAGES.glaOnlineLogo,
    accreditationLine:
      'UGC-DEB Entitled · NAAC A+ (3.46) · AICTE Approved · WES Recognized',
    heading: 'GLA University UGC-Entitled Online MBA Degree',
    description:
      'Complete your postgraduate management journey with a UGC-DEB entitled and AICTE-approved Master of Business Administration degree from GLA University, recognized globally by WES and aligned with IACBE quality benchmarks.',
    highlights: [
      'Officially conferred by GLA University, Mathura under Online Learning (OL) regulations',
      'Documents MBA degree title, chosen specialization elective, and earned CGPA/division',
      'Integrated with DigiLocker (NAD) and a unique verification ID for instant employer validation',
      'Recognized by WES (World Education Services) for international job and migration assessments'
    ],
    verificationNote:
      'Illustrative GLA University Online degree specimen based on official UGC-DEB Online Learning format.',
    ctaLabel: 'Check GLA Sample Degree & Brochure',
    ctaSubtitle:
      'Get full specialization details, merit-based admission steps, and WES recognition info',
    sampleStudentName: 'Rohan Deshmukh',
    sampleDegreeTitle: 'Master of Business Administration',
    sampleSpecialization: 'Financial Management & Strategy',
    sampleSealGrade: 'NAAC A+',
    sampleRegNo: 'GLA/CDOE/MBA/2026-0842',
    accentHex: '#0B1B48'
  },
  amity: {
    id: 'amity',
    universityName: 'Amity University Online',
    universitySubTitle: 'Amity University Uttar Pradesh',
    locationLabel: 'Noida, NCR · QS Asia-Pacific Top 10',
    logo: IMAGES.amityOnlineLogo,
    accreditationLine:
      'UGC-DEB Entitled · NAAC A+ · WASC (USA) & QAA (UK) · WES Recognized',
    heading: 'Globally Accredited Amity Online MBA Degree',
    description:
      'Graduate with India’s only QS-ranked Online MBA degree carrying rare international accreditations from WASC (USA) and QAA (UK) alongside full UGC-DEB and WES recognition.',
    highlights: [
      'Carries the Amity University Uttar Pradesh seal with Registrar and Vice-Chancellor signatures',
      'Protected by security hologram and QR code verifiable on Amity OCVS and DigiLocker',
      'Accepted by World Education Services (WES) for North American employment and PR pathways',
      'Equivalent to on-campus MBA for Fortune 500 hiring, embassies, and doctoral studies'
    ],
    verificationNote:
      'Illustrative Amity University Online degree specimen. Official degree includes security hologram & OCVS QR verification.',
    ctaLabel: 'Verify Amity Sample Degree & Specs',
    ctaSubtitle:
      'Download official Amity Online MBA prospectus with WASC, QAA & WES credential details',
    sampleStudentName: 'Ananya Verma',
    sampleDegreeTitle: 'Master of Business Administration',
    sampleSpecialization: 'Business Analytics & Leadership',
    sampleSealGrade: 'NAAC A+',
    sampleRegNo: 'AUO/MBA/2026-3094',
    accentHex: '#102C6D'
  },
  lpu: {
    id: 'lpu',
    universityName: 'Lovely Professional University',
    universitySubTitle: 'Centre for Distance and Online Education',
    locationLabel: 'Phagwara, Punjab · NIRF #31 University',
    logo: IMAGES.lpuLogo,
    accreditationLine:
      'UGC-DEB Entitled · AICTE Approved · NAAC A++ (3.68/4.00) · NIRF #31',
    heading: 'Earn a NAAC A++ LPU Online MBA Degree',
    description:
      'Graduate with a prestigious NAAC A++ (3.68/4.00) MBA degree conferred by Lovely Professional University, bearing both UGC-DEB entitlement and AICTE approval for nationwide corporate and government parity.',
    highlights: [
      'Conferred under LPU’s NIRF Rank #31 university banner with Registrar & Controller seals',
      'Specifies Single or Dual MBA specialization, credits completed, and academic standing',
      'Digitally verifiable via university QR code, DigiLocker (NAD), and e-Sanad attestation support',
      'Eligible for WES global evaluation, UPSC/government promotions, and PhD admissions'
    ],
    verificationNote:
      'Illustrative LPU Online degree specimen format. Issued digitally on DigiLocker & physically upon graduation.',
    ctaLabel: 'Get LPU Sample Degree & EMI Plan',
    ctaSubtitle:
      'Request complete single/dual specialization curriculum and zero-cost EMI schedule',
    sampleStudentName: 'Vikramaditya Nair',
    sampleDegreeTitle: 'Master of Business Administration',
    sampleSpecialization: 'Operations & International Business',
    sampleSealGrade: 'NAAC A++',
    sampleRegNo: 'LPU/CDOE/MBA/2026-5217',
    accentHex: '#F26522'
  },
  arkajain: {
    id: 'arkajain',
    universityName: 'Arka Jain University',
    universitySubTitle: 'Centre for Online Education · JGI Group',
    locationLabel: 'Jamshedpur, Jharkhand · NAAC A Accredited',
    logo: IMAGES.arkaJainLogo,
    accreditationLine:
      'UGC-DEB Entitled · NAAC A Accredited · JGI Group · Jamshedpur',
    heading: 'UGC-Entitled Arka Jain University Online MBA Degree',
    description:
      'Part of the respected JGI (Jain Group of Institutions) network, Arka Jain University awards a statutory UGC-entitled Online MBA degree holding the same academic validity as its campus postgraduate programme.',
    highlights: [
      'Conferred by Arka Jain University, Jharkhand under UGC Online Learning regulations',
      'Records MBA degree title, chosen management specialization, and capstone completion',
      'Authenticated via official university verification records and UGC-DEB statutory listings',
      'Valid for corporate career progression, banking/PSU roles, and higher academic pursuits'
    ],
    verificationNote:
      'Illustrative Arka Jain University degree specimen. Official degree awarded upon meeting 4-semester academic requirements.',
    ctaLabel: 'Request Arka Jain Degree & Syllabus',
    ctaSubtitle:
      'Check eligibility, zero-cost EMI options, and all 7 specialized MBA tracks',
    sampleStudentName: 'Sneha Chatterjee',
    sampleDegreeTitle: 'Master of Business Administration',
    sampleSpecialization: 'Data Analytics & Artificial Intelligence',
    sampleSealGrade: 'NAAC A',
    sampleRegNo: 'AJU/OL/MBA/2026-1764',
    accentHex: '#1E3A8A'
  }
};

function SpecimenCertificateCard({
  spec,
  expanded = false
}: {
  spec: CertificateSpec;
  expanded?: boolean;
}) {
  const [logoError, setLogoError] = useState(false);

  return (
    <div
      className={`relative bg-[#FAF7F0] text-[#1A1A1A] rounded-lg border-2 border-[#B8924A] shadow-2xl overflow-hidden select-none ${
        expanded ? 'p-6 sm:p-10' : 'p-5 sm:p-7'
      }`}
    >
      {/* Inner Hairline Gold Frame */}
      <div className="border border-[#B8924A]/60 rounded p-4 sm:p-6 bg-gradient-to-b from-white/75 via-[#FAF7F0] to-[#F4EFE2] relative">
        {/* Corner Filigree Accents */}
        <span
          aria-hidden="true"
          className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-[#B8924A]"
        />
        <span
          aria-hidden="true"
          className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-[#B8924A]"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-[#B8924A]"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-[#B8924A]"
        />

        {/* Top University Identity */}
        <div className="text-center border-b border-[#B8924A]/35 pb-3.5 mb-4">
          <div className="flex items-center justify-center mb-2.5 min-h-[38px]">
            {!logoError ? (
              <img
                src={spec.logo}
                alt={spec.universityName}
                referrerPolicy="no-referrer"
                onError={() => setLogoError(true)}
                className="h-9 sm:h-11 w-auto max-w-[180px] object-contain"
              />
            ) : (
              <span className="font-serif font-bold text-base sm:text-lg text-[#0B1B48] tracking-wide">
                {spec.universityName}
              </span>
            )}
          </div>
          <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] text-[#0B1B48]">
            {spec.universityName}
          </p>
          <p className="text-[10px] sm:text-[11px] text-[#57534E] mt-0.5">
            {spec.universitySubTitle} · {spec.locationLabel}
          </p>
        </div>

        {/* Certificate Citation Body */}
        <div className="text-center space-y-2.5 sm:space-y-3 py-1">
          <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#78716C] font-semibold">
            Academic Senate &amp; Board of Management
          </p>
          <p className="text-xs sm:text-sm text-[#44403C] font-serif italic">
            Upon the recommendation of the Academic Council, hereby confers upon
          </p>
          <p className="text-lg sm:text-2xl font-serif font-bold text-[#0B1B48] tracking-tight">
            {spec.sampleStudentName}
          </p>
          <p className="text-[11px] sm:text-xs text-[#44403C]">
            the UGC-entitled postgraduate degree of
          </p>
          <h4 className="text-base sm:text-xl font-extrabold text-[#1A1A1A] tracking-tight uppercase">
            {spec.sampleDegreeTitle}
          </h4>
          <p className="text-xs sm:text-sm font-semibold text-[#9A3412]">
            Specialization in {spec.sampleSpecialization}
          </p>
          <p className="text-[10px] sm:text-[11px] text-[#57534E] max-w-md mx-auto leading-relaxed">
            in First Division with Distinction, having fulfilled all prescribed online curriculum,
            examinations, and capstone requirements.
          </p>
        </div>

        {/* Bottom Seal, Verification & Signatures */}
        <div className="mt-5 pt-4 border-t border-[#B8924A]/35 grid grid-cols-3 gap-2 items-end text-center">
          {/* Registrar Signature */}
          <div className="flex flex-col items-center">
            <span className="font-serif italic text-xs sm:text-sm text-[#0B1B48] mb-0.5">
              Dr. R. K. Verma
            </span>
            <div className="w-20 sm:w-24 h-px bg-[#78716C]/60 mb-1" />
            <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-[#57534E]">
              Registrar
            </span>
          </div>

          {/* Embossed Gold Seal + QR */}
          <div className="flex flex-col items-center justify-center">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border-2 border-[#B8924A] bg-gradient-to-br from-[#FDE68A]/50 via-[#D4AF37]/25 to-[#B8924A]/35 flex flex-col items-center justify-center shadow-inner">
              <Award className="w-5 h-5 sm:w-6 sm:h-6 text-[#9A6B16]" />
              <span className="text-[7px] sm:text-[8px] font-extrabold text-[#78350F] tracking-tight leading-none mt-0.5">
                {spec.sampleSealGrade}
              </span>
            </div>
            <span className="text-[8px] text-[#78716C] font-mono mt-1 tabular-nums">
              {spec.sampleRegNo}
            </span>
          </div>

          {/* Vice-Chancellor Signature + Verification Micro-Icon */}
          <div className="flex flex-col items-center">
            <span className="font-serif italic text-xs sm:text-sm text-[#0B1B48] mb-0.5">
              Prof. S. Krishnan
            </span>
            <div className="w-20 sm:w-24 h-px bg-[#78716C]/60 mb-1" />
            <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-[#57534E]">
              Vice-Chancellor
            </span>
          </div>
        </div>

        {/* Footer Micro Verification Bar */}
        <div className="mt-3 pt-2 border-t border-[#B8924A]/20 flex items-center justify-between text-[9px] text-[#78716C]">
          <span className="inline-flex items-center gap-1 font-medium">
            <QrCode className="w-3 h-3 text-[#0B1B48]" />
            <span>DigiLocker &amp; University Verification Format</span>
          </span>
          <span className="font-semibold uppercase tracking-wider text-[#9A3412]">
            Sample Format
          </span>
        </div>
      </div>
    </div>
  );
}

export interface UniversityCertificateSectionProps {
  universityId: UniversityCertificateId;
  onOpenLeadModal: (trigger: string, title?: string, subtitle?: string) => void;
}

export function UniversityCertificateSection({
  universityId,
  onOpenLeadModal
}: UniversityCertificateSectionProps) {
  const spec = CERTIFICATE_DATA[universityId];
  const [imgError, setImgError] = useState(false);
  const [zoomOpen, setZoomOpen] = useState(false);

  useEffect(() => {
    if (!zoomOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zoomOpen]);

  if (!spec) return null;

  const hasRealImage = Boolean(spec.certificateImage && !imgError);

  return (
    <section className="py-14 sm:py-16 bg-gradient-to-br from-[#0B1B48] via-[#10245C] to-[#0B1B48] text-white relative overflow-hidden cv-auto">
      {/* Subtle Architectural Geometry Backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 overflow-hidden pointer-events-none opacity-15"
      >
        <div className="absolute -top-28 -right-28 w-96 h-96 rounded-full border-[36px] border-[#F26522]" />
        <div className="absolute -bottom-32 -left-24 w-80 h-80 rounded-full border-[28px] border-white/20" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Statutory Degree Value & Checklist */}
          <div className="lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-wider text-[#F26522] mb-2.5 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>{spec.accreditationLine}</span>
            </p>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight mb-4 leading-tight [text-wrap:balance]">
              {spec.heading}
            </h2>

            <p className="text-sm sm:text-base text-gray-200 leading-relaxed mb-6">
              {spec.description}
            </p>

            <div className="bg-white/10 backdrop-blur-xs rounded-2xl border border-white/15 p-5 sm:p-6 mb-7">
              <h3 className="text-sm sm:text-base font-bold text-white mb-3.5">
                Degree Equivalence &amp; Verification Credentials
              </h3>
              <ul className="space-y-2.5">
                {spec.highlights.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-100 leading-relaxed"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#F26522] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  onOpenLeadModal(
                    `${universityId}_certificate_cta`,
                    spec.ctaLabel,
                    spec.ctaSubtitle
                  )
                }
                className="bg-[#F26522] hover:bg-[#d95314] text-white font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-all shadow-lg shadow-orange-500/25 inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <span>{spec.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setZoomOpen(true)}
                className="bg-white/10 hover:bg-white/20 text-white border border-white/25 font-semibold text-xs sm:text-sm px-5 py-3.5 rounded-xl transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <Eye className="w-4 h-4 text-[#F26522]" />
                <span>Preview Sample Degree</span>
              </button>
            </div>
          </div>

          {/* Right Column: Sample Degree Showcase */}
          <div className="lg:col-span-6">
            <div className="relative group">
              <div
                aria-hidden="true"
                className="absolute -inset-2 bg-gradient-to-tr from-[#F26522]/30 via-amber-400/15 to-transparent rounded-2xl blur-md opacity-75 group-hover:opacity-100 transition-opacity"
              />
              <button
                type="button"
                onClick={() => setZoomOpen(true)}
                aria-label={`Enlarge ${spec.universityName} sample MBA degree certificate`}
                className="relative z-10 w-full text-left block rounded-xl overflow-hidden shadow-2xl border border-white/20 bg-white/5 p-2 sm:p-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F26522]"
              >
                {hasRealImage ? (
                  <img
                    src={spec.certificateImage}
                    alt={`${spec.universityName} Sample Online MBA Degree Certificate`}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-auto rounded-lg bg-white object-contain"
                  />
                ) : (
                  <SpecimenCertificateCard spec={spec} />
                )}
              </button>
            </div>

            <p className="text-[11px] sm:text-xs text-gray-300 text-center mt-3.5 leading-snug">
              {spec.verificationNote}
            </p>
          </div>
        </div>
      </div>

      {/* Lightbox Modal for Full-Size Certificate Preview */}
      {zoomOpen && (
        <div
          className="fixed inset-0 z-[120] bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          onClick={() => setZoomOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={`${spec.universityName} Sample Degree Preview`}
        >
          <div
            className="relative w-full max-w-3xl bg-[#0B1B48] border border-white/20 rounded-2xl p-4 sm:p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 mb-4">
              <div>
                <h3 className="text-base sm:text-lg font-extrabold text-white">
                  {spec.universityName} — Sample Online MBA Degree
                </h3>
                <p className="text-xs text-gray-300 mt-0.5">
                  {spec.accreditationLine}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setZoomOpen(false)}
                aria-label="Close certificate preview"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="rounded-xl overflow-hidden bg-white">
              {hasRealImage ? (
                <img
                  src={spec.certificateImage}
                  alt={`${spec.universityName} Full Size Online MBA Degree Certificate`}
                  referrerPolicy="no-referrer"
                  className="w-full h-auto max-h-[75vh] object-contain mx-auto"
                />
              ) : (
                <SpecimenCertificateCard spec={spec} expanded />
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
