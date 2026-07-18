import React, { useState, useEffect } from 'react';
import { useModal } from '../context/ModalContext';
import { CheckCircle, Download, BookOpen, Users, Award, Headphones, ArrowRight, Check, Plus, Minus, Clock } from 'lucide-react';
import { IMAGES } from '../data/images';

export function MbaSmuPage() {
  const { openModal } = useModal();
  const [openSemester, setOpenSemester] = useState<number | null>(1);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState("2d 0h 0m 0s");

  useEffect(() => {
    const storageKey = 'smu_mba_timer_target';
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
      university: 'Sikkim Manipal University',
      university_code: 'SMU',
      form_trigger: trigger,
      page_url: window.location.href,
    });
  };

  const specializations = [
    { name: "Marketing Management", icon: <BookOpen className="text-[#E67E22] mb-3" size={24} /> },
    { name: "Finance Management", icon: <Award className="text-[#E67E22] mb-3" size={24} /> },
    { name: "Human Resource Management", icon: <Users className="text-[#E67E22] mb-3" size={24} /> },
    { name: "Systems Management", icon: <BookOpen className="text-[#E67E22] mb-3" size={24} /> },
    { name: "Operations & Supply Chain", icon: <CheckCircle className="text-[#E67E22] mb-3" size={24} /> },
    { name: "Healthcare Management", icon: <Headphones className="text-[#E67E22] mb-3" size={24} /> },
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
      a: "Yes, flexible payment options and installment plans, including No Cost EMI options, may be available for eligible students as per university policies."
    },
    {
      q: "Are there live classes?",
      a: "Yes, the program typically includes live interactive sessions, recorded lectures, and digital study materials accessible through a comprehensive Learning Management System."
    }
  ];

  return (
    <div className="bg-[#FAFAFA] min-h-screen">
      {/* Hero Section */}
      <section className="bg-[#111827] text-white pt-20 pb-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-orange-500 rounded-full mix-blend-multiply filter blur-3xl opacity-15"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>

        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 relative z-10 items-center">
          <div className="flex-1 lg:pr-10">
            <div className="inline-flex items-center gap-2 mb-4 bg-white/10 backdrop-blur-md border border-white/20 px-3 py-1 rounded-full">
              <span className="w-2 h-2 rounded-full bg-[#E67E22] animate-pulse"></span>
              <span className="text-white font-semibold text-xs tracking-wider uppercase">Admissions Open 2026 Batch</span>
            </div>
            
            <h1 className="text-4xl lg:text-[52px] font-bold leading-tight mb-6 font-serif">
              Online MBA Program from <br />
              <span className="text-[#E67E22]">Sikkim Manipal University</span>
            </h1>
            
            <p className="text-lg text-gray-300 mb-6 max-w-xl leading-relaxed">
              Build business, management, and leadership skills through flexible online learning designed for students and working professionals.
            </p>
            
            <p className="text-white font-medium mb-8 max-w-xl">
              Get admission guidance for UGC-approved online degree programs offered by recognized universities.
            </p>
            
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
              {[
                "UGC Entitled", "NAAC A+ Grade", "Flexible Learning", "Support Services"
              ].map((text, i) => (
                <div key={i} className="flex items-center gap-2 bg-black/25 backdrop-blur-sm py-1.5 px-2.5 rounded border border-white/5">
                  <CheckCircle className="text-green-400 shrink-0" size={16} />
                  <span className="text-xs font-semibold text-gray-100">{text}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4 mb-6">
              <button 
                onClick={() => handleApplyClick('smu_hero_brochure')}
                className="bg-[#E67E22] hover:bg-[#D35400] text-white px-8 py-3.5 rounded-md font-bold transition-colors flex items-center gap-2 shadow-lg hover:shadow-xl cursor-pointer"
              >
                Download Brochure <Download size={18} />
              </button>
              <button 
                onClick={() => handleApplyClick('smu_hero_counseling')}
                className="border-2 border-white text-white hover:bg-white/10 px-8 py-3 rounded-md font-bold transition-colors shadow-md cursor-pointer"
              >
                Get Free Counseling
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-4 mt-2">
              <div className="flex items-center gap-2 bg-black/40 border border-white/10 px-4 py-2 rounded-xl backdrop-blur-sm">
                <Clock size={16} className="text-[#E67E22]" />
                <span className="text-xs text-gray-200">
                  Applications closing in: <span className="font-mono text-[#E67E22] font-bold">{timeLeft}</span>
                </span>
              </div>
              <div className="flex items-center gap-3 bg-black/40 border border-white/10 px-4 py-2 rounded-xl backdrop-blur-sm">
                <div className="w-16 h-2 bg-white/20 rounded-full overflow-hidden">
                  <div className="h-full bg-[#E67E22] rounded-full" style={{ width: '88%' }}></div>
                </div>
                <span className="text-xs font-bold text-white">88% Seats Filled</span>
              </div>
            </div>

            {/* Prominent Limited Offer Section */}
            <div className="mt-8 bg-gradient-to-r from-orange-500/10 to-yellow-500/10 border border-[#E67E22]/30 p-5 rounded-2xl max-w-2xl relative overflow-hidden backdrop-blur-sm">
              <div className="absolute top-0 right-0 bg-[#E67E22] text-white text-[9px] font-bold uppercase tracking-wider px-3 py-1 rounded-bl-xl">
                Limited Offer
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#E67E22]/20 rounded-full flex items-center justify-center shrink-0 text-[#E67E22]">
                  <Award size={22} />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm mb-1">
                    Enroll by next week & unlock benefits worth ₹50,000!
                  </h4>
                  <p className="text-xs text-gray-300 leading-relaxed">
                    Get complimentary access to premium skill enhancement courses, professional certifications, and career mentoring sessions with industry leaders.
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="hidden lg:flex flex-1 items-center justify-center">
            <div className="relative w-full max-w-[440px] aspect-[4/3]">
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-yellow-500 transform rotate-3 rounded-2xl opacity-60"></div>
              <div className="absolute inset-0 bg-white p-3 rounded-2xl shadow-2xl border border-gray-100 flex flex-col justify-between">
                <div className="text-center pt-2">
                  <span className="text-[9px] font-bold text-gray-400 tracking-wider uppercase">Sikkim Manipal University</span>
                  <h4 className="text-sm font-bold text-gray-900 mt-1">Master of Business Administration</h4>
                  <p className="text-[8px] text-gray-500 mt-0.5">Online Degree Certificate</p>
                </div>
                <div className="relative flex-grow flex items-center justify-center my-1 overflow-hidden rounded-lg bg-gray-50 border border-gray-100">
                  <img 
                    src="https://www.onlinemanipal.com/wp-content/uploads/2024/07/SMU1.png" 
                    alt="SMU Certificate Sample" 
                    className="max-h-[140px] w-auto object-contain"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = "https://images.unsplash.com/photo-1589330694653-efa64778e7f1?auto=format&fit=crop&q=80&w=800";
                    }}
                  />
                </div>
                <div className="flex justify-between items-center px-4 pb-1 text-[8px] text-gray-400 border-t border-gray-100 pt-2">
                  <span>UGC Entitled Degree</span>
                  <span className="text-[#E67E22] font-bold">★ NAAC A+</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-gray-100 text-center">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-1">70+</h3>
              <p className="text-xs text-gray-500 uppercase tracking-wide">Years of Educational Legacy</p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-1">3 Lakh+</h3>
              <p className="text-xs text-gray-500 uppercase tracking-wide">Alumni Network</p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-[#E67E22] mb-1">Flexible</h3>
              <p className="text-xs text-gray-500 uppercase tracking-wide">Online Learning</p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-[#E67E22] mb-1">Student</h3>
              <p className="text-xs text-gray-500 uppercase tracking-wide">Support Services</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="py-20 bg-[#FAFAFA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-[#111827] mb-4 font-serif">Why Choose Online MBA Programs?</h2>
          <p className="text-gray-600 mb-12 max-w-2xl mx-auto">
            Explore flexible online learning options designed for students and working professionals.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto text-left mb-12">
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-orange-50 rounded-full flex items-center justify-center mb-6">
                <Award className="text-[#E67E22]" size={24} />
              </div>
              <h3 className="font-bold text-lg text-gray-900 mb-3">Established Education Network</h3>
              <p className="text-sm text-gray-600 leading-relaxed">Online learning programs are offered by universities with established academic presence and recognized educational frameworks.</p>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-orange-50 rounded-full flex items-center justify-center mb-6">
                <Users className="text-[#E67E22]" size={24} />
              </div>
              <h3 className="font-bold text-lg text-gray-900 mb-3">Learner & Alumni Community</h3>
              <p className="text-sm text-gray-600 leading-relaxed">Students may engage with learner communities, peer interactions, and alumni networks through university learning platforms.</p>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-orange-50 rounded-full flex items-center justify-center mb-6">
                <CheckCircle className="text-[#E67E22]" size={24} />
              </div>
              <h3 className="font-bold text-lg text-gray-900 mb-3">Accreditation & Recognition</h3>
              <p className="text-sm text-gray-600 leading-relaxed">UGC-entitled online degree programs are offered by universities with applicable recognitions and institutional accreditations.</p>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-orange-50 rounded-full flex items-center justify-center mb-6">
                <BookOpen className="text-[#E67E22]" size={24} />
              </div>
              <h3 className="font-bold text-lg text-gray-900 mb-3">Student Support Services</h3>
              <p className="text-sm text-gray-600 leading-relaxed">Some university programs may provide learner support services, academic assistance, and career-related guidance for enrolled students.</p>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-sm font-medium text-gray-700 mb-10 bg-white py-4 px-6 rounded-full inline-flex mx-auto shadow-sm border border-gray-100">
            <div className="flex items-center gap-2">
              <Check className="text-green-500" size={16} /> Flexible Online Learning
            </div>
            <div className="flex items-center gap-2">
              <Check className="text-green-500" size={16} /> Digital Learning Access
            </div>
            <div className="flex items-center gap-2">
              <Check className="text-green-500" size={16} /> Designed for Working Professionals
            </div>
            <div className="flex items-center gap-2">
              <Check className="text-green-500" size={16} /> Program Specialization Options
            </div>
          </div>
          
          <div>
            <button 
              onClick={() => handleApplyClick('smu_request_info')}
              className="bg-[#E67E22] hover:bg-[#D35400] text-white px-8 py-4 rounded-full font-bold transition-colors inline-flex items-center gap-2 shadow-lg"
            >
              Request Program Information <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* Specializations */}
      <section className="py-20 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-[#111827] mb-4 font-serif">Program Specializations</h2>
          <p className="text-gray-600 mb-12 max-w-2xl mx-auto">
            Industry-aligned electives designed for the modern workplace.
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 max-w-6xl mx-auto text-center">
            {specializations.map((spec, i) => (
              <div key={i} className="bg-[#FAFAFA] border border-gray-100 rounded-xl p-6 flex flex-col items-center justify-center hover:shadow-md transition-shadow hover:border-orange-200 group cursor-pointer" onClick={() => handleApplyClick('smu_specialization_' + i)}>
                {spec.icon}
                <h3 className="font-semibold text-gray-900 text-sm mb-4 min-h-[40px] flex items-center justify-center">{spec.name}</h3>
                <span className="text-xs text-[#E67E22] font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">Details <ArrowRight size={12} /></span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Flexible Degree Programs */}
      <section className="py-20 bg-[#FAFAFA] border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <h2 className="text-3xl font-bold text-[#111827] mb-8 font-serif">Flexible Online Degree Programs</h2>
              
              <div className="space-y-8 mb-10">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center shrink-0">
                    <BookOpen className="text-[#E67E22]" size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">Recognized University Programs</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">UGC-entitled online degree programs offered by universities with applicable institutional recognitions.</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center shrink-0">
                    <Users className="text-[#E67E22]" size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">Online Learning Experience</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">Programs are designed for students and working professionals seeking flexible digital learning options.</p>
                  </div>
                </div>
              </div>
              
              <button 
                onClick={() => handleApplyClick('smu_eligibility')}
                className="bg-[#111827] hover:bg-gray-900 text-white px-8 py-3 rounded-lg font-bold transition-colors shadow-lg"
              >
                Check Eligibility
              </button>
            </div>
            
            <div className="lg:w-1/2">
              <div className="relative aspect-[4/3] w-full max-w-[600px] mx-auto">
                <div className="absolute inset-0 bg-gradient-to-r from-orange-200 to-yellow-200 transform rotate-2 rounded-2xl"></div>
                <img 
                  src="https://www.onlinemanipal.com/wp-content/uploads/2024/07/SMU1.png" 
                  alt="SMU Certificate Sample" 
                  className="absolute inset-0 w-full h-full object-cover rounded-xl border border-gray-200 shadow-xl bg-white p-2"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = "https://images.unsplash.com/photo-1589330694653-efa64778e7f1?auto=format&fit=crop&q=80&w=1200&h=800";
                  }}
                />
                <div className="absolute -bottom-6 -right-6 w-16 h-16 bg-[#E67E22] rounded-full flex items-center justify-center shadow-lg z-20 text-white">
                  <Award size={32} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fees */}
      <section className="py-20 bg-[#1F2937] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4 font-serif">Flexible Fee & Learning Support Options</h2>
          <p className="text-gray-300 mb-12 max-w-3xl mx-auto">
            Online MBA programs may offer flexible payment facilities and scholarship-related support for eligible students as per university policies.
          </p>
          
          <div className="max-w-2xl mx-auto bg-white rounded-2xl overflow-hidden text-left relative">
            <div className="bg-green-500 text-white text-[10px] font-bold uppercase tracking-wider px-4 py-1.5 absolute top-0 right-0 rounded-bl-lg">
              Fee Support Information Available
            </div>
            
            <div className="p-8 sm:p-10 pt-12">
              <div className="text-center mb-8">
                <h3 className="text-gray-500 font-bold uppercase tracking-wider text-xs mb-2">MONTHLY EMI OPTION</h3>
                <div className="inline-block bg-orange-50 text-orange-600 px-4 py-1 rounded-full text-xs font-semibold mb-6">
                  Installment-based payment options may be available*
                </div>
              </div>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
                  <div className="w-1/3 text-sm font-semibold text-gray-700">University Scholarship Support</div>
                  <div className="w-2/3 text-sm font-bold text-green-600">Applicable scholarship benefits may vary</div>
                </div>
                <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
                  <div className="w-1/3 text-sm font-semibold text-gray-700">Eligible Student Categories</div>
                  <div className="w-2/3 text-sm font-bold text-green-600">Support options subject to university guidelines</div>
                </div>
                <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg border-b-0">
                  <div className="w-1/3 text-sm font-semibold text-gray-700">Flexible Payment Facilities</div>
                  <div className="w-2/3 text-sm font-bold text-green-600">EMI support may be available for eligible students</div>
                </div>
              </div>
              
              <button 
                onClick={() => handleApplyClick('smu_fee_details')}
                className="w-full bg-[#E67E22] hover:bg-[#D35400] text-white py-4 rounded-xl font-bold text-lg transition-colors shadow-lg flex items-center justify-center gap-2"
              >
                Get complete fee details <ArrowRight size={18} />
              </button>
              
              <p className="text-[10px] text-gray-400 text-center mt-6">
                *Terms and conditions apply. EMI facilities, scholarships, and fee support options are subject to eligibility, university policies, and applicable approval criteria.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum */}
      <section className="py-20 bg-[#FAFAFA]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl lg:text-4xl font-bold text-center text-[#111827] mb-12 font-serif">Curriculum</h2>
          
          <div className="space-y-4 mb-10">
            {curriculum.map((sem) => (
              <div key={sem.sem} className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
                <button
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none hover:bg-gray-50 transition-colors"
                  onClick={() => setOpenSemester(openSemester === sem.sem ? null : sem.sem)}
                >
                  <div className="flex items-center gap-4">
                    <span className="w-8 h-8 rounded-full bg-[#111827] text-white flex items-center justify-center font-bold text-sm">{sem.sem}</span>
                    <span className="font-bold text-lg text-[#111827]">Semester {sem.sem}</span>
                  </div>
                  {openSemester === sem.sem ? (
                    <Minus className="text-gray-400" />
                  ) : (
                    <Plus className="text-gray-400" />
                  )}
                </button>
                {openSemester === sem.sem && (
                  <div className="p-6 pt-0 border-t border-gray-100">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                      {sem.subjects.map((sub, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-gray-300"></span>
                          <span className="text-sm text-gray-600">{sub}</span>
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
              className="text-[#E67E22] font-bold text-sm inline-flex items-center gap-2 hover:text-[#D35400] transition-colors"
            >
              <Download size={18} /> Download Detailed Syllabus
            </button>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 bg-white border-t border-gray-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-[#111827] mb-12 font-serif">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="border-b border-gray-200 last:border-0 pb-4">
                <button
                  className="w-full flex items-center justify-between py-4 text-left focus:outline-none"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span className="font-semibold text-lg text-[#111827] flex gap-3">
                    <span className="text-gray-300">?</span> {faq.q}
                  </span>
                  {openFaq === i ? (
                    <Minus className="text-gray-400 shrink-0 ml-4" />
                  ) : (
                    <Plus className="text-gray-400 shrink-0 ml-4" />
                  )}
                </button>
                {openFaq === i && (
                  <div className="pl-6 pr-4 pb-4 text-gray-600 leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
