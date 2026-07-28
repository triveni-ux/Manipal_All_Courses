import React from 'react';
import { useModal } from '../context/ModalContext';
import { ChevronDown } from 'lucide-react';

const mcaMujData = {
  syllabus: [
    {
      semester: 1,
      subjects: [
        "Fundamentals of Computer",
        "Fundamental of Mathematics",
        "Discrete Mathematics and Graph Theory",
        "Python Programming",
        "Programming & Problem-Solving using C",
        "Relational Database Management System",
        "Data Visualization",
        "Relational Database Management - Lab",
        "Programming & Problem-Solving using C - Lab",
        "Python Programming - Lab"
      ]
    },
    {
      semester: 2,
      subjects: [
        "Computer Networks & Protocols",
        "Object Oriented Programming using JAVA",
        "Operating System",
        "Data Structure and Algorithms",
        "Computer Architecture",
        "Object Oriented Programming using JAVA - Lab",
        "Data Structure and Algorithms - Lab"
      ],
      electives: [
        "AI & ML",
        "AI and Data Science",
        "Cloud Computing",
        "Cyber Security",
        "Comprehensive Emerging Technologies"
      ]
    },
    {
      semester: 3,
      subjects: [
        "Unix & Shell Programming",
        "Web Technology",
        "Software Engineering & Project Management",
        "Unix & Shell Programming - Lab",
        "Web Technology - Lab",
        "Categorical Data Analysis and Generalized Linear Models",
        "Deep Learning and Text Mining"
      ],
      electives: [
        "AI & ML",
        "AI and Data Science",
        "Cloud Computing",
        "Cyber Security",
        "Comprehensive Emerging Technologies"
      ]
    },
    {
      semester: 4,
      subjects: [
        "Mobile Application Development",
        "Project Work",
        "Applied Data Analytics"
      ],
      electives: [
        "AI & ML",
        "AI and Data Science",
        "Cloud Computing",
        "Cyber Security",
        "Comprehensive Emerging Technologies"
      ]
    }
  ]
};

export function McaMujCurriculum() {
  const { openModal } = useModal();

  const handleApplyClick = (trigger: string = 'mca_muj_curriculum') => {
    openModal({
      course_name: 'MCA',
      course_degree: 'Master of Computer Applications',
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
          {mcaMujData.syllabus.map((sem, idx) => (
            <details key={idx} className="group bg-[#F5F5F5] rounded-lg border border-gray-200 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex items-center justify-between p-4 font-semibold text-[#1A1A1A] cursor-pointer">
                Semester {sem.semester}
                <ChevronDown className="transition-transform group-open:rotate-180 text-[#F26522]" size={20} />
              </summary>
              <div className="p-4 pt-0 border-t border-gray-200 mt-2">
                <div className="mt-4 ml-2">
                  <h5 className="font-bold text-[#333333] mb-2">Core Subjects</h5>
                  <ul className="list-disc list-inside text-[#666666] space-y-2">
                    {sem.subjects.map((sub, i) => <li key={i}>{sub}</li>)}
                  </ul>

                  {'electives' in sem && (
                    <div className="mt-6">
                      <h5 className="font-bold text-[#333333] mb-2">Elective/Specialization</h5>
                      <p className="text-sm text-[#666666] mb-3 italic">Choose one specialization</p>
                      <ul className="list-disc list-inside text-[#666666] space-y-2">
                        {sem.electives.map((elec, i) => <li key={i}>{elec}</li>)}
                      </ul>
                    </div>
                  )}
                </div>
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
