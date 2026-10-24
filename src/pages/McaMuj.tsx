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
  Award,
  Layers,
  Laptop,
  Clock,
  Briefcase,
  Users,
  Check,
  Info,
  DollarSign,
  Gift,
  BookOpen
} from 'lucide-react';
import { IMAGES, MCA_HIRING_PARTNERS } from '../data/images';
import { getUniversityMcaEmi, getNextUpcomingMonday } from '../data/universityEmiConfig';

export function McaMuj() {
  const { openModal, isOpen } = useModal();
  const [hasTriggeredExitIntent, setHasTriggeredExitIntent] = useState(false);

  // SEO Title & Description, Canonical URL, OpenGraph, Keywords + JSON-LD Schema
  useEffect(() => {
    const prevTitle = document.title;
    const metaTitle = "Manipal University Jaipur Online MCA | UGC-Approved | Marvell";
    document.title = metaTitle;

    const newDesc = "Explore MUJ's UGC-DEB approved, NAAC A+ accredited Online MCA. Check fees, specializations, eligibility and EMI. Get free counselling.";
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

    // Target Keywords
    const keywordsContent = "manipal university jaipur online mca, manipal university online mca, mca manipal jaipur online, muj online mca, muj mca, online mca manipal university jaipur";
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
      canonicalLink.setAttribute('href', 'https://marvelleducation.com/online-mca/manipal-university-jaipur/');
    } else {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      canonicalLink.setAttribute('href', 'https://marvelleducation.com/online-mca/manipal-university-jaipur/');
      document.head.appendChild(canonicalLink);
    }

    // Course Schema (JSON-LD)
    const courseSchema = {
      "@context": "https://schema.org",
      "@type": "Course",
      "name": "Manipal University Jaipur (MUJ) Online MCA",
      "description": "2-Year UGC-DEB entitled Master of Computer Applications online from Manipal University Jaipur, a NAAC A+ accredited institution within the Manipal Group.",
      "keywords": keywordsContent,
      "provider": {
        "@type": "CollegeOrUniversity",
        "name": "Manipal University Jaipur",
        "sameAs": "https://jaipur.manipal.edu"
      },
      "educationalCredentialAwarded": "Master of Computer Applications",
      "timeRequired": "P2Y",
      "hasCourseInstance": {
        "@type": "CourseInstance",
        "courseMode": "Online",
        "courseWorkload": "PT15H"
      },
      "offers": {
        "@type": "Offer",
        "category": "Tuition",
        "price": "158000",
        "priceCurrency": "INR",
        "description": "Total indicative course fee for Manipal University Jaipur Online MCA (~Rs. 1,58,000)"
      }
    };

    // FAQPage Schema (JSON-LD)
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
    scriptCourse.id = 'course-schema-mca-muj';
    scriptCourse.text = JSON.stringify(courseSchema);
    document.head.appendChild(scriptCourse);

    const scriptFaq = document.createElement('script');
    scriptFaq.type = 'application/ld+json';
    scriptFaq.id = 'faq-schema-mca-muj';
    scriptFaq.text = JSON.stringify(faqSchema);
    document.head.appendChild(scriptFaq);

    return () => {
      document.title = prevTitle;
      if (metaDesc && prevDesc) metaDesc.setAttribute('content', prevDesc);
      const cScript = document.getElementById('course-schema-mca-muj');
      if (cScript) cScript.remove();
      const fScript = document.getElementById('faq-schema-mca-muj');
      if (fScript) fScript.remove();
    };
  }, []);

  // Exit-Intent Trigger
  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (typeof window !== 'undefined' && window.innerWidth < 768) return;
      if (e.clientY <= 0 && !hasTriggeredExitIntent && !isOpen) {
        setHasTriggeredExitIntent(true);
        openModal({
          form_trigger: 'mca_muj_exit_intent',
          course_name: 'Online MCA',
          course_degree: 'Master of Computer Applications',
          university: 'Manipal University Jaipur',
          university_code: 'MUJ',
          title: "Still exploring MUJ's Online MCA?",
          subtitle: "Get a free breakdown of fees, specializations and placement support.",
          submitButtonText: 'Get Programme Details',
          page_url: window.location.href
        });
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [hasTriggeredExitIntent, isOpen, openModal]);

  const handleOpenLeadModal = (trigger: string) => {
    trackConversion('form_submit', { form_trigger: trigger, university: 'Manipal University Jaipur', course: 'Online MCA' });
    openModal({
      form_trigger: trigger,
      course_name: 'Online MCA',
      course_degree: 'Master of Computer Applications',
      university: 'Manipal University Jaipur',
      university_code: 'MUJ',
      page_url: window.location.href,
      title: 'Get Programme Details',
      subtitle: 'Our admission counsellor will confirm UGC-DEB approval, current MUJ fees, eligibility and the right specialization for you.',
      submitButtonText: 'Get Programme Details'
    });
  };

  const handleDownloadCurriculum = () => {
    trackConversion('form_submit', { form_trigger: 'download_curriculum_muj', university: 'Manipal University Jaipur', course: 'Online MCA' });
    openModal({
      form_trigger: 'download_curriculum_muj',
      course_name: 'Online MCA',
      course_degree: 'Master of Computer Applications',
      university: 'Manipal University Jaipur',
      university_code: 'MUJ',
      brochure_url: '/brochures/MUJ-MCA.pdf',
      page_url: window.location.href,
      title: 'Download Manipal University Jaipur MCA Brochure',
      subtitle: 'Fill in your details below to receive the detailed semester-wise curriculum PDF.',
      submitButtonText: 'Download Brochure'
    });
  };

  const whatsappUrl = getWhatsAppURL('Hi, I want to know more about the Online MCA from Manipal University Jaipur.');

  return (
    <div className="bg-white min-h-screen">
      {/* ========================================================
          1. Hero Section & 2. Trust Bar & 3. Key Highlights
         ======================================================== */}
      <MarketingHero 
        onOpenLeadModal={() => handleOpenLeadModal('muj_hero_cta')}
        title="Manipal University Jaipur (MUJ) Online MCA,"
        highlightText="UGC-Approved and NAAC A+ Accredited"
        subtitle="Earn a valid, UGC-DEB entitled Master of Computer Applications online from Manipal University Jaipur, a NAAC A+ accredited institution within the Manipal Group. Specialize in AI & Data Science, Cloud Computing or Cybersecurity while you continue to work."
        specs={[
          "2 Years",
          "100% Online",
          "UGC-DEB Entitled",
          "NAAC A+ Accredited",
          "Placement Assistance",
          "Easy EMI from ₹6,580/mo"
        ]}
        partnerLogos={[
          {
            name: "Manipal University Jaipur",
            logo: IMAGES.mujLogo,
            id: "muj",
            title: "Manipal University Jaipur (NAAC A+)"
          }
        ]}
        partnersSubtitle="Manipal University Jaipur at a Glance: NAAC A+ Accredited University • Part of the Manipal Group of Institutions • 150+ Expert Faculty Across Programmes • Approximately 86% Online MCA Placement Rate (per third-party sources; confirm current figure)"
        partnerNote="Trust badges: UGC-DEB Entitled Programme | NAAC A+ Accredited | Placement Assistance | Easy No-Cost EMI"
        formTitle="Get Programme & EMI Details"
        formSubtitle="Our admission counsellor will confirm UGC-DEB approval, monthly EMI plans, eligibility and the right specialization for you."
        formButtonText="Get Programme Details"
        defaultSpecialization="Online MCA - Manipal University Jaipur"
        heroMicrocopy="Our admission counsellor will confirm UGC-DEB approval, monthly EMI plans, eligibility and the right specialization for you."
        highlightsTitle="Key Highlights"
        highlightsSubtitle="Everything you need to advance into high-paying software engineering, data science, cloud and cybersecurity roles."
        highlights={[
          {
            title: "2-Year UGC-DEB Entitled Degree",
            desc: "2-year, UGC-DEB entitled Online MCA from NAAC A+ accredited Manipal University Jaipur, legally equivalent to a regular on-campus MCA"
          },
          {
            title: "4 Industry-Aligned Tracks",
            desc: "Specialize in AI & Data Science, Cloud Computing, Cybersecurity or Comprehensive Emerging Technologies in the final two semesters"
          },
          {
            title: "Live Interactive & Recorded Classes",
            desc: "Live interactive classes plus recorded sessions, so working professionals never miss a session"
          },
          {
            title: "Virtual Labs & Real Projects",
            desc: "Hands-on virtual labs, real-world projects and a capstone project in your chosen specialization"
          },
          {
            title: "Coursera & Microsoft Certifications",
            desc: "Access to Coursera and Microsoft Certification benefits alongside the core degree"
          },
          {
            title: "86% Placement Rate Reported",
            desc: "Dedicated placement assistance, with approximately 86% of online MCA students reported placed (per third-party sources)"
          },
          {
            title: "Zero-Cost Monthly EMI",
            desc: "Transparent payment plans with zero-cost EMI starting from approximately ₹6,580/month"
          },
          {
            title: "M.Tech Parity for PSUs",
            desc: "Recognised by UGC and treated as equivalent to M.Tech by many government and PSU recruiters"
          }
        ]}
      />

      {/* ========================================================
          4. Is MUJ Online MCA Valid? (UGC-DEB Approval Explained)
         ======================================================== */}
      <section className="py-12 bg-white border-b border-gray-200 cv-auto">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-gray-50 via-white to-emerald-50/30 rounded-2xl border border-gray-200 p-6 sm:p-9 shadow-xs">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full">
                Statutory Entitlement &amp; Validity
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1B48] mb-3">
              Is MUJ Online MCA Valid? (UGC-DEB Approval Explained)
            </h2>
            <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-6">
              Yes. Manipal University Jaipur is entitled by the UGC&apos;s Distance Education Bureau (UGC-DEB) to offer its MCA programme online. This means the degree:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-6">
              {[
                "Carries the same legal validity and recognition as a regular, on-campus MCA",
                "Is valid for private-sector employment across India",
                "Is valid for government and PSU job applications that require a postgraduate qualification",
                "Is valid for further academic study, including Ph.D admission",
                "Is not a \"correspondence\" or informal certificate; it carries full statutory recognition as a UGC-DEB entitled online degree"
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
                <strong>Advisory:</strong> Always verify MUJ&apos;s current UGC-DEB entitlement status on the official UGC-DEB website before enrolling, since approvals are renewed periodically.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          6. Why Choose MUJ for Your Online MCA?
         ======================================================== */}
      <section className="py-12 bg-white border-b border-gray-200 cv-auto">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-[#F26522] block mb-1">
              Institutional Strengths
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1B48] mb-3">
              Why Choose MUJ for Your Online MCA?
            </h2>
            <p className="text-xs sm:text-sm text-gray-600">
              Key advantages that make Manipal University Jaipur a premier choice for computer application aspirants:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="p-5 rounded-2xl border border-gray-200 bg-gray-50/50 hover:border-[#F26522] hover:bg-white transition-all shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-orange-100 text-[#F26522] flex items-center justify-center mb-3">
                <Award size={20} />
              </div>
              <h3 className="text-base font-bold text-gray-900 mb-2">
                NAAC A+ Accreditation
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                MUJ&apos;s NAAC A+ accreditation is a recognised quality benchmark that can matter during employer document verification and higher-study applications.
              </p>
            </div>

            <div className="p-5 rounded-2xl border border-gray-200 bg-gray-50/50 hover:border-[#F26522] hover:bg-white transition-all shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center mb-3">
                <Building2 size={20} />
              </div>
              <h3 className="text-base font-bold text-gray-900 mb-2">
                Part of the Trusted Manipal Group
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                MUJ benefits from the academic infrastructure, faculty network and brand recognition of the wider Manipal Group of Institutions.
              </p>
            </div>

            <div className="p-5 rounded-2xl border border-gray-200 bg-gray-50/50 hover:border-[#F26522] hover:bg-white transition-all shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center mb-3">
                <Laptop size={20} />
              </div>
              <h3 className="text-base font-bold text-gray-900 mb-2">
                New-Age Specializations
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Choose from AI &amp; Data Science, Cloud Computing, Cybersecurity or Comprehensive Emerging Technologies, aligned with current industry hiring.
              </p>
            </div>

            <div className="p-5 rounded-2xl border border-gray-200 bg-gray-50/50 hover:border-[#F26522] hover:bg-white transition-all shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-3">
                <Briefcase size={20} />
              </div>
              <h3 className="text-base font-bold text-gray-900 mb-2">
                Strong Placement Support
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Dedicated placement assistance with a reported placement rate of approximately 86% for online MCA students.
              </p>
            </div>

            <div className="p-5 rounded-2xl border border-gray-200 bg-gray-50/50 hover:border-[#F26522] hover:bg-white transition-all shadow-xs md:col-span-2 lg:col-span-2">
              <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center mb-3">
                <BookOpen size={20} />
              </div>
              <h3 className="text-base font-bold text-gray-900 mb-2">
                Added Certification Value (Coursera &amp; Microsoft)
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed mb-3">
                Access to Coursera courses and Microsoft Certifications alongside your core degree, at no extra cost on top of the programme fee.
              </p>
              <Link to="/online-mca/manipal-jaipur-sikkim-manipal/" className="text-xs font-bold text-[#F26522] hover:underline inline-flex items-center gap-1">
                Compare MUJ vs SMU Online MCA →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          7. Specializations Available
         ======================================================== */}
      <section className="py-12 bg-gray-50 border-b border-gray-200 cv-auto">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-[#F26522] block mb-1">
              Elective Tracks
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1B48] mb-2">
              Specializations Available
            </h2>
            <p className="text-xs sm:text-sm text-gray-600">
              Choose your specialization in the final two semesters:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            <Link
              to="/online-mca/artificial-intelligence-machine-learning/"
              className="p-5 rounded-xl border border-gray-200 bg-white hover:border-[#F26522] hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-purple-700 bg-purple-100 px-2.5 py-0.5 rounded-full inline-block mb-2">
                  High Demand
                </span>
                <h3 className="text-sm font-bold text-gray-900 mb-1">AI &amp; Data Science</h3>
                <p className="text-xs text-gray-600 leading-relaxed mb-3">
                  Machine learning algorithms, deep learning, natural language processing (NLP) and data analytics.
                </p>
              </div>
              <span className="text-xs font-bold text-[#F26522] inline-flex items-center gap-1">
                View Specialization Details →
              </span>
            </Link>

            <Link
              to="/online-mca/cloud-computing/"
              className="p-5 rounded-xl border border-gray-200 bg-white hover:border-[#F26522] hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full inline-block mb-2">
                  Infrastructure
                </span>
                <h3 className="text-sm font-bold text-gray-900 mb-1">Cloud Computing</h3>
                <p className="text-xs text-gray-600 leading-relaxed mb-3">
                  AWS, Microsoft Azure, Google Cloud, virtualization, containers and DevOps practices.
                </p>
              </div>
              <span className="text-xs font-bold text-[#F26522] inline-flex items-center gap-1">
                View Specialization Details →
              </span>
            </Link>

            <Link
              to="/online-mca/cybersecurity/"
              className="p-5 rounded-xl border border-gray-200 bg-white hover:border-[#F26522] hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-red-700 bg-red-100 px-2.5 py-0.5 rounded-full inline-block mb-2">
                  Security Track
                </span>
                <h3 className="text-sm font-bold text-gray-900 mb-1">Cybersecurity</h3>
                <p className="text-xs text-gray-600 leading-relaxed mb-3">
                  Ethical hacking, applied cryptography, network security and digital forensics.
                </p>
              </div>
              <span className="text-xs font-bold text-[#F26522] inline-flex items-center gap-1">
                View Specialization Details →
              </span>
            </Link>

            <div className="p-5 rounded-xl border border-gray-200 bg-white hover:border-[#F26522] hover:shadow-md transition-all flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700 bg-blue-100 px-2.5 py-0.5 rounded-full inline-block mb-2">
                  Multi-Domain
                </span>
                <h3 className="text-sm font-bold text-gray-900 mb-1">Comprehensive Emerging Tech</h3>
                <p className="text-xs text-gray-600 leading-relaxed mb-3">
                  A broader elective mix for learners who want cross-domain exposure across systems and software.
                </p>
              </div>
              <button
                onClick={() => handleOpenLeadModal('specialization_card_emerging_tech')}
                className="text-xs font-bold text-[#F26522] text-left inline-flex items-center gap-1 cursor-pointer"
              >
                Get Curriculum Details →
              </button>
            </div>
          </div>
          <p className="text-[11px] text-gray-500 text-center mb-6">
            See our dedicated specialization pages for a full syllabus and career breakdown of each option.
          </p>

          {/* Internal Linking: Compare MUJ vs SMU */}
          <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-orange-50 via-white to-orange-50/70 border border-orange-200/90 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-2xs">
            <div className="text-center sm:text-left">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#F26522] bg-orange-100 px-2.5 py-0.5 rounded-full inline-block mb-1.5">
                University Comparison Guide
              </span>
              <p className="text-sm sm:text-base font-bold text-[#0B1B48]">
                Comparing Manipal University Jaipur with Sikkim Manipal University?
              </p>
              <p className="text-xs text-gray-600 mt-1 max-w-2xl">
                Evaluate side-by-side fees (~Rs. 1.58L vs ~Rs. 98K), NAAC A+ accreditation, specialization tracks and placement ecosystems across both Manipal Group universities.
              </p>
            </div>
            <Link
              to="/online-mca/manipal-jaipur-sikkim-manipal/"
              className="shrink-0 bg-[#F26522] hover:bg-[#D4551A] text-white px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all shadow-sm hover:shadow-md inline-flex items-center gap-2 cursor-pointer"
            >
              Compare MUJ vs SMU <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* ========================================================
          8. Career Opportunities & 9. Curriculum
         ======================================================== */}
      <MarketingCurriculumSection 
        onDownloadCurriculum={handleDownloadCurriculum}
        specializationName="Online MCA"
        careerTitle="Career Opportunities"
        careerSubtitle="Indicative career pathways, designations, and salary brackets for MCA graduates in India:"
        careerRoles={[
          { path: "Software Development", role: "Software Developer", salary: "Rs. 6 - 14 LPA" },
          { path: "Data & AI", role: "Data Analyst / AI Engineer", salary: "Rs. 8 - 18 LPA" },
          { path: "Cloud & Infrastructure", role: "Cloud Engineer", salary: "Rs. 8 - 16 LPA" },
          { path: "Cybersecurity", role: "SOC Analyst / Security Engineer", salary: "Rs. 7 - 14 LPA" },
          { path: "IT Management", role: "IT Project Manager", salary: "Rs. 10 - 19 LPA" },
          { path: "Government / PSU", role: "IT Officer (with qualifying exams)", salary: "As per government pay scale" }
        ]}
        salaryDisclaimer="Salary ranges are indicative, compiled from published industry sources for MCA graduates in India, and vary by specialization, employer and city."
        curriculumTitle="Curriculum Overview"
        curriculumSubtitle="Semester-wise structure at MUJ (indicative; specialization subjects vary by chosen elective):"
        semesterData={[
          {
            sem: 1,
            title: "Semester 1",
            subjects: [
              "Programming in C",
              "Computer Organisation and Architecture",
              "Data Structures and Algorithms",
              "Discrete Mathematics",
              "Database Management Systems",
              "Communication Skills"
            ]
          },
          {
            sem: 2,
            title: "Semester 2",
            subjects: [
              "Object-Oriented Programming with Java",
              "Operating Systems",
              "Web Technologies",
              "RDBMS",
              "Unix and Shell Programming",
              "Software Engineering"
            ]
          },
          {
            sem: 3,
            title: "Semester 3 (Specialization)",
            isSpecialization: true,
            subjects: [
              "Choice of AI & Data Science, Cloud Computing or Cybersecurity core subjects",
              "Android Application Development"
            ]
          },
          {
            sem: 4,
            title: "Semester 4 (Specialization)",
            isSpecialization: true,
            subjects: [
              "Advanced specialization subjects",
              "Capstone Project",
              "Elective I",
              "Elective II"
            ]
          }
        ]}
        downloadTitle="Download Manipal University Jaipur MCA Curriculum"
        downloadSubtitle="Get the comprehensive semester-by-semester syllabus breakdown, elective lists, and project guidelines."
        universities={[
          {
            name: "Manipal University Jaipur",
            specialization: "Online MCA (NAAC A+)",
            logo: IMAGES.mujLogo,
            fallbackLogo: "/images/muj_jaipur_logo.svg",
            image: IMAGES.mujBuilding,
            accreditation: "NAAC A+ | UGC-DEB Entitled | AICTE Approved",
            duration: "24 Months",
            emi: getUniversityMcaEmi("Manipal University Jaipur"),
            batch: getNextUpcomingMonday(),
            pdfSize: "Download Curriculum"
          }
        ]}
      />

      {/* ========================================================
          10. Faculty, 11. Who Should Choose, 12. Learning Experience, 15. Placement Support, 16. Hiring Companies
         ======================================================== */}
      <MarketingFacultyTestimonials 
        showVideoTestimonials={false}
        hiringPartnersList={MCA_HIRING_PARTNERS}
        facultyTitle="Learn From MUJ's Centre for Distance and Online Education Faculty"
        facultySubtitle="Guidance from cloud architects, AI researchers, cybersecurity specialists, and dedicated academic coordinators."
        genericFacultyList={[
          {
            role: "Programme Coordinators",
            desc: "MCA programme coordinators at MUJ typically hold a Ph.D and M.Tech (CSE), overseeing curriculum delivery and student progress."
          },
          {
            role: "Specialization Faculty",
            desc: "Faculty specialising in AI, Machine Learning, Data Structures, Cryptography and Network Security, and Cyber Security teach the applied specialization modules."
          },
          {
            role: "Research-Active Faculty",
            desc: "Several MUJ faculty members contribute published research in emerging domains such as adversarial AI and defence technology applications."
          },
          {
            role: "Academic Mentor",
            desc: "Dedicated mentor support for doubt resolution, assignment guidance and semester progress tracking."
          }
        ]}
        facultyPlaceholderNotice="[PLACEHOLDER - replace with current MUJ faculty names, photographs and designations before publishing.]"
        whoShouldChooseItems={[
          "Graduates and working professionals who want a NAAC A+ accredited, UGC-recognised postgraduate computing degree without leaving their job",
          "Candidates who searched for \"MUJ MCA\" or \"Manipal University Jaipur online MCA\" specifically and want direct programme details",
          "Government and PSU job aspirants who need a postgraduate qualification recognised as equivalent to M.Tech",
          "BCA, B.Sc (IT/CS) and other computing graduates wanting to specialise in AI, cloud or cybersecurity",
          "Candidates who value brand recognition and accreditation alongside programme affordability"
        ]}
        learningExperienceItems={[
          "Live interactive classes conducted by MUJ faculty",
          "Recorded sessions available for revision, anytime and anywhere",
          "Advanced virtual programming lab environment",
          "Access to an e-library, discussion boards, quizzes and a full Learning Management System (LMS)",
          "Paid access to Coursera courses and Microsoft Certifications included",
          "Mentorship and doubt-resolution support throughout the programme"
        ]}
        placementTitle="Placement / Career Support"
        placementSubtitle="End-to-end guidance connecting your practical technical competencies with top recruiter networks:"
        placementPillars={[
          {
            title: "Placement Assistance & Career Counselling",
            desc: "Placement assistance and career counselling throughout and after the programme"
          },
          {
            title: "Resume Building & Interview Preparation",
            desc: "Resume building and interview preparation support"
          },
          {
            title: "Manipal Recruiter Networks",
            desc: "Access to recruiter networks maintained by the Manipal Group"
          },
          {
            title: "High Placement Rate",
            desc: "Approximately 86% of MUJ Online MCA students reported placed (per third-party sources; confirm current figure before publishing)"
          }
        ]}
        hiringTitle="Top Hiring Companies"
        hiringSubtitle="Organisations actively hiring MCA graduates in India include:"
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
        hiringDisclaimer="This is an illustrative list based on published industry sources, not a confirmed MUJ placement partner list; verify current recruiter tie-ups with MUJ's placement cell."
      />

      {/* ========================================================
          5. Online vs Distance vs Correspondence MCA & 13. Admission & 14. Fees & 18. FAQs & 19. Final CTA
         ======================================================== */}
      <MarketingComparisonFaq 
        admissionEligibility={{
          title: "Bachelor's Degree with Mathematics or Statistics at 10+2 or Graduation Level",
          description: "Eligibility: A bachelor's degree in any discipline from a recognised university with Mathematics or Statistics as a subject at 10+2 or graduation level, typically with a minimum of 50% aggregate marks (45% for SC/ST candidates). Candidates without a computing background may need to complete foundation bridge courses."
        }}
        admissionSteps={[
          {
            step: '01',
            title: "Check eligibility for MUJ's Online MCA",
            subtitle: 'Step 1',
            description: "Review academic requirements with our admission counsellors.",
            icon: Building2,
            badge: 'Step 1'
          },
          {
            step: '02',
            title: 'Select your preferred specialization for Semesters 3 and 4',
            subtitle: 'Step 2',
            description: 'Choose AI & Data Science, Cloud Computing or Cybersecurity.',
            icon: GraduationCap,
            badge: 'Step 2'
          },
          {
            step: '03',
            title: 'Submit the application form with required documents',
            subtitle: 'Step 3',
            description: 'Submit your contact information, mark sheets and identity certificates online.',
            icon: FileText,
            badge: 'Step 3'
          },
          {
            step: '04',
            title: 'Complete the merit-based admission review',
            subtitle: 'Step 4',
            description: 'University verification of qualifying graduation degree and mathematics credentials.',
            icon: UploadCloud,
            badge: 'Step 4'
          },
          {
            step: '05',
            title: 'Pay fees and confirm admission',
            subtitle: 'Step 5',
            description: 'Pay semester fees online or choose flexible no-cost EMI to confirm enrollment and receive LMS credentials.',
            icon: CreditCard,
            badge: 'Step 5'
          }
        ]}
        feeHighlights={[
          {
            title: "MUJ Total Fee & EMI: ~Rs. 1,58,000",
            tag: "NAAC A+ • From ~₹6,580/mo",
            description: "Payable across 4 semesters (~Rs. 39,500 per semester) with zero-cost EMI options",
            icon: CreditCard
          },
          {
            title: "Semester-Wise Installments",
            tag: "Flexible",
            description: "Payable across 4 semesters at approximately Rs. 39,500 per semester",
            icon: Sparkles
          },
          {
            title: "Zero-Cost Monthly EMI",
            tag: "Zero Interest",
            description: "Zero-cost EMI options available starting indicatively from around Rs. 6,580 per month with flexible tenures",
            icon: ShieldCheck
          },
          {
            title: "Scholarships Available",
            tag: "Merit-Based",
            description: "Scholarships available for meritorious candidates",
            icon: Star
          }
        ]}
        feePlaceholderNotice="[CLIENT TO PROVIDE: current exact fee slabs, EMI provider terms and scholarship percentages for accurate on-page display]"
        comparisonTitle="Online vs Distance vs Correspondence MCA"
        comparisonSubtitle="These terms are often used interchangeably in search, but MUJ's programme specifically follows the online delivery model described below:"
        comparisonColumns={{
          col1: "Factor",
          col2: "MUJ Online MCA",
          col3: "Traditional Distance MCA",
          col4: "Correspondence MCA"
        }}
        comparisonRows={[
          {
            factor: "Delivery",
            thisSpec: "Live online classes, recorded sessions, LMS access, virtual programming labs",
            alt: "Study material by post/email, occasional contact classes",
            alt2: "Study material only, minimal or no live interaction"
          },
          {
            factor: "Recognition",
            thisSpec: "UGC-DEB entitled, equivalent to on-campus MCA",
            alt: "UGC-DEB entitled where approved, but format varies by university",
            alt2: "Often lacks the structured recognition of a UGC-DEB online programme"
          },
          {
            factor: "Best Suited For",
            thisSpec: "Working professionals wanting structured, interactive learning with placement support",
            alt: "Learners who prefer minimal live interaction",
            alt2: "Learners prioritising the lowest possible cost over structure or support"
          }
        ]}
        faqsData={faqsData}
        ctaTitle="Get Complete Manipal University Jaipur Online MCA Programme Information"
        ctaSubtitle="Get details about:"
        ctaChecklist={[
          "Eligibility",
          "EMI Plans & Fees",
          "Specializations and Curriculum",
          "Career Opportunities",
          "Admission Process",
          "UGC-DEB Validity Confirmation"
        ]}
        ctaFormTitle="Get MCA Details"
        ctaFormSubtitle="Our admission counsellor will confirm UGC-DEB approval, monthly EMI options and the right specialization for you."
        ctaButtonText="Get MCA Details"
        ctaMicrocopy="Our admission counsellor will confirm UGC-DEB approval, monthly EMI options and the right specialization for you."
        thankYouMessage="Thank you. Your details have been received. An admission counsellor will contact you within 24 hours with UGC-DEB validity confirmation, EMI options and next steps."
        whatsappUrl={whatsappUrl}
        defaultSpecialization="Online MCA - Manipal University Jaipur"
        specializationOptions={[
          "AI & Data Science",
          "Cloud Computing",
          "Cybersecurity",
          "Comprehensive Emerging Technologies",
          "Not Sure Yet"
        ]}
      />

      {/* ========================================================
          Statutory / Independence Counselling Disclaimer
         ======================================================== */}
      <section className="bg-gray-50 border-t border-gray-200 py-6 mb-16 md:mb-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs text-gray-500 leading-relaxed max-w-4xl mx-auto">
            Marvell Education is a higher education services and admission guidance company. We provide independent counselling support for select university programmes and are not an official university website. Manipal University Jaipur&apos;s name, logo and trademarks belong to the university.
          </p>
        </div>
      </section>

      {/* ========================================================
          Mobile Sticky CTA Footer
         ======================================================== */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-2 z-40 flex items-center gap-2 shadow-[0_-4px_16px_rgba(0,0,0,0.08)]">
        <button
          onClick={() => {
            trackConversion('form_submit', { form_trigger: 'mobile_sticky_get_details_muj', course: 'Online MCA', university: 'MUJ' });
            handleOpenLeadModal('mobile_sticky_get_details_muj');
          }}
          className="flex-1 bg-[#F26522] hover:bg-[#D4551A] text-white py-2.5 px-2 rounded-lg font-bold text-xs flex items-center justify-center gap-1 shadow-sm cursor-pointer"
        >
          <span>Get Details</span>
        </button>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackConversion('whatsapp_click', { course: 'Online MCA', university: 'MUJ' })}
          className="flex-1 bg-[#25D366] text-white py-2.5 px-2 rounded-lg font-bold text-xs text-center flex items-center justify-center gap-1 shadow-sm cursor-pointer"
        >
          <MessageSquare size={14} /> WhatsApp Us
        </a>
        <a
          href="tel:+919986893013"
          onClick={() => trackConversion('call_click', { course: 'Online MCA', university: 'MUJ' })}
          className="flex-1 bg-gray-800 text-white py-2.5 px-2 rounded-lg font-bold text-xs text-center flex items-center justify-center gap-1 shadow-sm font-sans cursor-pointer"
        >
          <Phone size={14} /> Call Now
        </a>
      </div>
    </div>
  );
}

// 18. Detailed FAQs
const faqsData = [
  {
    q: "Q1. Is Manipal University Jaipur's online MCA valid?",
    a: "Yes. MUJ is entitled by the UGC's Distance Education Bureau (UGC-DEB) to offer its MCA programme online, making the degree legally equivalent to a regular, on-campus MCA for employment, government jobs and further studies."
  },
  {
    q: "Q2. What is the fee for MUJ's online MCA?",
    a: "The indicative total fee is approximately Rs. 1,58,000 for the full 2-year programme, payable across 4 semesters at approximately Rs. 39,500 per semester. Confirm the current exact figure with our counselling team, as fees are revised periodically."
  },
  {
    q: "Q3. Is MUJ online MCA the same as a distance or correspondence MCA?",
    a: "Not exactly. MUJ's programme follows an online delivery model with live classes, recorded sessions and an LMS, which is more structured and interactive than a typical distance or correspondence format. See the comparison table above."
  },
  {
    q: "Q4. What specializations does MUJ offer in its online MCA?",
    a: "MUJ offers AI & Data Science, Cloud Computing, Cybersecurity and Comprehensive Emerging Technologies as specialization electives in the final two semesters."
  },
  {
    q: "Q5. What is the eligibility for MUJ's online MCA?",
    a: "A bachelor's degree in any discipline from a recognised university with Mathematics or Statistics at the 10+2 or graduation level, typically with a minimum of 50% aggregate marks (45% for SC/ST candidates)."
  },
  {
    q: "Q6. Is MUJ's online MCA accredited?",
    a: "Manipal University Jaipur is NAAC A+ accredited, and its online MCA programme is UGC-DEB entitled."
  },
  {
    q: "Q7. What is the placement record for MUJ's online MCA?",
    a: "Third-party sources report approximately 86% of MUJ online MCA students placed; we recommend confirming the current placement figure directly with MUJ or our counselling team."
  },
  {
    q: "Q8. Can I get a government job with a MUJ online MCA?",
    a: "Yes, provided MUJ's UGC-DEB entitlement is current at the time you complete the programme. The degree is treated as equivalent to M.Tech by many government and PSU recruiters for eligibility purposes."
  },
  {
    q: "Q9. How is MUJ's online MCA different from Sikkim Manipal University's online MCA?",
    a: "Both are part of the Manipal Group and UGC-DEB entitled. MUJ carries NAAC A+ accreditation at a higher fee (~Rs. 1,58,000), while Sikkim Manipal University offers a lower overall fee (~Rs. 98,000 to Rs. 1,10,000). See our combined MUJ vs SMU comparison page for full details."
  },
  {
    q: "Q10. Is EMI available for MUJ's online MCA fee?",
    a: "Yes. MUJ offers no-cost EMI options, along with scholarships for eligible candidates."
  }
];
