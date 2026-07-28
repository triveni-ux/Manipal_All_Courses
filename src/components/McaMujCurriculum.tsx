import React from 'react';
import { useModal } from '../context/ModalContext';
import { ChevronDown } from 'lucide-react';

const mcaMujData = {
  syllabus: [
    {
      semester: 1,
      subjects: [
        "Mathematics for Computing",
        "Business Communication",
        "Problem Solving using C",
        "Operating Systems",
        "Software Engineering"
      ]
    },
    {
      semester: 2,
      subjects: [
        "Database Management with Structured Query Language",
        "Data Analytics and Visualization with Python",
        "Object Oriented Programming with Java",
        "Data Structures and Algorithms"
      ]
    },
    {
      semester: 3,
      subjects: [
        "Software Testing and Analysis",
        "Web Technologies",
        "Mobile Computing",
        "Machine Learning Methods",
        "Research Methodology and Technical Communication"
      ]
    },
    {
      semester: 4,
      specializations: {
        "AI & ML": [
          "Deep Learning Principles and Applications",
          "Artificial Intelligence",
          "Big Data Analytics",
          "Computer Vision"
        ],
        "Cloud Computing": [
          "Cloud Infrastructure and Services",
          "Cloud Security",
          "Distributed Computing",
          "Virtualization Technologies"
        ],
        "Cybersecurity": [
          "Network Security",
          "Cryptography",
          "Ethical Hacking",
          "Information Security Management"
        ],
        "Full Stack Development": [
          "Frontend Web Development",
          "Backend Development",
          "API Design and Implementation",
          "DevOps and Deployment"
        ]
      }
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
                {'subjects' in sem ? (
                  <ul className="list-disc list-inside text-[#666666] space-y-2 mt-4 ml-2">
                    {sem.subjects.map((sub, i) => <li key={i}>{sub}</li>)}
                  </ul>
                ) : (
                  <div className="mt-4 ml-2">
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
