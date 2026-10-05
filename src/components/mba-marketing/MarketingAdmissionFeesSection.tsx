import React, { useState } from 'react';
import {
  GraduationCap,
  CheckCircle2,
  Building2,
  FileText,
  UploadCloud,
  CreditCard,
  MessageSquare,
  ShieldCheck,
  Percent,
  Sparkles,
  ArrowRight,
  Clock,
  HelpCircle,
  ChevronRight,
  PhoneCall
} from 'lucide-react';
import { getWhatsAppURL } from '../../utils/whatsapp';

export interface MarketingAdmissionFeesSectionProps {
  admissionEligibility?: {
    title: string;
    description: string;
  };
  admissionSteps?: Array<{
    step: string;
    title: string;
    subtitle?: string;
    description: string;
    icon?: any;
    badge?: string;
  }>;
  feeHighlights?: Array<{
    title: string;
    tag?: string;
    description: string;
    icon?: any;
  }>;
  feePlaceholderNotice?: string;
}

export function MarketingAdmissionFeesSection({
  admissionEligibility,
  admissionSteps: customAdmissionSteps,
  feeHighlights: customFeeHighlights,
  feePlaceholderNotice
}: MarketingAdmissionFeesSectionProps = {}) {
  const [activeStep, setActiveStep] = useState<number>(0);
  const whatsappUrl = getWhatsAppURL('/mba/marketing-management');

  const defaultAdmissionSteps = [
    {
      step: '01',
      title: 'Choose University',
      subtitle: 'Compare & Shortlist',
      description: 'Select your preferred UGC-entitled partner university (Manipal, Amity, SMU, Shoolini, LPU, GLA) based on budget, rankings, and accreditation.',
      icon: Building2,
      badge: 'Step 1'
    },
    {
      step: '02',
      title: 'Select Specialization',
      subtitle: 'Marketing Management Track',
      description: 'Lock in MBA in Marketing Management with electives in Brand Management, Consumer Insights, Digital Strategy, and Strategic Marketing.',
      icon: GraduationCap,
      badge: 'Step 2'
    },
    {
      step: '03',
      title: 'Digital Application',
      subtitle: '100% Online Submission',
      description: 'Fill out the standardized single-window admission form with basic educational, contact, and employment background.',
      icon: FileText,
      badge: 'Step 3'
    },
    {
      step: '04',
      title: 'Document Verification',
      subtitle: 'Rapid Digital Audit',
      description: 'Upload digital copies of graduation mark sheets, provisional degree, government photo ID proof, and passport photograph.',
      icon: UploadCloud,
      badge: 'Step 4'
    },
    {
      step: '05',
      title: 'Fee Payment & Enrolment',
      subtitle: 'Instant Admission Letter',
      description: 'Pay via lump-sum, semester fee, or activate no-cost monthly EMI. Receive your official student ID, LMS credentials, and admission confirmation.',
      icon: CreditCard,
      badge: 'Step 5'
    }
  ];

  const admissionSteps = customAdmissionSteps || defaultAdmissionSteps;

  const defaultFeeHighlights = [
    {
      title: 'Tailored Fee Quotes',
      tag: 'University-Wise Pricing',
      description: 'Total programme fee ranges from ₹1.2 Lakh to ₹2.6 Lakh depending on your chosen university. Get a clear transparent breakdown with zero hidden charges.',
      icon: FileText
    },
    {
      title: 'Minimal Token Booking',
      tag: 'Risk-Free Evaluation',
      description: 'Begin eligibility evaluation with a nominal token application fee, fully adjusted against your first-semester tuition.',
      icon: ShieldCheck
    },
    {
      title: 'No-Cost Monthly EMI',
      tag: 'Starting ~₹4,999/Month',
      description: 'Avail 0% interest flexible instalment plans spread over 12 to 24 months with leading education NBFC & banking partners without credit card limit blocks.',
      icon: Percent
    },
    {
      title: 'Merit & Special Scholarships',
      tag: 'Up to 30% Concession',
      description: 'Special fee waivers for female learners, corporate working professionals, defense personnel, and meritorious graduation scores.',
      icon: Sparkles
    }
  ];

  const feeHighlights = customFeeHighlights || defaultFeeHighlights;

  return (
    <section id="admission-fees-section" className="relative py-12 sm:py-16 bg-[#F8FAFC] cv-auto">
      {/* Decorative subtle background accents */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-orange-100/40 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-blue-100/30 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-1.5 bg-[#F26522]/10 border border-[#F26522]/20 text-[#F26522] text-xs font-bold px-3.5 py-1.5 rounded-full uppercase tracking-wider mb-3 shadow-xs">
            <Sparkles size={13} className="text-[#F26522]" />
            Admissions &amp; Financial Support
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0B1B48] tracking-tight mb-3">
            Simple 5-Step Admission &amp; Flexible Monthly EMI Plans
          </h2>
          <div className="w-16 h-1.5 bg-[#F26522] mx-auto rounded-full mb-3.5" />
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            100% online application process with dedicated counsellor support, instant document verification, and affordable zero-cost EMI plans.
          </p>
        </div>

        {/* Dual Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Card: Admission & Eligibility (7 cols on lg) */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-gray-200/90 shadow-sm hover:shadow-md transition-shadow duration-300 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              {/* Header Title */}
              <div className="flex items-center justify-between gap-3 pb-4 mb-5 border-b border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-orange-50 border border-orange-200 flex items-center justify-center text-[#F26522] shrink-0">
                    <GraduationCap size={22} />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-extrabold text-[#0B1B48]">
                      Admission &amp; Eligibility
                    </h3>
                    <p className="text-xs text-gray-500">
                      Standardized eligibility criteria across UGC-entitled universities
                    </p>
                  </div>
                </div>
                <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">
                  <CheckCircle2 size={13} />
                  Direct Admission
                </span>
              </div>

              {/* Eligibility Highlight Banner */}
              <div className="relative overflow-hidden bg-gradient-to-br from-amber-50/90 via-orange-50/50 to-white rounded-xl p-4 sm:p-5 border border-amber-200/70 mb-6 shadow-xs">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-[#F26522] text-white shrink-0 shadow-xs mt-0.5">
                    <ShieldCheck size={18} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#F26522]">
                        Eligibility Criteria
                      </span>
                      <span className="text-[10px] text-gray-500 font-medium">UGC Guidelines</span>
                    </div>
                    <p className="text-xs sm:text-sm font-bold text-gray-900 leading-snug mb-2">
                      {admissionEligibility ? admissionEligibility.title : "Bachelor’s Degree in Any Discipline"}
                    </p>
                    <p className="text-xs text-gray-600 leading-relaxed mb-3">
                      {admissionEligibility ? admissionEligibility.description : 
                        "Candidates must hold a recognized 3-year or 4-year undergraduate degree with a minimum of 50% aggregate marks (45% for reserved categories). Final year graduation appearing students can also apply provisionally."
                      }
                    </p>
                    {/* Quick Badges */}
                    <div className="flex flex-wrap gap-2 pt-1 border-t border-amber-200/50">
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-gray-700 bg-white/80 px-2 py-0.5 rounded-md border border-amber-200">
                        <CheckCircle2 size={12} className="text-emerald-600" /> No CAT/MAT Mandatory
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-gray-700 bg-white/80 px-2 py-0.5 rounded-md border border-amber-200">
                        <CheckCircle2 size={12} className="text-emerald-600" /> Freshers &amp; Working Pros
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-gray-700 bg-white/80 px-2 py-0.5 rounded-md border border-amber-200">
                        <CheckCircle2 size={12} className="text-emerald-600" /> 100% Online Verification
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* 5-Step Admission Journey */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-xs uppercase font-extrabold tracking-wider text-gray-600 flex items-center gap-1.5">
                    <Clock size={13} className="text-[#F26522]" />
                    5-Step Simple Admission Process:
                  </h4>
                  <span className="text-[11px] text-gray-400 font-medium">Takes less than 15 mins</span>
                </div>

                <div className="space-y-2.5">
                  {admissionSteps.map((item, idx) => {
                    const Icon = item.icon || CheckCircle2;
                    const isCurrent = activeStep === idx;
                    return (
                      <div
                        key={idx}
                        onClick={() => setActiveStep(idx)}
                        className={`group relative rounded-xl p-3.5 transition-all duration-200 border cursor-pointer ${
                          isCurrent
                            ? 'bg-orange-50/40 border-[#F26522]/40 shadow-xs'
                            : 'bg-gray-50/70 hover:bg-white border-gray-200/70 hover:border-gray-300'
                        }`}
                      >
                        <div className="flex items-start gap-3.5">
                          {/* Step Number Badge */}
                          <div
                            className={`w-9 h-9 rounded-lg flex items-center justify-center font-extrabold text-xs shrink-0 transition-colors shadow-xs ${
                              isCurrent
                                ? 'bg-[#F26522] text-white ring-2 ring-orange-200'
                                : 'bg-[#0B1B48] text-white group-hover:bg-[#F26522]'
                            }`}
                          >
                            {item.step}
                          </div>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2">
                              <h5 className="text-xs sm:text-sm font-bold text-gray-900 group-hover:text-[#F26522] transition-colors flex items-center gap-1.5">
                                {Icon && <Icon size={14} className={isCurrent ? 'text-[#F26522]' : 'text-gray-500'} />}
                                {item.title}
                              </h5>
                              {item.subtitle && (
                                <span
                                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                    isCurrent
                                      ? 'bg-[#F26522]/15 text-[#F26522]'
                                      : 'bg-gray-200/80 text-gray-600'
                                  }`}
                                >
                                  {item.subtitle}
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-gray-600 leading-relaxed mt-1">
                              {item.description}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Bottom Guarantee Strip */}
            <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-500">
              <span className="flex items-center gap-1 text-gray-700 font-medium">
                <CheckCircle2 size={13} className="text-emerald-600" /> Free Admission Counselling
              </span>
              <span className="hidden sm:inline-block text-gray-300">•</span>
              <span className="flex items-center gap-1 text-gray-700 font-medium">
                <CheckCircle2 size={13} className="text-emerald-600" /> Official Partner Verification
              </span>
              <span className="hidden sm:inline-block text-gray-300">•</span>
              <span className="flex items-center gap-1 text-gray-700 font-medium">
                <CheckCircle2 size={13} className="text-emerald-600" /> Dedicated Academic Mentor
              </span>
            </div>
          </div>

          {/* Right Card: Fees & Flexible EMI (5 cols on lg) */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-gray-200/90 shadow-sm hover:shadow-md transition-shadow duration-300 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              {/* Header Title */}
              <div className="flex items-center justify-between gap-3 pb-4 mb-5 border-b border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 shrink-0">
                    <CreditCard size={22} />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-extrabold text-[#0B1B48]">
                      Flexible Monthly EMI &amp; Pricing
                    </h3>
                    <p className="text-xs text-gray-500">
                      Transparent monthly instalment options with zero hidden charges
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#F26522] bg-orange-50 border border-orange-200 px-2.5 py-1 rounded-full">
                  <Percent size={12} />
                  No-Cost EMI
                </span>
              </div>

              {/* Financial Quick Metrics */}
              <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-5">
                <div className="bg-orange-50/70 p-2.5 sm:p-3 rounded-xl border border-orange-200/70 text-center">
                  <p className="text-[10px] text-[#F26522] font-semibold uppercase">Monthly EMI</p>
                  <p className="text-xs sm:text-sm font-extrabold text-[#F26522] mt-0.5">₹4,999/mo</p>
                  <p className="text-[9px] text-gray-500">0% Interest</p>
                </div>
                <div className="bg-gray-50 p-2.5 sm:p-3 rounded-xl border border-gray-200/70 text-center">
                  <p className="text-[10px] text-gray-500 font-semibold uppercase">Course Fee</p>
                  <p className="text-xs sm:text-sm font-extrabold text-[#0B1B48] mt-0.5">₹1.2L - ₹2.6L</p>
                  <p className="text-[9px] text-gray-400">Total Programme</p>
                </div>
                <div className="bg-emerald-50/70 p-2.5 sm:p-3 rounded-xl border border-emerald-200/70 text-center">
                  <p className="text-[10px] text-emerald-700 font-semibold uppercase">Scholarships</p>
                  <p className="text-xs sm:text-sm font-extrabold text-emerald-700 mt-0.5">Up to 30%</p>
                  <p className="text-[9px] text-gray-500">Merit &amp; Women</p>
                </div>
              </div>

              {/* Fee Features List */}
              <div className="space-y-3 mb-6">
                {feeHighlights.map((f, i) => {
                  const FeatureIcon = f.icon || FileText;
                  return (
                    <div
                      key={i}
                      className="p-3 sm:p-3.5 bg-gray-50/80 hover:bg-gray-50 rounded-xl border border-gray-200/80 transition-colors"
                    >
                      <div className="flex items-start gap-3">
                        <div className="p-1.5 rounded-lg bg-white text-[#F26522] border border-gray-200 shadow-2xs shrink-0 mt-0.5">
                          <FeatureIcon size={14} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-1 mb-0.5">
                            <h5 className="text-xs sm:text-sm font-bold text-gray-900">
                              {f.title}
                            </h5>
                            {f.tag && (
                              <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                                {f.tag}
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-gray-600 leading-relaxed">
                            {f.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {feePlaceholderNotice && (
                <div className="bg-amber-50 border border-amber-200 text-amber-800 text-xs p-3.5 rounded-xl mb-6 text-center leading-relaxed">
                  <span className="font-bold">Notice:</span> {feePlaceholderNotice}
                </div>
              )}
            </div>

            {/* Bottom High-Converting WhatsApp & Enquiry Box */}
            <div className="bg-gradient-to-br from-[#0B1B48] to-[#162B68] rounded-xl p-4 sm:p-5 text-white shadow-md">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <p className="text-xs font-bold text-amber-300 uppercase tracking-wider">
                  Instant EMI Calculator &amp; Payment Options
                </p>
              </div>
              <p className="text-xs text-gray-200 leading-relaxed mb-3.5">
                Need an exact university-wise EMI breakdown sheet and customized monthly instalment chart sent to your WhatsApp or Email?
              </p>

              <div className="space-y-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="whatsapp-fee-slabs-button"
                  className="w-full bg-[#25D366] hover:bg-[#1EBE5D] text-white py-2.5 px-4 rounded-lg text-xs sm:text-sm font-extrabold transition-all duration-200 flex items-center justify-center gap-2 shadow-sm hover:shadow group"
                >
                  <MessageSquare size={16} className="fill-white" />
                  <span>Request EMI Plans on WhatsApp</span>
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </a>

                <div className="flex items-center justify-between text-[11px] text-gray-300 px-1 pt-1">
                  <span className="flex items-center gap-1">
                    <ShieldCheck size={12} className="text-emerald-400" /> 100% Confidential
                  </span>
                  <a
                    href="tel:+919986893013"
                    className="text-amber-300 hover:underline flex items-center gap-1 font-semibold"
                  >
                    <PhoneCall size={12} /> Call: +91 99868 93013
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
