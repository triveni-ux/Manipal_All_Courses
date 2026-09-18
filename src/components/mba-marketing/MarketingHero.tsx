import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { CheckCircle, Clock, Download, MessageSquare, ShieldCheck, ArrowRight, Star, Phone } from 'lucide-react';
import { useModal } from '../../context/ModalContext';
import { captureLead, validateLeadData } from '../../services/leadService';
import { getWhatsAppURL } from '../../utils/whatsapp';
import { trackConversion } from '../../utils/conversionTracking';
import { IMAGES } from '../../data/images';
import { OtpVerification } from '../OtpVerification';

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
}

export function MarketingHero({ 
  onOpenLeadModal, 
  title = "Online MBA in Digital Marketing for the", 
  highlightText = "AI-Driven, Data-First Marketing Era",
  subtitle = "Master SEO, performance marketing, marketing analytics, social media strategy and marketing automation with an industry-aligned Online MBA built for the digital economy.",
  specs = ["UGC Entitled", "NAAC A+ Partner Universities", "Placement Assistance", "Easy EMI", "100% Online"],
  highlightsTitle = "Key Programme Highlights",
  highlightsSubtitle = "Everything you need to advance into modern marketing, branding, and strategic business leadership.",
  highlights = [
    {
      title: "2-year UGC-entitled Online MBA",
      desc: "2-year UGC-entitled Online MBA with a dedicated Digital Marketing specialization track"
    },
    {
      title: "SEO, Paid Media & Analytics",
      desc: "Hands-on exposure to SEO, paid media, marketing analytics tools and social platforms"
    },
    {
      title: "Live Classes + Recordings",
      desc: "Live classes plus recordings, so you never miss a session while working full-time"
    },
    {
      title: "AI-Assisted Content & GenAI",
      desc: "Curriculum updated for AI-assisted content, GenAI marketing tools and automation"
    },
    {
      title: "Capstone Campaign Project",
      desc: "Capstone project executed on a real or simulated digital campaign"
    },
    {
      title: "Placement & Interview Support",
      desc: "Placement assistance, resume building and interview preparation support"
    },
    {
      title: "Flexible EMI Options",
      desc: "Flexible EMI options across all partner universities"
    },
    {
      title: "20+ UGC Universities",
      desc: "Choose from 20+ UGC-entitled universities including Amity University Online and Manipal University Jaipur"
    }
  ],
  whyChooseTitle = "Why Choose an Online MBA in Digital Marketing?",
  whyChooseSubtitle = "Modern digital marketing requires a connected approach combining analytics, strategy, and emerging tech.",
  whyChoose = [
    {
      title: "Master the Full Digital Funnel",
      desc: "Learn SEO, performance marketing, content strategy, email and marketing automation as one connected discipline, not isolated tools."
    },
    {
      title: "Become Analytics-Fluent",
      desc: "Build fluency in GA4, campaign dashboards and attribution models so every marketing decision is backed by data."
    },
    {
      title: "Future-Proof Your Career With AI",
      desc: "Work with GenAI tools for content, creative testing and campaign optimisation, a skill set employers are actively hiring for in 2026."
    },
    {
      title: "Bridge Brand and Digital",
      desc: "Combine core MBA business strategy with hands-on digital execution, positioning you for both strategic and hands-on roles."
    },
    {
      title: "Open High-Growth Career Paths",
      desc: "Digital roles increasingly command salary premiums over traditional marketing roles as companies compete for digitally fluent managers."
    },
    {
      title: "Industry-Aligned Curriculum",
      desc: "Stay ahead with an updated curriculum reflecting real-world corporate requirements and agency standards."
    }
  ]
, formTitle = "Get Programme & Fee Details", formSubtitle = "Compare 20+ universities offering Online MBA in Marketing Management.", formButtonText = "Get Programme Details", defaultSpecialization = "MBA in Digital Marketing", showSpecializationField = false }: MarketingHeroProps) {
  const { openModal } = useModal();
  const [timeLeft, setTimeLeft] = useState("2d 14h 22m 10s");
  const [formState, setFormState] = useState({
    fullName: '',
    phone: '',
    email: '',
    highestQualification: "Bachelor's Degree",
    experience: "0-2 Years",
    specialization: defaultSpecialization
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formSuccess, setFormSuccess] = useState(false);
  const [formError, setFormError] = useState('');
  const [showOtp, setShowOtp] = useState(false);
  const [verificationToken, setVerificationToken] = useState('');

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

  const handleHeroFormSubmit = async (e?: React.FormEvent, tokenToUse?: string) => {
    if (e) e.preventDefault();
    if (isSubmitting) return;

    const validation = validateLeadData({
      fullName: formState.fullName,
      phone: formState.phone,
      email: formState.email
    });

    if (!validation.valid) {
      setFormError(validation.error || 'Please fill in all required fields.');
      return;
    }

    const activeToken = tokenToUse || verificationToken;
    if (!activeToken) {
      setFormError('');
      setShowOtp(true);
      return;
    }

    setIsSubmitting(true);
    setFormError('');

    try {
      const res = await captureLead({
        fullName: formState.fullName,
        email: formState.email,
        phone: formState.phone,
        workExperience: showSpecializationField ? formState.highestQualification : formState.experience,
        specialization: formState.specialization,
        courseName: defaultSpecialization,
        courseDegree: 'Master of Business Administration',
        university: '20+ Partner Universities',
        universityCode: 'MULTI-UNIV',
        formTrigger: 'marketing_mba_hero_inline_form',
        pageUrl: typeof window !== 'undefined' ? window.location.href : '',
        verificationToken: activeToken
      });

      if (res.success) {
        setFormSuccess(true);
        setShowOtp(false);
        if (typeof window !== 'undefined' && (window as any).dataLayer) {
          (window as any).dataLayer.push({
            event: 'success_formsubmit_mba_marketing',
            form_trigger: 'marketing_mba_hero_inline_form',
            course: defaultSpecialization
          });
        }
        trackConversion('form_submit', {
          course: 'Online MBA in Marketing Management',
          university: '20+ Partner Universities',
          form_trigger: 'marketing_mba_hero_inline_form'
        });
      } else {
        setFormError(res.message || 'Submission failed. Please try again.');
      }
    } catch (err) {
      setFormError('An error occurred. Please try again or connect via WhatsApp.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const location = useLocation();
  const whatsappUrl = getWhatsAppURL(location.pathname);

  return (
    <div>
      {/* Hero Banner Section */}
      <section 
        className="relative bg-[#111827] text-white py-12 lg:py-16 overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(15, 23, 42, 0.94) 0%, rgba(26, 26, 26, 0.88) 50%, rgba(242, 101, 34, 0.12) 100%), url('${IMAGES.mbaHeroBg}')`,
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

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Content Column */}
            <div className="lg:col-span-7">
              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-white leading-tight mb-4">
                {title} <br className="hidden sm:inline" />
                <span className="text-[#FF8C5A]">{highlightText}</span>
              </h1>

              <p className="text-base sm:text-lg text-gray-200 leading-relaxed mb-6 max-w-2xl font-normal">
                {subtitle}
              </p>

              {/* Key Specs & Trust Badges Row (Above the Fold) */}
              <div className="flex flex-wrap gap-2.5 sm:gap-3 mb-6">
                {specs.map((spec, i) => (
                  <div key={i} className="flex items-center gap-1.5 bg-white/10 backdrop-blur-sm border border-white/15 px-3 py-1.5 rounded-md text-xs sm:text-sm font-semibold text-white">
                    <CheckCircle size={14} className="text-[#FF8C5A] shrink-0" />
                    <span>{spec}</span>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3.5 mb-4">
                <button
                  onClick={() => onOpenLeadModal('marketing_hero_primary_cta')}
                  className="bg-[#F26522] hover:bg-[#D4551A] text-white px-7 py-3.5 rounded-lg font-bold text-base transition-all shadow-lg hover:shadow-xl flex items-center gap-2 hover:-translate-y-0.5"
                >
                  Get Programme Details <ArrowRight size={18} />
                </button>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => onOpenLeadModal('marketing_hero_brochure')}
                    className="bg-white/10 hover:bg-white/20 border border-white/30 text-white px-5 py-3.5 rounded-lg font-semibold text-sm transition-colors flex items-center gap-2"
                  >
                    <Download size={16} /> Download Brochure
                  </button>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackConversion('whatsapp_click')}
                    className="bg-[#25D366]/20 hover:bg-[#25D366]/30 border border-[#25D366]/50 text-white px-5 py-3.5 rounded-lg font-semibold text-sm transition-colors flex items-center gap-2"
                  >
                    <MessageSquare size={16} /> WhatsApp Us
                  </a>

                  <a
                    href="tel:+919986893013"
                    onClick={() => trackConversion('call_click')}
                    className="bg-gray-800/50 hover:bg-gray-800/70 border border-gray-600/50 text-white px-5 py-3.5 rounded-lg font-semibold text-sm transition-colors flex items-center gap-2"
                  >
                    <Phone size={16} /> Call Now
                  </a>
                </div>
              </div>

              {/* Microcopy */}
              <p className="text-xs text-gray-300 flex items-center gap-1.5 mb-6">
                <ShieldCheck size={14} className="text-green-400 shrink-0" />
                Our admission counsellor will contact you with programme details, fees, eligibility and admission guidance.
              </p>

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

            {/* Right Lead Capture Form Card */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-2xl border border-gray-100 text-gray-900 relative">
                <div className="absolute -top-3 right-6 bg-[#F26522] text-white text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
                  Free Counselling
                </div>

                <h3 className="text-xl font-bold text-[#1A1A1A] mb-1">
                  {formTitle}
                </h3>
                <p className="text-xs text-gray-600 mb-5">
                  {formSubtitle}
                </p>

                {formSuccess ? (
                  <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-center">
                    <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-3">
                      <CheckCircle size={24} />
                    </div>
                    <h4 className="text-base font-bold text-green-900 mb-1">Enquiry Submitted!</h4>
                    <p className="text-xs text-green-700">
                      Thank you. Your details have been received. An admission counsellor will contact you within 24 hours with programme details, fees and next steps.
                    </p>
                  </div>
                ) : showOtp ? (
                  <div className="space-y-3">
                    <OtpVerification
                      phone={formState.phone}
                      primaryColor="#F26522"
                      onVerified={(token) => {
                        setVerificationToken(token);
                        handleHeroFormSubmit(undefined, token);
                      }}
                      onCancelChangePhone={() => setShowOtp(false)}
                    />
                  </div>
                ) : (
                  <form onSubmit={handleHeroFormSubmit} className="space-y-3.5">
                    {formError && (
                      <div className="text-xs text-red-600 bg-red-50 p-2.5 rounded-md border border-red-200">
                        {formError}
                      </div>
                    )}

                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">Full Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Rahul Sharma"
                        value={formState.fullName}
                        onChange={(e) => setFormState({ ...formState, fullName: e.target.value })}
                        className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-900 focus:ring-2 focus:ring-[#F26522] focus:border-transparent outline-none transition-all"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1">Mobile Number *</label>
                        <div className="flex">
                          <span className="inline-flex items-center px-2.5 rounded-l-lg border border-r-0 border-gray-300 bg-gray-50 text-gray-600 text-xs font-medium">
                            +91
                          </span>
                          <input
                            type="tel"
                            required
                            maxLength={10}
                            placeholder="10-digit number"
                            value={formState.phone}
                            onChange={(e) => setFormState({ ...formState, phone: e.target.value.replace(/\D/g, '') })}
                            className="w-full px-3 py-2.5 border border-gray-300 rounded-r-lg text-sm text-gray-900 focus:ring-2 focus:ring-[#F26522] focus:border-transparent outline-none transition-all"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1">Email Address *</label>
                        <input
                          type="email"
                          required
                          placeholder="rahul@example.com"
                          value={formState.email}
                          onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                          className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-900 focus:ring-2 focus:ring-[#F26522] focus:border-transparent outline-none transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1">Highest Qualification</label>
                        <select
                          value={formState.highestQualification}
                          onChange={(e) => setFormState({ ...formState, highestQualification: e.target.value })}
                          className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-xs sm:text-sm text-gray-900 focus:ring-2 focus:ring-[#F26522] outline-none bg-white"
                        >
                          <option value="Bachelor's Degree">Bachelor's Degree</option>
                          <option value="Final Year Student">Final Year Student</option>
                          <option value="Master's Degree">Master's Degree</option>
                          <option value="Diploma / Other">Diploma / Other</option>
                        </select>
                      </div>

                      <div>
                        {showSpecializationField ? (
                          <>
                            <label className="block text-xs font-semibold text-gray-700 mb-1">Preferred Specialization</label>
                            <select
                              value={formState.specialization}
                              onChange={(e) => setFormState({ ...formState, specialization: e.target.value })}
                              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-xs sm:text-sm text-gray-900 focus:ring-2 focus:ring-[#F26522] outline-none bg-white"
                            >
                              <option value="MBA in Operations Management">MBA in Operations Management</option>
                              <option value="MBA in Healthcare Management">MBA in Healthcare Management</option>
                              <option value="MBA in HR">MBA in HR</option>
                              <option value="MBA in Finance">MBA in Finance</option>
                              <option value="MBA in Marketing">MBA in Marketing</option>
                              <option value="General MBA">General MBA</option>
                            </select>
                          </>
                        ) : (
                          <>
                            <label className="block text-xs font-semibold text-gray-700 mb-1">Experience</label>
                            <select
                              value={formState.experience}
                              onChange={(e) => setFormState({ ...formState, experience: e.target.value })}
                              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-xs sm:text-sm text-gray-900 focus:ring-2 focus:ring-[#F26522] outline-none bg-white"
                            >
                              <option value="Fresher (0 Years)">Fresher (0 Years)</option>
                              <option value="1-3 Years">1-3 Years</option>
                              <option value="3-5 Years">3-5 Years</option>
                              <option value="5+ Years">5+ Years</option>
                            </select>
                          </>
                        )}
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-[#F26522] hover:bg-[#D4551A] text-white py-3 rounded-lg font-bold text-sm transition-colors shadow-md hover:shadow-lg flex items-center justify-center gap-2 mt-2 disabled:opacity-75"
                    >
                      {isSubmitting ? 'Submitting...' : formButtonText} <ArrowRight size={16} />
                    </button>

                    <p className="text-[11px] text-gray-500 text-center leading-tight">
                      By clicking submit, you agree to receive guidance calls/WhatsApp regarding admission options. No spam guaranteed.
                    </p>
                  </form>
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

          {/* Featured University Partners Logo Section */}
          <div className="pt-2">
            <div className="text-center max-w-3xl mx-auto mb-6">
              <span className="text-xs font-bold uppercase tracking-wider text-[#C87A18] block mb-1">
                Trusted University Partners
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0B1B48] mb-2">
                Our Featured University Partners
              </h3>
              <p className="text-sm sm:text-base text-gray-600">
                Study with recognized universities offering flexible, career-focused online MBA programs designed for working professionals and fresh graduates.
              </p>
            </div>

            {/* University Logo Cards Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 lg:gap-5 mb-6">
              {/* Manipal University Jaipur */}
              <div 
                id="partner-card-muj"
                className="bg-white rounded-xl border border-gray-200 shadow-sm p-3 sm:p-4 flex flex-col items-center justify-center min-h-[105px] sm:min-h-[120px]"
                title="Manipal University Jaipur"
              >
                <img 
                  src={IMAGES.mujLogo} 
                  alt="Manipal University Jaipur" 
                  className="max-h-11 sm:max-h-13 w-auto object-contain"
                  loading="lazy"
                />
              </div>

              {/* Amity University Online */}
              <div 
                id="partner-card-amity"
                className="bg-white rounded-xl border border-gray-200 shadow-sm p-3 sm:p-4 flex flex-col items-center justify-center min-h-[105px] sm:min-h-[120px]"
                title="Amity University Online"
              >
                <img 
                  src={IMAGES.amityOnlineLogo || IMAGES.amityLogo} 
                  alt="Amity University Online" 
                  className="max-h-11 sm:max-h-13 w-auto object-contain"
                  loading="lazy"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = IMAGES.amityLogo;
                  }}
                />
              </div>

              {/* Arka Jain University */}
              <div 
                id="partner-card-arkajain"
                className="bg-white rounded-xl border border-gray-200 shadow-sm p-3 sm:p-4 flex flex-col items-center justify-center min-h-[105px] sm:min-h-[120px]"
                title="Arka Jain University"
              >
                <img 
                  src={IMAGES.arkaJainLogoNew || IMAGES.arkaJainLogo} 
                  alt="Arka Jain University" 
                  className="max-h-10 sm:max-h-12 w-auto object-contain"
                  loading="lazy"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = IMAGES.arkaJainLogo;
                  }}
                />
              </div>

              {/* Lovely Professional University (LPU) */}
              <div 
                id="partner-card-lpu"
                className="bg-white rounded-xl border border-gray-200 shadow-sm p-3 sm:p-4 flex flex-col items-center justify-center min-h-[105px] sm:min-h-[120px]"
                title="Lovely Professional University (LPU)"
              >
                <img 
                  src={IMAGES.lpuLogoNew || IMAGES.lpuLogo} 
                  alt="Lovely Professional University (LPU)" 
                  className="max-h-11 sm:max-h-13 w-auto object-contain"
                  loading="lazy"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = IMAGES.lpuLogo;
                  }}
                />
              </div>

              {/* Sikkim Manipal University (SMU) */}
              <div 
                id="partner-card-smu"
                className="bg-white rounded-xl border border-gray-200 shadow-sm p-3 sm:p-4 flex flex-col items-center justify-center min-h-[105px] sm:min-h-[120px]"
                title="Sikkim Manipal University (SMU)"
              >
                <img 
                  src={IMAGES.smuLogo} 
                  alt="Sikkim Manipal University (SMU)" 
                  className="max-h-11 sm:max-h-13 w-auto object-contain"
                  loading="lazy"
                />
              </div>

              {/* GLA University Online */}
              <div 
                id="partner-card-gla"
                className="bg-white rounded-xl border border-gray-200 shadow-sm p-3 sm:p-4 flex flex-col items-center justify-center min-h-[105px] sm:min-h-[120px]"
                title="GLA University Online"
              >
                <img 
                  src={IMAGES.glaOnlineLogo || IMAGES.glaLogo} 
                  alt="GLA University Online" 
                  className="max-h-11 sm:max-h-13 w-auto object-contain"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Additional Universities & Trust Badges */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 pb-1 border-t border-gray-100">
              <p className="text-xs text-gray-500 font-medium text-center sm:text-left">
                Offering UGC-entitled Online MBA programmes with <span className="font-semibold text-gray-700">Manipal, Amity, Arka Jain, LPU, SMU</span> &amp; 20+ top accredited universities.
              </p>

              {/* Trust Badges */}
              <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs font-semibold text-gray-600">
                <span className="inline-flex items-center gap-1 bg-green-50 text-green-700 px-2.5 py-1 rounded-full border border-green-200">
                  <CheckCircle size={13} /> UGC Entitled Programme
                </span>
                <span className="inline-flex items-center gap-1 bg-blue-50 text-blue-700 px-2.5 py-1 rounded-full border border-blue-200">
                  <CheckCircle size={13} /> NAAC A+ Accredited Partner Universities
                </span>
                <span className="inline-flex items-center gap-1 bg-purple-50 text-purple-700 px-2.5 py-1 rounded-full border border-purple-200">
                  <CheckCircle size={13} /> Placement Assistance
                </span>
                <span className="inline-flex items-center gap-1 bg-orange-50 text-orange-700 px-2.5 py-1 rounded-full border border-orange-200">
                  <CheckCircle size={13} /> Easy EMI
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Key Highlights */}
      <section className="py-14 bg-[#FAFAFA]">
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
        </div>
      </section>

      {/* Section 4: Why Choose an Online MBA */}
      <section className="py-14 bg-white border-t border-gray-200">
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
        </div>
      </section>
    </div>
  );
}
