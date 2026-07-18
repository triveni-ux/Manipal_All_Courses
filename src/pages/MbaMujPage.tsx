import React, { useState } from 'react';
import { useModal } from '../context/ModalContext';
import { CheckCircle, Download, FileText, Briefcase, GraduationCap, ChevronDown, ChevronUp } from 'lucide-react';
import { IMAGES } from '../data/images';

export function MbaMujPage() {
  const { openModal } = useModal();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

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
          backgroundImage: `linear-gradient(to right, rgba(0, 0, 0, 0.85) 0%, rgba(0, 0, 0, 0.6) 60%, rgba(0, 0, 0, 0.3) 100%), url('https://lh3.googleusercontent.com/d/1Tw3wRRz8k__Qb82uvqN9KR-In9wjNLvx=w1600')` 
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

              <div className="inline-block bg-[#F26522]/90 text-white text-xs font-semibold px-4 py-2 rounded shadow-sm backdrop-blur-sm">
                Applications closing in: 2d 7h 13m 16s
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
          <h2 className="text-3xl font-bold text-[#1A1A1A] mb-10">Accreditations & Recognitions</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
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
              <div key={i} className="bg-[#FAFAFA] border border-gray-100 rounded-xl p-6 flex flex-col items-center justify-center text-center shadow-sm hover:shadow-md transition-shadow">
                <h3 className={`font-bold text-lg mb-1 ${acc.color}`}>{acc.title}</h3>
                <p className="text-xs text-gray-500">{acc.sub}</p>
              </div>
            ))}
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
              
              <div className="border-l-4 border-white pl-4">
                <h3 className="text-xl font-bold text-white">Additional Learning Resources Included</h3>
              </div>
            </div>
            
            <div className="lg:w-2/5 relative z-10 flex justify-end items-end w-full px-10 lg:px-0">
              <div className="relative">
                 <img src={IMAGES.abd} alt="AB de Villiers" className="w-full max-w-[400px] h-auto rounded-xl object-cover object-top" referrerPolicy="no-referrer" />
                 <p className="absolute bottom-2 left-0 right-0 text-center text-[8px] text-white/70 px-4">
                   Former cricketer AB de Villiers has been featured in promotional campaigns associated with Online Manipal's online learning initiatives.
                 </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specializations */}
      <section className="py-16 bg-[#FAFAFA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-[#1A1A1A] mb-4">Choose from 13 MBA Specializations</h2>
          <p className="text-gray-600 mb-12 max-w-3xl mx-auto">
            Explore a diverse range of specialization options designed to support different business, management, and industry interests.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-12 text-left">
            {specializations.map((spec, i) => (
              <div key={i} className="bg-white border border-gray-100 rounded-lg p-5 shadow-sm flex items-center justify-between hover:shadow-md transition-shadow">
                <span className="font-semibold text-[#1A1A1A] text-sm pr-4">{spec}</span>
                <span className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-[10px] text-gray-500 font-bold shrink-0">
                  {i + 1}
                </span>
              </div>
            ))}
          </div>
          
          <button 
            onClick={() => handleApplyClick('mba_syllabus')}
            className="bg-[#F26522] hover:bg-[#D4551A] text-white px-8 py-3 rounded-md font-bold transition-colors shadow-lg"
          >
            Download Detailed Syllabus
          </button>
          <p className="text-xs text-gray-500 mt-4">Get the complete semester-wise curriculum for all specializations</p>
        </div>
      </section>

      {/* Student Support Services */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-[#1A1A1A] mb-4">Student Support Services</h2>
          <p className="text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
            Some university programs may provide student support resources such as resume guidance, interview preparation sessions, and access to career-related resources, depending on the respective university offerings.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-[#FAFAFA] rounded-2xl p-8 border border-gray-100">
              <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <FileText className="text-blue-500" size={32} />
              </div>
              <h3 className="font-bold text-lg mb-3">Resume Guidance</h3>
              <p className="text-sm text-gray-600">Support for preparing professional resumes and profiles.</p>
            </div>
            <div className="bg-[#FAFAFA] rounded-2xl p-8 border border-gray-100">
              <div className="w-16 h-16 bg-orange-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <GraduationCap className="text-orange-500" size={32} />
              </div>
              <h3 className="font-bold text-lg mb-3">Interview Preparation</h3>
              <p className="text-sm text-gray-600">Sessions and learning resources related to interview readiness.</p>
            </div>
            <div className="bg-[#FAFAFA] rounded-2xl p-8 border border-gray-100">
              <div className="w-16 h-16 bg-purple-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <Briefcase className="text-purple-500" size={32} />
              </div>
              <h3 className="font-bold text-lg mb-3">Career Resources</h3>
              <p className="text-sm text-gray-600">Access to career-related resources and program support services where applicable.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Fee Structure */}
      <section className="py-16 bg-[#FAFAFA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#F26522] rounded-3xl p-8 lg:p-12 flex flex-col lg:flex-row items-center justify-between gap-10 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl"></div>
            
            <div className="lg:w-1/2 relative z-10 text-white">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">Affordable & Flexible Fee Structure</h2>
              <p className="text-white/90 mb-8 text-lg">
                Flexible payment options and scholarship benefits may be available for eligible students as per university policies.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-white" size={24} />
                  <span className="font-semibold text-lg">No Cost EMI Available</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-white" size={24} />
                  <span className="font-semibold text-lg">Scholarships for Defense, Differently Abled & Eligible Students</span>
                </div>
              </div>
            </div>
            
            <div className="lg:w-2/5 w-full relative z-10">
              <div className="bg-white rounded-2xl p-8 text-center shadow-2xl">
                <p className="text-gray-500 text-sm font-bold uppercase tracking-wider mb-2">STARTING AT JUST</p>
                <h3 className="text-5xl font-extrabold text-[#F26522] mb-1">₹6,198</h3>
                <p className="text-gray-500 text-sm mb-4">per month (EMI)</p>
                
                <button 
                  onClick={() => handleApplyClick('mba_fee_details')}
                  className="w-full bg-[#F26522] hover:bg-[#D4551A] text-white py-4 rounded-xl font-bold text-lg transition-colors shadow-lg"
                >
                  Get complete fee details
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
            onClick={() => handleApplyClick('mba_cert_brochure')}
            className="bg-[#F26522] hover:bg-[#D4551A] text-white px-8 py-3 rounded-md font-bold transition-colors shadow-lg"
          >
            Download Brochure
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
    </div>
  );
}
