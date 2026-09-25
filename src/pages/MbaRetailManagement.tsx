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

export function MbaRetailManagement() {
  const { openModal, isOpen } = useModal();
  const [hasTriggeredExitIntent, setHasTriggeredExitIntent] = useState(false);

  // SEO Title & Description, Canonical URL, OpenGraph, Keywords + JSON-LD Schema
  useEffect(() => {
    const prevTitle = document.title;
    const metaTitle = "Online MBA in Retail Management | Compare Top Universities - Marvell";
    document.title = metaTitle;

    const newDesc = "Compare UGC-entitled Online MBA in Retail Management programmes from 20+ top universities. Check fees, eligibility, career scope and EMI. Get free counselling.";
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
    const keywordsContent = "correspondence mba in retail management, distance mba in retail management, executive mba in retail management, masters program in retail management, mba retail management syllabus, online mba degree in retail management, online mba in retail management";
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
      canonicalLink.setAttribute('href', 'https://marvelleducation.com/mba/retail-management/');
    } else {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      canonicalLink.setAttribute('href', 'https://marvelleducation.com/mba/retail-management/');
      document.head.appendChild(canonicalLink);
    }

    // Course Schema (JSON-LD)
    const courseSchema = {
      "@context": "https://schema.org",
      "@type": "Course",
      "name": "Online MBA in Retail Management",
      "description": "2-Year UGC-entitled Online MBA in Retail Management covering retail operations, merchandising, consumer behaviour, retail marketing strategy, and e-commerce from top universities.",
      "keywords": keywordsContent,
      "provider": {
        "@type": "Organization",
        "name": "Marvell Education",
        "sameAs": "https://marvelleducation.com"
      },
      "educationalCredentialAwarded": "Master of Business Administration (Retail Management)",
      "timeRequired": "P2Y"
    };

    // FAQPage Schema (JSON-LD)
    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Is an Online MBA in Retail Management valid in India?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. A UGC-entitled Online MBA in Retail Management from an approved university is recognised across India for employment and further studies, on par with a regular MBA degree."
          }
        },
        {
          "@type": "Question",
          "name": "What is the online MBA Retail Management syllabus?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The syllabus covers core management subjects in the first year, followed by specialization subjects such as retail operations, merchandising, category management, international retailing and e-commerce/omni-channel retail in the second year."
          }
        },
        {
          "@type": "Question",
          "name": "What is the eligibility for MBA in Retail Management?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A bachelor's degree in any discipline from a recognised university, typically with a minimum of 50% aggregate marks (varies slightly by university)."
          }
        }
      ]
    };

    const courseScript = document.createElement('script');
    courseScript.type = 'application/ld+json';
    courseScript.id = 'course-schema-retail';
    courseScript.text = JSON.stringify(courseSchema);
    document.head.appendChild(courseScript);

    const faqScript = document.createElement('script');
    faqScript.type = 'application/ld+json';
    faqScript.id = 'faq-schema-retail';
    faqScript.text = JSON.stringify(faqSchema);
    document.head.appendChild(faqScript);

    return () => {
      document.title = prevTitle;
      const cScript = document.getElementById('course-schema-retail');
      if (cScript) cScript.remove();
      const fScript = document.getElementById('faq-schema-retail');
      if (fScript) fScript.remove();
    };
  }, []);

  // Exit intent modal trigger
  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (typeof window !== 'undefined' && window.innerWidth < 768) return;
      if (e.clientY <= 0 && !hasTriggeredExitIntent && !isOpen) {
        setHasTriggeredExitIntent(true);
        openModal('retail_exit_intent', {
          course_name: 'Online MBA in Retail Management',
          course_degree: 'Master of Business Administration',
          title: 'Still Exploring MBA in Retail Management Options?',
          subtitle: 'Get a free comparison of fees, specialization depth and placement support across 20+ universities.',
          form_trigger: 'retail_exit_intent',
          page_url: window.location.href
        });
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [hasTriggeredExitIntent, isOpen, openModal]);

  const handleOpenLeadModal = (trigger: string, universityName?: string) => {
    trackConversion('form_submit', { form_trigger: trigger, university: universityName, course: 'MBA in Retail Management' });
    openModal(trigger, universityName || 'MBA in Retail Management');
  };

  const handleDownloadCurriculum = (universityName: string) => {
    trackConversion('form_submit', { form_trigger: 'curriculum_download', university: universityName, course: 'MBA in Retail Management' });
    openModal(`download_curriculum_${universityName.toLowerCase().replace(/\s+/g, '_')}`, universityName);
  };

  const whatsappUrl = getWhatsAppURL('Hi, I want to know more about the MBA in Retail Management programme.');

  return (
    <div className="bg-white min-h-screen">
      {/* 1. Hero Section & 2. Trust Bar & 3. Key Highlights & 4. Why Choose Section */}
      <MarketingHero 
        onOpenLeadModal={handleOpenLeadModal}
        title="Online MBA in Retail Management for Leadership Careers in"
        highlightText="India's Booming Retail Sector"
        subtitle="Build expertise in retail operations, merchandising, consumer behaviour and retail marketing strategy with an industry-focused Online MBA in Retail Management from top universities."
        specs={["2 Years", "100% Online", "UGC-Entitled", "Placement Assistance", "EMI Available*"]}
        highlightsTitle="Key Highlights"
        highlightsSubtitle="Everything you need to master store operations, omni-channel retailing, merchandising, and retail leadership."
        highlights={[
          {
            title: "UGC-Entitled 2-Year Degree",
            desc: "2-year UGC-entitled Online MBA with a dedicated Retail Management specialization"
          },
          {
            title: "End-to-End Curriculum",
            desc: "Curriculum covers retail operations, merchandising, consumer behaviour, retail marketing and e-commerce"
          },
          {
            title: "Live & Recorded Classes",
            desc: "Live interactive classes plus recorded sessions, so working retail professionals never miss a session"
          },
          {
            title: "Industry Case Studies",
            desc: "Case studies built around real store operations, category management and omni-channel retail scenarios"
          },
          {
            title: "Capstone Strategy Project",
            desc: "Capstone project applying retail strategy to a real business problem"
          },
          {
            title: "Dedicated Placement Support",
            desc: "Dedicated placement assistance for roles across organised retail, e-commerce, FMCG and fashion"
          },
          {
            title: "Clear Fee & Flexible EMI",
            desc: "Clear MBA Retail Management syllabus and fee structure, with flexible EMI options across universities"
          },
          {
            title: "Choice of Top Universities",
            desc: "Choose an Online MBA in Retail Management from top universities including Manipal University Jaipur, Amity University Online and LPU Online"
          }
        ]}
        whyChooseTitle="Why Choose an Online MBA in Retail Management?"
        whyChooseSubtitle="Retail is one of India's largest and fastest-growing sectors, creating sustained demand for trained retail managers."
        whyChoose={[
          {
            title: "Enter One of India's Largest, Fastest-Growing Sectors",
            desc: "India's retail market is one of the largest in the world, with organised retail still under-penetrated, creating sustained demand for trained retail managers over the next decade."
          },
          {
            title: "Master End-to-End Retail Operations",
            desc: "Learn store operations, inventory management, merchandising, category management and customer experience as one connected discipline."
          },
          {
            title: "Understand the Modern Omni-Channel Customer",
            desc: "Study consumer behaviour, retail analytics and e-commerce integration, reflecting how retail today spans physical stores and digital channels together."
          },
          {
            title: "Open Doors Across Every Retail Format",
            desc: "Prepare for roles across fashion, FMCG, electronics, e-commerce, luxury retail and quick commerce, not just traditional brick-and-mortar retail."
          },
          {
            title: "Build a Fast Path to Leadership",
            desc: "Retail offers a clear, visible career ladder, from store manager to regional manager to category head, making career progression easier to track and plan."
          }
        ]}
      />

      {/* 5. Career Opportunities, 6. Curriculum, 7. Download Curriculum Cards */}
      <MarketingCurriculumSection 
        onDownloadCurriculum={handleDownloadCurriculum}
        specializationName="Retail Management"
        careerTitle="What Can You Do After an Online MBA in Retail Management?"
        careerSubtitle="Explore career pathways, example leadership designations, and indicative annual salary structures for MBA Retail Management graduates."
        careerRoles={[
          { path: "Store Operations", role: "Retail Store Manager", salary: "Rs. 5 - 12 LPA" },
          { path: "Category Management", role: "Category Manager", salary: "Rs. 7 - 15 LPA" },
          { path: "Retail Supply Chain", role: "Supply Chain & Logistics Manager", salary: "Rs. 8 - 18 LPA" },
          { path: "E-commerce", role: "E-commerce Manager", salary: "Rs. 7 - 15 LPA" },
          { path: "Merchandising", role: "Merchandising Manager", salary: "Rs. 6 - 13 LPA" },
          { path: "Retail Marketing", role: "Retail Marketing Manager", salary: "Rs. 6 - 14 LPA" },
          { path: "Regional Operations", role: "Regional / Area Manager", salary: "Rs. 9 - 18 LPA" },
          { path: "Leadership", role: "Zonal Head / VP Retail (with experience)", salary: "Rs. 20 LPA and above" }
        ]}
        salaryDisclaimer="Salary ranges are indicative, compiled from published industry salary benchmarking sources for MBA Retail Management graduates in India, and vary by retail format (FMCG, fashion, e-commerce, luxury), city and experience."
        curriculumTitle="Semester-Wise Curriculum"
        curriculumSubtitle="Semester-wise structure (indicative; may vary slightly by university):"
        semesterData={[
          {
            sem: 1,
            title: "Semester 1: Foundation Management & Marketing",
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
            title: "Semester 2: Advanced Core & Introduction to Retail",
            subjects: [
              "Marketing Management II",
              "Consumer Behaviour",
              "Financial Management",
              "Human Resource Management",
              "Business Research Methods",
              "Introduction to Retail Management"
            ]
          },
          {
            sem: 3,
            title: "Semester 3 (Specialization): Operations, Merchandising & Retailing",
            isSpecialization: true,
            subjects: [
              "Retail Operations Management",
              "Merchandising Management",
              "Retail Marketing Environment",
              "International Retailing",
              "Category Management",
              "Strategic Management"
            ]
          },
          {
            sem: 4,
            title: "Semester 4 (Specialization): E-commerce, Supply Chain & Capstone",
            isSpecialization: true,
            subjects: [
              "E-commerce and Omni-Channel Retail",
              "Retail Supply Chain Management",
              "Entrepreneurship in Retail Business",
              "Retail Management Capstone Project",
              "Elective I",
              "Elective II"
            ]
          }
        ]}
        downloadTitle="Download Curriculum by University"
        downloadSubtitle="Compare the Online MBA in Retail Management across our partner universities and download the detailed, semester-wise curriculum PDF for each. Every card below is a self-contained lead-capture unit for the page."
        universities={[
          {
            name: "Manipal University Jaipur",
            specialization: "MBA in Retail Management",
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
            name: "Amity University Online",
            specialization: "MBA in Retail Management",
            logo: IMAGES.amityLogo,
            fallbackLogo: "/images/amity-university-logo.svg",
            image: IMAGES.amityBuilding,
            accreditation: "NAAC A+ | UGC-Entitled | WES Recognised",
            duration: "24 Months",
            emi: getUniversityEmi("Amity University Online"),
            batch: getNextUpcomingMonday(),
            pdfSize: "2.6 MB"
          },
          {
            name: "LPU Online",
            specialization: "MBA in Retail Management",
            logo: IMAGES.lpuLogo,
            fallbackLogo: "/images/lpu-logo.svg",
            image: IMAGES.lpuBuilding,
            accreditation: "NAAC A++ | UGC-Entitled | NIRF Top 50",
            duration: "24 Months",
            emi: getUniversityEmi("LPU Online"),
            batch: getNextUpcomingMonday(),
            pdfSize: "2.5 MB"
          }
        ]}
      />

      {/* 8. Faculty, 9. Who Should Choose, 10. Learning Experience, 11. Video Testimonials, 14. Placement Support, 15. Hiring Companies */}
      <MarketingFacultyTestimonials 
        whoShouldChooseItems={[
          "Graduates who want to build a career in organised retail, e-commerce or FMCG",
          "Working professionals in store operations, sales or merchandising seeking career progression into management",
          "Fashion, luxury and consumer goods professionals wanting a formal management qualification",
          "Career switchers who enjoy customer-facing, fast-paced business environments",
          "Professionals aiming for roles such as Store Manager, Category Manager, E-commerce Manager or Regional Manager"
        ]}
        learningExperienceItems={[
          "Live interactive classes conducted by industry-experienced faculty",
          "Recorded sessions available for revision, anytime and anywhere",
          "Real-world case studies and a specialization-focused capstone project",
          "Access to a Learning Management System (LMS) with study material, assignments and assessments",
          "Mentorship and doubt-resolution support throughout the programme",
          "Peer learning through discussion forums and group projects"
        ]}
        facultyTitle="Learn From Faculty Who Bring the MBA in Retail Management Industry Into the Classroom"
        facultySubtitle="Guidance from seasoned retail store operations heads, merchandising directors, omni-channel specialists, and brand managers."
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
            id: "retail-video-1",
            studentName: "Rohit Verma",
            programme: "Online MBA in Retail Management",
            university: "Manipal University Jaipur",
            thumbnail: "/images/manipal-campus.png",
            youtubeId: "dQw4w9WgXcQ",
            context: "The live classes fit perfectly around my job, and the MBA in Retail Management specialization gave me the exact skills I needed to move into a Retail Store Manager role.",
            batchOrPlacement: "Now working as: Retail Store Manager",
            duration: "1:42"
          },
          {
            id: "retail-video-2",
            studentName: "Neha Nair",
            programme: "Online MBA in Retail Management",
            university: "Amity University Online",
            thumbnail: "/images/amity-campus.webp",
            youtubeId: "dQw4w9WgXcQ",
            context: "The capstone project and case studies felt real, not just theory. It helped me speak confidently about omni-channel retail and category management in interviews.",
            batchOrPlacement: "Now working as: Supply Chain & Logistics Manager",
            duration: "2:05"
          },
          {
            id: "retail-video-3",
            studentName: "Vikram Kulkarni",
            programme: "Online MBA in Retail Management",
            university: "LPU Online",
            thumbnail: "/images/lovely-campus.webp",
            youtubeId: "dQw4w9WgXcQ",
            context: "The placement assistance team helped me rework my resume and prepare for interviews. I landed a Merchandising Manager role within months of graduating.",
            batchOrPlacement: "Now working as: Merchandising Manager",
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
        hiringSubtitle="Organisations actively hiring for retail management roles in India include:"
        hiringCompanies={[
          "Reliance Retail",
          "Aditya Birla Group",
          "Flipkart",
          "Amazon",
          "Meesho",
          "Future Retail",
          "Tata Group",
          "Zara / Inditex"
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
              Featured Universities for Online MBA in Retail Management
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
                  Dedicated Retail Management specialization track with practical store management modules.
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

            {/* Amity University Online */}
            <div className="border border-gray-200 rounded-xl p-4 bg-gray-50/50 hover:border-[#F26522] hover:bg-white transition-all flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full inline-block mb-2">
                  NAAC A+ Accredited
                </span>
                <h4 className="text-sm font-bold text-gray-900 mb-1">Amity University Online</h4>
                <p className="text-xs text-gray-600 mb-3 leading-relaxed">
                  Global curriculum in Retail &amp; Merchandising Management with international faculty masterclasses.
                </p>
              </div>
              <button
                onClick={() => handleOpenLeadModal('nav_card_amity', 'Amity University Online')}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#F26522] hover:underline cursor-pointer"
              >
                <span>View Amity Details</span>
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
                  Flexible Online MBA in Retail Management with NIRF top ranking and low EMI options.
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
                  to="/mba/operations-supply-chain"
                  className="text-xs text-gray-700 hover:text-[#F26522] hover:bg-orange-50 bg-gray-50 border border-gray-200 px-2.5 py-1 rounded-md transition-colors"
                >
                  MBA in Operations &amp; Supply Chain
                </Link>
                <Link
                  to="/mba/marketing"
                  className="text-xs text-gray-700 hover:text-[#F26522] hover:bg-orange-50 bg-gray-50 border border-gray-200 px-2.5 py-1 rounded-md transition-colors"
                >
                  MBA in Marketing
                </Link>
                <Link
                  to="/mba/digital-marketing"
                  className="text-xs text-gray-700 hover:text-[#F26522] hover:bg-orange-50 bg-gray-50 border border-gray-200 px-2.5 py-1 rounded-md transition-colors"
                >
                  MBA in Digital Marketing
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
            description: 'Select your preferred university among Manipal University Jaipur, Amity University Online, or LPU Online.',
            icon: Building2,
            badge: 'Step 1'
          },
          {
            step: '02',
            title: 'Select MBA in Retail Management as your specialization',
            subtitle: 'Step 2',
            description: 'Choose Retail Management as your specialized management track.',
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
        comparisonTitle="Online MBA vs Correspondence, Distance and Executive MBA in Retail Management"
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
            alt2: "Executive MBA: campus-based residencies, typically for senior retail professionals with 8+ years of experience"
          },
          {
            factor: "Best Suited For",
            thisSpec: "Working retail professionals and graduates wanting live faculty interaction with full flexibility",
            alt: "Learners who prefer self-paced study over live classes",
            alt2: "Senior retail professionals seeking a premium, cohort-based leadership programme"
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
            q: "Q1. Is an Online MBA in Retail Management valid in India?",
            a: "Yes. A UGC-entitled Online MBA in Retail Management from an approved university is recognised across India for employment and further studies, on par with a regular MBA degree."
          },
          {
            q: "Q2. What is the online MBA Retail Management syllabus?",
            a: "The syllabus covers core management subjects in the first year, followed by specialization subjects such as retail operations, merchandising, category management, international retailing and e-commerce/omni-channel retail in the second year. A full semester-wise breakdown is provided in the Curriculum section above."
          },
          {
            q: "Q3. What is the difference between an online, correspondence and distance MBA in Retail Management?",
            a: "An online MBA includes live interactive classes, recorded sessions and an LMS, while a correspondence or distance MBA in Retail Management is largely self-study based with limited or no live faculty interaction. Both are UGC-recognised when offered by an approved university, but the online mode offers stronger engagement and placement support."
          },
          {
            q: "Q4. How is an Executive MBA in Retail Management different from a regular online MBA?",
            a: "An Executive MBA in Retail Management is typically designed for senior retail professionals with significant work experience and often involves campus residencies, while a regular Online MBA in Retail Management is open to fresh graduates and professionals at any career stage and is delivered fully online."
          },
          {
            q: "Q5. Is this the same as a masters program in retail management offered abroad?",
            a: "The core subject areas overlap significantly, but an Indian UGC-entitled Online MBA degree in Retail Management is more affordable, can be completed alongside a job, and is recognised for employment in India."
          },
          {
            q: "Q6. Do I need prior retail experience to pursue this MBA?",
            a: "No. The programme is designed for both fresh graduates and working professionals with no prior retail background."
          },
          {
            q: "Q7. What career roles can I expect after this MBA?",
            a: "Common roles include Retail Store Manager, Category Manager, E-commerce Manager, Merchandising Manager and Regional/Area Manager."
          },
          {
            q: "Q8. What is the eligibility for MBA in Retail Management?",
            a: "A bachelor's degree in any discipline from a recognised university, typically with a minimum of 50% aggregate marks (varies slightly by university)."
          },
          {
            q: "Q9. Which universities offer MBA in Retail Management?",
            a: "You can pursue an MBA in Retail Management from top universities including Manipal University Jaipur, Amity University Online and LPU Online, and compare them side by side before choosing."
          },
          {
            q: "Q10. Is EMI available for the programme fee?",
            a: "Yes. Most partner universities offer EMI and instalment options, along with scholarships for eligible candidates."
          }
        ]}
        ctaTitle="Get Complete MBA in Retail Management Programme Information"
        ctaSubtitle="Get details about: Eligibility, Fees & EMI, Curriculum, Career Opportunities, Admission Process, Programme Duration"
        ctaButtonText="Get Details"
        defaultSpecialization="MBA in Retail Management"
      />
      
      {/* Mobile Sticky CTA Footer */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-2 z-40 flex items-center gap-2 shadow-[0_-4px_16px_rgba(0,0,0,0.08)]">
        <button
          onClick={() => {
            trackConversion('form_submit', { form_trigger: 'mobile_sticky_get_details', course: 'MBA in Retail Management' });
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
          onClick={() => trackConversion('whatsapp_click', { course: 'MBA in Retail Management' })}
          className="flex-1 bg-[#25D366] text-white py-2.5 px-2 rounded-lg font-bold text-xs text-center flex items-center justify-center gap-1 shadow-sm cursor-pointer"
        >
          <MessageSquare size={14} /> WhatsApp
        </a>
        <a
          href="tel:+919986893013"
          onClick={() => trackConversion('call_click', { course: 'MBA in Retail Management' })}
          className="flex-1 bg-gray-800 text-white py-2.5 px-2 rounded-lg font-bold text-xs text-center flex items-center justify-center gap-1 shadow-sm font-sans cursor-pointer"
        >
          <Phone size={14} /> Call
        </a>
      </div>
    </div>
  );
}
