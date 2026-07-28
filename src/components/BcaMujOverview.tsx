import React from 'react';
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
      subjects: ["Mobile Application Development", "Machine Learning", "Cloud Computing & Applications", "Machine Learning Lab", "Aptitude and Technical Development"]
    },
    {
      semester: 6,
      subjects: ["Wireless Communication", "Unix and Shell Programming", "Big Data", "Unix and Shell Programming Lab", "Project"]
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
        <h2 className="text-2xl font-bold text-[#1A1A1A] mb-6">About the Program</h2>
        <div className="prose max-w-none text-[#666666]">
          <p className="mb-4">{bcaMujData.about.description}</p>
          <p className="mb-4">{bcaMujData.about.subDescription}</p>
          <p>{bcaMujData.about.details}</p>
        </div>
      </section>

      {/* Key Highlights */}
      <section>
        <h3 className="text-xl font-bold text-[#1A1A1A] mb-6">Key Highlights</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {bcaMujData.highlights.map((highlight, idx) => (
            <div key={idx} className="flex items-center gap-3 bg-[#F5F5F5] p-4 rounded-lg">
              <CheckCircle className="text-[#F26522] flex-shrink-0" size={20} />
              <span className="font-semibold text-[#1A1A1A] flex-1 min-w-0 break-words leading-tight">{highlight}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Specializations Offered */}
      <section>
        <h3 className="text-2xl font-bold text-[#1A1A1A] mb-6">Specializations Offered</h3>
        <div className="flex flex-wrap gap-3">
          {bcaMujData.electives.map((elective, idx) => (
            <div key={idx} className="bg-white border border-gray-200 shadow-sm rounded-lg px-4 py-3 flex items-center gap-3">
              <span className="font-medium text-[#333333]">{elective}</span>
            </div>
          ))}
        </div>

        <div className="mt-6 bg-[#F5F5F5] p-6 rounded-xl border border-gray-200 flex flex-col md:flex-row items-center justify-between gap-4">
          <h4 className="font-bold text-[#1A1A1A]">Not sure which specialization to choose?</h4>
          <button onClick={() => handleApplyClick('specialization_counseling')} className="bg-[#F26522] hover:bg-[#D4551A] text-white px-6 py-2 rounded-lg font-semibold whitespace-nowrap transition-colors">
            Get Expert Counselling
          </button>
        </div>
      </section>

      {/* Topics & Learning Areas */}
      <section>
        <h3 className="text-2xl font-bold text-[#1A1A1A] mb-6">Topics & Learning Areas</h3>
        <div className="flex flex-wrap gap-2">
          {bcaMujData.topics.map((topic, idx) => (
            <span key={idx} className="bg-[#F5F5F5] text-[#666666] px-3 py-1.5 rounded-full text-sm font-medium border border-gray-200">
              {topic}
            </span>
          ))}
        </div>
      </section>

      {/* Course Fee */}
      <section>
        <h3 className="text-2xl font-bold text-[#1A1A1A] mb-6">Course Fee</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#F9F9F9] p-6 rounded-xl border border-gray-200">
            <p className="text-sm text-[#333333] font-medium">Full course fee</p>
            <p className="text-2xl font-bold text-[#1A1A1A]">{bcaMujData.courseFee.full}</p>
          </div>
          <div className="bg-[#F9F9F9] p-6 rounded-xl border border-gray-200">
            <p className="text-sm text-[#333333] font-medium">Semester fee</p>
            <p className="text-2xl font-bold text-[#1A1A1A]">{bcaMujData.courseFee.semester}</p>
          </div>
          <div className="bg-[#F9F9F9] p-6 rounded-xl border border-gray-200">
            <p className="text-sm text-[#333333] font-medium">EMI starting at</p>
            <p className="text-2xl font-bold text-[#1A1A1A]">{bcaMujData.courseFee.emi}</p>
          </div>
        </div>
        <div className="mt-4 text-sm text-[#666666]">
          EMI options available* <br />
          *Subject to eligibility and financing partner terms.
        </div>

        <div className="mt-8 bg-[#F5F5F5] p-6 rounded-xl">
          <h4 className="font-bold text-[#1A1A1A] mb-2">Scholarships & Fee Information</h4>
          <p className="text-sm text-[#666666]">
            Eligible learners may review available scholarship or fee concession information 
            as per university policies and applicable criteria.
          </p>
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
                {'subjects' in sem ? (
                  <ul className="list-disc list-inside text-[#666666] space-y-2 mt-4 ml-2">
                    {sem.subjects.map((sub, i) => <li key={i}>{sub}</li>)}
                  </ul>
                ) : (
                  <div className="mt-4 ml-2">
                    <div className="mb-6">
                      <h5 className="font-bold text-[#333333] mb-2">Core Subjects</h5>
                      <ul className="list-disc list-inside text-[#666666] space-y-1">
                        {(sem as any).core?.map((sub: string, i: number) => <li key={i}>{sub}</li>)}
                      </ul>
                    </div>
                    <div>
                      <h5 className="font-bold text-[#333333] mb-2">Specialization Subjects</h5>
                      <p className="text-sm text-[#666666] mb-4 italic">Choose one specialization (Subjects shown below)</p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {Object.entries((sem as any).specializations || {}).map(([spec, subjects], i) => (
                          <div key={i} className="bg-white p-4 rounded-lg border border-gray-100 shadow-sm">
                            <h6 className="font-semibold text-[#1A1A1A] text-sm mb-2">{spec}</h6>
                            <ul className="list-disc list-inside text-[#666666] text-sm space-y-1">
                              {(subjects as string[]).map((sub, j) => <li key={j}>{sub}</li>)}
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
