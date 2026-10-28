import React, { useState } from 'react';
import { Download, BookOpen, Check, Building2, Calendar, CreditCard, ChevronRight, FileText } from 'lucide-react';
import { IMAGES } from '../../data/images';
import { getUniversityEmi, getUniversityMcaEmi, getNextUpcomingMonday, getUniversityMcaConfig } from '../../data/universityEmiConfig';

interface MarketingCurriculumProps {
  onDownloadCurriculum?: (universityName: string) => void;
  hideCareerOpportunities?: boolean;
  careerTitle?: string;
  careerSubtitle?: string;
  careerRoles?: Array<{ path: string; role: string; salary: string }>;
  salaryDisclaimer?: string;
  curriculumTitle?: string;
  curriculumSubtitle?: string;
  title?: string;
  subtitle?: string;
  curriculum?: Array<{
    sem: number;
    title: string;
    isSpecialization?: boolean;
    subjects: string[];
  }>;
  semesterData?: Array<{
    sem: number;
    title: string;
    isSpecialization?: boolean;
    subjects: string[];
  }>;
  downloadTitle?: string;
  downloadSubtitle?: string;
  specializationName?: string;
  universities?: Array<{
    name: string;
    logo: string;
    fallbackLogo?: string;
    image: string;
    accreditation: string;
    duration: string;
    emi: string;
    batch: string;
    pdfSize: string;
    specialization?: string;
  }>;
}

export function MarketingCurriculumSection({ 
  onDownloadCurriculum,
  hideCareerOpportunities = false,
  specializationName,
  title,
  subtitle,
  curriculum,
  careerTitle = "Career Opportunities: What Can You Do After an Online MBA in Marketing?",
  careerSubtitle = "Graduates can access high-impact corporate, digital agency, FMCG, and tech leadership paths across India and internationally.",
  careerRoles = [
    { path: "Brand Management", role: "Brand Manager", salary: "Rs. 6 - 15 LPA" },
    { path: "Digital Marketing", role: "Digital Marketing Manager", salary: "Rs. 6 - 14 LPA" },
    { path: "Product Marketing", role: "Product Marketing Manager", salary: "Rs. 8 - 18 LPA" },
    { path: "Sales & Business Development", role: "Sales Manager", salary: "Rs. 5 - 12 LPA" },
    { path: "Market Research", role: "Marketing Research Analyst", salary: "Rs. 4 - 9 LPA" },
    { path: "Consulting", role: "Marketing Consultant", salary: "Rs. 7 - 16 LPA" },
    { path: "Product Management", role: "Product Manager", salary: "Rs. 9 - 20 LPA" },
    { path: "Advertising & PR", role: "Public Relations Manager", salary: "Rs. 5 - 11 LPA" }
  ],
  salaryDisclaimer = "* Salary ranges are indicative, compiled from published industry salary benchmarking sources for MBA Marketing graduates in India, and vary by city, employer and experience.",
  curriculumTitle = "Comprehensive Semester-Wise Curriculum",
  curriculumSubtitle = "Semester-wise structure designed by industry experts (indicative; may vary slightly by university).",
  semesterData = [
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
        "Introduction to Digital Marketing"
      ]
    },
    {
      sem: 3,
      title: "Semester 3 (Specialization): Brand & Digital Strategy",
      isSpecialization: true,
      subjects: [
        "Search Engine Optimization & SEM",
        "Social Media Marketing",
        "Content Marketing Strategy",
        "Web & Marketing Analytics",
        "E-commerce Management",
        "Strategic Management"
      ]
    },
    {
      sem: 4,
      title: "Semester 4 (Specialization): Global Markets & Capstone",
      isSpecialization: true,
      subjects: [
        "Marketing Automation & Email Marketing",
        "Performance Marketing & Paid Media",
        "Digital Marketing Capstone Project",
        "AI Tools for Marketing",
        "Elective I (Applied Domain)",
        "Elective II (Industry Case Study)"
      ]
    }
  ],
  downloadTitle = "Download Curriculum by University",
  downloadSubtitle = "Compare the Online MBA in Marketing Management across our partner universities and download the detailed, semester-wise curriculum PDF for each.",
  universities = [
    {
      name: "Manipal University Jaipur",
      logo: "/images/muj_jaipur_logo.svg",
      fallbackLogo: "/images/muj_jaipur_logo.svg",
      image: "/images/manipal-campus.png",
      accreditation: "NAAC A+ | UGC-Entitled",
      duration: "24 Months",
      emi: getUniversityEmi("Manipal University Jaipur"),
      batch: getNextUpcomingMonday(),
      pdfSize: "2.8 MB"
    },
    {
      name: "Amity University Online",
      logo: "/images/amity-university-logo.svg",
      fallbackLogo: "/images/amity-university-logo.svg",
      image: "/images/amity-campus.webp",
      accreditation: "NAAC A+ | UGC-Entitled | QS Ranked",
      duration: "24 Months",
      emi: getUniversityEmi("Amity University Online"),
      batch: getNextUpcomingMonday(),
      pdfSize: "3.2 MB"
    },
    {
      name: "Arka Jain University",
      logo: "/images/arka-jain-logo.png",
      fallbackLogo: "/images/arka-jain-logo.png",
      image: "/images/arkajain-campus.webp",
      accreditation: "NAAC Accredited | UGC-Entitled",
      duration: "24 Months",
      emi: getUniversityEmi("Arka Jain University"),
      batch: getNextUpcomingMonday(),
      pdfSize: "2.4 MB"
    },
    {
      name: "Lovely Professional University",
      logo: "/images/lpu-logo.svg",
      fallbackLogo: "/images/lpu-logo.svg",
      image: "/images/lovely-campus.webp",
      accreditation: "NAAC A++ | UGC-Entitled | NIRF Top 30",
      duration: "24 Months",
      emi: getUniversityEmi("Lovely Professional University"),
      batch: getNextUpcomingMonday(),
      pdfSize: "2.6 MB"
    },
    {
      name: "Sikkim Manipal University",
      logo: "/images/smu-logo.svg",
      fallbackLogo: "/images/smu-logo.svg",
      image: "/images/smu-mba.svg",
      accreditation: "NAAC A+ | UGC-Entitled | 30+ Yrs Legacy",
      duration: "24 Months",
      emi: getUniversityEmi("Sikkim Manipal University"),
      batch: getNextUpcomingMonday(),
      pdfSize: "2.9 MB"
    }
  ]
}: MarketingCurriculumProps) {
  const [activeSemester, setActiveSemester] = useState(1);

  const effectiveCurriculumTitle = curriculumTitle || title || "Comprehensive Semester-Wise Curriculum";
  const effectiveCurriculumSubtitle = curriculumSubtitle || subtitle || "Semester-wise structure designed by industry experts (indicative; may vary slightly by university).";
  const effectiveSemesterData = semesterData || curriculum || [];

  const isMcaProgram = (specializationName || '').toLowerCase().includes('mca') ||
    (downloadSubtitle || '').toLowerCase().includes('mca') ||
    (downloadTitle || '').toLowerCase().includes('mca');

  return (
    <div className="space-y-16 py-12">
      {/* Section 5: Career Opportunities */}
      {!hideCareerOpportunities && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 cv-auto">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1A1A1A] mb-3">
              {careerTitle}
            </h2>
            <div className="w-16 h-1 bg-[#F26522] mx-auto rounded-full mb-3"></div>
            <p className="text-sm sm:text-base text-gray-600">
              {careerSubtitle}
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
            {salaryDisclaimer}
          </p>

          {/* Relevant CTA with Microtext after Career Opportunities */}
          <div className="mt-8 text-center">
            <button
              onClick={() => onDownloadCurriculum ? onDownloadCurriculum('Career Opportunities Counselling') : undefined}
              className="bg-[#0B1B48] hover:bg-[#1a2f6c] text-white px-7 py-3 rounded-lg font-bold text-xs sm:text-sm transition-all shadow-md hover:shadow-lg inline-flex items-center gap-2 cursor-pointer"
            >
              <span>Explore High-Growth Roles for Your Profile</span>
              <ChevronRight size={16} />
            </button>
            <p className="text-[11px] text-gray-500 font-medium mt-2">
              💼 Free profile evaluation • Salary hike benchmark reports • Unbiased career advice
            </p>
          </div>
        </section>
      )}

      {/* Section 6: Curriculum */}
      <section className="bg-[#FAFAFA] py-14 border-y border-gray-200 cv-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <div className="inline-block bg-[#F26522]/10 text-[#F26522] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2">
              Industry-Aligned Syllabus
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1A1A1A] mb-3">
              {effectiveCurriculumTitle}
            </h2>
            <div className="w-16 h-1 bg-[#F26522] mx-auto rounded-full mb-3"></div>
            <p className="text-sm sm:text-base text-gray-600">
              {effectiveCurriculumSubtitle}
            </p>
          </div>

          {/* Semester Selector Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {effectiveSemesterData.map((s) => (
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
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 cv-auto">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-block bg-[#F26522]/10 text-[#F26522] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2">
            Compare &amp; Download
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1A1A1A] mb-3">
            {downloadTitle}
          </h2>
          <div className="w-16 h-1 bg-[#F26522] mx-auto rounded-full mb-3"></div>
          <p className="text-sm sm:text-base text-gray-600">
            {downloadSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {universities.map((univ, i) => {
            const mcaConfig = isMcaProgram ? getUniversityMcaConfig(univ.name) : undefined;
            const effectiveEmi = (univ.emi && (univ.emi.startsWith('₹') || univ.emi === 'Contact for EMI'))
              ? univ.emi 
              : (isMcaProgram ? getUniversityMcaEmi(univ.name) : getUniversityEmi(univ.name));
            const effectiveBatch = (univ.batch && univ.batch.startsWith('Monday,'))
              ? univ.batch 
              : getNextUpcomingMonday();
            const effectiveAccreditation = mcaConfig?.accreditation || univ.accreditation;

            return (
            <div 
              key={i} 
              className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group hover:-translate-y-1"
            >
              {/* Header Campus Image with Logo & Accreditation */}
              <div className="relative h-48 overflow-hidden bg-slate-900">
                <img 
                  src={univ.image} 
                  alt={univ.name} 
                  loading="lazy"
                  decoding="async"
                  width="400"
                  height="192"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = '/images/manipal-campus.png';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10"></div>
                
                {/* Official University Logo Badge */}
                <div className="absolute top-3 left-3 bg-white rounded-xl px-2.5 py-1.5 shadow-md border border-gray-100 flex items-center justify-center h-10 min-w-[85px] max-w-[130px] group-hover:border-[#F26522] transition-colors z-10">
                  <img 
                    src={univ.logo} 
                    alt={`${univ.name} Logo`} 
                    loading="lazy"
                    decoding="async"
                    width="110"
                    height="28"
                    className="max-h-7 max-w-[110px] w-auto object-contain"
                    onError={(e) => {
                      if (univ.fallbackLogo) {
                        (e.currentTarget as HTMLImageElement).src = univ.fallbackLogo;
                      }
                    }}
                  />
                </div>

                {/* Accreditation Badge */}
                <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm text-gray-900 text-[11px] font-bold px-2.5 py-1 rounded-lg shadow-xs border border-gray-200/70 z-10">
                  {effectiveAccreditation.split('|')[0].trim()}
                </div>

                {/* University Name & Degree */}
                <div className="absolute bottom-3 left-4 right-4 z-10">
                  <h3 className="text-lg font-bold text-white drop-shadow-sm leading-snug mb-0.5">
                    {univ.name}
                  </h3>
                  <div className="flex items-center gap-1.5 text-xs text-orange-200 font-medium">
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#F26522]"></span>
                    <span>{univ.specialization || specializationName || "MBA in Finance"}</span>
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2.5 text-xs text-gray-600">
                  <div className="flex items-center justify-between py-1.5 border-b border-gray-100">
                    <span className="flex items-center gap-1.5 text-gray-500">
                      <Calendar size={13} className="text-[#F26522]" /> Duration:
                    </span>
                    <span className="font-bold text-gray-900">{univ.duration}</span>
                  </div>

                  <div className="flex items-center justify-between py-1.5 border-b border-gray-100">
                    <span className="flex items-center gap-1.5 text-gray-500">
                      <CreditCard size={13} className="text-[#F26522]" /> EMI Starts With:
                    </span>
                    <span className="font-bold text-[#F26522]">
                      {effectiveEmi}
                    </span>
                  </div>

                  <div className="flex items-center justify-between py-1.5 border-b border-gray-100">
                    <span className="flex items-center gap-1.5 text-gray-500">
                      <Building2 size={13} className="text-[#F26522]" /> Batch Start Date:
                    </span>
                    <span className="font-semibold text-gray-800">
                      {effectiveBatch}
                    </span>
                  </div>

                  <div className="text-[11px] text-gray-500 bg-gray-50 rounded-lg px-2.5 py-1.5 flex items-center gap-1.5 border border-gray-100">
                    <Check size={12} className="text-emerald-600 flex-shrink-0" />
                    <span className="truncate">{effectiveAccreditation}</span>
                  </div>
                </div>

                <button
                  onClick={() => onDownloadCurriculum(univ.name)}
                  className="w-full bg-white hover:bg-[#F26522] border-2 border-[#F26522] text-[#F26522] hover:text-white py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 group-hover:shadow-md"
                >
                  <Download size={14} /> Download Curriculum
                  {univ.pdfSize && !univ.pdfSize.includes("Download") && (
                    <span className="text-[10px] opacity-75 font-normal ml-1">({univ.pdfSize})</span>
                  )}
                </button>
              </div>
            </div>
            );
          })}
        </div>

        {/* Relevant CTA with Microtext after University Curriculum Downloads (Requirement 4) */}
        <div className="mt-12 bg-gradient-to-r from-orange-50 via-amber-50 to-orange-50 border border-orange-200 rounded-2xl p-6 sm:p-8 text-center max-w-4xl mx-auto shadow-xs">
          <h3 className="text-lg sm:text-xl font-bold text-[#0B1B48] mb-2">
            Need Help Comparing Electives &amp; Exam Patterns Across Universities?
          </h3>
          <p className="text-xs sm:text-sm text-gray-600 mb-4 max-w-2xl mx-auto">
            Our academic counselors provide comprehensive side-by-side syllabi, live lecture schedules, and grading schemes for all partner universities.
          </p>
          <button
            onClick={() => onDownloadCurriculum('Compare All University Syllabi')}
            className="bg-[#F26522] hover:bg-[#D4551A] text-white px-7 py-3 rounded-lg font-bold text-xs sm:text-sm transition-all shadow-md hover:shadow-lg inline-flex items-center gap-2 cursor-pointer"
          >
            <Download size={15} /> Request Complete University Syllabus Comparison
          </button>
          <p className="text-[11px] text-gray-500 font-medium mt-2">
            ⚡ Free 1-on-1 counselor guidance • 100% verified university syllabi • Zero spam
          </p>
        </div>
      </section>
    </div>
  );
}
