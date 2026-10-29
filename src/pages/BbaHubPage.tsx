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
  Briefcase,
  Target,
  ShoppingBag,
  Globe,
  DollarSign
} from 'lucide-react';
import { IMAGES, HIRING_PARTNERS } from '../data/images';
import { getNextUpcomingMonday } from '../data/universityEmiConfig';

export function BbaHubPage() {
  const { openModal, isOpen } = useModal();
  const [hasTriggeredExitIntent, setHasTriggeredExitIntent] = useState(false);

  // SEO Title & Description, Canonical URL, OpenGraph, Keywords + JSON-LD Schema
  useEffect(() => {
    const prevTitle = document.title;
    const metaTitle = "Online Bachelor of Business Administration (BBA) | UGC-Entitled | Marvell";
    document.title = metaTitle;

    const newDesc = "Compare UGC-entitled Online Bachelor of Business Administration (BBA) programmes from Manipal, Sikkim Manipal, Amity, LPU and Arka Jain. Check fees from Rs. 90,000, eligibility and apply online.";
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

    const keywordsContent = "online bba | online bba course | online bba degree | online bba program | online bba course fees | online bba course low fees | online bba admission | online bba fees | online bba degree is valid or not | online bba in marketing | online bba in digital marketing | online bba data analytics | online bba syllabus | online bba classes | best online bba colleges in india | best online bba university in india | online bba distance learning | manipal online bba | smu online bba | amity online bba | lpu online bba";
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
      canonicalLink.setAttribute('href', 'https://marvelleducation.com/online-bachelor-of-business-administration/');
    } else {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      canonicalLink.setAttribute('href', 'https://marvelleducation.com/online-bachelor-of-business-administration/');
      document.head.appendChild(canonicalLink);
    }

    const courseSchema = {
      "@context": "https://schema.org",
      "@type": "Course",
      "name": "Online Bachelor of Business Administration (BBA) Course",
      "description": "3-Year UGC-DEB entitled Online Bachelor of Business Administration (BBA) with specializations in Marketing, HR, Finance, Data Analytics, and Digital Marketing.",
      "keywords": keywordsContent,
      "provider": [
        {
          "@type": "CollegeOrUniversity",
          "name": "Manipal University Jaipur",
          "sameAs": "https://jaipur.manipal.edu"
        },
        {
          "@type": "CollegeOrUniversity",
          "name": "Sikkim Manipal University",
          "sameAs": "https://smu.edu.in"
        },
        {
          "@type": "CollegeOrUniversity",
          "name": "Amity University Online",
          "sameAs": "https://amityonline.com"
        },
        {
          "@type": "CollegeOrUniversity",
          "name": "LPU Online",
          "sameAs": "https://lpuonline.com"
        },
        {
          "@type": "CollegeOrUniversity",
          "name": "Arka Jain University",
          "sameAs": "https://arkajainuniversity.ac.in"
        }
      ],
      "offers": [
        {
          "@type": "Offer",
          "category": "Tuition",
          "price": "90000",
          "priceCurrency": "INR",
          "description": "Sikkim Manipal University Online BBA"
        },
        {
          "@type": "Offer",
          "category": "Tuition",
          "price": "144000",
          "priceCurrency": "INR",
          "description": "Manipal University Jaipur Online BBA"
        }
      ],
      "educationalCredentialAwarded": "Bachelor of Business Administration",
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
    scriptCourse.id = 'course-schema-bba-hub';
    scriptCourse.text = JSON.stringify(courseSchema);
    document.head.appendChild(scriptCourse);

    const scriptFaq = document.createElement('script');
    scriptFaq.type = 'application/ld+json';
    scriptFaq.id = 'faq-schema-bba-hub';
    scriptFaq.text = JSON.stringify(faqSchema);
    document.head.appendChild(scriptFaq);

    return () => {
      document.title = prevTitle;
      if (metaDesc && prevDesc) metaDesc.setAttribute('content', prevDesc);
      const cScript = document.getElementById('course-schema-bba-hub');
      if (cScript) cScript.remove();
      const fScript = document.getElementById('faq-schema-bba-hub');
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
          form_trigger: 'bba_overview_exit_intent',
          course_name: 'Online BBA',
          course_degree: 'Bachelor of Business Administration',
          title: 'Still comparing online BBA options?',
          subtitle: 'Get a free side-by-side fee, specialization, and university comparison from our counsellor.',
          submitButtonText: 'Get Free Guidance',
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
      course_name: 'Online BBA',
      course_degree: 'Bachelor of Business Administration',
      university: universityName,
      page_url: window.location.href,
      title: 'Get Bachelor of Business Administration (BBA) Details',
      subtitle: 'Our admission counsellor will confirm UGC-DEB approval, monthly EMI plans, eligibility and the right university for you.',
      submitButtonText: 'Get Details'
    });
  };

  const handleDownloadCurriculum = (universityName: string) => {
    openModal({
      form_trigger: `download_curriculum_${universityName.toLowerCase().replace(/\s+/g, '_')}`,
      course_name: 'Online BBA',
      course_degree: 'Bachelor of Business Administration',
      university: universityName,
      page_url: window.location.href,
      title: `Download ${universityName} BBA Syllabus`,
      subtitle: 'Fill in your details below to receive the detailed semester-wise curriculum PDF.',
      submitButtonText: 'Download Syllabus PDF'
    });
  };

  const whatsappUrl = getWhatsAppURL('Hi, I want to know more about your Online BBA degree options, fees, and specializations.');

  return (
    <div className="bg-white min-h-screen">
      {/* ========================================================
          1. Hero Section & 2. Trust Bar & 3. Key Highlights & 4. What is Online BBA
         ======================================================== */}
      <MarketingHero
        onOpenLeadModal={handleOpenLeadModal}
        title="Online Bachelor of Business Administration (BBA) Course:"
        highlightText="UGC-Entitled Online BBA Degree from Rs. 90,000, With Live Weekend Classes"
        subtitle="Start a management career straight after Class 12, or finish the graduation you left behind, with a UGC-DEB entitled Online Bachelor of Business Administration (BBA) from Manipal University Jaipur, Sikkim Manipal, Amity, LPU or Arka Jain. Compare fees side by side, pick a specialization and apply online."
        specs={[
          "UGC-DEB Entitled",
          "3 Years | 6 Semesters",
          "100% Online Delivery",
          "Fees from About Rs. 90,000",
          "No-Cost EMI Available*"
        ]}
        partnerLogos={[
          { name: "Manipal University Jaipur", logo: IMAGES.mujLogo, id: "muj", title: "Manipal University Jaipur (NAAC A+)" },
          { name: "Sikkim Manipal University", logo: IMAGES.smuLogo, id: "smu", title: "Sikkim Manipal University (NAAC A+)" },
          { name: "Amity University Online", logo: IMAGES.amityLogo, id: "amity", title: "Amity University Online" },
          { name: "LPU Online", logo: IMAGES.lpuLogo, id: "lpu", title: "LPU Online (NAAC A++)" },
          { name: "Arka Jain University", logo: IMAGES.arkaJainLogo, id: "arkajain", title: "Arka Jain University" }
        ]}
        partnersSubtitle="Compare NAAC-Accredited Online BBA Programmes • Live Weekend Classes (6-8 hrs/wk) • Merit-Based Admission • Up to 10% Discount on Full Fee Payment"
        partnerNote="Trust Badges: UGC-DEB Entitled | NAAC Accredited | Merit-Based Admissions (No Entrance Exam) | Dedicated Placement Assistance"
        formTitle="Get Bachelor of Business Administration (BBA) Details"
        formSubtitle="Our counsellor will confirm UGC-DEB approval, current fees, eligibility and the best-fit university for you."
        formButtonText="Get Details"
        defaultSpecialization="Online BBA"
        highlightsTitle="Key Highlights"
        highlightsSubtitle="Everything you need to master management, accounting, marketing, HR, finance, and business analytics."
        highlights={[
          {
            title: "3-Year UGC-Entitled Online Degree",
            desc: "3-year, 6-semester UGC-entitled Online BBA after 10+2 or 3-year diploma, legally equivalent to regular on-campus BBA"
          },
          {
            title: "Fees from ~₹90,000",
            desc: "Fees range from about Rs. 90,000 (SMU) to Rs. 1.65 to 2.0 lakh (Amity), letting you match the programme to your budget"
          },
          {
            title: "10 In-Demand Specializations",
            desc: "Marketing, HR, Finance, Data Analytics, Digital Marketing, Retail, Entrepreneurship, FinTech, Operations, Banking & Insurance"
          },
          {
            title: "Flexible Payment & No-Cost EMI",
            desc: "Semester, annual & full-payment options, plus no-cost EMI from about Rs. 2,500 to Rs. 4,000 a month at MUJ & SMU"
          },
          {
            title: "Live Weekend Classes with Recordings",
            desc: "Live weekend classes (MUJ: 6-8 live hours/week on Sat & Sun) with 24/7 recorded lecture archives"
          },
          {
            title: "Full-Fee Discounts & Scholarships",
            desc: "10% discount on full-fee payment at MUJ & SMU, plus scholarships for defence, alumni, Sikkim & North-East candidates"
          },
          {
            title: "Placement Assistance & Job Fairs",
            desc: "Skill assessment, mock interviews, AI placement portal, and job fairs via Online Manipal"
          },
          {
            title: "Direct Pathway to Online MBA",
            desc: "Establishes a strong business foundation with a direct route to an Online MBA afterwards at the same universities"
          }
        ]}
        whyChooseTitle="What Is an Online Bachelor of Business Administration (BBA) Course?"
        whyChooseSubtitle="A Bachelor of Business Administration (BBA) is a 3-year undergraduate degree covering accounting, marketing, finance, HR, operations and business strategy."
        whyChoose={[
          {
            title: "Complete Online Delivery Without Relocating",
            desc: "An Online Bachelor of Business Administration (BBA) delivers the same syllabus through live and recorded classes on a digital learning platform, with online proctored exams, letting you study around a job, family, or gap year."
          },
          {
            title: "Live Faculty Interaction & Weekend Flexibility",
            desc: "Features structured live weekend lectures coupled with recorded archives, providing the rigour of classroom learning with total scheduling flexibility."
          },
          {
            title: "Practical Business Case Studies",
            desc: "Apply management principles, financial accounting models, marketing strategies, and market research through real-world business case studies."
          },
          {
            title: "Final Year Capstone Project",
            desc: "Execute an industry capstone project in your final semester to create a strong portfolio piece for job interviews."
          },
          {
            title: "Affordable Management Foundation",
            desc: "Start your management education at a fraction of on-campus costs with flexible semester installments and zero-interest EMI."
          }
        ]}
      />

      {/* ========================================================
          5. Is Online BBA Valid in India? (UGC-DEB Approval)
         ======================================================== */}
      <section className="py-12 bg-white border-b border-gray-200 cv-auto">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-gray-50 via-white to-emerald-50/30 rounded-2xl border border-gray-200 p-6 sm:p-9 shadow-xs">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full">
                Legal Recognition &amp; Validity
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1B48] mb-3">
              Is an Online Bachelor of Business Administration (BBA) Degree Valid in India?
            </h2>
            <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-6">
              Yes. An Online BBA is <strong>fully valid in India</strong> when the university holds valid UGC-DEB entitlement for that programme and academic session. Every university on this page—<strong>Manipal University Jaipur, Sikkim Manipal University, Amity University Online, LPU Online, and Arka Jain University</strong>—states UGC entitlement for its Online BBA:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-6">
              {[
                "Carries the same legal validity and recognition as a regular on-campus BBA degree",
                "Valid for private-sector management, sales, marketing, HR, finance, and MNC jobs",
                "Valid for government and PSU job applications that accept a UGC-entitled bachelor's degree",
                "Valid for MBA, PGDM, and other postgraduate admissions where any bachelor's degree qualifies",
                "Mandatory DEB-ID registration completed at enrolment ensures official UGC record creation"
              ].map((pt, i) => (
                <div key={i} className="flex items-start gap-2.5 p-3 rounded-xl bg-white border border-gray-200">
                  <CheckCircle size={18} className="text-emerald-600 shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm text-gray-800 font-medium leading-relaxed">{pt}</span>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-3">
              <Info size={18} className="text-amber-700 shrink-0 mt-0.5" />
              <p className="text-xs text-amber-900 leading-relaxed">
                <strong>Advisory:</strong> Entitlement is reviewed each session, so verify the programme and session on the official UGC-DEB portal (deb.ugc.ac.in) before enrolling. Universities require a DEB-ID at enrolment, which our counsellor will guide you through.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          6. Career Opportunities (Salary Table) & 7. Curriculum & 8. Download Curriculum Cards
         ======================================================== */}
      <MarketingCurriculumSection
        onDownloadCurriculum={handleDownloadCurriculum}
        specializationName="Online BBA"
        careerTitle="Careers After an Online BBA: Is Online BBA Worth It?"
        careerSubtitle="Explore career pathways, example designations, and indicative entry-level annual salary structures for BBA graduates in India."
        careerRoles={[
          { path: "Business Development", role: "Business Development Executive", salary: "Rs. 3.5 - 5 LPA" },
          { path: "Marketing & Digital", role: "Marketing or Digital Marketing Executive", salary: "Rs. 3.5 - 5 LPA" },
          { path: "Finance & Accounting", role: "Financial Analyst (entry level)", salary: "Rs. 4 - 6 LPA" },
          { path: "Human Resources", role: "HR Executive", salary: "Rs. 3.5 - 5 LPA" },
          { path: "Operations & Supply", role: "Operations or Supply Chain Coordinator", salary: "Rs. 3.5 - 5 LPA" },
          { path: "Management Trainee", role: "Management Trainee", salary: "Rs. 3.5 - 5 LPA" }
        ]}
        salaryDisclaimer="* Entry-level ranges are indicative, based on published figures quoted by Online Manipal (~Rs. 3.5 to 5 LPA for most roles). They vary by city, employer and specialization and are not a promise of outcome."
        curriculumTitle="Semester-Wise Curriculum Overview"
        curriculumSubtitle="6-semester structure designed by management experts (indicative, compiled from published MUJ syllabus):"
        semesterData={[
          {
            sem: 1,
            title: "Semester 1: Management Foundations & Communication",
            subjects: [
              "Principles of Management",
              "Business Communication",
              "Organisational Behaviour",
              "Business Environment",
              "Computer Fundamentals & Applications"
            ]
          },
          {
            sem: 2,
            title: "Semester 2: Marketing & Accounting Essentials",
            subjects: [
              "Marketing Management",
              "Financial Accounting",
              "Human Resource Management",
              "Business Statistics & Quantitative Techniques",
              "Business Economics"
            ]
          },
          {
            sem: 3,
            title: "Semester 3: Business Law & Financial Systems",
            subjects: [
              "Business Law & Corporate Regulations",
              "Operations Management",
              "Business Research Methods",
              "Indian Financial System",
              "Managerial Economics"
            ]
          },
          {
            sem: 4,
            title: "Semester 4: Financial Management & Innovation",
            subjects: [
              "Financial Management",
              "Entrepreneurship and Innovation",
              "Management Information Systems (MIS)",
              "Cost & Management Accounting",
              "Business Ethics & Corporate Governance"
            ]
          },
          {
            sem: 5,
            title: "Semester 5: Strategy & Specialization Elective I",
            subjects: [
              "Strategic Management",
              "Supply Chain Management",
              "Specialization Elective Course I (Sem 5)",
              "International Business Basics",
              "Project Formulation & Evaluation"
            ]
          },
          {
            sem: 6,
            title: "Semester 6: E-Commerce & Final Capstone Project",
            subjects: [
              "E-Commerce & Digital Business",
              "Specialization Elective Course II (Sem 6)",
              "Industry Capstone Project",
              "Comprehensive Business Viva-Voce"
            ]
          }
        ]}
        downloadTitle="Compare Our Online BBA Universities & Download Curriculum"
        downloadSubtitle="Download detailed semester-wise curriculum PDFs and compare partner universities side by side."
        universities={[
          {
            name: "Sikkim Manipal University",
            specialization: "Online BBA (Lowest Fee ~₹90k)",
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
            specialization: "Online BBA (NAAC A+ • 7 Electives)",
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
            specialization: "Online BBA (Data Analytics & General)",
            logo: IMAGES.amityLogo,
            fallbackLogo: "/images/amity-university-logo.svg",
            image: IMAGES.amityBuilding,
            accreditation: "NAAC A+ | UGC-DEB Entitled",
            duration: "36 Months (6 Semesters)",
            emi: "From ₹4,500/mo",
            batch: getNextUpcomingMonday(),
            pdfSize: "Download Curriculum"
          },
          {
            name: "LPU Online",
            specialization: "Online BBA (NAAC A++)",
            logo: IMAGES.lpuLogo,
            fallbackLogo: "/images/lpu-logo.svg",
            image: IMAGES.lpuBuilding,
            accreditation: "NAAC A++ | UGC-DEB Entitled",
            duration: "36 Months (6 Semesters)",
            emi: "From ₹3,400/mo",
            batch: getNextUpcomingMonday(),
            pdfSize: "Download Curriculum"
          },
          {
            name: "Arka Jain University",
            specialization: "Online BBA (~₹1.17 Lakh)",
            logo: IMAGES.arkaJainLogo,
            fallbackLogo: "/images/arka-jain-logo.webp",
            image: IMAGES.arkaJainBuilding,
            accreditation: "UGC-DEB Entitled",
            duration: "36 Months (6 Semesters)",
            emi: "From ₹3,250/mo",
            batch: getNextUpcomingMonday(),
            pdfSize: "Download Curriculum"
          }
        ]}
      />

      {/* ========================================================
          8. Compare Our Partner Universities (Dedicated Table Card)
         ======================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-[#F26522] block mb-1">
                University Comparison
              </span>
              <h3 className="text-2xl font-extrabold text-[#1A1A1A] mb-2">
                Compare Our Partner Universities for Online BBA
              </h3>
              <p className="text-xs sm:text-sm text-gray-600">
                Detailed side-by-side comparison across fee structures, accreditation, and specialization electives.
              </p>
            </div>
            <Link
              to="/courses"
              className="inline-flex items-center gap-2 self-start sm:self-auto bg-gray-900 hover:bg-[#F26522] text-white px-4 py-2.5 rounded-lg text-xs font-bold transition-colors shadow-xs"
            >
              <span>Explore All Courses</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="overflow-x-auto rounded-xl border border-gray-200 mb-6">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <th className="py-3.5 px-4 font-bold text-gray-900 w-1/5">Factor</th>
                  <th className="py-3.5 px-4 font-bold text-[#F26522] bg-orange-50/40">Sikkim Manipal University (SMU)</th>
                  <th className="py-3.5 px-4 font-bold text-[#0B1B48] bg-blue-50/40">Manipal University Jaipur (MUJ)</th>
                  <th className="py-3.5 px-4 font-bold text-slate-800 bg-slate-100/50">Amity / LPU / Arka Jain</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr>
                  <td className="py-3.5 px-4 font-bold text-gray-900 bg-gray-50/30">Accreditation</td>
                  <td className="py-3.5 px-4 text-gray-800">
                    <span className="inline-block px-2 py-0.5 rounded-sm bg-orange-100 text-[#F26522] font-bold text-xs mr-1">
                      NAAC A+
                    </span>
                    UGC-DEB Entitled
                  </td>
                  <td className="py-3.5 px-4 text-gray-800">
                    <span className="inline-block px-2 py-0.5 rounded-sm bg-orange-100 text-[#F26522] font-bold text-xs mr-1">
                      NAAC A+
                    </span>
                    UGC-DEB Entitled
                  </td>
                  <td className="py-3.5 px-4 text-gray-800">
                    NAAC A+ (Amity), NAAC A++ (LPU), UGC-DEB Entitled
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-bold text-gray-900 bg-gray-50/30">Indicative Fee &amp; EMI</td>
                  <td className="py-3.5 px-4 text-gray-900">
                    <strong>₹90,000 (₹81,000 full pay)</strong> <br />
                    <span className="text-xs text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded inline-block mt-0.5">₹15,000 / sem • EMI from ₹2,500/mo</span>
                  </td>
                  <td className="py-3.5 px-4 text-gray-900">
                    <strong>₹1,44,000 (₹1,29,600 full pay)</strong> <br />
                    <span className="text-xs text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded inline-block mt-0.5">₹24,000 / sem • EMI from ₹4,000/mo</span>
                  </td>
                  <td className="py-3.5 px-4 text-gray-900">
                    <strong>₹1.17L to ₹2.0 Lakh</strong> <br />
                    <span className="text-xs text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded inline-block mt-0.5">₹20,400 to ₹33,200 / sem</span>
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-bold text-gray-900 bg-gray-50/30">Specializations</td>
                  <td className="py-3.5 px-4 text-gray-700 leading-relaxed">
                    Business Analytics &amp; FinTech, Operations &amp; Supply Chain, Banking &amp; Insurance
                  </td>
                  <td className="py-3.5 px-4 text-gray-700 leading-relaxed">
                    7 electives: HRM, Entrepreneurship, Marketing, Finance, Data Analytics, Retail, Digital Marketing
                  </td>
                  <td className="py-3.5 px-4 text-gray-700 leading-relaxed">
                    General, Data Analytics, Travel &amp; Tourism, International Business
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-bold text-gray-900 bg-gray-50/30">Best Suited For</td>
                  <td className="py-3.5 px-4 text-gray-700">
                    Lowest fee UGC-entitled option within the Manipal Group network (~₹15k/sem)
                  </td>
                  <td className="py-3.5 px-4 text-gray-700">
                    Learners wanting 7 electives, 6-8 hrs/wk live weekend classes, and Coursera access
                  </td>
                  <td className="py-3.5 px-4 text-gray-700">
                    Learners prioritizing specific university brand preferences or grants
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-bold text-gray-900 bg-gray-50/30">Action</td>
                  <td className="py-3.5 px-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        onClick={() => handleOpenLeadModal('compare_table_smu', 'Sikkim Manipal University')}
                        className="inline-flex items-center gap-1.5 bg-[#F26522] hover:bg-[#D4551A] text-white px-3.5 py-2 rounded-lg font-bold text-xs transition-colors cursor-pointer"
                      >
                        <span>Enquire SMU</span>
                        <ArrowRight size={13} />
                      </button>
                      <Link
                        to="/sikkim-manipal-university/online-bachelor-of-business-administration/"
                        className="text-xs font-semibold text-[#F26522] hover:underline whitespace-nowrap"
                      >
                        SMU BBA Page →
                      </Link>
                    </div>
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        onClick={() => handleOpenLeadModal('compare_table_muj', 'Manipal University Jaipur')}
                        className="inline-flex items-center gap-1.5 bg-[#0B1B48] hover:bg-[#F26522] text-white px-3.5 py-2 rounded-lg font-bold text-xs transition-colors cursor-pointer"
                      >
                        <span>Enquire MUJ</span>
                        <ArrowRight size={13} />
                      </button>
                      <Link
                        to="/manipal-university-jaipur/online-bachelor-of-business-administration/"
                        className="text-xs font-semibold text-[#0B1B48] hover:underline whitespace-nowrap"
                      >
                        MUJ BBA Page →
                      </Link>
                    </div>
                  </td>
                  <td className="py-3.5 px-4">
                    <button
                      onClick={() => handleOpenLeadModal('compare_table_partners', 'Partner Universities')}
                      className="inline-flex items-center gap-1.5 bg-gray-800 hover:bg-[#F26522] text-white px-3.5 py-2 rounded-lg font-bold text-xs transition-colors cursor-pointer"
                    >
                      <span>Compare Fees</span>
                      <ArrowRight size={13} />
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-xs text-gray-500 mb-4">
            Fees come from Online Manipal&apos;s official BBA pages (MUJ, SMU) and from Careers360 / marketplace listings for Amity, LPU and Arka Jain. GLA University Online is not listed as an Online BBA could not be verified there.
          </p>

          {/* Specializations Available Direct Navigation */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <span className="text-xs font-bold uppercase tracking-wider text-[#F26522] block mb-1">
              Choose Your Specialization Track
            </span>
            <h4 className="text-lg font-extrabold text-gray-900 mb-1">
              Online BBA Specializations &amp; Electives
            </h4>
            <p className="text-xs text-gray-600 mb-4">
              Explore specialized domain electives offered across partner universities:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              <div className="p-4 rounded-xl border border-gray-200 hover:border-[#F26522] hover:bg-orange-50/30 transition-all flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1.5 text-[#F26522]">
                    <Target size={18} />
                    <h5 className="text-sm font-bold text-gray-900">Marketing &amp; Digital Marketing</h5>
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed mb-3">
                    Brand management, SEO, social media, campaign analytics, and consumer behavior.
                  </p>
                </div>
                <button
                  onClick={() => handleOpenLeadModal('spec_marketing', 'Marketing Track')}
                  className="text-xs font-bold text-[#F26522] inline-flex items-center gap-1 cursor-pointer"
                >
                  Get Elective Details →
                </button>
              </div>

              <div className="p-4 rounded-xl border border-gray-200 hover:border-[#F26522] hover:bg-orange-50/30 transition-all flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1.5 text-[#F26522]">
                    <PieChart size={18} />
                    <h5 className="text-sm font-bold text-gray-900">Finance &amp; Accounting</h5>
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed mb-3">
                    Corporate finance, financial modeling, management accounting, and investment basics.
                  </p>
                </div>
                <button
                  onClick={() => handleOpenLeadModal('spec_finance', 'Finance Track')}
                  className="text-xs font-bold text-[#F26522] inline-flex items-center gap-1 cursor-pointer"
                >
                  Get Elective Details →
                </button>
              </div>

              <div className="p-4 rounded-xl border border-gray-200 hover:border-[#F26522] hover:bg-orange-50/30 transition-all flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1.5 text-[#F26522]">
                    <Users size={18} />
                    <h5 className="text-sm font-bold text-gray-900">Human Resource Management</h5>
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed mb-3">
                    Talent acquisition, organizational development, performance management, and HR law.
                  </p>
                </div>
                <button
                  onClick={() => handleOpenLeadModal('spec_hr', 'HR Track')}
                  className="text-xs font-bold text-[#F26522] inline-flex items-center gap-1 cursor-pointer"
                >
                  Get Elective Details →
                </button>
              </div>

              <div className="p-4 rounded-xl border border-gray-200 hover:border-[#F26522] hover:bg-orange-50/30 transition-all flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1.5 text-[#F26522]">
                    <TrendingUp size={18} />
                    <h5 className="text-sm font-bold text-gray-900">Data Analytics &amp; FinTech</h5>
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed mb-3">
                    Business analytics, Excel/SQL dashboards, data visualization, and financial tech models.
                  </p>
                </div>
                <button
                  onClick={() => handleOpenLeadModal('spec_data', 'Data Analytics Track')}
                  className="text-xs font-bold text-[#F26522] inline-flex items-center gap-1 cursor-pointer"
                >
                  Get Elective Details →
                </button>
              </div>
            </div>

            {/* University Level BBA Pages & Progression Internal Links (Appendix A: Note 11) */}
            <div className="mt-8 pt-6 border-t border-gray-200">
              <span className="text-xs font-bold uppercase tracking-wider text-[#F26522] block mb-1">
                Explore Partner Universities, UG Hubs &amp; Progression
              </span>
              <h4 className="text-lg font-extrabold text-gray-900 mb-1">
                Dedicated University BBA Pages, UG Hubs &amp; Postgraduate Pathways
              </h4>
              <p className="text-xs text-gray-600 mb-4">
                Explore dedicated university-level BBA pages, other undergraduate hub pages, or postgraduate progression routes:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                <Link
                  to="/manipal-university-jaipur/online-bachelor-of-business-administration/"
                  className="p-3.5 rounded-xl border border-gray-200 hover:border-[#F26522] hover:bg-orange-50/30 transition-all flex flex-col justify-between"
                >
                  <div>
                    <h5 className="text-xs font-bold text-gray-900 mb-0.5">Manipal University Jaipur BBA</h5>
                    <p className="text-[11px] text-gray-600 leading-relaxed mb-2">NAAC A+ accredited, 7 electives, Coursera included.</p>
                  </div>
                  <span className="text-[11px] font-bold text-[#F26522] inline-flex items-center gap-1">MUJ BBA Page →</span>
                </Link>

                <Link
                  to="/sikkim-manipal-university/online-bachelor-of-business-administration/"
                  className="p-3.5 rounded-xl border border-gray-200 hover:border-[#F26522] hover:bg-orange-50/30 transition-all flex flex-col justify-between"
                >
                  <div>
                    <h5 className="text-xs font-bold text-gray-900 mb-0.5">Sikkim Manipal University BBA</h5>
                    <p className="text-[11px] text-gray-600 leading-relaxed mb-2">Lowest fee option at ₹15,000/sem (₹90k total).</p>
                  </div>
                  <span className="text-[11px] font-bold text-[#F26522] inline-flex items-center gap-1">SMU BBA Page →</span>
                </Link>

                <Link
                  to="/online-bachelor-of-computer-applications/"
                  className="p-3.5 rounded-xl border border-gray-200 hover:border-[#F26522] hover:bg-orange-50/30 transition-all flex flex-col justify-between"
                >
                  <div>
                    <h5 className="text-xs font-bold text-gray-900 mb-0.5">Online BCA Hub (Undergraduate)</h5>
                    <p className="text-[11px] text-gray-600 leading-relaxed mb-2">UGC-entitled Online BCA with Cloud, Data &amp; Security tracks.</p>
                  </div>
                  <span className="text-[11px] font-bold text-[#F26522] inline-flex items-center gap-1">Explore Online BCA →</span>
                </Link>

                <Link
                  to="/online-mba/"
                  className="p-3.5 rounded-xl border border-emerald-200 bg-emerald-50/40 hover:border-emerald-800 transition-all flex flex-col justify-between"
                >
                  <div>
                    <h5 className="text-xs font-bold text-emerald-900 mb-0.5">Online MBA Hub (Postgraduate)</h5>
                    <p className="text-[11px] text-gray-600 leading-relaxed mb-2">Direct postgraduate MBA progression after BBA.</p>
                  </div>
                  <span className="text-[11px] font-bold text-emerald-800 inline-flex items-center gap-1">Explore Online MBA →</span>
                </Link>

                <Link
                  to="/online-mca/"
                  className="p-3.5 rounded-xl border border-blue-200 bg-blue-50/40 hover:border-[#0B1B48] transition-all flex flex-col justify-between"
                >
                  <div>
                    <h5 className="text-xs font-bold text-[#0B1B48] mb-0.5">Online MCA Hub (Postgraduate)</h5>
                    <p className="text-[11px] text-gray-600 leading-relaxed mb-2">2-Year postgraduate MCA for technical leadership.</p>
                  </div>
                  <span className="text-[11px] font-bold text-[#0B1B48] inline-flex items-center gap-1">Explore Online MCA →</span>
                </Link>
              </div>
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
          "Class 12 graduates who want a business degree without a campus move",
          "Working learners who left college early and want a UGC-entitled bachelor's",
          "Candidates comparing fees across universities before committing",
          "Future MBA applicants who want a strong management foundation",
          "Family business owners who want formal management and financial training"
        ]}
        learningExperienceItems={[
          "Live interactive classes plus recorded video sessions available 24/7",
          "Online learning platform with e-resources, case studies, assignments and assessments",
          "AI-proctored online term examinations taken safely from home",
          "Capstone project in the final year to build an impressive portfolio piece",
          "Dedicated faculty and academic mentor support for doubts throughout"
        ]}
        facultyTitle="Learn From Experienced Management Faculty & Industry Leaders"
        facultySubtitle="Guidance from corporate managers, marketing consultants, financial analysts, and experienced management academicians."
        placementTitle="Placement & Career Support"
        placementSubtitle="End-to-end guidance connecting your management competencies with leading corporate recruiters:"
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
            title: "Industry Interaction Sessions",
            desc: "Interactive webinars with corporate leaders and business executives."
          },
          {
            title: "Direct Pathway into Online MBA",
            desc: "A clear next step into an Online MBA at the same universities."
          }
        ]}
        hiringTitle="Top Corporate Recruiters"
        hiringSubtitle="Organisations that commonly hire BBA graduates in India include:"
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
        hiringDisclaimer="Illustrative list from industry sources, not a confirmed placement partner list; verify current recruiter tie-ups with each university's placement cell."
      />

      {/* ========================================================
          10. Admission, Fees, Online vs Distance vs Correspondence Comparison, FAQs, Final CTA
         ======================================================== */}
      <MarketingComparisonFaq
        admissionEligibility={{
          title: "10+2 from a recognised board in any stream, or a 3-Year Diploma",
          description: "Eligibility: 10+2 from a recognised board in any stream, or a 10+3 diploma. MUJ and SMU list this as the base requirement; some universities ask for a minimum percentage. Work experience is not required."
        }}
        admissionSteps={[
          {
            step: '01',
            title: 'Compare fees and specializations with our counsellor',
            subtitle: 'Step 1',
            description: 'Evaluate university fee structures, EMI plans, and electives with our counselling team.',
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
            title: "Sikkim Manipal (SMU): ~Rs. 90,000 Total",
            tag: "Lowest Fee • From ~₹2,500/mo",
            description: "Rs. 15,000/sem (Rs. 81,000 if paid in full with 10% discount) plus easy monthly EMI",
            icon: CreditCard
          },
          {
            title: "Manipal Jaipur (MUJ): ~Rs. 1,44,000 Total",
            tag: "NAAC A+ • From ~₹4,000/mo",
            description: "Rs. 24,000/sem (Rs. 1,29,600 if paid in full with 10% discount) plus zero-cost EMI",
            icon: Sparkles
          },
          {
            title: "Zero-Cost Monthly EMI Options",
            tag: "Flexible Financing",
            description: "No-cost EMI from about Rs. 2,500 to Rs. 4,000 a month at MUJ and SMU",
            icon: ShieldCheck
          },
          {
            title: "Scholarships Available",
            tag: "Up to 20% Discount",
            description: "Scholarships for defence personnel, differently-abled learners, alumni, and Sikkim & North-East candidates",
            icon: Star
          }
        ]}
        comparisonTitle="Online vs Distance vs Correspondence BBA"
        comparisonSubtitle="These terms are often used interchangeably in search, but they describe different delivery models:"
        comparisonColumns={{
          col1: "Factor",
          col2: "Online BBA (Our Partner Universities)",
          col3: "Traditional Distance BBA",
          col4: "Correspondence / Open University BBA"
        }}
        comparisonRows={[
          {
            factor: "Delivery",
            thisSpec: "Live online weekend classes, recorded lectures, LMS access, proctored online exams",
            alt: "Printed study material by post, occasional contact classes",
            alt2: "Study material only, minimal or no live interaction"
          },
          {
            factor: "Recognition",
            thisSpec: "UGC-DEB entitled, equivalent to on-campus BBA degree",
            alt: "UGC-DEB entitled where approved, but format varies",
            alt2: "Varies; open university formats are UGC-recognised but offer limited support"
          },
          {
            factor: "Best Suited For",
            thisSpec: "Working learners & students wanting structured, interactive business education with placement support",
            alt: "Learners who prefer self-study with minimal interaction",
            alt2: "Learners prioritizing lowest cost over academic structure or career support"
          }
        ]}
        faqsData={faqsData}
        ctaTitle="Apply for Your Online Bachelor of Business Administration (BBA) Today"
        ctaSubtitle="Get details about:"
        ctaChecklist={[
          "Eligibility",
          "Fees and EMI",
          "Specializations and Curriculum",
          "Career Opportunities",
          "How to Apply Online",
          "UGC-DEB Validity Confirmation"
        ]}
        ctaFormTitle="Get Bachelor of Business Administration (BBA) Details"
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
          "Arka Jain University (~₹1.17 Lakh)",
          "Help Me Decide"
        ]}
        specializationOptions={[
          "Marketing & Digital Marketing",
          "HR Management",
          "Finance & Accounting",
          "Data Analytics",
          "General / Unsure"
        ]}
        defaultSpecialization="Online BBA"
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
            trackConversion('form_submit', { form_trigger: 'mobile_sticky_apply', course: 'Online BBA' });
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
          onClick={() => trackConversion('whatsapp_click', { course: 'Online BBA' })}
          className="flex-1 bg-[#25D366] text-white py-2.5 px-2 rounded-lg font-bold text-xs text-center flex items-center justify-center gap-1 shadow-sm cursor-pointer"
        >
          <MessageSquare size={14} /> WhatsApp Us
        </a>
        <a
          href="tel:+919986893013"
          onClick={() => trackConversion('call_click', { course: 'Online BBA' })}
          className="flex-1 bg-gray-800 text-white py-2.5 px-2 rounded-lg font-bold text-xs text-center flex items-center justify-center gap-1 shadow-sm font-sans cursor-pointer"
        >
          <Phone size={14} /> Call Now
        </a>
      </div>
    </div>
  );
}

// 11 Detailed FAQs data array
const faqsData = [
  {
    q: "Q1. What is the online BBA course fee?",
    a: "Online BBA course fees run from about Rs. 90,000 at Sikkim Manipal to about Rs. 1.65 to 2.0 lakh at Amity for the full 3 years. Manipal University Jaipur is Rs. 1,44,000. See the comparison table."
  },
  {
    q: "Q2. Is an online BBA degree valid in India?",
    a: "Yes, when the university holds UGC-DEB entitlement for that programme and session. Verify on the UGC-DEB portal before enrolling."
  },
  {
    q: "Q3. Is online BBA worth it?",
    a: "It can be if the university is UGC-entitled, the fee fits your budget and you use the specialization and project to build skills. Entry-level roles commonly pay about Rs. 3.5 to 5 LPA, and the degree opens the way to an online MBA."
  },
  {
    q: "Q4. What is the cheapest online BBA degree in India?",
    a: "Among our partners, Sikkim Manipal University is the lowest fee at about Rs. 90,000 in total, followed by Arka Jain at about Rs. 1.17 lakh. Fees change each session, so confirm before you apply."
  },
  {
    q: "Q5. Is there an online BBA course with low fees?",
    a: "Yes. Low-fee options are Sikkim Manipal (Rs. 15,000 per semester) and Arka Jain, with no-cost EMI from about Rs. 2,500 a month at SMU."
  },
  {
    q: "Q6. How do I get online BBA admission?",
    a: "Fill in the online application, upload your documents, complete your DEB-ID, and pay the fee. Admission is merit-based at the universities reviewed, with no entrance exam."
  },
  {
    q: "Q7. What is the eligibility for an online BBA course?",
    a: "10+2 in any stream or a 3-year diploma. Some universities set a minimum percentage."
  },
  {
    q: "Q8. Is there an online BBA in marketing or digital marketing?",
    a: "Yes. Manipal University Jaipur offers Marketing and Digital Marketing electives in its online BBA."
  },
  {
    q: "Q9. Is there an online BBA with data analytics?",
    a: "Yes. Manipal University Jaipur offers Data Analytics and Sikkim Manipal offers Business Analytics and FinTech. Amity lists a Data Analytics BBA at a higher fee."
  },
  {
    q: "Q10. Which online BBA course is best for me?",
    a: "It depends on budget and specialization. Our counsellor compares universities on fee, accreditation and electives."
  },
  {
    q: "Q11. What is the difference between BBA and BBM?",
    a: "Both are 3-year business management degrees; the name differs by university."
  }
];
