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

export function MbaDataScience() {
  const { openModal, isOpen } = useModal();
  const [hasTriggeredExitIntent, setHasTriggeredExitIntent] = useState(false);

  // SEO Title & Description, Canonical URL, OpenGraph, + JSON-LD Schema
  useEffect(() => {
    const prevTitle = document.title;
    const metaTitle = "Online MBA in Data Science | Compare Top Universities - Marvell";
    document.title = metaTitle;

    const newDesc = "Compare UGC-entitled Online MBA in Data Science programmes from 20+ top universities. Check fees, eligibility, career scope and EMI. Get free counselling.";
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
    ogUrl.setAttribute('content', window.location.origin + '/mba/data-science/');

    // Canonical link
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    let createdCanonical = false;
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
      createdCanonical = true;
    }
    canonicalLink.setAttribute('href', window.location.origin + '/mba/data-science/');

    const courseSchema = {
      "@context": "https://schema.org",
      "@type": "Course",
      "name": "Online MBA in Data Science",
      "description": "Compare UGC-entitled Online MBA in Data Science programmes from 20+ top universities. Check fees, eligibility, career scope and EMI. Get free counselling.",
      "provider": {
        "@type": "Organization",
        "name": "Marvell Education",
        "sameAs": "https://admissions.marvelleducation.com"
      },
      "educationalCredentialAwarded": "Master of Business Administration (Data Science)",
      "timeRequired": "P2Y"
    };

    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Q1. Is an Online MBA in Data Science valid in India?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. UGC-entitled Online MBA degrees from approved universities are recognised across India for employment and further studies, on par with regular MBA degrees."
          }
        },
        {
          "@type": "Question",
          "name": "Q2. Do I need a coding or engineering background to pursue this MBA?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. The programme is designed for management learners and builds data science fundamentals such as SQL, statistics and visualization from the ground up. Prior technical exposure is an advantage but not mandatory."
          }
        },
        {
          "@type": "Question",
          "name": "Q3. What is the difference between MBA in Data Science and a standalone Data Science certification?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "MBA in Data Science is a full 2-year UGC-entitled degree combining management education with data science depth, while a certification is a shorter, technical-only credential without an MBA's credit value or career mobility."
          }
        },
        {
          "@type": "Question",
          "name": "Q4. What career roles can I expect after this MBA?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Common roles include Business Analyst, Data Analyst, Data Scientist, Analytics Consultant and Business Intelligence Manager."
          }
        },
        {
          "@type": "Question",
          "name": "Q5. Does the curriculum cover machine learning and AI?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. The specialization includes dedicated modules on Machine Learning Fundamentals, Predictive Analytics and AI for Business Decision-Making."
          }
        },
        {
          "@type": "Question",
          "name": "Q6. Can working professionals pursue this programme?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. The programme is designed for working professionals with live evening/weekend classes and recorded sessions for flexible learning."
          }
        },
        {
          "@type": "Question",
          "name": "Q7. What is the eligibility for MBA in Data Science?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A bachelor's degree in any discipline from a recognised university, typically with a minimum of 50% aggregate marks (varies slightly by university)."
          }
        },
        {
          "@type": "Question",
          "name": "Q8. Which industries hire MBA Data Science graduates?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Finance, e-commerce, IT, consulting, healthcare, manufacturing and banking are among the top-hiring industries for this specialization."
          }
        },
        {
          "@type": "Question",
          "name": "Q9. Is EMI available for the programme fee?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Most partner universities offer EMI and instalment options; some also offer scholarships for meritorious and working-professional candidates."
          }
        },
        {
          "@type": "Question",
          "name": "Q10. Which universities offer this specialization through Marvell Education?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "You can compare and choose from Manipal University Jaipur, Amity University Online, Arka Jain University, Lovely Professional University (LPU), Sikkim Manipal University and 20+ more UGC-entitled universities."
          }
        }
      ]
    };

    const scriptTag = document.createElement('script');
    scriptTag.type = 'application/ld+json';
    scriptTag.text = JSON.stringify([courseSchema, faqSchema]);
    scriptTag.id = 'datascience-mba-schema';
    document.head.appendChild(scriptTag);

    return () => {
      document.title = prevTitle;
      if (metaDesc && prevDesc) {
        metaDesc.setAttribute('content', prevDesc);
      }
      const existingScript = document.getElementById('datascience-mba-schema');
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
          course_name: 'MBA in Data Science & Business Analytics',
          course_degree: 'Master of Business Administration',
          university: '20+ Partner Universities',
          university_code: 'MULTI-UNIV',
          form_trigger: 'data_science_mba_exit_intent',
          page_url: window.location.href
        });
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [hasTriggeredExitIntent, isOpen, openModal]);

  const handleOpenLeadModal = (trigger: string, universityName?: string) => {
    openModal({
      course_name: 'MBA in Data Science & Business Analytics',
      course_degree: 'Master of Business Administration',
      university: universityName || '20+ Partner Universities',
      university_code: 'MULTI-UNIV',
      form_trigger: trigger,
      page_url: window.location.href
    });
  };

  const whatsappUrl = getWhatsAppURL('/mba/data-science');

  return (
    <div className="bg-[#FAFAFA] min-h-screen text-[#333333] relative pb-20 md:pb-8">
      <MarketingHero 
        onOpenLeadModal={handleOpenLeadModal}
        title="Online MBA in Data Science"
        highlightText="for Leadership Roles at the Intersection of Business and Analytics"
        subtitle="Build expertise in data-driven decision-making, business analytics, machine learning fundamentals and data visualization with an industry-focused Online MBA designed for the AI and analytics economy."
        specs={["UGC Entitled", "NAAC A+ Partner Universities", "Placement Assistance", "Easy EMI"]}
        highlightsTitle="Key Highlights"
        highlightsSubtitle="Industry-curated Data Science & Business Analytics specialization track designed for tech professionals, analysts, and future data leaders."
        defaultSpecialization="MBA in Data Science & Business Analytics"
        showSpecializationField={true}
        formTitle="Get Programme & Fee Details"
        formSubtitle="Compare 20+ universities offering Online MBA in Data Science & Analytics."
        formButtonText="Get Programme Details"
        highlights={[
          {
            title: "2-Year UGC-Entitled Track",
            desc: "2-year UGC-entitled Online MBA with a dedicated Data Science specialization track"
          },
          {
            title: "Management + Analytics Blended",
            desc: "Curriculum blends core management subjects with SQL, data wrangling, statistics and machine learning fundamentals"
          },
          {
            title: "Live & Virtual Labs Learning",
            desc: "Live interactive classes plus recorded sessions and virtual labs for flexible learning"
          },
          {
            title: "Data Vis & BI Exposure",
            desc: "Hands-on exposure to data visualization and business intelligence tools"
          },
          {
            title: "Real Business Capstone",
            desc: "Capstone project applying data science techniques to a real business problem"
          },
          {
            title: "Dedicated Career & Placement",
            desc: "Dedicated placement assistance for analytics, product and strategy roles"
          },
          {
            title: "Flexible EMI Options",
            desc: "Flexible EMI options across all partner universities"
          },
          {
            title: "20+ UGC University Options",
            desc: "Choice of 20+ UGC-entitled universities including Manipal University Jaipur, Amity University Online and Arka Jain University"
          }
        ]}
        whyChooseTitle="Why Choose an Online MBA in Data Science?"
        whyChooseSubtitle="Data-driven organizations outperform competitors. Mastering data science within a management framework opens executive doors."
        whyChoose={[
          {
            title: "Bridge Business and Technology",
            desc: "Learn to translate data into business strategy, a skill set that pure technical data science courses do not teach."
          },
          {
            title: "Build Practical Analytics Skills",
            desc: "Gain working knowledge of SQL, data wrangling, statistical analysis and data visualization without needing a prior coding background."
          },
          {
            title: "Get AI and Machine Learning Ready",
            desc: "Study machine learning fundamentals and applied analytics relevant to how businesses are adopting AI in 2026."
          },
          {
            title: "Access One of the Highest-ROI Specializations",
            desc: "Data-driven leadership roles command strong salary premiums as companies compete for professionals who understand both data and business."
          },
          {
            title: "Open Doors Across Every Industry",
            desc: "Data science skills apply directly to finance, e-commerce, healthcare, banking, manufacturing and consulting."
          }
        ]}
      />

      <MarketingCurriculumSection 
        onDownloadCurriculum={(univ) => handleOpenLeadModal('download_curriculum', univ)}
        careerTitle="Career Opportunities"
        careerSubtitle="What Can You Do After an Online MBA in Data Science?"
        careerRoles={[
          { path: "Business Analytics", role: "Business Analyst", salary: "Rs. 6 - 14 LPA" },
          { path: "Data Science", role: "Data Analyst", salary: "Rs. 6 - 13 LPA" },
          { path: "Advanced Analytics", role: "Data Scientist", salary: "Rs. 9 - 20 LPA" },
          { path: "Market Research", role: "Research Analyst", salary: "Rs. 5 - 10 LPA" },
          { path: "Product", role: "Product Manager (Data-Driven Products)", salary: "Rs. 10 - 22 LPA" },
          { path: "Strategy & Consulting", role: "Analytics Consultant", salary: "Rs. 9 - 18 LPA" },
          { path: "Technology Leadership", role: "Chief Data Officer / CTO (with experience)", salary: "Rs. 25 LPA and above" },
          { path: "Operations Analytics", role: "Business Intelligence Manager", salary: "Rs. 8 - 16 LPA" }
        ]}
        salaryDisclaimer="Salary ranges are indicative, compiled from published industry salary benchmarking sources for MBA Data Science graduates in India, and vary significantly by industry (BFSI, IT, e-commerce, consulting), city and prior technical experience."
        curriculumTitle="Curriculum"
        curriculumSubtitle="Semester-wise structure (indicative; may vary slightly by university):"
        semesterData={[
          {
            sem: 1,
            title: "Semester 1",
            subjects: [
              "Principles of Management",
              "Managerial Economics",
              "Business Statistics",
              "Accounting for Managers",
              "Business Communication",
              "IT for Managers"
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
              "Database Management & SQL",
              "Organisational Behaviour"
            ]
          },
          {
            sem: 3,
            title: "Semester 3 (Specialization)",
            isSpecialization: true,
            subjects: [
              "Data Wrangling & Exploratory Data Analysis",
              "Data Visualization & Business Intelligence",
              "Machine Learning Fundamentals",
              "Predictive Analytics",
              "Big Data for Business",
              "Strategic Management"
            ]
          },
          {
            sem: 4,
            title: "Semester 4 (Specialization)",
            isSpecialization: true,
            subjects: [
              "AI for Business Decision-Making",
              "Marketing & Customer Analytics",
              "Data-Driven Strategy",
              "Data Science Capstone Project",
              "Elective",
              "Elective"
            ]
          }
        ]}
        downloadTitle="Download Curriculum by University"
        downloadSubtitle="Compare the Online MBA in Data Science across our partner universities and download the detailed, semester-wise curriculum PDF for each. Every card below is a self-contained lead-capture unit for the page."
        specializationName="MBA in Data Science"
        universities={[
          {
            name: "Manipal University Jaipur",
            logo: "/images/muj_jaipur_logo.svg",
            fallbackLogo: "/images/muj_jaipur_logo.svg",
            image: "/images/manipal-campus.png",
            specialization: "MBA in Data Science",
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
            specialization: "MBA in Data Science",
            accreditation: "QS Globally Ranked | NAAC A+",
            duration: "24 Months",
            emi: getUniversityEmi("Amity University Online"),
            batch: getNextUpcomingMonday(),
            pdfSize: "Download Curriculum"
          },
          {
            name: "Arka Jain University",
            logo: "/images/arkajain-logo.jpg",
            fallbackLogo: "/images/arka-jain-logo.png",
            image: "/images/arkajain-campus.webp",
            specialization: "MBA in Data Science",
            accreditation: "NAAC Accredited | UGC Entitled",
            duration: "24 Months",
            emi: getUniversityEmi("Arka Jain University"),
            batch: getNextUpcomingMonday(),
            pdfSize: "Download Curriculum"
          },
          {
            name: "LPU Online",
            logo: "/images/lovely-logo.png",
            fallbackLogo: "/images/lpu-logo.svg",
            image: "/images/lovely-campus.webp",
            specialization: "MBA in Data Science",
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
            specialization: "MBA in Data Science",
            accreditation: "UGC-DEB Approved | 50+ Yr Legacy",
            duration: "24 Months",
            emi: getUniversityEmi("Sikkim Manipal University"),
            batch: getNextUpcomingMonday(),
            pdfSize: "Download Curriculum"
          }
        ]}
      />

      <MarketingFacultyTestimonials 
        whoShouldChooseItems={[
          "Graduates and professionals who want to move into analytics, data or data-driven product roles",
          "IT, engineering and commerce professionals seeking a management qualification with a technical edge",
          "Working professionals in market research, MIS or reporting roles wanting to move into strategic analytics",
          "Career switchers who enjoy problem-solving with data but do not want a purely technical, coding-heavy programme",
          "Professionals aiming for roles such as Business Analyst, Data Analyst, Data Scientist or Analytics Consultant"
        ]}
        learningExperienceItems={[
          "Live interactive classes conducted by industry-experienced faculty",
          "Recorded sessions available for revision, anytime and anywhere",
          "Real-world case studies and a specialization-focused capstone project",
          "Access to a Learning Management System (LMS) with study material, assignments and assessments",
          "Mentorship and doubt-resolution support throughout the programme",
          "Peer learning through discussion forums and group projects"
        ]}
        facultyTitle="Learn From Faculty Who Bring the MBA in Data Science Industry Into the Classroom"
        facultySubtitle="Guidance from PhD academicians, brand consultants, and industry practitioners across partner universities."
        videoTitle="Video Testimonials"
        videoSubtitle="Hear directly from students about their experience with the programme:"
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
        hiringSubtitle="Organisations actively hiring for data science roles in India include:"
        hiringCompanies={[
          "Amazon",
          "Flipkart",
          "Deloitte",
          "Accenture",
          "TCS",
          "HDFC Bank",
          "Reliance Retail",
          "EY"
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
              Compare Partner Universities &amp; Related MBA Pathways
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
            description: 'Compare partner universities offering Online MBA in Data Science to select your preferred program.',
            icon: Building2,
            badge: 'Step 1'
          },
          {
            step: '02',
            title: 'Select MBA in Data Science as your specialization',
            subtitle: 'Step 2',
            description: 'Lock in MBA in Data Science as your specialized programme track.',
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
        comparisonTitle="MBA in Data Science vs a Standalone Data Science / Analytics Certification"
        comparisonSubtitle="A direct evaluation of technical depth, career outcomes, and industry readiness."
        comparisonColumns={{
          col1: "Factor",
          col2: "This Specialization",
          col3: "Alternative"
        }}
        comparisonRows={[
          {
            factor: "Scope",
            thisSpec: "Full 2-year UGC-entitled MBA with management plus data science depth",
            alt: "Certification: technical skills only, no management degree or credit value"
          },
          {
            factor: "Career Mobility",
            thisSpec: "Applicable to strategic, leadership and technical-adjacent roles",
            alt: "Certification: typically limited to individual-contributor technical roles"
          },
          {
            factor: "Best Suited For",
            thisSpec: "Those who want to lead data-driven decisions, not just execute analysis",
            alt: "Those who want purely hands-on technical data science skills"
          }
        ]}
        faqsData={[
          {
            q: "Q1. Is an Online MBA in Data Science valid in India?",
            a: "Yes. UGC-entitled Online MBA degrees from approved universities are recognised across India for employment and further studies, on par with regular MBA degrees."
          },
          {
            q: "Q2. Do I need a coding or engineering background to pursue this MBA?",
            a: "No. The programme is designed for management learners and builds data science fundamentals such as SQL, statistics and visualization from the ground up. Prior technical exposure is an advantage but not mandatory."
          },
          {
            q: "Q3. What is the difference between MBA in Data Science and a standalone Data Science certification?",
            a: "MBA in Data Science is a full 2-year UGC-entitled degree combining management education with data science depth, while a certification is a shorter, technical-only credential without an MBA's credit value or career mobility."
          },
          {
            q: "Q4. What career roles can I expect after this MBA?",
            a: "Common roles include Business Analyst, Data Analyst, Data Scientist, Analytics Consultant and Business Intelligence Manager."
          },
          {
            q: "Q5. Does the curriculum cover machine learning and AI?",
            a: "Yes. The specialization includes dedicated modules on Machine Learning Fundamentals, Predictive Analytics and AI for Business Decision-Making."
          },
          {
            q: "Q6. Can working professionals pursue this programme?",
            a: "Yes. The programme is designed for working professionals with live evening/weekend classes and recorded sessions for flexible learning."
          },
          {
            q: "Q7. What is the eligibility for MBA in Data Science?",
            a: "A bachelor's degree in any discipline from a recognised university, typically with a minimum of 50% aggregate marks (varies slightly by university)."
          },
          {
            q: "Q8. Which industries hire MBA Data Science graduates?",
            a: "Finance, e-commerce, IT, consulting, healthcare, manufacturing and banking are among the top-hiring industries for this specialization."
          },
          {
            q: "Q9. Is EMI available for the programme fee?",
            a: "Yes. Most partner universities offer EMI and instalment options; some also offer scholarships for meritorious and working-professional candidates."
          },
          {
            q: "Q10. Which universities offer this specialization through Marvell Education?",
            a: "You can compare and choose from Manipal University Jaipur, Amity University Online, Arka Jain University, Lovely Professional University (LPU), Sikkim Manipal University and 20+ more UGC-entitled universities."
          }
        ]}
        ctaTitle="Get Complete MBA in Data Science Programme Information"
        ctaSubtitle="Get details about:"
        ctaButtonText="Get Details"
        defaultSpecialization="MBA in Data Science"
      />
      
      {/* Mobile Sticky CTA Footer */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-2 z-40 flex items-center gap-2 shadow-[0_-4px_16px_rgba(0,0,0,0.08)]">
        <button
          onClick={() => handleOpenLeadModal('mobile_sticky_get_details')}
          className="flex-1 bg-[#F26522] hover:bg-[#D4551A] text-white py-2.5 px-2 rounded-lg font-bold text-xs flex items-center justify-center gap-1 shadow-sm"
        >
          <span>Get Details</span>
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
          className="flex-1 bg-gray-800 text-white py-2.5 px-2 rounded-lg font-bold text-xs text-center flex items-center justify-center gap-1 shadow-sm font-sans"
        >
          <Phone size={14} /> Call
        </a>
      </div>
    </div>
  );
}
