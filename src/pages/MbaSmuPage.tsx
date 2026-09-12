import React, { useState, useEffect } from 'react';
import { useModal } from '../context/ModalContext';
import { captureLead, validateLeadData } from '../services/leadService';
import { 
  CheckCircle, Download, BookOpen, Users, Award, Headphones, ArrowRight, Check, Plus, Minus, Clock,
  Tv, Wallet, Monitor, Landmark, ShoppingCart, ShoppingBag, Package, Truck, Zap, ShieldCheck, Lock, Sparkles, Play, FileText, Upload, GraduationCap
} from 'lucide-react';
import { OtpVerification } from '../components/OtpVerification';
import { isPhoneVerifiedLocally } from '../services/otpService';

export function MbaSmuPage() {
  const { openModal, isOpen } = useModal();
  const [openSemester, setOpenSemester] = useState<number | null>(1);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState("2d 0h 0m 0s");

  // Roadblock state after 75s (Form with Mobile OTP Verification)
  const [showRoadblock, setShowRoadblock] = useState(false);
  const [roadblockStep, setRoadblockStep] = useState<1 | 'otp' | 2>(1);
  const [isRoadblockPhoneVerified, setIsRoadblockPhoneVerified] = useState(false);
  const [roadblockForm, setRoadblockForm] = useState({ 
    fullName: '', 
    phone: '', 
    email: '', 
    workExperience: 'Fresher (0 years)',
    specialization: 'Marketing Management'
  });
  const [roadblockError, setRoadblockError] = useState('');
  const [isRoadblockSubmitting, setIsRoadblockSubmitting] = useState(false);

  // Career Options Slide indices
  const [profilePage, setProfilePage] = useState(0);
  const [industryPage, setIndustryPage] = useState(0);

  // 10s Closeable Popup Timer
  useEffect(() => {
    const popup10sTimer = setTimeout(() => {
      const hasSubmitted = localStorage.getItem('smu_form_submitted') || localStorage.getItem('formSubmitted');
      const popup10sShown = sessionStorage.getItem('smu_10s_popup_shown');
      if (!hasSubmitted && !popup10sShown && !showRoadblock && !isOpen) {
        sessionStorage.setItem('smu_10s_popup_shown', 'true');
        openModal({
          course_name: 'MBA',
          course_degree: 'Master of Business Administration',
          university: 'Sikkim Manipal University',
          university_code: 'SMU',
          form_trigger: 'smu_auto_popup_10s',
          page_url: window.location.href,
        });
      }
    }, 10000);

    return () => clearTimeout(popup10sTimer);
  }, [openModal, showRoadblock, isOpen]);

  // Independent Exit-Intent and 75% Scroll Triggers
  useEffect(() => {
    // 1. Exit Intent (Scholarship + Coursera offer)
    const triggerExitIntent = () => {
      const hasSubmitted = localStorage.getItem('smu_form_submitted') || localStorage.getItem('formSubmitted');
      const exitShown = sessionStorage.getItem('smu_exit_intent_shown');
      if (hasSubmitted || exitShown || showRoadblock || isOpen) return;

      sessionStorage.setItem('smu_exit_intent_shown', 'true');
      openModal({
        course_name: 'MBA',
        course_degree: 'Master of Business Administration',
        university: 'Sikkim Manipal University',
        university_code: 'SMU',
        form_trigger: 'smu_exit_intent_scholarship',
        page_url: window.location.href,
      });
    };

    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 25) {
        triggerExitIntent();
      }
    };

    const handleMouseOut = (e: MouseEvent) => {
      if (!e.relatedTarget && (e.clientY <= 30 || e.clientY <= 0)) {
        triggerExitIntent();
      }
    };

    // Mobile rapid scroll up trigger
    let lastScrollY = window.scrollY || document.documentElement.scrollTop;
    let maxScrollY = 0;
    const handleMobileScroll = () => {
      const currentScrollY = window.scrollY || document.documentElement.scrollTop;
      if (currentScrollY > maxScrollY) {
        maxScrollY = currentScrollY;
      }
      if (maxScrollY > 400 && lastScrollY - currentScrollY > 150) {
        triggerExitIntent();
      }
      lastScrollY = currentScrollY;
    };

    // 2. 75% Scroll Trigger
    const handleScroll = () => {
      handleMobileScroll();

      const scrollHeight = document.documentElement.scrollHeight;
      const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
      const clientHeight = document.documentElement.clientHeight;
      if (scrollHeight <= clientHeight) return;

      const scrollPercentage = (scrollTop / (scrollHeight - clientHeight)) * 100;
      if (scrollPercentage >= 75) {
        const hasSubmitted = localStorage.getItem('smu_form_submitted') || localStorage.getItem('formSubmitted');
        const scrollShown = sessionStorage.getItem('smu_scroll_75_shown');
        if (!hasSubmitted && !scrollShown && !showRoadblock && !isOpen) {
          sessionStorage.setItem('smu_scroll_75_shown', 'true');
          openModal({
            course_name: 'MBA',
            course_degree: 'Master of Business Administration',
            university: 'Sikkim Manipal University',
            university_code: 'SMU',
            form_trigger: 'smu_scroll_75_popup',
            page_url: window.location.href,
          });
        }
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('mouseout', handleMouseOut);
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('mouseout', handleMouseOut);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [openModal, showRoadblock, isOpen]);

  // 75s Roadblock Popup Timer
  useEffect(() => {
    const roadblockTimer = setTimeout(() => {
      const hasSubmitted = localStorage.getItem('smu_roadblock_submitted');
      if (!hasSubmitted) {
        setShowRoadblock(true);
      }
    }, 75000);

    return () => clearTimeout(roadblockTimer);
  }, []);

  // Timer countdown
  useEffect(() => {
    const storageKey = 'smu_mba_timer_target';
    let targetTime = localStorage.getItem(storageKey);
    
    const setAndSaveNewTarget = () => {
      const newTarget = Date.now() + 2 * 24 * 60 * 60 * 1000;
      localStorage.setItem(storageKey, newTarget.toString());
      return newTarget;
    };

    let targetNum = targetTime ? parseInt(targetTime, 10) : setAndSaveNewTarget();
    
    if (isNaN(targetNum) || targetNum <= Date.now()) {
      targetNum = setAndSaveNewTarget();
    }

    const updateTimer = () => {
      const now = Date.now();
      let diff = targetNum - now;
      
      if (diff <= 0) {
        targetNum = setAndSaveNewTarget();
        diff = targetNum - now;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft(`${days}d ${hours}h ${minutes}m ${seconds}s`);
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleApplyClick = (trigger: string) => {
    openModal({
      course_name: 'MBA',
      course_degree: 'Master of Business Administration',
      university: 'Sikkim Manipal University',
      university_code: 'SMU',
      form_trigger: trigger,
      page_url: window.location.href,
    });
  };

  // Roadblock form handlers
  const handleRoadblockNextStep = async (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateLeadData({
      fullName: roadblockForm.fullName,
      phone: roadblockForm.phone
    });

    if (!validation.valid) {
      setRoadblockError(validation.error || 'Please enter a valid full name and 10-digit mobile number.');
      return;
    }

    setRoadblockError('');

    // If already verified locally, jump straight to Step 2
    if (isPhoneVerifiedLocally(roadblockForm.phone) || isRoadblockPhoneVerified) {
      setIsRoadblockPhoneVerified(true);
      setRoadblockStep(2);
      triggerRoadblockStep1Capture(true);
      return;
    }

    // Otherwise show OTP verification screen
    setRoadblockStep('otp');
  };

  const triggerRoadblockStep1Capture = async (otpConfirmed: boolean) => {
    // Push Step 1 DataLayer Event for Roadblock micro-conversion
    if (typeof window !== 'undefined') {
      (window as any).dataLayer = (window as any).dataLayer || [];
      (window as any).dataLayer.push({
        event: 'form_step1_mba_smu',
        step: 1,
        form_trigger: 'smu_roadblock_step1',
        course: 'MBA',
        university: 'SMU',
        phone_verified: otpConfirmed
      });
    }

    // Partial submission in background
    try {
      await captureLead({
        fullName: roadblockForm.fullName,
        email: '',
        phone: roadblockForm.phone,
        workExperience: '',
        specialization: '',
        courseName: 'MBA',
        courseDegree: 'Master of Business Administration',
        university: 'Sikkim Manipal University',
        universityCode: 'SMU',
        formTrigger: 'smu_roadblock_step1',
        pageUrl: window.location.href,
        isOtpVerified: otpConfirmed,
      });
    } catch (err) {
      console.error("Roadblock Step 1 background notice:", err);
    }
  };

  const handleRoadblockOtpVerified = () => {
    setIsRoadblockPhoneVerified(true);
    setRoadblockStep(2);
    triggerRoadblockStep1Capture(true);
  };

  const handleRoadblockFinalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isRoadblockSubmitting) return;

    const validation = validateLeadData({
      fullName: roadblockForm.fullName,
      phone: roadblockForm.phone,
      email: roadblockForm.email
    });

    if (!validation.valid) {
      setRoadblockError(validation.error || 'Please enter a valid email address.');
      return;
    }

    setIsRoadblockSubmitting(true);
    setRoadblockError('');

    try {
      const response = await captureLead({
        fullName: roadblockForm.fullName,
        email: roadblockForm.email,
        phone: roadblockForm.phone,
        workExperience: roadblockForm.workExperience,
        specialization: roadblockForm.specialization,
        courseName: 'MBA',
        courseDegree: 'Master of Business Administration',
        university: 'Sikkim Manipal University',
        universityCode: 'SMU',
        formTrigger: 'smu_roadblock_popup',
        pageUrl: window.location.href,
        isOtpVerified: isRoadblockPhoneVerified || isPhoneVerifiedLocally(roadblockForm.phone),
      });

      if (response.success) {
        localStorage.setItem('smu_roadblock_submitted', 'true');
        localStorage.setItem('smu_form_submitted', 'true');
        
        if (typeof window !== 'undefined') {
          (window as any).dataLayer = (window as any).dataLayer || [];
          (window as any).dataLayer.push({
            event: 'success_formsubmit_mba_smu',
            form_trigger: 'smu_roadblock_popup',
            course: 'MBA',
            university: 'SMU',
            leadId: response.leadId
          });
        }

        setShowRoadblock(false);
      } else {
        setRoadblockError(response.message || 'Unable to submit your enquiry. Please try again.');
      }
    } catch (err) {
      console.error("Roadblock Final Submit error:", err);
      setRoadblockError('Unable to submit your enquiry. Please try again.');
    } finally {
      setIsRoadblockSubmitting(false);
    }
  };

  const specializations = [
    { name: "Marketing Management", icon: <BookOpen className="text-[#E67E22] mb-3" size={24} /> },
    { name: "Finance Management", icon: <Award className="text-[#E67E22] mb-3" size={24} /> },
    { name: "Human Resource Management", icon: <Users className="text-[#E67E22] mb-3" size={24} /> },
    { name: "Systems Management", icon: <BookOpen className="text-[#E67E22] mb-3" size={24} /> },
    { name: "Operations & Supply Chain", icon: <CheckCircle className="text-[#E67E22] mb-3" size={24} /> },
    { name: "Healthcare Management", icon: <Headphones className="text-[#E67E22] mb-3" size={24} /> },
  ];

  const accreditations = [
    {
      title: "UGC Entitled Online Degree",
      subtitle: "Equivalent to on-campus Degree",
      image: "https://lh3.googleusercontent.com/d/17AXYqdA1KIbpLVyEyXsF42RabA3RxviH",
      badge: "UGC Approved"
    },
    {
      title: "NAAC A+ Accredited Degree",
      subtitle: "Highest standard of academic excellence",
      image: "https://lh3.googleusercontent.com/d/1wMEKjNolYxNnIgBrnyPtC313SUEU8iJI",
      badge: "A+ Grade"
    },
    {
      title: "NIRF Ranking",
      subtitle: "Among India's top 151-200 Universities",
      image: "https://lh3.googleusercontent.com/d/1ziM2vtdhe6Kz2G3A7ofD8k1ShJO8F62Q",
      badge: "Top Tier"
    },
    {
      title: "AICTE Norms Compliant",
      subtitle: "Industry-aligned management curriculum",
      image: "https://lh3.googleusercontent.com/d/13j1lDXXQ3xpgeNz1HtPbGNZEz3irG8iT",
      badge: "Approved"
    }
  ];

  // Job profiles divided into 2 slide sets
  const jobProfiles = [
    [
      "Marketing Management",
      "Supply Chain Management",
      "Wealth Management",
      "Talent Management",
      "Database Administration"
    ],
    [
      "Logistics Management",
      "Market Research",
      "IT Consultancy",
      "Performance Marketing",
      "Portfolio Management"
    ]
  ];

  // Industries divided into 2 slide sets
  const industries = [
    [
      { name: "Advertising", icon: <Tv size={20} className="text-[#E67E22]" /> },
      { name: "Financial Services", icon: <Wallet size={20} className="text-[#E67E22]" /> },
      { name: "Information Technology", icon: <Monitor size={20} className="text-[#E67E22]" /> },
      { name: "BFSI", icon: <Landmark size={20} className="text-[#E67E22]" /> },
      { name: "Retail", icon: <ShoppingCart size={20} className="text-[#E67E22]" /> },
      { name: "FMCG", icon: <ShoppingBag size={20} className="text-[#E67E22]" /> }
    ],
    [
      { name: "FMCG", icon: <ShoppingBag size={20} className="text-[#E67E22]" /> },
      { name: "Supply Chain", icon: <Package size={20} className="text-[#E67E22]" /> },
      { name: "FinTech", icon: <Zap size={20} className="text-[#E67E22]" /> },
      { name: "Logistics & Supply Chain", icon: <Truck size={20} className="text-[#E67E22]" /> }
    ]
  ];

  const curriculum = [
    {
      sem: 1,
      subjects: ["Management Process & Organizational Behavior", "Business Communication", "Statistics for Management", "Financial & Management Accounting", "Managerial Economics"]
    },
    {
      sem: 2,
      subjects: ["Human Resource Management", "Financial Management", "Marketing Management", "Operations Management", "Research Methodology"]
    },
    {
      sem: 3,
      subjects: ["Strategic Management", "Elective 1", "Elective 2", "Elective 3", "Elective 4", "Project"]
    },
    {
      sem: 4,
      subjects: ["Business Analytics", "Elective 5", "Elective 6", "Elective 7", "Elective 8", "Project"]
    }
  ];

  const faqs = [
    {
      q: "Is the SMU Online MBA recognized?",
      a: "Yes, the online MBA program from Sikkim Manipal University is UGC-entitled and the university is recognized by relevant regulatory bodies. Program recognition and applicability are subject to respective university and regulatory guidelines."
    },
    {
      q: "What is the eligibility criteria?",
      a: "Candidates must have a bachelor's degree in any discipline from a recognized university. A valid score in a university entrance test or recognized national level aptitude tests may be required depending on the university's policy."
    },
    {
      q: "Can I pay the fee in installments?",
      a: "Yes, flexible payment options and installment plans, including No Cost EMI options starting at ₹4,500, may be available for eligible students as per university policies."
    },
    {
      q: "Are there live classes?",
      a: "Yes, the program typically includes live interactive sessions, recorded lectures, and digital study materials accessible through a comprehensive Learning Management System."
    }
  ];

  return (
    <div className="bg-[#FAFAFA] min-h-screen">
      {/* Hero Section with Custom Background Image & Increased Tint */}
      <section 
        className="text-white pt-20 pb-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-cover bg-center"
        style={{ backgroundImage: `url('https://lh3.googleusercontent.com/d/1lcuXB6Qfak64gPNJsID84IwuW2PGXeB6')` }}
      >
        {/* Increased dark tint by 20% for optimal text contrast and readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-gray-950/95 via-gray-900/85 to-black/75"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 mb-4 bg-white/10 backdrop-blur-md border border-white/20 px-3.5 py-1.5 rounded-full">
              <span className="w-2 h-2 rounded-full bg-[#E67E22] animate-pulse"></span>
              <span className="text-white font-semibold text-xs tracking-wider uppercase">Admissions Open 2026 Batch</span>
            </div>
            
            <h1 className="text-4xl lg:text-[52px] font-bold leading-tight mb-4 font-serif text-white drop-shadow-md">
              Online MBA Program from <br />
              <span className="text-[#E67E22]">Sikkim Manipal University</span>
            </h1>
            
            <p className="text-base sm:text-lg text-gray-100 mb-6 max-w-2xl leading-relaxed font-normal drop-shadow-sm">
              Build business, management, and leadership skills through flexible online learning designed for students and working professionals.
            </p>

            {/* Key Course Highlights: Duration & Eligibility */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-xl mb-6 bg-white/10 backdrop-blur-md border border-white/20 p-3.5 rounded-xl text-white">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#E67E22]/30 flex items-center justify-center text-[#E67E22] shrink-0 border border-[#E67E22]/40">
                  <Clock size={20} />
                </div>
                <div>
                  <div className="text-[11px] text-gray-300 font-medium uppercase tracking-wider">Duration</div>
                  <div className="text-sm font-bold text-white">24 months</div>
                </div>
              </div>
              <div className="flex items-center gap-3 sm:border-l sm:border-white/20 sm:pl-3">
                <div className="w-9 h-9 rounded-lg bg-[#E67E22]/30 flex items-center justify-center text-[#E67E22] shrink-0 border border-[#E67E22]/40">
                  <GraduationCap size={20} />
                </div>
                <div>
                  <div className="text-[11px] text-gray-300 font-medium uppercase tracking-wider">Eligibility</div>
                  <div className="text-sm font-bold text-white">Min. 50% marks in graduation</div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 mb-6">
              <button 
                onClick={() => handleApplyClick('smu_hero_brochure')}
                className="bg-[#E67E22] hover:bg-[#D35400] text-white px-8 py-3.5 rounded-md font-bold transition-all flex items-center gap-2 shadow-lg hover:shadow-xl cursor-pointer"
              >
                Download Brochure <Download size={18} />
              </button>
              <button 
                onClick={() => handleApplyClick('smu_hero_counseling')}
                className="border-2 border-white text-white hover:bg-white/10 px-8 py-3 rounded-md font-bold transition-all shadow-md cursor-pointer"
              >
                Get Free Counseling
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-4 mt-2">
              <div className="flex items-center gap-2 bg-black/60 border border-white/20 px-4 py-2 rounded-xl backdrop-blur-md">
                <Clock size={16} className="text-[#E67E22]" />
                <span className="text-xs text-gray-200">
                  Applications closing in: <span className="font-mono text-[#E67E22] font-bold">{timeLeft}</span>
                </span>
              </div>
              <div className="flex items-center gap-3 bg-black/60 border border-white/20 px-4 py-2 rounded-xl backdrop-blur-md">
                <div className="w-16 h-2 bg-white/20 rounded-full overflow-hidden">
                  <div className="h-full bg-[#E67E22] rounded-full" style={{ width: '88%' }}></div>
                </div>
                <span className="text-xs font-bold text-white">88% Seats Filled</span>
              </div>
            </div>

            {/* Prominent Limited Offer Section */}
            <div className="mt-8 bg-gradient-to-r from-orange-500/25 to-yellow-500/25 border border-[#E67E22]/50 p-5 rounded-2xl max-w-2xl relative overflow-hidden backdrop-blur-md shadow-xl">
              <div className="absolute top-0 right-0 bg-[#E67E22] text-white text-[9px] font-bold uppercase tracking-wider px-3 py-1 rounded-bl-xl">
                Limited Offer
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#E67E22]/30 rounded-full flex items-center justify-center shrink-0 text-[#E67E22]">
                  <Award size={22} />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm mb-1">
                    Enroll by next week & unlock benefits worth ₹50,000!
                  </h4>
                  <p className="text-xs text-gray-200 leading-relaxed">
                    Get complimentary access to premium skill enhancement courses, professional certifications, and career mentoring sessions with industry leaders.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Accreditation & Recognition Section (Small horizontal scroll cards) */}
      <section className="py-16 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 mb-2 bg-orange-50 border border-orange-200/60 px-3.5 py-1 rounded-full text-xs font-semibold text-[#E67E22]">
              <ShieldCheck size={14} /> Official Recognition & Trust
            </div>
            <h2 className="text-3xl font-bold text-[#111827] font-serif">Accreditation & Recognition</h2>
            <p className="text-gray-600 text-sm mt-2 max-w-2xl mx-auto">
              Sikkim Manipal University online degrees are globally recognized, UGC-entitled, and hold top institutional accreditations.
            </p>
          </div>

          {/* Compact Horizontal Scroll Cards */}
          <div className="flex overflow-x-auto snap-x gap-4 max-w-full pb-4 pt-2 scrollbar-none -mx-4 px-4 sm:mx-0 sm:px-0">
            {accreditations.map((item, idx) => (
              <div 
                key={idx} 
                className="w-[260px] sm:w-[280px] shrink-0 snap-start bg-[#FAFAFA] border border-gray-200/80 rounded-2xl p-5 hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full mb-4 bg-white rounded-xl overflow-hidden p-3 border border-gray-100 flex items-center justify-center shadow-inner">
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=400";
                      }}
                    />
                    <span className="absolute top-2 right-2 bg-[#E67E22] text-white text-[8px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="font-bold text-gray-900 text-sm mb-1 leading-snug">{item.title}</h3>
                  <p className="text-xs text-gray-600 leading-relaxed mb-3">{item.subtitle}</p>
                </div>

                <div className="pt-3 border-t border-gray-200/60 flex items-center justify-between text-xs text-[#E67E22] font-semibold">
                  <span>Verified</span>
                  <CheckCircle size={15} />
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <button 
              onClick={() => handleApplyClick('smu_accreditation_section')}
              className="bg-[#E67E22] hover:bg-[#D35400] text-white px-8 py-3.5 rounded-xl font-bold transition-all inline-flex items-center gap-2 shadow-lg shadow-orange-500/20 cursor-pointer text-sm"
            >
              Verify Accreditation & Get Admission Details <ArrowRight size={16} />
            </button>
            <p className="text-[11px] text-gray-500 font-medium mt-2">
              ⚡ Download official recognition certificates and prospectus instantly
            </p>
          </div>
        </div>
      </section>

      {/* Program Specializations */}
      <section className="py-16 bg-[#FAFAFA] border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-[#111827] mb-3 font-serif">Program Specializations</h2>
          <p className="text-gray-600 text-sm mb-10 max-w-2xl mx-auto">
            Choose from industry-aligned electives designed for the modern workplace.
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 max-w-6xl mx-auto text-center">
            {specializations.map((spec, i) => (
              <div 
                key={i} 
                className="bg-white border border-gray-200/80 rounded-xl p-5 flex flex-col items-center justify-center hover:shadow-md transition-all hover:border-orange-300 group cursor-pointer" 
                onClick={() => handleApplyClick('smu_specialization_' + i)}
              >
                {spec.icon}
                <h3 className="font-semibold text-gray-900 text-xs mb-3 min-h-[36px] flex items-center justify-center leading-snug">{spec.name}</h3>
                <span className="text-[11px] text-[#E67E22] font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">Details <ArrowRight size={12} /></span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Curriculum / Syllabus Section (Positioned immediately after Specialization) */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-[#E67E22] text-xs font-bold tracking-wider uppercase bg-orange-50 px-3 py-1 rounded-full border border-orange-200">2-Year Structured Learning</span>
            <h2 className="text-3xl font-bold text-[#111827] mt-3 font-serif">Detailed Program Curriculum</h2>
            <p className="text-gray-600 text-sm mt-1">Explore semester-wise course topics, practical case studies, and electives.</p>
          </div>
          
          <div className="space-y-4 mb-10">
            {curriculum.map((sem) => (
              <div key={sem.sem} className="bg-[#FAFAFA] border border-gray-200 rounded-xl overflow-hidden shadow-sm transition-all hover:border-gray-300">
                <button
                  className="w-full flex items-center justify-between p-5 text-left focus:outline-none hover:bg-gray-100/60 transition-colors"
                  onClick={() => setOpenSemester(openSemester === sem.sem ? null : sem.sem)}
                >
                  <div className="flex items-center gap-4">
                    <span className="w-8 h-8 rounded-full bg-[#111827] text-white flex items-center justify-center font-bold text-xs">{sem.sem}</span>
                    <div>
                      <span className="font-bold text-base text-[#111827] block">Semester {sem.sem}</span>
                      <span className="text-xs text-gray-500">{sem.subjects.length} Core & Elective Subjects</span>
                    </div>
                  </div>
                  {openSemester === sem.sem ? (
                    <Minus className="text-[#E67E22]" size={20} />
                  ) : (
                    <Plus className="text-gray-400" size={20} />
                  )}
                </button>
                {openSemester === sem.sem && (
                  <div className="p-5 pt-2 border-t border-gray-200/80 bg-white">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
                      {sem.subjects.map((sub, i) => (
                        <div key={i} className="flex items-center gap-2.5 bg-gray-50 p-2.5 rounded-lg border border-gray-100">
                          <CheckCircle className="text-[#E67E22] shrink-0" size={15} />
                          <span className="text-xs text-gray-800 font-medium">{sub}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
          
          <div className="text-center">
            <button 
              onClick={() => handleApplyClick('smu_syllabus')}
              className="bg-[#E67E22] hover:bg-[#D35400] text-white px-8 py-3.5 rounded-xl font-bold transition-all shadow-md inline-flex items-center gap-2 cursor-pointer text-sm hover:shadow-lg"
            >
              <Download size={18} /> Download Detailed Syllabus PDF
            </button>
            <p className="text-[11px] text-gray-500 font-medium mt-2">
              📥 Instant PDF download • Updated 2026 Industry-aligned curriculum • 0% spam guaranteed
            </p>
          </div>
        </div>
      </section>

      {/* Potential Career Options Section - Mobile Enhanced Responsive Design */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div>
              <span className="text-[#E67E22] text-xs font-bold tracking-wider uppercase bg-orange-50 px-3 py-1 rounded-full border border-orange-200/60">Career Outcomes</span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#111827] mt-2 font-serif">Potential Career Options</h2>
              <p className="text-gray-600 text-xs sm:text-sm mt-1">Discover in-demand job roles and key hiring industries for SMU MBA graduates.</p>
            </div>

            <button 
              onClick={() => handleApplyClick('smu_career_options_cta')}
              className="bg-[#111827] hover:bg-gray-900 text-white px-5 py-2.5 rounded-xl font-bold text-xs transition-all shadow-md inline-flex items-center gap-2 cursor-pointer w-fit"
            >
              Explore Placement Support <ArrowRight size={14} />
            </button>
          </div>

          {/* Job Profiles - All 10 In-Demand Roles in Strict 2-Column (2x2) Grid */}
          <div className="mb-8 bg-[#FAFAFA] p-4 sm:p-7 rounded-2xl border border-gray-200/80">
            <h3 className="text-sm sm:text-base font-bold text-gray-900 mb-4 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#E67E22]"></span> In-Demand Job Roles
            </h3>
            
            <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
              {[
                { title: "Marketing Manager", subtitle: "Brand & Growth Strategy" },
                { title: "Supply Chain Manager", subtitle: "Logistics & Operations" },
                { title: "Wealth Manager", subtitle: "Finance & Portfolio Lead" },
                { title: "Talent Acquisition Lead", subtitle: "HR & People Ops" },
                { title: "Database Administrator", subtitle: "IT & Data Infrastructure" },
                { title: "Logistics Manager", subtitle: "Supply Chain & Transport" },
                { title: "Market Research Analyst", subtitle: "Consumer Intelligence" },
                { title: "IT Consultant", subtitle: "Enterprise Systems Strategy" },
                { title: "Performance Marketing Lead", subtitle: "Digital Acquisition & Growth" },
                { title: "Portfolio Manager", subtitle: "Asset & Equity Investments" }
              ].map((profile, i) => (
                <div 
                  key={i} 
                  className="bg-white text-gray-900 p-2.5 sm:p-4 rounded-xl flex items-center gap-2.5 sm:gap-3 border border-gray-200/80 shadow-sm hover:border-orange-300 hover:shadow-md transition-all"
                >
                  <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-lg bg-[#E67E22]/15 text-[#E67E22] flex items-center justify-center shrink-0 border border-[#E67E22]/30">
                    <Check size={14} strokeWidth={3} className="sm:w-4 sm:h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[11px] sm:text-sm font-bold text-gray-900 truncate leading-snug">{profile.title}</div>
                    <div className="text-[9px] sm:text-xs text-gray-500 font-medium truncate">{profile.subtitle}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Top Hiring Industries Grid */}
          <div className="bg-[#FAFAFA] p-5 sm:p-7 rounded-2xl border border-gray-200/80">
            <h3 className="text-sm sm:text-base font-bold text-gray-900 mb-4 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#E67E22]"></span> Top Hiring Sectors
            </h3>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {[
                { name: "Advertising", icon: <Tv size={18} className="text-[#E67E22]" /> },
                { name: "Financial Services", icon: <Wallet size={18} className="text-[#E67E22]" /> },
                { name: "IT & Tech", icon: <Monitor size={18} className="text-[#E67E22]" /> },
                { name: "BFSI", icon: <Landmark size={18} className="text-[#E67E22]" /> },
                { name: "Retail & E-commerce", icon: <ShoppingCart size={18} className="text-[#E67E22]" /> },
                { name: "FMCG", icon: <ShoppingBag size={18} className="text-[#E67E22]" /> },
                { name: "Supply Chain", icon: <Package size={18} className="text-[#E67E22]" /> },
                { name: "FinTech", icon: <Zap size={18} className="text-[#E67E22]" /> },
                { name: "Logistics", icon: <Truck size={18} className="text-[#E67E22]" /> },
                { name: "Healthcare", icon: <Headphones size={18} className="text-[#E67E22]" /> }
              ].map((ind, i) => (
                <div 
                  key={i} 
                  className="bg-white text-gray-900 p-3.5 rounded-xl flex items-center gap-3 border border-gray-200/80 shadow-sm hover:border-orange-300 hover:shadow-md transition-all"
                >
                  <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center shrink-0 border border-orange-100">
                    {ind.icon}
                  </div>
                  <span className="text-xs font-semibold text-gray-800 leading-snug">{ind.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* High converting career CTA */}
          <div className="mt-8 text-center bg-gradient-to-r from-orange-50 via-white to-orange-50 border border-orange-200/80 p-6 sm:p-8 rounded-2xl">
            <h4 className="text-lg sm:text-xl font-bold text-gray-900 mb-1.5 font-serif">Want personalized career & salary insight?</h4>
            <p className="text-xs text-gray-600 mb-5 max-w-xl mx-auto">Get connected with academic counselors to evaluate your experience and explore career progression tracks.</p>
            
            <button 
              onClick={() => handleApplyClick('smu_career_guidance')}
              className="bg-[#E67E22] hover:bg-[#D35400] text-white px-7 py-3 rounded-xl font-bold text-xs sm:text-sm transition-all shadow-lg inline-flex items-center gap-2 cursor-pointer"
            >
              Get Free 1-on-1 Career Mapping <ArrowRight size={16} />
            </button>
            <p className="text-[11px] text-gray-500 font-medium mt-2">
              ⚡ Free 1-on-1 session with industry mentors • 100% placement support details included
            </p>
          </div>
        </div>
      </section>

      {/* Why consider Manipal Online MBA */}
      <section className="py-16 bg-[#FAFAFA] border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-14">
            <div className="lg:w-1/2">
              <span className="text-[#E67E22] text-xs font-bold tracking-wider uppercase bg-orange-50 px-3 py-1 rounded-full border border-orange-200/60 mb-3 inline-block">Key Advantages</span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#111827] mb-6 font-serif">Why consider Manipal Online MBA</h2>
              
              <div className="space-y-5 mb-8">
                {/* Point 1 */}
                <div className="flex gap-3.5">
                  <div className="w-10 h-10 bg-orange-100/80 rounded-xl flex items-center justify-center shrink-0 border border-orange-200/60">
                    <Tv className="text-[#E67E22]" size={20} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-gray-900 mb-0.5">Industry webinars & simulations</h3>
                    <p className="text-xs text-gray-600 leading-relaxed">Attend webinars by industry experts to gain industry-specific knowledge.</p>
                  </div>
                </div>

                {/* Point 2 */}
                <div className="flex gap-3.5">
                  <div className="w-10 h-10 bg-orange-100/80 rounded-xl flex items-center justify-center shrink-0 border border-orange-200/60">
                    <Award className="text-[#E67E22]" size={20} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-gray-900 mb-0.5">Scholarships up to 30%</h3>
                    <p className="text-xs text-gray-600 leading-relaxed">Avail scholarship benefits under merit, defense, Divyang, alumni, and other categories.</p>
                  </div>
                </div>

                {/* Point 3 */}
                <div className="flex gap-3.5">
                  <div className="w-10 h-10 bg-orange-100/80 rounded-xl flex items-center justify-center shrink-0 border border-orange-200/60">
                    <Users className="text-[#E67E22]" size={20} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-gray-900 mb-0.5">Prestigious Manipal alumni status</h3>
                    <p className="text-xs text-gray-600 leading-relaxed">Benefit from 70+ years of Manipal legacy and become a member of a reputed 1,75,000+ member alumni network.</p>
                  </div>
                </div>

                {/* Point 4 */}
                <div className="flex gap-3.5">
                  <div className="w-10 h-10 bg-orange-100/80 rounded-xl flex items-center justify-center shrink-0 border border-orange-200/60">
                    <CheckCircle className="text-[#E67E22]" size={20} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-gray-900 mb-0.5">100% placement support</h3>
                    <p className="text-xs text-gray-600 leading-relaxed">Get comprehensive career guidance, resume building, mock interviews, and access to top hiring partners.</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Certificate visible on ALL screen sizes */}
            <div className="w-full lg:w-1/2 flex items-center justify-center">
              <div className="relative w-full max-w-[460px] bg-white p-4 sm:p-5 rounded-2xl shadow-xl border border-gray-200">
                <div className="text-center mb-3">
                  <span className="text-[10px] font-bold text-[#E67E22] tracking-wider uppercase bg-orange-50 px-2.5 py-0.5 rounded-full border border-orange-200">Official Degree Preview</span>
                  <h4 className="text-sm font-bold text-gray-900 mt-1">Sikkim Manipal University</h4>
                  <p className="text-[10px] text-gray-500">Master of Business Administration (MBA)</p>
                </div>

                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-gray-50 border border-gray-200 shadow-inner p-2 flex items-center justify-center">
                  <img 
                    src="https://www.onlinemanipal.com/wp-content/uploads/2024/07/SMU1.png" 
                    alt="SMU Certificate Sample" 
                    className="max-h-full max-w-full object-contain rounded-md"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = "https://images.unsplash.com/photo-1589330694653-efa64778e7f1?auto=format&fit=crop&q=80&w=800";
                    }}
                  />
                </div>

                <div className="flex justify-between items-center px-2 pt-3 mt-2 text-[10px] text-gray-500 border-t border-gray-100 font-medium">
                  <span>UGC-Entitled Degree</span>
                  <span className="text-[#E67E22] font-bold">NAAC A+ Accredited</span>
                </div>

                {/* Relevant CTA after certificate preview */}
                <div className="mt-4 pt-3 border-t border-gray-100 text-center">
                  <button 
                    onClick={() => handleApplyClick('smu_certificate_download')}
                    className="w-full bg-[#E67E22] hover:bg-[#D35400] text-white px-5 py-3 rounded-xl font-bold text-xs sm:text-sm transition-colors shadow-md flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Download size={16} /> Download Sample Degree & Prospectus
                  </button>
                  <p className="text-[10px] text-gray-400 mt-1.5 font-medium">
                    🔒 Official UGC-Entitled Degree issued directly by SMU
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fees Section */}
      <section className="py-20 bg-[#1F2937] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-3 font-serif">Flexible Fee & Scholarship Options</h2>
          <p className="text-gray-300 text-sm mb-12 max-w-3xl mx-auto leading-relaxed">
            Sikkim Manipal University provides accessible higher education with flexible payment facilities and exclusive category scholarships.
          </p>
          
          <div className="max-w-2xl mx-auto bg-white rounded-2xl overflow-hidden text-left relative shadow-2xl">
            <div className="bg-green-600 text-white text-[10px] font-bold uppercase tracking-wider px-4 py-1.5 absolute top-0 right-0 rounded-bl-lg flex items-center gap-1">
              <Sparkles size={12} /> Fee Support Available
            </div>
            
            <div className="p-8 sm:p-10 pt-12">
              {/* Prominent EMI details without /Month */}
              <div className="text-center mb-8 bg-orange-50 border border-orange-200/80 rounded-2xl p-6">
                <span className="text-xs font-bold uppercase tracking-wider text-orange-600 mb-1 block">Easy Installment Plan</span>
                <div className="text-3xl sm:text-4xl font-black text-[#E67E22] my-2">
                  EMI starting at ₹4,500
                </div>
                <p className="text-xs text-gray-600 font-medium">Flexible duration options with zero hassle digital processing</p>
              </div>
              
              {/* Scholarship details */}
              <div className="mb-8 p-5 bg-gray-50 border border-gray-200/80 rounded-xl">
                <h4 className="font-bold text-gray-900 text-sm mb-2 flex items-center gap-2">
                  <Award size={18} className="text-[#E67E22]" /> Exclusive Category Scholarships
                </h4>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Exclusive scholarships designed for defense personnel, differently-abled people, alumni of SMU, and learners from Sikkim & other Northeast regions of India.
                </p>
              </div>
              
              <button 
                onClick={() => handleApplyClick('smu_fee_details')}
                className="w-full bg-[#E67E22] hover:bg-[#D35400] text-white py-4 rounded-xl font-bold text-base sm:text-lg transition-colors shadow-lg flex items-center justify-center gap-2 cursor-pointer"
              >
                Get Complete Fee Details <ArrowRight size={18} />
              </button>
              
              <p className="text-[11px] text-gray-500 font-medium text-center mt-4">
                ⚡ Instant approval in 2 mins • 0% Interest EMI options available • Zero hidden charges
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Compact Admission Process Section (Pushed towards the end, after Fees) */}
      <section className="py-12 sm:py-16 bg-[#111827] text-white relative overflow-hidden">
        {/* Background decorative campus pattern */}
        <div className="absolute inset-0 opacity-10 bg-cover bg-center pointer-events-none" style={{ backgroundImage: `url('https://lh3.googleusercontent.com/d/1lcuXB6Qfak64gPNJsID84IwuW2PGXeB6')` }}></div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#111827] via-transparent to-[#111827]"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-1.5 bg-[#E67E22]/20 border border-[#E67E22]/40 text-[#E67E22] px-3 py-1 rounded-full text-[11px] font-bold mb-2">
              <GraduationCap size={13} /> Simplified 4-Step Process
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold font-serif text-white">Admission Process</h2>
            <p className="text-xs text-gray-400 mt-1 max-w-lg mx-auto">100% online application and verification in 4 simple steps.</p>
          </div>

          {/* Compact Connected Step Cards Grid for Mobile & Desktop */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 relative">
            {[
              {
                num: 1,
                title: "Application",
                desc: "Fill in basic, education & work details to register.",
                icon: <FileText className="text-[#E67E22]" size={18} />
              },
              {
                num: 2,
                title: "Fee Payment",
                desc: "Pay semester fee using zero-interest EMI options.",
                icon: <Wallet className="text-[#E67E22]" size={18} />
              },
              {
                num: 3,
                title: "Document Upload",
                desc: "Upload educational docs & photo ID proof.",
                icon: <Upload className="text-[#E67E22]" size={18} />
              },
              {
                num: 4,
                title: "Approval",
                desc: "University verifies documents & confirms seat.",
                icon: <CheckCircle className="text-[#E67E22]" size={18} />
              }
            ].map((step, idx) => (
              <div 
                key={idx} 
                className="bg-gray-900/90 backdrop-blur-md border border-gray-800 rounded-xl p-3.5 sm:p-4 relative flex flex-col justify-between hover:border-orange-500/50 transition-all"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-7 h-7 rounded-full bg-white text-gray-900 flex items-center justify-center font-bold text-xs shadow-md">
                      {step.num}
                    </div>
                    <div className="w-7 h-7 rounded-full bg-gray-800 flex items-center justify-center border border-gray-700">
                      {step.icon}
                    </div>
                  </div>

                  <h3 className="text-sm font-bold text-white mb-1 font-serif">{step.title}</h3>
                  <p className="text-[11px] text-gray-400 leading-snug">{step.desc}</p>
                </div>

                <div className="mt-3 pt-2 border-t border-gray-800 flex items-center justify-between text-[10px] text-gray-500 font-medium">
                  <span>Step {step.num} of 4</span>
                  <span className="text-[#E67E22] font-semibold">100% Online</span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <button 
              onClick={() => handleApplyClick('smu_admission_process_start')}
              className="bg-[#E67E22] hover:bg-[#D35400] text-white px-7 py-3 rounded-xl font-bold transition-all inline-flex items-center gap-2 shadow-lg shadow-orange-500/20 cursor-pointer text-xs sm:text-sm"
            >
              Start Admission Process Now <ArrowRight size={16} />
            </button>
            <p className="text-[11px] text-gray-400 font-medium mt-1.5">
              ⚡ Takes less than 5 minutes to submit details online
            </p>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-8 sm:py-16 bg-white border-t border-gray-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-center text-[#111827] mb-6 sm:mb-10 font-serif">Frequently Asked Questions</h2>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="border-b border-gray-200 last:border-0 pb-3">
                <button
                  className="w-full flex items-center justify-between py-3 text-left focus:outline-none"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span className="font-semibold text-sm sm:text-base text-[#111827] flex gap-2.5">
                    <span className="text-[#E67E22]">?</span> {faq.q}
                  </span>
                  {openFaq === i ? (
                    <Minus className="text-gray-400 shrink-0 ml-3" size={18} />
                  ) : (
                    <Plus className="text-gray-400 shrink-0 ml-3" size={18} />
                  )}
                </button>
                {openFaq === i && (
                  <div className="pl-5 pr-3 pb-3 text-xs sm:text-sm text-gray-600 leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Roadblock CTA Modal (Triggers after 75s, 2-Step Form, Unclosable until submitted) */}
      {showRoadblock && (
        <div className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 sm:p-8 shadow-2xl relative border border-orange-100 my-auto animate-in fade-in zoom-in-95 duration-300">
            {/* Header Badge */}
            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-[#E67E22] mb-3 bg-orange-50 px-3 py-1 rounded-full w-fit border border-orange-200">
              <Lock size={12} /> {roadblockStep === 'otp' ? 'Step 1.5 of 2 • Mobile Verification' : `Step ${roadblockStep} of 2 • Admission Desk`}
            </div>

            <h3 className="text-2xl font-bold text-gray-900 mb-2 font-serif">
              Unlock Complete SMU MBA Details
            </h3>
            <p className="text-xs text-gray-600 leading-relaxed mb-6">
              Fill out the form below to verify your enquiry, download syllabus, fee structure, and check scholarship eligibility.
            </p>

            {roadblockError && (
              <div className="mb-4 bg-red-50 text-red-600 text-xs p-3 rounded-lg border border-red-200 font-medium">
                {roadblockError}
              </div>
            )}

            {roadblockStep === 1 && (
              <form onSubmit={handleRoadblockNextStep} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Full Name *</label>
                  <input 
                    type="text"
                    required
                    placeholder="First & Last Name"
                    value={roadblockForm.fullName}
                    onChange={(e) => setRoadblockForm({ ...roadblockForm, fullName: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#E67E22]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Mobile Number *</label>
                  <div className="flex">
                    <div className="bg-gray-100 border border-gray-300 border-r-0 rounded-l-lg px-3.5 py-3 text-gray-600 text-sm flex items-center font-medium">+91</div>
                    <input 
                      type="tel"
                      required
                      maxLength={10}
                      placeholder="10-digit phone number"
                      value={roadblockForm.phone}
                      onChange={(e) => {
                        setRoadblockForm({ ...roadblockForm, phone: e.target.value.replace(/\D/g, '') });
                        setIsRoadblockPhoneVerified(false);
                      }}
                      className="flex-1 px-4 py-3 border border-gray-300 rounded-r-lg text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#E67E22]"
                    />
                  </div>
                </div>

                <button 
                  type="submit"
                  className="w-full bg-[#E67E22] hover:bg-[#D35400] text-white py-3.5 rounded-xl font-bold text-sm transition-colors shadow-lg flex items-center justify-center gap-2 cursor-pointer mt-2"
                >
                  <Lock size={14} />
                  Verify Mobile & Continue →
                </button>

                <p className="text-[10px] text-gray-400 text-center leading-tight pt-1">
                  🔒 100% Secure & Confidential • Official Counselor Support
                </p>
              </form>
            )}

            {roadblockStep === 'otp' && (
              <OtpVerification
                phone={roadblockForm.phone}
                onVerified={handleRoadblockOtpVerified}
                onEditPhone={() => setRoadblockStep(1)}
                accentColor="#E67E22"
                buttonText="Verify & Unlock Details →"
                subTitle="Enter the 4-digit code sent to your mobile number to unlock SMU MBA details"
              />
            )}

            {roadblockStep === 2 && (
              <form onSubmit={handleRoadblockFinalSubmit} className="space-y-4">
                {/* Verified Mobile Pill */}
                <div className="bg-emerald-50 border border-emerald-200/80 rounded-xl px-3.5 py-2.5 flex items-center justify-between text-xs text-emerald-800">
                  <div className="flex items-center gap-2 font-medium">
                    <CheckCircle size={15} className="text-emerald-600 shrink-0" />
                    <span>Mobile Verified: <strong className="font-bold text-gray-900">+91 {roadblockForm.phone}</strong></span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setRoadblockStep(1)}
                    className="text-[11px] text-gray-500 hover:text-gray-900 font-semibold underline underline-offset-2 cursor-pointer"
                  >
                    Change
                  </button>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Email Address *</label>
                  <input 
                    type="email"
                    required
                    placeholder="name@example.com"
                    value={roadblockForm.email}
                    onChange={(e) => setRoadblockForm({ ...roadblockForm, email: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#E67E22]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Work Experience *</label>
                  <select 
                    value={roadblockForm.workExperience}
                    onChange={(e) => setRoadblockForm({ ...roadblockForm, workExperience: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#E67E22] bg-white"
                  >
                    <option value="Fresher (0 years)">Fresher (0 years)</option>
                    <option value="Less than 1 year">Less than 1 year</option>
                    <option value="1–2 years">1–2 years</option>
                    <option value="2–5 years">2–5 years</option>
                    <option value="5–10 years">5–10 years</option>
                    <option value="10+ years">10+ years</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Preferred Specialization *</label>
                  <select 
                    value={roadblockForm.specialization}
                    onChange={(e) => setRoadblockForm({ ...roadblockForm, specialization: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#E67E22] bg-white"
                  >
                    {specializations.map(s => (
                      <option key={s.name} value={s.name}>{s.name}</option>
                    ))}
                  </select>
                </div>

                <div className="flex gap-3 pt-2">
                  <button 
                    type="button"
                    onClick={() => setRoadblockStep(1)}
                    className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3.5 rounded-xl text-xs transition-colors"
                  >
                    ← Back
                  </button>
                  <button 
                    type="submit"
                    disabled={isRoadblockSubmitting}
                    className="flex-[2] bg-[#E67E22] hover:bg-[#D35400] text-white py-3.5 rounded-xl font-bold text-sm transition-colors shadow-lg flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
                  >
                    {isRoadblockSubmitting ? 'Submitting...' : 'Submit & Continue →'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
