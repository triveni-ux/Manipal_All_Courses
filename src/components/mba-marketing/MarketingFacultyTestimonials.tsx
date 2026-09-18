import React from 'react';
import { Award, Users, CheckCircle2, Briefcase, GraduationCap, Building } from 'lucide-react';
import { IMAGES } from '../../data/images';
import { MarketingFacultySection } from './MarketingFacultySection';
import { MarketingVideoTestimonialsSection, VideoTestimonialItem } from './MarketingVideoTestimonialsSection';

interface MarketingFacultyTestimonialsProps {
  whoShouldChooseItems?: string[];
  learningExperienceItems?: string[];
  hiringCompanies?: string[];
  hiringTitle?: string;
  hiringSubtitle?: string;
  hiringDisclaimer?: string;
  placementTitle?: string;
  placementSubtitle?: string;
  placementPillars?: Array<{ title: string; desc: string }>;
  facultyTitle?: string;
  facultySubtitle?: string;
  genericFacultyList?: Array<{ role: string; desc: string }>;
  facultyPlaceholderNotice?: string;
  genericVideos?: VideoTestimonialItem[];
  videoPlaceholderNotice?: string;
  videoTitle?: string;
  videoSubtitle?: string;
}

export function MarketingFacultyTestimonials({
  whoShouldChooseItems = [
    "Commerce and finance graduates aiming for banking, investment or corporate finance careers",
    "Working professionals in accounting or finance functions seeking career progression",
    "Engineers and professionals from other backgrounds seeking a career pivot into finance",
    "Entrepreneurs who want stronger command over business finance and capital decisions",
    "Professionals aiming for roles such as Financial Analyst, Finance Manager or CFO in the long term"
  ],
  learningExperienceItems = [
    "Live interactive classes conducted by industry-experienced faculty",
    "Recorded sessions available for revision, anytime and anywhere",
    "Real-world case studies and a specialization-focused capstone project",
    "Access to a Learning Management System (LMS) with study material, assignments and assessments",
    "Mentorship and doubt-resolution support throughout the programme",
    "Peer learning through discussion forums and group projects"
  ],
  hiringCompanies = [
    "HDFC Bank",
    "ICICI Bank",
    "Deloitte",
    "KPMG",
    "EY",
    "Axis Bank",
    "Kotak Mahindra Bank",
    "Bajaj Finserv"
  ],
  hiringTitle = "Top Hiring Companies for Finance Roles",
  hiringSubtitle = "Organisations actively hiring for finance roles in India include:",
  hiringDisclaimer = "* This is an illustrative list of companies known to hire for this specialization in India, based on published industry sources.",
  placementTitle,
  placementSubtitle,
  placementPillars = [
    {
      title: "Placement Assistance",
      desc: "Placement assistance and career counselling throughout and after the programme."
    },
    {
      title: "Resume & Interview Prep",
      desc: "Professional resume building, LinkedIn optimization, and mock interview preparation support."
    },
    {
      title: "Recruiter Networks",
      desc: "Access to recruiter and employer networks actively maintained by partner universities."
    },
    {
      title: "Career Mentorship",
      desc: "Personalized career guidance sessions to help you choose the right specialization and growth trajectory."
    }
  ],
  facultyTitle,
  facultySubtitle,
  genericFacultyList,
  facultyPlaceholderNotice,
  genericVideos,
  videoPlaceholderNotice,
  videoTitle,
  videoSubtitle
}: MarketingFacultyTestimonialsProps) {
  return (
    <div className="space-y-16 py-12">
      {/* Section 8: Faculty */}
      {genericFacultyList ? (
        <section id="faculty-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
            <div className="inline-block bg-[#F26522]/10 text-[#F26522] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2">
              Academic Leadership
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1B48] mb-3">
              {facultyTitle || "Learn From Faculty Who Bring the Industry Into the Classroom"}
            </h2>
            <div className="w-16 h-1 bg-[#F26522] mx-auto rounded-full mb-3"></div>
            {facultySubtitle && (
              <p className="text-sm sm:text-base text-gray-600">
                {facultySubtitle}
              </p>
            )}
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {genericFacultyList.map((faculty, idx) => (
              <div key={idx} className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm flex items-start gap-4">
                <div className="bg-blue-50 p-3 rounded-full shrink-0">
                  <Award className="text-blue-600" size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-[#1A1A1A] mb-1">{faculty.role}</h4>
                  <p className="text-sm text-gray-600 leading-relaxed">{faculty.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {facultyPlaceholderNotice && (
            <div className="bg-amber-50 border border-amber-200 text-amber-800 text-xs sm:text-sm p-4 rounded-lg text-center max-w-4xl mx-auto">
              <span className="font-bold">Note:</span> {facultyPlaceholderNotice}
            </div>
          )}
        </section>
      ) : (
        <MarketingFacultySection title={facultyTitle} subtitle={facultySubtitle} />
      )}

      {/* Section 9 & 10: Who Should Choose & Learning Experience */}
      <section className="bg-[#FAFAFA] py-14 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Section 9: Who Should Choose */}
            <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
              <div className="inline-block bg-[#F26522]/10 text-[#F26522] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2">
                Ideal Profile Match
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#1A1A1A] mb-4">
                Who Should Choose This Specialization?
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 mb-6">
                This Programme May Be Right for You If:
              </p>

              <div className="space-y-4">
                {whoShouldChooseItems.map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="text-[#F26522] shrink-0 mt-0.5" size={18} />
                    <p className="text-xs sm:text-sm text-gray-700 font-medium leading-relaxed">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Section 10: Learning Experience */}
            <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
              <div className="inline-block bg-blue-50 text-blue-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2">
                Flexible &amp; Interactive
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#1A1A1A] mb-4">
                The Online Learning Experience
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 mb-6">
                Structured for maximum work-life balance without compromising academic rigor.
              </p>

              <div className="space-y-4">
                {learningExperienceItems.map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                      ✓
                    </div>
                    <p className="text-xs sm:text-sm text-gray-700 font-medium leading-relaxed">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 11: Video Testimonials */}
      <MarketingVideoTestimonialsSection 
        genericVideos={genericVideos}
        videoPlaceholderNotice={videoPlaceholderNotice}
        videoTitle={videoTitle}
        videoSubtitle={videoSubtitle}
      />

      {/* Section 14: Placement & Career Support */}
      <section className="bg-[#FAFAFA] py-14 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <div className="inline-block bg-[#F26522]/10 text-[#F26522] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2">
              Career Advancement
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1A1A1A] mb-3">
              {placementTitle || "Placement / Career Support"}
            </h2>
            <div className="w-16 h-1 bg-[#F26522] mx-auto rounded-full mb-3"></div>
            <p className="text-sm sm:text-base text-gray-600">
              {placementSubtitle || "End-to-end guidance to bridge your academic learning with top hiring managers."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {placementPillars.map((pillar, i) => (
              <div key={i} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:border-[#F26522] transition-colors">
                <div className="w-10 h-10 rounded-full bg-orange-100 text-[#F26522] flex items-center justify-center font-bold text-sm mb-3">
                  0{i + 1}
                </div>
                <h3 className="font-bold text-base text-gray-900 mb-2">{pillar.title}</h3>
                <p className="text-xs text-gray-600 leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 15: Top Hiring Companies */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1A1A1A] mb-3">
            {hiringTitle}
          </h2>
          <div className="w-16 h-1 bg-[#F26522] mx-auto rounded-full mb-3"></div>
          <p className="text-sm text-gray-600">
            {hiringSubtitle}
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 sm:gap-4 max-w-4xl mx-auto mb-4">
          {hiringCompanies.map((c, i) => (
            <div 
              key={i} 
              className="bg-white border border-gray-200 px-5 py-3 rounded-xl font-bold text-xs sm:text-sm text-gray-800 shadow-sm hover:border-[#F26522] hover:text-[#F26522] transition-colors flex items-center gap-2"
            >
              <Building size={14} className="text-[#F26522]" /> {c}
            </div>
          ))}
        </div>
        <p className="text-xs text-gray-500 italic text-center max-w-2xl mx-auto">
          {hiringDisclaimer}
        </p>
      </section>
    </div>
  );
}
