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
  Server,
  Database,
  Shield,
  Code2,
  Cpu,
  Laptop
} from 'lucide-react';
import { IMAGES, MCA_HIRING_PARTNERS } from '../data/images';
import { getNextUpcomingMonday } from '../data/universityEmiConfig';

export function Bca() {
  const { openModal, isOpen } = useModal();
  const [hasTriggeredExitIntent, setHasTriggeredExitIntent] = useState(false);

  // SEO Title & Description, Canonical URL, OpenGraph, Keywords + JSON-LD Schema (Appendix A)
  useEffect(() => {
    const prevTitle = document.title;
    const metaTitle = "Online Bachelor of Computer Applications (BCA) | UGC-Entitled | Marvell";
    document.title = metaTitle;

    const newDesc = "Compare UGC-entitled Online Bachelor of Computer Applications (BCA) programmes from Manipal, Amity, LPU and more. Check fees, eligibility and apply online.";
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

    const keywordsContent = "online bca | online bca course | online bca degree | online bca program | online bca course fees | online bca course low fees | online bca admission | online bca fees | online bca degree is valid or not | online bca cyber security | online bca in data science | online bca in data science and analytics | online bca cloud computing | online bca syllabus | online bca classes | online bca courses | online bca degree in india | online bca course in india | best online bca colleges in india | best online bca university in india | online bca colleges | best online bca | online bca course in bangalore";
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
      canonicalLink.setAttribute('href', 'https://marvelleducation.com/online-bachelor-of-computer-applications/');
    } else {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      canonicalLink.setAttribute('href', 'https://marvelleducation.com/online-bachelor-of-computer-applications/');
      document.head.appendChild(canonicalLink);
    }

    const courseSchema = {
      "@context": "https://schema.org",
      "@type": "Course",
      "name": "Online Bachelor of Computer Applications (BCA) Course",
      "description": "3-Year UGC-DEB entitled Online Bachelor of Computer Applications (BCA) with tracks in Cloud Computing, Data Science & Cybersecurity. Offered by NAAC accredited partner universities.",
      "keywords": keywordsContent,
      "provider": [
        {
          "@type": "CollegeOrUniversity",
          "name": "Manipal University Jaipur",
          "sameAs": "https://jaipur.manipal.edu"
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
          "name": "GLA University Online",
          "sameAs": "https://gla.ac.in"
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
          "price": "78500",
          "priceCurrency": "INR",
          "description": "Arka Jain University Online BCA"
        },
        {
          "@type": "Offer",
          "category": "Tuition",
          "price": "99500",
          "priceCurrency": "INR",
          "description": "GLA University Online BCA"
        },
        {
          "@type": "Offer",
          "category": "Tuition",
          "price": "135000",
          "priceCurrency": "INR",
          "description": "Manipal University Jaipur Online BCA"
        }
      ],
      "educationalCredentialAwarded": "Bachelor of Computer Applications",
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
    scriptCourse.id = 'course-schema-bca-hub';
    scriptCourse.text = JSON.stringify(courseSchema);
    document.head.appendChild(scriptCourse);

    const scriptFaq = document.createElement('script');
    scriptFaq.type = 'application/ld+json';
    scriptFaq.id = 'faq-schema-bca-hub';
    scriptFaq.text = JSON.stringify(faqSchema);
    document.head.appendChild(scriptFaq);

    return () => {
      document.title = prevTitle;
      if (metaDesc && prevDesc) metaDesc.setAttribute('content', prevDesc);
      const cScript = document.getElementById('course-schema-bca-hub');
      if (cScript) cScript.remove();
      const fScript = document.getElementById('faq-schema-bca-hub');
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
          form_trigger: 'bca_overview_exit_intent',
          course_name: 'Online BCA',
          course_degree: 'Bachelor of Computer Applications',
          title: 'Still comparing online BCA options?',
          subtitle: 'Get a free side-by-side fee, track, and university breakdown from our counsellor.',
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
      course_name: 'Online BCA',
      course_degree: 'Bachelor of Computer Applications',
      university: universityName,
      page_url: window.location.href,
      title: 'Get Programme Details',
      subtitle: 'Our admission counsellor will confirm UGC-DEB approval, monthly EMI plans, eligibility and the right university for you.',
      submitButtonText: 'Get Programme Details'
    });
  };

  const handleDownloadCurriculum = (universityName: string) => {
    openModal({
      form_trigger: `download_curriculum_${universityName.toLowerCase().replace(/\s+/g, '_')}`,
      course_name: 'Online BCA',
      course_degree: 'Bachelor of Computer Applications',
      university: universityName,
      page_url: window.location.href,
      title: `Download ${universityName} BCA Syllabus`,
      subtitle: 'Fill in your details below to receive the detailed semester-wise curriculum PDF.',
      submitButtonText: 'Download Syllabus PDF'
    });
  };

  const whatsappUrl = getWhatsAppURL('Hi, I want to know more about your Online BCA degree options, fees, and specializations.');

  return (
    <div className="bg-white min-h-screen">
      {/* ========================================================
          1. Hero Section & 2. Trust Bar & 3. Key Highlights & 4. What is Online BCA
         ======================================================== */}
      <MarketingHero
        onOpenLeadModal={handleOpenLeadModal}
        title="Online Bachelor of Computer Applications (BCA) Course:"
        highlightText="UGC-Entitled Online BCA Degree with Cloud, Data & Cybersecurity Tracks"
        subtitle="Build a software or IT career with a UGC-DEB entitled Online Bachelor of Computer Applications (BCA) from Manipal University Jaipur, Amity University Online, LPU Online, GLA University Online or Arka Jain University. Study live and recorded, choose a specialization in cloud, data or security, and compare fees before you apply."
        specs={[
          "UGC-DEB Entitled",
          "3 Years | 6 Semesters",
          "100% Online Delivery",
          "Fees from ~₹78,500",
          "Easy EMI Available*"
        ]}
        partnerLogos={[
          { name: "Manipal University Jaipur", logo: IMAGES.mujLogo, id: "muj", title: "Manipal University Jaipur (NAAC A+)" },
          { name: "Amity University Online", logo: IMAGES.amityLogo, id: "amity", title: "Amity University Online" },
          { name: "LPU Online", logo: IMAGES.lpuLogo, id: "lpu", title: "LPU Online" },
          { name: "GLA University Online", logo: IMAGES.glaLogo, id: "gla", title: "GLA University Online" },
          { name: "Arka Jain University", logo: IMAGES.arkaJainLogo, id: "arkajain", title: "Arka Jain University" }
        ]}
        partnersSubtitle="Compare NAAC-Accredited Online BCA Programmes • Top Tier IT Curriculum • Coursera Access & Virtual Coding Labs • Merit & Defense Scholarships Available"
        partnerNote="Trust Badges: UGC-DEB Entitled | NAAC Accredited | Merit-Based Admissions (No Entrance Exam) | Dedicated Placement Assistance"
        formTitle="Get Programme Details"
        formSubtitle="Get BCA Details: Our admission counsellor will confirm UGC-DEB approval, monthly EMI plans, eligibility and the right university for you."
        formButtonText="Get Programme Details"
        defaultSpecialization="Online BCA"
        highlightsTitle="Key Highlights"
        highlightsSubtitle="Everything you need to master computing, programming, cloud, cybersecurity, and data science."
        highlights={[
          {
            title: "3-Year UGC-Entitled Online Degree",
            desc: "3-year, UGC-DEB entitled Online BCA, legally equivalent to a regular on-campus BCA, not a correspondence-only degree"
          },
          {
            title: "5 Top University Options",
            desc: "Compare Manipal University Jaipur (NAAC A+), Amity, LPU, GLA, and Arka Jain based on your budget and track goals"
          },
          {
            title: "In-Demand Specialization Tracks",
            desc: "Specialize in Cloud Computing, Data Science & Analytics, Cybersecurity, Software Engineering, and AI"
          },
          {
            title: "100% Online Application",
            desc: "100% online application process; apply, upload documents and pay fees without visiting a campus"
          },
          {
            title: "Live Interactive & Recorded Sessions",
            desc: "Live interactive classes plus recorded sessions, so working professionals and students never miss a lecture"
          },
          {
            title: "Placement Assistance",
            desc: "Dedicated placement assistance and access to recruiter networks across top IT employers like TCS, Wipro, Infosys"
          },
          {
            title: "Budget Fees & Zero-Cost EMI",
            desc: "Transparent, flexible fee options starting from ~₹78,500 (Arka Jain) up to ~₹2.25L with easy monthly zero-interest EMI"
          },
          {
            title: "Direct Pathway to Online MCA",
            desc: "Recognised by UGC and fulfills prerequisite degree requirements for direct admission into Online MCA or MBA"
          }
        ]}
        whyChooseTitle="What Is an Online Bachelor of Computer Applications (BCA) Course?"
        whyChooseSubtitle="A Bachelor of Computer Applications (BCA) is a 3-year undergraduate degree in programming, databases, networking, web development and software engineering."
        whyChoose={[
          {
            title: "Complete Online Delivery Without Relocating",
            desc: "An Online BCA delivers the same curriculum through live virtual classes, recorded lectures and a digital learning platform instead of physical classroom attendance, letting students and working professionals in any location complete the degree without relocating."
          },
          {
            title: "Live Faculty Interaction & Practical Coding Labs",
            desc: "Unlike a purely self-study 'distance' or 'correspondence' course, a well-delivered online BCA includes live faculty interaction, structured assessments, virtual coding labs and placement support, while still fitting around your personal schedule."
          },
          {
            title: "Hands-on Programming Practice",
            desc: "Practice software development, C, C++, Python, Java, SQL, and Web frameworks in cloud-hosted browser environments with step-by-step guidance."
          },
          {
            title: "Industry-Aligned Capstone Projects",
            desc: "Build real-world software applications in your chosen domain—Cloud, Data Analytics, Cybersecurity or Full Stack—for an impactful portfolio."
          },
          {
            title: "Balanced Schedule for Working Learners",
            desc: "Weekend and evening live classes coupled with 24/7 recorded lecture archives ensure you can upgrade your qualifications while working."
          }
        ]}
      />

      {/* ========================================================
          5. Is Online BCA Valid? (UGC-DEB Approval Explained)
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
              Is an Online Bachelor of Computer Applications (BCA) Degree Valid or Not?
            </h2>
            <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-6">
              Yes, an Online BCA is <strong>100% valid in India and internationally</strong> when awarded by a university holding valid UGC-DEB entitlement for the specific academic session. All 5 of our partner universities—<strong>Manipal University Jaipur, Amity University Online, LPU Online, GLA University Online, and Arka Jain University</strong>—hold official UGC entitlement for their online bachelor&apos;s programmes:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-6">
              {[
                "Carries the same legal validity and recognition as a regular, on-campus BCA degree",
                "Is valid for private-sector IT, software engineering, cloud, data science, and MNC hiring",
                "Is valid for government and PSU job applications that require a recognized Bachelor's degree",
                "Is valid for direct admission into Online MCA, regular MCA, M.Sc IT, or MBA programmes",
                "Fully complies with UGC Distance Education Bureau (UGC-DEB) and AICTE norms"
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
                <strong>Advisory:</strong> Always verify a university&apos;s current UGC-DEB entitlement status on the official UGC-DEB website (deb.ugc.ac.in) before enrolling anywhere, and complete your mandatory DEB-ID registration at enrolment.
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
        specializationName="Online BCA"
        careerTitle="Careers After an Online BCA: Job Roles & Salary Outlook"
        careerSubtitle="Explore career pathways, example designations, and indicative annual salary structures for BCA graduates in India."
        careerRoles={[
          { path: "Software Development", role: "Software Developer / Engineer", salary: "Rs. 3.5 - 8.5 LPA" },
          { path: "Web & Full Stack", role: "Full Stack Web Developer", salary: "Rs. 3.0 - 7.5 LPA" },
          { path: "Data & Analytics", role: "Data / Business Analyst Trainee", salary: "Rs. 3.5 - 7.0 LPA" },
          { path: "Cloud Infrastructure", role: "Cloud Practitioner / DevOps Trainee", salary: "Rs. 3.8 - 8.0 LPA" },
          { path: "Cybersecurity", role: "Cybersecurity Associate", salary: "Rs. 3.5 - 7.8 LPA" },
          { path: "Database & Systems", role: "System / Database Administrator", salary: "Rs. 3.2 - 6.5 LPA" }
        ]}
        salaryDisclaimer="* Salary ranges are indicative, compiled from published industry salary benchmarking sources for BCA graduates in India, and vary by specialization, employer and city."
        curriculumTitle="Semester-Wise Curriculum Overview"
        curriculumSubtitle="6-semester structure designed by industry CS experts (indicative; exact subjects vary by university and chosen specialization):"
        semesterData={[
          {
            sem: 1,
            title: "Semester 1: Information Technology & C Programming Basics",
            subjects: [
              "Fundamentals of Information Technology",
              "Programming in C Language & Practical Lab",
              "Mathematics for Computer Applications",
              "Digital Logic & Computer Organization",
              "Professional Communication & English"
            ]
          },
          {
            sem: 2,
            title: "Semester 2: Data Structures & Web Fundamentals",
            subjects: [
              "Data Structures and Algorithms & Lab",
              "Object Oriented Programming using C++ / Java",
              "Operating System Concepts & Shell Scripting",
              "Web Technologies (HTML5, CSS3, JavaScript)",
              "Environmental Science & Ethics"
            ]
          },
          {
            sem: 3,
            title: "Semester 3: Database Systems & Python Programming",
            subjects: [
              "Database Management Systems (DBMS) & SQL Lab",
              "Computer Networks & Communication Protocols",
              "Python Programming for Data & Web Applications",
              "Software Engineering & Agile Methodologies",
              "Discrete Mathematics & Graph Theory"
            ]
          },
          {
            sem: 4,
            title: "Semester 4: Java Development & Track Elective I",
            subjects: [
              "Java Enterprise Development / Modern Web Stack",
              "System Analysis and Design",
              "Specialization Elective I (Cloud / Data / Security / Web)",
              "Mobile Application Development Basics",
              "Minor Coding Mini-Project & Lab"
            ]
          },
          {
            sem: 5,
            title: "Semester 5: Cloud Architecture & Track Elective II",
            subjects: [
              "Cloud Computing Architecture & Virtualization",
              "Information & Cyber Security Fundamentals",
              "Specialization Elective II & Advanced Lab",
              "Web Frameworks (React / Node.js Basics)",
              "Seminar & Technical Presentation"
            ]
          },
          {
            sem: 6,
            title: "Semester 6: Track Elective III & Major Capstone Project",
            subjects: [
              "Enterprise Resource Planning (ERP)",
              "Specialization Elective III",
              "Major Industry Capstone Software Project & Code Viva",
              "Comprehensive Course Viva-Voce"
            ]
          }
        ]}
        downloadTitle="Compare Our Online BCA Universities & Download Curriculum"
        downloadSubtitle="Download detailed semester-wise curriculum PDFs and compare partner universities side by side."
        universities={[
          {
            name: "Manipal University Jaipur",
            specialization: "Online BCA (NAAC A+)",
            logo: IMAGES.mujLogo,
            fallbackLogo: "/images/muj_jaipur_logo.svg",
            image: IMAGES.mujBuilding,
            accreditation: "NAAC A+ | UGC-DEB Entitled",
            duration: "36 Months (6 Semesters)",
            emi: "From ₹3,750/mo",
            batch: getNextUpcomingMonday(),
            pdfSize: "Download Curriculum"
          },
          {
            name: "Amity University Online",
            specialization: "Online BCA (6 Tracks)",
            logo: IMAGES.amityLogo,
            fallbackLogo: "/images/amity-university-logo.svg",
            image: IMAGES.amityBuilding,
            accreditation: "NAAC A+ | UGC-DEB Entitled",
            duration: "36 Months (6 Semesters)",
            emi: "From ₹4,160/mo",
            batch: getNextUpcomingMonday(),
            pdfSize: "Download Curriculum"
          },
          {
            name: "LPU Online",
            specialization: "Online BCA (Skill Certified)",
            logo: IMAGES.lpuLogo,
            fallbackLogo: "/images/lpu-logo.svg",
            image: IMAGES.lpuBuilding,
            accreditation: "NAAC A++ | UGC-DEB Entitled",
            duration: "36 Months (6 Semesters)",
            emi: "From ₹3,690/mo",
            batch: getNextUpcomingMonday(),
            pdfSize: "Download Curriculum"
          },
          {
            name: "GLA University Online",
            specialization: "Online BCA (Affordable ~₹99.5k)",
            logo: IMAGES.glaLogo,
            fallbackLogo: "/images/gla-online-logo.svg",
            image: IMAGES.mujBuilding,
            accreditation: "NAAC A+ | UGC-DEB Entitled",
            duration: "36 Months (6 Semesters)",
            emi: "From ₹2,760/mo",
            batch: getNextUpcomingMonday(),
            pdfSize: "Download Curriculum"
          },
          {
            name: "Arka Jain University",
            specialization: "Online BCA (Budget ~₹78.5k)",
            logo: IMAGES.arkaJainLogo,
            fallbackLogo: "/images/arka-jain-logo.webp",
            image: IMAGES.arkaJainBuilding,
            accreditation: "UGC-DEB Entitled",
            duration: "36 Months (6 Semesters)",
            emi: "From ₹2,180/mo",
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
                Compare Our Partner Universities for Online BCA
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
                  <th className="py-3.5 px-4 font-bold text-[#0B1B48] bg-blue-50/40">Manipal University Jaipur (MUJ)</th>
                  <th className="py-3.5 px-4 font-bold text-[#F26522] bg-orange-50/40">Amity University Online</th>
                  <th className="py-3.5 px-4 font-bold text-slate-800 bg-slate-100/50">LPU / GLA / Arka Jain</th>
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
                    NAAC A++ (LPU), NAAC A+ (GLA), UGC-DEB Entitled
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-bold text-gray-900 bg-gray-50/30">Indicative Fee &amp; EMI</td>
                  <td className="py-3.5 px-4 text-gray-900">
                    <strong>₹1,35,000 - ₹1,40,000</strong> <br />
                    <span className="text-xs text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded inline-block mt-0.5">₹22,500 / sem • Easy EMI</span>
                  </td>
                  <td className="py-3.5 px-4 text-gray-900">
                    <strong>₹1,50,000 - ₹2,25,000</strong> <br />
                    <span className="text-xs text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded inline-block mt-0.5">₹25,000 / sem • Easy EMI</span>
                  </td>
                  <td className="py-3.5 px-4 text-gray-900">
                    <strong>₹78,500 - ₹1,33,000</strong> <br />
                    <span className="text-xs text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded inline-block mt-0.5">From ₹13,000 / sem</span>
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-bold text-gray-900 bg-gray-50/30">Specializations</td>
                  <td className="py-3.5 px-4 text-gray-700 leading-relaxed">
                    Cloud Computing, Data Science, Cybersecurity
                  </td>
                  <td className="py-3.5 px-4 text-gray-700 leading-relaxed">
                    Fintech &amp; AI, Data Engineering, Software Eng, Cloud &amp; Security, Data Science, Analytics
                  </td>
                  <td className="py-3.5 px-4 text-gray-700 leading-relaxed">
                    General BCA with Industry Masterclasses &amp; Practical Web Stack
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-bold text-gray-900 bg-gray-50/30">Best Suited For</td>
                  <td className="py-3.5 px-4 text-gray-700">
                    Learners prioritizing NAAC A+ brand recognition, 127 credits, and Coursera access
                  </td>
                  <td className="py-3.5 px-4 text-gray-700">
                    Learners wanting 6 specialization tracks including Fintech &amp; AI
                  </td>
                  <td className="py-3.5 px-4 text-gray-700">
                    Budget-conscious students seeking a valid UGC-entitled BCA under ₹1 Lakh
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-bold text-gray-900 bg-gray-50/30">Action</td>
                  <td className="py-3.5 px-4">
                    <button
                      onClick={() => handleOpenLeadModal('compare_table_muj', 'Manipal University Jaipur')}
                      className="inline-flex items-center gap-1.5 bg-[#0B1B48] hover:bg-[#F26522] text-white px-3.5 py-2 rounded-lg font-bold text-xs transition-colors cursor-pointer"
                    >
                      <span>Enquire MUJ</span>
                      <ArrowRight size={13} />
                    </button>
                  </td>
                  <td className="py-3.5 px-4">
                    <button
                      onClick={() => handleOpenLeadModal('compare_table_amity', 'Amity University Online')}
                      className="inline-flex items-center gap-1.5 bg-[#F26522] hover:bg-[#D4551A] text-white px-3.5 py-2 rounded-lg font-bold text-xs transition-colors cursor-pointer"
                    >
                      <span>Enquire Amity</span>
                      <ArrowRight size={13} />
                    </button>
                  </td>
                  <td className="py-3.5 px-4">
                    <button
                      onClick={() => handleOpenLeadModal('compare_table_budget', 'Affordable University')}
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

          <p className="text-xs text-gray-500">
            <strong>Note on Sikkim Manipal University (SMU):</strong> SMU offers Online MCA, Online MBA, Online BBA, Online BCom, and Online MCom, but does not currently offer an Online BCA course. For Online BCA in the Manipal ecosystem, Manipal University Jaipur (MUJ) is the entitled offering.
          </p>

          {/* Specializations Available Direct Navigation */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <span className="text-xs font-bold uppercase tracking-wider text-[#F26522] block mb-1">
              Choose Your Specialization Track
            </span>
            <h4 className="text-lg font-extrabold text-gray-900 mb-1">
              In-Demand Online BCA Elective Tracks
            </h4>
            <p className="text-xs text-gray-600 mb-4">
              Align your undergraduate degree with high-growth IT verticals:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              <div className="p-4 rounded-xl border border-gray-200 hover:border-[#F26522] hover:bg-orange-50/30 transition-all flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1.5 text-[#F26522]">
                    <Server size={18} />
                    <h5 className="text-sm font-bold text-gray-900">Cloud Computing</h5>
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed mb-3">
                    AWS/Azure infrastructure, virtual servers, containerization basics, and cloud deployment.
                  </p>
                </div>
                <button
                  onClick={() => handleOpenLeadModal('track_cta_cloud', 'Cloud Computing Track')}
                  className="text-xs font-bold text-[#F26522] inline-flex items-center gap-1 cursor-pointer"
                >
                  Get Track Syllabus →
                </button>
              </div>

              <div className="p-4 rounded-xl border border-gray-200 hover:border-[#F26522] hover:bg-orange-50/30 transition-all flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1.5 text-[#F26522]">
                    <Database size={18} />
                    <h5 className="text-sm font-bold text-gray-900">Data Science &amp; Analytics</h5>
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed mb-3">
                    Statistical programming, Python libraries, SQL querying, and PowerBI visualization.
                  </p>
                </div>
                <button
                  onClick={() => handleOpenLeadModal('track_cta_data', 'Data Science Track')}
                  className="text-xs font-bold text-[#F26522] inline-flex items-center gap-1 cursor-pointer"
                >
                  Get Track Syllabus →
                </button>
              </div>

              <div className="p-4 rounded-xl border border-gray-200 hover:border-[#F26522] hover:bg-orange-50/30 transition-all flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1.5 text-[#F26522]">
                    <Shield size={18} />
                    <h5 className="text-sm font-bold text-gray-900">Cybersecurity</h5>
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed mb-3">
                    Network security fundamentals, ethical hacking basics, cryptography, and digital defense.
                  </p>
                </div>
                <button
                  onClick={() => handleOpenLeadModal('track_cta_security', 'Cybersecurity Track')}
                  className="text-xs font-bold text-[#F26522] inline-flex items-center gap-1 cursor-pointer"
                >
                  Get Track Syllabus →
                </button>
              </div>

              <div className="p-4 rounded-xl border border-gray-200 hover:border-[#F26522] hover:bg-orange-50/30 transition-all flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1.5 text-[#F26522]">
                    <Code2 size={18} />
                    <h5 className="text-sm font-bold text-gray-900">Software Engineering</h5>
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed mb-3">
                    Full-stack web application development, JavaScript, React, Node.js, and Agile SDLC.
                  </p>
                </div>
                <button
                  onClick={() => handleOpenLeadModal('track_cta_software', 'Software Engineering Track')}
                  className="text-xs font-bold text-[#F26522] inline-flex items-center gap-1 cursor-pointer"
                >
                  Get Track Syllabus →
                </button>
              </div>

              <div className="p-4 rounded-xl border border-gray-200 hover:border-[#F26522] hover:bg-orange-50/30 transition-all flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1.5 text-[#F26522]">
                    <Cpu size={18} />
                    <h5 className="text-sm font-bold text-gray-900">Data Engineering</h5>
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed mb-3">
                    Scalable data pipelines, ETL processes, big data basics, and relational/NoSQL databases.
                  </p>
                </div>
                <button
                  onClick={() => handleOpenLeadModal('track_cta_dataeng', 'Data Engineering Track')}
                  className="text-xs font-bold text-[#F26522] inline-flex items-center gap-1 cursor-pointer"
                >
                  Get Track Syllabus →
                </button>
              </div>

              <div className="p-4 rounded-xl border border-gray-200 hover:border-[#F26522] hover:bg-orange-50/30 transition-all flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1.5 text-[#F26522]">
                    <Sparkles size={18} />
                    <h5 className="text-sm font-bold text-gray-900">Fintech &amp; AI</h5>
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed mb-3">
                    Financial tech systems, machine learning fundamentals, and AI algorithm logic.
                  </p>
                </div>
                <button
                  onClick={() => handleOpenLeadModal('track_cta_fintech', 'Fintech & AI Track')}
                  className="text-xs font-bold text-[#F26522] inline-flex items-center gap-1 cursor-pointer"
                >
                  Get Track Syllabus →
                </button>
              </div>
            </div>

            {/* University Level Pages & Progression Internal Links (Appendix A: Note 11) */}
            <div className="mt-8 pt-6 border-t border-gray-200">
              <span className="text-xs font-bold uppercase tracking-wider text-[#F26522] block mb-1">
                Explore Partner Universities & Progression
              </span>
              <h4 className="text-lg font-extrabold text-gray-900 mb-1">
                Dedicated University BCA Pages & Postgraduate Pathways
              </h4>
              <p className="text-xs text-gray-600 mb-4">
                Explore detailed university-level pages for fee structures and semester-wise syllabi, or explore postgraduate progression after your BCA:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                <Link
                  to="/amity-university-online/online-bachelor-of-computer-applications/"
                  className="p-3.5 rounded-xl border border-gray-200 hover:border-[#F26522] hover:bg-orange-50/30 transition-all flex flex-col justify-between"
                >
                  <div>
                    <h5 className="text-xs font-bold text-gray-900 mb-0.5">Amity University Online BCA</h5>
                    <p className="text-[11px] text-gray-600 leading-relaxed mb-2">6 tracks including Fintech, AI, Cloud & Security.</p>
                  </div>
                  <span className="text-[11px] font-bold text-[#F26522] inline-flex items-center gap-1">Amity BCA Page →</span>
                </Link>

                <Link
                  to="/lpu-online/online-bachelor-of-computer-applications/"
                  className="p-3.5 rounded-xl border border-gray-200 hover:border-[#F26522] hover:bg-orange-50/30 transition-all flex flex-col justify-between"
                >
                  <div>
                    <h5 className="text-xs font-bold text-gray-900 mb-0.5">LPU Online BCA</h5>
                    <p className="text-[11px] text-gray-600 leading-relaxed mb-2">NAAC A++ accredited with industry masterclasses.</p>
                  </div>
                  <span className="text-[11px] font-bold text-[#F26522] inline-flex items-center gap-1">LPU BCA Page →</span>
                </Link>

                <Link
                  to="/gla-university-online/online-bachelor-of-computer-applications/"
                  className="p-3.5 rounded-xl border border-gray-200 hover:border-[#F26522] hover:bg-orange-50/30 transition-all flex flex-col justify-between"
                >
                  <div>
                    <h5 className="text-xs font-bold text-gray-900 mb-0.5">GLA University Online BCA</h5>
                    <p className="text-[11px] text-gray-600 leading-relaxed mb-2">Highly affordable ~₹99,500 total fee option.</p>
                  </div>
                  <span className="text-[11px] font-bold text-[#F26522] inline-flex items-center gap-1">GLA BCA Page →</span>
                </Link>

                <Link
                  to="/arka-jain-university/online-bachelor-of-computer-applications/"
                  className="p-3.5 rounded-xl border border-gray-200 hover:border-[#F26522] hover:bg-orange-50/30 transition-all flex flex-col justify-between"
                >
                  <div>
                    <h5 className="text-xs font-bold text-gray-900 mb-0.5">Arka Jain University Online BCA</h5>
                    <p className="text-[11px] text-gray-600 leading-relaxed mb-2">Lowest fee UGC-entitled option starting at ~₹78,500.</p>
                  </div>
                  <span className="text-[11px] font-bold text-[#F26522] inline-flex items-center gap-1">Arka Jain BCA Page →</span>
                </Link>

                <Link
                  to="/online-mca/"
                  className="p-3.5 rounded-xl border border-blue-200 bg-blue-50/40 hover:border-[#0B1B48] transition-all flex flex-col justify-between"
                >
                  <div>
                    <h5 className="text-xs font-bold text-[#0B1B48] mb-0.5">Online MCA Hub (Postgraduate)</h5>
                    <p className="text-[11px] text-gray-600 leading-relaxed mb-2">Direct 2-year postgraduate MCA progression after BCA.</p>
                  </div>
                  <span className="text-[11px] font-bold text-[#0B1B48] inline-flex items-center gap-1">Explore Online MCA →</span>
                </Link>

                <Link
                  to="/online-mba/"
                  className="p-3.5 rounded-xl border border-emerald-200 bg-emerald-50/40 hover:border-emerald-800 transition-all flex flex-col justify-between"
                >
                  <div>
                    <h5 className="text-xs font-bold text-emerald-900 mb-0.5">Online MBA Hub (Management)</h5>
                    <p className="text-[11px] text-gray-600 leading-relaxed mb-2">Management progression for IT & Tech leadership roles.</p>
                  </div>
                  <span className="text-[11px] font-bold text-emerald-800 inline-flex items-center gap-1">Explore Online MBA →</span>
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
        hiringPartnersList={MCA_HIRING_PARTNERS}
        whoShouldChooseItems={[
          "10+2 / High school graduates looking for a flexible, UGC-recognized CS degree without relocating",
          "3-year diploma holders in Engineering, CS, or IT wanting to earn a full 3-year Bachelor's degree",
          "Working IT technicians, helpdesk reps, and system admins upgrading to software developer roles",
          "Non-IT working professionals transitioning into coding, web development, or data analytics",
          "Candidates comparing online BCA universities to find the right balance of accreditation and fees"
        ]}
        learningExperienceItems={[
          "Live interactive classes conducted by qualified computer science faculty",
          "Recorded video sessions available for 24/7 revision on LMS portal",
          "Virtual programming labs for hands-on practice in C, Python, Java, SQL, and Web stacks",
          "Access to a Learning Management System (LMS) with digital library, quizzes, and code assignments",
          "Academic mentorship and doubt-resolution support throughout the 3-year programme"
        ]}
        facultyTitle="Learn From Experienced Computer Science Faculty & Industry Mentors"
        facultySubtitle="Guidance from software engineers, cloud architects, data analysts, and experienced CS academic leaders."
        placementTitle="Placement & Career Guidance Support"
        placementSubtitle="Connecting your technical competencies with leading IT employers across India:"
        placementPillars={[
          {
            title: "Placement Assistance & Guidance",
            desc: "Career guidance and placement counseling throughout and after the 3-year programme."
          },
          {
            title: "Resume & GitHub Profile Review",
            desc: "Technical resume building, GitHub portfolio development, and code review support."
          },
          {
            title: "Technical Mock Interviews",
            desc: "Coding practice and technical mock interview sessions with experienced software developers."
          },
          {
            title: "Recruiter Network Access",
            desc: "Access to partner recruiter job portals actively hiring fresh tech graduates."
          }
        ]}
        hiringTitle="Top Corporate Recruiters"
        hiringSubtitle="Organisations actively hiring BCA graduates in India include:"
        hiringCompanies={[
          "TCS",
          "Infosys",
          "Wipro",
          "HCLTech",
          "Accenture",
          "Cognizant",
          "IBM",
          "Capgemini"
        ]}
        hiringDisclaimer="This is an illustrative list based on published industry sources, not a confirmed placement partner list; verify current recruiter tie-ups with each university's placement cell."
      />

      {/* ========================================================
          10. Admission, Fees, Online vs Distance vs Correspondence Comparison, FAQs, Final CTA
         ======================================================== */}
      <MarketingComparisonFaq
        admissionEligibility={{
          title: "10+2 (Higher Secondary) or 3-Year Diploma in CS/IT/Engineering",
          description: "Eligibility: Candidates must have passed 10+2 from a recognized board or a 3-year diploma in Engineering/CS. Manipal University Jaipur requires a minimum of 40% aggregate marks in 10+2."
        }}
        admissionSteps={[
          {
            step: '01',
            title: 'Free Academic Counselling & University Comparison',
            subtitle: 'Step 1',
            description: 'Evaluate university options, monthly EMI plans, and track electives with our counsellors.',
            icon: Building2,
            badge: 'Step 1'
          },
          {
            step: '02',
            title: 'Choose your preferred Specialization Track',
            subtitle: 'Step 2',
            description: 'Select Cloud Computing, Data Science, Cybersecurity, Software Engineering, or Fintech & AI.',
            icon: GraduationCap,
            badge: 'Step 2'
          },
          {
            step: '03',
            title: 'DEB-ID Generation & Document Submission',
            subtitle: 'Step 3',
            description: 'Create your unique DEB-ID on deb.ugc.ac.in and submit 10th/12th marksheets and ID proof online.',
            icon: FileText,
            badge: 'Step 3'
          },
          {
            step: '04',
            title: 'Application Verification & Document Review',
            subtitle: 'Step 4',
            description: 'University verification of academic marks and UGC entitlement credentials.',
            icon: UploadCloud,
            badge: 'Step 4'
          },
          {
            step: '05',
            title: 'Pay semester fee or easy EMI online to confirm admission',
            subtitle: 'Step 5',
            description: 'Pay semester fee or opt for zero-cost monthly EMI to receive LMS credentials.',
            icon: CreditCard,
            badge: 'Step 5'
          }
        ]}
        feeHighlights={[
          {
            title: "Arka Jain Total Fee: ~Rs. 78,500",
            tag: "Lowest Fee • From ~₹2,180/mo",
            description: "Payable across 6 semesters (~Rs. 13,000 per semester) with flexible installment options",
            icon: CreditCard
          },
          {
            title: "GLA Total Fee: ~Rs. 99,500",
            tag: "Affordable • From ~₹2,760/mo",
            description: "Payable across 6 semesters (~Rs. 16,500 per semester) with easy monthly EMI",
            icon: Sparkles
          },
          {
            title: "MUJ Total Fee: ~Rs. 1,35,000 - 1,40,000",
            tag: "NAAC A+ • From ~₹3,750/mo",
            description: "Payable across 6 semesters (~Rs. 22,500 per semester) with zero-cost EMI",
            icon: ShieldCheck
          },
          {
            title: "Amity Total Fee: ~Rs. 1,50,000 - 2,25,000",
            tag: "6 Tracks • From ~₹4,160/mo",
            description: "Payable across 6 semesters (~Rs. 25,000 per semester) with easy monthly EMI",
            icon: Star
          }
        ]}
        comparisonTitle="Online vs Distance vs Correspondence BCA"
        comparisonSubtitle="These terms are often used interchangeably in search, but they describe different delivery models:"
        comparisonColumns={{
          col1: "Factor",
          col2: "Online BCA (Our Partner Universities)",
          col3: "Traditional Distance BCA",
          col4: "Correspondence / Open University BCA"
        }}
        comparisonRows={[
          {
            factor: "Delivery",
            thisSpec: "Live online classes, recorded sessions, LMS portal, virtual coding labs",
            alt: "Study material by post/email, occasional weekend contact classes",
            alt2: "Study material only, minimal or no live interaction"
          },
          {
            factor: "Recognition",
            thisSpec: "UGC-DEB entitled, equivalent to regular on-campus BCA",
            alt: "UGC-DEB entitled where approved, but format varies by university",
            alt2: "Varies; open university formats are UGC-recognised but offer limited student support"
          },
          {
            factor: "Best Suited For",
            thisSpec: "Working professionals & students wanting structured, interactive learning with placement guidance",
            alt: "Learners who prefer minimal live interaction",
            alt2: "Learners prioritizing lowest cost over structure or academic support"
          }
        ]}
        faqsData={faqsData}
        ctaTitle="Apply for Your Online BCA Course Today"
        ctaSubtitle="Compare, evaluate, and enrol in top UGC-DEB entitled online BCA programmes with guidance from our admission counsellors:"
        ctaChecklist={[
          "Compare partner universities: MUJ (NAAC A+), Amity, LPU, GLA, and Arka Jain",
          "Confirm UGC-DEB entitlement, monthly EMI options and syllabus with our counsellor",
          "Choose your track: Cloud Computing, Data Science, Cybersecurity, or Software Engineering",
          "Complete your application 100% online"
        ]}
        ctaFormTitle="Get Programme Details"
        ctaFormSubtitle="Our admission counsellor will confirm UGC-DEB approval, monthly EMI plans and the right university for you."
        ctaButtonText="Get Programme Details"
        ctaMicrocopy="Our admission counsellor will confirm UGC-DEB approval, monthly EMI plans and the right university for you."
        thankYouMessage="Thank you. Your details have been received. An admission counsellor will contact you within 24 hours with UGC-DEB validity confirmation, EMI plans and next steps."
        whatsappUrl={whatsappUrl}
        universityOptions={[
          "Manipal University Jaipur (NAAC A+)",
          "Amity University Online (6 Tracks)",
          "LPU Online BCA",
          "GLA University Online (~₹99,500)",
          "Arka Jain University (~₹78,500)",
          "Help Me Decide"
        ]}
        specializationOptions={[
          "Cloud Computing",
          "Data Science & Analytics",
          "Cybersecurity",
          "Software Engineering",
          "General / Unsure"
        ]}
        defaultSpecialization="Online BCA"
      />

      {/* ========================================================
          11. Statutory / Independent Counselling Disclaimer
         ======================================================== */}
      <section className="bg-gray-50 border-t border-gray-200 py-6 mb-16 md:mb-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs text-gray-500 leading-relaxed max-w-4xl mx-auto">
            Marvell Education is a higher education services and admission guidance company. We provide independent counselling support for select university programmes and are not an official university website. All university names, logos and trademarks belong to their respective owners.
          </p>
        </div>
      </section>

      {/* ========================================================
          12. Mobile Sticky CTA Footer
         ======================================================== */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-2 z-40 flex items-center gap-2 shadow-[0_-4px_16px_rgba(0,0,0,0.08)]">
        <button
          onClick={() => {
            trackConversion('form_submit', { form_trigger: 'mobile_sticky_apply', course: 'Online BCA' });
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
          onClick={() => trackConversion('whatsapp_click', { course: 'Online BCA' })}
          className="flex-1 bg-[#25D366] text-white py-2.5 px-2 rounded-lg font-bold text-xs text-center flex items-center justify-center gap-1 shadow-sm cursor-pointer"
        >
          <MessageSquare size={14} /> WhatsApp
        </a>
        <a
          href="tel:+919986893013"
          onClick={() => trackConversion('call_click', { course: 'Online BCA' })}
          className="flex-1 bg-gray-800 text-white py-2.5 px-2 rounded-lg font-bold text-xs text-center flex items-center justify-center gap-1 shadow-sm font-sans cursor-pointer"
        >
          <Phone size={14} /> Call
        </a>
      </div>
    </div>
  );
}

// 10 Detailed FAQs data array
const faqsData = [
  {
    q: "Q1. Is an online BCA degree valid for IT jobs in India?",
    a: "Yes. An Online BCA awarded by a UGC-DEB entitled university (such as Manipal University Jaipur, Amity, LPU, GLA, or Arka Jain) holds equal legal validity to a regular on-campus BCA under UGC Gazette Notifications for IT employment and higher education."
  },
  {
    q: "Q2. What is the eligibility criteria for Online BCA admission?",
    a: "Candidates must have passed 10+2 (Higher Secondary) from a recognized board or a 3-year diploma in CS/IT/Engineering. Manipal University Jaipur requires a minimum of 40% aggregate marks in 10+2."
  },
  {
    q: "Q3. What are the online BCA course fees?",
    a: "Fees range from approximately ₹78,500 (Arka Jain University) and ₹99,500 (GLA University) up to ₹1.35L-1.40L (Manipal University Jaipur) and ₹1.50L-2.25L (Amity University Online), payable in easy semester installments."
  },
  {
    q: "Q4. Can I apply for Online MCA or MBA after completing an Online BCA?",
    a: "Yes! A UGC-entitled Online BCA satisfies all prerequisite undergraduate degree requirements for direct entry into Online MCA, Regular MCA, MBA, or M.Sc IT programmes."
  },
  {
    q: "Q5. Does Sikkim Manipal University (SMU) offer an Online BCA?",
    a: "No. Sikkim Manipal University offers Online MCA, Online MBA, Online BBA, Online BCom, and Online MCom on Online Manipal, but does not offer Online BCA. For an Online BCA in the Manipal group, Manipal University Jaipur (MUJ) is the entitled university."
  },
  {
    q: "Q6. Are there any entrance exams required for Online BCA admission?",
    a: "No entrance exam is required for most partner universities. Admissions are merit-based based on your 10+2 or diploma marks."
  },
  {
    q: "Q7. What is DEB-ID and why is it mandatory?",
    a: "DEB-ID is a unique digital identifier created on the official UGC-DEB portal (deb.ugc.ac.in). It verifies your student credentials and ensures your online degree is officially registered with the University Grants Commission."
  },
  {
    q: "Q8. How are examinations conducted in an Online BCA?",
    a: "Examinations are conducted online at the end of each semester using secure AI-proctored web platforms, allowing you to take exams safely from your computer at home."
  },
  {
    q: "Q9. Is no-cost EMI available for Online BCA tuition fees?",
    a: "Yes, flexible zero-interest monthly EMI plans are available across partner universities through leading banking and NBFC partners."
  },
  {
    q: "Q10. Do partner universities offer placement assistance for Online BCA students?",
    a: "Yes, partner universities provide dedicated career portals, resume profiling, technical mock interviews, and recruitment connections with top IT employers like TCS, Infosys, Wipro, Accenture, and HCLTech."
  }
];
