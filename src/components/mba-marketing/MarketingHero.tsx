import React, { useState, useEffect } from 'react';
import { CheckCircle, Clock, Download, ShieldCheck, ArrowRight, Star, MessageSquare, Phone } from 'lucide-react';
import { useModal } from '../../context/ModalContext';
import { captureLead, validateLeadData } from '../../services/leadService';
import { trackConversion } from '../../utils/conversionTracking';
import { IMAGES } from '../../data/images';
import { OtpVerification } from '../OtpVerification';
import { getWhatsAppURL } from '../../utils/whatsapp';

interface MarketingHeroProps {
  onOpenLeadModal: (trigger: string, university?: string) => void;
  title?: string;
  subtitle?: string;
  highlightText?: string;
  specs?: string[];
  highlightsTitle?: string;
  highlightsSubtitle?: string;
  highlights?: Array<{ title: string; desc: string }>;
  whyChooseTitle?: string;
  whyChooseSubtitle?: string;
  whyChoose?: Array<{ title: string; desc: string }>;
  formTitle?: string;
  formSubtitle?: string;
  formButtonText?: string;
  defaultSpecialization?: string;
  showSpecializationField?: boolean;
  specializationOptions?: string[];
  partnerLogos?: Array<{ name: string; logo: string; id: string; title: string }>;
  partnersSubtitle?: string;
  partnerNote?: string;
  heroMicrocopy?: string;
  whatsappUrl?: string;
  callNumber?: string;
  showHeroDirectContactButtons?: boolean;
  showFeaturedPartners?: boolean;
  trustBadgesAboveFold?: string[];
  trustBadgesBar?: string[];
  courseName?: string;
  courseDegree?: string;
  universityName?: string;
  universityCode?: string;
}

export function MarketingHero({ 
  onOpenLeadModal, 
  title = "Online MBA in Marketing Management for", 
  highlightText = "Career Growth & Leadership Opportunities",
  subtitle = "Build expertise in brand management, consumer behaviour, marketing analytics and integrated marketing strategy with an industry-focused Online MBA designed for aspiring marketing leaders.",
  specs = ["2 Years", "100% Online", "UGC-Entitled", "Placement Assistance", "Easy EMI Options"],
  highlightsTitle = "Key Highlights",
  highlightsSubtitle = "Everything you need to advance into modern marketing, branding, and strategic business leadership.",
  highlights = [
    {
      title: "UGC-Entitled Online Degree",
      desc: "2-year UGC-entitled Online MBA, recognised across India for higher studies and government jobs"
    },
    {
      title: "Live & Recorded Classes",
      desc: "Live interactive classes plus recorded sessions for anytime revision"
    },
    {
      title: "Specialization Electives",
      desc: "Specialization-focused electives: Brand Management, Digital Marketing, Consumer Behaviour, Marketing Analytics"
    },
    {
      title: "Capstone Project",
      desc: "Capstone project and case studies based on real marketing campaigns"
    },
    {
      title: "Placement Assistance",
      desc: "Dedicated placement assistance and resume/interview preparation"
    },
    {
      title: "Zero-Cost Monthly EMI",
      desc: "Flexible 0% interest EMI options with no-cost instalment plans starting at affordable monthly rates"
    },
    {
      title: "20+ Partner Universities",
      desc: "Choice of 20+ UGC-entitled universities including Manipal University Jaipur, Amity University Online and Arka Jain University"
    },
    {
      title: "100% Online Flexibility",
      desc: "Study from anywhere, ideal for working professionals and fresh graduates alike"
    }
  ], 
  whyChooseTitle = "Why Choose an Online MBA in Marketing Management?",
  whyChooseSubtitle = "Develop practical, data-driven, and leadership-focused marketing expertise to accelerate your career growth.",
  whyChoose = [
    {
      title: "Build Marketing Expertise",
      desc: "Develop practical, job-ready knowledge of branding, digital marketing, consumer psychology and marketing strategy that goes beyond textbook theory."
    },
    {
      title: "Develop Leadership Skills",
      desc: "Learn to manage teams, campaign budgets, marketing calendars and cross-functional business growth initiatives."
    },
    {
      title: "Become Data-Driven",
      desc: "Use marketing analytics tools, customer insight platforms and performance dashboards to make sharper business decisions."
    },
    {
      title: "Prepare for High-Growth Roles",
      desc: "Open doors across marketing, sales, product, advertising, consulting and fast-growing digital-first businesses."
    },
    {
      title: "Stay Ahead of the Curve",
      desc: "Study integrated marketing communication alongside emerging areas like performance marketing and marketing technology."
    },
    {
      title: "Learn From Industry Practitioners",
      desc: "Faculty bring real agency, brand and corporate marketing experience into every module."
    }
  ], 
  formTitle = "Get Free Programme Guidance & Fees", 
  formSubtitle = "Compare 20+ partner universities with easy 0% interest EMI options.", 
  formButtonText = "Get Programme Details", 
  defaultSpecialization = "MBA in Marketing Management", 
  showSpecializationField = false,
  specializationOptions,
  partnerLogos,
  partnersSubtitle = "Study with recognized universities offering flexible, career-focused online MBA programs designed for working professionals and fresh graduates.",
  partnerNote,
  heroMicrocopy,
  whatsappUrl,
  callNumber,
  showHeroDirectContactButtons = false,
  showFeaturedPartners = false,
  trustBadgesAboveFold,
  trustBadgesBar,
  courseName,
  courseDegree,
  universityName,
  universityCode
}: MarketingHeroProps) {
  const { showToast } = useModal();
  const [timeLeft, setTimeLeft] = useState("2d 14h 22m 10s");

  // Hero Lead Form State
  const [heroFullName, setHeroFullName] = useState('');
  const [heroPhone, setHeroPhone] = useState('');
  const [heroEmail, setHeroEmail] = useState('');
  const [heroWorkExp, setHeroWorkExp] = useState('');
  const [heroSpecialization, setHeroSpecialization] = useState(defaultSpecialization || '');
  const [heroStep, setHeroStep] = useState(1);
  const [heroToken, setHeroToken] = useState('');
  const [heroSubmitting, setHeroSubmitting] = useState(false);
  const [heroFormError, setHeroFormError] = useState('');
  const [heroSubmitted, setHeroSubmitted] = useState(false);

  const [heroStudentOrWorking, setHeroStudentOrWorking] = useState<'Student' | 'Working Professional' | ''>('');
  const [heroWorkExpYears, setHeroWorkExpYears] = useState<'0-2 Yrs' | '2-5 Yrs' | '5+ Yrs' | ''>('');
  const [heroStudentStatus, setHeroStudentStatus] = useState<'Undergraduate' | 'Postgraduate' | 'Final Yr UG' | ''>('');

  const isMba = (courseName || title || '').toUpperCase().includes('MBA') || (courseDegree || '').toUpperCase().includes('MBA');

  // 2-day countdown timer
  useEffect(() => {
    const storageKey = 'marketing_mba_timer';
    let target = localStorage.getItem(storageKey);
    const setTarget = () => {
      const t = Date.now() + 2 * 24 * 60 * 60 * 1000 + 14 * 3600 * 1000;
      localStorage.setItem(storageKey, t.toString());
      return t;
    };
    let targetNum = target ? parseInt(target, 10) : setTarget();
    if (isNaN(targetNum) || targetNum <= Date.now()) {
      targetNum = setTarget();
    }

    const interval = setInterval(() => {
      const now = Date.now();
      let diff = targetNum - now;
      if (diff <= 0) {
        targetNum = setTarget();
        diff = targetNum - now;
      }
      const d = Math.floor(diff / (1000 * 60 * 60 * 24));
      const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const s = Math.floor((diff % (1000 * 60)) / 1000);
      setTimeLeft(`${d}d ${h}h ${m}m ${s}s`);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleHeroNextStep = async (e: React.FormEvent) => {
    e.preventDefault();
    setHeroFormError('');

    const validation = validateLeadData({ fullName: heroFullName, phone: heroPhone });
    if (!validation.valid) {
      setHeroFormError(validation.error || "Please enter valid details");
      return;
    }

    setHeroStep(2);

    // Track Step 1 Event and dispatch background lead
    if (typeof window !== 'undefined') {
      (window as any).dataLayer = (window as any).dataLayer || [];
      (window as any).dataLayer.push({
        event: 'form_step1_submit_hero',
        step: 1,
        form_trigger: 'hero_inline_form',
        course: courseName || 'General',
        university: universityCode || universityName || 'General'
      });
    }

    try {
      captureLead({
        fullName: heroFullName,
        email: '',
        phone: heroPhone,
        workExperience: '',
        specialization: heroSpecialization || defaultSpecialization || 'General',
        courseName: courseName || 'General',
        courseDegree: courseDegree || '',
        university: universityName || 'N/A',
        universityCode: universityCode || 'N/A',
        formTrigger: 'hero_inline_form_step1',
        pageUrl: typeof window !== 'undefined' ? window.location.href : '',
        otpVerified: 'No'
      }).catch(err => console.warn("Hero step1 notice:", err));
    } catch (err) {
      console.warn("Hero step1 error:", err);
    }
  };

  const handleHeroSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (heroSubmitting) return;

    setHeroFormError('');
    const validation = validateLeadData({ fullName: heroFullName, phone: heroPhone, email: heroEmail });
    if (!validation.valid) {
      setHeroFormError(validation.error || "Please enter valid details");
      return;
    }

    if (!heroToken) {
      setHeroFormError("Please verify your mobile number via OTP first.");
      setHeroStep(2);
      return;
    }

    let finalWorkExp = heroWorkExp;
    if (isMba) {
      if (!heroStudentOrWorking) {
        setHeroFormError("Please select Student or Working Professional.");
        return;
      }
      if (heroStudentOrWorking === 'Working Professional') {
        if (!heroWorkExpYears) {
          setHeroFormError("Please select your work experience.");
          return;
        }
        finalWorkExp = `Working Professional (${heroWorkExpYears})`;
      } else {
        if (!heroStudentStatus) {
          setHeroFormError("Please select your academic status.");
          return;
        }
        finalWorkExp = `Student (${heroStudentStatus})`;
      }
    } else {
      if (!heroWorkExp) {
        setHeroFormError("Please select your highest qualification.");
        return;
      }
    }

    setHeroSubmitting(true);

    try {
      const response = await captureLead({
        fullName: heroFullName,
        email: heroEmail,
        phone: heroPhone,
        workExperience: finalWorkExp,
        specialization: heroSpecialization || defaultSpecialization || 'General',
        courseName: courseName || 'General',
        courseDegree: courseDegree || '',
        university: universityName || 'N/A',
        universityCode: universityCode || 'N/A',
        formTrigger: 'hero_inline_form',
        pageUrl: typeof window !== 'undefined' ? window.location.href : '',
        verificationToken: heroToken,
        otpVerified: 'Yes'
      });

      if (response.success) {
        setHeroSubmitted(true);
        if (typeof window !== 'undefined') {
          localStorage.setItem('formSubmitted', 'true');
          (window as any).dataLayer = (window as any).dataLayer || [];
          (window as any).dataLayer.push({
            event: 'success_formsubmit_hero',
            form_trigger: 'hero_inline_form',
            course: courseName || 'General',
            university: universityCode || universityName || '',
            leadId: response.leadId
          });

          trackConversion('form_submit', {
            course: courseName || 'General',
            university: universityCode || universityName || '20+ Partner Universities',
            form_trigger: 'hero_inline_form',
            leadId: response.leadId,
            email: heroEmail,
            phone: heroPhone
          });
        }
        showToast("Thank you! Your details have been submitted. An academic counsellor will contact you within 24 hours.");
      } else {
        setHeroFormError(response.message || "Unable to submit enquiry. Please try again.");
      }
    } catch (err) {
      console.error("Hero form submission error:", err);
      setHeroFormError("Unable to submit enquiry. Please try again.");
    } finally {
      setHeroSubmitting(false);
    }
  };

  return (
    <div>
      {/* Hero Banner Section */}
      <section 
        className="relative bg-[#111827] text-white py-12 lg:py-16 overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(15, 23, 42, 0.95) 0%, rgba(26, 26, 26, 0.90) 50%, rgba(242, 101, 34, 0.15) 100%), url('${IMAGES.mbaHeroBg}')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Breadcrumb / Category Tag */}
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="inline-flex items-center gap-1.5 bg-[#F26522]/20 border border-[#F26522]/40 text-[#FF8C5A] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-[#F26522] animate-pulse"></span>
              2026 Admissions Open | 20+ UGC-Entitled Universities
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Hero Copy & CTA Buttons */}
            <div className="lg:col-span-7">
              <h1 className="text-3xl sm:text-4xl lg:text-[40px] font-extrabold text-white leading-tight mb-4">
                {title} <br className="hidden sm:inline" />
                <span className="text-[#FF8C5A]">{highlightText}</span>
              </h1>

              <p className="text-base sm:text-lg text-gray-200 leading-relaxed mb-6 max-w-2xl font-normal">
                {subtitle}
              </p>

              {/* Key Specs & Trust Highlights */}
              <div className="py-2.5 px-3.5 sm:px-4 bg-black/35 backdrop-blur-sm border-l-4 border-[#FF8C5A] rounded-r-xl max-w-2xl mb-6 shadow-inner">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-[13px] font-medium text-gray-200">
                  {specs.map((spec, i) => (
                    <span key={i} className="inline-flex items-center gap-1.5 text-gray-200">
                      <CheckCircle size={14} className="text-[#FF8C5A] shrink-0" />
                      <span className="font-semibold text-white tracking-wide">{spec}</span>
                      {i < specs.length - 1 && <span className="hidden sm:inline text-white/30 ml-2.5">•</span>}
                    </span>
                  ))}
                </div>
              </div>

              {/* Trust Badges Above the Fold */}
              {trustBadgesAboveFold && trustBadgesAboveFold.length > 0 && (
                <div className="flex flex-wrap items-center gap-2 mb-6">
                  {trustBadgesAboveFold.map((badge, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/10 text-white border border-white/20 backdrop-blur-xs"
                    >
                      <ShieldCheck size={13} className="text-emerald-400 shrink-0" />
                      <span>{badge}</span>
                    </span>
                  ))}
                </div>
              )}

              {/* Action Buttons */}
              <div className="mb-6">
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <button
                    onClick={() => onOpenLeadModal('marketing_hero_primary_cta')}
                    className="bg-[#F26522] hover:bg-[#D4551A] text-white px-6 py-3 rounded-lg font-bold text-sm sm:text-base transition-all shadow-lg hover:shadow-xl flex items-center gap-2 hover:-translate-y-0.5 cursor-pointer"
                  >
                    Get Programme Details <ArrowRight size={18} />
                  </button>

                  <button
                    onClick={() => onOpenLeadModal('marketing_hero_brochure')}
                    className="bg-white/10 hover:bg-white/20 border border-white/30 text-white px-4 py-3 rounded-lg font-semibold text-xs sm:text-sm transition-colors flex items-center gap-2 cursor-pointer"
                  >
                    <Download size={16} /> Download Brochure
                  </button>

                  {showHeroDirectContactButtons && whatsappUrl && (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackConversion('whatsapp_click', { trigger: 'hero_whatsapp_click' })}
                      className="bg-[#25D366]/20 hover:bg-[#25D366]/30 border border-[#25D366]/50 text-[#4ADE80] px-3.5 py-3 rounded-lg font-semibold text-xs sm:text-sm transition-colors flex items-center gap-1.5 cursor-pointer"
                    >
                      <MessageSquare size={15} /> WhatsApp Us
                    </a>
                  )}

                  {showHeroDirectContactButtons && (
                    <a
                      href={`tel:${callNumber || '+919986893013'}`}
                      onClick={() => trackConversion('call_click', { trigger: 'hero_call_click' })}
                      className="bg-white/10 hover:bg-white/20 border border-white/30 text-white px-3.5 py-3 rounded-lg font-semibold text-xs sm:text-sm transition-colors flex items-center gap-1.5 cursor-pointer"
                    >
                      <Phone size={15} /> Call Now
                    </a>
                  )}
                </div>
                <p className="text-xs text-gray-300 flex items-center gap-1.5 mt-2">
                  <ShieldCheck size={14} className="text-emerald-400 shrink-0" />
                  {heroMicrocopy || "Our admission counsellor will contact you with programme details, fees, eligibility and admission guidance."}
                </p>
              </div>

              {/* Urgency Counter Strip */}
              <div className="inline-flex flex-wrap items-center gap-4 bg-black/40 border border-white/10 px-4 py-2.5 rounded-xl backdrop-blur-sm">
                <div className="flex items-center gap-2 text-xs text-gray-200">
                  <Clock size={16} className="text-[#FF8C5A]" />
                  <span>Next Batch Intake Closing In: <span className="font-mono text-[#FF8C5A] font-bold">{timeLeft}</span></span>
                </div>
                <div className="hidden sm:flex items-center gap-2 text-xs text-gray-300 border-l border-white/20 pl-3">
                  <div className="w-16 h-2 bg-white/20 rounded-full overflow-hidden">
                    <div className="h-full bg-[#FF8C5A] rounded-full" style={{ width: '92%' }}></div>
                  </div>
                  <span className="font-bold text-white">92% Seats Reserved</span>
                </div>
              </div>
            </div>

            {/* Right Column: Hero Inline Lead Form Card */}
            <div className="lg:col-span-5 w-full">
              <div className="bg-white text-gray-900 rounded-2xl p-5 sm:p-6 shadow-2xl border border-gray-100 relative">
                <div className="border-b border-gray-100 pb-3 mb-4">
                  <span className="inline-block bg-orange-50 border border-orange-200 text-[#F26522] text-[11px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider mb-1">
                    ⚡ Free Counselling &amp; Fee Details
                  </span>
                  <h3 className="text-lg sm:text-xl font-extrabold text-[#0B1B48]">
                    {formTitle}
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">
                    {formSubtitle}
                  </p>
                </div>

                {heroSubmitted ? (
                  <div className="py-6 text-center space-y-3">
                    <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto">
                      <CheckCircle size={28} />
                    </div>
                    <h4 className="text-lg font-bold text-[#0B1B48]">Enquiry Submitted Successfully!</h4>
                    <p className="text-xs text-gray-600">
                      An academic counsellor will contact you within 24 hours with UGC-DEB validity, fees structure, and admission details.
                    </p>
                  </div>
                ) : (
                  <div>
                    {heroFormError && (
                      <div className="mb-3 p-2.5 bg-red-50 border border-red-200 text-red-700 text-xs rounded-lg">
                        {heroFormError}
                      </div>
                    )}

                    {heroStep === 1 && (
                      <form onSubmit={handleHeroNextStep} className="space-y-3">
                        <div>
                          <label className="block text-xs font-semibold text-gray-700 mb-1">Full Name *</label>
                          <input 
                            type="text" 
                            required
                            value={heroFullName}
                            onChange={e => setHeroFullName(e.target.value)}
                            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#F26522] focus:ring-1 focus:ring-[#F26522]"
                            placeholder="Your First & Last Name"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-gray-700 mb-1">Mobile Number *</label>
                          <div className="flex">
                            <span className="inline-flex items-center px-2.5 rounded-l-lg border border-r-0 border-gray-300 bg-gray-50 text-gray-500 text-xs">
                              +91
                            </span>
                            <input 
                              type="tel" 
                              required
                              pattern="[0-9]{10}"
                              value={heroPhone}
                              onChange={e => setHeroPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                              className="flex-1 border border-gray-300 rounded-r-lg px-3 py-2 text-xs focus:outline-none focus:border-[#F26522] focus:ring-1 focus:ring-[#F26522]"
                              placeholder="9876543210"
                            />
                          </div>
                        </div>

                        <button 
                          type="submit" 
                          className="w-full bg-[#F26522] hover:bg-[#D4551A] text-white font-bold py-2.5 rounded-lg text-xs transition-colors cursor-pointer shadow-md mt-2 flex items-center justify-center gap-1.5"
                        >
                          Verify &amp; Get Details →
                        </button>
                        <p className="text-[10px] text-gray-400 text-center">
                          🔒 Your contact info is 100% safe. No spam.
                        </p>
                      </form>
                    )}

                    {heroStep === 2 && (
                      <div className="space-y-3">
                        <OtpVerification
                          phone={heroPhone}
                          primaryColor="#F26522"
                          onVerified={(token) => {
                            setHeroToken(token);
                            setHeroStep(3);
                          }}
                          onCancelChangePhone={() => setHeroStep(1)}
                        />
                      </div>
                    )}

                    {heroStep === 3 && (
                      <form onSubmit={handleHeroSubmit} className="space-y-3">
                        <div className="flex items-center justify-between bg-green-50 border border-green-200 px-2.5 py-1.5 rounded-lg text-xs text-green-800">
                          <div className="flex items-center gap-1.5 font-semibold text-[11px]">
                            <CheckCircle size={14} className="text-green-600" />
                            <span>+91 {heroPhone} (Verified)</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              setHeroToken('');
                              setHeroStep(1);
                            }}
                            className="text-[10px] text-green-700 hover:underline cursor-pointer"
                          >
                            Change
                          </button>
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-gray-700 mb-1">Email Address *</label>
                          <input 
                            type="email" 
                            required
                            value={heroEmail}
                            onChange={e => setHeroEmail(e.target.value)}
                            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#F26522] focus:ring-1 focus:ring-[#F26522]"
                            placeholder="name@example.com"
                          />
                        </div>

                        {isMba ? (
                          <div className="space-y-2">
                            <div>
                              <label className="block text-xs font-semibold text-gray-700 mb-1">Student or Working *</label>
                              <select 
                                required
                                value={heroStudentOrWorking}
                                onChange={e => {
                                  const val = e.target.value as any;
                                  setHeroStudentOrWorking(val);
                                  if (val === 'Working Professional' && !heroWorkExpYears) setHeroWorkExpYears('0-2 Yrs');
                                  if (val === 'Student' && !heroStudentStatus) setHeroStudentStatus('Final Yr UG');
                                }}
                                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#F26522] focus:ring-1 focus:ring-[#F26522] bg-white"
                              >
                                <option value="">Select Student or Working Professional</option>
                                <option value="Student">Student</option>
                                <option value="Working Professional">Working Professional</option>
                              </select>
                            </div>

                            {heroStudentOrWorking === 'Working Professional' && (
                              <div>
                                <label className="block text-xs font-semibold text-gray-700 mb-1">Work Experience *</label>
                                <select 
                                  required
                                  value={heroWorkExpYears}
                                  onChange={e => setHeroWorkExpYears(e.target.value as any)}
                                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#F26522] focus:ring-1 focus:ring-[#F26522] bg-white"
                                >
                                  <option value="">Select experience</option>
                                  <option value="0-2 Yrs">0-2 Yrs</option>
                                  <option value="2-5 Yrs">2-5 Yrs</option>
                                  <option value="5+ Yrs">5+ Yrs</option>
                                </select>
                              </div>
                            )}

                            {heroStudentOrWorking === 'Student' && (
                              <div>
                                <label className="block text-xs font-semibold text-gray-700 mb-1">Academic Status *</label>
                                <select 
                                  required
                                  value={heroStudentStatus}
                                  onChange={e => setHeroStudentStatus(e.target.value as any)}
                                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#F26522] focus:ring-1 focus:ring-[#F26522] bg-white"
                                >
                                  <option value="">Select status</option>
                                  <option value="Undergraduate">Undergraduate</option>
                                  <option value="Postgraduate">Postgraduate</option>
                                  <option value="Final Yr UG">Final Yr UG</option>
                                </select>
                              </div>
                            )}
                          </div>
                        ) : (
                          <div>
                            <label className="block text-xs font-semibold text-gray-700 mb-1">Highest Qualification *</label>
                            <select 
                              required
                              value={heroWorkExp}
                              onChange={e => setHeroWorkExp(e.target.value)}
                              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#F26522] focus:ring-1 focus:ring-[#F26522] bg-white"
                            >
                              <option value="">Select qualification</option>
                              <option value="12th / Higher Secondary">12th / Higher Secondary</option>
                              <option value="Graduation / Bachelor's Degree">Graduation / Bachelor's Degree</option>
                              <option value="Post Graduation / Master's Degree">Post Graduation / Master's Degree</option>
                              <option value="Diploma Holder">Diploma Holder</option>
                            </select>
                          </div>
                        )}

                        {showSpecializationField && specializationOptions && specializationOptions.length > 0 && (
                          <div>
                            <label className="block text-xs font-semibold text-gray-700 mb-1">Preferred Specialization</label>
                            <select 
                              value={heroSpecialization}
                              onChange={e => setHeroSpecialization(e.target.value)}
                              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#F26522] focus:ring-1 focus:ring-[#F26522] bg-white"
                            >
                              {specializationOptions.map((opt, i) => (
                                <option key={i} value={opt}>{opt}</option>
                              ))}
                            </select>
                          </div>
                        )}

                        <button 
                          type="submit" 
                          disabled={heroSubmitting}
                          className="w-full bg-[#F26522] hover:bg-[#D4551A] text-white font-bold py-2.5 rounded-lg text-xs transition-colors cursor-pointer shadow-md mt-2 flex items-center justify-center gap-1.5 disabled:opacity-60"
                        >
                          {heroSubmitting ? 'Submitting...' : formButtonText}
                        </button>
                      </form>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Trust Bar */}
      <section className="bg-white border-b border-gray-200 py-8 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center border-b border-gray-100 pb-6 mb-6">
            <div>
              <p className="text-2xl sm:text-3xl font-extrabold text-[#F26522]">20+</p>
              <p className="text-xs sm:text-sm font-semibold text-gray-700">Partner Universities</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-extrabold text-[#F26522]">150+</p>
              <p className="text-xs sm:text-sm font-semibold text-gray-700">Expert Faculty Across Programmes</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-extrabold text-[#F26522]">20,000+</p>
              <p className="text-xs sm:text-sm font-semibold text-gray-700">Active Students Guided</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-extrabold text-[#F26522] flex items-center justify-center gap-1">
                4.8/5 <Star size={18} className="fill-[#F26522] text-[#F26522]" />
              </p>
              <p className="text-xs sm:text-sm font-semibold text-gray-700">Average Learner Rating</p>
            </div>
          </div>

          {/* Section 2 Trust Badges Strip (Requirement 2 & Appendix A Note #11) */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-6 py-3 px-4 bg-orange-50/70 border border-orange-200/80 rounded-xl mb-8 text-xs sm:text-sm font-semibold text-gray-800 shadow-xs">
            {(trustBadgesBar || [
              "UGC Entitled Programme",
              "NAAC A+ Accredited Partner Universities",
              "Placement Assistance",
              "Easy EMI"
            ]).map((badge, idx, arr) => (
              <React.Fragment key={idx}>
                <span className="flex items-center gap-1.5 text-gray-800">
                  <CheckCircle size={15} className="text-[#F26522] shrink-0" />
                  <span>{badge}</span>
                </span>
                {idx < arr.length - 1 && <span className="hidden sm:inline text-gray-300">•</span>}
              </React.Fragment>
            ))}
          </div>

          {/* Featured University Partners Logo Section */}
          {showFeaturedPartners && (
            <div className="pt-2">
            <div className="text-center max-w-3xl mx-auto mb-6">
              <span className="text-xs font-bold uppercase tracking-wider text-[#F26522] block mb-1">
                TRUSTED UNIVERSITY PARTNERS
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0B1B48] mb-2">
                Our Featured University Partners
              </h3>
              <p className="text-sm sm:text-base text-gray-600">
                Study with recognized universities offering flexible, career-focused online MBA programs designed for working professionals and fresh graduates.
              </p>
            </div>

            {/* University Logo Cards - Arranged in Row matching design */}
            <div className="overflow-x-auto no-scrollbar py-2 mb-6">
              {partnerLogos && partnerLogos.length > 0 ? (
                <div className={`grid gap-3 sm:gap-4 max-w-7xl mx-auto ${
                  partnerLogos.length === 1
                    ? 'grid-cols-1 max-w-lg mx-auto'
                    : partnerLogos.length === 2 
                    ? 'grid-cols-2 max-w-2xl' 
                    : partnerLogos.length === 3 
                    ? 'grid-cols-2 sm:grid-cols-3 max-w-4xl' 
                    : partnerLogos.length === 4 
                    ? 'grid-cols-2 sm:grid-cols-4 max-w-5xl' 
                    : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-6'
                }`}>
                  {partnerLogos.map((partner) => (
                    <div
                      key={partner.id}
                      id={partner.id}
                      className="bg-gray-100/90 rounded-2xl border border-gray-200 shadow-xs hover:border-[#F26522] hover:shadow-md transition-all p-4 sm:p-6 flex items-center justify-center min-h-[110px] sm:min-h-[135px] max-w-xl group cursor-pointer"
                      title={partner.title || partner.name}
                    >
                      <img 
                        src={partner.logo} 
                        alt={partner.name} 
                        width="450"
                        height="120"
                        decoding="async"
                        loading="lazy"
                        className="max-h-24 sm:max-h-28 w-auto max-w-full object-contain transition-transform group-hover:scale-102"
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 max-w-7xl mx-auto">
                  {/* Manipal University Jaipur */}
                  <div 
                    id="partner-card-muj"
                    className="bg-white rounded-2xl border border-gray-200 shadow-xs hover:border-[#F26522] hover:shadow-md transition-all p-3 sm:p-4 flex items-center justify-center min-h-[100px] sm:min-h-[115px] lg:min-h-[120px] group cursor-pointer"
                    title="Manipal University Jaipur"
                  >
                    <img 
                      src={IMAGES.mujLogo} 
                      alt="Manipal University Jaipur" 
                      width="130"
                      height="52"
                      decoding="async"
                      loading="lazy"
                      className="max-h-11 sm:max-h-13 w-auto object-contain transition-transform group-hover:scale-105"
                    />
                  </div>

                  {/* Amity University Online */}
                  <div 
                    id="partner-card-amity"
                    className="bg-white rounded-2xl border border-gray-200 shadow-xs hover:border-[#F26522] hover:shadow-md transition-all p-3 sm:p-4 flex items-center justify-center min-h-[100px] sm:min-h-[115px] lg:min-h-[120px] group cursor-pointer"
                    title="Amity University Online"
                  >
                    <img 
                      src={IMAGES.amityLogo} 
                      alt="Amity University Online" 
                      width="130"
                      height="52"
                      decoding="async"
                      loading="lazy"
                      className="max-h-11 sm:max-h-13 w-auto object-contain transition-transform group-hover:scale-105"
                    />
                  </div>

                  {/* Arka Jain University */}
                  <div 
                    id="partner-card-arkajain"
                    className="bg-white rounded-2xl border border-gray-200 shadow-xs hover:border-[#F26522] hover:shadow-md transition-all p-3 sm:p-4 flex items-center justify-center min-h-[100px] sm:min-h-[115px] lg:min-h-[120px] group cursor-pointer"
                    title="Arka Jain University"
                  >
                    <img 
                      src={IMAGES.arkaJainLogo} 
                      alt="Arka Jain University" 
                      width="130"
                      height="52"
                      decoding="async"
                      loading="lazy"
                      className="max-h-10 sm:max-h-12 w-auto object-contain transition-transform group-hover:scale-105"
                    />
                  </div>

                  {/* Lovely Professional University (LPU) */}
                  <div 
                    id="partner-card-lpu"
                    className="bg-white rounded-2xl border border-gray-200 shadow-xs hover:border-[#F26522] hover:shadow-md transition-all p-3 sm:p-4 flex items-center justify-center min-h-[100px] sm:min-h-[115px] lg:min-h-[120px] group cursor-pointer"
                    title="Lovely Professional University (LPU)"
                  >
                    <img 
                      src={IMAGES.lpuLogo} 
                      alt="Lovely Professional University (LPU)" 
                      width="130"
                      height="52"
                      decoding="async"
                      loading="lazy"
                      className="max-h-11 sm:max-h-13 w-auto object-contain transition-transform group-hover:scale-105"
                    />
                  </div>

                  {/* Sikkim Manipal University (SMU) */}
                  <div 
                    id="partner-card-smu"
                    className="bg-white rounded-2xl border border-gray-200 hover:border-[#F26522] shadow-xs hover:shadow-md transition-all p-3 sm:p-4 flex items-center justify-center min-h-[100px] sm:min-h-[115px] lg:min-h-[120px] group cursor-pointer"
                    title="Sikkim Manipal University (SMU)"
                  >
                    <img 
                      src={IMAGES.smuLogo} 
                      alt="Sikkim Manipal University (SMU)" 
                      width="130"
                      height="52"
                      decoding="async"
                      loading="lazy"
                      className="max-h-11 sm:max-h-13 w-auto object-contain transition-transform group-hover:scale-105"
                    />
                  </div>

                  {/* GLA University Online */}
                  <div 
                    id="partner-card-gla"
                    className="bg-white rounded-2xl border border-gray-200 shadow-xs hover:border-[#F26522] hover:shadow-md transition-all p-3 sm:p-4 flex items-center justify-center min-h-[100px] sm:min-h-[115px] lg:min-h-[120px] group cursor-pointer"
                    title="GLA University Online"
                  >
                    <img 
                      src={IMAGES.glaOnlineLogo} 
                      alt="GLA University Online" 
                      width="130"
                      height="52"
                      decoding="async"
                      loading="lazy"
                      className="max-h-11 sm:max-h-13 w-auto object-contain transition-transform group-hover:scale-105"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* University Partners Note */}
            <div className="text-center pb-4">
              <p className="text-xs text-gray-500 font-medium">
                {partnerNote ? partnerNote : (
                  <>Offering UGC-entitled Online MBA programmes with <span className="font-semibold text-gray-700">Manipal, Amity, Arka Jain, LPU, SMU, GLA</span> &amp; 20+ top accredited universities.</>
                )}
              </p>
            </div>
          </div>
        )}

            {/* Accreditations & Recognitions - Horizontal Auto-Scrolling Marquee */}
            <div className="pt-6 pb-2">
              <div className="text-center mb-6">
                <span className="text-xs font-bold uppercase tracking-wider text-[#C87A18] block mb-1">
                  Accreditations &amp; Approvals
                </span>
                <h4 className="text-lg sm:text-xl font-extrabold text-[#0B1B48]">
                  Recognised &amp; Accredited by Premier Regulatory &amp; Global Bodies
                </h4>
              </div>

              {/* Horizontal Auto-Scrolling Accreditation Marquee */}
              <div className="logo-strip-container overflow-hidden max-w-5xl mx-auto py-2">
                <div className="flex gap-4 sm:gap-6 logo-row-1 w-max py-2">
                  {[
                    { title: "UGC Entitled", logo: IMAGES.ugc, desc: "University Grants Commission - DEB Entitled" },
                    { title: "NAAC A+ / A++", logo: IMAGES.naac, desc: "National Assessment and Accreditation Council" },
                    { title: "NIRF Top 100", logo: IMAGES.nirf, desc: "National Institutional Ranking Framework" },
                    { title: "AICTE Approved", logo: IMAGES.aicte, desc: "All India Council for Technical Education" },
                    { title: "NBA Accredited", logo: IMAGES.nba, desc: "National Board of Accreditation" },
                    { title: "WES Recognized", logo: IMAGES.wes, desc: "World Education Services" },
                    { title: "QS Ranked", logo: IMAGES.qs, desc: "QS World University Rankings" },
                    { title: "UGC Entitled", logo: IMAGES.ugc, desc: "University Grants Commission - DEB Entitled" },
                    { title: "NAAC A+ / A++", logo: IMAGES.naac, desc: "National Assessment and Accreditation Council" },
                    { title: "NIRF Top 100", logo: IMAGES.nirf, desc: "National Institutional Ranking Framework" },
                    { title: "AICTE Approved", logo: IMAGES.aicte, desc: "All India Council for Technical Education" },
                    { title: "NBA Accredited", logo: IMAGES.nba, desc: "National Board of Accreditation" },
                    { title: "WES Recognized", logo: IMAGES.wes, desc: "World Education Services" },
                    { title: "QS Ranked", logo: IMAGES.qs, desc: "QS World University Rankings" },
                  ].map((item, idx) => (
                    <div
                      key={`accred-${idx}`}
                      className="bg-white border border-gray-200 rounded-xl px-4 py-2.5 h-16 min-w-[150px] sm:min-w-[170px] shrink-0 flex items-center justify-center gap-3 shadow-xs hover:border-[#F26522] transition-colors"
                      title={item.desc}
                    >
                      <img
                        src={item.logo}
                        alt={item.title}
                        loading="lazy"
                        decoding="async"
                        width="48"
                        height="36"
                        referrerPolicy="no-referrer"
                        className="max-h-8 sm:max-h-9 max-w-[48px] w-auto object-contain"
                      />
                      <span className="text-xs font-bold text-[#0B1B48] whitespace-nowrap">{item.title}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Liner below the row */}
              <div className="w-full h-px bg-gray-200 mt-6 sm:mt-8 mb-6"></div>
            </div>

              {/* Relevant CTA with Microtext after Accreditation Section (Requirement 4) */}
              <div className="bg-gradient-to-r from-orange-50 via-amber-50 to-orange-50 border border-orange-200 rounded-2xl p-6 sm:p-8 text-center max-w-4xl mx-auto shadow-xs">
                <h4 className="text-lg sm:text-xl font-bold text-[#0B1B48] mb-2">
                  Want to Compare Eligibility &amp; Accreditation Across Partner Universities?
                </h4>
                <p className="text-xs sm:text-sm text-gray-600 mb-4 max-w-2xl mx-auto">
                  Our admission counselors help you evaluate UGC approvals, NAAC grades, and tuition fee structures for your preferred MBA specialization.
                </p>
                <button
                  onClick={() => onOpenLeadModal('compare_accreditations_cta')}
                  className="bg-[#F26522] hover:bg-[#D4551A] text-white px-7 py-3 rounded-lg font-bold text-sm transition-all shadow-md hover:shadow-lg inline-flex items-center gap-2 cursor-pointer"
                >
                  Check Eligibility &amp; Compare Fees <ArrowRight size={16} />
                </button>
                <p className="text-[11px] text-gray-500 font-medium mt-2">
                  ⚡ Instant 2-minute eligibility check • No commitment • 100% unbiased university guidance
                </p>
              </div>
            </div>
          </section>

      {/* Section 3: Key Highlights */}
      <section className="py-14 bg-[#FAFAFA] cv-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1A1A1A] mb-3">
              {highlightsTitle}
            </h2>
            <div className="w-16 h-1 bg-[#F26522] mx-auto rounded-full mb-3"></div>
            <p className="text-sm sm:text-base text-gray-600">
              {highlightsSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {highlights.map((highlight, index) => (
              <div 
                key={index}
                className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm hover:shadow-md transition-all hover:border-[#F26522]/50 group"
              >
                <div className="w-9 h-9 rounded-lg bg-[#F26522]/10 text-[#F26522] flex items-center justify-center font-bold text-sm mb-3 group-hover:bg-[#F26522] group-hover:text-white transition-colors">
                  0{index + 1}
                </div>
                <h3 className="text-base font-bold text-[#1A1A1A] mb-2">{highlight.title}</h3>
                <p className="text-xs text-gray-600 leading-relaxed">{highlight.desc}</p>
              </div>
            ))}
          </div>

          {/* Relevant CTA with Microtext after Highlights (Requirement 4) */}
          <div className="mt-10 text-center">
            <button
              onClick={() => onOpenLeadModal('highlights_advisor_cta')}
              className="bg-[#0B1B48] hover:bg-[#1a2f6c] text-white px-7 py-3.5 rounded-lg font-bold text-sm transition-all shadow-md hover:shadow-lg inline-flex items-center gap-2 cursor-pointer"
            >
              Talk to an Academic Advisor <ArrowRight size={16} />
            </button>
            <p className="text-xs text-gray-500 font-medium mt-2">
              📞 Free 1-on-1 expert consultation • 20,000+ working professionals guided • Zero spam
            </p>
          </div>
        </div>
      </section>

      {/* Section 4: Why Choose an Online MBA */}
      <section className="py-14 bg-white border-t border-gray-200 cv-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1A1A1A] mb-3">
              {whyChooseTitle}
            </h2>
            <div className="w-16 h-1 bg-[#F26522] mx-auto rounded-full mb-3"></div>
            <p className="text-sm sm:text-base text-gray-600">
              {whyChooseSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChoose.map((pillar, idx) => (
              <div key={idx} className="bg-[#FAFAFA] border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all hover:bg-white hover:border-[#F26522]">
                <div className="w-10 h-10 rounded-full bg-[#F26522]/15 text-[#F26522] flex items-center justify-center font-extrabold text-sm mb-4">
                  {idx + 1}
                </div>
                <h3 className="text-lg font-bold text-[#1A1A1A] mb-2">{pillar.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>

          {/* Relevant CTA with Microtext after Why Choose (Requirement 4) */}
          <div className="mt-10 text-center">
            <button
              onClick={() => onOpenLeadModal('why_choose_cta')}
              className="bg-[#F26522] hover:bg-[#D4551A] text-white px-7 py-3.5 rounded-lg font-bold text-sm transition-all shadow-md hover:shadow-lg inline-flex items-center gap-2 cursor-pointer"
            >
              Get Free Career Guidance &amp; Curriculum <ArrowRight size={16} />
            </button>
            <p className="text-xs text-gray-500 font-medium mt-2">
              ✓ Direct access to admission counselors • Instant brochure download on WhatsApp
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
