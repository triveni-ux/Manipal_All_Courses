import React, { useState } from 'react';
import { Download, BookOpen, Check, Building2, Calendar, CreditCard, ChevronRight, FileText } from 'lucide-react';
import { IMAGES } from '../../data/images';

interface MarketingCurriculumProps {
  onDownloadCurriculum: (universityName: string) => void;
}

export function MarketingCurriculumSection({ onDownloadCurriculum }: MarketingCurriculumProps) {
  const [activeSemester, setActiveSemester] = useState(1);

  const careerRoles = [
    { path: "Brand Management", role: "Brand Manager", salary: "Rs. 6 - 15 LPA" },
    { path: "Digital Marketing", role: "Digital Marketing Manager", salary: "Rs. 6 - 14 LPA" },
    { path: "Product Marketing", role: "Product Marketing Manager", salary: "Rs. 8 - 18 LPA" },
    { path: "Sales & Business Development", role: "Sales Manager", salary: "Rs. 5 - 12 LPA" },
    { path: "Market Research", role: "Marketing Research Analyst", salary: "Rs. 4 - 9 LPA" },
    { path: "Consulting", role: "Marketing Consultant", salary: "Rs. 7 - 16 LPA" },
    { path: "Product Management", role: "Product Manager", salary: "Rs. 9 - 20 LPA" },
    { path: "Advertising & PR", role: "Public Relations Manager", salary: "Rs. 5 - 11 LPA" }
  ];

  const semesterData = [
    {
      sem: 1,
      title: "Semester 1: Foundation of Management & Business",
      subjects: [
        "Principles of Management",
        "Managerial Economics",
        "Accounting for Managers",
        "Business Communication",
        "Organisational Behaviour",
        "Marketing Management I"
      ]
    },
    {
      sem: 2,
      title: "Semester 2: Advanced Core & Research Methods",
      subjects: [
        "Marketing Management II",
        "Consumer Behaviour",
        "Sales & Distribution Management",
        "Business Research Methods",
        "Financial Management",
        "Human Resource Management"
      ]
    },
    {
      sem: 3,
      title: "Semester 3 (Specialization): Brand & Digital Strategy",
      isSpecialization: true,
      subjects: [
        "Brand Management",
        "Integrated Marketing Communication",
        "Digital Marketing",
        "Marketing Analytics",
        "Retail Marketing",
        "Strategic Management"
      ]
    },
    {
      sem: 4,
      title: "Semester 4 (Specialization): Global Markets & Capstone",
      isSpecialization: true,
      subjects: [
        "International Marketing",
        "Services Marketing",
        "Product & Pricing Strategy",
        "Marketing Capstone Project",
        "Elective I (Applied Domain)",
        "Elective II (Industry Case Study)"
      ]
    }
  ];

  const universities = [
    {
      name: "Manipal University Jaipur",
      logo: IMAGES.mujLogo || "/images/muj_jaipur_logo.svg",
      image: "https://marvelleducation.com/wp-content/uploads/manipal-university-jaipur-featured-2.jpg",
      accreditation: "NAAC A+ | UGC-Entitled",
      duration: "24 Months",
      emi: "Flexible EMI Available",
      batch: "Upcoming 2026 Batch"
    },
    {
      name: "Amity University Online",
      logo: "https://admissions.marvelleducation.com/assets/images/logo.png",
      image: "https://lh3.googleusercontent.com/d/1Tw3wRRz8k__Qb82uvqN9KR-In9wjNLvx=w1600",
      accreditation: "NAAC A+ | UGC-Entitled | QS Ranked",
      duration: "24 Months",
      emi: "Easy Monthly Instalments",
      batch: "Admissions Open"
    },
    {
      name: "Arka Jain University",
      logo: "https://admissions.marvelleducation.com/assets/images/logo.png",
      image: "https://lh3.googleusercontent.com/d/1Tw3wRRz8k__Qb82uvqN9KR-In9wjNLvx=w1600",
      accreditation: "NAAC Accredited | UGC-Entitled",
      duration: "24 Months",
      emi: "Affordable No-Cost EMI",
      batch: "Upcoming Batch"
    },
    {
      name: "GLA University Online",
      logo: "https://admissions.marvelleducation.com/assets/images/logo.png",
      image: "https://marvelleducation.com/wp-content/uploads/manipal-university-jaipur-featured-2.jpg",
      accreditation: "NAAC A+ | UGC-Entitled",
      duration: "24 Months",
      emi: "Low EMI Schemes",
      batch: "Upcoming Intake"
    },
    {
      name: "Sikkim Manipal University",
      logo: IMAGES.smuLogo || "/images/smu-logo.svg",
      image: "https://marvelleducation.com/wp-content/uploads/manipal-university-jaipur-featured-2.jpg",
      accreditation: "NAAC A+ | UGC-Entitled | Pioneer in Distance/Online",
      duration: "24 Months",
      emi: "No-Cost EMI Options",
      batch: "Registrations Active"
    }
  ];

  return (
    <div className="space-y-16 py-12">
      {/* Section 5: Career Opportunities */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1A1A1A] mb-3">
            Career Opportunities: What Can You Do After an Online MBA in Marketing?
          </h2>
          <div className="w-16 h-1 bg-[#F26522] mx-auto rounded-full mb-3"></div>
          <p className="text-sm sm:text-base text-gray-600">
            Graduates can access high-impact corporate, digital agency, FMCG, and tech leadership paths across India and internationally.
          </p>
        </div>

        <div className="overflow-x-auto bg-white rounded-xl shadow-sm border border-gray-200">
          <table className="min-w-full divide-y divide-gray-200 text-left text-sm">
            <thead className="bg-[#F8F9FA]">
              <tr>
                <th scope="col" className="px-6 py-4 font-bold text-[#1A1A1A] text-xs uppercase tracking-wider">Career Path</th>
                <th scope="col" className="px-6 py-4 font-bold text-[#1A1A1A] text-xs uppercase tracking-wider">Example Role</th>
                <th scope="col" className="px-6 py-4 font-bold text-[#F26522] text-xs uppercase tracking-wider">Indicative Salary Range (p.a.)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 bg-white">
              {careerRoles.map((item, i) => (
                <tr key={i} className="hover:bg-orange-50/40 transition-colors">
                  <td className="px-6 py-4 font-semibold text-gray-900 flex items-center gap-2">
                    <ChevronRight size={14} className="text-[#F26522]" /> {item.path}
                  </td>
                  <td className="px-6 py-4 text-gray-700 font-medium">{item.role}</td>
                  <td className="px-6 py-4 font-bold text-[#F26522] whitespace-nowrap">{item.salary}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-xs text-gray-500 italic text-center">
          * Salary ranges are indicative, compiled from published industry salary benchmarking sources for MBA Marketing graduates in India, and vary by city, employer and experience.
        </p>
      </section>

      {/* Section 6: Curriculum */}
      <section className="bg-[#FAFAFA] py-14 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <div className="inline-block bg-[#F26522]/10 text-[#F26522] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2">
              Industry-Aligned Syllabus
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1A1A1A] mb-3">
              Comprehensive Semester-Wise Curriculum
            </h2>
            <div className="w-16 h-1 bg-[#F26522] mx-auto rounded-full mb-3"></div>
            <p className="text-sm sm:text-base text-gray-600">
              Semester-wise structure designed by industry experts (indicative; may vary slightly by university).
            </p>
          </div>

          {/* Semester Selector Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {semesterData.map((s) => (
              <button
                key={s.sem}
                onClick={() => setActiveSemester(s.sem)}
                className={`px-5 py-2.5 rounded-lg text-xs sm:text-sm font-bold transition-all ${
                  activeSemester === s.sem
                    ? 'bg-[#F26522] text-white shadow-md'
                    : 'bg-white text-gray-700 border border-gray-200 hover:border-gray-300'
                }`}
              >
                Semester {s.sem} {s.isSpecialization ? '(Specialization)' : ''}
              </button>
            ))}
          </div>

          {/* Active Semester Content Card */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-sm max-w-4xl mx-auto">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-6">
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-[#1A1A1A]">
                  {semesterData[activeSemester - 1].title}
                </h3>
                <p className="text-xs text-gray-500">6 Modular Courses with Hands-on Evaluations</p>
              </div>
              {semesterData[activeSemester - 1].isSpecialization && (
                <span className="bg-orange-50 text-[#F26522] text-xs font-bold px-3 py-1 rounded-full border border-orange-200">
                  Specialization Track
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {semesterData[activeSemester - 1].subjects.map((sub, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3.5 bg-[#FAFAFA] rounded-xl border border-gray-100">
                  <div className="w-6 h-6 rounded-full bg-[#F26522]/10 text-[#F26522] flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                    {idx + 1}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-900">{sub}</h4>
                    <p className="text-xs text-gray-500">Live Lectures • Assignments • Case Studies</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-xs text-gray-500 text-center sm:text-left">
                Want to see the exact credit breakdown and reference textbooks for your preferred university?
              </p>
              <button
                onClick={() => onDownloadCurriculum('All Universities Curriculum')}
                className="w-full sm:w-auto bg-[#F26522] hover:bg-[#D4551A] text-white px-5 py-2.5 rounded-lg text-xs font-bold transition-colors flex items-center justify-center gap-2 shadow-sm"
              >
                <Download size={14} /> Get Full Syllabus PDF
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 7: Download Curriculum by University */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-block bg-[#F26522]/10 text-[#F26522] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2">
            Compare &amp; Download
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1A1A1A] mb-3">
            Download Curriculum by University
          </h2>
          <div className="w-16 h-1 bg-[#F26522] mx-auto rounded-full mb-3"></div>
          <p className="text-sm sm:text-base text-gray-600">
            Compare the Online MBA in Marketing Management across our partner universities and download the detailed, semester-wise curriculum PDF for each.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {universities.map((univ, i) => (
            <div 
              key={i} 
              className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-lg transition-all flex flex-col group"
            >
              {/* Header Image */}
              <div className="relative h-44 overflow-hidden bg-gray-100">
                <img 
                  src={univ.image} 
                  alt={univ.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-gray-900 text-[11px] font-bold px-2.5 py-1 rounded shadow-sm">
                  {univ.accreditation.split('|')[0]}
                </div>
                <div className="absolute bottom-3 left-4 right-4">
                  <h3 className="text-lg font-bold text-white drop-shadow-md">
                    {univ.name}
                  </h3>
                  <p className="text-xs text-orange-300 font-medium">Specialization: MBA in Marketing Management</p>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2.5 text-xs text-gray-600">
                  <div className="flex items-center justify-between py-1 border-b border-gray-100">
                    <span className="flex items-center gap-1.5 text-gray-500">
                      <Calendar size={13} /> Duration:
                    </span>
                    <span className="font-bold text-gray-900">{univ.duration}</span>
                  </div>

                  <div className="flex items-center justify-between py-1 border-b border-gray-100">
                    <span className="flex items-center gap-1.5 text-gray-500">
                      <CreditCard size={13} /> EMI Starts With:
                    </span>
                    <span className="font-bold text-[#F26522]">{univ.emi}</span>
                  </div>

                  <div className="flex items-center justify-between py-1">
                    <span className="flex items-center gap-1.5 text-gray-500">
                      <Building2 size={13} /> Batch Start Date:
                    </span>
                    <span className="font-semibold text-gray-800">{univ.batch}</span>
                  </div>
                </div>

                <button
                  onClick={() => onDownloadCurriculum(univ.name)}
                  className="w-full bg-white hover:bg-[#F26522] border-2 border-[#F26522] text-[#F26522] hover:text-white py-2.5 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-2 group-hover:shadow-md"
                >
                  <Download size={14} /> Download Curriculum
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
