import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useModal } from '../context/ModalContext';
import { MarketingHero } from '../components/mba-marketing/MarketingHero';
import { MarketingCurriculumSection } from '../components/mba-marketing/MarketingCurriculumSection';
import { MarketingFacultyTestimonials } from '../components/mba-marketing/MarketingFacultyTestimonials';
import { MarketingComparisonFaq } from '../components/mba-marketing/MarketingComparisonFaq';
import { getWhatsAppURL } from '../utils/whatsapp';
import { trackConversion } from '../utils/conversionTracking';
import { MessageSquare, Phone, ArrowRight, Building2, GraduationCap, FileText, UploadCloud, CreditCard, ShieldCheck, Sparkles, BookOpen, Percent } from 'lucide-react';
import { getUniversityEmi, getNextUpcomingMonday } from '../data/universityEmiConfig';

export function MbaInformationSystems() {
  const { openModal, isOpen } = useModal();
  const [hasTriggeredExitIntent, setHasTriggeredExitIntent] = useState(false);

  // SEO Title & Description, Canonical URL, OpenGraph, Keywords + JSON-LD Schema
  useEffect(() => {
    const prevTitle = document.title;
    const metaTitle = "Online MBA in Information Systems | Compare Top Universities - Marvell";
    document.title = metaTitle;

    const newDesc = "Compare UGC-entitled Online MBA in Information Systems programmes from 20+ top universities. Check fees, eligibility, career scope and EMI. Get free counselling.";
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

    // Target Keywords (Appendix A CRO Note #3a)
    const keywordsContent = "correspondence mba in information systems, degree in information systems management, distance mba in information systems, eligibility for mba in information systems, executive mba in information systems, information management degree, information systems management masters programs, management information systems degree, online mba in information systems, online mba with information systems specialization";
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

    let ogUrl = document.querySelector('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.setAttribute('content', window.location.origin + '/mba/information-systems/');

    // Canonical link
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    let createdCanonical = false;
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
      createdCanonical = true;
    }
    canonicalLink.setAttribute('href', window.location.origin + '/mba/information-systems/');

    const courseSchema = {
      "@context": "https://schema.org",
      "@type": "Course",
      "name": "Online MBA in Information Systems",
      "description": "Compare UGC-entitled Online MBA in Information Systems programmes from 20+ top universities. Check fees, eligibility, career scope and EMI. Get free counselling.",
      "keywords": keywordsContent,
      "provider": {
        "@type": "Organization",
        "name": "Marvell Education",
        "sameAs": "https://admissions.marvelleducation.com"
      },
      "educationalCredentialAwarded": "Master of Business Administration (Information Systems Management)",
      "timeRequired": "P2Y"
    };

    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Q1. Is an Online MBA in Information Systems valid in India?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. A UGC-entitled Online MBA in Information Systems from an approved university is recognised across India for employment and further studies, on par with a regular MBA degree."
          }
        },
        {
          "@type": "Question",
          "name": "Q2. What is the eligibility for MBA in Information Systems?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A bachelor's degree in any discipline from a recognised university, typically with a minimum of 50% aggregate marks (varies slightly by university). A technical or IT background is an advantage but not mandatory."
          }
        },
        {
          "@type": "Question",
          "name": "Q3. What is the difference between an online, correspondence and distance MBA in Information Systems?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "An online MBA includes live interactive classes, recorded sessions and an LMS, while a correspondence or distance MBA in Information Systems is largely self-study based with limited or no live faculty interaction. Both are UGC-recognised when offered by an approved university, but the online mode offers stronger engagement and placement support."
          }
        },
        {
          "@type": "Question",
          "name": "Q4. How is an Executive MBA in Information Systems different from a regular online MBA?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "An Executive MBA in Information Systems is typically designed for senior IT and business professionals with significant work experience and often involves campus residencies, while a regular Online MBA in Information Systems is open to fresh graduates and professionals at any career stage and is delivered fully online."
          }
        },
        {
          "@type": "Question",
          "name": "Q5. Is this the same as a Master's programme in Information Systems Management offered abroad?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The core subject areas overlap significantly with an information systems management masters programme abroad, but an Indian UGC-entitled Online MBA in Information Systems is more affordable, can be completed alongside a job, and is recognised for employment in India."
          }
        },
        {
          "@type": "Question",
          "name": "Q6. Is this the same as a Management Information Systems (MIS) degree?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, largely. MBA in Information Systems and Management Information Systems (MIS) degrees cover overlapping ground, combining business management with information systems, database management and IT strategy. The exact subject mix varies slightly by university."
          }
        },
        {
          "@type": "Question",
          "name": "Q7. Do I need a coding or engineering background to pursue this MBA?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. The programme is designed for management learners and builds information systems fundamentals such as database management, ERP and IT governance from the ground up. Prior technical exposure is an advantage but not mandatory."
          }
        },
        {
          "@type": "Question",
          "name": "Q8. What career roles can I expect after this MBA?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Common roles include IT Manager, Information Systems Analyst, Business Analyst, IT Project Manager and Digital Transformation Manager."
          }
        },
        {
          "@type": "Question",
          "name": "Q9. Which are the top universities offering MBA in Information Systems?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "You can pursue an MBA in Information Systems from top universities including Manipal University Jaipur, Amity University Online (offered as Information Technology Management), LPU Online and Sikkim Manipal University, and compare them side by side before choosing."
          }
        },
        {
          "@type": "Question",
          "name": "Q10. Is EMI available for the programme fee?",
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
    scriptTag.id = 'information-systems-mba-schema';
    document.head.appendChild(scriptTag);

    return () => {
      document.title = prevTitle;
      if (metaDesc && prevDesc) {
        metaDesc.setAttribute('content', prevDesc);
      }
      const existingScript = document.getElementById('information-systems-mba-schema');
      if (existingScript) {
        existingScript.remove();
      }
      if (createdCanonical && canonicalLink) {
        canonicalLink.remove();
      }
      if (createdKeywords && metaKeywords) {
        metaKeywords.remove();
      }
    };
  }, []);

  // Exit intent modal trigger (Appendix A CRO Note #8)
  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (typeof window !== 'undefined' && window.innerWidth < 768) return;
      if (e.clientY <= 20 && !hasTriggeredExitIntent && !isOpen) {
        setHasTriggeredExitIntent(true);
        openModal({
          course_name: 'MBA in Information Systems',
          course_degree: 'Master of Business Administration',
          university: '20+ Partner Universities',
          university_code: 'MULTI-UNIV',
          form_trigger: 'information_systems_exit_intent',
          page_url: window.location.href
        });
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [hasTriggeredExitIntent, isOpen, openModal]);

  const handleOpenLeadModal = (trigger: string, universityName?: string) => {
    openModal({
      course_name: 'MBA in Information Systems',
      course_degree: 'Master of Business Administration',
      university: universityName || '20+ Partner Universities',
      university_code: 'MULTI-UNIV',
      form_trigger: trigger,
      page_url: window.location.href
    });
  };

  const whatsappUrl = getWhatsAppURL('/mba/information-systems');

  return (
    <div className="bg-[#FAFAFA] min-h-screen text-[#333333] relative pb-20 md:pb-8">
      {/* 1. Hero Section & 2. Trust Bar & 3. Key Highlights & 4. Why Choose */}
      <MarketingHero 
        onOpenLeadModal={handleOpenLeadModal}
        title="Online MBA in Information Systems"
        highlightText="for Leadership Roles Across Business and Technology"
        subtitle="Build expertise in enterprise systems, IT strategy, digital transformation and technology-driven decision-making with an industry-focused Online MBA in Information Systems Management from top universities."
        specs={["UGC Entitled", "NAAC A+ Partner Universities", "Placement Assistance", "Easy EMI", "2 Years", "100% Online"]}
        highlightsTitle="Key Highlights"
        highlightsSubtitle="Industry-curated Information Systems Management specialization track designed for IT professionals, systems analysts, and future technology leaders."
        defaultSpecialization="MBA in Information Systems"
        showSpecializationField={true}
        formTitle="Get Programme & Fee Details"
        formSubtitle="Compare top universities offering Online MBA in Information Systems."
        formButtonText="Get Programme Details"
        highlights={[
          {
            title: "UGC-Entitled Online Track",
            desc: "2-year UGC-entitled Online MBA with a dedicated Information Systems Management specialization"
          },
          {
            title: "Industry-Curated Curriculum",
            desc: "Curriculum covers enterprise systems, database management, IT governance, digital transformation and business analytics"
          },
          {
            title: "Live & Recorded Classes",
            desc: "Live interactive classes plus recorded sessions, so working IT and business professionals never miss a session"
          },
          {
            title: "Enterprise Case Studies",
            desc: "Case studies built around real enterprise technology and digital transformation decisions"
          },
          {
            title: "Strategic Capstone Project",
            desc: "Capstone project applying information systems strategy to a real business problem"
          },
          {
            title: "Dedicated Career & Placement",
            desc: "Dedicated placement assistance for IT management, business analysis and technology leadership roles"
          },
          {
            title: "Transparent Fees & Easy EMI",
            desc: "Transparent eligibility criteria and MBA in Information Systems fees, with flexible EMI options"
          },
          {
            title: "Top Accredited Universities",
            desc: "Choice of top universities including Manipal University Jaipur, Amity University Online, LPU Online and Sikkim Manipal University"
          }
        ]}
        whyChooseTitle="Why Choose an Online MBA in Information Systems?"
        whyChooseSubtitle="Master the critical bridge between technology execution and executive business strategy."
        whyChoose={[
          {
            title: "Bridge Business and IT Leadership",
            desc: "Learn to align technology investments with business strategy, a skill that pure technical IT degrees or a general MBA alone do not build."
          },
          {
            title: "Master Enterprise Systems and Governance",
            desc: "Build working knowledge of database management, ERP systems, IT governance and enterprise architecture used by every large organisation."
          },
          {
            title: "Lead Digital Transformation",
            desc: "Study how businesses plan and execute technology-led change, a skill set in high demand as companies modernise legacy systems."
          },
          {
            title: "Open a Wide Range of Career Paths",
            desc: "Information systems expertise applies across IT services, banking, consulting, manufacturing, healthcare and government sectors alike."
          },
          {
            title: "Build Toward CIO-Level Leadership",
            desc: "This specialization is one of the clearest management routes into senior technology leadership roles such as IT Director and CIO."
          }
        ]}
      />

      {/* 5. Career Opportunities & 6. Curriculum & 7. Download Curriculum by University */}
      <MarketingCurriculumSection 
        onDownloadCurriculum={(univ) => handleOpenLeadModal('download_curriculum', univ)}
        careerTitle="Career Opportunities"
        careerSubtitle="What Can You Do After an Online MBA in Information Systems?"
        careerRoles={[
          { path: "IT Management", role: "IT Manager", salary: "Rs. 8 - 18 LPA" },
          { path: "Systems Analysis", role: "Information Systems Analyst", salary: "Rs. 6 - 13 LPA" },
          { path: "Business Analysis", role: "Business Analyst (IT)", salary: "Rs. 7 - 15 LPA" },
          { path: "Project Management", role: "IT Project Manager", salary: "Rs. 9 - 19 LPA" },
          { path: "Digital Transformation", role: "Digital Transformation Manager", salary: "Rs. 10 - 20 LPA" },
          { path: "Consulting", role: "Technology Consultant", salary: "Rs. 9 - 18 LPA" },
          { path: "Enterprise Systems", role: "ERP / Systems Manager", salary: "Rs. 8 - 17 LPA" },
          { path: "Technology Leadership", role: "IT Director / CIO (with experience)", salary: "Rs. 25 LPA and above" }
        ]}
        salaryDisclaimer="Salary ranges are indicative, compiled from published industry salary benchmarking sources for MBA Information Systems / IT Management graduates in India, and vary significantly by industry (IT services, BFSI, consulting), city and prior technical experience."
        curriculumTitle="Curriculum"
        curriculumSubtitle="Semester-wise structure (indicative; may vary slightly by university):"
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
              "Introduction to Management Information Systems"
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
              "Database Management Systems",
              "Systems Analysis & Design"
            ]
          },
          {
            sem: 3,
            title: "Semester 3 (Specialization)",
            isSpecialization: true,
            subjects: [
              "Enterprise Resource Planning (ERP)",
              "IT Governance & Risk Management",
              "Business Analytics",
              "Software Project Management",
              "Cloud Computing for Business",
              "Strategic Management"
            ]
          },
          {
            sem: 4,
            title: "Semester 4 (Specialization)",
            isSpecialization: true,
            subjects: [
              "Digital Transformation Strategy",
              "IT Service Management",
              "Cybersecurity for Managers",
              "Information Systems Capstone Project",
              "Elective",
              "Elective"
            ]
          }
        ]}
        downloadTitle="Download Curriculum by University"
        downloadSubtitle="Compare the Online MBA in Information Systems across our partner universities and download the detailed, semester-wise curriculum PDF for each. Every card below is a self-contained lead-capture unit for the page."
        specializationName="MBA in Information Systems"
        universities={[
          {
            name: "Manipal University Jaipur",
            logo: "/images/muj_jaipur_logo.svg",
            fallbackLogo: "/images/muj_jaipur_logo.svg",
            image: "/images/manipal-campus.png",
            specialization: "MBA in Information Systems",
            accreditation: "NAAC A+ | UGC Entitled",
            duration: "24 Months",
            emi: getUniversityEmi("Manipal University Jaipur"),
            batch: getNextUpcomingMonday(),
            pdfSize: "Download Curriculum"
          },
          {
            name: "Amity University Online",
            logo: "/images/amity-online-logo.jpg",
            fallbackLogo: "/images/amity-university-logo.svg",
            image: "/images/amity-campus.webp",
            specialization: "MBA in Information Technology Management",
            accreditation: "QS Globally Ranked | NAAC A+",
            duration: "24 Months",
            emi: getUniversityEmi("Amity University Online"),
            batch: getNextUpcomingMonday(),
            pdfSize: "Download Curriculum"
          },
          {
            name: "LPU Online",
            logo: "/images/lovely-logo.png",
            fallbackLogo: "/images/lpu-logo.svg",
            image: "/images/lovely-campus.webp",
            specialization: "MBA in Information Systems",
            accreditation: "NAAC A++ | UGC Approved",
            duration: "24 Months",
            emi: getUniversityEmi("LPU Online"),
            batch: getNextUpcomingMonday(),
            pdfSize: "Download Curriculum"
          },
          {
            name: "Sikkim Manipal University",
            logo: "/images/smu-logo.svg",
            fallbackLogo: "/images/smu-logo.svg",
            image: "/images/manipal-campus.png",
            specialization: "MBA in Systems",
            accreditation: "UGC-DEB Approved | 50+ Yr Legacy",
            duration: "24 Months",
            emi: getUniversityEmi("Sikkim Manipal University"),
            batch: getNextUpcomingMonday(),
            pdfSize: "Download Curriculum"
          }
        ]}
      />

      {/* 8. Faculty, 9. Who Should Choose, 10. Learning Experience, 11. Videos, 14. Placement & 15. Hiring Partners */}
      <MarketingFacultyTestimonials 
        whoShouldChooseItems={[
          "IT professionals and software engineers who want to move from technical roles into IT management and leadership",
          "Business graduates who want a technology-oriented management specialization without a coding-heavy curriculum",
          "Working professionals in systems analysis, business analysis or IT operations seeking career progression",
          "Career switchers who want to move into digital transformation, ERP or enterprise systems roles",
          "Professionals aiming for roles such as IT Manager, Business Analyst, IT Project Manager or eventually CIO"
        ]}
        learningExperienceItems={[
          "Live interactive classes conducted by industry-experienced faculty",
          "Recorded sessions available for revision, anytime and anywhere",
          "Real-world case studies and a specialization-focused capstone project",
          "Access to a Learning Management System (LMS) with study material, assignments and assessments",
          "Mentorship and doubt-resolution support throughout the programme",
          "Peer learning through discussion forums and group projects"
        ]}
        facultyTitle="Learn From Faculty Who Bring the MBA in Information Systems Industry Into the Classroom"
        facultySubtitle="Guidance from academic PhDs, IT directors, CIOs, and enterprise systems architects across partner universities."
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
            id: "is-video-1",
            studentName: "Rohit Verma",
            programme: "Online MBA in Information Systems",
            university: "Manipal University Jaipur",
            thumbnail: "/images/manipal-campus.png",
            youtubeId: "dQw4w9WgXcQ",
            context: "The live classes fit perfectly around my job, and the MBA in Information Systems specialization gave me the exact skills I needed to move into a IT Manager role.",
            batchOrPlacement: "Now working as: IT Manager",
            duration: "1:42"
          },
          {
            id: "is-video-2",
            studentName: "Neha Nair",
            programme: "Online MBA in Information Systems",
            university: "Amity University Online",
            thumbnail: "/images/amity-campus.webp",
            youtubeId: "dQw4w9WgXcQ",
            context: "The capstone project and case studies felt real, not just theory. It helped me speak confidently about my specialization in interviews.",
            batchOrPlacement: "Now working as: Business Analyst (IT)",
            duration: "2:05"
          },
          {
            id: "is-video-3",
            studentName: "Vikram Kulkarni",
            programme: "Online MBA in Information Systems",
            university: "LPU Online",
            thumbnail: "/images/lovely-campus.webp",
            youtubeId: "dQw4w9WgXcQ",
            context: "The placement assistance team helped me rework my resume and prepare for interviews. I landed a Digital Transformation Manager role within months of graduating.",
            batchOrPlacement: "Now working as: Digital Transformation Manager",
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
        hiringSubtitle="Organisations actively hiring for information systems roles in India include:"
        hiringCompanies={[
          "EY",
          "Deloitte",
          "Wells Fargo",
          "PwC",
          "Tata Advanced Systems",
          "Adobe",
          "Accenture",
          "Cognizant"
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
              Compare Partner Universities for Online MBA in Information Systems
            </h3>
            <p className="text-sm text-gray-600">
              Explore university-specific Online MBA accredited programmes or browse sister specializations to find your exact career fit.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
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
                  2-Year UGC-entitled Online MBA with Information Systems specialization, live faculty masterclasses, and strong placement tie-ups.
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
                  Pioneering institution offering UGC-DEB entitled Online MBA with Systems specialization and budget-friendly fees.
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
                  MBA in Information Technology Management with foreign faculty lectures, virtual job drives, and Harvard case studies.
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

            {/* LPU Online */}
            <div className="border border-gray-200 rounded-xl p-4 bg-gray-50/50 hover:border-[#F26522] hover:bg-white transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-bold bg-green-100 text-green-800 px-2 py-0.5 rounded-full">
                    NAAC A++ Accredited
                  </span>
                  <Building2 size={16} className="text-gray-400" />
                </div>
                <h4 className="text-sm font-bold text-gray-900 mb-1">LPU Online</h4>
                <p className="text-xs text-gray-600 mb-4 leading-relaxed">
                  High-ranked Online MBA in Information Systems designed for maximum career mobility with dedicated LMS and placement cells.
                </p>
              </div>
              <button
                onClick={() => handleOpenLeadModal('internal_link_lpu', 'LPU Online')}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F26522] hover:underline text-left"
              >
                <span>Enquire for LPU MBA</span>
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
                  to="/mba/digital-marketing"
                  className="text-xs text-gray-700 hover:text-[#F26522] hover:bg-orange-50 bg-gray-50 border border-gray-200 px-2.5 py-1 rounded-md transition-colors"
                >
                  MBA in Digital Marketing
                </Link>
                <Link
                  to="/mba/international-business"
                  className="text-xs text-gray-700 hover:text-[#F26522] hover:bg-orange-50 bg-gray-50 border border-gray-200 px-2.5 py-1 rounded-md transition-colors"
                >
                  MBA in International Business
                </Link>
                <Link
                  to="/mba/bfsi"
                  className="text-xs text-gray-700 hover:text-[#F26522] hover:bg-orange-50 bg-gray-50 border border-gray-200 px-2.5 py-1 rounded-md transition-colors"
                >
                  MBA in BFSI
                </Link>
                <Link
                  to="/mba/it-fintech"
                  className="text-xs text-gray-700 hover:text-[#F26522] hover:bg-orange-50 bg-gray-50 border border-gray-200 px-2.5 py-1 rounded-md transition-colors"
                >
                  MBA in IT &amp; FinTech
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
            description: 'Compare partner universities offering Online MBA in Information Systems to select your preferred program.',
            icon: Building2,
            badge: 'Step 1'
          },
          {
            step: '02',
            title: 'Select MBA in Information Systems as your specialization',
            subtitle: 'Step 2',
            description: 'Lock in MBA in Information Systems as your specialized programme track.',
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
            icon: ShieldCheck
          },
          {
            title: "No-Cost EMI & Instalments",
            tag: "Flexible Options",
            description: "No-cost EMI and instalment options available on select universities.",
            icon: Percent
          },
          {
            title: "Scholarships Available",
            tag: "Financial Aid",
            description: "Scholarships available for meritorious candidates and working professionals (university-specific).",
            icon: Sparkles
          }
        ]}
        feePlaceholderNotice="Current fee slabs and scholarship percentages per partner university can be confirmed directly with our admission counselling team."
        comparisonTitle="Online MBA vs Correspondence, Distance and Executive MBA in Information Systems"
        comparisonSubtitle="Detailed comparison between delivery models, target learners, and budget expectations"
        comparisonColumns={{
          col1: "Factor",
          col2: "Online MBA (This Programme)",
          col3: "Correspondence / Distance MBA & Executive MBA"
        }}
        comparisonRows={[
          {
            factor: "Delivery Mode",
            thisSpec: "Live online classes plus recorded sessions and LMS access",
            alt: "Correspondence/Distance MBA: primarily self-study with printed or emailed material, limited live interaction | Executive MBA: campus-based residencies, typically for senior IT professionals with 8+ years of experience"
          },
          {
            factor: "Best Suited For",
            thisSpec: "Working IT and business professionals wanting live faculty interaction with full flexibility",
            alt: "Correspondence/Distance: Learners who prefer self-paced study over live classes | Executive MBA: Senior technology professionals seeking a premium, cohort-based leadership programme"
          },
          {
            factor: "Typical Fees",
            thisSpec: "Moderate, with EMI options widely available",
            alt: "Correspondence/Distance: Generally the lowest-cost option | Executive MBA: Generally the highest-cost option among the three"
          }
        ]}
        faqsData={[
          {
            q: "Q1. Is an Online MBA in Information Systems valid in India?",
            a: "Yes. A UGC-entitled Online MBA in Information Systems from an approved university is recognised across India for employment and further studies, on par with a regular MBA degree."
          },
          {
            q: "Q2. What is the eligibility for MBA in Information Systems?",
            a: "A bachelor's degree in any discipline from a recognised university, typically with a minimum of 50% aggregate marks (varies slightly by university). A technical or IT background is an advantage but not mandatory."
          },
          {
            q: "Q3. What is the difference between an online, correspondence and distance MBA in Information Systems?",
            a: "An online MBA includes live interactive classes, recorded sessions and an LMS, while a correspondence or distance MBA in Information Systems is largely self-study based with limited or no live faculty interaction. Both are UGC-recognised when offered by an approved university, but the online mode offers stronger engagement and placement support."
          },
          {
            q: "Q4. How is an Executive MBA in Information Systems different from a regular online MBA?",
            a: "An Executive MBA in Information Systems is typically designed for senior IT and business professionals with significant work experience and often involves campus residencies, while a regular Online MBA in Information Systems is open to fresh graduates and professionals at any career stage and is delivered fully online."
          },
          {
            q: "Q5. Is this the same as a Master's programme in Information Systems Management offered abroad?",
            a: "The core subject areas overlap significantly with an information systems management masters programme abroad, but an Indian UGC-entitled Online MBA in Information Systems is more affordable, can be completed alongside a job, and is recognised for employment in India."
          },
          {
            q: "Q6. Is this the same as a Management Information Systems (MIS) degree?",
            a: "Yes, largely. MBA in Information Systems and Management Information Systems (MIS) degrees cover overlapping ground, combining business management with information systems, database management and IT strategy. The exact subject mix varies slightly by university."
          },
          {
            q: "Q7. Do I need a coding or engineering background to pursue this MBA?",
            a: "No. The programme is designed for management learners and builds information systems fundamentals such as database management, ERP and IT governance from the ground up. Prior technical exposure is an advantage but not mandatory."
          },
          {
            q: "Q8. What career roles can I expect after this MBA?",
            a: "Common roles include IT Manager, Information Systems Analyst, Business Analyst, IT Project Manager and Digital Transformation Manager."
          },
          {
            q: "Q9. Which are the top universities offering MBA in Information Systems?",
            a: "You can pursue an MBA in Information Systems from top universities including Manipal University Jaipur, Amity University Online (offered as Information Technology Management), LPU Online and Sikkim Manipal University, and compare them side by side before choosing."
          },
          {
            q: "Q10. Is EMI available for the programme fee?",
            a: "Yes. Most partner universities offer EMI and instalment options, along with scholarships for eligible candidates."
          }
        ]}
        ctaTitle="Get Complete MBA in Information Systems Programme Information"
        ctaSubtitle="Get details about: Eligibility • Fees & EMI • Curriculum • Career Opportunities • Admission Process • Programme Duration"
        ctaButtonText="Get Details"
        defaultSpecialization="MBA in Information Systems"
      />
      
      {/* Mobile Sticky CTA Footer (Appendix A CRO Note #7 & #15) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-2 z-40 flex items-center gap-2 shadow-[0_-4px_16px_rgba(0,0,0,0.08)]">
        <button
          onClick={() => {
            trackConversion('form_submit', { form_trigger: 'mobile_sticky_get_details', course: 'MBA in Information Systems' });
            handleOpenLeadModal('mobile_sticky_get_details');
          }}
          className="flex-1 bg-[#F26522] hover:bg-[#D4551A] text-white py-2.5 px-2 rounded-lg font-bold text-xs flex items-center justify-center gap-1 shadow-sm"
        >
          <span>Get Details</span>
          <ArrowRight size={14} />
        </button>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackConversion('whatsapp_click', { course: 'MBA in Information Systems' })}
          className="flex-1 bg-[#25D366] text-white py-2.5 px-2 rounded-lg font-bold text-xs text-center flex items-center justify-center gap-1 shadow-sm"
        >
          <MessageSquare size={14} /> WhatsApp
        </a>
        <a
          href="tel:+919986893013"
          onClick={() => trackConversion('call_click', { course: 'MBA in Information Systems' })}
          className="flex-1 bg-gray-800 text-white py-2.5 px-2 rounded-lg font-bold text-xs text-center flex items-center justify-center gap-1 shadow-sm font-sans"
        >
          <Phone size={14} /> Call
        </a>
      </div>
    </div>
  );
}
