import React, { useState } from 'react';
import { ChevronDown, ChevronUp, CheckCircle, ShieldCheck, ArrowRight, MessageSquare, Phone, HelpCircle } from 'lucide-react';
import { captureLead, validateLeadData } from '../../services/leadService';
import { getWhatsAppURL } from '../../utils/whatsapp';
import { MarketingAdmissionFeesSection } from './MarketingAdmissionFeesSection';
import { OtpVerification } from '../OtpVerification';

export function MarketingComparisonFaq() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [finalForm, setFinalForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    qualification: "Bachelor's Degree",
    preferredSpecialization: 'MBA in Marketing Management'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [showOtp, setShowOtp] = useState(false);
  const [verificationToken, setVerificationToken] = useState('');

  const faqs = [
    {
      q: "Is an Online MBA in Marketing Management valid in India?",
      a: "Yes. UGC-entitled Online MBA degrees from approved universities are recognised across India for employment and further studies, on par with regular MBA degrees."
    },
    {
      q: "What is the difference between MBA in Marketing and MBA in Digital Marketing?",
      a: "MBA in Marketing covers branding, consumer behaviour, sales and marketing strategy broadly, while MBA in Digital Marketing focuses specifically on digital channels, SEO, paid media and marketing technology."
    },
    {
      q: "Can working professionals pursue this programme?",
      a: "Yes. The programme is designed for working professionals with live evening/weekend classes and recorded sessions for flexible learning."
    },
    {
      q: "What is the eligibility for MBA in Marketing Management?",
      a: "A bachelor's degree in any discipline from a recognised university, typically with a minimum of 50% aggregate marks (varies slightly by university)."
    },
    {
      q: "Is prior marketing experience required?",
      a: "No. The programme is designed for both fresh graduates and professionals switching into marketing from another function."
    },
    {
      q: "What career roles can I expect after this MBA?",
      a: "Common roles include Brand Manager, Digital Marketing Manager, Product Marketing Manager, Sales Manager and Marketing Consultant."
    },
    {
      q: "Does the programme include live projects?",
      a: "Yes. The specialization includes case studies and a capstone project based on real marketing scenarios."
    },
    {
      q: "Is EMI available for the programme fee?",
      a: "Yes. Most partner universities offer EMI and instalment options; some also offer scholarships for meritorious and working-professional candidates."
    },
    {
      q: "How is the programme different from an MBA at a regular campus?",
      a: "The curriculum, credits and degree value are equivalent; the online mode adds flexibility to study alongside a job."
    },
    {
      q: "Which universities offer this specialization through Marvell Education?",
      a: "You can compare and choose from Manipal University Jaipur, Sikkim Manipal University (SMU), GLA University Online, Amity University Online, Arka Jain University, Lovely Professional University (LPU) and 20+ more UGC-entitled universities."
    }
  ];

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
        courseName: 'Online MBA in Marketing Management',
        courseDegree: 'Master of Business Administration',
        university: '20+ Partner Universities',
        universityCode: 'MULTI-UNIV',
        formTrigger: 'marketing_mba_final_cta_form',
        pageUrl: typeof window !== 'undefined' ? window.location.href : '',
        verificationToken: activeToken
      });

      if (res.success) {
        setSubmittedSuccess(true);
        setShowOtp(false);
        if (typeof window !== 'undefined' && (window as any).dataLayer) {
          (window as any).dataLayer.push({
            event: 'success_formsubmit_mba_marketing',
            form_trigger: 'marketing_mba_final_cta_form',
            course: 'MBA Marketing Management'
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

  const whatsappUrl = getWhatsAppURL('/mba/marketing-management');

  return (
    <div className="space-y-16 py-12">
      {/* Section 12 & 13: Admission & Fees */}
      <MarketingAdmissionFeesSection />

      {/* Section 17: Comparison Section */}
      <section className="bg-[#FAFAFA] py-14 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1A1A1A] mb-3">
              How This Specialization Compares
            </h2>
            <div className="w-16 h-1 bg-[#F26522] mx-auto rounded-full mb-3"></div>
            <p className="text-sm sm:text-base text-gray-600">
              This MBA in Marketing vs a General MBA or MBA in Digital Marketing
            </p>
          </div>

          <div className="overflow-x-auto bg-white rounded-xl shadow-sm border border-gray-200">
            <table className="min-w-full divide-y divide-gray-200 text-left text-xs sm:text-sm">
              <thead className="bg-[#F8F9FA]">
                <tr>
                  <th className="px-6 py-4 font-bold text-gray-900">Factor</th>
                  <th className="px-6 py-4 font-bold text-[#F26522] bg-orange-50/50">This Specialization (Marketing Mgmt)</th>
                  <th className="px-6 py-4 font-bold text-gray-700">General MBA</th>
                  <th className="px-6 py-4 font-bold text-gray-700">Alternative (MBA Digital Marketing)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                <tr>
                  <td className="px-6 py-4 font-bold text-gray-900">Curriculum Depth</td>
                  <td className="px-6 py-4 font-semibold text-[#F26522] bg-orange-50/20">70-80% marketing-focused electives</td>
                  <td className="px-6 py-4 text-gray-600">General MBA: under 20% marketing content</td>
                  <td className="px-6 py-4 text-gray-600">MBA Digital Marketing: narrower, digital-only focus</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-bold text-gray-900">Career Breadth</td>
                  <td className="px-6 py-4 font-semibold text-[#F26522] bg-orange-50/20">Brand, product, sales, research and consulting roles</td>
                  <td className="px-6 py-4 text-gray-600">Broader but less specialized for marketing roles</td>
                  <td className="px-6 py-4 text-gray-600">Narrower, digital-channel roles only</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-bold text-gray-900">Best Suited For</td>
                  <td className="px-6 py-4 font-semibold text-[#F26522] bg-orange-50/20">Aspiring brand managers, marketing generalists, product marketers</td>
                  <td className="px-6 py-4 text-gray-600">Undecided career direction</td>
                  <td className="px-6 py-4 text-gray-600">Performance marketing and SEO-focused careers</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Section 18: FAQs */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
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
          {faqs.map((faq, index) => (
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
                Get Complete MBA in Marketing Management Programme Information
              </h2>
              <p className="text-sm text-gray-300 mb-6">
                Connect with our senior education advisors to get clear guidance on:
              </p>

              <div className="grid grid-cols-2 gap-3 mb-6 text-xs sm:text-sm text-gray-200">
                <div className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-[#FF8C5A]" /> Eligibility Criteria
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-[#FF8C5A]" /> Fees &amp; EMI Schemes
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-[#FF8C5A]" /> Detailed Curriculum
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

              {/* Mobile Alternative Quick CTA Row */}
              <div className="pt-4 border-t border-gray-700 flex flex-wrap gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#25D366] hover:bg-[#1EBE5D] text-white px-4 py-2.5 rounded-lg text-xs font-bold transition-colors flex items-center gap-1.5"
                >
                  <MessageSquare size={15} /> WhatsApp Us
                </a>
                <a
                  href="tel:+919986893013"
                  className="bg-white/10 hover:bg-white/20 text-white border border-white/30 px-4 py-2.5 rounded-lg text-xs font-bold transition-colors flex items-center gap-1.5"
                >
                  <Phone size={15} /> Call Now
                </a>
              </div>
            </div>

            {/* Right 5-Field Lead Capture Form */}
            <div className="lg:col-span-6 bg-white text-gray-900 rounded-2xl p-6 sm:p-8 shadow-xl">
              <h3 className="text-xl font-bold text-[#1A1A1A] mb-1">
                Get MBA Details
              </h3>
              <p className="text-xs text-gray-600 mb-5">
                Our counsellor will provide university comparisons &amp; fee structures.
              </p>

              {submittedSuccess ? (
                <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-center">
                  <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-3">
                    <CheckCircle size={24} />
                  </div>
                  <h4 className="text-base font-bold text-green-900 mb-1">Details Received</h4>
                  <p className="text-xs text-green-700">
                    Thank you. Your details have been received. An admission counsellor will contact you within 24 hours with programme details, fees and next steps.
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
                      <label className="block text-xs font-semibold text-gray-700 mb-1">Highest Qualification</label>
                      <select
                        value={finalForm.qualification}
                        onChange={(e) => setFinalForm({ ...finalForm, qualification: e.target.value })}
                        className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-xs sm:text-sm text-gray-900 focus:ring-2 focus:ring-[#F26522] outline-none bg-white"
                      >
                        <option value="Bachelor's Degree">Bachelor's Degree</option>
                        <option value="Final Year Student">Final Year Student</option>
                        <option value="Master's Degree">Master's Degree</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">Preferred Specialization</label>
                      <input
                        type="text"
                        readOnly
                        value={finalForm.preferredSpecialization}
                        className="w-full px-3 py-2.5 border border-gray-200 bg-gray-50 rounded-lg text-xs sm:text-sm text-gray-800 font-semibold cursor-not-allowed"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#F26522] hover:bg-[#D4551A] text-white py-3 rounded-lg font-bold text-sm transition-colors shadow-md hover:shadow-lg flex items-center justify-center gap-2 mt-2 disabled:opacity-75"
                  >
                    {isSubmitting ? 'Submitting...' : 'Get Details'} <ArrowRight size={16} />
                  </button>

                  <p className="text-[11px] text-gray-500 text-center leading-tight">
                    Our admission counsellor will contact you with programme details, fees, eligibility and admission guidance.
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
