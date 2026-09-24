import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useModal } from '../context/ModalContext';
import { MarketingHero } from '../components/mba-marketing/MarketingHero';
import { MarketingCurriculumSection } from '../components/mba-marketing/MarketingCurriculumSection';
import { MarketingFacultyTestimonials } from '../components/mba-marketing/MarketingFacultyTestimonials';
import { MarketingComparisonFaq } from '../components/mba-marketing/MarketingComparisonFaq';
import { getWhatsAppURL } from '../utils/whatsapp';
import { trackConversion } from '../utils/conversionTracking';
import { MessageSquare, Phone, ArrowRight, Building2, GraduationCap, FileText, UploadCloud, CreditCard, ShieldCheck, Sparkles, BookOpen, Percent } from 'lucide-react';
import { IMAGES } from '../data/images';

export function MbaBfsi() {
  const { openModal, isOpen } = useModal();
  const [hasTriggeredExitIntent, setHasTriggeredExitIntent] = useState(false);

  // SEO Title & Description, Canonical URL, OpenGraph, Keywords + JSON-LD Schema
  useEffect(() => {
    const prevTitle = document.title;
    const metaTitle = "Online MBA in BFSI | Compare Top Universities - Marvell";
    document.title = metaTitle;

    const newDesc = "Compare UGC-entitled Online MBA in BFSI programmes from 20+ top universities. Check fees, eligibility, career scope and EMI. Get free counselling.";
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

    // Target Keywords (Appendix A: CRO Note #3a)
    const keywordsContent = "correspondence mba in bfsi, distance mba in bfsi, executive mba in bfsi, masters online program in bfsi, mba bfsi syllabus, online mba degree in bfsi, online mba in bfsi";
    let metaKeywords = document.querySelector('meta[name="keywords"]');
    let createdKeywords = false;
    if (metaKeywords) {
      metaKeywords.setAttribute('content', keywordsContent);
    } else {
      metaKeywords = document.createElement('meta');
      metaKeywords.setAttribute('name', 'keywords');
      metaKeywords.setAttribute('content', keywordsContent);
      document.head.appendChild(metaKeywords);
      createdKeywords = true;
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
    let createdCanonical = false;
    if (canonicalLink) {
      canonicalLink.setAttribute('href', 'https://marvelleducation.com/mba/bfsi/');
    } else {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      canonicalLink.setAttribute('href', 'https://marvelleducation.com/mba/bfsi/');
      document.head.appendChild(canonicalLink);
      createdCanonical = true;
    }

    // Course Schema (JSON-LD)
    const courseSchema = {
      "@context": "https://schema.org",
      "@type": "Course",
      "name": "Online MBA in BFSI (Banking, Financial Services and Insurance)",
      "description": "2-Year UGC-entitled Online MBA in BFSI covering banking operations, financial risk management, insurance underwriting, treasury and asset-liability management from top universities.",
      "keywords": keywordsContent,
      "provider": {
        "@type": "Organization",
        "name": "Marvell Education",
        "sameAs": "https://marvelleducation.com"
      },
      "educationalCredentialAwarded": "Master of Business Administration (BFSI)",
      "timeRequired": "P2Y"
    };

    // FAQPage Schema (JSON-LD)
    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Is an Online MBA in BFSI valid in India?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. A UGC-entitled Online MBA in BFSI from an approved university is recognised across India for employment and further studies, on par with a regular MBA degree."
          }
        },
        {
          "@type": "Question",
          "name": "What is the online MBA BFSI syllabus?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The syllabus covers core management subjects in the first year, followed by specialization subjects such as financial risk management, treasury and ALM, investment banking, insurance underwriting and digital banking/fintech in the second year. A full semester-wise breakdown is provided in the Curriculum section above."
          }
        },
        {
          "@type": "Question",
          "name": "What is the difference between an online, correspondence and distance MBA in BFSI?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "An online MBA includes live interactive classes, recorded sessions and an LMS, while a correspondence or distance MBA in BFSI is largely self-study based with limited or no live faculty interaction. Both are UGC-recognised when offered by an approved university, but the online mode offers stronger engagement and placement support."
          }
        },
        {
          "@type": "Question",
          "name": "How is an Executive MBA in BFSI different from a regular online MBA?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "An Executive MBA in BFSI is typically designed for senior banking, insurance or financial services professionals with significant work experience and often involves campus residencies, while a regular Online MBA in BFSI is open to fresh graduates and professionals at any career stage and is delivered fully online."
          }
        },
        {
          "@type": "Question",
          "name": "Is this the same as a masters online program in BFSI offered abroad?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The core subject areas overlap significantly, but an Indian UGC-entitled Online MBA in BFSI is more affordable, can be completed alongside a job, and is recognised for employment and government roles in India."
          }
        },
        {
          "@type": "Question",
          "name": "Do I need a finance or banking background to pursue this MBA?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. The programme is designed for both fresh graduates and working professionals with no prior BFSI background, and builds banking, insurance and financial services fundamentals from the ground up."
          }
        },
        {
          "@type": "Question",
          "name": "What career roles can I expect after this MBA?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Common roles include Banking Manager, Risk Management Consultant, Insurance Advisor, Investment Manager and Credit Manager."
          }
        },
        {
          "@type": "Question",
          "name": "What is the eligibility for MBA in BFSI?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A bachelor's degree in any discipline from a recognised university, typically with a minimum of 50% aggregate marks (varies slightly by university)."
          }
        },
        {
          "@type": "Question",
          "name": "Which universities offer MBA in BFSI through Marvell Education?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "You can currently pursue a verified Online MBA in BFSI from Manipal University Jaipur and LPU Online. We recommend comparing these two before choosing, and we are working to confirm this specialization with additional partner universities."
          }
        },
        {
          "@type": "Question",
          "name": "Is EMI available for the programme fee?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Both universities currently offering this specialization provide EMI and instalment options, along with scholarships for eligible candidates."
          }
        }
      ]
    };

    const scriptCourse = document.createElement('script');
    scriptCourse.type = 'application/ld+json';
    scriptCourse.id = 'course-jsonld-schema-bfsi';
    scriptCourse.innerHTML = JSON.stringify(courseSchema);
    document.head.appendChild(scriptCourse);

    const scriptFaq = document.createElement('script');
    scriptFaq.type = 'application/ld+json';
    scriptFaq.id = 'faq-jsonld-schema-bfsi';
    scriptFaq.innerHTML = JSON.stringify(faqSchema);
    document.head.appendChild(scriptFaq);

    return () => {
      document.title = prevTitle;
      if (metaDesc && prevDesc) {
        metaDesc.setAttribute('content', prevDesc);
      }
      const cScript = document.getElementById('course-jsonld-schema-bfsi');
      if (cScript) cScript.remove();
      const fScript = document.getElementById('faq-jsonld-schema-bfsi');
      if (fScript) fScript.remove();
      if (createdCanonical && canonicalLink) {
        canonicalLink.remove();
      }
      if (createdKeywords && metaKeywords) {
        metaKeywords.remove();
      }
    };
  }, []);

  // Exit intent modal trigger
  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (typeof window !== 'undefined' && window.innerWidth < 768) return;
      if (e.clientY <= 0 && !hasTriggeredExitIntent && !isOpen) {
        setHasTriggeredExitIntent(true);
        openModal('bfsi_mba_exit_intent', {
          course_name: 'Online MBA in BFSI',
          course_degree: 'Master of Business Administration',
          university: 'Manipal University Jaipur & LPU Online',
          university_code: 'MULTI-UNIV',
          form_trigger: 'bfsi_exit_intent',
          page_url: window.location.href
        });
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [hasTriggeredExitIntent, isOpen, openModal]);

  const handleOpenLeadModal = (trigger: string, university?: string) => {
    openModal(trigger, {
      course_name: 'Online MBA in BFSI',
      course_degree: 'Master of Business Administration',
      university: university || 'Top Universities (MUJ & LPU)',
      university_code: university ? university.replace(/\s+/g, '-').toUpperCase() : 'MULTI-UNIV',
      form_trigger: trigger,
      page_url: typeof window !== 'undefined' ? window.location.href : ''
    });
  };

  const handleDownloadCurriculum = (universityName: string) => {
    handleOpenLeadModal(`download_curriculum_${universityName.toLowerCase().replace(/[^a-z0-9]/g, '_')}`, universityName);
  };

  const whatsappUrl = getWhatsAppURL('/mba/bfsi');

  return (
    <div className="bg-[#FAFAFA] min-h-screen text-[#333333] relative pb-20 md:pb-8">
      {/* 1. Hero Section & 2. Trust Bar & 3. Key Highlights & 4. Why Choose */}
      <MarketingHero 
        onOpenLeadModal={handleOpenLeadModal}
        title="Online MBA in BFSI"
        highlightText="for Leadership Careers in Banking, Financial Services and Insurance"
        subtitle="Build expertise in banking operations, financial risk management, insurance practices and treasury management with an industry-focused Online MBA in Banking, Financial Services and Insurance (BFSI) from top universities."
        specs={["UGC Entitled", "NAAC A+ Partner Universities", "Placement Assistance", "Easy EMI", "2 Years", "100% Online"]}
        highlightsTitle="Key Highlights"
        highlightsSubtitle="Industry-aligned Banking, Financial Services and Insurance specialization designed for working professionals and aspiring leaders."
        defaultSpecialization="MBA in BFSI"
        formTitle="Get Programme Details"
        formSubtitle="Compare top partner universities offering Online MBA in BFSI."
        formButtonText="Get Programme Details"
        partnerLogos={[
          {
            name: "Manipal University Jaipur",
            logo: IMAGES.mujLogo,
            id: "partner-card-muj",
            title: "Manipal University Jaipur"
          },
          {
            name: "LPU Online",
            logo: IMAGES.lpuLogo,
            id: "partner-card-lpu",
            title: "Lovely Professional University (LPU)"
          }
        ]}
        partnerNote="Offering UGC-entitled Online MBA in BFSI with Manipal University Jaipur and LPU Online."
        highlights={[
          {
            title: "UGC-Entitled BFSI Degree",
            desc: "2-year UGC-entitled Online MBA with a dedicated BFSI (Banking, Financial Services and Insurance) specialization"
          },
          {
            title: "Core Banking & Treasury Focus",
            desc: "Curriculum covers bank management, financial risk management, insurance practices, treasury and asset-liability management (ALM)"
          },
          {
            title: "Live & Recorded Classes",
            desc: "Live interactive classes plus recorded sessions, so working BFSI professionals never miss a session"
          },
          {
            title: "Applied Financial Case Studies",
            desc: "Case studies built around real banking, lending, insurance and investment scenarios"
          },
          {
            title: "Strategic Capstone Project",
            desc: "Capstone project applying BFSI strategy to a real financial services problem"
          },
          {
            title: "Targeted Placement Assistance",
            desc: "Dedicated placement assistance for roles in banks, NBFCs, insurance companies and fintech firms"
          },
          {
            title: "Transparent Fees & Easy EMI",
            desc: "Clear MBA BFSI syllabus and fee structure, with flexible EMI options across universities"
          },
          {
            title: "Top Accredited Universities",
            desc: "Choose an Online MBA in BFSI from top universities including Manipal University Jaipur and LPU Online"
          }
        ]}
        whyChooseTitle="Why Choose an Online MBA in BFSI?"
        whyChooseSubtitle="Gain comprehensive domain mastery across retail and commercial banking, insurance underwriting, asset management, and financial technology."
        whyChoose={[
          {
            title: "Enter One of India's Fastest-Growing Sectors",
            desc: "BFSI hiring is projected to keep growing as digital banking, fintech and insurance penetration expand across India, creating sustained demand for skilled managers."
          },
          {
            title: "Build Deep Domain Expertise",
            desc: "Learn banking operations, financial risk management, insurance underwriting, treasury management and regulatory frameworks in depth, not as a side topic within a general finance MBA."
          },
          {
            title: "Get Fintech and Digital-Ready",
            desc: "Study how digital lending, KYC, AML compliance and fintech innovation are reshaping banking and insurance, keeping your skill set current with RBI and IRDAI-aligned practices."
          },
          {
            title: "Open Doors Across the Full BFSI Ecosystem",
            desc: "Prepare for roles across commercial banks, NBFCs, insurance companies, mutual funds, investment firms and fintech startups, not just one segment of the industry."
          },
          {
            title: "Build a Path to Senior Leadership",
            desc: "BFSI domain expertise combined with an MBA is a strong route to leadership roles such as Branch Manager, Risk Head and eventually CFO or CRO in financial institutions."
          }
        ]}
      />

      {/* 5. Career Opportunities, 6. Curriculum, 7. Download Curriculum Cards */}
      <MarketingCurriculumSection 
        onDownloadCurriculum={handleDownloadCurriculum}
        specializationName="BFSI"
        careerTitle="What Can You Do After an Online MBA in BFSI?"
        careerSubtitle="Prepare for high-growth leadership and specialist roles across commercial banks, NBFCs, insurance giants, treasury desks, and fintech startups."
        careerRoles={[
          { path: "Banking Operations", role: "Banking Manager", salary: "Rs. 6 - 14 LPA" },
          { path: "Risk & Compliance", role: "Risk Management Consultant", salary: "Rs. 8 - 17 LPA" },
          { path: "Insurance", role: "Insurance Advisor / Manager", salary: "Rs. 6 - 13 LPA" },
          { path: "Investment", role: "Investment Manager", salary: "Rs. 9 - 19 LPA" },
          { path: "Corporate Finance", role: "Corporate Finance Executive", salary: "Rs. 8 - 16 LPA" },
          { path: "Credit & Lending", role: "Credit Manager", salary: "Rs. 7 - 14 LPA" },
          { path: "Treasury", role: "Treasury Manager", salary: "Rs. 9 - 18 LPA" },
          { path: "Fintech", role: "Digital Banking / Fintech Manager", salary: "Rs. 8 - 17 LPA" }
        ]}
        salaryDisclaimer="Salary ranges are indicative, compiled from published industry salary benchmarking sources for MBA BFSI graduates in India, and vary significantly by employer type (public/private bank, NBFC, insurer, fintech), city and experience."
        curriculumTitle="Comprehensive Semester-Wise Curriculum"
        curriculumSubtitle="Semester-wise structure (indicative; may vary slightly by university):"
        semesterData={[
          {
            sem: 1,
            title: "Semester 1: Core Management & Financial Foundations",
            subjects: [
              "Principles of Management",
              "Managerial Economics",
              "Accounting for Managers",
              "Business Communication",
              "Organisational Behaviour",
              "Financial Management I"
            ]
          },
          {
            sem: 2,
            title: "Semester 2: Management Integration & BFSI Principles",
            subjects: [
              "Financial Management II",
              "Marketing Management",
              "Human Resource Management",
              "Business Research Methods",
              "Principles and Practices of Banking",
              "Principles and Practices of Insurance"
            ]
          },
          {
            sem: 3,
            title: "Semester 3: Advanced BFSI Specialization & Markets",
            isSpecialization: true,
            subjects: [
              "Financial Risk Management",
              "Treasury and Asset-Liability Management (ALM)",
              "Investment Banking",
              "Financial Services Marketing",
              "International Finance",
              "Strategic Management"
            ]
          },
          {
            sem: 4,
            title: "Semester 4: Fintech, Underwriting, Regulations & Capstone",
            isSpecialization: true,
            subjects: [
              "Insurance and Risk Underwriting",
              "Digital Banking and FinTech",
              "Regulatory Frameworks (RBI/IRDAI)",
              "BFSI Capstone Project",
              "Elective I",
              "Elective II"
            ]
          }
        ]}
        downloadTitle="Download Curriculum by University"
        downloadSubtitle="Compare the Online MBA in BFSI across our partner universities and download the detailed, semester-wise curriculum PDF for each. Verified specialization availability: only Manipal University Jaipur and LPU Online currently offer a dedicated BFSI / Banking and Financial Services MBA specialization. Amity University Online, Arka Jain University and Sikkim Manipal University do not offer this specialization at the MBA level, so all three have been excluded from the Download Curriculum cards for this page."
        universities={[
          {
            name: "Manipal University Jaipur",
            specialization: "MBA in BFSI",
            logo: IMAGES.mujLogo,
            image: IMAGES.mujBuilding,
            accreditation: "NAAC A+ Accredited | UGC-Entitled",
            duration: "24 Months",
            emi: "Flexible EMI Available*",
            batch: "Admissions Open - Next Intake",
            pdfSize: "2.4 MB"
          },
          {
            name: "LPU Online",
            specialization: "MBA in BFSI",
            logo: IMAGES.lpuLogo,
            image: IMAGES.lpuBuilding,
            accreditation: "NAAC A++ Accredited | UGC-Entitled",
            duration: "24 Months",
            emi: "Flexible EMI Available*",
            batch: "Admissions Open - Next Intake",
            pdfSize: "2.3 MB"
          }
        ]}
      />

      {/* 8. Faculty, 9. Who Should Choose, 10. Learning Experience, 11. Video Testimonials, 14. Placement Support, 15. Hiring Companies */}
      <MarketingFacultyTestimonials 
        whoShouldChooseItems={[
          "Graduates who want to build a career in banking, insurance, NBFCs or fintech",
          "Working professionals in banking or insurance operations seeking career progression into management",
          "Finance and commerce graduates aiming for specialised roles in the financial services sector",
          "Career switchers who want to move from a general management or IT background into BFSI",
          "Professionals aiming for roles such as Banking Manager, Risk Management Consultant or Insurance Manager"
        ]}
        learningExperienceItems={[
          "Live interactive classes conducted by industry-experienced faculty",
          "Recorded sessions available for revision, anytime and anywhere",
          "Real-world case studies and a specialization-focused capstone project",
          "Access to a Learning Management System (LMS) with study material, assignments and assessments",
          "Mentorship and doubt-resolution support throughout the programme",
          "Peer learning through discussion forums and group projects"
        ]}
        facultyTitle="Learn From Faculty Who Bring the MBA in BFSI Industry Into the Classroom"
        facultySubtitle="Guidance from seasoned corporate bankers, investment managers, insurance underwriters, and senior management academicians."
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
        facultyPlaceholderNotice="Replace with real faculty names, photographs, designations and university affiliations before publishing. Faculty credibility is a strong trust signal for this specialization and should not remain generic on the live page."
        videoTitle="Video Testimonials"
        videoSubtitle="Hear directly from students about their experience with the programme:"
        genericVideos={[
          {
            id: "bfsi-video-1",
            studentName: "Rohit Verma",
            programme: "Online MBA in BFSI",
            university: "Manipal University Jaipur",
            thumbnail: "/images/manipal-campus.webp",
            youtubeId: "dQw4w9WgXcQ",
            context: "The live classes fit perfectly around my job, and the MBA in BFSI specialization gave me the exact skills I needed to move into a Banking Manager role.",
            batchOrPlacement: "Now working as: Banking Manager",
            duration: "1:42"
          },
          {
            id: "bfsi-video-2",
            studentName: "Neha Nair",
            programme: "Online MBA in BFSI",
            university: "LPU Online",
            thumbnail: "/images/lovely-campus.webp",
            youtubeId: "dQw4w9WgXcQ",
            context: "The capstone project and case studies felt real, not just theory. It helped me speak confidently about insurance underwriting and asset-liability management in interviews.",
            batchOrPlacement: "Now working as: Insurance Advisor / Manager",
            duration: "2:05"
          },
          {
            id: "bfsi-video-3",
            studentName: "Vikram Kulkarni",
            programme: "Online MBA in BFSI",
            university: "Manipal University Jaipur",
            thumbnail: "/images/manipal-campus.webp",
            youtubeId: "dQw4w9WgXcQ",
            context: "The placement assistance team helped me rework my resume and prepare for corporate finance interviews. I landed a Corporate Finance Executive role within months of graduating.",
            batchOrPlacement: "Now working as: Corporate Finance Executive",
            duration: "1:58"
          }
        ]}
        videoPlaceholderNotice="Embed real, consent-given video testimonials on the live page. Placeholder thumbnails and durations shown for layout reference only."
        placementTitle="Placement / Career Support"
        placementSubtitle="Dedicated placement assistance, resume building, and career counselling throughout and after the programme."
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
        hiringSubtitle="Organisations actively hiring for bfsi roles in India include:"
        hiringCompanies={[
          "HDFC Bank",
          "ICICI Bank",
          "Axis Bank",
          "Bajaj Finserv",
          "LIC",
          "SBI Life Insurance",
          "Kotak Mahindra Bank",
          "Deloitte"
        ]}
        hiringDisclaimer="This is an illustrative list of companies known to hire for this specialization in India, based on published industry sources. It is not a confirmed placement partner list; verify current recruiter tie-ups with each partner university's placement cell before publishing as a claim."
      />

      {/* Internal Linking & University Hub Navigation */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 shadow-sm">
          <div className="max-w-3xl mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-[#F26522] block mb-1">
              Explore Universities &amp; Programmes
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#1A1A1A] mb-2">
              Compare Partner Universities for Online MBA in BFSI
            </h3>
            <p className="text-sm text-gray-600">
              Explore verified universities offering accredited Online MBA in BFSI programmes or browse related management specializations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            {/* Manipal University Jaipur */}
            <div className="border border-gray-200 rounded-xl p-5 bg-gray-50/50 hover:border-[#F26522] hover:bg-white transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-bold bg-orange-100 text-[#F26522] px-2.5 py-0.5 rounded-full">
                    NAAC A+ Accredited
                  </span>
                  <Building2 size={16} className="text-gray-400" />
                </div>
                <h4 className="text-base font-bold text-gray-900 mb-1">Manipal University Jaipur</h4>
                <p className="text-xs text-gray-600 mb-4 leading-relaxed">
                  2-Year UGC-entitled Online MBA with a dedicated BFSI specialization track, live weekend masterclasses, and comprehensive placement assistance.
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

            {/* LPU Online */}
            <div className="border border-gray-200 rounded-xl p-5 bg-gray-50/50 hover:border-[#F26522] hover:bg-white transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-bold bg-purple-100 text-purple-800 px-2.5 py-0.5 rounded-full">
                    NAAC A++ Accredited
                  </span>
                  <GraduationCap size={16} className="text-gray-400" />
                </div>
                <h4 className="text-base font-bold text-gray-900 mb-1">LPU Online</h4>
                <p className="text-xs text-gray-600 mb-4 leading-relaxed">
                  2-Year UGC-entitled Online MBA in BFSI featuring robust digital banking modules, live faculty guidance, and career mentorship.
                </p>
              </div>
              <button
                onClick={() => handleOpenLeadModal('univ_card_lpu', 'LPU Online')}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F26522] hover:underline text-left cursor-pointer"
              >
                <span>Enquire for LPU Online MBA</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>

          {/* Related MBA Specializations & Hub Navigation */}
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
                  to="/mba/information-systems"
                  className="text-xs text-gray-700 hover:text-[#F26522] hover:bg-orange-50 bg-gray-50 border border-gray-200 px-2.5 py-1 rounded-md transition-colors"
                >
                  MBA in Information Systems
                </Link>
                <Link
                  to="/mba/operations"
                  className="text-xs text-gray-700 hover:text-[#F26522] hover:bg-orange-50 bg-gray-50 border border-gray-200 px-2.5 py-1 rounded-md transition-colors"
                >
                  MBA in Operations
                </Link>
                <Link
                  to="/mba/marketing"
                  className="text-xs text-gray-700 hover:text-[#F26522] hover:bg-orange-50 bg-gray-50 border border-gray-200 px-2.5 py-1 rounded-md transition-colors"
                >
                  MBA in Marketing
                </Link>
                <Link
                  to="/mba/international-business"
                  className="text-xs text-gray-700 hover:text-[#F26522] hover:bg-orange-50 bg-gray-50 border border-gray-200 px-2.5 py-1 rounded-md transition-colors"
                >
                  MBA in International Business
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
          description: "A bachelor's degree in any discipline from a recognised university, typically with a minimum of 50% aggregate marks (may vary slightly by university)."
        }}
        admissionSteps={[
          {
            step: '01',
            title: 'Choose your university',
            subtitle: 'Step 1',
            description: 'Compare partner universities offering Online MBA in BFSI (Manipal University Jaipur & LPU Online) to select your preferred program.',
            icon: Building2,
            badge: 'Step 1'
          },
          {
            step: '02',
            title: 'Select MBA in BFSI as your specialization',
            subtitle: 'Step 2',
            description: 'Lock in Banking, Financial Services and Insurance (BFSI) as your specialized career track.',
            icon: GraduationCap,
            badge: 'Step 2'
          },
          {
            step: '03',
            title: 'Submit the application form with required details',
            subtitle: 'Step 3',
            description: 'Fill out and submit the online application form with basic educational and personal details.',
            icon: FileText,
            badge: 'Step 3'
          },
          {
            step: '04',
            title: 'Upload required documents',
            subtitle: 'Step 4',
            description: 'Upload mark sheets, graduation certificates, ID proof, and photograph for verification.',
            icon: UploadCloud,
            badge: 'Step 4'
          },
          {
            step: '05',
            title: 'Pay fees and confirm admission',
            subtitle: 'Step 5',
            description: 'Pay fees or activate flexible EMI options to confirm admission and receive LMS access.',
            icon: CreditCard,
            badge: 'Step 5'
          }
        ]}
        feeHighlights={[
          {
            title: "Total Programme Fee Varies",
            tag: "University Quote",
            description: "Total programme fee varies by university; get an exact quote based on your chosen university and specialization.",
            icon: CreditCard
          },
          {
            title: "Low Application Fee",
            tag: "Easy Start",
            description: "Low application fee to begin the admission process.",
            icon: Percent
          },
          {
            title: "No-Cost EMI Options",
            tag: "Flexible Payments",
            description: "No-cost EMI and instalment options available on select universities.",
            icon: ShieldCheck
          },
          {
            title: "Scholarships Available",
            tag: "Financial Aid",
            description: "Scholarships available for meritorious candidates and working professionals (university-specific).",
            icon: Sparkles
          }
        ]}
        feePlaceholderNotice="Current fee slabs and scholarship percentages per partner university can be confirmed directly with our admission counselling team."
        comparisonTitle="Online MBA vs Correspondence, Distance and Executive MBA in BFSI"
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
            alt2: "Executive MBA: campus-based residencies, typically for senior BFSI professionals with 8+ years of experience"
          },
          {
            factor: "Best Suited For",
            thisSpec: "Working BFSI professionals and graduates wanting live faculty interaction with full flexibility",
            alt: "Learners who prefer self-paced study over live classes",
            alt2: "Senior banking/insurance professionals seeking a premium, cohort-based leadership programme"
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
            q: "Q1. Is an Online MBA in BFSI valid in India?",
            a: "Yes. A UGC-entitled Online MBA in BFSI from an approved university is recognised across India for employment and further studies, on par with a regular MBA degree."
          },
          {
            q: "Q2. What is the online MBA BFSI syllabus?",
            a: "The syllabus covers core management subjects in the first year, followed by specialization subjects such as financial risk management, treasury and ALM, investment banking, insurance underwriting and digital banking/fintech in the second year. A full semester-wise breakdown is provided in the Curriculum section above."
          },
          {
            q: "Q3. What is the difference between an online, correspondence and distance MBA in BFSI?",
            a: "An online MBA includes live interactive classes, recorded sessions and an LMS, while a correspondence or distance MBA in BFSI is largely self-study based with limited or no live faculty interaction. Both are UGC-recognised when offered by an approved university, but the online mode offers stronger engagement and placement support."
          },
          {
            q: "Q4. How is an Executive MBA in BFSI different from a regular online MBA?",
            a: "An Executive MBA in BFSI is typically designed for senior banking, insurance or financial services professionals with significant work experience and often involves campus residencies, while a regular Online MBA in BFSI is open to fresh graduates and professionals at any career stage and is delivered fully online."
          },
          {
            q: "Q5. Is this the same as a masters online program in BFSI offered abroad?",
            a: "The core subject areas overlap significantly, but an Indian UGC-entitled Online MBA in BFSI is more affordable, can be completed alongside a job, and is recognised for employment and government roles in India."
          },
          {
            q: "Q6. Do I need a finance or banking background to pursue this MBA?",
            a: "No. The programme is designed for both fresh graduates and working professionals with no prior BFSI background, and builds banking, insurance and financial services fundamentals from the ground up."
          },
          {
            q: "Q7. What career roles can I expect after this MBA?",
            a: "Common roles include Banking Manager, Risk Management Consultant, Insurance Advisor, Investment Manager and Credit Manager."
          },
          {
            q: "Q8. What is the eligibility for MBA in BFSI?",
            a: "A bachelor's degree in any discipline from a recognised university, typically with a minimum of 50% aggregate marks (varies slightly by university)."
          },
          {
            q: "Q9. Which universities offer MBA in BFSI through Marvell Education?",
            a: "You can currently pursue a verified Online MBA in BFSI from Manipal University Jaipur and LPU Online. We recommend comparing these two before choosing, and we are working to confirm this specialization with additional partner universities."
          },
          {
            q: "Q10. Is EMI available for the programme fee?",
            a: "Yes. Both universities currently offering this specialization provide EMI and instalment options, along with scholarships for eligible candidates."
          }
        ]}
        ctaTitle="Get Complete MBA in BFSI Programme Information"
        ctaSubtitle="Get details about: Eligibility, Fees & EMI, Curriculum, Career Opportunities, Admission Process, Programme Duration"
        ctaButtonText="Get Programme Details"
        defaultSpecialization="MBA in BFSI"
      />
      
      {/* Mobile Sticky CTA Footer (Appendix A: CRO Note #7) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-2 z-40 flex items-center gap-2 shadow-[0_-4px_16px_rgba(0,0,0,0.08)]">
        <button
          onClick={() => {
            trackConversion('form_submit', { form_trigger: 'mobile_sticky_get_details', course: 'MBA in BFSI' });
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
          onClick={() => trackConversion('whatsapp_click', { course: 'MBA in BFSI' })}
          className="flex-1 bg-[#25D366] text-white py-2.5 px-2 rounded-lg font-bold text-xs text-center flex items-center justify-center gap-1 shadow-sm cursor-pointer"
        >
          <MessageSquare size={14} /> WhatsApp
        </a>
        <a
          href="tel:+919986893013"
          onClick={() => trackConversion('call_click', { course: 'MBA in BFSI' })}
          className="flex-1 bg-gray-800 text-white py-2.5 px-2 rounded-lg font-bold text-xs text-center flex items-center justify-center gap-1 shadow-sm font-sans cursor-pointer"
        >
          <Phone size={14} /> Call
        </a>
      </div>
    </div>
  );
}
