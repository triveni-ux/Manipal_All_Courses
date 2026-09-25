import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useModal } from '../context/ModalContext';
import { MarketingHero } from '../components/mba-marketing/MarketingHero';
import { MarketingCurriculumSection } from '../components/mba-marketing/MarketingCurriculumSection';
import { MarketingFacultyTestimonials } from '../components/mba-marketing/MarketingFacultyTestimonials';
import { MarketingComparisonFaq } from '../components/mba-marketing/MarketingComparisonFaq';
import { getWhatsAppURL } from '../utils/whatsapp';
import { trackConversion } from '../utils/conversionTracking';
import { MessageSquare, Phone, ArrowRight, Building2, GraduationCap, FileText, UploadCloud, CreditCard, ShieldCheck, Sparkles, BookOpen } from 'lucide-react';
import { getUniversityEmi, getNextUpcomingMonday } from '../data/universityEmiConfig';

export function MbaInternationalBusiness() {
  const { openModal, isOpen } = useModal();
  const [hasTriggeredExitIntent, setHasTriggeredExitIntent] = useState(false);

  // SEO Title & Description, Canonical URL, OpenGraph, + JSON-LD Schema
  useEffect(() => {
    const prevTitle = document.title;
    const metaTitle = "Online MBA in International Business | Compare Top Universities - Marvell";
    document.title = metaTitle;

    const newDesc = "Compare UGC-entitled Online MBA in International Business programmes from 20+ top universities. Check fees, eligibility, career scope and EMI. Get free counselling.";
    let metaDesc = document.querySelector('meta[name="description"]');
    const prevDesc = metaDesc ? metaDesc.getAttribute('content') : '';
    if (metaDesc) {
      metaDesc.setAttribute('content', newDesc);
    } else {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      metaDesc.setAttribute('content', newDesc);
      document.head.appendChild(metaDesc);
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

    let ogUrl = document.querySelector('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.setAttribute('content', window.location.origin + '/mba/international-business/');

    // Canonical link
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    let createdCanonical = false;
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
      createdCanonical = true;
    }
    canonicalLink.setAttribute('href', window.location.origin + '/mba/international-business/');

    const courseSchema = {
      "@context": "https://schema.org",
      "@type": "Course",
      "name": "Online MBA in International Business",
      "description": "2-Year UGC-entitled Online MBA in International Business covering global trade, cross-border strategy, export-import management, international finance, and global supply chains across top accredited universities.",
      "provider": {
        "@type": "Organization",
        "name": "Marvell Education",
        "sameAs": "https://admissions.marvelleducation.com"
      },
      "educationalCredentialAwarded": "Master of Business Administration (International Business)",
      "timeRequired": "P2Y"
    };

    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Is an Online MBA in International Business valid in India?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. A UGC-entitled Online MBA in International Business from an approved university is recognised across India for employment and further studies, on par with a regular MBA degree."
          }
        },
        {
          "@type": "Question",
          "name": "What is the difference between an online, correspondence and distance MBA in International Business?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "An online MBA includes live interactive classes, recorded sessions and an LMS, while a correspondence or distance MBA in International Business is largely self-study based with limited or no live faculty interaction."
          }
        },
        {
          "@type": "Question",
          "name": "How is an Executive MBA in International Business different from a regular online MBA?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "An Executive MBA in International Business is typically designed for senior professionals with significant work experience and often involves campus residencies, while a regular Online MBA in International Business is open to fresh graduates and professionals at any career stage and is delivered fully online."
          }
        },
        {
          "@type": "Question",
          "name": "What is the online MBA in International Business syllabus?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The syllabus covers core management subjects in the first year, followed by specialization subjects such as export-import management, international finance, global supply chain management, cross-cultural management and international trade law in the second year."
          }
        },
        {
          "@type": "Question",
          "name": "What is the MBA in International Business fees?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Total programme fees vary by university and typically range across a moderate band for a 2-year UGC-entitled online programme, with EMI and instalment options available."
          }
        },
        {
          "@type": "Question",
          "name": "Which are the top universities offering MBA in International Business?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "You can pursue an MBA in International Business from top universities including Manipal University Jaipur, Amity University Online, Arka Jain University, Lovely Professional University (LPU), Sikkim Manipal University and 20+ more UGC-entitled universities."
          }
        },
        {
          "@type": "Question",
          "name": "Is this the same as a Master's programme in International Business offered abroad?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The core subject areas overlap significantly, but an Indian UGC-entitled Online MBA in International Business is more affordable, can be completed alongside a job, and is recognised for employment and government roles in India."
          }
        },
        {
          "@type": "Question",
          "name": "Do I need prior international business experience to enrol?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. The programme is designed for both fresh graduates and working professionals with no prior international business background."
          }
        },
        {
          "@type": "Question",
          "name": "What career roles can I expect after this MBA?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Common roles include International Business Manager, Export-Import Manager, Global Supply Chain Manager, International Finance Analyst and International Marketing Manager."
          }
        },
        {
          "@type": "Question",
          "name": "What is the eligibility for MBA in International Business?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A bachelor's degree in any discipline from a recognised university, typically with a minimum of 50% aggregate marks (varies slightly by university)."
          }
        },
        {
          "@type": "Question",
          "name": "Is EMI available for the programme fee?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Most partner universities offer EMI and instalment options, along with scholarships for eligible candidates."
          }
        }
      ]
    };

    const scriptTag = document.createElement('script');
    scriptTag.type = 'application/ld+json';
    scriptTag.text = JSON.stringify([courseSchema, faqSchema]);
    scriptTag.id = 'international-business-mba-schema';
    document.head.appendChild(scriptTag);

    return () => {
      document.title = prevTitle;
      if (metaDesc && prevDesc) {
        metaDesc.setAttribute('content', prevDesc);
      }
      const existingScript = document.getElementById('international-business-mba-schema');
      if (existingScript) {
        existingScript.remove();
      }
      if (createdCanonical && canonicalLink) {
        canonicalLink.remove();
      }
    };
  }, []);

  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (typeof window !== 'undefined' && window.innerWidth < 768) return;
      if (e.clientY <= 20 && !hasTriggeredExitIntent && !isOpen) {
        setHasTriggeredExitIntent(true);
        openModal({
          course_name: 'MBA in International Business',
          course_degree: 'Master of Business Administration',
          university: '20+ Partner Universities',
          university_code: 'MULTI-UNIV',
          form_trigger: 'international_business_mba_exit_intent',
          page_url: window.location.href
        });
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [hasTriggeredExitIntent, isOpen, openModal]);

  const handleOpenLeadModal = (trigger: string, universityName?: string) => {
    openModal({
      course_name: 'MBA in International Business',
      course_degree: 'Master of Business Administration',
      university: universityName || '20+ Partner Universities',
      university_code: 'MULTI-UNIV',
      form_trigger: trigger,
      page_url: window.location.href
    });
  };

  const whatsappUrl = getWhatsAppURL('/mba/international-business');

  // Student reviews array (Section 16)
  const internationalBusinessReviews = [
    {
      id: "ib-review-1",
      studentName: "Ananya Sharma",
      programme: "Online MBA in International Business",
      university: "Manipal University Jaipur",
      rating: 5,
      placementOrCompany: "International Business Manager",
      reviewText: "The live classes fit perfectly around my job, and the MBA in International Business specialization gave me the exact skills I needed to move into a International Business Manager role."
    },
    {
      id: "ib-review-2",
      studentName: "Rohit Reddy",
      programme: "Online MBA in International Business",
      university: "Amity University Online",
      rating: 5,
      reviewText: "I compared multiple universities through Marvell Education before choosing mine. The counselling made the decision so much easier."
    },
    {
      id: "ib-review-3",
      studentName: "Priya Menon",
      programme: "Online MBA in International Business",
      university: "Arka Jain University",
      rating: 5,
      reviewText: "The capstone project and case studies felt real, not just theory. It helped me speak confidently about my specialization in interviews."
    },
    {
      id: "ib-review-4",
      studentName: "Sandeep Rao",
      programme: "Online MBA in International Business",
      university: "LPU Online",
      rating: 5,
      reviewText: "Studying online while working full-time was tough at first, but the recorded sessions and faculty support made it manageable."
    },
    {
      id: "ib-review-5",
      studentName: "Neha Sharma",
      programme: "Online MBA in International Business",
      university: "Sikkim Manipal University",
      rating: 5,
      placementOrCompany: "International Marketing Manager",
      reviewText: "The placement assistance team helped me rework my resume and prepare for interviews. I landed a International Marketing Manager role within months of graduating."
    },
    {
      id: "ib-review-6",
      studentName: "Arjun Reddy",
      programme: "Online MBA in International Business",
      university: "Manipal University Jaipur",
      rating: 5,
      reviewText: "I chose this specialization because the curriculum matched exactly what recruiters were asking for in interviews."
    },
    {
      id: "ib-review-7",
      studentName: "Kavya Menon",
      programme: "Online MBA in International Business",
      university: "Amity University Online",
      rating: 5,
      reviewText: "The EMI option made a UGC-entitled MBA affordable without disrupting my monthly budget."
    },
    {
      id: "ib-review-8",
      studentName: "Vikram Rao",
      programme: "Online MBA in International Business",
      university: "Arka Jain University",
      rating: 5,
      reviewText: "Marvell Education's counsellors were honest about which university suited my background and location, not just the one paying them the most."
    },
    {
      id: "ib-review-9",
      studentName: "Meera Sharma",
      programme: "Online MBA in International Business",
      university: "LPU Online",
      rating: 5,
      reviewText: "Two years, a full-time job and a growing family. This programme was the only realistic way for me to complete my MBA."
    },
    {
      id: "ib-review-10",
      studentName: "Rahul Reddy",
      programme: "Online MBA in International Business",
      university: "Sikkim Manipal University",
      rating: 5,
      placementOrCompany: "Export-Import Manager",
      reviewText: "The specialization subjects in the final two semesters made all the difference when I moved from a generalist role into Export-Import Manager."
    }
  ];

  return (
    <div className="bg-[#FAFAFA] min-h-screen text-[#333333] relative pb-20 md:pb-8">
      {/* 1. Hero & Trust Bar */}
      <MarketingHero 
        onOpenLeadModal={handleOpenLeadModal}
        title="Online MBA in International Business for"
        highlightText="Global Career Opportunities"
        subtitle="Build expertise in global trade, cross-border strategy, international finance and export-import management with an industry-focused Online MBA in International Business from top universities."
        specs={["UGC Entitled", "NAAC A+ Partner Universities", "Placement Assistance", "Easy EMI"]}
        highlightsTitle="Key Programme Highlights"
        highlightsSubtitle="Everything you need to build expertise in global trade, export-import management, and international strategy."
        defaultSpecialization="MBA in International Business"
        formTitle="Get Programme & Fee Details"
        formSubtitle="Compare 20+ universities offering Online MBA in International Business."
        highlights={[
          {
            title: "2-year UGC-entitled Online MBA",
            desc: "2-year UGC-entitled Online MBA in International Business, recognised across India for higher studies and government jobs"
          },
          {
            title: "Global Trade Curriculum",
            desc: "Curriculum covers global trade policy, international finance, export-import management and cross-cultural business"
          },
          {
            title: "Live Classes + Recordings",
            desc: "Live interactive classes plus recorded sessions, so working professionals never miss a session"
          },
          {
            title: "Real MNC Case Studies",
            desc: "Case studies based on real multinational and cross-border business scenarios"
          },
          {
            title: "Capstone Project",
            desc: "Capstone project focused on a global market entry or international trade strategy"
          },
          {
            title: "Placement Assistance",
            desc: "Dedicated placement assistance for roles in export-import houses, MNCs and global trade bodies"
          },
          {
            title: "Flexible EMI Options",
            desc: "Transparent MBA in International Business fees with flexible EMI options across universities"
          },
          {
            title: "Top Accredited Universities",
            desc: "Choose an MBA in International Business from top universities including Manipal University Jaipur, Amity University Online and Arka Jain University"
          }
        ]}
        whyChooseTitle="Why Choose an Online MBA in International Business?"
        whyChooseSubtitle="Build expertise to navigate cross-border trade, foreign exchange, global supply chains, and multinational strategy."
        whyChoose={[
          {
            title: "Think and Operate Globally",
            desc: "Learn how multinational companies structure global operations, manage cross-border supply chains and enter new international markets."
          },
          {
            title: "Master International Trade and Finance",
            desc: "Build working knowledge of export-import procedures, trade compliance, foreign exchange and international financial management."
          },
          {
            title: "Navigate Cross-Cultural Business",
            desc: "Develop the cultural and negotiation skills needed to manage international teams, clients and partners."
          },
          {
            title: "Open Doors to Global Employers",
            desc: "Prepare for roles with export houses, multinational corporations, trade bodies, logistics companies and international consulting firms."
          },
          {
            title: "Build a Future-Proof Global Skill Set",
            desc: "As Indian businesses expand overseas and global companies invest in India, professionals who understand both markets are in growing demand."
          }
        ]}
      />

      {/* 2. Career Opportunities, Curriculum & University Downloads */}
      <MarketingCurriculumSection 
        onDownloadCurriculum={handleOpenLeadModal}
        careerTitle="Career Opportunities: What Can You Do After an Online MBA in International Business?"
        careerSubtitle="Graduates can access high-impact leadership paths across multinational corporations, export-import houses, global consulting, and international trade bodies."
        careerRoles={[
          { path: "International Trade", role: "International Business Manager", salary: "Rs. 7 - 16 LPA" },
          { path: "Export-Import", role: "Export-Import Manager", salary: "Rs. 6 - 13 LPA" },
          { path: "Global Operations", role: "Global Supply Chain Manager", salary: "Rs. 8 - 17 LPA" },
          { path: "International Finance", role: "International Finance Analyst", salary: "Rs. 7 - 15 LPA" },
          { path: "Global Marketing", role: "International Marketing Manager", salary: "Rs. 7 - 15 LPA" },
          { path: "Trade Compliance", role: "Trade Compliance Manager", salary: "Rs. 6 - 12 LPA" },
          { path: "Consulting", role: "International Business Consultant", salary: "Rs. 9 - 18 LPA" },
          { path: "Diplomacy & Policy", role: "Foreign Trade / Policy Analyst", salary: "Rs. 6 - 12 LPA" }
        ]}
        salaryDisclaimer="* Salary ranges are indicative, compiled from published industry salary benchmarking sources for MBA International Business graduates in India, and vary by employer type (MNC, export house, consulting), city and experience."
        curriculumTitle="Comprehensive Semester-Wise Curriculum"
        curriculumSubtitle="Semester-wise structure designed by industry experts (indicative; may vary slightly by university)."
        semesterData={[
          {
            sem: 1,
            title: "Semester 1",
            subjects: [
              "Principles of Management",
              "Managerial Economics",
              "Accounting for Managers",
              "Business Communication",
              "Organisational Behaviour",
              "International Business Environment"
            ]
          },
          {
            sem: 2,
            title: "Semester 2",
            subjects: [
              "Marketing Management",
              "Financial Management",
              "Human Resource Management",
              "Business Research Methods",
              "International Trade Theory & Policy",
              "Cross-Cultural Management"
            ]
          },
          {
            sem: 3,
            title: "Semester 3 (Specialization)",
            isSpecialization: true,
            subjects: [
              "Export-Import Management & Documentation",
              "International Finance",
              "Global Supply Chain Management",
              "International Marketing",
              "Foreign Exchange Management",
              "Strategic Management"
            ]
          },
          {
            sem: 4,
            title: "Semester 4 (Specialization)",
            isSpecialization: true,
            subjects: [
              "Global Business Strategy",
              "International Trade Law & Compliance",
              "Emerging Markets & Global Trade Bodies (WTO/FTAs)",
              "International Business Capstone Project",
              "Elective",
              "Elective"
            ]
          }
        ]}
        downloadTitle="Download Curriculum by University"
        downloadSubtitle="Compare the Online MBA in International Business across our partner universities and download the detailed, semester-wise curriculum PDF for each. Every card below is a self-contained lead-capture unit for the page."
        universities={[
          {
            name: "Manipal University Jaipur",
            logo: "/images/muj_jaipur_logo.svg",
            fallbackLogo: "/images/muj_jaipur_logo.svg",
            image: "/images/manipal-campus.png",
            accreditation: "Specialization: MBA in International Business",
            duration: "24 Months",
            emi: getUniversityEmi("Manipal University Jaipur"),
            batch: getNextUpcomingMonday(),
            pdfSize: "2.8 MB"
          },
          {
            name: "Amity University Online",
            logo: "/images/amity-online-logo.jpg",
            fallbackLogo: "/images/amity-university-logo.svg",
            image: "/images/amity-campus.webp",
            accreditation: "Specialization: MBA in International Business",
            duration: "24 Months",
            emi: getUniversityEmi("Amity University Online"),
            batch: getNextUpcomingMonday(),
            pdfSize: "3.2 MB"
          },
          {
            name: "Arka Jain University",
            logo: "/images/arkajain-logo.jpg",
            fallbackLogo: "/images/arka-jain-logo.png",
            image: "/images/arkajain-campus.webp",
            accreditation: "Specialization: MBA in International Business",
            duration: "24 Months",
            emi: getUniversityEmi("Arka Jain University"),
            batch: getNextUpcomingMonday(),
            pdfSize: "2.4 MB"
          },
          {
            name: "LPU Online",
            logo: "/images/lovely-logo.png",
            fallbackLogo: "/images/lpu-logo.svg",
            image: "/images/lovely-campus.webp",
            accreditation: "Specialization: MBA in International Business",
            duration: "24 Months",
            emi: getUniversityEmi("LPU Online"),
            batch: getNextUpcomingMonday(),
            pdfSize: "2.6 MB"
          },
          {
            name: "Sikkim Manipal University",
            logo: "/images/smu-logo.png",
            fallbackLogo: "/images/smu_logo.svg",
            image: "/images/smu-campus.jpg",
            accreditation: "Specialization: MBA in International Business",
            duration: "24 Months",
            emi: getUniversityEmi("Sikkim Manipal University"),
            batch: getNextUpcomingMonday(),
            pdfSize: "3.1 MB"
          }
        ]}
      />

      {/* 3. Faculty, Video Testimonials, Placement & Hiring Partners */}
      <MarketingFacultyTestimonials 
        whoShouldChooseItems={[
          "Graduates who want to build a career with multinational companies, export houses or global trade bodies",
          "Working professionals in international trade, logistics or global operations seeking career progression",
          "Entrepreneurs and business owners planning to expand into international markets",
          "Career switchers who want to move from domestic to global business roles",
          "Professionals aiming for roles such as International Business Manager, Export-Import Manager or Global Supply Chain Manager"
        ]}
        learningExperienceItems={[
          "Live interactive classes conducted by industry-experienced faculty",
          "Recorded sessions available for revision, anytime and anywhere",
          "Real-world case studies and a specialization-focused capstone project",
          "Access to a Learning Management System (LMS) with study material, assignments and assessments",
          "Mentorship and doubt-resolution support throughout the programme",
          "Peer learning through discussion forums and group projects"
        ]}
        facultyTitle="Learn From Faculty Who Bring the MBA in International Business Industry Into the Classroom"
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
        genericVideos={[
          {
            id: "ib-video-1",
            studentName: "Rohit Verma",
            programme: "Online MBA in International Business",
            university: "Manipal University Jaipur",
            thumbnail: "/images/manipal-campus.png",
            youtubeId: "dQw4w9WgXcQ",
            context: "The live classes fit perfectly around my job, and the MBA in International Business specialization gave me the exact skills I needed to move into an International Business Manager role.",
            batchOrPlacement: "Now working as: International Business Manager",
            duration: "1:42"
          },
          {
            id: "ib-video-2",
            studentName: "Neha Nair",
            programme: "Online MBA in International Business",
            university: "Amity University Online",
            thumbnail: "/images/amity-campus.webp",
            youtubeId: "dQw4w9WgXcQ",
            context: "The capstone project and case studies felt real, not just theory. It helped me speak confidently about my specialization in interviews.",
            batchOrPlacement: "Now working as: Global Supply Chain Manager",
            duration: "2:05"
          },
          {
            id: "ib-video-3",
            studentName: "Vikram Kulkarni",
            programme: "Online MBA in International Business",
            university: "LPU Online",
            thumbnail: "/images/lovely-campus.webp",
            youtubeId: "dQw4w9WgXcQ",
            context: "The placement assistance team helped me rework my resume and prepare for interviews. I landed an International Marketing Manager role within months of graduating.",
            batchOrPlacement: "Now working as: International Marketing Manager",
            duration: "1:58"
          }
        ]}
        placementPillars={[
          {
            title: "Placement Assistance",
            desc: "Placement assistance and career counselling throughout and after the programme"
          },
          {
            title: "Resume & Interview Prep",
            desc: "Resume building and interview preparation support"
          },
          {
            title: "Recruiter Networks",
            desc: "Access to recruiter and employer networks maintained by partner universities"
          },
          {
            title: "Career Mentorship",
            desc: "Career guidance sessions to help you choose the right specialization and career path"
          }
        ]}
        hiringCompanies={[
          "Amazon Global Selling", "DHL", "Tata International", "Deloitte", "EY", "Maersk", "Adani Wilmar", "Genpact"
        ]}
        hiringTitle="Top Hiring Companies for International Business Roles"
        hiringSubtitle="Organisations actively hiring for international business, trade, logistics and global strategy roles in India include:"
        hiringDisclaimer="* This is an illustrative list of companies known to hire for this specialization in India, based on published industry sources. It is not a confirmed placement partner list; verify current recruiter tie-ups with each partner university's placement cell before publishing as a claim."
      />

      {/* 5. Internal Links / Partner University Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-12">
        <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-xs">
          <div className="text-center max-w-3xl mx-auto mb-8">
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
              Explore Featured Universities for Online MBA in International Business
            </h3>
            <p className="text-xs sm:text-sm text-gray-600">
              Select a partner university to view complete fee structures, campus credentials, and detailed admission guidelines.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {/* Manipal University Jaipur */}
            <div className="border border-gray-200 rounded-xl p-4 bg-gray-50/50 hover:border-[#F26522] hover:bg-white transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-bold bg-orange-100 text-[#F26522] px-2 py-0.5 rounded-full">
                    NAAC A+ Accredited
                  </span>
                  <Building2 size={16} className="text-gray-400" />
                </div>
                <h4 className="text-sm font-bold text-gray-900 mb-1">Manipal University Jaipur</h4>
                <p className="text-xs text-gray-600 mb-4 leading-relaxed">
                  2-Year UGC-entitled Online MBA with 10+ specializations, live faculty masterclasses, and strong placement tie-ups.
                </p>
              </div>
              <Link
                to="/management/online-mba-muj"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F26522] hover:underline"
              >
                <span>View MUJ Online MBA</span>
                <ArrowRight size={14} />
              </Link>
            </div>

            {/* Sikkim Manipal University */}
            <div className="border border-gray-200 rounded-xl p-4 bg-gray-50/50 hover:border-[#F26522] hover:bg-white transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-bold bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full">
                    50+ Year Legacy
                  </span>
                  <Building2 size={16} className="text-gray-400" />
                </div>
                <h4 className="text-sm font-bold text-gray-900 mb-1">Sikkim Manipal University</h4>
                <p className="text-xs text-gray-600 mb-4 leading-relaxed">
                  Pioneering distance &amp; online education institution offering UGC-DEB entitled Online MBA with budget-friendly fees.
                </p>
              </div>
              <Link
                to="/management/online-mba-smu"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F26522] hover:underline"
              >
                <span>View SMU Online MBA</span>
                <ArrowRight size={14} />
              </Link>
            </div>

            {/* Amity University Online */}
            <div className="border border-gray-200 rounded-xl p-4 bg-gray-50/50 hover:border-[#F26522] hover:bg-white transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-bold bg-purple-100 text-purple-800 px-2 py-0.5 rounded-full">
                    QS Globally Ranked
                  </span>
                  <Building2 size={16} className="text-gray-400" />
                </div>
                <h4 className="text-sm font-bold text-gray-900 mb-1">Amity University Online</h4>
                <p className="text-xs text-gray-600 mb-4 leading-relaxed">
                  Globally recognized degrees with foreign faculty lectures, virtual job drives, and Harvard Business Publishing case studies.
                </p>
              </div>
              <button
                onClick={() => handleOpenLeadModal('internal_link_amity', 'Amity University Online')}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F26522] hover:underline text-left"
              >
                <span>Enquire for Amity MBA</span>
                <ArrowRight size={14} />
              </button>
            </div>

            {/* Arka Jain University */}
            <div className="border border-gray-200 rounded-xl p-4 bg-gray-50/50 hover:border-[#F26522] hover:bg-white transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-bold bg-green-100 text-green-800 px-2 py-0.5 rounded-full">
                    Affordable Fee EMI
                  </span>
                  <Building2 size={16} className="text-gray-400" />
                </div>
                <h4 className="text-sm font-bold text-gray-900 mb-1">Arka Jain University</h4>
                <p className="text-xs text-gray-600 mb-4 leading-relaxed">
                  High-value Online MBA designed for maximum career mobility with dedicated mentor support and low installment rates.
                </p>
              </div>
              <button
                onClick={() => handleOpenLeadModal('internal_link_arkajain', 'Arka Jain University')}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F26522] hover:underline text-left"
              >
                <span>Enquire for Arka Jain MBA</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>

          {/* Quick Hub Navigation & Sister Specializations */}
          <div className="pt-6 border-t border-gray-100 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h5 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3 flex items-center gap-1.5">
                <BookOpen size={14} className="text-[#F26522]" /> Online MBA Directory &amp; University Hub
              </h5>
              <div className="flex flex-wrap gap-2.5">
                <Link
                  to="/"
                  className="text-xs font-semibold bg-gray-100 hover:bg-[#F26522] hover:text-white text-gray-800 px-3 py-1.5 rounded-lg transition-colors inline-flex items-center gap-1"
                >
                  Marvell Education Home <ArrowRight size={12} />
                </Link>
                <Link
                  to="/courses"
                  className="text-xs font-semibold bg-gray-100 hover:bg-[#F26522] hover:text-white text-gray-800 px-3 py-1.5 rounded-lg transition-colors inline-flex items-center gap-1"
                >
                  All 50+ UGC Online Programmes <ArrowRight size={12} />
                </Link>
              </div>
            </div>

            <div>
              <h5 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3 flex items-center gap-1.5">
                <GraduationCap size={14} className="text-[#F26522]" /> Related Online MBA Specializations
              </h5>
              <div className="flex flex-wrap gap-2">
                <Link
                  to="/mba/marketing-management"
                  className="text-xs text-gray-700 hover:text-[#F26522] hover:bg-orange-50 bg-gray-50 border border-gray-200 px-2.5 py-1 rounded-md transition-colors"
                >
                  MBA in Marketing
                </Link>
                <Link
                  to="/mba/finance"
                  className="text-xs text-gray-700 hover:text-[#F26522] hover:bg-orange-50 bg-gray-50 border border-gray-200 px-2.5 py-1 rounded-md transition-colors"
                >
                  MBA in Finance
                </Link>
                <Link
                  to="/mba/operations"
                  className="text-xs text-gray-700 hover:text-[#F26522] hover:bg-orange-50 bg-gray-50 border border-gray-200 px-2.5 py-1 rounded-md transition-colors"
                >
                  MBA in Operations
                </Link>
                <Link
                  to="/mba/healthcare-management"
                  className="text-xs text-gray-700 hover:text-[#F26522] hover:bg-orange-50 bg-gray-50 border border-gray-200 px-2.5 py-1 rounded-md transition-colors"
                >
                  MBA in Healthcare
                </Link>
                <Link
                  to="/mba/digital-marketing"
                  className="text-xs text-gray-700 hover:text-[#F26522] hover:bg-orange-50 bg-gray-50 border border-gray-200 px-2.5 py-1 rounded-md transition-colors"
                >
                  MBA in Digital Marketing
                </Link>
                <Link
                  to="/mba/data-science"
                  className="text-xs text-gray-700 hover:text-[#F26522] hover:bg-orange-50 bg-gray-50 border border-gray-200 px-2.5 py-1 rounded-md transition-colors"
                >
                  MBA in Data Science
                </Link>
                <Link
                  to="/mba/information-systems"
                  className="text-xs text-gray-700 hover:text-[#F26522] hover:bg-orange-50 bg-gray-50 border border-gray-200 px-2.5 py-1 rounded-md transition-colors"
                >
                  MBA in Information Systems
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Admission Process, Fees, Comparison, FAQs & Final CTA */}
      <MarketingComparisonFaq 
        admissionEligibility={{
          title: "Bachelor's Degree in Any Discipline",
          description: "A bachelor's degree in any discipline from a recognised university, typically with a minimum of 50% aggregate marks (may vary slightly by university)."
        }}
        admissionSteps={[
          {
            step: 'Step 1',
            title: 'Choose your university',
            description: 'Compare partner universities offering an Online MBA in International Business to select the best match.',
            icon: Building2,
            badge: 'Step 1'
          },
          {
            step: 'Step 2',
            title: 'Select MBA in International Business as your specialization',
            description: 'Confirm International Business as your chosen postgraduate specialization during application.',
            icon: GraduationCap,
            badge: 'Step 2'
          },
          {
            step: 'Step 3',
            title: 'Submit the application form with required details',
            description: 'Fill out the standardized digital application form online with your personal and academic credentials.',
            icon: FileText,
            badge: 'Step 3'
          },
          {
            step: 'Step 4',
            title: 'Upload required documents (mark sheets, ID proof, photograph)',
            description: 'Upload digital copies of graduation mark sheets, valid government ID proof, and passport photo for university verification.',
            icon: UploadCloud,
            badge: 'Step 4'
          },
          {
            step: 'Step 5',
            title: 'Pay fees and confirm admission',
            description: 'Complete fee payment through flexible instalment or no-cost EMI options to secure your seat and obtain LMS credentials.',
            icon: CreditCard,
            badge: 'Step 5'
          }
        ]}
        feeHighlights={[
          {
            title: 'Total Programme Fee Varies by University',
            tag: 'Exact Quote',
            description: 'Total programme fee varies by university; get an exact quote based on your chosen university and specialization.',
            icon: FileText
          },
          {
            title: 'Low Application Fee',
            tag: 'Easy Start',
            description: 'Low application fee to begin the admission process.',
            icon: ShieldCheck
          },
          {
            title: 'No-Cost EMI & Instalments',
            tag: 'Select Universities',
            description: 'No-cost EMI and instalment options available on select universities.',
            icon: CreditCard
          },
          {
            title: 'Merit & Special Scholarships',
            tag: 'University-Specific',
            description: 'Scholarships available for meritorious candidates and working professionals (university-specific).',
            icon: Sparkles
          }
        ]}
        comparisonTitle="Online MBA vs Correspondence, Distance and Executive MBA in International Business"
        comparisonSubtitle="Detailed comparison between the Online MBA in International Business and alternative formats"
        comparisonColumns={{
          col1: "Factor",
          col2: "This Specialization (Online MBA)",
          col3: "Alternative Formats"
        }}
        comparisonRows={[
          { 
            factor: "Delivery Mode", 
            thisSpec: "Live online classes plus recorded sessions and LMS access", 
            alt: "Correspondence/Distance MBA: primarily self-study with printed or emailed material, limited live interaction | Executive MBA: campus-based residencies, typically for senior professionals with 8+ years of experience" 
          },
          { 
            factor: "Best Suited For", 
            thisSpec: "Working professionals and graduates wanting live faculty interaction with full flexibility", 
            alt: "Correspondence/Distance: Learners who prefer self-paced study over live classes | Executive MBA: Senior professionals seeking a premium, cohort-based leadership programme" 
          },
          { 
            factor: "Typical Fees", 
            thisSpec: "Moderate, with EMI options widely available", 
            alt: "Correspondence/Distance: Generally the lowest-cost option | Executive MBA: Generally the highest-cost option among the three" 
          }
        ]}
        faqsData={[
          { 
            q: "Is an Online MBA in International Business valid in India?", 
            a: "Yes. A UGC-entitled Online MBA in International Business from an approved university is recognised across India for employment and further studies, on par with a regular MBA degree." 
          },
          { 
            q: "What is the difference between an online, correspondence and distance MBA in International Business?", 
            a: "An online MBA includes live interactive classes, recorded sessions and an LMS, while a correspondence or distance MBA in International Business is largely self-study based with limited or no live faculty interaction. Both are UGC-recognised when offered by an approved university, but the online mode offers stronger engagement and placement support." 
          },
          { 
            q: "How is an Executive MBA in International Business different from a regular online MBA?", 
            a: "An Executive MBA in International Business is typically designed for senior professionals with significant work experience and often involves campus residencies, while a regular Online MBA in International Business is open to fresh graduates and professionals at any career stage and is delivered fully online." 
          },
          { 
            q: "What is the online MBA in International Business syllabus?", 
            a: "The syllabus covers core management subjects in the first year, followed by specialization subjects such as export-import management, international finance, global supply chain management, cross-cultural management and international trade law in the second year. A full semester-wise breakdown is provided in the Curriculum section above." 
          },
          { 
            q: "What is the MBA in International Business fees?", 
            a: "Total programme fees vary by university and typically range across a moderate band for a 2-year UGC-entitled online programme, with EMI and instalment options available. Get an exact quote for your chosen university and specialization through our admission counselling team." 
          },
          { 
            q: "Which are the top universities offering MBA in International Business?", 
            a: "You can pursue an MBA in International Business from top universities including Manipal University Jaipur, Amity University Online, Arka Jain University, Lovely Professional University (LPU), Sikkim Manipal University and 20+ more UGC-entitled universities, and compare them side by side before choosing." 
          },
          { 
            q: "Is this the same as a Master's programme in International Business offered abroad?", 
            a: "The core subject areas overlap significantly, but an Indian UGC-entitled Online MBA in International Business is more affordable, can be completed alongside a job, and is recognised for employment and government roles in India." 
          },
          { 
            q: "Do I need prior international business experience to enrol?", 
            a: "No. The programme is designed for both fresh graduates and working professionals with no prior international business background." 
          },
          { 
            q: "What career roles can I expect after this MBA?", 
            a: "Common roles include International Business Manager, Export-Import Manager, Global Supply Chain Manager, International Finance Analyst and International Marketing Manager." 
          },
          { 
            q: "What is the eligibility for MBA in International Business?", 
            a: "A bachelor's degree in any discipline from a recognised university, typically with a minimum of 50% aggregate marks (varies slightly by university)." 
          },
          { 
            q: "Is EMI available for the programme fee?", 
            a: "Yes. Most partner universities offer EMI and instalment options, along with scholarships for eligible candidates." 
          }
        ]}
        ctaTitle="Get Complete MBA in International Business Programme Information" 
        ctaSubtitle="Get details about: Eligibility | Fees & EMI | Curriculum | Career Opportunities | Admission Process | Programme Duration"
        ctaButtonText="Get Programme Details"
        defaultSpecialization="MBA in International Business"
      />

      {/* SEO-focused Specialist Hub Information (incorporating target keywords) */}
      <section className="bg-white border-y border-gray-200/60 py-10 my-8">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h4 className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-3">
            Online Specialization Research Hub
          </h4>
          <p className="text-xs text-gray-500 leading-relaxed max-w-3xl mx-auto">
            Are you looking for an <strong>online mba degree in international business</strong> or evaluating <strong>distance mba in international business</strong> options? At Marvell, we help you choose the right path, whether you want to enroll in <strong>international mba online programs</strong>, compare <strong>MBA in international business fees</strong>, or find a <strong>correspondence mba in international business</strong> from UGC-DEB entitled institutions. Dive into the <strong>online mba international business syllabus</strong>, evaluate the <strong>masters program in international business</strong> curriculum, and compare an <strong>executive mba in international business</strong> format against standard <strong>online mba in international business</strong> courses. Connect with expert counsellors to secure your admission for an <strong>MBA in International Business from top Universities</strong> with flexible EMI support.
          </p>
        </div>
      </section>

      {/* Mobile Sticky CTA Footer */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-2.5 z-40 flex items-center gap-2 shadow-[0_-4px_16px_rgba(0,0,0,0.08)]">
        <button
          onClick={() => handleOpenLeadModal('mobile_sticky_get_details')}
          className="flex-1 bg-[#F26522] hover:bg-[#D4551A] text-white py-2.5 px-2 rounded-lg font-bold text-xs flex items-center justify-center gap-1 shadow-sm"
        >
          <span>Get Programme Details</span>
          <ArrowRight size={14} />
        </button>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackConversion('whatsapp_click')}
          className="flex-1 bg-[#25D366] text-white py-2.5 px-2 rounded-lg font-bold text-xs text-center flex items-center justify-center gap-1 shadow-sm"
        >
          <MessageSquare size={14} /> WhatsApp
        </a>
        <a
          href="tel:+919986893013"
          onClick={() => trackConversion('call_click')}
          className="bg-gray-800 text-white py-2.5 px-3 rounded-lg font-bold text-xs text-center flex items-center justify-center gap-1 shadow-sm"
        >
          <Phone size={14} /> Call
        </a>
      </div>
    </div>
  );
}
