import React, { useState, useEffect } from 'react';
import { useModal } from '../context/ModalContext';
import { captureLead, validateLeadData } from '../services/leadService';
import { CheckCircle, CheckCircle2, Download, FileText, Briefcase, GraduationCap, ChevronDown, ChevronUp, Clock, Lock, ArrowRight } from 'lucide-react';
import { IMAGES } from '../data/images';
import { OtpVerification } from '../components/OtpVerification';
import { trackConversion } from '../utils/conversionTracking';

export function MbaMujPage() {
  const { openModal, isOpen } = useModal();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [timeLeft, setTimeLeft] = useState("2d 0h 0m 0s");

  // Roadblock state after 75s (3-Step Form with OTP)
  const [showRoadblock, setShowRoadblock] = useState(false);
  const [roadblockStep, setRoadblockStep] = useState(1);
  const [roadblockVerificationToken, setRoadblockVerificationToken] = useState('');
  const [roadblockForm, setRoadblockForm] = useState({ 
    fullName: '', 
    phone: '', 
    email: '', 
    workExperience: 'Fresher (0 years)',
    specialization: 'Finance'
  });
  const [roadblockError, setRoadblockError] = useState('');
  const [isRoadblockSubmitting, setIsRoadblockSubmitting] = useState(false);

  // 10s Closeable Popup Timer (Desktop only)
  useEffect(() => {
    if (typeof window !== 'undefined' && window.innerWidth < 768) return;

    const popup10sTimer = setTimeout(() => {
      const hasSubmitted = localStorage.getItem('muj_form_submitted') || localStorage.getItem('formSubmitted');
      const popup10sShown = sessionStorage.getItem('muj_10s_popup_shown');
      if (!hasSubmitted && !popup10sShown && !showRoadblock && !isOpen) {
        sessionStorage.setItem('muj_10s_popup_shown', 'true');
        openModal({
          course_name: 'MBA',
          course_degree: 'Master of Business Administration',
          university: 'Manipal University Jaipur',
          university_code: 'MUJ',
          form_trigger: 'muj_auto_popup_10s',
          page_url: window.location.href,
        });
      }
    }, 10000);

    return () => clearTimeout(popup10sTimer);
  }, [openModal, showRoadblock, isOpen]);

  // Independent Exit-Intent and 75% Scroll Triggers (Desktop only)
  useEffect(() => {
    if (typeof window !== 'undefined' && window.innerWidth < 768) return;

    // 1. Exit Intent (Scholarship + Coursera offer)
    const triggerExitIntent = () => {
      const hasSubmitted = localStorage.getItem('muj_form_submitted') || localStorage.getItem('formSubmitted');
      const exitShown = sessionStorage.getItem('muj_exit_intent_shown');
      if (hasSubmitted || exitShown || showRoadblock || isOpen) return;

      sessionStorage.setItem('muj_exit_intent_shown', 'true');
      openModal({
        course_name: 'MBA',
        course_degree: 'Master of Business Administration',
        university: 'Manipal University Jaipur',
        university_code: 'MUJ',
        form_trigger: 'muj_exit_intent_scholarship',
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
      requestAnimationFrame(() => {
        handleMobileScroll();

        const scrollHeight = document.documentElement.scrollHeight;
        const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
        const clientHeight = document.documentElement.clientHeight;
        if (scrollHeight <= clientHeight) return;

        const scrollPercentage = (scrollTop / (scrollHeight - clientHeight)) * 100;
        if (scrollPercentage >= 75) {
          const hasSubmitted = localStorage.getItem('muj_form_submitted') || localStorage.getItem('formSubmitted');
          const scrollShown = sessionStorage.getItem('muj_scroll_75_shown');
          if (!hasSubmitted && !scrollShown && !showRoadblock && !isOpen) {
            sessionStorage.setItem('muj_scroll_75_shown', 'true');
            openModal({
              course_name: 'MBA',
              course_degree: 'Master of Business Administration',
              university: 'Manipal University Jaipur',
              university_code: 'MUJ',
              form_trigger: 'muj_scroll_75_popup',
              page_url: window.location.href,
            });
          }
        }
      });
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

  // 75s Roadblock Timer (Desktop only)
  useEffect(() => {
    if (typeof window !== 'undefined' && window.innerWidth < 768) return;

    const roadblockTimer = setTimeout(() => {
      const hasSubmitted = localStorage.getItem('muj_roadblock_submitted');
      if (!hasSubmitted) {
        setShowRoadblock(true);
      }
    }, 75000);

    return () => clearTimeout(roadblockTimer);
  }, []);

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
    setRoadblockStep(2);

    // Push Step 1 DataLayer Event for Roadblock micro-conversion
    if (typeof window !== 'undefined') {
      (window as any).dataLayer = (window as any).dataLayer || [];
      (window as any).dataLayer.push({
        event: 'form_step1_mba_muj',
        step: 1,
        form_trigger: 'muj_roadblock_step1',
        course: 'MBA',
        university: 'MUJ'
      });
    }

    // Capture Step 1 in background so lead appears in the sheet immediately
    try {
      captureLead({
        fullName: roadblockForm.fullName,
        email: '',
        phone: roadblockForm.phone,
        workExperience: '',
        specialization: '',
        courseName: 'MBA',
        courseDegree: 'Master of Business Administration',
        university: 'Manipal University Jaipur',
        universityCode: 'MUJ',
        formTrigger: 'muj_roadblock_step1',
        pageUrl: window.location.href,
        otpVerified: 'No'
      }).catch(err => {
        console.warn("MUJ Roadblock Step 1 background notice:", err);
      });
    } catch (err) {
      console.warn("MUJ Roadblock Step 1 background dispatch error:", err);
    }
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

    if (!roadblockVerificationToken) {
      setRoadblockError('Mobile number verification required. Please verify OTP.');
      setRoadblockStep(2);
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
        university: 'Manipal University Jaipur',
        universityCode: 'MUJ',
        formTrigger: 'muj_roadblock_popup',
        pageUrl: window.location.href,
        verificationToken: roadblockVerificationToken,
        otpVerified: 'Yes'
      });

      if (response.success) {
        localStorage.setItem('muj_roadblock_submitted', 'true');
        localStorage.setItem('muj_form_submitted', 'true');
        
        if (typeof window !== 'undefined') {
          (window as any).dataLayer = (window as any).dataLayer || [];
          (window as any).dataLayer.push({
            event: 'success_formsubmit_mba_muj',
            form_trigger: 'muj_roadblock_popup',
            course: 'MBA',
            university: 'MUJ',
            leadId: response.leadId
          });
          trackConversion('form_submit', {
            form_trigger: 'muj_roadblock_popup',
            course: 'MBA',
            university: 'MUJ',
            email: roadblockForm.email,
            phone: roadblockForm.phone,
            leadId: response.leadId
          });
        }

        setShowRoadblock(false);
      } else {
        setRoadblockError(response.message || 'Unable to submit your enquiry. Please try again.');
      }
    } catch (err) {
      console.error("MUJ Roadblock Final Submit error:", err);
      setRoadblockError('Unable to submit your enquiry. Please try again.');
    } finally {
      setIsRoadblockSubmitting(false);
    }
  };

  useEffect(() => {
    const storageKey = 'muj_mba_timer_target';
    let targetTime = localStorage.getItem(storageKey);
    
    const setAndSaveNewTarget = () => {
      const newTarget = Date.now() + 2 * 24 * 60 * 60 * 1000; // 2 days from now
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
      university: 'Manipal University Jaipur',
      university_code: 'MUJ',
      form_trigger: trigger,
      page_url: window.location.href,
    });
  };

  const specializations = [
    "Finance", "Marketing", "Human Resource Management", "Analytics & Data Science",
    "IT & FinTech", "Operations Management", "International Business", "Information System Management",
    "Project Management", "Banking, Financial Services & Insurance", "Digital Marketing", "Retail Management",
    "Supply Chain Management"
  ];

  const faqs = [
    {
      q: "Is the Online MBA from Manipal University Jaipur recognized?",
      a: "The Online MBA program is offered by Manipal University Jaipur and is UGC-entitled. The university is accredited by NAAC with an A+ grade. Program recognition and applicability are subject to respective university and regulatory guidelines."
    },
    {
      q: "Who is eligible to apply for this program?",
      a: "Candidates must have a bachelor's degree in any discipline from a recognized university with a minimum of 50% marks (45% for reserved categories). Valid score in university entrance test or recognized national level aptitude tests may be required."
    },
    {
      q: "What is the duration of the program?",
      a: "The online MBA program has a duration of 24 months (2 years), divided into 4 semesters."
    },
    {
      q: "Is this program suitable for working professionals?",
      a: "Yes, the program is designed with flexibility in mind, making it suitable for working professionals who want to upgrade their skills without leaving their jobs."
    },
    {
      q: "How are the classes conducted?",
      a: "Classes are conducted entirely online through a Learning Management System (LMS), which includes live interactive sessions, recorded lectures, and digital study materials."
    },
    {
      q: "How are the exams conducted?",
      a: "Examinations are typically conducted online in a proctored environment, allowing students to take their exams securely from their preferred location."
    }
  ];

  return (
    <div className="bg-[#FAFAFA] min-h-screen">
      {/* Hero Section */}
      <section 
        className="relative bg-cover bg-center py-16 lg:py-24 text-white min-h-[500px] flex items-center"
        style={{ 
          backgroundImage: `linear-gradient(to right, rgba(0, 0, 0, 0.85) 0%, rgba(0, 0, 0, 0.6) 60%, rgba(0, 0, 0, 0.3) 100%), url('/images/manipal-campus.png')` 
        }}
      >
        {/* Backdrop overlay for enhanced text readability on mobile and tablet */}
        <div className="absolute inset-0 bg-black/50 lg:bg-black/10"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="flex flex-col lg:flex-row gap-12">
            <div className="flex-1 max-w-2xl">
              <div className="inline-flex items-center gap-2 mb-4 bg-white/10 backdrop-blur-md border border-white/20 px-3 py-1 rounded-full">
                <span className="w-2 h-2 rounded-full bg-[#FF8C5A] animate-pulse"></span>
                <span className="text-white font-semibold text-xs tracking-wider uppercase">Admissions Open 2026 Batch</span>
              </div>
              
              <h1 className="text-4xl lg:text-[44px] font-extrabold text-white leading-tight mb-4 drop-shadow-sm">
                Online MBA Program from <br />
                <span className="text-[#FF8C5A]">Manipal University Jaipur</span>
              </h1>
              
              <p className="text-lg text-gray-100 font-medium mb-4 max-w-2xl leading-relaxed drop-shadow-sm">
                Build business, management, and leadership skills through flexible online learning designed for students and working professionals.
              </p>
              
              <p className="text-[#FF8C5A] font-semibold mb-6 max-w-2xl text-base drop-shadow-sm">
                Get admission guidance for UGC-approved online degree programs offered by recognized universities.
              </p>
              
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
                {[
                  "UGC Entitled", "NAAC A+ Grade", "WES Recognized", "Flexible Online Learning"
                ].map((text, i) => (
                  <div key={i} className="flex items-center gap-2 bg-black/25 backdrop-blur-sm py-1.5 px-2.5 rounded border border-white/5">
                    <CheckCircle className="text-green-400 shrink-0" size={16} />
                    <span className="text-xs font-semibold text-gray-100">{text}</span>
                  </div>
                ))}
              </div>

              <div className="bg-white/95 backdrop-blur-sm border border-white/20 rounded-lg p-4 inline-flex items-center gap-4 mb-8 shadow-sm text-gray-900">
                <div className="flex flex-col">
                  <span className="text-[#0056D2] font-bold text-xl tracking-tighter">coursera</span>
                </div>
                <div className="border-l border-gray-300 pl-4">
                  <p className="text-xs font-bold text-gray-900">Includes Free Access to Coursera</p>
                  <p className="text-[10px] text-gray-600">Learn from top global universities & companies</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 mb-6">
                <button 
                  onClick={() => handleApplyClick('mba_hero_brochure')}
                  className="bg-[#F26522] hover:bg-[#D4551A] text-white px-8 py-3.5 rounded-md font-bold transition-colors flex items-center gap-2 shadow-lg hover:shadow-xl"
                >
                  Download Brochure <Download size={18} />
                </button>
                <button 
                  onClick={() => handleApplyClick('mba_hero_counseling')}
                  className="border-2 border-white text-white hover:bg-white/10 px-8 py-3 rounded-md font-bold transition-colors shadow-md"
                >
                  Get Free Counseling
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-4 mt-2">
                <div className="flex items-center gap-2 bg-black/40 border border-white/10 px-4 py-2 rounded-xl backdrop-blur-sm">
                  <Clock size={16} className="text-[#FF8C5A]" />
                  <span className="text-xs text-gray-200">
                    Applications closing in: <span className="font-mono text-[#FF8C5A] font-bold">{timeLeft}</span>
                  </span>
                </div>
                <div className="flex items-center gap-3 bg-black/40 border border-white/10 px-4 py-2 rounded-xl backdrop-blur-sm">
                  <div className="w-16 h-2 bg-white/20 rounded-full overflow-hidden">
                    <div className="h-full bg-[#FF8C5A] rounded-full" style={{ width: '88%' }}></div>
                  </div>
                  <span className="text-xs font-bold text-white">88% Seats Filled</span>
                </div>
              </div>
            </div>
            
            <div className="hidden lg:block lg:w-[400px]">
              {/* Extra spacing to allow the right side of the background image to show clearly on desktop */}
            </div>
          </div>
        </div>
      </section>

      {/* Accreditations & Recognitions */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-[#1A1A1A] mb-8 md:mb-10">Accreditations & Recognitions</h2>
          <div className="flex md:grid overflow-x-auto md:overflow-x-visible snap-x snap-mandatory md:grid-cols-4 gap-4 lg:gap-6 pb-4 md:pb-0 hide-scrollbar -mx-4 px-4 md:mx-0 md:px-0">
            {[
              { title: "UGC Entitled", sub: "University Grants Commission", color: "text-[#F26522]" },
              { title: "NAAC A+", sub: "Accredited University", color: "text-[#D4551A]" },
              { title: "AICTE Approved", sub: "Technical Education", color: "text-[#F26522]" },
              { title: "NIRF Ranked", sub: "Top 100 Universities", color: "text-[#D4551A]" },
              { title: "WES Recognized", sub: "World Education Services", color: "text-[#F26522]" },
              { title: "QS Ranked", sub: "World University Rankings", color: "text-[#D4551A]" },
              { title: "NBA Accredited", sub: "National Board of Accreditation", color: "text-[#F26522]" },
              { title: "UGC Entitled", sub: "University Grants Commission", color: "text-[#D4551A]" },
            ].map((acc, i) => (
              <div key={i} className="min-w-[170px] md:min-w-0 snap-center bg-[#FAFAFA] border border-gray-100 rounded-xl p-6 flex flex-col items-center justify-center text-center shadow-sm hover:shadow-md transition-shadow shrink-0">
                <h3 className={`font-bold text-base md:text-lg mb-1 ${acc.color}`}>{acc.title}</h3>
                <p className="text-[10px] md:text-xs text-gray-500">{acc.sub}</p>
              </div>
            ))}
          </div>
          
          {/* Mobile swipe indicator */}
          <div className="flex md:hidden items-center justify-center gap-2 mt-2 text-xs text-gray-400">
            <span>Swipe left/right to view all credentials</span>
            <span className="animate-pulse">→</span>
          </div>
        </div>
      </section>

      {/* ABD Section */}
      <section className="py-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-[#F26522] to-[#FF8C5A] rounded-[40px] rounded-br-none relative overflow-hidden flex flex-col lg:flex-row items-center">
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-20 pointer-events-none">
               <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full border-[40px] border-white/30"></div>
            </div>
            
            <div className="p-10 lg:p-16 lg:w-3/5 relative z-10">
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">70+ Years of Educational Excellence</h2>
              <p className="text-white/90 text-lg mb-10 max-w-xl">
                Manipal University Jaipur (MUJ), established in 2011, is a self-financed State University offering online learning programs for students and working professionals.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6 sm:gap-12 mb-10">
                <div className="border-l-4 border-white pl-4">
                  <h3 className="text-3xl font-bold text-white">25,000+</h3>
                  <p className="text-white/80 text-sm">Online Learners</p>
                </div>
                <div className="border-l-4 border-white pl-4">
                  <h3 className="text-3xl font-bold text-white">20,000+</h3>
                  <p className="text-white/80 text-sm">Online Alumni Network</p>
                </div>
              </div>
              
              <div className="border-l-4 border-white pl-4 mb-6">
                <h3 className="text-xl font-bold text-white">Additional Learning Resources Included</h3>
              </div>
              
              <div className="mt-8">
                <button 
                  onClick={() => handleApplyClick('mba_70_years_excellence_cta')}
                  className="bg-white text-[#F26522] hover:bg-orange-50 px-6 py-3 rounded-lg font-bold transition-all shadow-md flex items-center gap-2 text-sm cursor-pointer"
                >
                  Connect with Admission Expert <CheckCircle size={16} />
                </button>
              </div>
            </div>
            
            <div className="lg:w-2/5 relative z-10 flex justify-end items-end w-full px-10 lg:px-0">
              <div className="relative">
                 <img src={IMAGES.abd} alt="AB de Villiers" className="w-full max-w-[400px] h-auto rounded-xl object-cover object-top" referrerPolicy="no-referrer" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specializations */}
      <section className="py-16 bg-[#FAFAFA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-[#1A1A1A] mb-4">Choose from 13 MBA Specializations</h2>
          <p className="text-gray-600 mb-8 md:mb-12 max-w-3xl mx-auto">
            Explore a diverse range of specialization options designed to support different business, management, and industry interests.
          </p>
          
          <div className="flex md:grid overflow-x-auto md:overflow-x-visible snap-x snap-mandatory md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6 text-left pb-4 md:pb-0 hide-scrollbar -mx-4 px-4 md:mx-0 md:px-0">
            {specializations.map((spec, i) => (
              <div key={i} className="min-w-[260px] md:min-w-0 snap-center bg-white border border-gray-100 rounded-lg p-5 shadow-sm flex items-center justify-between hover:shadow-md transition-shadow shrink-0">
                <span className="font-semibold text-[#1A1A1A] text-sm pr-4">{spec}</span>
                <span className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-[10px] text-gray-500 font-bold shrink-0">
                  {i + 1}
                </span>
              </div>
            ))}
          </div>

          {/* Mobile swipe indicator */}
          <div className="flex md:hidden items-center justify-center gap-2 mb-8 text-xs text-gray-400">
            <span>Swipe left/right to view all 13 specializations</span>
            <span className="animate-pulse">→</span>
          </div>
          
          <button 
            onClick={() => handleApplyClick('mba_syllabus')}
            className="bg-[#F26522] hover:bg-[#D4551A] text-white px-8 py-3 rounded-md font-bold transition-colors shadow-lg cursor-pointer"
          >
            Download Detailed Syllabus
          </button>
          <p className="text-xs text-gray-500 mt-4">Get the complete semester-wise curriculum for all specializations</p>
        </div>
      </section>

      {/* Potential Career Options Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-[#1A1A1A] mb-4">Potential Career Options</h2>
          <p className="text-gray-600 mb-12 max-w-3xl mx-auto">
            An Online MBA from Manipal University Jaipur prepares you for high-growth roles across various sectors. Explore potential paths and career possibilities:
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12 text-left">
            {[
              { role: "Business Development Manager", desc: "Formulate business plans, identify expansion markets, and drive client relationships to foster organic growth.", salary: "₹8.5 - 12 LPA" },
              { role: "Marketing Manager", desc: "Develop customer acquisition strategies, lead branding campaigns, and drive product positioning in digital & retail ecosystems.", salary: "₹7.5 - 10 LPA" },
              { role: "Financial Analyst / Advisor", desc: "Perform market research, model financial projections, manage investments, and offer expert risk-mitigation insights.", salary: "₹8.0 - 11 LPA" },
              { role: "Human Resource Manager", desc: "Drive key organizational changes, lead strategic talent sourcing, implement training initiatives, and maintain great culture.", salary: "₹6.5 - 9.5 LPA" },
              { role: "Management Consultant", desc: "Analyze business processes, recommend operational improvements, and assist C-suite leaders on corporate strategy.", salary: "₹10 - 15 LPA" },
              { role: "Operations Manager", desc: "Streamline logistics and production, manage resource allocations, and optimize day-to-day workflow efficiency.", salary: "₹8.0 - 12 LPA" },
              { role: "Sales Manager", desc: "Define performance targets, build regional sales pipelines, and coach high-performing account executives.", salary: "₹7.0 - 10 LPA" },
              { role: "Investment Banker", desc: "Facilitate equity offerings, advise on complex mergers & acquisitions, and structure corporate capital raisings.", salary: "₹12 - 18 LPA" }
            ].map((job, idx) => (
              <div key={idx} className="bg-[#FAFAFA] rounded-xl border border-gray-100 p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-gray-900 text-base mb-2">{job.role}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed mb-4">{job.desc}</p>
                </div>
                <div className="border-t border-gray-100 pt-3 flex items-center justify-between mt-auto">
                  <span className="text-[10px] uppercase font-bold text-gray-400">Avg. Salary</span>
                  <span className="text-sm font-extrabold text-[#F26522]">{job.salary}</span>
                </div>
              </div>
            ))}
          </div>
          
          <div className="bg-[#FFF5F0] border border-[#FFD4C2] rounded-2xl p-6 max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="text-left">
              <h4 className="font-bold text-gray-900 text-lg">Unsure about which path is right for you?</h4>
              <p className="text-xs text-gray-600 mt-1">Get personalized career path recommendations based on your profile.</p>
            </div>
            <button 
              onClick={() => handleApplyClick('mba_career_pathway_guidance')}
              className="bg-[#F26522] hover:bg-[#D4551A] text-white px-6 py-3 rounded-lg font-bold transition-all shrink-0 shadow-md text-sm cursor-pointer"
            >
              Request Career Counselling
            </button>
          </div>
        </div>
      </section>

      {/* Student Support Services */}
      <section className="py-16 bg-[#FAFAFA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-[#1A1A1A] mb-4">Student Support Services</h2>
          <p className="text-gray-600 mb-8 md:mb-12 max-w-3xl mx-auto leading-relaxed">
            Some university programs may provide student support resources such as resume guidance, interview preparation sessions, and access to career-related resources, depending on the respective university offerings.
          </p>
          
          <div className="flex md:grid overflow-x-auto md:overflow-x-visible snap-x snap-mandatory md:grid-cols-3 gap-6 pb-4 md:pb-0 hide-scrollbar -mx-4 px-4 md:mx-0 md:px-0">
            <div className="min-w-[280px] md:min-w-0 snap-center bg-white rounded-2xl p-8 border border-gray-100 shadow-sm flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6">
                  <FileText className="text-blue-500" size={28} />
                </div>
                <h3 className="font-bold text-lg mb-3 text-gray-900">Resume Guidance</h3>
                <p className="text-sm text-gray-600">Support for preparing professional resumes and profiles.</p>
              </div>
            </div>
            <div className="min-w-[280px] md:min-w-0 snap-center bg-white rounded-2xl p-8 border border-gray-100 shadow-sm flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 bg-orange-50 rounded-full flex items-center justify-center mx-auto mb-6">
                  <GraduationCap className="text-orange-500" size={28} />
                </div>
                <h3 className="font-bold text-lg mb-3 text-gray-900">Interview Preparation</h3>
                <p className="text-sm text-gray-600">Sessions and learning resources related to interview readiness.</p>
              </div>
            </div>
            <div className="min-w-[280px] md:min-w-0 snap-center bg-white rounded-2xl p-8 border border-gray-100 shadow-sm flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 bg-purple-50 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Briefcase className="text-purple-500" size={28} />
                </div>
                <h3 className="font-bold text-lg mb-3 text-gray-900">Career Resources</h3>
                <p className="text-sm text-gray-600">Access to career-related resources and program support services where applicable.</p>
              </div>
            </div>
          </div>

          {/* Mobile swipe indicator */}
          <div className="flex md:hidden items-center justify-center gap-2 mt-2 text-xs text-gray-400">
            <span>Swipe left/right to view support services</span>
            <span className="animate-pulse">→</span>
          </div>

          <div className="mt-10">
            <button 
              onClick={() => handleApplyClick('mba_student_support')}
              className="inline-flex items-center gap-2 bg-[#F26522] hover:bg-[#D4551A] text-white px-8 py-3.5 rounded-xl font-bold transition-all shadow-md hover:shadow-lg text-sm cursor-pointer"
            >
              Learn More About Placement Support
            </button>
          </div>
        </div>
      </section>

      {/* Fee Structure */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#F26522] rounded-3xl p-8 lg:p-12 flex flex-col lg:flex-row items-center justify-between gap-10 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl"></div>
            
            <div className="lg:w-1/2 relative z-10 text-white">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">Flexible No-Cost EMI &amp; Easy Payment Plans</h2>
              <p className="text-white/90 mb-8 text-lg">
                Flexible monthly instalment options and scholarship benefits available for eligible candidates.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-white" size={24} />
                  <span className="font-semibold text-lg">No-Cost Zero-Interest EMI Available</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-white" size={24} />
                  <span className="font-semibold text-lg">Scholarships for Defense, Differently Abled &amp; Merit Candidates</span>
                </div>
              </div>
            </div>
            
            <div className="lg:w-2/5 w-full relative z-10">
              <div className="bg-white rounded-2xl p-8 text-center shadow-2xl">
                <p className="text-gray-500 text-sm font-bold uppercase tracking-wider mb-2">STARTING AT JUST</p>
                <h3 className="text-5xl font-extrabold text-[#F26522] mb-1">₹2,500</h3>
                <p className="text-gray-500 text-sm mb-4">per month (Easy EMI)</p>
                
                <button 
                  onClick={() => handleApplyClick('mba_fee_details')}
                  className="w-full bg-[#F26522] hover:bg-[#D4551A] text-white py-4 rounded-xl font-bold text-lg transition-colors shadow-lg cursor-pointer"
                >
                  Get Complete EMI &amp; Fee Details
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certificate */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-[#1A1A1A] mb-4">University Degree Certificate</h2>
          <p className="text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
            Upon successful completion of the program and university requirements, students receive a UGC-entitled Master of Business Administration (MBA) degree from Manipal University Jaipur.
          </p>
          
          <div className="max-w-3xl mx-auto bg-[#FAFAFA] p-4 sm:p-8 rounded-2xl border border-gray-100 shadow-sm mb-10">
            <div className="relative aspect-[4/3] w-full max-w-[600px] mx-auto">
              <img 
                src="https://lh3.googleusercontent.com/d/1qI8QwCNNNN8JbEDgMpkaORc33RcD8fNC=w1200" 
                alt="MBA Certificate Sample" 
                className="absolute inset-0 w-full h-full object-contain bg-white rounded-lg border border-gray-200 shadow-sm p-2"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = "https://images.unsplash.com/photo-1589330694653-efa64778e7f1?auto=format&fit=crop&q=80&w=1200&h=800";
                }}
              />
            </div>
          </div>
          
          <button 
            onClick={() => handleApplyClick('mba_cert_eligibility')}
            className="bg-[#F26522] hover:bg-[#D4551A] text-white px-8 py-3 rounded-md font-bold transition-colors shadow-lg cursor-pointer"
          >
            Check Degree Eligibility
          </button>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 bg-[#FAFAFA]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-[#1A1A1A] mb-12">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white border border-gray-200 rounded-lg overflow-hidden">
                <button
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span className="font-semibold text-[#1A1A1A]">{faq.q}</span>
                  {openFaq === i ? (
                    <ChevronUp className="text-[#F26522] shrink-0 ml-4" />
                  ) : (
                    <ChevronDown className="text-[#F26522] shrink-0 ml-4" />
                  )}
                </button>
                {openFaq === i && (
                  <div className="p-6 pt-0 text-gray-600 leading-relaxed border-t border-gray-100">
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
            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-[#F26522] mb-3 bg-orange-50 px-3 py-1 rounded-full w-fit border border-orange-200">
              <Lock size={12} /> Step {roadblockStep} of 3 • Admission Desk
            </div>

            <h3 className="text-2xl font-bold text-gray-900 mb-2 font-serif">
              Unlock Complete MUJ MBA Details
            </h3>
            <p className="text-xs text-gray-600 leading-relaxed mb-6">
              Fill out the form below to download syllabus, EMI options, and check scholarship eligibility.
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
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#F26522]"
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
                      onChange={(e) => setRoadblockForm({ ...roadblockForm, phone: e.target.value.replace(/\D/g, '') })}
                      className="flex-1 px-4 py-3 border border-gray-300 rounded-r-lg text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#F26522]"
                    />
                  </div>
                </div>

                <button 
                  type="submit" 
                  className="w-full bg-[#F26522] hover:bg-[#D4551A] text-white py-3.5 rounded-xl font-bold text-sm transition-colors shadow-lg flex items-center justify-center gap-2 cursor-pointer mt-2"
                >
                  Next Step →
                </button>

                <p className="text-[10px] text-gray-400 text-center leading-tight pt-1">
                  🔒 100% Secure & Confidential • Official Counselor Support
                </p>
              </form>
            )}

            {roadblockStep === 2 && (
              <div className="space-y-4">
                <OtpVerification
                  phone={roadblockForm.phone}
                  primaryColor="#F26522"
                  onVerified={(token) => {
                    setRoadblockVerificationToken(token);
                    setRoadblockStep(3);
                  }}
                  onCancelChangePhone={() => setRoadblockStep(1)}
                />
              </div>
            )}

            {roadblockStep === 3 && (
              <form onSubmit={handleRoadblockFinalSubmit} className="space-y-4">
                <div className="flex items-center justify-between bg-green-50 border border-green-200 px-3 py-2 rounded-lg text-xs text-green-800">
                  <div className="flex items-center gap-1.5 font-medium">
                    <CheckCircle2 size={15} className="text-green-600" />
                    <span>+91 {roadblockForm.phone} (Verified)</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setRoadblockVerificationToken('');
                      setRoadblockStep(1);
                    }}
                    className="text-[11px] text-green-700 hover:underline cursor-pointer"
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
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#F26522]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Work Experience *</label>
                  <select 
                    value={roadblockForm.workExperience}
                    onChange={(e) => setRoadblockForm({ ...roadblockForm, workExperience: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#F26522] bg-white"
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
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#F26522] bg-white"
                  >
                    {specializations.map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div className="flex gap-3 pt-2">
                  <button 
                    type="button" 
                    onClick={() => setRoadblockStep(1)}
                    className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3.5 rounded-xl text-xs transition-colors cursor-pointer"
                  >
                    ← Back
                  </button>
                  <button 
                    type="submit" 
                    disabled={isRoadblockSubmitting}
                    className="flex-[2] bg-[#F26522] hover:bg-[#D4551A] text-white py-3.5 rounded-xl font-bold text-sm transition-colors shadow-lg flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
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
