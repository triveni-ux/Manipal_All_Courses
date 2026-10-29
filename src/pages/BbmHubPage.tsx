import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useModal } from '../context/ModalContext';
import { MarketingHero } from '../components/mba-marketing/MarketingHero';
import { MarketingCurriculumSection } from '../components/mba-marketing/MarketingCurriculumSection';
import { MarketingFacultyTestimonials } from '../components/mba-marketing/MarketingFacultyTestimonials';
import { MarketingComparisonFaq } from '../components/mba-marketing/MarketingComparisonFaq';
import { getWhatsAppURL } from '../utils/whatsapp';
import { trackConversion } from '../utils/conversionTracking';
import {
  MessageSquare,
  Phone,
  ArrowRight,
  Building2,
  GraduationCap,
  FileText,
  UploadCloud,
  CreditCard,
  ShieldCheck,
  Sparkles,
  Star,
  CheckCircle,
  Info,
  TrendingUp,
  PieChart,
  Users,
  Target,
  HelpCircle,
  AlertCircle
} from 'lucide-react';
import { IMAGES, HIRING_PARTNERS } from '../data/images';
import { getNextUpcomingMonday } from '../data/universityEmiConfig';

export function BbmHubPage() {
  const { openModal, isOpen } = useModal();
  const [hasTriggeredExitIntent, setHasTriggeredExitIntent] = useState(false);

  // SEO Title & Description, Canonical URL, OpenGraph, Keywords + JSON-LD Schema (Appendix A)
  useEffect(() => {
    const prevTitle = document.title;
    const metaTitle = "BBM Course: Full Form, Subjects, Fees and Online Option | Marvell";
    document.title = metaTitle;

    const newDesc = "What BBM is, how it differs from BBA, and the UGC-entitled online business degree you can study instead. Free counselling.";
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

    const keywordsContent = "bbm course | bachelor of business management | bbm course details | bbm course full form | what is bbm course | bbm course subjects | bbm course fees | bbm course salary | bbm course colleges | bbm course job opportunities | bbm course duration | bbm course in bangalore | bachelor of business management course | full form of bbm course | bbm course in delhi | bachelor of business management short form | bachelor of business management subjects";
    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) {
      metaKeywords.setAttribute('content', keywordsContent);
    } else {
      metaKeywords = document.createElement('meta');
      metaKeywords.setAttribute('name', 'keywords');
      metaKeywords.setAttribute('content', keywordsContent);
      document.head.appendChild(metaKeywords);
    }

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

    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (canonicalLink) {
      canonicalLink.setAttribute('href', 'https://marvelleducation.com/bachelor-of-business-management/');
    } else {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      canonicalLink.setAttribute('href', 'https://marvelleducation.com/bachelor-of-business-management/');
      document.head.appendChild(canonicalLink);
    }

    const courseSchema = {
      "@context": "https://schema.org",
      "@type": "Course",
      "name": "Bachelor of Business Management (BBM) & Online BBA Degree Route",
      "description": "3-Year undergraduate business management degree details, full form, subjects, fees, and the UGC-entitled Online BBA route.",
      "keywords": keywordsContent,
      "provider": [
        {
          "@type": "CollegeOrUniversity",
          "name": "Sikkim Manipal University",
          "sameAs": "https://smu.edu.in"
        },
        {
          "@type": "CollegeOrUniversity",
          "name": "Manipal University Jaipur",
          "sameAs": "https://jaipur.manipal.edu"
        },
        {
          "@type": "CollegeOrUniversity",
          "name": "Amity University Online",
          "sameAs": "https://amityonline.com"
        }
      ],
      "offers": [
        {
          "@type": "Offer",
          "category": "Tuition",
          "price": "90000",
          "priceCurrency": "INR",
          "description": "Online BBA Route (SMU)"
        },
        {
          "@type": "Offer",
          "category": "Tuition",
          "price": "144000",
          "priceCurrency": "INR",
          "description": "Online BBA Route (MUJ)"
        }
      ],
      "educationalCredentialAwarded": "Bachelor of Business Administration / Business Management Equivalent",
      "timeRequired": "P3Y"
    };

    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": faqsData.map(f => ({
        "@type": "Question",
        "name": f.q,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": f.a
        }
      }))
    };

    const scriptCourse = document.createElement('script');
    scriptCourse.type = 'application/ld+json';
    scriptCourse.id = 'course-schema-bbm-hub';
    scriptCourse.text = JSON.stringify(courseSchema);
    document.head.appendChild(scriptCourse);

    const scriptFaq = document.createElement('script');
    scriptFaq.type = 'application/ld+json';
    scriptFaq.id = 'faq-schema-bbm-hub';
    scriptFaq.text = JSON.stringify(faqSchema);
    document.head.appendChild(scriptFaq);

    return () => {
      document.title = prevTitle;
      if (metaDesc && prevDesc) metaDesc.setAttribute('content', prevDesc);
      const cScript = document.getElementById('course-schema-bbm-hub');
      if (cScript) cScript.remove();
      const fScript = document.getElementById('faq-schema-bbm-hub');
      if (fScript) fScript.remove();
    };
  }, []);

  // Exit-Intent Modal Trigger
  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (typeof window !== 'undefined' && window.innerWidth < 768) return;
      if (e.clientY <= 0 && !hasTriggeredExitIntent && !isOpen) {
        setHasTriggeredExitIntent(true);
        openModal({
          form_trigger: 'bbm_overview_exit_intent',
          course_name: 'Bachelor of Business Management (BBM)',
          course_degree: 'Business Management Degree',
          title: 'Comparing BBM and Online BBA Options?',
          subtitle: 'Get a free side-by-side fee, subject, and university comparison from our academic counsellor.',
          submitButtonText: 'Find My Online Business Degree',
          page_url: window.location.href
        });
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [hasTriggeredExitIntent, isOpen, openModal]);

  const handleOpenLeadModal = (trigger: string, universityName?: string) => {
    openModal({
      form_trigger: trigger,
      course_name: 'Bachelor of Business Management (BBM)',
      course_degree: 'Business Management Degree',
      university: universityName,
      page_url: window.location.href,
      title: 'Get Counselling',
      subtitle: 'Our counsellor will confirm UGC-DEB approval, current fees, eligibility and the best-fit university for you.',
      submitButtonText: 'Get Details'
    });
  };

  const handleDownloadCurriculum = (universityName: string) => {
    openModal({
      form_trigger: `download_curriculum_${universityName.toLowerCase().replace(/\s+/g, '_')}`,
      course_name: 'Bachelor of Business Management (BBM)',
      course_degree: 'Business Management Degree',
      university: universityName,
      page_url: window.location.href,
      title: `Download ${universityName} Business Degree Syllabus`,
      subtitle: 'Fill in your details below to receive the detailed semester-wise curriculum PDF.',
      submitButtonText: 'Download Syllabus PDF'
    });
  };

  const whatsappUrl = getWhatsAppURL('Hi, I want to know more about the BBM course details, BBM vs BBA, and the online business degree options.');

  return (
    <div className="bg-white min-h-screen">
      {/* ========================================================
          1. Hero Section & 2. Trust Bar & 3. Key Highlights & 4. What is the BBM Course
         ======================================================== */}
      <MarketingHero
        onOpenLeadModal={handleOpenLeadModal}
        title="BBM Course Details:"
        highlightText="Full Form, Subjects, Fees and the Bachelor of Business Management (BBM) Online Route"
        subtitle="Looking for an online Bachelor of Business Management (BBM)? The Bachelor of Business Management is a 3-year business degree, and the online route to the same kind of qualification is the UGC-entitled Online BBA. Compare what BBM covers, how it differs from BBA, and which online programmes fit."
        specs={[
          "3 Years Duration",
          "Business Management Degree",
          "Online Equivalent: Online BBA",
          "UGC-Entitled Programmes",
          "10+2 Eligibility"
        ]}
        partnerLogos={[
          { name: "Sikkim Manipal University", logo: IMAGES.smuLogo, id: "smu", title: "Sikkim Manipal University (NAAC A+)" },
          { name: "Manipal University Jaipur", logo: IMAGES.mujLogo, id: "muj", title: "Manipal University Jaipur (NAAC A+)" },
          { name: "Amity University Online", logo: IMAGES.amityLogo, id: "amity", title: "Amity University Online" },
          { name: "LPU Online", logo: IMAGES.lpuLogo, id: "lpu", title: "LPU Online (NAAC A++)" },
          { name: "Arka Jain University", logo: IMAGES.arkaJainLogo, id: "arkajain", title: "Arka Jain University" }
        ]}
        partnersSubtitle="Transparent Academic Advisory • We could not verify a UGC-DEB entitled programme titled 'Bachelor of Business Management (BBM)' at our partner universities; the online route on offer is the UGC-entitled Online BBA."
        partnerNote="Trust Badges: UGC-DEB Entitled Online BBA | NAAC Accredited | Fees from ~₹90,000 | Merit-Based Admissions"
        formTitle="Get Counselling"
        formSubtitle="Our counsellor will confirm UGC-DEB approval, current fees, eligibility and the best-fit university for you."
        formButtonText="Get Details"
        defaultSpecialization="Bachelor of Business Management (BBM)"
        highlightsTitle="Key Highlights"
        highlightsSubtitle="Everything you need to know about the BBM course and its UGC-entitled online equivalent."
        highlights={[
          {
            title: "BBM Full Form",
            desc: "Bachelor of Business Management (BBM) stands for Bachelor of Business Management, a 3-year undergraduate degree"
          },
          {
            title: "Regional Terminology Difference",
            desc: "BBM is common among colleges in Karnataka and Kerala; BBA is the more common name nationally"
          },
          {
            title: "Functional Management Coverage",
            desc: "The Online BBA covers the same functional areas: marketing, finance, HR, operations and business strategy"
          },
          {
            title: "10+2 Eligibility",
            desc: "Eligibility is 10+2 in any stream (or 3-year diploma) at the online business programmes we reviewed"
          },
          {
            title: "Postgraduate MBA Pathway",
            desc: "Both degrees qualify you for MBA admissions, where any recognized bachelor's degree is accepted"
          },
          {
            title: "Affordable Online Fees",
            desc: "Fees for the Online BBA run from about Rs. 90,000 (SMU) to about Rs. 2 lakh (Amity)"
          },
          {
            title: "Flexible Learning Format",
            desc: "Live weekend classes, recorded video lectures, and AI-proctored online term examinations"
          },
          {
            title: "Free Academic Guidance",
            desc: "Free counselling to confirm whether a BBM-titled online programme is open or mapped to Online BBA"
          }
        ]}
        whyChooseTitle="What Is the BBM Course? Bachelor of Business Management (BBM) Full Form"
        whyChooseSubtitle="Bachelor of Business Management (BBM) course full form: Bachelor of Business Management."
        whyChoose={[
          {
            title: "3-Year Undergraduate Business Management Degree",
            desc: "Bachelor of Business Management (BBM) is a 3-year undergraduate degree that teaches how organisations are run: accounting, marketing, finance, HR, operations, business law and strategy."
          },
          {
            title: "Name Variation by Institution & Region",
            desc: "The name differs by institution. Many colleges, especially in Karnataka and Kerala, call the degree BBM, while most universities nationally call it BBA. The syllabus overlap is large, but each university sets its own."
          },
          {
            title: "Core Business Subject Coverage",
            desc: "Covers managerial accounting, consumer marketing, corporate finance, talent management, supply chain operations, and business ethics."
          },
          {
            title: "Practical Skill & Capstone Project",
            desc: "Includes real-world business case studies, communication modules, and a final year capstone project."
          },
          {
            title: "Direct Stepping Stone to Corporate Roles or MBA",
            desc: "Equips students with foundational management skills for entry-level corporate positions or subsequent MBA studies."
          }
        ]}
      />

      {/* ========================================================
          5. Is There an Online BBM? What Is Valid Online
         ======================================================== */}
      <section className="py-12 bg-white border-b border-gray-200 cv-auto">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-gray-50 via-white to-amber-50/30 rounded-2xl border border-gray-200 p-6 sm:p-9 shadow-xs">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-bold uppercase tracking-wider bg-amber-100 text-amber-900 px-3 py-1 rounded-full">
                Transparent Advisory &amp; Validity Guidance
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1B48] mb-3">
              Is There an Online BBM? What Is Valid Online
            </h2>
            <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-6">
              Many learners search for an online Bachelor of Business Management (BBM). We could not verify an Online BBM titled programme at our partner universities, so we do not want to promise one. If you need a UGC-DEB entitled online business degree, the <strong>Online BBA</strong> is the programme on offer, and it covers the same functional areas. Always verify the exact degree title on the UGC-DEB portal (deb.ugc.ac.in), because the title printed on your certificate matters for some recruitments.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 mb-6">
              <div className="p-4 rounded-xl bg-white border border-gray-200">
                <CheckCircle size={20} className="text-emerald-600 mb-2" />
                <h4 className="text-xs font-bold text-gray-900 mb-1">UGC-DEB Entitlement Requirement</h4>
                <p className="text-xs text-gray-600">A degree is valid online only if the university holds UGC-DEB entitlement for that exact programme and academic session.</p>
              </div>
              <div className="p-4 rounded-xl bg-white border border-gray-200">
                <GraduationCap size={20} className="text-[#0B1B48] mb-2" />
                <h4 className="text-xs font-bold text-gray-900 mb-1">MBA Admissions Acceptance</h4>
                <p className="text-xs text-gray-600">Bachelor of Business Management (BBM) and BBA are both accepted for MBA admission where any recognized bachelor&apos;s degree qualifies.</p>
              </div>
              <div className="p-4 rounded-xl bg-white border border-gray-200">
                <AlertCircle size={20} className="text-amber-600 mb-2" />
                <h4 className="text-xs font-bold text-gray-900 mb-1">Recruiter Equivalence Note</h4>
                <p className="text-xs text-gray-600">If a specific recruiter or exam names &apos;BBM&apos;, ask whether &apos;BBA&apos; is accepted as equivalent before you enrol.</p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-100 border border-slate-200 flex items-start gap-3">
              <Info size={18} className="text-slate-700 shrink-0 mt-0.5" />
              <p className="text-xs text-slate-800 leading-relaxed">
                <strong>Important Note:</strong> Verify the programme and session on the official UGC-DEB portal (deb.ugc.ac.in) before enrolling. Our admission counsellor will guide you through DEB-ID registration at enrolment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          6. BBM vs BBA Comparison Table Section
         ======================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-[#F26522] block mb-1">
                Degree Comparison
              </span>
              <h3 className="text-2xl font-extrabold text-[#1A1A1A] mb-2">
                BBM vs BBA: Understanding the Differences
              </h3>
              <p className="text-xs sm:text-sm text-gray-600">
                Compare BBM and BBA degree titles, focus areas, regional prevalence, and online availability side-by-side.
              </p>
            </div>
            <Link
              to="/online-bachelor-of-business-administration/"
              className="inline-flex items-center gap-2 self-start sm:self-auto bg-gray-900 hover:bg-[#F26522] text-white px-4 py-2.5 rounded-lg text-xs font-bold transition-colors shadow-xs"
            >
              <span>View Online BBA Hub Page</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="overflow-x-auto rounded-xl border border-gray-200 mb-4">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <th className="py-3.5 px-4 font-bold text-gray-900 w-1/5">Factor</th>
                  <th className="py-3.5 px-4 font-bold text-amber-900 bg-amber-50/50 w-1/4">BBM</th>
                  <th className="py-3.5 px-4 font-bold text-[#0B1B48] bg-blue-50/40 w-1/4">BBA</th>
                  <th className="py-3.5 px-4 font-bold text-[#F26522] bg-orange-50/40 w-3/10">Online BBA at Marvell Partners</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr>
                  <td className="py-3.5 px-4 font-bold text-gray-900 bg-gray-50/30">Full Name</td>
                  <td className="py-3.5 px-4 text-gray-800">Bachelor of Business Management</td>
                  <td className="py-3.5 px-4 text-gray-800">Bachelor of Business Administration</td>
                  <td className="py-3.5 px-4 text-gray-900 font-semibold">Bachelor of Business Administration</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-bold text-gray-900 bg-gray-50/30">Duration</td>
                  <td className="py-3.5 px-4 text-gray-800">3 years (6 semesters)</td>
                  <td className="py-3.5 px-4 text-gray-800">3 years (6 semesters)</td>
                  <td className="py-3.5 px-4 text-gray-800">3 years (6 semesters)</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-bold text-gray-900 bg-gray-50/30">Typical Focus</td>
                  <td className="py-3.5 px-4 text-gray-700">Functional management and organisational practice</td>
                  <td className="py-3.5 px-4 text-gray-700">Business administration and management fundamentals</td>
                  <td className="py-3.5 px-4 text-gray-700">Core management plus specializations such as marketing, finance, analytics</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-bold text-gray-900 bg-gray-50/30">Where Common</td>
                  <td className="py-3.5 px-4 text-gray-700">Colleges in Karnataka and Kerala, among others</td>
                  <td className="py-3.5 px-4 text-gray-700">Universities nationwide</td>
                  <td className="py-3.5 px-4 text-gray-700">MUJ, SMU, Amity, LPU, Arka Jain</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-bold text-gray-900 bg-gray-50/30">Online Availability</td>
                  <td className="py-3.5 px-4 text-gray-600 italic">Not verified at partners</td>
                  <td className="py-3.5 px-4 text-gray-800 font-semibold">Yes, UGC-entitled</td>
                  <td className="py-3.5 px-4 text-emerald-800 font-bold bg-emerald-50/50">Yes, UGC-entitled (Fees from ~Rs. 90,000)</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-xs text-gray-500">
            BBM titles and syllabi are set by each institution. The comparison above is general; confirm details for a specific university with our counselling team.
          </p>
        </div>
      </section>

      {/* ========================================================
          7. BBM Course Subjects & Online Specializations & 8. Careers & Salary
         ======================================================== */}
      <MarketingCurriculumSection
        onDownloadCurriculum={handleDownloadCurriculum}
        specializationName="Bachelor of Business Management (BBM)"
        careerTitle="BBM Course Salary and Job Opportunities"
        careerSubtitle="Indicative entry-level career pathways, example designations, and salary structures for business management graduates in India."
        careerRoles={[
          { path: "Business Development", role: "Business Development Executive", salary: "Rs. 3.5 - 5 LPA" },
          { path: "Marketing", role: "Marketing Executive", salary: "Rs. 3.5 - 5 LPA" },
          { path: "Human Resources", role: "HR Executive", salary: "Rs. 3.5 - 5 LPA" },
          { path: "Operations", role: "Operations Executive", salary: "Rs. 3.5 - 5 LPA" },
          { path: "Finance", role: "Financial Analyst (entry level)", salary: "Rs. 4 - 6 LPA" }
        ]}
        salaryDisclaimer="* Entry-level ranges are indicative, based on Payscale and AmbitionBox figures quoted by Online Manipal for BBA graduates, and are not specific to BBM. They vary by city and employer."
        curriculumTitle="Curriculum Overview: BBM & BBA Shared Subjects"
        curriculumSubtitle="Indicative of the syllabus shared by BBM and BBA programmes (each institution sets its own subject list):"
        semesterData={[
          {
            sem: 1,
            title: "Year 1 (Semesters 1 & 2): Business Management Fundamentals",
            subjects: [
              "Principles of Management",
              "Business Communication",
              "Organisational Behaviour",
              "Business Environment",
              "Marketing Management",
              "Financial Accounting",
              "Human Resource Management",
              "Computer Fundamentals"
            ]
          },
          {
            sem: 2,
            title: "Year 2 (Semesters 3 & 4): Functional Operations & Financial Systems",
            subjects: [
              "Human Resource Management",
              "Operations Management",
              "Business Law",
              "Financial Management",
              "Business Research Methods",
              "Managerial Economics",
              "Entrepreneurship and Innovation",
              "Indian Financial System"
            ]
          },
          {
            sem: 3,
            title: "Year 3 (Semesters 5 & 6): Strategy, Electives & Capstone Project",
            subjects: [
              "Strategic Management",
              "Supply Chain Management",
              "E-Commerce & Digital Business",
              "Management Information Systems (MIS)",
              "Specialization Elective Courses (Semesters 5 & 6)",
              "Industry Capstone Project"
            ]
          }
        ]}
        downloadTitle="Compare Our Online Business Management Programmes & Download Syllabus"
        downloadSubtitle="Download detailed semester-wise curriculum PDFs and compare UGC-entitled partner universities side by side."
        universities={[
          {
            name: "Sikkim Manipal University",
            specialization: "Online BBA Route (~₹90,000 Total)",
            logo: IMAGES.smuLogo,
            fallbackLogo: "/images/smu-logo.svg",
            image: IMAGES.smuBuilding,
            accreditation: "NAAC A+ | UGC-DEB Entitled",
            duration: "36 Months (6 Semesters)",
            emi: "From ₹2,500/mo",
            batch: getNextUpcomingMonday(),
            pdfSize: "Download Curriculum"
          },
          {
            name: "Manipal University Jaipur",
            specialization: "Online BBA Route (NAAC A+ • 7 Electives)",
            logo: IMAGES.mujLogo,
            fallbackLogo: "/images/muj_jaipur_logo.svg",
            image: IMAGES.mujBuilding,
            accreditation: "NAAC A+ | UGC-DEB Entitled",
            duration: "36 Months (6 Semesters)",
            emi: "From ₹4,000/mo",
            batch: getNextUpcomingMonday(),
            pdfSize: "Download Curriculum"
          },
          {
            name: "Amity University Online",
            specialization: "Online BBA Route (6 Specializations)",
            logo: IMAGES.amityLogo,
            fallbackLogo: "/images/amity-university-logo.svg",
            image: IMAGES.amityBuilding,
            accreditation: "NAAC A+ | UGC-DEB Entitled",
            duration: "36 Months (6 Semesters)",
            emi: "From ₹4,500/mo",
            batch: getNextUpcomingMonday(),
            pdfSize: "Download Curriculum"
          }
        ]}
      />

      {/* ========================================================
          Specialization Electives Grid (BBM Course Subjects & Online Specializations)
         ======================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 shadow-sm">
          <span className="text-xs font-bold uppercase tracking-wider text-[#F26522] block mb-1">
            Functional Domains
          </span>
          <h4 className="text-xl font-extrabold text-gray-900 mb-1">
            BBM Course Subjects &amp; Online Specializations
          </h4>
          <p className="text-xs text-gray-600 mb-6">
            These specializations are offered in the Online BBA at our partner universities (availability differs by university):
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/50 hover:border-[#F26522] transition-all">
              <h5 className="text-sm font-bold text-gray-900 mb-1">Marketing &amp; Digital Marketing</h5>
              <p className="text-xs text-gray-600 leading-relaxed">Brand building, consumer behavior, digital advertising, SEO, and social media analytics.</p>
            </div>
            <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/50 hover:border-[#F26522] transition-all">
              <h5 className="text-sm font-bold text-gray-900 mb-1">Finance &amp; Accounting</h5>
              <p className="text-xs text-gray-600 leading-relaxed">Managerial accounting, corporate finance, financial markets, and investment analysis.</p>
            </div>
            <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/50 hover:border-[#F26522] transition-all">
              <h5 className="text-sm font-bold text-gray-900 mb-1">Human Resource Management</h5>
              <p className="text-xs text-gray-600 leading-relaxed">Talent management, organizational behavior, performance appraisal, and industrial relations.</p>
            </div>
            <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/50 hover:border-[#F26522] transition-all">
              <h5 className="text-sm font-bold text-gray-900 mb-1">Data Analytics &amp; Business Analytics</h5>
              <p className="text-xs text-gray-600 leading-relaxed">Data visualization, Excel/SQL analytics dashboards, and decision modeling for business.</p>
            </div>
            <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/50 hover:border-[#F26522] transition-all">
              <h5 className="text-sm font-bold text-gray-900 mb-1">Retail &amp; E-Commerce</h5>
              <p className="text-xs text-gray-600 leading-relaxed">Retail operations, e-commerce platforms, merchandising, and customer relationship management.</p>
            </div>
            <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/50 hover:border-[#F26522] transition-all">
              <h5 className="text-sm font-bold text-gray-900 mb-1">Entrepreneurship Management</h5>
              <p className="text-xs text-gray-600 leading-relaxed">Business plan formulation, venture capital, innovation management, and startup operations.</p>
            </div>
          </div>

          {/* Internal Linking Block */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <span className="text-xs font-bold uppercase tracking-wider text-[#F26522] block mb-1">
              Explore Partner Hubs &amp; Progression
            </span>
            <h4 className="text-lg font-extrabold text-gray-900 mb-1">
              Dedicated Category Hubs &amp; Online MBA Pathways
            </h4>
            <p className="text-xs text-gray-600 mb-4">
              Explore related business degree pages and postgraduate MBA progression routes:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              <Link
                to="/online-bachelor-of-business-administration/"
                className="p-3.5 rounded-xl border border-gray-200 hover:border-[#F26522] hover:bg-orange-50/30 transition-all flex flex-col justify-between"
              >
                <div>
                  <h5 className="text-xs font-bold text-gray-900 mb-0.5">Online BBA Hub Page</h5>
                  <p className="text-[11px] text-gray-600 leading-relaxed mb-2">Complete comparison of UGC-entitled Online BBA programmes from ₹90,000.</p>
                </div>
                <span className="text-[11px] font-bold text-[#F26522] inline-flex items-center gap-1">Explore Online BBA →</span>
              </Link>

              <Link
                to="/manipal-university-jaipur/online-bachelor-of-business-administration/"
                className="p-3.5 rounded-xl border border-gray-200 hover:border-[#F26522] hover:bg-orange-50/30 transition-all flex flex-col justify-between"
              >
                <div>
                  <h5 className="text-xs font-bold text-gray-900 mb-0.5">MUJ Online BBA Page</h5>
                  <p className="text-[11px] text-gray-600 leading-relaxed mb-2">NAAC A+ accredited with 7 specialization electives &amp; Coursera.</p>
                </div>
                <span className="text-[11px] font-bold text-[#F26522] inline-flex items-center gap-1">MUJ BBA Page →</span>
              </Link>

              <Link
                to="/online-mba/"
                className="p-3.5 rounded-xl border border-emerald-200 bg-emerald-50/40 hover:border-emerald-800 transition-all flex flex-col justify-between"
              >
                <div>
                  <h5 className="text-xs font-bold text-emerald-900 mb-0.5">Online MBA Hub (Postgraduate)</h5>
                  <p className="text-[11px] text-gray-600 leading-relaxed mb-2">Direct postgraduate MBA progression after BBM or BBA.</p>
                </div>
                <span className="text-[11px] font-bold text-emerald-800 inline-flex items-center gap-1">Explore Online MBA →</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          9. Faculty, Who Should Choose, Learning Experience, Placement Support, Hiring Companies
         ======================================================== */}
      <MarketingFacultyTestimonials
        showVideoTestimonials={false}
        hiringPartnersList={HIRING_PARTNERS}
        whoShouldChooseItems={[
          "Students who searched for 'Bachelor of Business Management (BBM) course' and want the online business degree route",
          "Class 12 graduates comparing BBM and BBA before choosing their undergraduate path",
          "Working learners who want a UGC-entitled business bachelor's without quitting their job",
          "Future MBA applicants seeking a solid business and managerial foundation",
          "Anyone whose recruiter or exam names BBM specifically and needs to check equivalence"
        ]}
        learningExperienceItems={[
          "Live interactive classes conducted by experienced management faculty plus recorded sessions",
          "Online learning platform with e-resources, assignments and structured assessments",
          "Online proctored examinations taken safely from home",
          "Project work in the final year to build practical problem-solving experience",
          "Faculty and academic mentor support for doubts throughout the programme"
        ]}
        facultyTitle="Learn From Experienced Business Management Faculty & Leaders"
        facultySubtitle="Guidance from corporate managers, marketing consultants, financial analysts, and experienced management academicians."
        placementTitle="Placement & Career Support"
        placementSubtitle="Placement assistance (not a guaranteed job) comes with the Online BBA programmes at our partner universities:"
        placementPillars={[
          {
            title: "Placement Assistance & Guidance",
            desc: "Skill assessment, mock interviews, AI placement portal, and job fairs (Online Manipal)."
          },
          {
            title: "Resume & Communication Modules",
            desc: "Professional resume building and corporate communication coaching."
          },
          {
            title: "Counselling for Degree Equivalence",
            desc: "Counselling to match your career goal and recruiter requirements to the right degree title."
          },
          {
            title: "Direct Pathway into Online MBA",
            desc: "A clear next step into an Online MBA at the same universities."
          }
        ]}
        hiringTitle="Top Hiring Companies"
        hiringSubtitle="Organisations that commonly hire business management graduates in India include:"
        hiringCompanies={[
          "Accenture",
          "TCS",
          "Infosys",
          "Wipro",
          "HDFC Bank",
          "Amazon",
          "Deloitte",
          "Cognizant"
        ]}
        hiringDisclaimer="Illustrative list from industry sources, not a confirmed placement partner list."
      />

      {/* ========================================================
          10. Admission, Fees, FAQs, Final CTA
         ======================================================== */}
      <MarketingComparisonFaq
        admissionEligibility={{
          title: "10+2 from a recognised board in any stream or a 10+3 Diploma",
          description: "Eligibility: 10+2 from a recognised board in any stream or a 10+3 diploma at the Online BBA programmes we reviewed. BBM-titled programmes at other institutions set their own criteria."
        }}
        admissionSteps={[
          {
            step: '01',
            title: 'Compare fees and specializations with our counsellor',
            subtitle: 'Step 1',
            description: 'Evaluate university options, degree titles, and EMI plans with our counsellors.',
            icon: Building2,
            badge: 'Step 1'
          },
          {
            step: '02',
            title: 'Fill in the online application',
            subtitle: 'Step 2',
            description: 'Submit your basic contact details and academic background online.',
            icon: GraduationCap,
            badge: 'Step 2'
          },
          {
            step: '03',
            title: 'Upload documents & complete your DEB-ID',
            subtitle: 'Step 3',
            description: 'Upload ID proof, Class 10 and 12 marksheets, and complete DEB-ID at deb.ugc.ac.in.',
            icon: FileText,
            badge: 'Step 3'
          },
          {
            step: '04',
            title: 'University reviews your application',
            subtitle: 'Step 4',
            description: 'University verifies eligibility credentials and marksheets.',
            icon: UploadCloud,
            badge: 'Step 4'
          },
          {
            step: '05',
            title: 'Pay fee online & receive enrolment details',
            subtitle: 'Step 5',
            description: 'Pay semester fee or opt for no-cost monthly EMI to receive LMS credentials.',
            icon: CreditCard,
            badge: 'Step 5'
          }
        ]}
        feeHighlights={[
          {
            title: "Online BBA Route at SMU: ~Rs. 90,000 Total",
            tag: "Lowest Fee • From ~₹2,500/mo",
            description: "Rs. 15,000 per semester with easy monthly EMI options",
            icon: CreditCard
          },
          {
            title: "Online BBA Route at MUJ: Rs. 1,44,000 Total",
            tag: "NAAC A+ • From ~₹4,000/mo",
            description: "Rs. 24,000 per semester with zero-cost monthly EMI",
            icon: Sparkles
          },
          {
            title: "Amity, LPU and Arka Jain: ~Rs. 1.17 to 2.0 Lakh",
            tag: "Multiple Options",
            description: "Indicative fees across partner universities; see the Online BBA page",
            icon: ShieldCheck
          },
          {
            title: "Transparent Fee Structure",
            tag: "No Hidden Costs",
            description: "Transparent semester installment plans with up to 10% discount on full payment",
            icon: Star
          }
        ]}
        comparisonTitle="BBM vs BBA vs Online Business Degree"
        comparisonSubtitle="Understanding the delivery models and degree titles:"
        comparisonColumns={{
          col1: "Factor",
          col2: "BBM Course",
          col3: "BBA Course",
          col4: "Online BBA Route (Partner Universities)"
        }}
        comparisonRows={[
          {
            factor: "Full Form",
            thisSpec: "Bachelor of Business Management",
            alt: "Bachelor of Business Administration",
            alt2: "Bachelor of Business Administration"
          },
          {
            factor: "Common Regions",
            thisSpec: "Colleges in Karnataka and Kerala, among others",
            alt: "Universities nationwide",
            alt2: "MUJ, SMU, Amity, LPU, Arka Jain"
          },
          {
            factor: "Delivery & Format",
            thisSpec: "On-campus classroom lectures",
            alt: "On-campus classroom lectures",
            alt2: "Live weekend online classes, recorded lectures, proctored exams"
          }
        ]}
        faqsData={faqsData}
        ctaTitle="Find the Right Online Business Degree"
        ctaSubtitle="Get details about:"
        ctaChecklist={[
          "Eligibility",
          "Fees and EMI",
          "Specializations and Curriculum",
          "Career Opportunities",
          "How to Apply Online",
          "UGC-DEB Validity Confirmation"
        ]}
        ctaFormTitle="Get Counselling"
        ctaFormSubtitle="Our counsellor will confirm UGC-DEB approval, current fees, eligibility and the best-fit university for you."
        ctaButtonText="Get Details"
        ctaMicrocopy="Our counsellor will confirm UGC-DEB approval, current fees, eligibility and the best-fit university for you."
        thankYouMessage="Thank you. Your details have been received. An admission counsellor will contact you within 24 hours with UGC-DEB validity confirmation, fee plans and next steps."
        whatsappUrl={whatsappUrl}
        universityOptions={[
          "Sikkim Manipal University (Lowest Fee ~₹90k)",
          "Manipal University Jaipur (NAAC A+)",
          "Amity University Online",
          "LPU Online BBA",
          "Arka Jain University",
          "Help Me Decide"
        ]}
        specializationOptions={[
          "Marketing & Digital Marketing",
          "HR Management",
          "Finance & Accounting",
          "Data Analytics",
          "General / Unsure"
        ]}
        defaultSpecialization="Bachelor of Business Management (BBM)"
      />

      {/* ========================================================
          11. Statutory / Independent Counselling Disclaimer
         ======================================================== */}
      <section className="bg-gray-50 border-t border-gray-200 py-6 mb-16 md:mb-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs text-gray-500 leading-relaxed max-w-4xl mx-auto">
            Marvell Education is a higher education services and admission guidance company. We provide independent counselling support for select university programmes and are not an official university website. University names and trademarks belong to their owners.
          </p>
        </div>
      </section>

      {/* ========================================================
          12. Mobile Sticky CTA Footer
         ======================================================== */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-2 z-40 flex items-center gap-2 shadow-[0_-4px_16px_rgba(0,0,0,0.08)]">
        <button
          onClick={() => {
            trackConversion('form_submit', { form_trigger: 'mobile_sticky_apply', course: 'Bachelor of Business Management (BBM)' });
            handleOpenLeadModal('mobile_sticky_apply');
          }}
          className="flex-1 bg-[#F26522] hover:bg-[#D4551A] text-white py-2.5 px-2 rounded-lg font-bold text-xs flex items-center justify-center gap-1 shadow-sm cursor-pointer"
        >
          <span>Get Details</span>
        </button>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackConversion('whatsapp_click', { course: 'Bachelor of Business Management (BBM)' })}
          className="flex-1 bg-[#25D366] text-white py-2.5 px-2 rounded-lg font-bold text-xs text-center flex items-center justify-center gap-1 shadow-sm cursor-pointer"
        >
          <MessageSquare size={14} /> WhatsApp Us
        </a>
        <a
          href="tel:+919986893013"
          onClick={() => trackConversion('call_click', { course: 'Bachelor of Business Management (BBM)' })}
          className="flex-1 bg-gray-800 text-white py-2.5 px-2 rounded-lg font-bold text-xs text-center flex items-center justify-center gap-1 shadow-sm font-sans cursor-pointer"
        >
          <Phone size={14} /> Call Now
        </a>
      </div>
    </div>
  );
}

// 10 Detailed FAQs data array
const faqsData = [
  {
    q: "Q1. What is the BBM course full form?",
    a: "BBM stands for Bachelor of Business Management, a 3-year undergraduate degree in business and management."
  },
  {
    q: "Q2. What is BBM course?",
    a: "It is a 3-year degree that teaches how organisations are run: accounting, marketing, finance, HR, operations, business law and strategy."
  },
  {
    q: "Q3. What are the BBM course details?",
    a: "Duration is 3 years (6 semesters) after 10+2. Titles and syllabi vary by institution. See the comparison table for BBM against BBA."
  },
  {
    q: "Q4. What are the BBM course subjects?",
    a: "Typically principles of management, accounting, marketing, finance, HR, operations, business law, entrepreneurship and strategy."
  },
  {
    q: "Q5. What is the BBM course fee?",
    a: "It varies widely by college. The Online BBA at our partners runs from about Rs. 90,000 to about Rs. 2 lakh."
  },
  {
    q: "Q6. What is the BBM course salary?",
    a: "Entry-level business roles commonly pay about Rs. 3.5 to 5 LPA, depending on role, city and employer."
  },
  {
    q: "Q7. What are the BBM course job opportunities?",
    a: "Business development, marketing, HR, operations and entry-level finance roles, plus a path to an MBA."
  },
  {
    q: "Q8. What is the BBM course duration?",
    a: "3 years, or 6 semesters."
  },
  {
    q: "Q9. Which are the BBM course colleges, and is there an online BBM?",
    a: "BBM colleges are common in Karnataka and Kerala. We could not verify a UGC-DEB entitled programme titled 'Online BBM' at our partners; the online equivalent on offer is the Online BBA."
  },
  {
    q: "Q10. Is BBM the same as BBA, and what is the bachelor of business management route online?",
    a: "They are comparable 3-year business degrees; the title differs by institution. The bachelor of business management route online at our partners is the UGC-entitled Online BBA."
  }
];
