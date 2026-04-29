import React from 'react';
import { useModal } from '../context/ModalContext';
import { ChevronDown } from 'lucide-react';

const bbaMujData = {
  syllabus: [
    {
      semester: 1,
      subjects: ["Business and Management Functions", "Financial Accounting", "Microeconomics", "Entrepreneurship and Innovation Management", "Universal Human Values", "Office Automation Tools"]
    },
    {
      semester: 2,
      subjects: ["Macroeconomics", "Financial Management", "Organizational Behaviour", "Community Development", "Introduction to Python", "Statistics for Managers", "Business Communication"]
    },
    {
      semester: 3,
      subjects: ["Operations Management", "Human Resource Management", "Marketing Management", "Cost & Management Accounting", "Interview Skills and Etiquettes", "Business and Corporate Laws", "Business Environment"]
    },
    {
      semester: 4,
      subjects: ["Indian Financial System", "Business Research Methods", "Supply Chain Management", "E-Commerce", "Design Thinking (MLC)", "Environmental Science", "Technology Management"]
    },
    {
      semester: 5,
      core: ["Fundamentals of Business Analytics", "International Business Management"],
      specializations: {
        "HRM": ["Industrial Relations & Labour Laws", "Compensation Management", "Human Resource Planning & Development"],
        "Marketing": ["International Marketing", "Consumer Behavior", "Digital Marketing"],
        "Finance & Accounting": ["Financial Statement Analysis and Reporting", "Security Analysis and Portfolio Management", "Personal Financial Planning"],
        "Entrepreneurship Management & Family Business": ["Psychological Aspects of Entrepreneurs", "Growing the Family Business in the Global Environment", "Social Entrepreneurship"],
        "Data Analytics": ["Database Management System", "Digital Marketing", "Business Analytics for Decision Making"],
        "Retail and E-Commerce": ["IT in Retail", "Visual Merchandising", "Entrepreneurship in Retail Business"],
        "Digital Marketing": ["Introduction to Digital Media", "IT in Business", "Entrepreneurship and Digital Marketing"]
      }
    },
    {
      semester: 6,
      core: ["Strategic Management", "Management Information System", "Project"],
      specializations: {
        "HRM": ["International Human Resource Management", "Talent Management and Employee Retention", "HR Audit and Capital Management"],
        "Marketing": ["Sales & Distribution Management", "Advertising Management", "Green Marketing"],
        "Finance & Accounting": ["Mergers and Acquisitions", "Investment Banking & Financial Services", "Corporate Accounting"],
        "Entrepreneurship Management & Family Business": ["Marketing for Startups", "Entrepreneurship & Industry 4.0/5.0/6.0", "Scaling Excellence through Innovation & Incubation"],
        "Data Analytics": ["Social media and Web Analytics", "Data Mining and Warehousing", "Data Visualization with R"],
        "Retail and E-Commerce": ["Retail Logistics Management", "Digital Marketing for Retail Business", "Enterprise Resource Planning (ERP)"],
        "Digital Marketing": ["E-Marketing", "Advertising and Brand Management", "New Media and Social Media Spectrum"]
      }
    }
  ],
  electives: ["Human Resource Management", "Marketing", "Finance & Accounting", "Entrepreneurship Management & Family Business", "Data Analytics", "Retail and E-Commerce", "Digital Marketing"],
  careerOptions: {
    jobProfiles: ["Business Analytics", "Sales", "Search Engine Optimization", "Technical Product Management", "Research & Development Operations", "Brand Management", "E-commerce Management", "Business Administration", "Human Resource Management", "Marketing Management", "Wealth Management", "Entrepreneur"],
    industries: ["Retail & E-commerce", "Business Consulting", "Human Resources", "Real Estate", "Hospitality and Tourism", "Marketing & Advertising", "Supply Chain & Logistics", "Banking & Financial Services"]
  },
  courseFee: {
    full: "INR 1,39,500",
    semester: "INR 23,250",
    emi: "INR 3,875 /Month"
  },
  hiringPartners: [
    "https://marvelleducation.com/wp-content/uploads/Accenture.png",
    "https://marvelleducation.com/wp-content/uploads/AllStates.png",
    "https://marvelleducation.com/wp-content/uploads/Bajaj-Alliance.png",
    "https://marvelleducation.com/wp-content/uploads/Cardekho.png",
    "https://marvelleducation.com/wp-content/uploads/Colive.png",
    "https://marvelleducation.com/wp-content/uploads/DIAGEO.png",
    "https://marvelleducation.com/wp-content/uploads/EY.png",
    "https://marvelleducation.com/wp-content/uploads/Fincar.png",
    "https://marvelleducation.com/wp-content/uploads/Goldman-Sachs.png",
    "https://marvelleducation.com/wp-content/uploads/GRG-Health.png",
    "https://marvelleducation.com/wp-content/uploads/HDFC-ERGO.png",
    "https://marvelleducation.com/wp-content/uploads/Hexa-Health.png",
    "https://marvelleducation.com/wp-content/uploads/HP.png",
    "https://marvelleducation.com/wp-content/uploads/Infinity-Learn.png",
    "https://marvelleducation.com/wp-content/uploads/Jogo.png",
    "https://marvelleducation.com/wp-content/uploads/Lencekart.png",
    "https://marvelleducation.com/wp-content/uploads/LTIMintree.png",
    "https://marvelleducation.com/wp-content/uploads/Manipal-Hospitals.png",
    "https://marvelleducation.com/wp-content/uploads/Meddi-Assist.png",
    "https://marvelleducation.com/wp-content/uploads/Nobrocker.png",
    "https://marvelleducation.com/wp-content/uploads/PlanetSpark.png",
    "https://marvelleducation.com/wp-content/uploads/pregrad.png",
    "https://marvelleducation.com/wp-content/uploads/Quess.png",
    "https://marvelleducation.com/wp-content/uploads/rippeling.png",
    "https://marvelleducation.com/wp-content/uploads/russeltobin.png",
    "https://marvelleducation.com/wp-content/uploads/SBI-Securities.png",
    "https://marvelleducation.com/wp-content/uploads/SportDunia.png",
    "https://marvelleducation.com/wp-content/uploads/Sutherland.png",
    "https://marvelleducation.com/wp-content/uploads/Team-Lease.png"
  ]
};

export function BbaMujOverview() {
  const { openModal } = useModal();

  const handleApplyClick = (trigger: string = 'bba_muj_overview') => {
    openModal({
      course_name: 'BBA',
      course_degree: 'Bachelor of Business Administration',
      university: 'Manipal University Jaipur',
      university_code: 'MUJ',
      form_trigger: trigger,
      page_url: window.location.href,
    });
  };

  const row1Logos = bbaMujData.hiringPartners.slice(0, 15);
  const row2Logos = bbaMujData.hiringPartners.slice(15);

  return (
    <div className="mt-12 space-y-12">
      {/* Specializations Offered */}
      <section>
        <h3 className="text-2xl font-bold text-[#1A1A1A] mb-6">Specializations Offered</h3>
        <div className="flex flex-wrap gap-3">
          {bbaMujData.electives.map((elective, idx) => (
            <div key={idx} className="bg-white border border-gray-200 shadow-sm rounded-lg px-4 py-3 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#F5F5F5] flex items-center justify-center text-[#F26522]">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z"/>
                  <path d="M10.97 4.97a.235.235 0 0 0-.02.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-1.071-1.05z"/>
                </svg>
              </div>
              <span className="font-medium text-[#333333]">{elective}</span>
            </div>
          ))}
        </div>

        <div className="mt-6 bg-[#F5F5F5] p-6 rounded-xl border border-gray-200 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h4 className="font-bold text-[#1A1A1A]">Not sure which specialization to choose?</h4>
            <p className="text-sm text-[#666666]">Speak to our academic counselors to find the best fit for your career goals.</p>
          </div>
          <button onClick={() => handleApplyClick('specialization_counseling')} className="bg-[#F26522] hover:bg-[#D4551A] text-white px-6 py-2 rounded-lg font-semibold whitespace-nowrap transition-colors">
            Get Expert Counseling
          </button>
        </div>
      </section>

      {/* Potential Career Options */}
      <section>
        <h3 className="text-2xl font-bold text-[#1A1A1A] mb-6">Potential Career Options</h3>
        <div className="flex flex-col gap-8">
          <div>
            <h4 className="text-lg font-bold text-[#333333] mb-4">Job Profiles</h4>
            <div className="flex flex-wrap gap-2">
              {bbaMujData.careerOptions.jobProfiles.map((job, idx) => (
                <span key={idx} className="bg-[#F5F5F5] text-[#666666] px-3 py-1.5 rounded-full text-sm font-medium border border-gray-200">
                  {job}
                </span>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-lg font-bold text-[#333333] mb-4">Industries</h4>
            <div className="flex flex-wrap gap-2">
              {bbaMujData.careerOptions.industries.map((ind, idx) => (
                <span key={idx} className="bg-white text-[#666666] px-3 py-1.5 rounded-full text-sm font-medium border border-gray-200 shadow-sm">
                  {ind}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Course Fee */}
      <section>
        <h3 className="text-2xl font-bold text-[#1A1A1A] mb-6">Course Fee</h3>
        <div className="bg-gradient-to-r from-[#E6E6FA] to-[#D8BFD8] rounded-2xl p-8 relative overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
            <div className="bg-white/40 backdrop-blur-sm p-6 rounded-xl">
              <p className="text-sm text-[#333333] font-medium mb-1">Full course fee (Six semesters)</p>
              <p className="text-3xl font-bold text-[#1A1A1A]">{bbaMujData.courseFee.full}</p>
              <p className="text-xs text-[#666666] mt-1">Inclusive of all taxes</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <p className="text-sm text-[#333333] font-medium mb-1">Each semester fee</p>
              <p className="text-2xl font-bold text-[#1A1A1A]">{bbaMujData.courseFee.semester}</p>
              <p className="text-xs text-[#666666] mt-1">Inclusive of all taxes</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <p className="text-sm text-[#333333] font-medium mb-1">EMI starting at</p>
              <p className="text-2xl font-bold text-[#1A1A1A]">{bbaMujData.courseFee.emi}</p>
              <p className="text-xs text-[#666666] mt-1">Terms & conditions apply</p>
            </div>
          </div>
        </div>
        
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#F5F5F5] p-6 rounded-xl flex items-start gap-4">
            <div className="w-12 h-12 bg-[#FFB6C1] rounded-lg flex items-center justify-center flex-shrink-0 text-2xl">
              %
            </div>
            <div>
              <h4 className="font-bold text-[#1A1A1A] mb-1">No-cost EMI</h4>
              <p className="text-sm text-[#666666]">Hassle-free learning with no-cost EMIs, low interest rates, and flexible part-payment options.</p>
            </div>
          </div>
          <div className="bg-[#F5F5F5] p-6 rounded-xl flex items-start gap-4">
            <div className="w-12 h-12 bg-[#FFB6C1] rounded-lg flex items-center justify-center flex-shrink-0 text-2xl">
              🎓
            </div>
            <div>
              <h4 className="font-bold text-[#1A1A1A] mb-1">Manipal scholarship scheme</h4>
              <p className="text-sm text-[#666666] mb-2">Exclusive scholarships of up to 20% for various categories.</p>
              <button onClick={() => handleApplyClick('check_eligibility')} className="text-[#F26522] font-bold text-sm hover:underline flex items-center gap-1">
                Check your eligibility <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Hiring Partners */}
      <section>
        <h3 className="text-2xl font-bold text-[#1A1A1A] mb-6">Hiring Partners</h3>
        <div className="bg-white border border-gray-200 rounded-xl py-8 overflow-hidden logo-strip-container">
          <div className="flex overflow-hidden whitespace-nowrap w-full relative mb-8">
            <div className="flex gap-8 w-max logo-row-1">
              {[...row1Logos, ...row1Logos, ...row1Logos].map((logo, idx) => (
                <div key={idx} className="w-24 h-12 md:w-32 md:h-16 flex items-center justify-center flex-shrink-0">
                  <img src={logo} alt="Hiring Partner" className="max-w-full max-h-full object-contain" referrerPolicy="no-referrer" />
                </div>
              ))}
            </div>
          </div>
          <div className="flex overflow-hidden whitespace-nowrap w-full relative">
            <div className="flex gap-8 w-max logo-row-2">
              {[...row2Logos, ...row2Logos, ...row2Logos].map((logo, idx) => (
                <div key={idx} className="w-24 h-12 md:w-32 md:h-16 flex items-center justify-center flex-shrink-0">
                  <img src={logo} alt="Hiring Partner" className="max-w-full max-h-full object-contain" referrerPolicy="no-referrer" />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 bg-[#F5F5F5] p-6 rounded-xl border border-gray-200 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h4 className="font-bold text-[#1A1A1A]">Aiming for top companies?</h4>
            <p className="text-sm text-[#666666]">Join our program and get access to exclusive placement drives and career support.</p>
          </div>
          <button onClick={() => handleApplyClick('placement_support')} className="bg-[#F26522] hover:bg-[#D4551A] text-white px-6 py-2 rounded-lg font-semibold whitespace-nowrap transition-colors">
            Apply Now
          </button>
        </div>
      </section>
    </div>
  );
}

export function BbaMujCurriculum() {
  const { openModal } = useModal();

  const handleApplyClick = (trigger: string = 'bba_muj_curriculum') => {
    openModal({
      course_name: 'BBA',
      course_degree: 'Bachelor of Business Administration',
      university: 'Manipal University Jaipur',
      university_code: 'MUJ',
      form_trigger: trigger,
      page_url: window.location.href,
    });
  };

  return (
    <div className="space-y-12">
      <section>
        <h3 className="text-2xl font-bold text-[#1A1A1A] mb-6">Syllabus</h3>
        <div className="space-y-4">
          {bbaMujData.syllabus.map((sem, idx) => (
            <details key={idx} className="group bg-[#F5F5F5] rounded-lg border border-gray-200 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex items-center justify-between p-4 font-semibold text-[#1A1A1A] cursor-pointer">
                Semester {sem.semester}
                <ChevronDown className="transition-transform group-open:rotate-180 text-[#F26522]" size={20} />
              </summary>
              <div className="p-4 pt-0 border-t border-gray-200 mt-2">
                {sem.subjects ? (
                  <ul className="list-disc list-inside text-[#666666] space-y-2 mt-4 ml-2">
                    {sem.subjects.map((sub, i) => <li key={i}>{sub}</li>)}
                  </ul>
                ) : (
                  <div className="mt-4 ml-2">
                    <div className="mb-6">
                      <h5 className="font-bold text-[#333333] mb-2">Core Subjects</h5>
                      <ul className="list-disc list-inside text-[#666666] space-y-1">
                        {sem.core?.map((sub, i) => <li key={i}>{sub}</li>)}
                      </ul>
                    </div>
                    <div>
                      <h5 className="font-bold text-[#333333] mb-2">Specialization Subjects</h5>
                      <p className="text-sm text-[#666666] mb-4 italic">Choose one specialization (Subjects shown below)</p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {Object.entries(sem.specializations || {}).map(([spec, subjects], i) => (
                          <div key={i} className="bg-white p-4 rounded-lg border border-gray-100 shadow-sm">
                            <h6 className="font-semibold text-[#1A1A1A] text-sm mb-2">{spec}</h6>
                            <ul className="list-disc list-inside text-[#666666] text-sm space-y-1">
                              {subjects.map((sub, j) => <li key={j}>{sub}</li>)}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </details>
          ))}
        </div>
        
        <div className="mt-6 bg-[#F5F5F5] p-6 rounded-xl border border-gray-200 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h4 className="font-bold text-[#1A1A1A]">Want the complete syllabus?</h4>
            <p className="text-sm text-[#666666]">Fill the form to get the detailed curriculum delivered to your inbox.</p>
          </div>
          <button onClick={() => handleApplyClick('download_syllabus')} className="bg-[#F26522] hover:bg-[#D4551A] text-white px-6 py-2 rounded-lg font-semibold whitespace-nowrap transition-colors">
            Download Syllabus
          </button>
        </div>
      </section>
    </div>
  );
}
