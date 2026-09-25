import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useModal } from '../context/ModalContext';
import { MarketingHero } from '../components/mba-marketing/MarketingHero';
import { MarketingCurriculumSection } from '../components/mba-marketing/MarketingCurriculumSection';
import { MarketingFacultyTestimonials } from '../components/mba-marketing/MarketingFacultyTestimonials';
import { MarketingComparisonFaq } from '../components/mba-marketing/MarketingComparisonFaq';
import { getWhatsAppURL } from '../utils/whatsapp';
import { trackConversion } from '../utils/conversionTracking';
import { MessageSquare, Phone, ArrowRight, Building2, GraduationCap, FileText, UploadCloud, CreditCard, ShieldCheck, Sparkles, Star } from 'lucide-react';
import { IMAGES } from '../data/images';
import { getUniversityEmi, getNextUpcomingMonday } from '../data/universityEmiConfig';

export function MbaOperationsSupplyChain() {
  const { openModal, isOpen } = useModal();
  const [hasTriggeredExitIntent, setHasTriggeredExitIntent] = useState(false);

  // SEO Title & Description, Canonical URL, OpenGraph, Keywords + JSON-LD Schema
  useEffect(() => {
    const prevTitle = document.title;
    const metaTitle = "Online MBA in Operations and Supply Chain Management | Compare Top Universities - Marvell";
    document.title = metaTitle;

    const newDesc = "Explore the UGC-entitled Online MBA in Operations and Supply Chain Management programme. Check fees, eligibility, career scope and EMI. Get free counselling.";
    let metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', newDesc);
    } else {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      metaDesc.setAttribute('content', newDesc);
      document.head.appendChild(metaDesc);
    }

    // Target Keywords (Appendix A: Note #3a)
    const keywordsContent = "correspondence mba in operations, distance mba in operations, eligibility for mba in operations, executive mba in operations, executive mba in supply chain management, mba degree in supply chain management, mba in operations and supply chain, mba in operations and supply chain specialization, mba in supply chain courses, mba operations syllabus, online mba in operations, online mba in supply chain, online mba operations management, operations and supply chain management masters programs";
    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) {
      metaKeywords.setAttribute('content', keywordsContent);
    } else {
      metaKeywords = document.createElement('meta');
      metaKeywords.setAttribute('name', 'keywords');
      metaKeywords.setAttribute('content', keywordsContent);
      document.head.appendChild(metaKeywords);
    }

    // OpenGraph Tags
    let ogTitle = document.querySelector('meta[property="og:title"]');
    if (!ogTitle) {
      ogTitle = document.createElement('meta');
      ogTitle.setAttribute('property', 'og:title');
      document.head.appendChild(ogTitle);
    }
    ogTitle.setAttribute('content', metaTitle);

    let ogDesc = document.querySelector('meta[property="og:description"]');
    if (!ogDesc) {
      ogDesc = document.createElement('meta');
      ogDesc.setAttribute('property', 'og:description');
      document.head.appendChild(ogDesc);
    }
    ogDesc.setAttribute('content', newDesc);

    // Canonical link tag
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (canonicalLink) {
      canonicalLink.setAttribute('href', 'https://marvelleducation.com/mba/operations-supply-chain/');
    } else {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      canonicalLink.setAttribute('href', 'https://marvelleducation.com/mba/operations-supply-chain/');
      document.head.appendChild(canonicalLink);
    }

    // Course Schema (JSON-LD)
    const courseSchema = {
      "@context": "https://schema.org",
      "@type": "Course",
      "name": "Online MBA in Operations and Supply Chain Management",
      "description": "2-Year UGC-entitled Online MBA in Operations and Supply Chain Management covering production planning, procurement, logistics, inventory control, quality management, and supply chain strategy from top universities.",
      "keywords": keywordsContent,
      "provider": {
        "@type": "Organization",
        "name": "Marvell Education",
        "sameAs": "https://marvelleducation.com"
      },
      "educationalCredentialAwarded": "Master of Business Administration (Operations & Supply Chain Management)",
      "timeRequired": "P2Y"
    };

    // FAQPage Schema (JSON-LD)
    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Is an Online MBA in Operations and Supply Chain Management valid in India?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. A UGC-entitled Online MBA in Operations and Supply Chain Management from an approved university is recognised across India for employment and further studies, on par with a regular MBA degree."
          }
        },
        {
          "@type": "Question",
          "name": "What is the eligibility for MBA in Operations?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A bachelor's degree in any discipline from a recognised university, typically with a minimum of 50% aggregate marks (varies slightly by university)."
          }
        },
        {
          "@type": "Question",
          "name": "What is the MBA operations syllabus?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The syllabus covers core management subjects in the first year, followed by specialization subjects such as supply chain management, logistics and distribution, procurement, quality management (Six Sigma), inventory and warehouse management, and ERP in the second year."
          }
        }
      ]
    };

    const courseScript = document.createElement('script');
    courseScript.type = 'application/ld+json';
    courseScript.id = 'course-schema-ops-scm';
    courseScript.text = JSON.stringify(courseSchema);
    document.head.appendChild(courseScript);

    const faqScript = document.createElement('script');
    faqScript.type = 'application/ld+json';
    faqScript.id = 'faq-schema-ops-scm';
    faqScript.text = JSON.stringify(faqSchema);
    document.head.appendChild(faqScript);

    return () => {
      document.title = prevTitle;
      const cScript = document.getElementById('course-schema-ops-scm');
      if (cScript) cScript.remove();
      const fScript = document.getElementById('faq-schema-ops-scm');
      if (fScript) fScript.remove();
    };
  }, []);

  // Exit intent modal trigger (Appendix A: Note #8)
  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (typeof window !== 'undefined' && window.innerWidth < 768) return;
      if (e.clientY <= 0 && !hasTriggeredExitIntent && !isOpen) {
        setHasTriggeredExitIntent(true);
        openModal('ops_scm_exit_intent', {
          course_name: 'Online MBA in Operations and Supply Chain Management',
          course_degree: 'Master of Business Administration',
          title: 'Still Exploring MBA in Operations and Supply Chain Management Options?',
          subtitle: 'Get a free comparison of fees, specialization depth and placement support.',
          form_trigger: 'ops_scm_exit_intent',
          page_url: window.location.href
        });
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [hasTriggeredExitIntent, isOpen, openModal]);

  const handleOpenLeadModal = (trigger: string, universityName?: string) => {
    trackConversion('form_submit', { form_trigger: trigger, university: universityName, course: 'MBA in Operations & Supply Chain' });
    openModal(trigger, universityName || 'MBA in Operations and Supply Chain Management');
  };

  const handleDownloadCurriculum = (universityName: string) => {
    trackConversion('form_submit', { form_trigger: 'curriculum_download', university: universityName, course: 'MBA in Operations & Supply Chain' });
    openModal(`download_curriculum_${universityName.toLowerCase().replace(/\s+/g, '_')}`, universityName);
  };

  const whatsappUrl = getWhatsAppURL('Hi, I want to know more about the MBA in Operations and Supply Chain Management programme.');

  return (
    <div className="bg-white min-h-screen">
      {/* 1. Hero Section & 2. Trust Bar & 3. Key Highlights & 4. Why Choose Section */}
      <MarketingHero 
        onOpenLeadModal={handleOpenLeadModal}
        title="Online MBA in Operations and Supply Chain Management for Leadership Careers in"
        highlightText="Manufacturing, Logistics and E-commerce"
        subtitle="Build expertise in production planning, procurement, logistics, inventory control and supply chain strategy with an industry-focused Online MBA in Operations and Supply Chain Management from top universities."
        specs={["2 Years", "100% Online", "UGC-Entitled", "Placement Assistance", "EMI Available*"]}
        highlightsTitle="Key Highlights"
        highlightsSubtitle="Everything you need to master production planning, procurement, logistics, and digital supply chains."
        highlights={[
          {
            title: "UGC-Entitled 2-Year Degree",
            desc: "2-year UGC-entitled Online MBA with a dedicated Operations and Supply Chain Management specialization"
          },
          {
            title: "End-to-End Curriculum",
            desc: "Curriculum covers production planning, procurement, logistics, inventory control, quality management and supply chain strategy"
          },
          {
            title: "Live & Recorded Classes",
            desc: "Live interactive classes plus recorded sessions, so working operations and supply chain professionals never miss a session"
          },
          {
            title: "Industry Case Studies",
            desc: "Case studies built around real manufacturing, e-commerce, retail and logistics scenarios"
          },
          {
            title: "Capstone Strategy Project",
            desc: "Capstone project applying operations and supply chain strategy to a real business problem"
          },
          {
            title: "Dedicated Placement Support",
            desc: "Dedicated placement assistance for roles across manufacturing, e-commerce, logistics and retail"
          },
          {
            title: "Clear Fee & Flexible EMI",
            desc: "Clear MBA operations syllabus and fee structure, with flexible EMI options across universities"
          },
          {
            title: "Choice of Top Universities",
            desc: "Choose an Online MBA in Operations and Supply Chain Management from top universities including Manipal University Jaipur, LPU Online and Sikkim Manipal University"
          }
        ]}
        whyChooseTitle="Why Choose an Online MBA in Operations and Supply Chain Management?"
        whyChooseSubtitle="Master the end-to-end operational framework driving global manufacturing, logistics, and digital e-commerce supply networks."
        whyChoose={[
          {
            title: "Master End-to-End Operations and Supply Chain",
            desc: "Learn production planning, procurement, inventory control, logistics and quality management as one connected system, rather than isolated topics."
          },
          {
            title: "Build In-Demand Analytical Skills",
            desc: "Use data and process analytics to reduce costs, improve efficiency and manage complex, multi-location supply chains with confidence."
          },
          {
            title: "Work Across India's Highest-Growth Industries",
            desc: "Operations and supply chain skills apply directly to manufacturing, e-commerce, retail, logistics, healthcare and IT-enabled services, all expanding rapidly in India."
          },
          {
            title: "Prepare for Industry 4.0 and Digital Supply Chains",
            desc: "Study automation, ERP systems and technology-driven operations relevant to India's growing manufacturing and logistics sectors."
          },
          {
            title: "Build a Direct Path to Senior Leadership",
            desc: "Operations and supply chain experience is one of the most direct routes to COO and senior general management roles across industries."
          }
        ]}
      />

      {/* 5. Career Opportunities, 6. Curriculum, 7. Download Curriculum Cards */}
      <MarketingCurriculumSection 
        onDownloadCurriculum={handleDownloadCurriculum}
        specializationName="Operations and Supply Chain Management"
        careerTitle="What Can You Do After an Online MBA in Operations and Supply Chain Management?"
        careerSubtitle="Explore career pathways, example leadership designations, and indicative annual salary structures for MBA Operations and Supply Chain Management graduates."
        careerRoles={[
          { path: "Operations Management", role: "Operations Manager", salary: "Rs. 6 - 15 LPA" },
          { path: "Supply Chain", role: "Supply Chain Manager", salary: "Rs. 7 - 16 LPA" },
          { path: "Logistics", role: "Logistics Manager", salary: "Rs. 6 - 13 LPA" },
          { path: "Manufacturing", role: "Plant / Production Manager", salary: "Rs. 8 - 18 LPA" },
          { path: "Procurement", role: "Procurement Manager", salary: "Rs. 7 - 14 LPA" },
          { path: "Quality", role: "Quality Management Manager (Six Sigma)", salary: "Rs. 7 - 15 LPA" },
          { path: "Consulting", role: "Supply Chain Consultant", salary: "Rs. 9 - 18 LPA" },
          { path: "Leadership", role: "General Operations Manager / COO track (with experience)", salary: "Rs. 20 LPA and above" }
        ]}
        salaryDisclaimer="Salary ranges are indicative, compiled from published industry salary benchmarking sources for MBA Operations and Supply Chain Management graduates in India, and vary by industry (manufacturing, e-commerce, logistics), city and experience."
        curriculumTitle="Semester-Wise Curriculum"
        curriculumSubtitle="Semester-wise structure (indicative; may vary slightly by university):"
        semesterData={[
          {
            sem: 1,
            title: "Semester 1: Foundation Management & Operations",
            subjects: [
              "Principles of Management",
              "Managerial Economics",
              "Accounting for Managers",
              "Business Communication",
              "Organisational Behaviour",
              "Operations Management I"
            ]
          },
          {
            sem: 2,
            title: "Semester 2: Advanced Core & Materials Management",
            subjects: [
              "Operations Management II",
              "Financial Management",
              "Marketing Management",
              "Human Resource Management",
              "Business Research Methods",
              "Production & Materials Management"
            ]
          },
          {
            sem: 3,
            title: "Semester 3 (Specialization): Supply Chain, Logistics & Quality",
            isSpecialization: true,
            subjects: [
              "Supply Chain Management",
              "Logistics & Distribution Management",
              "Procurement and Sourcing Strategy",
              "Quality Management & Six Sigma",
              "Operations Analytics",
              "Strategic Management"
            ]
          },
          {
            sem: 4,
            title: "Semester 4 (Specialization): ERP, Global Strategy & Capstone",
            isSpecialization: true,
            subjects: [
              "Inventory and Warehouse Management",
              "Enterprise Resource Planning (ERP)",
              "Global Supply Chain Strategy",
              "Operations and Supply Chain Capstone Project",
              "Elective I",
              "Elective II"
            ]
          }
        ]}
        downloadTitle="Download Curriculum by University"
        downloadSubtitle="Compare the Online MBA in Operations and Supply Chain Management across our partner universities and download the detailed, semester-wise curriculum PDF for each. Every card below is a self-contained lead-capture unit for the page."
        universities={[
          {
            name: "Manipal University Jaipur",
            specialization: "MBA in Operations and Supply Chain Management",
            logo: IMAGES.mujLogo,
            fallbackLogo: "/images/muj_jaipur_logo.svg",
            image: IMAGES.mujBuilding,
            accreditation: "NAAC A+ | UGC-Entitled",
            duration: "24 Months",
            emi: getUniversityEmi("Manipal University Jaipur"),
            batch: getNextUpcomingMonday(),
            pdfSize: "2.4 MB"
          },
          {
            name: "LPU Online",
            specialization: "MBA in Operations and Supply Chain Management",
            logo: IMAGES.lpuLogo,
            fallbackLogo: "/images/lpu-logo.svg",
            image: IMAGES.lpuBuilding,
            accreditation: "NAAC A++ | UGC-Entitled | NIRF Top 50",
            duration: "24 Months",
            emi: getUniversityEmi("LPU Online"),
            batch: getNextUpcomingMonday(),
            pdfSize: "2.5 MB"
          },
          {
            name: "Sikkim Manipal University",
            specialization: "MBA in Operations and Supply Chain Management",
            logo: IMAGES.smuLogo,
            fallbackLogo: "/images/smu-logo.svg",
            image: IMAGES.smuBuilding,
            accreditation: "NAAC A+ | UGC-Entitled | 10+ Yrs Legacy",
            duration: "24 Months",
            emi: getUniversityEmi("Sikkim Manipal University"),
            batch: getNextUpcomingMonday(),
            pdfSize: "2.0 MB"
          }
        ]}
      />

      {/* 8. Faculty, 9. Who Should Choose, 10. Learning Experience, 11. Video Testimonials, 14. Placement Support, 15. Hiring Companies */}
      <MarketingFacultyTestimonials 
        whoShouldChooseItems={[
          "Engineering and technical graduates who want to move into operations and supply chain leadership",
          "Working professionals in manufacturing, logistics, procurement or supply chain roles seeking career progression",
          "Professionals in e-commerce and retail operations wanting a formal management qualification",
          "Career switchers who enjoy problem-solving, process improvement and resource management",
          "Aspiring Operations Managers, Supply Chain Managers and Plant Managers"
        ]}
        learningExperienceItems={[
          "Live interactive classes conducted by industry-experienced faculty",
          "Recorded sessions available for revision, anytime and anywhere",
          "Real-world case studies and a specialization-focused capstone project",
          "Access to a Learning Management System (LMS) with study material, assignments and assessments",
          "Mentorship and doubt-resolution support throughout the programme",
          "Peer learning through discussion forums and group projects"
        ]}
        facultyTitle="Learn From Faculty Who Bring the MBA in Operations and Supply Chain Management Industry Into the Classroom"
        facultySubtitle="Guidance from seasoned supply chain directors, plant operations heads, logistics experts, and Lean Six Sigma Master Black Belts."
        genericFacultyList={[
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
        ]}
        videoTitle="Video Testimonials"
        videoSubtitle="Hear directly from students about their experience with the programme:"
        genericVideos={[
          {
            id: "ops-video-1",
            studentName: "Rohit Verma",
            programme: "Online MBA in Operations and Supply Chain Management",
            university: "Manipal University Jaipur",
            thumbnail: "/images/manipal-campus.png",
            youtubeId: "dQw4w9WgXcQ",
            context: "The live classes fit perfectly around my job, and the MBA in Operations and Supply Chain Management specialization gave me the exact skills I needed to move into an Operations Manager role.",
            batchOrPlacement: "Now working as: Operations Manager",
            duration: "1:42"
          },
          {
            id: "ops-video-2",
            studentName: "Neha Nair",
            programme: "Online MBA in Operations and Supply Chain Management",
            university: "LPU Online",
            thumbnail: "/images/lovely-campus.webp",
            youtubeId: "dQw4w9WgXcQ",
            context: "The capstone project and case studies felt real, not just theory. It helped me speak confidently about logistics and warehouse management in interviews.",
            batchOrPlacement: "Now working as: Logistics Manager",
            duration: "2:05"
          },
          {
            id: "ops-video-3",
            studentName: "Vikram Kulkarni",
            programme: "Online MBA in Operations and Supply Chain Management",
            university: "Sikkim Manipal University",
            thumbnail: "/images/smu-mba.svg",
            youtubeId: "dQw4w9WgXcQ",
            context: "The placement assistance team helped me rework my resume and prepare for procurement interviews. I landed a Procurement Manager role within months of graduating.",
            batchOrPlacement: "Now working as: Procurement Manager",
            duration: "1:58"
          }
        ]}
        placementTitle="Placement / Career Support"
        placementSubtitle="End-to-end guidance to bridge your academic learning with top hiring managers."
        placementPillars={[
          {
            title: "Placement Assistance & Counselling",
            desc: "Placement assistance and career counselling throughout and after the programme"
          },
          {
            title: "Resume & Interview Prep",
            desc: "Resume building and interview preparation support"
          },
          {
            title: "Recruiter Network Access",
            desc: "Access to recruiter and employer networks maintained by partner universities"
          },
          {
            title: "Career Guidance Sessions",
            desc: "Career guidance sessions to help you choose the right specialization and career path"
          }
        ]}
        hiringTitle="Top Hiring Companies"
        hiringSubtitle="Organisations actively hiring for operations and supply chain management roles in India include:"
        hiringCompanies={[
          "Amazon",
          "Flipkart",
          "DHL",
          "Maersk",
          "Reliance Retail",
          "Tata Motors",
          "Blue Dart",
          "Ecom Express"
        ]}
        hiringDisclaimer="This is an illustrative list of companies known to hire for this specialization in India, based on published industry sources. It is not a confirmed placement partner list; verify current recruiter tie-ups with each partner university's placement cell before publishing as a claim."
      />

      {/* Internal Linking & Navigation */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 shadow-sm">
          <div className="max-w-3xl mb-6">
            <span className="text-xs font-bold uppercase tracking-wider text-[#F26522] block mb-1">
              Explore Universities &amp; Programmes
            </span>
            <h3 className="text-2xl font-extrabold text-[#1A1A1A] mb-2">
              Featured Universities for Online MBA in Operations &amp; Supply Chain
            </h3>
            <p className="text-xs sm:text-sm text-gray-600">
              Compare accredited Online MBA programmes across partner universities or browse related specializations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {/* Manipal University Jaipur */}
            <div className="border border-gray-200 rounded-xl p-4 bg-gray-50/50 hover:border-[#F26522] hover:bg-white transition-all flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold bg-orange-100 text-[#F26522] px-2 py-0.5 rounded-full inline-block mb-2">
                  NAAC A+ Accredited
                </span>
                <h4 className="text-sm font-bold text-gray-900 mb-1">Manipal University Jaipur</h4>
                <p className="text-xs text-gray-600 mb-3 leading-relaxed">
                  Dual-focused Operations &amp; Supply Chain track with live weekend masterclasses and placement support.
                </p>
              </div>
              <button
                onClick={() => handleOpenLeadModal('nav_card_muj', 'Manipal University Jaipur')}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#F26522] hover:underline cursor-pointer"
              >
                <span>View MUJ Details</span>
                <ArrowRight size={13} />
              </button>
            </div>

            {/* LPU Online */}
            <div className="border border-gray-200 rounded-xl p-4 bg-gray-50/50 hover:border-[#F26522] hover:bg-white transition-all flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full inline-block mb-2">
                  NAAC A++ Accredited
                </span>
                <h4 className="text-sm font-bold text-gray-900 mb-1">LPU Online</h4>
                <p className="text-xs text-gray-600 mb-3 leading-relaxed">
                  Flexible Online MBA in Operations &amp; Supply Chain with NIRF top ranking and low EMI options.
                </p>
              </div>
              <button
                onClick={() => handleOpenLeadModal('nav_card_lpu', 'LPU Online')}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#F26522] hover:underline cursor-pointer"
              >
                <span>View LPU Details</span>
                <ArrowRight size={13} />
              </button>
            </div>

            {/* Sikkim Manipal University */}
            <div className="border border-gray-200 rounded-xl p-4 bg-gray-50/50 hover:border-[#F26522] hover:bg-white transition-all flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full inline-block mb-2">
                  Single Combined Specialization
                </span>
                <h4 className="text-sm font-bold text-gray-900 mb-1">Sikkim Manipal University</h4>
                <p className="text-xs text-gray-600 mb-3 leading-relaxed">
                  Dedicated single combined Operations &amp; Supply Chain Management degree track.
                </p>
              </div>
              <button
                onClick={() => handleOpenLeadModal('nav_card_smu', 'Sikkim Manipal University')}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#F26522] hover:underline cursor-pointer"
              >
                <span>View SMU Details</span>
                <ArrowRight size={13} />
              </button>
            </div>
          </div>

          {/* Related MBA Specializations Navigation */}
          <div className="pt-6 border-t border-gray-100">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h4 className="text-sm font-bold text-gray-900">Explore Other MBA Specializations</h4>
                <p className="text-xs text-gray-500">Compare curriculum, career paths, and eligibility across management tracks.</p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Link
                  to="/courses?category=Management"
                  className="text-xs font-semibold text-[#0B1B48] hover:text-[#F26522] hover:bg-orange-50 bg-blue-50/60 border border-blue-200 px-2.5 py-1 rounded-md transition-colors"
                >
                  All Online MBA Programmes →
                </Link>
                <Link
                  to="/mba/it-fintech"
                  className="text-xs text-gray-700 hover:text-[#F26522] hover:bg-orange-50 bg-gray-50 border border-gray-200 px-2.5 py-1 rounded-md transition-colors"
                >
                  MBA in IT &amp; FinTech
                </Link>
                <Link
                  to="/mba/information-systems"
                  className="text-xs text-gray-700 hover:text-[#F26522] hover:bg-orange-50 bg-gray-50 border border-gray-200 px-2.5 py-1 rounded-md transition-colors"
                >
                  MBA in Information Systems
                </Link>
                <Link
                  to="/mba/finance"
                  className="text-xs text-gray-700 hover:text-[#F26522] hover:bg-orange-50 bg-gray-50 border border-gray-200 px-2.5 py-1 rounded-md transition-colors"
                >
                  MBA in Finance
                </Link>
                <Link
                  to="/mba/data-science"
                  className="text-xs text-gray-700 hover:text-[#F26522] hover:bg-orange-50 bg-gray-50 border border-gray-200 px-2.5 py-1 rounded-md transition-colors"
                >
                  MBA in Data Science
                </Link>
                <Link
                  to="/mba/marketing"
                  className="text-xs text-gray-700 hover:text-[#F26522] hover:bg-orange-50 bg-gray-50 border border-gray-200 px-2.5 py-1 rounded-md transition-colors"
                >
                  MBA in Marketing
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 12. Admission, 13. Fees & EMI, 17. Comparison Section, 18. FAQs, 19. Final CTA */}
      <MarketingComparisonFaq 
        admissionEligibility={{
          title: "Bachelor's Degree in Any Discipline",
          description: "Eligibility: A bachelor's degree in any discipline from a recognised university, typically with a minimum of 50% aggregate marks (may vary slightly by university)."
        }}
        admissionSteps={[
          {
            step: '01',
            title: 'Choose your university',
            subtitle: 'Step 1',
            description: 'Select your preferred university among Manipal University Jaipur, LPU Online, or Sikkim Manipal University.',
            icon: Building2,
            badge: 'Step 1'
          },
          {
            step: '02',
            title: 'Select MBA in Operations and Supply Chain Management as your specialization',
            subtitle: 'Step 2',
            description: 'Choose Operations and Supply Chain Management as your specialized management track.',
            icon: GraduationCap,
            badge: 'Step 2'
          },
          {
            step: '03',
            title: 'Submit the application form with required details',
            subtitle: 'Step 3',
            description: 'Submit the online application form with basic personal and educational credentials.',
            icon: FileText,
            badge: 'Step 3'
          },
          {
            step: '04',
            title: 'Upload required documents (mark sheets, ID proof, photograph)',
            subtitle: 'Step 4',
            description: 'Upload mark sheets, graduation certificates, government ID proof, and passport photograph.',
            icon: UploadCloud,
            badge: 'Step 4'
          },
          {
            step: '05',
            title: 'Pay fees and confirm admission',
            subtitle: 'Step 5',
            description: 'Pay semester fees or opt for no-cost EMI to confirm admission and receive LMS credentials.',
            icon: CreditCard,
            badge: 'Step 5'
          }
        ]}
        feeHighlights={[
          {
            title: "Total Programme Fee Varies",
            tag: "Exact Quote",
            description: "Total programme fee varies by university; get an exact quote based on your chosen university and specialization",
            icon: CreditCard
          },
          {
            title: "Low Application Fee",
            tag: "Easy Start",
            description: "Low application fee to begin the admission process",
            icon: Sparkles
          },
          {
            title: "No-Cost EMI Options",
            tag: "Instalments",
            description: "No-cost EMI and instalment options available on select universities",
            icon: ShieldCheck
          },
          {
            title: "Scholarships Available",
            tag: "Merit & Work Ex",
            description: "Scholarships available for meritorious candidates and working professionals (university-specific)",
            icon: Star
          }
        ]}
        feePlaceholderNotice="Current fee slabs and scholarship percentages per partner university can be confirmed directly with our admission counselling team."
        comparisonTitle="Online MBA vs Correspondence, Distance and Executive MBA in Operations and Supply Chain Management"
        comparisonSubtitle="Detailed comparison between delivery models, target learners, and budget expectations"
        comparisonColumns={{
          col1: "Factor",
          col2: "Online MBA (This Programme)",
          col3: "Correspondence / Distance MBA",
          col4: "Executive MBA"
        }}
        comparisonRows={[
          {
            factor: "Delivery Mode",
            thisSpec: "Live online classes plus recorded sessions and LMS access",
            alt: "Correspondence/Distance MBA: primarily self-study with printed or emailed material, limited live interaction",
            alt2: "Executive MBA: campus-based residencies, typically for senior operations professionals with 8+ years of experience"
          },
          {
            factor: "Best Suited For",
            thisSpec: "Working operations and supply chain professionals wanting live faculty interaction with full flexibility",
            alt: "Learners who prefer self-paced study over live classes",
            alt2: "Senior operations professionals seeking a premium, cohort-based leadership programme"
          },
          {
            factor: "Typical Fees",
            thisSpec: "Moderate, with EMI options widely available",
            alt: "Generally the lowest-cost option",
            alt2: "Generally the highest-cost option among the three"
          }
        ]}
        faqsData={[
          {
            q: "Q1. Is an Online MBA in Operations and Supply Chain Management valid in India?",
            a: "Yes. A UGC-entitled Online MBA in Operations and Supply Chain Management from an approved university is recognised across India for employment and further studies, on par with a regular MBA degree."
          },
          {
            q: "Q2. What is the eligibility for MBA in Operations?",
            a: "A bachelor's degree in any discipline from a recognised university, typically with a minimum of 50% aggregate marks (varies slightly by university). Engineering graduates are common applicants but it is open to all disciplines."
          },
          {
            q: "Q3. What is the MBA operations syllabus?",
            a: "The syllabus covers core management subjects in the first year, followed by specialization subjects such as supply chain management, logistics and distribution, procurement, quality management (Six Sigma), inventory and warehouse management, and ERP in the second year. A full semester-wise breakdown is provided in the Curriculum section above."
          },
          {
            q: "Q4. What is the difference between an online, correspondence and distance MBA in operations?",
            a: "An online MBA includes live interactive classes, recorded sessions and an LMS, while a correspondence or distance MBA in Operations is largely self-study based with limited or no live faculty interaction. Both are UGC-recognised when offered by an approved university, but the online mode offers stronger engagement and placement support."
          },
          {
            q: "Q5. How is an Executive MBA in Supply Chain Management different from a regular online MBA?",
            a: "An Executive MBA in Supply Chain Management is typically designed for senior operations and logistics professionals with significant work experience and often involves campus residencies, while a regular Online MBA in Operations and Supply Chain Management is open to fresh graduates and professionals at any career stage and is delivered fully online."
          },
          {
            q: "Q6. Is this the same as an operations and supply chain management masters program offered abroad?",
            a: "The core subject areas overlap significantly, but an Indian UGC-entitled Online MBA in Operations and Supply Chain Management is more affordable, can be completed alongside a job, and is recognised for employment in India."
          },
          {
            q: "Q7. Do I need an engineering background to pursue MBA in Operations and Supply Chain?",
            a: "No, though it is common among engineering graduates. The programme is open to graduates from any discipline; the curriculum builds operational and supply chain fundamentals from the ground up."
          },
          {
            q: "Q8. What career roles can I expect after this MBA?",
            a: "Common roles include Operations Manager, Supply Chain Manager, Logistics Manager, Plant Manager and Procurement Manager."
          },
          {
            q: "Q9. Which universities offer MBA in Operations and Supply Chain?",
            a: "You can pursue this specialization through Sikkim Manipal University (as a single combined specialization), or through Manipal University Jaipur and LPU Online (as a dual specialization combining their separate Operations and Supply Chain electives). We recommend comparing these options with our counselling team."
          },
          {
            q: "Q10. Is EMI available for the programme fee?",
            a: "Yes. All three universities currently offering this specialization provide EMI and instalment options, along with scholarships for eligible candidates."
          }
        ]}
        ctaTitle="Get Complete MBA in Operations and Supply Chain Management Programme Information"
        ctaSubtitle="Get details about: Eligibility, Fees & EMI, Curriculum, Career Opportunities, Admission Process, Programme Duration"
        ctaButtonText="Get MBA Details"
        defaultSpecialization="MBA in Operations and Supply Chain Management"
      />
      
      {/* Mobile Sticky CTA Footer */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-2 z-40 flex items-center gap-2 shadow-[0_-4px_16px_rgba(0,0,0,0.08)]">
        <button
          onClick={() => {
            trackConversion('form_submit', { form_trigger: 'mobile_sticky_get_details', course: 'MBA in Operations and Supply Chain Management' });
            handleOpenLeadModal('mobile_sticky_get_details');
          }}
          className="flex-1 bg-[#F26522] hover:bg-[#D4551A] text-white py-2.5 px-2 rounded-lg font-bold text-xs flex items-center justify-center gap-1 shadow-sm cursor-pointer"
        >
          <span>Get Details</span>
        </button>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackConversion('whatsapp_click', { course: 'MBA in Operations and Supply Chain Management' })}
          className="flex-1 bg-[#25D366] text-white py-2.5 px-2 rounded-lg font-bold text-xs text-center flex items-center justify-center gap-1 shadow-sm cursor-pointer"
        >
          <MessageSquare size={14} /> WhatsApp
        </a>
        <a
          href="tel:+919986893013"
          onClick={() => trackConversion('call_click', { course: 'MBA in Operations and Supply Chain Management' })}
          className="flex-1 bg-gray-800 text-white py-2.5 px-2 rounded-lg font-bold text-xs text-center flex items-center justify-center gap-1 shadow-sm font-sans cursor-pointer"
        >
          <Phone size={14} /> Call
        </a>
      </div>
    </div>
  );
}
