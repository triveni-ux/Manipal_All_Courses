import React, { useState } from 'react';
import { ChevronDown, ChevronUp, CheckCircle, ShieldCheck, ArrowRight, MessageSquare, Phone, HelpCircle } from 'lucide-react';
import { captureLead, validateLeadData } from '../../services/leadService';
import { getWhatsAppURL } from '../../utils/whatsapp';
import { trackConversion } from '../../utils/conversionTracking';
import { useModal } from '../../context/ModalContext';
import { MarketingAdmissionFeesSection } from './MarketingAdmissionFeesSection';
import { OtpVerification } from '../OtpVerification';

export interface MarketingComparisonFaqProps {
  title?: string;
  subtitle?: string;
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
  comparisonTitle?: string;
  comparisonSubtitle?: string;
  comparisonColumns?: {
    col1: string;
    col2: string;
    col3: string;
    col4?: string;
  };
  comparisonRows?: Array<{
    factor: string;
    thisSpec: string;
    alt: string;
    alt2?: string;
  }>;
  faqsData?: Array<{
    q: string;
    a: string;
  }>;
  ctaTitle?: string;
  ctaSubtitle?: string;
  ctaChecklist?: string[];
  ctaFormTitle?: string;
  ctaFormSubtitle?: string;
  ctaMicrocopy?: string;
  ctaButtonText?: string;
  defaultSpecialization?: string;
  universityOptions?: string[];
  specializationOptions?: string[];
  thankYouMessage?: string;
  whatsappUrl?: string;
}

export function MarketingComparisonFaq({
  admissionEligibility,
  admissionSteps,
  feeHighlights,
  feePlaceholderNotice,
  comparisonTitle = "This MBA vs a General MBA or MBA in Digital Marketing",
  comparisonSubtitle = "Detailed comparison between the Online MBA in Marketing Management and alternative MBA pathways",
  comparisonColumns = { col1: "Factor", col2: "This Specialization", col3: "Alternative" },
  comparisonRows = [
    { factor: "Curriculum Depth in Marketing", thisSpec: "70-80% marketing-focused electives", alt: "General MBA: under 20% marketing content | MBA Digital Marketing: narrower, digital-only focus" },
    { factor: "Career Breadth", thisSpec: "Brand, product, sales, research and consulting roles", alt: "Broader but less specialized for marketing roles | Narrower, digital-channel roles only" },
    { factor: "Best Suited For", thisSpec: "Aspiring brand managers, marketing generalists, product marketers", alt: "Undecided career direction | Performance marketing and SEO-focused careers" }
  ],
  faqsData,
  ctaTitle = "Get Complete MBA in Marketing Management Programme Information",
  ctaSubtitle = "Get details about:",
  ctaChecklist,
  ctaFormTitle,
  ctaFormSubtitle,
  ctaMicrocopy,
  ctaButtonText = "Get Details",
  defaultSpecialization = "MBA in Marketing Management",
  universityOptions,
  specializationOptions,
  thankYouMessage,
  whatsappUrl
}: MarketingComparisonFaqProps = {}) {
  const { openModal } = useModal();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [finalForm, setFinalForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    qualification: "Bachelor's Degree",
    preferredSpecialization: specializationOptions && specializationOptions.length > 0 ? specializationOptions[0] : defaultSpecialization,
    preferredUniversity: universityOptions && universityOptions.length > 0 ? universityOptions[0] : ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [showOtp, setShowOtp] = useState(false);
  const [verificationToken, setVerificationToken] = useState('');

  const defaultFaqs = [
    {
      q: "Q1. Is an Online MBA in Marketing Management valid in India?",
      a: "Yes. UGC-entitled Online MBA degrees from approved universities are recognised across India for employment and further studies, on par with regular MBA degrees."
    },
    {
      q: "Q2. What is the difference between MBA in Marketing and MBA in Digital Marketing?",
      a: "MBA in Marketing covers branding, consumer behaviour, sales and marketing strategy broadly, while MBA in Digital Marketing focuses specifically on digital channels, SEO, paid media and marketing technology."
    },
    {
      q: "Q3. Can working professionals pursue this programme?",
      a: "Yes. The programme is designed for working professionals with live evening/weekend classes and recorded sessions for flexible learning."
    },
    {
      q: "Q4. What is the eligibility for MBA in Marketing Management?",
      a: "A bachelor's degree in any discipline from a recognised university, typically with a minimum of 50% aggregate marks (varies slightly by university)."
    },
    {
      q: "Q5. Is prior marketing experience required?",
      a: "No. The programme is designed for both fresh graduates and professionals switching into marketing from another function."
    },
    {
      q: "Q6. What career roles can I expect after this MBA?",
      a: "Common roles include Brand Manager, Digital Marketing Manager, Product Marketing Manager, Sales Manager and Marketing Consultant."
    },
    {
      q: "Q7. Does the programme include live projects?",
      a: "Yes. The specialization includes case studies and a capstone project based on real marketing scenarios."
    },
    {
      q: "Q8. Is EMI available for the programme fee?",
      a: "Yes. Most partner universities offer EMI and instalment options; some also offer scholarships for meritorious and working-professional candidates."
    },
    {
      q: "Q9. How is the programme different from an MBA at a regular campus?",
      a: "The curriculum, credits and degree value are equivalent; the online mode adds flexibility to study alongside a job."
    },
    {
      q: "Q10. Which universities offer this specialization through Marvell Education?",
      a: "You can compare and choose from Manipal University Jaipur, Amity University Online, Arka Jain University, Lovely Professional University (LPU), Sikkim Manipal University and 20+ more UGC-entitled universities."
    }
  ];

  const displayFaqs = faqsData || defaultFaqs;

  const handleFinalSubmit = async (e?: React.FormEvent, tokenToUse?: string) => {
    if (e) e.preventDefault();
    if (isSubmitting) return;

    const validation = validateLeadData({
      fullName: finalForm.fullName,
      phone: finalForm.phone,
      email: finalForm.email
    });

    if (!validation.valid) {
      setErrorMessage(validation.error || 'Please fill in all fields correctly.');
      return;
    }

    const activeToken = tokenToUse || verificationToken;
    if (!activeToken) {
      setErrorMessage('');
      setShowOtp(true);
      // Immediately create/update lead in LeadSquared with mx_OTP_Verified = "No" so user is never lost
      captureLead({
        fullName: finalForm.fullName,
        email: finalForm.email,
        phone: finalForm.phone,
        workExperience: finalForm.qualification,
        specialization: finalForm.preferredSpecialization,
        courseName: defaultSpecialization,
        courseDegree: 'Master of Business Administration',
        university: '20+ Partner Universities',
        universityCode: 'MULTI-UNIV',
        formTrigger: 'marketing_mba_final_cta_step1',
        pageUrl: typeof window !== 'undefined' ? window.location.href : '',
        otpVerified: 'No'
      }).catch(err => {
        console.warn("Pre-OTP background lead capture notice:", err);
      });
      return;
    }

    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const res = await captureLead({
        fullName: finalForm.fullName,
        email: finalForm.email,
        phone: finalForm.phone,
        workExperience: finalForm.qualification,
        specialization: finalForm.preferredSpecialization,
        courseName: defaultSpecialization,
        courseDegree: 'Master of Business Administration',
        university: '20+ Partner Universities',
        universityCode: 'MULTI-UNIV',
        formTrigger: 'marketing_mba_final_cta_form',
        pageUrl: typeof window !== 'undefined' ? window.location.href : '',
        verificationToken: activeToken,
        otpVerified: 'Yes'
      });

      if (res.success) {
        setSubmittedSuccess(true);
        setShowOtp(false);
        if (typeof window !== 'undefined' && (window as any).dataLayer) {
          trackConversion('form_submit', {
            event_category: 'lead',
            event_label: 'marketing_mba_final_cta_form',
            course: defaultSpecialization,
            email: finalForm.email,
            phone: finalForm.phone
          });
          (window as any).dataLayer.push({
            event: 'success_formsubmit_mba_marketing',
            form_trigger: 'marketing_mba_final_cta_form',
            course: defaultSpecialization
          });
        }
      } else {
        setErrorMessage(res.message || 'Submission failed. Please try again.');
      }
    } catch (err) {
      setErrorMessage('Submission error. Please try again or chat with us on WhatsApp.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const effectiveWhatsAppUrl = whatsappUrl || getWhatsAppURL('/mba/marketing-management');

  return (
    <div className="space-y-16 py-12">
      {/* Section 12 & 13: Admission & Fees */}
      <MarketingAdmissionFeesSection 
        admissionEligibility={admissionEligibility}
        admissionSteps={admissionSteps}
        feeHighlights={feeHighlights}
        feePlaceholderNotice={feePlaceholderNotice}
      />

      {/* Section 17: Comparison Section */}
      <section className="bg-[#FAFAFA] py-14 border-y border-gray-200 cv-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1A1A1A] mb-3">
              {comparisonTitle}
            </h2>
            <div className="w-16 h-1 bg-[#F26522] mx-auto rounded-full mb-3"></div>
            <p className="text-sm sm:text-base text-gray-600">
              {comparisonSubtitle}
            </p>
          </div>

          <div className="overflow-x-auto bg-white rounded-xl shadow-sm border border-gray-200">
            <table className="min-w-full divide-y divide-gray-200 text-left text-xs sm:text-sm">
              <thead className="bg-[#F8F9FA]">
                <tr>
                  <th className="px-5 py-4 font-bold text-gray-900">{comparisonColumns.col1}</th>
                  <th className="px-5 py-4 font-bold text-[#F26522] bg-orange-50/50">{comparisonColumns.col2}</th>
                  <th className="px-5 py-4 font-bold text-gray-700">{comparisonColumns.col3}</th>
                  {comparisonColumns.col4 && (
                    <th className="px-5 py-4 font-bold text-gray-700">{comparisonColumns.col4}</th>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {comparisonRows.map((row, idx) => (
                  <tr key={idx}>
                    <td className="px-5 py-4 font-bold text-gray-900 align-top">{row.factor}</td>
                    <td className="px-5 py-4 font-semibold text-[#F26522] bg-orange-50/20 align-top">{row.thisSpec}</td>
                    <td className="px-5 py-4 text-gray-600 align-top">{row.alt}</td>
                    {comparisonColumns.col4 && (
                      <td className="px-5 py-4 text-gray-600 align-top">{row.alt2 || '-'}</td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* CTA with Microtext after Comparison Table */}
          <div className="mt-8 text-center">
            <button
              onClick={() => openModal('compare_universities_consultation')}
              className="bg-[#0B1B48] hover:bg-[#1a2f6c] text-white px-7 py-3 rounded-lg font-bold text-xs sm:text-sm transition-all shadow-md hover:shadow-lg inline-flex items-center gap-2 cursor-pointer"
            >
              <span>Compare Top Partner Universities &amp; EMI Plans</span>
              <ArrowRight size={16} />
            </button>
            <p className="text-[11px] text-gray-500 font-medium mt-2">
              ⚡ 1-on-1 Academic Counseling • Detailed EMI &amp; Fee Comparison Chart • 100% Free Guidance
            </p>
          </div>
        </div>
      </section>

      {/* Section 18: FAQs */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 cv-auto">
        <div className="text-center mb-10">
          <div className="inline-block bg-[#F26522]/10 text-[#F26522] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2">
            Got Questions?
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1A1A1A] mb-3">
            Frequently Asked Questions
          </h2>
          <div className="w-16 h-1 bg-[#F26522] mx-auto rounded-full mb-3"></div>
          <p className="text-sm text-gray-600">
            Clear answers regarding UGC recognition, online exams, eligibility, and fees.
          </p>
        </div>

        <div className="space-y-3">
          {displayFaqs.map((faq, index) => (
            <div 
              key={index} 
              className="bg-white border border-gray-200 rounded-xl overflow-hidden transition-all"
            >
              <button
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
                className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-gray-900 hover:text-[#F26522] transition-colors"
              >
                <span>{index + 1}. {faq.q}</span>
                {openFaq === index ? (
                  <ChevronUp size={18} className="text-[#F26522] shrink-0" />
                ) : (
                  <ChevronDown size={18} className="text-gray-400 shrink-0" />
                )}
              </button>
              {openFaq === index && (
                <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-gray-600 border-t border-gray-100 bg-gray-50/50 leading-relaxed">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA with Microtext after FAQs */}
        <div className="mt-8 text-center">
          <button
            onClick={() => openModal('faq_admission_query')}
            className="bg-[#F26522] hover:bg-[#d9531e] text-white px-7 py-3 rounded-lg font-bold text-xs sm:text-sm transition-all shadow-md hover:shadow-lg inline-flex items-center gap-2 cursor-pointer"
          >
            <span>Still Have Questions? Talk to an MBA Advisor</span>
            <ArrowRight size={16} />
          </button>
          <p className="text-[11px] text-gray-500 font-medium mt-2">
            ⚡ 15-Minute Instant Callback • No Obligation • Verified Course &amp; University Details
          </p>
        </div>
      </section>

      {/* Section 19: Final CTA Form */}
      <section className="bg-gradient-to-br from-[#1A1A1A] to-[#2D3748] text-white py-16 rounded-3xl mx-4 sm:mx-6 lg:mx-8 shadow-2xl">
        <div className="max-w-5xl mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <span className="bg-[#F26522] text-white text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-4 inline-block">
                Admissions Closing Soon
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white mb-4 leading-tight">
                {ctaTitle}
              </h2>
              <p className="text-sm text-gray-300 mb-6">
                {ctaSubtitle || "Get details about:"}
              </p>

              {ctaChecklist && ctaChecklist.length > 0 ? (
                <div className="space-y-2.5 mb-6 text-xs sm:text-sm text-gray-200">
                  {ctaChecklist.map((item, i) => (
                    <div key={i} className="flex items-start gap-2.5">
                      <CheckCircle size={16} className="text-[#FF8C5A] shrink-0 mt-0.5" />
                      <span className="leading-snug">{item}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3 mb-6 text-xs sm:text-sm text-gray-200">
                  <div className="flex items-center gap-2">
                    <CheckCircle size={16} className="text-[#FF8C5A]" /> Eligibility
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle size={16} className="text-[#FF8C5A]" /> Fees &amp; EMI
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle size={16} className="text-[#FF8C5A]" /> Curriculum
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle size={16} className="text-[#FF8C5A]" /> Career Opportunities
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle size={16} className="text-[#FF8C5A]" /> Admission Process
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle size={16} className="text-[#FF8C5A]" /> Programme Duration
                  </div>
                </div>
              )}

              {/* Mobile Alternative Quick CTA Row */}
              <div className="pt-4 border-t border-gray-700 flex flex-wrap gap-3 lg:hidden">
                <button
                  onClick={() => {
                    document.getElementById('cta-form-section')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="bg-[#F26522] hover:bg-[#E05A1A] text-white px-4 py-2.5 rounded-lg text-xs font-bold transition-colors flex items-center gap-1.5"
                >
                  <ArrowRight size={15} /> Get Details
                </button>
                <a
                  href={effectiveWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackConversion('whatsapp_click')}
                  className="bg-[#25D366] hover:bg-[#1EBE5D] text-white px-4 py-2.5 rounded-lg text-xs font-bold transition-colors flex items-center gap-1.5"
                >
                  <MessageSquare size={15} /> WhatsApp Us
                </a>
                <a
                  href="tel:+919986893013"
                  onClick={() => trackConversion('call_click')}
                  className="bg-white/10 hover:bg-white/20 text-white border border-white/30 px-4 py-2.5 rounded-lg text-xs font-bold transition-colors flex items-center gap-1.5"
                >
                  <Phone size={15} /> Call Now
                </a>
              </div>
            </div>

            {/* Right 5-Field Lead Capture Form */}
            <div id="cta-form-section" className="lg:col-span-6 bg-white text-gray-900 rounded-2xl p-6 sm:p-8 shadow-xl">
              <h3 className="text-xl font-bold text-[#1A1A1A] mb-1">
                {ctaFormTitle || "Get MBA Details"}
              </h3>
              <p className="text-xs text-gray-600 mb-5">
                {ctaFormSubtitle || "Our counsellor will provide university comparisons & EMI options."}
              </p>

              {submittedSuccess ? (
                <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-center">
                  <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-3">
                    <CheckCircle size={24} />
                  </div>
                  <h4 className="text-base font-bold text-green-900 mb-1">Details Received</h4>
                  <p className="text-xs text-green-700 leading-relaxed">
                    {thankYouMessage || "Thank you. Your details have been received. An admission counsellor will contact you within 24 hours with programme details, fees and next steps."}
                  </p>
                </div>
              ) : showOtp ? (
                <div className="space-y-3">
                  <OtpVerification
                    phone={finalForm.phone}
                    primaryColor="#F26522"
                    onVerified={(token) => {
                      setVerificationToken(token);
                      handleFinalSubmit(undefined, token);
                    }}
                    onCancelChangePhone={() => setShowOtp(false)}
                  />
                </div>
              ) : (
                <form onSubmit={handleFinalSubmit} className="space-y-3.5">
                  {errorMessage && (
                    <div className="text-xs text-red-600 bg-red-50 p-2 rounded border border-red-200">
                      {errorMessage}
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ananya Roy"
                      value={finalForm.fullName}
                      onChange={(e) => setFinalForm({ ...finalForm, fullName: e.target.value })}
                      className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-900 focus:ring-2 focus:ring-[#F26522] outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">Mobile Number *</label>
                      <input
                        type="tel"
                        required
                        maxLength={10}
                        placeholder="10-digit number"
                        value={finalForm.phone}
                        onChange={(e) => setFinalForm({ ...finalForm, phone: e.target.value.replace(/\D/g, '') })}
                        className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-900 focus:ring-2 focus:ring-[#F26522] outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">Email Address *</label>
                      <input
                        type="email"
                        required
                        placeholder="ananya@example.com"
                        value={finalForm.email}
                        onChange={(e) => setFinalForm({ ...finalForm, email: e.target.value })}
                        className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-900 focus:ring-2 focus:ring-[#F26522] outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">Highest Qualification *</label>
                      <select
                        value={finalForm.qualification}
                        onChange={(e) => setFinalForm({ ...finalForm, qualification: e.target.value })}
                        className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-xs sm:text-sm text-gray-900 focus:ring-2 focus:ring-[#F26522] outline-none bg-white"
                      >
                        <option value="Bachelor's Degree">Bachelor's Degree</option>
                        <option value="BCA / B.Sc (IT/CS)">BCA / B.Sc (IT/CS)</option>
                        <option value="Final Year Student">Final Year Student</option>
                        <option value="Master's Degree">Master's Degree</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">
                        {universityOptions && universityOptions.length > 0 ? "Preferred University *" : "Preferred Specialization"}
                      </label>
                      {universityOptions && universityOptions.length > 0 ? (
                        <select
                          value={finalForm.preferredUniversity}
                          onChange={(e) => setFinalForm({ ...finalForm, preferredUniversity: e.target.value })}
                          className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-xs sm:text-sm text-gray-900 focus:ring-2 focus:ring-[#F26522] outline-none bg-white"
                        >
                          {universityOptions.map((opt, i) => (
                            <option key={i} value={opt}>{opt}</option>
                          ))}
                        </select>
                      ) : specializationOptions && specializationOptions.length > 0 ? (
                        <select
                          value={finalForm.preferredSpecialization}
                          onChange={(e) => setFinalForm({ ...finalForm, preferredSpecialization: e.target.value })}
                          className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-xs sm:text-sm text-gray-900 focus:ring-2 focus:ring-[#F26522] outline-none bg-white"
                        >
                          {specializationOptions.map((spec, i) => (
                            <option key={i} value={spec}>{spec}</option>
                          ))}
                        </select>
                      ) : (
                        <input
                          type="text"
                          readOnly
                          value={finalForm.preferredSpecialization}
                          className="w-full px-3 py-2.5 border border-gray-200 bg-gray-50 rounded-lg text-xs sm:text-sm text-gray-800 font-semibold cursor-not-allowed"
                        />
                      )}
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#F26522] hover:bg-[#D4551A] text-white py-3 rounded-lg font-bold text-sm transition-colors shadow-md hover:shadow-lg flex items-center justify-center gap-2 mt-2 disabled:opacity-75 cursor-pointer"
                  >
                    {isSubmitting ? 'Submitting...' : ctaButtonText} <ArrowRight size={16} />
                  </button>

                  <p className="text-[11px] text-gray-500 text-center leading-tight">
                    {ctaMicrocopy || "Our admission counsellor will contact you with programme details, fees, eligibility and admission guidance."}
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
