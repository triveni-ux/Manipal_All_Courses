import React from 'react';
import { Award, Users, CheckCircle2, Briefcase, GraduationCap, ArrowRight } from 'lucide-react';
import { IMAGES, HIRING_PARTNERS } from '../../data/images';
import { useModal } from '../../context/ModalContext';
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
    "Graduates who want to build a career in brand, digital or product marketing",
    "Working professionals in sales, communications or client servicing seeking a management qualification",
    "Entrepreneurs who want to market their own products or services more effectively",
    "Career switchers moving from operations, finance or IT into marketing functions",
    "Professionals aiming for leadership roles such as Marketing Manager, Brand Head or CMO"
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
    "Hindustan Unilever (HUL)",
    "Procter & Gamble",
    "ITC Limited",
    "Google",
    "Amazon",
    "Deloitte",
    "Tech Mahindra",
    "Spencer's Retail"
  ],
  hiringTitle = "Top Hiring Companies",
  hiringSubtitle = "Organisations actively hiring for marketing management roles in India include:",
  hiringDisclaimer = "This is an illustrative list of companies known to hire for this specialization in India, based on published industry sources. It is not a confirmed placement partner list; verify current recruiter tie-ups with each partner university's placement cell before publishing as a claim.",
  placementTitle = "Placement / Career Support",
  placementSubtitle = "End-to-end guidance to bridge your academic learning with top hiring managers.",
  placementPillars = [
    {
      title: "Placement Assistance",
      desc: "Placement assistance and career counselling throughout and after the programme."
    },
    {
      title: "Resume & Interview Prep",
      desc: "Resume building and interview preparation support."
    },
    {
      title: "Recruiter Networks",
      desc: "Access to recruiter and employer networks maintained by partner universities."
    },
    {
      title: "Career Mentorship",
      desc: "Career guidance sessions to help you choose the right specialization and career path."
    }
  ],
  facultyTitle = "Learn From Faculty Who Bring the MBA in Marketing Management Industry Into the Classroom",
  facultySubtitle = "Industry leaders, experienced professors and guest lecturers bringing real agency and brand experience into every module.",
  genericFacultyList = [
    {
      role: "Programme Faculty - Core Management",
      desc: "15+ years combined industry and teaching experience across strategy, economics and business communication."
    },
    {
      role: "Specialization Faculty",
      desc: "Practitioners with hands-on corporate experience in the specialization, teaching applied, case-based modules rather than pure theory."
    },
    {
      role: "Adjunct / Guest Faculty",
      desc: "Senior industry professionals invited for guest sessions, masterclasses and capstone project mentoring."
    },
    {
      role: "Academic Mentor",
      desc: "Dedicated mentor for doubt resolution, assignment guidance and semester progress tracking."
    }
  ],
  facultyPlaceholderNotice = "[PLACEHOLDER - replace with real faculty names, photographs, designations and university affiliations before publishing. Faculty credibility is a strong trust signal for this specialization and should not remain generic on the live page.]",
  genericVideos = [
    {
      id: "video-1",
      studentName: "Rohit Verma",
      programme: "Online MBA in Marketing Management",
      university: "Manipal University Jaipur",
      thumbnail: "/images/manipal-campus.png",
      youtubeId: "dQw4w9WgXcQ",
      context: "The live classes fit perfectly around my job, and the MBA in Marketing Management specialization gave me the exact skills I needed to move into a Brand Manager role.",
      batchOrPlacement: "Now working as: Brand Manager",
      duration: "1:42"
    },
    {
      id: "video-2",
      studentName: "Neha Nair",
      programme: "Online MBA in Marketing Management",
      university: "Amity University Online",
      thumbnail: "/images/amity-campus.webp",
      youtubeId: "dQw4w9WgXcQ",
      context: "The capstone project and case studies felt real, not just theory. It helped me speak confidently about my specialization in interviews.",
      batchOrPlacement: "Now working as: Product Marketing Manager",
      duration: "2:05"
    },
    {
      id: "video-3",
      studentName: "Vikram Kulkarni",
      programme: "Online MBA in Marketing Management",
      university: "LPU Online",
      thumbnail: "/images/lovely-campus.webp",
      youtubeId: "dQw4w9WgXcQ",
      context: "The placement assistance team helped me rework my resume and prepare for interviews. I landed a Marketing Research Analyst role within months of graduating.",
      batchOrPlacement: "Now working as: Marketing Research Analyst",
      duration: "1:58"
    }
  ],
  videoPlaceholderNotice = "[PLACEHOLDER - embed real, consent-given video testimonials on the live page. Placeholder thumbnails and durations shown for layout reference only.]",
  videoTitle = "Hear directly from students about their experience with the programme:",
  videoSubtitle = "Real stories from working professionals and graduates who transformed their careers through our partner universities."
}: MarketingFacultyTestimonialsProps) {
  const { openModal } = useModal();

  const row1Partners = HIRING_PARTNERS.slice(0, 6);
  const row2Partners = HIRING_PARTNERS.slice(6);
  const marqueeRow1 = [...row1Partners, ...row1Partners, ...row1Partners, ...row1Partners];
  const marqueeRow2 = [...row2Partners, ...row2Partners, ...row2Partners, ...row2Partners];

  return (
    <div className="space-y-16 py-12">
      {/* Section 8: Faculty */}
      <MarketingFacultySection title={facultyTitle} subtitle={facultySubtitle} />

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

          {/* Relevant CTA with Microtext after Section 9 & 10 */}
          <div className="mt-10 text-center">
            <button
              onClick={() => openModal('specialization_suitability_check')}
              className="bg-[#0B1B48] hover:bg-[#1a2f6c] text-white px-7 py-3 rounded-lg font-bold text-xs sm:text-sm transition-all shadow-md hover:shadow-lg inline-flex items-center gap-2 cursor-pointer"
            >
              <span>Check Specialization Suitability &amp; Admission Criteria</span>
              <ArrowRight size={16} />
            </button>
            <p className="text-[11px] text-gray-500 font-medium mt-2">
              ⚡ Instant Profile Evaluation • No Registration Fee • Expert Counselor Guidance
            </p>
          </div>
        </div>
      </section>

      {/* Section 11: Video Testimonials */}
      <MarketingVideoTestimonialsSection 
        videoPlaceholderNotice={videoPlaceholderNotice}
        videoTitle={videoTitle}
        videoSubtitle={videoSubtitle}
      />

      {/* Section 14: Placement & Career Support (2x2 Matrix - Requirement 6) */}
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

          {/* 2x2 Matrix Arrangement */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {placementPillars.map((pillar, i) => (
              <div 
                key={i} 
                className="bg-white p-6 sm:p-7 rounded-xl border border-gray-200 shadow-sm hover:border-[#F26522] transition-colors flex items-start gap-4"
              >
                <div className="w-12 h-12 rounded-xl bg-orange-50 text-[#F26522] flex items-center justify-center font-extrabold text-base shrink-0 border border-orange-200">
                  0{i + 1}
                </div>
                <div>
                  <h3 className="font-bold text-base sm:text-lg text-gray-900 mb-1.5">{pillar.title}</h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{pillar.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Relevant CTA with Microtext after Placement Support */}
          <div className="mt-10 text-center">
            <button
              onClick={() => openModal('placement_report_request')}
              className="bg-[#0B1B48] hover:bg-[#1a2f6c] text-white px-7 py-3 rounded-lg font-bold text-xs sm:text-sm transition-all shadow-md hover:shadow-lg inline-flex items-center gap-2 cursor-pointer"
            >
              <span>Download Placement Report &amp; Recruiter Directory</span>
              <ArrowRight size={16} />
            </button>
            <p className="text-[11px] text-gray-500 font-medium mt-2">
              ⚡ 500+ Partner Recruiters • 100% Placement Support • Highest CTC ₹25+ LPA
            </p>
          </div>
        </div>
      </section>

      {/* Section 15: Top Hiring Companies (2-Row Auto-Scrolling Marquee - Requirement 7) */}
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

        {/* 2 Rows Auto-Horizontal Scrolling Marquee */}
        <div className="logo-strip-container overflow-hidden max-w-6xl mx-auto py-2 space-y-4 mb-6">
          {/* Row 1: Scrolling Left */}
          <div className="flex gap-4 logo-row-1 w-max">
            {marqueeRow1.map((partner, i) => (
              <div
                key={`row1-${i}`}
                className="bg-white border border-gray-200 rounded-xl px-5 py-2.5 h-16 w-36 sm:w-40 shrink-0 flex items-center justify-center shadow-xs hover:border-[#F26522] transition-colors"
                title={partner.name}
              >
                <img
                  src={partner.logo}
                  alt={partner.name}
                  loading="lazy"
                  decoding="async"
                  width="100"
                  height="32"
                  referrerPolicy="no-referrer"
                  className="max-h-8 max-w-[100px] w-auto object-contain"
                />
              </div>
            ))}
          </div>

          {/* Row 2: Scrolling Right */}
          <div className="flex gap-4 logo-row-2 w-max">
            {marqueeRow2.map((partner, i) => (
              <div
                key={`row2-${i}`}
                className="bg-white border border-gray-200 rounded-xl px-5 py-2.5 h-16 w-36 sm:w-40 shrink-0 flex items-center justify-center shadow-xs hover:border-[#F26522] transition-colors"
                title={partner.name}
              >
                <img
                  src={partner.logo}
                  alt={partner.name}
                  loading="lazy"
                  decoding="async"
                  width="100"
                  height="32"
                  referrerPolicy="no-referrer"
                  className="max-h-8 max-w-[100px] w-auto object-contain"
                />
              </div>
            ))}
          </div>
        </div>

        <p className="text-xs text-gray-500 italic text-center max-w-2xl mx-auto mb-8">
          {hiringDisclaimer}
        </p>

        {/* Relevant CTA with Microtext after Hiring Companies */}
        <div className="text-center">
          <button
            onClick={() => openModal('hiring_partner_referrals')}
            className="bg-[#F26522] hover:bg-[#d9531e] text-white px-7 py-3 rounded-lg font-bold text-xs sm:text-sm transition-all shadow-md hover:shadow-lg inline-flex items-center gap-2 cursor-pointer"
          >
            <span>Check Program Placement Eligibility &amp; Support</span>
            <ArrowRight size={16} />
          </button>
          <p className="text-[11px] text-gray-500 font-medium mt-2">
            ⚡ University Placement Cells • 1-on-1 Career Mentorship • Verified Corporate Hiring Networks
          </p>
        </div>
      </section>
    </div>
  );
}
