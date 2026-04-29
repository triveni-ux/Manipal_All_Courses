import React from 'react';
import { useModal } from '../context/ModalContext';
import { ChevronDown } from 'lucide-react';

const bcaMujData = {
  syllabus: [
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
      core: ["Mobile Application Development", "Machine Learning", "Cloud Computing & Applications", "Machine Learning Lab", "Aptitude and Technical Development"],
      specializations: {
        "Cloud Computing": ["Distributed Systems"],
        "Data Science & Analytics": ["Big Data Analytics"],
        "Cyber Security": ["Ethical Hacking"]
      }
    },
    {
      semester: 6,
      core: ["Wireless Communication", "Unix and Shell Programming", "Big Data", "Unix and Shell Programming Lab", "Project"],
      specializations: {
        "Cloud Computing": ["Cloud Storage & Data Management"],
        "Data Science & Analytics": ["Data Visualization with Python"],
        "Cyber Security": ["Information Systems Security"]
      }
    }
  ],
  electives: ["Cloud Computing", "Data Science & Analytics", "Cyber Security"],
  careerOptions: {
    jobProfiles: ["Web Development", "Software Development", "System Administration", "Mobile App Development", "Gaming", "Network Administration", "Quality Assurance", "Technical Writing", "Technical Support", "System Analysis"],
    industries: ["E-commerce", "Human Resources", "Telecommunications", "Pharmaceuticals", "Tourism", "Database Management", "Education and Training", "Information Technology"]
  },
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
    <div className="mt-12 space-y-12">
      {/* Specializations Offered */}
      <section>
        <h3 className="text-2xl font-bold text-[#1A1A1A] mb-6">Specializations Offered</h3>
        <div className="flex flex-wrap gap-3">
          {bcaMujData.electives.map((elective, idx) => (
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
              {bcaMujData.careerOptions.jobProfiles.map((job, idx) => (
                <span key={idx} className="bg-[#F5F5F5] text-[#666666] px-3 py-1.5 rounded-full text-sm font-medium border border-gray-200">
                  {job}
                </span>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-lg font-bold text-[#333333] mb-4">Industries</h4>
            <div className="flex flex-wrap gap-2">
              {bcaMujData.careerOptions.industries.map((ind, idx) => (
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
              <p className="text-3xl font-bold text-[#1A1A1A]">{bcaMujData.courseFee.full}</p>
              <p className="text-xs text-[#666666] mt-1">Inclusive of all taxes</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <p className="text-sm text-[#333333] font-medium mb-1">Each semester fee</p>
              <p className="text-2xl font-bold text-[#1A1A1A]">{bcaMujData.courseFee.semester}</p>
              <p className="text-xs text-[#666666] mt-1">Inclusive of all taxes</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <p className="text-sm text-[#333333] font-medium mb-1">EMI starting at</p>
              <p className="text-2xl font-bold text-[#1A1A1A]">{bcaMujData.courseFee.emi}</p>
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
    </div>
  );
}

export function BcaMujCurriculum() {
  const { openModal } = useModal();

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

  return (
    <div className="space-y-12">
      <section>
        <h3 className="text-2xl font-bold text-[#1A1A1A] mb-6">Syllabus</h3>
        <div className="space-y-4">
          {bcaMujData.syllabus.map((sem, idx) => (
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
