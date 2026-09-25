import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useModal } from '../context/ModalContext';
import { MarketingHero } from '../components/mba-marketing/MarketingHero';
import { MarketingCurriculumSection } from '../components/mba-marketing/MarketingCurriculumSection';
import { MarketingFacultyTestimonials } from '../components/mba-marketing/MarketingFacultyTestimonials';
import { MarketingComparisonFaq } from '../components/mba-marketing/MarketingComparisonFaq';
import { getWhatsAppURL } from '../utils/whatsapp';
import { trackConversion } from '../utils/conversionTracking';
import { MessageSquare, Phone, ArrowRight, Building2, GraduationCap, FileText, UploadCloud, CreditCard, ShieldCheck, Sparkles, Percent } from 'lucide-react';
import { IMAGES } from '../data/images';
import { getUniversityEmi, getNextUpcomingMonday } from '../data/universityEmiConfig';

export function MbaItFintech() {
  const { openModal, isOpen } = useModal();
  const [hasTriggeredExitIntent, setHasTriggeredExitIntent] = useState(false);

  // SEO Title & Description, Canonical URL, OpenGraph, Keywords + JSON-LD Schema
  useEffect(() => {
    const prevTitle = document.title;
    const metaTitle = "Online MBA in IT and FinTech | Compare Top Universities - Marvell";
    document.title = metaTitle;

    const newDesc = "Explore the UGC-entitled Online MBA in IT and FinTech programme. Check fees, eligibility, career scope and EMI. Get free counselling.";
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
    const keywordsContent = "correspondence mba in it and fintech, distance mba in it and fintech, executive mba in it and fintech, it and fintech mba, masters program in it and fintech, mba in it and fintech, mba it and fintech syllabus, online mba degree in it and fintech, online mba in it and fintech";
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
      canonicalLink.setAttribute('href', 'https://marvelleducation.com/mba/it-fintech/');
    } else {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      canonicalLink.setAttribute('href', 'https://marvelleducation.com/mba/it-fintech/');
      document.head.appendChild(canonicalLink);
      createdCanonical = true;
    }

    // Course Schema (JSON-LD)
    const courseSchema = {
      "@context": "https://schema.org",
      "@type": "Course",
      "name": "Online MBA in IT and FinTech",
      "description": "2-Year UGC-entitled dual-focus Online MBA in IT and FinTech covering IT management, financial markets, AI in finance, digital banking, blockchain, and cybersecurity from top universities.",
      "keywords": keywordsContent,
      "provider": {
        "@type": "Organization",
        "name": "Marvell Education",
        "sameAs": "https://marvelleducation.com"
      },
      "educationalCredentialAwarded": "Master of Business Administration (IT & FinTech)",
      "timeRequired": "P2Y"
    };

    // FAQPage Schema (JSON-LD)
    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Is an Online MBA in IT and FinTech valid in India?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. A UGC-entitled Online MBA in IT and FinTech from an approved university is recognised across India for employment and further studies, on par with a regular MBA degree."
          }
        },
        {
          "@type": "Question",
          "name": "What is the MBA IT and FinTech syllabus?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The syllabus covers core management subjects in the first year, followed by specialization subjects such as IT management, financial markets, artificial intelligence in finance, blockchain and cybersecurity in the second year. A full semester-wise breakdown is provided in the Curriculum section above."
          }
        },
        {
          "@type": "Question",
          "name": "What is the difference between an online, correspondence and distance MBA in IT and FinTech?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "An online MBA includes live interactive classes, recorded sessions and an LMS, while a correspondence or distance MBA in IT and FinTech is largely self-study based with limited or no live faculty interaction. Both are UGC-recognised when offered by an approved university, but the online mode offers stronger engagement and placement support."
          }
        },
        {
          "@type": "Question",
          "name": "How is an Executive MBA in IT and FinTech different from a regular online MBA?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "An Executive MBA in IT and FinTech is typically designed for senior IT or finance professionals with significant work experience and often involves campus residencies, while a regular Online MBA in IT and FinTech is open to fresh graduates and professionals at any career stage and is delivered fully online."
          }
        },
        {
          "@type": "Question",
          "name": "Is the IT and FinTech MBA the same as a masters program in IT and FinTech offered abroad?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The core subject areas overlap significantly, but an Indian UGC-entitled Online MBA in IT and FinTech is more affordable, can be completed alongside a job, and is recognised for employment in India."
          }
        },
        {
          "@type": "Question",
          "name": "Do I need a technical or finance background to pursue this MBA?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. The programme is designed for both fresh graduates and working professionals with no prior IT or finance background, and builds both skill sets from the ground up."
          }
        },
        {
          "@type": "Question",
          "name": "What career roles can I expect after this MBA?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Common roles include FinTech Product Manager, IT Manager, Cybersecurity Specialist, Blockchain Analyst and Digital Banking Manager."
          }
        },
        {
          "@type": "Question",
          "name": "What is the eligibility for MBA in IT and FinTech?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A bachelor's degree in any discipline from a recognised university, typically with a minimum of 50% aggregate marks (varies slightly by university)."
          }
        },
        {
          "@type": "Question",
          "name": "Which universities offer the MBA in IT and FinTech?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "This exact dual specialization is currently offered through Manipal University Jaipur among our partner universities. We recommend speaking with our counselling team, as we are working to confirm this specialization with additional universities."
          }
        },
        {
          "@type": "Question",
          "name": "Is EMI available for the programme fee?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Manipal University Jaipur offers EMI and instalment options, along with scholarships for eligible candidates."
          }
        }
      ]
    };

    const scriptCourse = document.createElement('script');
    scriptCourse.type = 'application/ld+json';
    scriptCourse.id = 'course-jsonld-schema-it-fintech';
    scriptCourse.innerHTML = JSON.stringify(courseSchema);
    document.head.appendChild(scriptCourse);

    const scriptFaq = document.createElement('script');
    scriptFaq.type = 'application/ld+json';
    scriptFaq.id = 'faq-jsonld-schema-it-fintech';
    scriptFaq.innerHTML = JSON.stringify(faqSchema);
    document.head.appendChild(scriptFaq);

    return () => {
      document.title = prevTitle;
      if (metaDesc && prevDesc) {
        metaDesc.setAttribute('content', prevDesc);
      }
      const cScript = document.getElementById('course-jsonld-schema-it-fintech');
      if (cScript) cScript.remove();
      const fScript = document.getElementById('faq-jsonld-schema-it-fintech');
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
        openModal('it_fintech_mba_exit_intent', {
          course_name: 'Online MBA in IT and FinTech',
          course_degree: 'Master of Business Administration',
          university: 'Manipal University Jaipur',
          university_code: 'MUJ',
          form_trigger: 'it_fintech_exit_intent',
          page_url: window.location.href
        });
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [hasTriggeredExitIntent, isOpen, openModal]);

  const handleOpenLeadModal = (trigger: string, university?: string) => {
    openModal(trigger, {
      course_name: 'Online MBA in IT and FinTech',
      course_degree: 'Master of Business Administration',
      university: university || 'Manipal University Jaipur',
      university_code: 'MUJ',
      form_trigger: trigger,
      page_url: typeof window !== 'undefined' ? window.location.href : ''
    });
  };

  const handleDownloadCurriculum = (universityName: string) => {
    handleOpenLeadModal(`download_curriculum_${universityName.toLowerCase().replace(/[^a-z0-9]/g, '_')}`, universityName);
  };

  const whatsappUrl = getWhatsAppURL('/mba/it-fintech');

  return (
    <div className="bg-[#FAFAFA] min-h-screen text-[#333333] relative pb-20 md:pb-8">
      {/* 1. Hero Section & 2. Trust Bar & 3. Key Highlights & 4. Why Choose */}
      <MarketingHero 
        onOpenLeadModal={handleOpenLeadModal}
        title="Online MBA in IT and FinTech"
        highlightText="for Leadership Careers at the Intersection of Technology and Finance"
        subtitle="Build expertise in IT management, financial markets, digital banking and financial technology innovation with a dual-focus Online MBA in IT and FinTech from a top university."
        specs={["2 Years", "100% Online", "UGC-Entitled", "Placement Assistance", "EMI Available*"]}
        highlightsTitle="Key Highlights"
        highlightsSubtitle="Industry-aligned dual-focus IT and FinTech specialization designed for working professionals and ambitious future leaders."
        defaultSpecialization="MBA in IT and FinTech"
        formTitle="Get Programme Details"
        formSubtitle="Explore Online MBA in IT and FinTech from top partner universities."
        formButtonText="Get Programme Details"
        highlights={[
          {
            title: "Dual-Focus IT & FinTech Track",
            desc: "2-year UGC-entitled Online MBA with a dedicated dual-focus IT and FinTech specialization"
          },
          {
            title: "AI, Blockchain & Cybersecurity",
            desc: "Curriculum covers IT management, financial markets, artificial intelligence in finance, blockchain and cybersecurity"
          },
          {
            title: "Live & Recorded Classes",
            desc: "Live interactive classes plus recorded sessions, so working IT and finance professionals never miss a session"
          },
          {
            title: "Real-World FinTech Scenarios",
            desc: "Case studies built around real digital banking, fintech innovation and enterprise IT scenarios"
          },
          {
            title: "Applied Capstone Project",
            desc: "Capstone project applying IT and FinTech strategy to a real business problem"
          },
          {
            title: "Cross-Industry Placement Support",
            desc: "Dedicated placement assistance for roles across IT services, banking, insurance technology and fintech startups"
          },
          {
            title: "Transparent Fees & Easy EMI",
            desc: "Clear MBA IT and FinTech syllabus and fee structure, with flexible EMI options"
          },
          {
            title: "Premier University Partner",
            desc: "Currently offered through Manipal University Jaipur, one of India's leading online MBA providers"
          }
        ]}
        whyChooseTitle="Why Choose an Online MBA in IT and FinTech?"
        whyChooseSubtitle="Master the intersection of technology infrastructure and financial products to drive modern digital banking and enterprise innovation."
        whyChoose={[
          {
            title: "Combine Two High-Growth Domains in One Degree",
            desc: "Rather than choosing between an IT-focused MBA or a finance-focused MBA, this dual specialization builds credibility in both, matching how fintech, banking and insurance technology teams actually hire."
          },
          {
            title: "Build in-Demand Technical and Financial Literacy",
            desc: "Learn IT management fundamentals alongside financial markets, investment management and insurance technology, so you can speak both languages in cross-functional teams."
          },
          {
            title: "Get AI, Blockchain and Cybersecurity Ready",
            desc: "Study how artificial intelligence, blockchain and cybersecurity are reshaping financial services, keeping your skill set aligned with where the industry is headed."
          },
          {
            title: "Open Doors Across Fintech, Banking and IT Services",
            desc: "Prepare for roles across fintech startups, banks, insurance technology firms, IT consulting and enterprise technology teams inside financial institutions."
          },
          {
            title: "Stand Out With a Rare, Differentiated Specialization",
            desc: "Few universities offer this exact dual specialization, which can make your profile stand out to recruiters looking for genuinely cross-functional talent."
          }
        ]}
      />

      {/* 5. Career Opportunities, 6. Curriculum, 7. Download Curriculum Cards */}
      <MarketingCurriculumSection 
        onDownloadCurriculum={handleDownloadCurriculum}
        specializationName="IT and FinTech"
        careerTitle="What Can You Do After an Online MBA in IT and FinTech?"
        careerSubtitle="Prepare for high-growth leadership and specialist roles across fintech unicorns, digital banking divisions, IT consultancies, and cybersecurity desks."
        careerRoles={[
          { path: "FinTech Strategy", role: "FinTech Product Manager", salary: "Rs. 9 - 19 LPA" },
          { path: "Cybersecurity", role: "Cybersecurity Specialist (Financial Services)", salary: "Rs. 7 - 14 LPA" },
          { path: "Blockchain", role: "Blockchain Developer / Analyst", salary: "Rs. 8 - 15 LPA" },
          { path: "IT Management", role: "IT Manager (Financial Services)", salary: "Rs. 8 - 17 LPA" },
          { path: "Digital Banking", role: "Digital Banking Manager", salary: "Rs. 8 - 16 LPA" },
          { path: "Insurance Technology", role: "InsurTech Analyst / Manager", salary: "Rs. 7 - 14 LPA" },
          { path: "Financial Analytics", role: "Financial Technology Analyst", salary: "Rs. 7 - 14 LPA" },
          { path: "Consulting", role: "IT and FinTech Consultant", salary: "Rs. 9 - 18 LPA" }
        ]}
        salaryDisclaimer="Salary ranges are indicative, compiled from published industry salary benchmarking sources for MBA IT and FinTech graduates in India, and vary significantly by role, employer type (fintech startup, bank, IT consulting) and city."
        curriculumTitle="Comprehensive Semester-Wise Curriculum"
        curriculumSubtitle="Semester-wise structure (indicative; may vary slightly by university):"
        semesterData={[
          {
            sem: 1,
            title: "Semester 1: Core Management & Business Foundations",
            subjects: [
              "Principles of Management",
              "Managerial Economics",
              "Accounting for Managers",
              "Business Communication",
              "Organisational Behaviour",
              "Entrepreneurial Practice"
            ]
          },
          {
            sem: 2,
            title: "Semester 2: Cross-Functional Management & Systems",
            subjects: [
              "Marketing Management",
              "Financial Management",
              "Human Resource Management",
              "Business Research Methods",
              "Operations Management",
              "Introduction to Information Systems"
            ]
          },
          {
            sem: 3,
            title: "Semester 3: IT Management, Markets & AI in Finance",
            isSpecialization: true,
            subjects: [
              "IT Management and Governance",
              "Financial Markets and Institutions",
              "Artificial Intelligence in Finance",
              "Digital Banking and Payments",
              "Investment Management",
              "Strategic Management"
            ]
          },
          {
            sem: 4,
            title: "Semester 4: Blockchain, Cybersecurity & Capstone Project",
            isSpecialization: true,
            subjects: [
              "Blockchain and Cryptocurrency",
              "Cybersecurity for Financial Services",
              "Ethical Considerations in FinTech",
              "IT and FinTech Capstone Project",
              "Elective I",
              "Elective II"
            ]
          }
        ]}
        downloadTitle="Download Curriculum by University"
        downloadSubtitle="Compare the Online MBA in IT and FinTech across our partner universities and download the detailed, semester-wise curriculum PDF for each."
        universities={[
          {
            name: "Manipal University Jaipur",
            specialization: "MBA in IT and FinTech",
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
            specialization: "MBA in IT & FinTech",
            logo: IMAGES.amityLogo,
            fallbackLogo: "/images/amity-university-logo.svg",
            image: IMAGES.amityBuilding,
            accreditation: "NAAC A+ | UGC-Entitled | QS Ranked",
            duration: "24 Months",
            emi: getUniversityEmi("Amity University Online"),
            batch: getNextUpcomingMonday(),
            pdfSize: "2.2 MB"
          },
          {
            name: "Arka Jain University",
            specialization: "MBA in IT & FinTech",
            logo: IMAGES.arkaJainLogo,
            fallbackLogo: "/images/arka-jain-logo.webp",
            image: IMAGES.arkaJainBuilding,
            accreditation: "NAAC Accredited | UGC-Entitled",
            duration: "24 Months",
            emi: getUniversityEmi("Arka Jain University"),
            batch: getNextUpcomingMonday(),
            pdfSize: "2.1 MB"
          },
          {
            name: "Lovely Professional University",
            specialization: "MBA in IT & FinTech",
            logo: IMAGES.lpuLogo,
            fallbackLogo: "/images/lpu-logo.svg",
            image: IMAGES.lpuBuilding,
            accreditation: "NAAC A++ | UGC-Entitled | NIRF Top 50",
            duration: "24 Months",
            emi: getUniversityEmi("Lovely Professional University"),
            batch: getNextUpcomingMonday(),
            pdfSize: "2.5 MB"
          },
          {
            name: "Sikkim Manipal University",
            specialization: "MBA in IT & FinTech",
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
          "IT professionals who want to move into financial services or fintech product roles",
          "Finance professionals who want to build stronger technology and digital literacy",
          "Graduates who want a rare, differentiated dual specialization combining IT and finance",
          "Working professionals in banking, insurance or IT services seeking career progression into fintech",
          "Professionals aiming for roles such as FinTech Product Manager, IT Manager or Cybersecurity Specialist in financial services"
        ]}
        learningExperienceItems={[
          "Live interactive classes conducted by industry-experienced faculty",
          "Recorded sessions available for revision, anytime and anywhere",
          "Real-world case studies and a specialization-focused capstone project",
          "Access to a Learning Management System (LMS) with study material, assignments and assessments",
          "Mentorship and doubt-resolution support throughout the programme",
          "Peer learning through discussion forums and group projects"
        ]}
        facultyTitle="Learn From Faculty Who Bring the MBA in IT and FinTech Industry Into the Classroom"
        facultySubtitle="Guidance from seasoned product heads, enterprise IT directors, blockchain researchers, and financial economists."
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
            id: "itfintech-video-1",
            studentName: "Rohit Verma",
            programme: "Online MBA in IT and FinTech",
            university: "Manipal University Jaipur",
            thumbnail: "/images/manipal-campus.webp",
            youtubeId: "dQw4w9WgXcQ",
            context: "The live classes fit perfectly around my job, and the MBA in IT and FinTech specialization gave me the exact skills I needed to move into a FinTech Product Manager role.",
            batchOrPlacement: "Now working as: FinTech Product Manager",
            duration: "1:42"
          },
          {
            id: "itfintech-video-2",
            studentName: "Neha Nair",
            programme: "Online MBA in IT and FinTech",
            university: "Manipal University Jaipur",
            thumbnail: "/images/manipal-campus.webp",
            youtubeId: "dQw4w9WgXcQ",
            context: "The capstone project and case studies felt real, not just theory. It helped me speak confidently about blockchain, smart contracts, and digital banking in interviews.",
            batchOrPlacement: "Now working as: Blockchain Developer / Analyst",
            duration: "2:05"
          },
          {
            id: "itfintech-video-3",
            studentName: "Vikram Kulkarni",
            programme: "Online MBA in IT and FinTech",
            university: "Manipal University Jaipur",
            thumbnail: "/images/manipal-campus.webp",
            youtubeId: "dQw4w9WgXcQ",
            context: "The placement assistance team helped me rework my resume and prepare for tech consulting interviews. I landed a Digital Banking Manager role within months of graduating.",
            batchOrPlacement: "Now working as: Digital Banking Manager",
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
        hiringSubtitle="Organisations actively hiring for it and fintech roles in India include:"
        hiringCompanies={[
          "Paytm",
          "PhonePe",
          "Razorpay",
          "HDFC Bank",
          "Infosys",
          "Wipro",
          "Deloitte",
          "Accenture"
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
              Featured Partner University for Online MBA in IT &amp; FinTech
            </h3>
            <p className="text-sm text-gray-600">
              Explore Manipal University Jaipur's accredited Online MBA programme or browse sister specializations to find your ideal career fit.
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
                  2-Year UGC-entitled Online MBA with an exclusive dual-focus IT &amp; FinTech track, live weekend masterclasses, and dedicated placement assistance.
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

            {/* University Guidance Card */}
            <div className="border border-gray-200 rounded-xl p-5 bg-gray-50/50 hover:border-[#F26522] hover:bg-white transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-bold bg-blue-100 text-blue-800 px-2.5 py-0.5 rounded-full">
                    Free Counselling
                  </span>
                  <GraduationCap size={16} className="text-gray-400" />
                </div>
                <h4 className="text-base font-bold text-gray-900 mb-1">Need University &amp; Syllabus Advice?</h4>
                <p className="text-xs text-gray-600 mb-4 leading-relaxed">
                  Connect 1-on-1 with an expert education counsellor to evaluate eligibility, fee instalment options, and career opportunities in IT &amp; FinTech.
                </p>
              </div>
              <button
                onClick={() => handleOpenLeadModal('counselling_card_it_fintech')}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F26522] hover:underline text-left cursor-pointer"
              >
                <span>Request Free Academic Guidance</span>
                <ArrowRight size={14} />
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
                  to="/mba/bfsi"
                  className="text-xs text-gray-700 hover:text-[#F26522] hover:bg-orange-50 bg-gray-50 border border-gray-200 px-2.5 py-1 rounded-md transition-colors"
                >
                  MBA in BFSI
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
            description: 'Explore partner universities offering Online MBA in IT and FinTech (Manipal University Jaipur) to start your application.',
            icon: Building2,
            badge: 'Step 1'
          },
          {
            step: '02',
            title: 'Select MBA in IT and FinTech as your specialization',
            subtitle: 'Step 2',
            description: 'Lock in IT and FinTech as your specialized dual-track management programme.',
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
        comparisonTitle="Online MBA vs Correspondence, Distance and Executive MBA in IT and FinTech"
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
            alt2: "Executive MBA: campus-based residencies, typically for senior IT/finance professionals with 8+ years of experience"
          },
          {
            factor: "Best Suited For",
            thisSpec: "Working IT and finance professionals wanting live faculty interaction with full flexibility",
            alt: "Learners who prefer self-paced study over live classes",
            alt2: "Senior technology/finance professionals seeking a premium, cohort-based leadership programme"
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
            q: "Q1. Is an Online MBA in IT and FinTech valid in India?",
            a: "Yes. A UGC-entitled Online MBA in IT and FinTech from an approved university is recognised across India for employment and further studies, on par with a regular MBA degree."
          },
          {
            q: "Q2. What is the MBA IT and FinTech syllabus?",
            a: "The syllabus covers core management subjects in the first year, followed by specialization subjects such as IT management, financial markets, artificial intelligence in finance, blockchain and cybersecurity in the second year. A full semester-wise breakdown is provided in the Curriculum section above."
          },
          {
            q: "Q3. What is the difference between an online, correspondence and distance MBA in IT and FinTech?",
            a: "An online MBA includes live interactive classes, recorded sessions and an LMS, while a correspondence or distance MBA in IT and FinTech is largely self-study based with limited or no live faculty interaction. Both are UGC-recognised when offered by an approved university, but the online mode offers stronger engagement and placement support."
          },
          {
            q: "Q4. How is an Executive MBA in IT and FinTech different from a regular online MBA?",
            a: "An Executive MBA in IT and FinTech is typically designed for senior IT or finance professionals with significant work experience and often involves campus residencies, while a regular Online MBA in IT and FinTech is open to fresh graduates and professionals at any career stage and is delivered fully online."
          },
          {
            q: "Q5. Is the IT and FinTech MBA the same as a masters program in IT and FinTech offered abroad?",
            a: "The core subject areas overlap significantly, but an Indian UGC-entitled Online MBA in IT and FinTech is more affordable, can be completed alongside a job, and is recognised for employment in India."
          },
          {
            q: "Q6. Do I need a technical or finance background to pursue this MBA?",
            a: "No. The programme is designed for both fresh graduates and working professionals with no prior IT or finance background, and builds both skill sets from the ground up."
          },
          {
            q: "Q7. What career roles can I expect after this MBA?",
            a: "Common roles include FinTech Product Manager, IT Manager, Cybersecurity Specialist, Blockchain Analyst and Digital Banking Manager."
          },
          {
            q: "Q8. What is the eligibility for MBA in IT and FinTech?",
            a: "A bachelor's degree in any discipline from a recognised university, typically with a minimum of 50% aggregate marks (varies slightly by university)."
          },
          {
            q: "Q9. Which universities offer the MBA in IT and FinTech?",
            a: "This exact dual specialization is currently offered through Manipal University Jaipur among our partner universities. We recommend speaking with our counselling team, as we are working to confirm this specialization with additional universities."
          },
          {
            q: "Q10. Is EMI available for the programme fee?",
            a: "Yes. Manipal University Jaipur offers EMI and instalment options, along with scholarships for eligible candidates."
          }
        ]}
        ctaTitle="Get Complete MBA in IT and FinTech Programme Information"
        ctaSubtitle="Get details about: Eligibility, Fees & EMI, Curriculum, Career Opportunities, Admission Process, Programme Duration"
        ctaButtonText="Get Programme Details"
        defaultSpecialization="MBA in IT and FinTech"
      />
      
      {/* Mobile Sticky CTA Footer (Appendix A: CRO Note #7) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-2 z-40 flex items-center gap-2 shadow-[0_-4px_16px_rgba(0,0,0,0.08)]">
        <button
          onClick={() => {
            trackConversion('form_submit', { form_trigger: 'mobile_sticky_get_details', course: 'MBA in IT and FinTech' });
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
          onClick={() => trackConversion('whatsapp_click', { course: 'MBA in IT and FinTech' })}
          className="flex-1 bg-[#25D366] text-white py-2.5 px-2 rounded-lg font-bold text-xs text-center flex items-center justify-center gap-1 shadow-sm cursor-pointer"
        >
          <MessageSquare size={14} /> WhatsApp
        </a>
        <a
          href="tel:+919986893013"
          onClick={() => trackConversion('call_click', { course: 'MBA in IT and FinTech' })}
          className="flex-1 bg-gray-800 text-white py-2.5 px-2 rounded-lg font-bold text-xs text-center flex items-center justify-center gap-1 shadow-sm font-sans cursor-pointer"
        >
          <Phone size={14} /> Call
        </a>
      </div>
    </div>
  );
}
