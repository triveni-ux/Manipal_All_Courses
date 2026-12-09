import React, { useState } from 'react';
import { useModal } from '../context/ModalContext';
import { ChevronDown, CheckCircle } from 'lucide-react';

const bcaMujData = {
  about: {
    description: "This online BCA program covers foundational topics in computer applications, programming, databases, networking, and web technologies.",
    subDescription: "The curriculum is structured for online learning and may include academic resources, recorded lectures, and digital learning support, depending on university guidelines.",
    details: "Students can review specialization options, eligibility criteria, fee structure, and course details before applying through the respective university processes."
  },
  highlights: [
    "UGC Entitled Program",
    "NAAC Accredited University",
    "Online Learning Format",
    "Recorded Learning Resources",
    "Semester-Based Structure",
    "Specialization Options"
  ],
  topics: [
    "Programming Fundamentals",
    "Database Concepts",
    "Web Technologies",
    "Networking Basics",
    "Software Concepts",
    "Cybersecurity Basics",
    "Data Handling",
    "Application Development Concepts"
  ],
  syllabus: [
    /* ... keeping syllabus as is ... */
    {
      semester: 1,
      subjects: ["Fundamentals of Mathematics", "Technical Communication", "C Programming", "Fundamentals of Computers & Digital Systems", "Introduction to Web Programming", "Environmental Science", "C Programming Lab", "Web Programming Lab"]
    },
    {
      semester: 2,
      subjects: ["Basic Statistics and Probability", "Data Structures", "Database Management System", "Principle of Programming Languages", "Object-Oriented Programming using C++", "Database Management System Lab", "Data Structures using C++ Lab"]
    },
    {
      semester: 3,
      subjects: ["Computer Organization and Architecture", "Java Programming", "Data Communication & Protocols", "Operating Systems", "Artificial Intelligence for Problem Solving", "Java Programming Lab", "Operating System Lab"]
    },
    {
      semester: 4,
      subjects: ["Python Programming", "Software Engineering", "Data Mining & Visualization", "Introduction to Network Security", "Python Programming Lab", "Data Mining and Visualization Lab"]
    },
    {
      semester: 5,
      subjects: ["Mobile Application Development", "Machine Learning", "Cloud Computing & Applications", "Machine Learning Lab", "Aptitude and Technical Development", "Distributed Systems"],
      electives: ["Cloud Computing", "Data Science and Analytics", "Cyber Security"]
    },
    {
      semester: 6,
      subjects: ["Wireless Communication", "Unix and Shell Programming", "Big Data", "Unix and Shell Programming Lab", "Project", "Cloud Storage & Data Management"],
      electives: ["Cloud Computing", "Data Science and Analytics", "Cyber Security"]
    }
  ],
  electives: ["Cloud Computing", "Data Science & Analytics", "Cyber Security"],
  courseFee: {
    full: "INR 1,39,500",
    semester: "INR 23,250",
    emi: "INR 3,875 /Month"
  }
};

export function BcaMujOverview() {
  const { openModal } = useModal();

  const handleApplyClick = (trigger: string = 'bca_muj_overview') => {
    openModal({
      course_name: 'BCA',
      course_degree: 'Bachelor of Computer Applications',
      university: 'Manipal University Jaipur',
      university_code: 'MUJ',
      form_trigger: trigger,
      page_url: window.location.href,
    });
  };

  return (
    <div className="space-y-12">
      {/* About the Program */}
      <section>
        <h2 className="text-2xl font-bold text-[#0B1B19] mb-6">About the Program</h2>
        <div className="prose max-w-none text-[#666666]">
          <p className="mb-4">{bcaMujData.about.description}</p>
          <p className="mb-4">{bcaMujData.about.subDescription}</p>
          <p>{bcaMujData.about.details}</p>
        </div>
      </section>

      {/* Key Highlights */}
      <section>
        <h3 className="text-xl font-bold text-[#0B1B19] mb-6">Key Highlights</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {bcaMujData.highlights.map((highlight, idx) => (
            <div key={idx} className="flex items-center gap-3 bg-[#EDF7F4] p-4 rounded-lg">
              <CheckCircle className="text-[#0F766E] flex-shrink-0" size={20} />
              <span className="font-semibold text-[#0B1B19] flex-1 min-w-0 break-words leading-tight">{highlight}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Specializations Offered */}
      <section>
        <h3 className="text-2xl font-bold text-[#0B1B19] mb-6">Specializations Offered</h3>
        <div className="flex flex-wrap gap-3">
          {bcaMujData.electives.map((elective, idx) => (
            <div key={idx} className="bg-white border border-gray-200 shadow-sm rounded-lg px-4 py-3 flex items-center gap-3">
              <span className="font-medium text-[#333333]">{elective}</span>
            </div>
          ))}
        </div>

        <div className="mt-6 bg-[#EDF7F4] p-6 rounded-xl border border-gray-200 flex flex-col md:flex-row items-center justify-between gap-4">
          <h4 className="font-bold text-[#0B1B19]">Not sure which specialization to choose?</h4>
          <button onClick={() => handleApplyClick('specialization_counseling')} className="bg-[#0F766E] hover:bg-[#115E59] text-white px-6 py-2 rounded-lg font-semibold whitespace-nowrap transition-colors">
            Get Expert Counselling
          </button>
        </div>
      </section>

      {/* Topics & Learning Areas */}
      <section>
        <h3 className="text-2xl font-bold text-[#0B1B19] mb-6">Topics & Learning Areas</h3>
        <div className="flex flex-wrap gap-2">
          {bcaMujData.topics.map((topic, idx) => (
            <span key={idx} className="bg-[#EDF7F4] text-[#666666] px-3 py-1.5 rounded-full text-sm font-medium border border-gray-200">
              {topic}
            </span>
          ))}
        </div>
      </section>

      {/* Course Fee */}
      <section>
        <h3 className="text-2xl font-bold text-[#0B1B19] mb-6">Course Fee</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#F2FAF7] p-6 rounded-xl border border-gray-200">
            <p className="text-sm text-[#333333] font-medium">Full course fee</p>
            <p className="text-2xl font-bold text-[#0B1B19]">{bcaMujData.courseFee.full}</p>
          </div>
          <div className="bg-[#F2FAF7] p-6 rounded-xl border border-gray-200">
            <p className="text-sm text-[#333333] font-medium">Semester fee</p>
            <p className="text-2xl font-bold text-[#0B1B19]">{bcaMujData.courseFee.semester}</p>
          </div>
          <div className="bg-[#F2FAF7] p-6 rounded-xl border border-gray-200">
            <p className="text-sm text-[#333333] font-medium">EMI starting at</p>
            <p className="text-2xl font-bold text-[#0B1B19]">{bcaMujData.courseFee.emi}</p>
          </div>
        </div>
        <div className="mt-4 text-sm text-[#666666]">
          EMI options available* <br />
          *Subject to eligibility and financing partner terms.
        </div>

        <div className="mt-8 bg-[#EDF7F4] p-6 rounded-xl">
          <h4 className="font-bold text-[#0B1B19] mb-2">Scholarships & Fee Information</h4>
          <p className="text-sm text-[#666666]">
            Eligible learners may review available scholarship or fee concession information 
            as per university policies and applicable criteria.
          </p>
        </div>
      </section>

      {/* Coursera Access Value Add */}
      <section className="bg-gradient-to-r from-teal-900 to-teal-700 rounded-xl p-8 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-20">
          <svg width="120" height="120" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <div className="relative z-10">
          <h3 className="text-2xl font-bold mb-2">Get Coursera Access At 70% Off</h3>
          <p className="mb-6 opacity-90 max-w-2xl">Access 10,000+ courses from top global universities and companies. Enhance your degree with industry-recognized certifications.</p>
          
          <div className="flex flex-wrap gap-4 items-center mb-6">
            <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg font-semibold">Top Universities</div>
            <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg font-semibold">Essential Domains</div>
            <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg font-semibold">Skills You'll Learn</div>
          </div>

          <div className="flex flex-wrap gap-3">
             {/* Mocking university logos with text for now to keep it simple, since we don't have actual image assets */}
             <span className="bg-white text-blue-900 font-bold px-3 py-1.5 rounded text-sm">UCI</span>
             <span className="bg-white text-blue-900 font-bold px-3 py-1.5 rounded text-sm">AWS</span>
             <span className="bg-white text-blue-900 font-bold px-3 py-1.5 rounded text-sm">Sydney</span>
             <span className="bg-white text-blue-900 font-bold px-3 py-1.5 rounded text-sm">CalArts</span>
          </div>
        </div>
      </section>

      {/* Admission Process */}
      <section>
        <h3 className="text-2xl font-bold text-[#0B1B19] mb-8">Admission Process</h3>
        <div className="relative">
          <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-200 -translate-y-1/2 hidden md:block z-0"></div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
            {[
              { step: "1", title: "Application", desc: "Fill in your basic, education & work experience-related details and pay the application fee." },
              { step: "2", title: "Fee payment", desc: "Pay the admission fee for the first semester/year or full program." },
              { step: "3", title: "Document upload", desc: "Upload supporting documents & submit your application." },
              { step: "4", title: "University approval", desc: "The university will evaluate your documents to confirm your admission." }
            ].map((process, idx) => (
              <div key={idx} className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-[#0F766E] text-white flex items-center justify-center font-bold text-xl mb-4 shadow-lg ring-4 ring-white">
                  {process.step}
                </div>
                <h4 className="font-bold text-[#0B1B19] mb-2">{process.title}</h4>
                <p className="text-sm text-[#666666] leading-relaxed">{process.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}


export function BcaMujCurriculum() {
  const { openModal } = useModal();
  const [activeYear, setActiveYear] = useState(1);

  const handleApplyClick = (trigger: string = 'bca_muj_curriculum') => {
    openModal({
      course_name: 'BCA',
      course_degree: 'Bachelor of Computer Applications',
      university: 'Manipal University Jaipur',
      university_code: 'MUJ',
      form_trigger: trigger,
      page_url: window.location.href,
    });
  };

  const currentYearSemesters = bcaMujData.syllabus.filter(sem => 
    Math.ceil(sem.semester / 2) === activeYear
  );

  return (
    <div className="space-y-12">
      <section>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold text-[#0B1B19]">Syllabus</h3>
          <div className="flex gap-2">
            {[1, 2, 3].map(year => (
              <button
                key={year}
                onClick={() => setActiveYear(year)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                  activeYear === year 
                    ? 'bg-[#0B1B19] text-white' 
                    : 'bg-white text-[#666666] border border-gray-200 hover:bg-gray-50'
                }`}
              >
                Year {year}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {currentYearSemesters.map((sem, idx) => (
            <div key={idx} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="bg-[#CCFBF1] px-6 py-3 border-b border-gray-100">
                <h4 className="font-bold text-[#0F766E]">Semester {sem.semester}</h4>
              </div>
              <div className="p-6">
                <h5 className="font-bold text-[#0B1B19] mb-4 text-lg">Core Subjects</h5>
                <ul className="space-y-3">
                  {sem.subjects.map((sub, i) => (
                    <li key={i} className="flex gap-3 text-[#4A4A4A]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0F766E] flex-shrink-0 mt-2"></span>
                      <span>{sub}</span>
                    </li>
                  ))}
                </ul>

                {'electives' in sem && (
                  <div className="mt-8 border-t border-gray-100 pt-6">
                    <h5 className="font-bold text-[#0B1B19] mb-2 text-lg">Elective/Specialization</h5>
                    <p className="text-sm text-[#666666] mb-4 italic">Choose one specialization</p>
                    <ul className="space-y-3">
                      {sem.electives.map((elec, i) => (
                        <li key={i} className="flex gap-3 text-[#4A4A4A]">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#0F766E] flex-shrink-0 mt-2"></span>
                          <span>{elec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-8 bg-[#EDF7F4] p-6 rounded-xl border border-gray-200 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h4 className="font-bold text-[#0B1B19]">Want the complete syllabus?</h4>
            <p className="text-sm text-[#666666]">Fill the form to get the detailed curriculum delivered to your inbox.</p>
          </div>
          <button onClick={() => handleApplyClick('download_syllabus')} className="bg-[#0F766E] hover:bg-[#115E59] text-white px-6 py-2 rounded-lg font-semibold whitespace-nowrap transition-colors flex items-center gap-2">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M21 15V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M7 10L12 15L17 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M12 15V3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Download Syllabus
          </button>
        </div>
      </section>
    </div>
  );
}
