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
  Info
} from 'lucide-react';
import { IMAGES, MCA_HIRING_PARTNERS } from '../data/images';
import { getUniversityMcaEmi, getNextUpcomingMonday } from '../data/universityEmiConfig';

export function Mca() {
  const { openModal, isOpen } = useModal();
  const [hasTriggeredExitIntent, setHasTriggeredExitIntent] = useState(false);

  // SEO Title & Description, Canonical URL, OpenGraph, Keywords + JSON-LD Schema
  useEffect(() => {
    const prevTitle = document.title;
    const metaTitle = "Online MCA Course | UGC-Approved | Compare Fees - Marvell";
    document.title = metaTitle;

    const newDesc = "Explore UGC-DEB approved Online MCA courses from Manipal University Jaipur and Sikkim Manipal University. Compare fees, specializations and apply online.";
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
    const keywordsContent = "online mca | online mca degree | online mca course | mca classes online | online mca classes | distance learning mca | mca correspondence course | mca distance university | online mca program | distance mca | online mca course fees | mca online course fees | online mca colleges | online mca fees | mca online degree | mca online classes | mca online admission | best online mca | online mca best university | distance mca course | best university for online mca | online mca university | mca online course university | mca online fees | mca online university | mca course distance learning | mca apply online | best online mca university | mca online program | best online colleges for mca | best online mca course | mca course apply online | best colleges for mca distance learning | mca 2 years distance learning | online degree mca | mca from distance university | open university mca course | online courses for mca students | online mca is valid | mca online apply";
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
      canonicalLink.setAttribute('href', 'https://marvelleducation.com/online-mca/');
    } else {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      canonicalLink.setAttribute('href', 'https://marvelleducation.com/online-mca/');
      document.head.appendChild(canonicalLink);
    }

    // Course Schema (JSON-LD) listing both MUJ and SMU as providers (Appendix A: CRO Note #12)
    const courseSchema = {
      "@context": "https://schema.org",
      "@type": "Course",
      "name": "Online MCA Course: UGC-Approved, Flexible, and Built for Working Professionals",
      "description": "2-Year UGC-DEB entitled Master of Computer Applications online from Manipal University Jaipur and Sikkim Manipal University. Choose your specialization in AI & Data Science, Cloud Computing or Cybersecurity.",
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
        }
      ],
      "offers": [
        {
          "@type": "Offer",
          "category": "Tuition",
          "price": "158000",
          "priceCurrency": "INR",
          "description": "Manipal University Jaipur Online MCA (NAAC A+)"
        },
        {
          "@type": "Offer",
          "category": "Tuition",
          "price": "98000",
          "priceCurrency": "INR",
          "description": "Sikkim Manipal University Online MCA"
        }
      ],
      "educationalCredentialAwarded": "Master of Computer Applications",
      "timeRequired": "P2Y"
    };

    // FAQPage Schema (JSON-LD) highlighting validity and best university comparison (Appendix A: CRO Note #12)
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
    scriptCourse.id = 'course-schema-mca-general';
    scriptCourse.text = JSON.stringify(courseSchema);
    document.head.appendChild(scriptCourse);

    const scriptFaq = document.createElement('script');
    scriptFaq.type = 'application/ld+json';
    scriptFaq.id = 'faq-schema-mca-general';
    scriptFaq.text = JSON.stringify(faqSchema);
    document.head.appendChild(scriptFaq);

    return () => {
      document.title = prevTitle;
      if (metaDesc && prevDesc) metaDesc.setAttribute('content', prevDesc);
      const cScript = document.getElementById('course-schema-mca-general');
      if (cScript) cScript.remove();
      const fScript = document.getElementById('faq-schema-mca-general');
      if (fScript) fScript.remove();
    };
  }, []);

  // Exit-Intent Trigger (Appendix A: CRO Note #8)
  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (typeof window !== 'undefined' && window.innerWidth < 768) return;
      if (e.clientY <= 0 && !hasTriggeredExitIntent && !isOpen) {
        setHasTriggeredExitIntent(true);
        openModal({
          form_trigger: 'mca_overview_exit_intent',
          course_name: 'Online MCA',
          course_degree: 'Master of Computer Applications',
          title: 'Still comparing online MCA options?',
          subtitle: 'Get a free side-by-side breakdown of fees, specializations and placement support.',
          submitButtonText: 'Apply Online Now',
          page_url: window.location.href
        });
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [hasTriggeredExitIntent, isOpen, openModal]);

  const handleOpenLeadModal = (trigger: string, universityName?: string) => {
    trackConversion('form_submit', { form_trigger: trigger, university: universityName, course: 'Online MCA' });
    openModal({
      form_trigger: trigger,
      course_name: 'Online MCA',
      course_degree: 'Master of Computer Applications',
      university: universityName,
      page_url: window.location.href,
      title: 'Apply Online Now',
      subtitle: 'Get MCA Details: Our admission counsellor will confirm UGC-DEB approval, fees, eligibility and the right university and specialization for you.',
      submitButtonText: 'Apply Online Now'
    });
  };

  const handleDownloadCurriculum = (universityName: string) => {
    trackConversion('form_submit', { form_trigger: 'curriculum_download', university: universityName, course: 'Online MCA' });
    const isSmu = universityName.toLowerCase().includes('sikkim');
    openModal({
      form_trigger: `download_curriculum_${universityName.toLowerCase().replace(/\s+/g, '_')}`,
      course_name: 'Online MCA',
      course_degree: 'Master of Computer Applications',
      university: universityName,
      university_code: isSmu ? 'SMU' : 'MUJ',
      brochure_url: isSmu ? '/brochures/SMU-MCA.pdf' : '/brochures/MUJ-MCA.pdf',
      page_url: window.location.href,
      title: `Download ${universityName} MCA Brochure`,
      subtitle: 'Fill in your details below to receive the detailed semester-wise curriculum PDF.',
      submitButtonText: 'Download Brochure PDF'
    });
  };

  // WhatsApp Pre-filled message (Appendix A: CRO Note #9)
  const whatsappUrl = getWhatsAppURL('Hi, I want to know more about your Online MCA course.');

  return (
    <div className="bg-white min-h-screen">
      {/* ========================================================
          1. Hero Section & 2. Trust Bar & 3. Key Highlights & 4. What is Online MCA
         ======================================================== */}
      <MarketingHero 
        onOpenLeadModal={handleOpenLeadModal}
        title="Online MCA Course:"
        highlightText="UGC-Approved, Flexible, and Built for Working Professionals"
        subtitle="Earn a valid, UGC-DEB entitled Master of Computer Applications online from Manipal University Jaipur or Sikkim Manipal University. Choose your specialization in AI & Data Science, Cloud Computing or Cybersecurity, study while you work, and apply online in minutes."
        specs={[
          "UGC-DEB Entitled",
          "NAAC A+ (MUJ)",
          "Placement Assistance",
          "Easy EMI from ₹4,080/mo"
        ]}
        partnerLogos={[
          { name: "Manipal University Jaipur", logo: IMAGES.mujLogo, id: "muj", title: "Manipal University Jaipur (NAAC A+)" },
          { name: "Sikkim Manipal University", logo: IMAGES.smuLogo, id: "smu", title: "Sikkim Manipal University" }
        ]}
        partnersSubtitle="Why Learners Choose Our Online MCA Programmes: Part of the Manipal Group of Institutions • 150+ Expert Faculty Across Programmes • 20,000+ Active Students Guided • 4.8/5 Average Learner Rating"
        partnerNote="Trust Badges: UGC-DEB Entitled | NAAC A+ (MUJ) | Placement Assistance | Easy No-Cost EMI"
        formTitle="Apply Online Now"
        formSubtitle="Get MCA Details: Our admission counsellor will confirm UGC-DEB approval, monthly EMI plans, eligibility and the right university for you."
        formButtonText="Apply Online Now"
        defaultSpecialization="Online MCA"
        highlightsTitle="Key Highlights"
        highlightsSubtitle="Everything you need to master advanced computing, software engineering, cloud, cybersecurity and AI."
        highlights={[
          {
            title: "UGC-DEB Entitled 2-Year MCA",
            desc: "2-year, UGC-DEB entitled Online MCA, legally equivalent to a regular on-campus MCA, not a correspondence-only degree"
          },
          {
            title: "Choose Top University",
            desc: "Choose between Manipal University Jaipur (NAAC A+) and Sikkim Manipal University (more affordable)"
          },
          {
            title: "4 In-Demand Specializations",
            desc: "Specialize in AI & Data Science, Cloud Computing, Cybersecurity or Data Science in the final two semesters"
          },
          {
            title: "100% Online Application",
            desc: "100% online application process; apply, upload documents and pay fees without visiting a campus"
          },
          {
            title: "Live Interactive & Recorded Sessions",
            desc: "Live interactive classes plus recorded sessions, so working professionals never miss a session"
          },
          {
            title: "Placement Assistance",
            desc: "Dedicated placement assistance and access to recruiter networks across top IT employers"
          },
          {
            title: "Zero-Cost Monthly EMI",
            desc: "Transparent, flexible EMI options starting from approximately Rs. 4,080 per month with zero interest"
          },
          {
            title: "M.Tech Parity for PSUs",
            desc: "Recognised by UGC and treated as equivalent to M.Tech by many government and PSU recruiters"
          }
        ]}
        whyChooseTitle="What is an Online MCA Course?"
        whyChooseSubtitle="A Master of Computer Applications (MCA) is a 2-year postgraduate degree in computer science and applications."
        whyChoose={[
          {
            title: "Complete Online Delivery Without Relocating",
            desc: "An Online MCA delivers the same curriculum through live virtual classes, recorded lectures and a digital learning platform instead of physical classroom attendance, letting working professionals and graduates in any location complete the degree without relocating or pausing their career."
          },
          {
            title: "Live Faculty Interaction & Assessments",
            desc: "Unlike a purely self-study 'distance' or 'correspondence' course, a well-delivered online MCA includes live faculty interaction, structured assessments, hands-on labs and placement support, while still being flexible enough to fit around a full-time job."
          },
          {
            title: "Hands-on Virtual Programming Labs",
            desc: "Practice software development, cloud deployment and data structures in cloud-hosted browser environments with step-by-step guidance."
          },
          {
            title: "Industry-Aligned Specialization Capstone",
            desc: "Build real-world applications in your chosen domain—AI, Cloud, Cybersecurity or Data Analytics—for an impactful portfolio."
          },
          {
            title: "Balanced Schedule for Working Professionals",
            desc: "Weekend and evening live classes coupled with 24/7 recorded lecture archives ensure you never fall behind in work or study."
          }
        ]}
      />

      {/* ========================================================
          5. Is Online MCA Valid? (UGC-DEB Approval Explained)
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
              Is Online MCA Valid? (UGC-DEB Approval Explained)
            </h2>
            <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-6">
              Yes, when pursued through a university entitled by the UGC&apos;s Distance Education Bureau (UGC-DEB) to offer it. Both <strong>Manipal University Jaipur</strong> and <strong>Sikkim Manipal University</strong> are UGC-DEB entitled for their Online MCA programmes, which means the degree:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-6">
              {[
                "Carries the same legal validity and recognition as a regular, on-campus MCA",
                "Is valid for private-sector employment across India",
                "Is valid for government and PSU job applications that require a postgraduate qualification",
                "Is valid for further academic study, including Ph.D admission",
                "Is treated as equivalent to M.Tech by many government and PSU recruiters"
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
                <strong>Advisory:</strong> Always verify a university&apos;s current UGC-DEB entitlement status on the official UGC-DEB website before enrolling anywhere, since approvals are renewed periodically and not every institution advertising an &quot;online MCA&quot; holds current entitlement.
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
        specializationName="Online MCA"
        careerTitle="Career Opportunities After Online MCA"
        careerSubtitle="Explore career pathways, example designations, and indicative annual salary structures for MCA graduates in India."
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
        curriculumSubtitle="Semester-wise structure (indicative; exact subjects vary by university and chosen specialization):"
        semesterData={[
          {
            sem: 1,
            title: "Semester 1: Computer Applications Fundamentals",
            subjects: [
              "Programming fundamentals (C/Java)",
              "Computer Organisation and Architecture",
              "Data Structures and Algorithms",
              "Discrete Mathematics",
              "Database Management Systems"
            ]
          },
          {
            sem: 2,
            title: "Semester 2: Advanced Systems & Web Stack",
            subjects: [
              "Operating Systems",
              "Computer Networks",
              "Design and Analysis of Algorithms",
              "Web Technologies",
              "Software Engineering"
            ]
          },
          {
            sem: 3,
            title: "Semester 3 (Specialization): Core Specialization Subjects",
            isSpecialization: true,
            subjects: [
              "Core subjects for your chosen specialization:",
              "AI & Data Science (Machine learning, deep learning, NLP and data analytics)",
              "Cloud Computing (AWS, Azure, GCP, virtualization & DevOps)",
              "Cybersecurity (Ethical hacking, cryptography, network security & forensics)",
              "Data Science (Statistics, big data analytics and data visualization)"
            ]
          },
          {
            sem: 4,
            title: "Semester 4 (Specialization): Advanced Electives & Capstone Project",
            isSpecialization: true,
            subjects: [
              "Advanced specialization subjects",
              "Industry Capstone Project",
              "Domain Elective I",
              "Domain Elective II",
              "Comprehensive Viva Voce"
            ]
          }
        ]}
        downloadTitle="Compare Our Online MCA Universities & Download Curriculum"
        downloadSubtitle="Choose between Manipal University Jaipur (NAAC A+) and Sikkim Manipal University (more affordable) and download the detailed semester-wise curriculum PDF."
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
          },
          {
            name: "Sikkim Manipal University",
            specialization: "Online MCA (Affordable)",
            logo: IMAGES.smuLogo,
            fallbackLogo: "/images/smu-logo.svg",
            image: IMAGES.smuBuilding,
            accreditation: "UGC-DEB Entitled | Manipal Group Est. 1995",
            duration: "24 Months",
            emi: getUniversityMcaEmi("Sikkim Manipal University"),
            batch: getNextUpcomingMonday(),
            pdfSize: "Download Curriculum"
          }
        ]}
      />

      {/* ========================================================
          8. Compare Our Online MCA Universities (Dedicated Table Card)
         ======================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-[#F26522] block mb-1">
                University Comparison
              </span>
              <h3 className="text-2xl font-extrabold text-[#1A1A1A] mb-2">
                Compare Our Online MCA Universities
              </h3>
              <p className="text-xs sm:text-sm text-gray-600">
                Detailed side-by-side comparison between Manipal University Jaipur (MUJ) and Sikkim Manipal University (SMU).
              </p>
            </div>
            <Link
              to="/courses?category=IT"
              className="inline-flex items-center gap-2 self-start sm:self-auto bg-gray-900 hover:bg-[#F26522] text-white px-4 py-2.5 rounded-lg text-xs font-bold transition-colors shadow-xs"
            >
              <span>Explore All IT Programmes</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="overflow-x-auto rounded-xl border border-gray-200 mb-6">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <th className="py-3.5 px-4 font-bold text-gray-900 w-1/4">Factor</th>
                  <th className="py-3.5 px-4 font-bold text-[#0B1B48] bg-blue-50/40 w-3/8">
                    Manipal University Jaipur (MUJ)
                  </th>
                  <th className="py-3.5 px-4 font-bold text-[#F26522] bg-orange-50/40 w-3/8">
                    Sikkim Manipal University (SMU)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr>
                  <td className="py-3.5 px-4 font-bold text-gray-900 bg-gray-50/30">Accreditation</td>
                  <td className="py-3.5 px-4 text-gray-800">
                    <span className="inline-block px-2 py-0.5 rounded-sm bg-orange-100 text-[#F26522] font-bold text-xs mr-1">
                      NAAC A+ accredited
                    </span>
                    UGC-DEB entitled
                  </td>
                  <td className="py-3.5 px-4 text-gray-800">
                    UGC-entitled, part of the Manipal Group since 1995
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-bold text-gray-900 bg-gray-50/30">Indicative Fee &amp; Monthly EMI</td>
                  <td className="py-3.5 px-4 text-gray-900">
                    <strong>₹1,58,000 (~₹6,580/mo)</strong> <br />
                    <span className="text-xs text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded inline-block mt-0.5">₹39,500 / sem • Zero-Cost EMI</span>
                  </td>
                  <td className="py-3.5 px-4 text-gray-900">
                    <strong>₹98,000 - ₹1,10,000 (~₹4,080/mo)</strong> <br />
                    <span className="text-xs text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded inline-block mt-0.5">₹24,500 / sem • Easy EMI</span>
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-bold text-gray-900 bg-gray-50/30">Specializations</td>
                  <td className="py-3.5 px-4 text-gray-700 leading-relaxed">
                    AI &amp; Data Science, Cloud Computing, Cybersecurity, Comprehensive Emerging Technologies
                  </td>
                  <td className="py-3.5 px-4 text-gray-700 leading-relaxed">
                    AI &amp; Machine Learning, Data Science, Cloud Technology, Cyber Security
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-bold text-gray-900 bg-gray-50/30">Best Suited For</td>
                  <td className="py-3.5 px-4 text-gray-700">
                    Learners prioritising NAAC A+ accreditation and brand recognition
                  </td>
                  <td className="py-3.5 px-4 text-gray-700">
                    Learners prioritising a lower overall fee within the same Manipal Group network
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-bold text-gray-900 bg-gray-50/30">Action</td>
                  <td className="py-3.5 px-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        onClick={() => handleOpenLeadModal('compare_table_muj', 'Manipal University Jaipur')}
                        className="inline-flex items-center gap-1.5 bg-[#0B1B48] hover:bg-[#F26522] text-white px-3.5 py-2 rounded-lg font-bold text-xs transition-colors cursor-pointer"
                      >
                        <span>Apply Online Now</span>
                        <ArrowRight size={13} />
                      </button>
                      <Link
                        to="/it/online-mca-muj"
                        className="text-xs font-semibold text-[#0B1B48] hover:text-[#F26522] hover:underline whitespace-nowrap"
                      >
                        MUJ MCA Page →
                      </Link>
                    </div>
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        onClick={() => handleOpenLeadModal('compare_table_smu', 'Sikkim Manipal University')}
                        className="inline-flex items-center gap-1.5 bg-[#F26522] hover:bg-[#D4551A] text-white px-3.5 py-2 rounded-lg font-bold text-xs transition-colors cursor-pointer"
                      >
                        <span>Apply Online Now</span>
                        <ArrowRight size={13} />
                      </button>
                      <Link
                        to="/online-mca/sikkim-manipal-university/"
                        className="text-xs font-semibold text-[#F26522] hover:text-[#0B1B48] hover:underline whitespace-nowrap"
                      >
                        SMU MCA Page →
                      </Link>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500">
            Fee figures above are indicative, compiled from published third-party sources, and may change. See our dedicated MUJ and SMU pages for full detail, or confirm the current fee structure with our counselling team.
          </p>

          {/* Specializations Available Direct Navigation (Appendix A: CRO Note #13) */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <span className="text-xs font-bold uppercase tracking-wider text-[#F26522] block mb-1">
              Choose Your Specialization
            </span>
            <h4 className="text-lg font-extrabold text-gray-900 mb-1">
              Specializations Available (Final Two Semesters)
            </h4>
            <p className="text-xs text-gray-600 mb-4">
              Choose a specialization in the final two semesters, across either university:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              <Link
                to="/online-mca/artificial-intelligence-machine-learning/"
                className="p-4 rounded-xl border border-gray-200 hover:border-[#F26522] hover:bg-orange-50/30 transition-all flex flex-col justify-between"
              >
                <div>
                  <h5 className="text-sm font-bold text-gray-900 mb-1">AI &amp; Data Science / AI &amp; ML</h5>
                  <p className="text-xs text-gray-600 leading-relaxed mb-3">
                    Machine learning, deep learning, NLP and data analytics.
                  </p>
                </div>
                <span className="text-xs font-bold text-[#F26522] inline-flex items-center gap-1">
                  View Syllabus →
                </span>
              </Link>

              <Link
                to="/online-mca/cloud-computing/"
                className="p-4 rounded-xl border border-gray-200 hover:border-[#F26522] hover:bg-orange-50/30 transition-all flex flex-col justify-between"
              >
                <div>
                  <h5 className="text-sm font-bold text-gray-900 mb-1">Cloud Computing</h5>
                  <p className="text-xs text-gray-600 leading-relaxed mb-3">
                    AWS, Microsoft Azure, Google Cloud, virtualization and DevOps.
                  </p>
                </div>
                <span className="text-xs font-bold text-[#F26522] inline-flex items-center gap-1">
                  View Syllabus →
                </span>
              </Link>

              <Link
                to="/online-mca/cybersecurity/"
                className="p-4 rounded-xl border border-gray-200 hover:border-[#F26522] hover:bg-orange-50/30 transition-all flex flex-col justify-between"
              >
                <div>
                  <h5 className="text-sm font-bold text-gray-900 mb-1">Cybersecurity</h5>
                  <p className="text-xs text-gray-600 leading-relaxed mb-3">
                    Ethical hacking, cryptography, network security and digital forensics.
                  </p>
                </div>
                <span className="text-xs font-bold text-[#F26522] inline-flex items-center gap-1">
                  View Syllabus →
                </span>
              </Link>

              <Link
                to="/online-mca/data-science/"
                className="p-4 rounded-xl border border-gray-200 hover:border-[#F26522] hover:bg-orange-50/30 transition-all flex flex-col justify-between"
              >
                <div>
                  <h5 className="text-sm font-bold text-gray-900 mb-1">Data Science</h5>
                  <p className="text-xs text-gray-600 leading-relaxed mb-3">
                    Statistics, big data analytics and data visualization (standalone at SMU; combined with AI at MUJ).
                  </p>
                </div>
                <span className="text-xs font-bold text-[#F26522] inline-flex items-center gap-1">
                  View Syllabus →
                </span>
              </Link>
            </div>
            <p className="text-[11px] text-gray-500 mt-3 text-center sm:text-left">
              See our dedicated specialization pages for a full syllabus, career breakdown and salary data for each option.
            </p>
          </div>

          {/* Featured Universities Internal Linking (Appendix A: CRO Note #13) */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <span className="text-xs font-bold uppercase tracking-wider text-[#F26522] block mb-1">
              Top University Hubs
            </span>
            <h4 className="text-lg font-extrabold text-gray-900 mb-1">
              Featured Partner Universities for Online MCA
            </h4>
            <p className="text-xs text-gray-600 mb-4">
              Explore dedicated university pages for fee breakdowns, eligibility criteria, and semester structures:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="border border-gray-200 rounded-xl p-4 bg-gray-50/50 hover:border-[#F26522] hover:bg-white transition-all flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-bold bg-orange-100 text-[#F26522] px-2 py-0.5 rounded-full inline-block">
                      NAAC A+ Accredited
                    </span>
                    <span className="text-[11px] font-semibold text-gray-500">~Rs. 39,500 / Sem</span>
                  </div>
                  <h5 className="text-sm font-bold text-gray-900 mb-1">Manipal University Jaipur (MUJ)</h5>
                  <p className="text-xs text-gray-600 mb-3 leading-relaxed">
                    Premier 2-year Online MCA with NAAC A+ accreditation, industry mentorship, virtual programming labs, and recruiter network access.
                  </p>
                </div>
                <div className="flex items-center justify-between gap-2 pt-2 border-t border-gray-100">
                  <button
                    onClick={() => handleOpenLeadModal('featured_card_muj', 'Manipal University Jaipur')}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#F26522] hover:underline cursor-pointer"
                  >
                    <span>Get MCA Details</span>
                    <ArrowRight size={13} />
                  </button>
                  <Link
                    to="/it/online-mca-muj"
                    className="text-xs font-semibold text-[#0B1B48] hover:text-[#F26522] hover:underline"
                  >
                    Explore MUJ MCA Page →
                  </Link>
                </div>
              </div>

              <div className="border border-gray-200 rounded-xl p-4 bg-gray-50/50 hover:border-[#F26522] hover:bg-white transition-all flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full inline-block">
                      Most Affordable
                    </span>
                    <span className="text-[11px] font-semibold text-gray-500">~Rs. 24,500 / Sem</span>
                  </div>
                  <h5 className="text-sm font-bold text-gray-900 mb-1">Sikkim Manipal University (SMU)</h5>
                  <p className="text-xs text-gray-600 mb-3 leading-relaxed">
                    High-value UGC-entitled Online MCA from the pioneer institution with easy EMI options and comprehensive career support.
                  </p>
                </div>
                <div className="flex items-center justify-between gap-2 pt-2 border-t border-gray-100">
                  <button
                    onClick={() => handleOpenLeadModal('featured_card_smu', 'Sikkim Manipal University')}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#F26522] hover:underline cursor-pointer"
                  >
                    <span>Get MCA Details</span>
                    <ArrowRight size={13} />
                  </button>
                  <Link
                    to="/online-mca/sikkim-manipal-university/"
                    className="text-xs font-semibold text-[#0B1B48] hover:text-[#F26522] hover:underline"
                  >
                    Explore SMU MCA Page →
                  </Link>
                </div>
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
          "Graduates and working professionals who want a UGC-recognised postgraduate computing degree without leaving their job",
          "Candidates comparing \"distance MCA,\" \"correspondence MCA\" and \"online MCA\" who want a clear, structured, interactive option",
          "Government and PSU job aspirants who need a postgraduate qualification recognised as equivalent to M.Tech",
          "BCA, B.Sc (IT/CS) and other computing graduates wanting to specialise in AI, cloud or cybersecurity",
          "Candidates who want to compare universities and fees before applying, rather than committing to the first option they find"
        ]}
        learningExperienceItems={[
          "Live interactive classes conducted by qualified faculty",
          "Recorded sessions available for revision, anytime and anywhere",
          "Virtual programming labs and hands-on specialization projects",
          "Access to a Learning Management System (LMS) with e-libraries, discussion boards and quizzes",
          "Mentorship and doubt-resolution support throughout the programme"
        ]}
        facultyTitle="Learn From Faculty Who Bring Industry Computing Into the Classroom"
        facultySubtitle="Guidance from cloud architects, machine learning engineers, cybersecurity practitioners, and experienced academic mentors."
        placementTitle="Placement / Career Support"
        placementSubtitle="End-to-end guidance connecting your practical technical competencies with leading enterprise tech employers:"
        placementPillars={[
          {
            title: "Placement Assistance & Counselling",
            desc: "Placement assistance and career counselling throughout and after the programme."
          },
          {
            title: "Resume & Interview Preparation",
            desc: "Resume building, GitHub portfolio review, and technical interview preparation support."
          },
          {
            title: "Manipal Recruiter Networks",
            desc: "Access to recruiter networks maintained by the Manipal Group of Institutions."
          },
          {
            title: "Specialization Guidance Sessions",
            desc: "Career guidance sessions to help you choose the right specialization and growth trajectory."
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
        hiringDisclaimer="This is an illustrative list based on published industry sources, not a confirmed placement partner list; verify current recruiter tie-ups with each university's placement cell."
      />

      {/* ========================================================
          10. Admission, Fees, Online vs Distance vs Correspondence Comparison, FAQs, Final CTA
         ======================================================== */}
      <MarketingComparisonFaq 
        admissionEligibility={{
          title: "Bachelor's Degree with Mathematics or Statistics at 10+2 or Graduation Level",
          description: "Eligibility: A bachelor's degree in any discipline from a recognised university with Mathematics or Statistics as a subject at 10+2 or graduation level, typically with a minimum of 50% aggregate marks (may vary slightly by university). Candidates without a computing background may need to complete foundation bridge courses."
        }}
        admissionSteps={[
          {
            step: '01',
            title: 'Compare MUJ and SMU on EMI plans, accreditation and specializations',
            subtitle: 'Step 1',
            description: 'Evaluate university options and monthly instalment plans with guidance from our counsellors.',
            icon: Building2,
            badge: 'Step 1'
          },
          {
            step: '02',
            title: 'Choose your preferred specialization for Semesters 3 and 4',
            subtitle: 'Step 2',
            description: 'Choose AI & Data Science, Cloud Computing, Cybersecurity or Data Science.',
            icon: GraduationCap,
            badge: 'Step 2'
          },
          {
            step: '03',
            title: 'Fill out the online application form with your details and documents',
            subtitle: 'Step 3',
            description: 'Submit basic contact details, mark sheets, and degree certificates online.',
            icon: FileText,
            badge: 'Step 3'
          },
          {
            step: '04',
            title: 'Complete the eligibility review',
            subtitle: 'Step 4',
            description: 'University verification of marks and UGC entitlement credentials.',
            icon: UploadCloud,
            badge: 'Step 4'
          },
          {
            step: '05',
            title: 'Pay the semester fee or easy EMI online to confirm admission',
            subtitle: 'Step 5',
            description: 'Pay semester fee or opt for no-cost monthly EMI to receive LMS credentials.',
            icon: CreditCard,
            badge: 'Step 5'
          }
        ]}
        feeHighlights={[
          {
            title: "MUJ Total Fee & EMI: ~Rs. 1,58,000",
            tag: "NAAC A+ • From ~₹6,580/mo",
            description: "Payable across 4 semesters (~Rs. 39,500 per semester) with flexible zero-cost EMI options",
            icon: CreditCard
          },
          {
            title: "SMU Total Fee & EMI: ~Rs. 98,000 - 1,10,000",
            tag: "Affordable • From ~₹4,080/mo",
            description: "Payable across 4 semesters (~Rs. 24,500 to Rs. 27,500 per semester) with easy monthly EMI",
            icon: Sparkles
          },
          {
            title: "Zero-Cost Monthly EMI",
            tag: "Zero Interest",
            description: "Zero-cost EMI and flexible instalment options available across both partner universities",
            icon: ShieldCheck
          },
          {
            title: "Scholarships Available",
            tag: "Merit & North-East",
            description: "Scholarships available for meritorious candidates; SMU also offers scholarships for Sikkim & North-East",
            icon: Star
          }
        ]}
        feePlaceholderNotice="[CLIENT TO PROVIDE: current exact fee slabs, EMI provider terms and scholarship percentages for accurate on-page display]"
        comparisonTitle="Online vs Distance vs Correspondence MCA"
        comparisonSubtitle="These terms are often used interchangeably in search, but they describe different delivery models:"
        comparisonColumns={{
          col1: "Factor",
          col2: "Online MCA (Our Universities)",
          col3: "Traditional Distance MCA",
          col4: "Correspondence / Open University MCA"
        }}
        comparisonRows={[
          {
            factor: "Delivery",
            thisSpec: "Live online classes, recorded sessions, LMS access, virtual labs",
            alt: "Study material by post/email, occasional contact classes",
            alt2: "Study material only, minimal or no live interaction"
          },
          {
            factor: "Recognition",
            thisSpec: "UGC-DEB entitled, equivalent to on-campus MCA",
            alt: "UGC-DEB entitled where approved, but format varies by university",
            alt2: "Varies; open university and correspondence formats can be UGC-recognised but typically offer less structured support"
          },
          {
            factor: "Best Suited For",
            thisSpec: "Working professionals wanting structured, interactive learning with placement support",
            alt: "Learners who prefer minimal live interaction",
            alt2: "Learners prioritising the lowest possible cost over structure or support"
          }
        ]}
        faqsData={faqsData}
        ctaTitle="Apply for Your Online MCA Course Today"
        ctaSubtitle="Compare, evaluate, and enrol in top UGC-DEB entitled online MCA programmes with guidance from our admission counsellors:"
        ctaChecklist={[
          "Compare universities: Manipal University Jaipur (NAAC A+) vs Sikkim Manipal University (affordable)",
          "Confirm UGC-DEB entitlement, monthly EMI options and syllabus with our counsellor",
          "Choose your specialization: AI & Data Science, Cloud Computing or Cybersecurity",
          "Complete your application 100% online"
        ]}
        ctaFormTitle="Apply Online Now"
        ctaFormSubtitle="Our admission counsellor will confirm UGC-DEB approval, monthly EMI plans and the right university for you."
        ctaButtonText="Apply Online Now"
        ctaMicrocopy="Our admission counsellor will confirm UGC-DEB approval, monthly EMI plans and the right university for you."
        thankYouMessage="Thank you. Your details have been received. An admission counsellor will contact you within 24 hours with UGC-DEB validity confirmation, EMI plans and next steps."
        whatsappUrl={whatsappUrl}
        universityOptions={[
          "Manipal University Jaipur (NAAC A+)",
          "Sikkim Manipal University (Affordable)",
          "Help Me Decide"
        ]}
        specializationOptions={[
          "AI & Data Science",
          "Cloud Computing",
          "Cybersecurity",
          "Data Science",
          "Not Sure Yet"
        ]}
        defaultSpecialization="Online MCA"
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
          12. Mobile Sticky CTA Footer (Appendix A: CRO Note #7 & #15)
         ======================================================== */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-2 z-40 flex items-center gap-2 shadow-[0_-4px_16px_rgba(0,0,0,0.08)]">
        <button
          onClick={() => {
            trackConversion('form_submit', { form_trigger: 'mobile_sticky_apply', course: 'Online MCA' });
            handleOpenLeadModal('mobile_sticky_apply');
          }}
          className="flex-1 bg-[#F26522] hover:bg-[#D4551A] text-white py-2.5 px-2 rounded-lg font-bold text-xs flex items-center justify-center gap-1 shadow-sm cursor-pointer"
        >
          <span>Apply Now</span>
        </button>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackConversion('whatsapp_click', { course: 'Online MCA' })}
          className="flex-1 bg-[#25D366] text-white py-2.5 px-2 rounded-lg font-bold text-xs text-center flex items-center justify-center gap-1 shadow-sm cursor-pointer"
        >
          <MessageSquare size={14} /> WhatsApp
        </a>
        <a
          href="tel:+919986893013"
          onClick={() => trackConversion('call_click', { course: 'Online MCA' })}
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
    q: "Q1. Is an online MCA valid in India?",
    a: "Yes, when pursued through a UGC-DEB entitled university such as Manipal University Jaipur or Sikkim Manipal University. The degree carries the same legal validity as a regular, on-campus MCA for employment, government jobs and further studies."
  },
  {
    q: "Q2. What is the difference between online MCA, distance MCA and correspondence MCA?",
    a: "Online MCA typically includes live classes, recorded sessions and an LMS; distance MCA usually relies more on self-study with periodic contact classes; correspondence MCA is largely study-material-only with minimal interaction. All three can be UGC-recognised, but the level of structure and support differs significantly. See the comparison table above."
  },
  {
    q: "Q3. Which is the best online MCA university?",
    a: "Among our partner universities, Manipal University Jaipur offers NAAC A+ accreditation at a higher fee, while Sikkim Manipal University offers a lower overall fee within the same Manipal Group. The \"best\" choice depends on your budget and priorities; we recommend comparing both directly with our counselling team."
  },
  {
    q: "Q4. What are the online MCA course fees?",
    a: "Indicative total fees range from approximately Rs. 98,000 at Sikkim Manipal University to approximately Rs. 1,58,000 at Manipal University Jaipur for the full 2-year programme, both payable in semester-wise instalments with EMI options."
  },
  {
    q: "Q5. How do I apply for an online MCA?",
    a: "You can apply entirely online: compare universities and specializations, fill out the application form with your documents, complete the eligibility review, and pay your first semester fee online to confirm admission. See the Admission Process section above for the full step-by-step."
  },
  {
    q: "Q6. What is the eligibility for an online MCA course?",
    a: "A bachelor's degree in any discipline from a recognised university with Mathematics or Statistics at the 10+2 or graduation level, typically with a minimum of 50% aggregate marks (varies slightly by university)."
  },
  {
    q: "Q7. Can I do MCA through an open university?",
    a: "Yes, several open and public universities (such as IGNOU) offer MCA in distance or online mode. These are typically lower-cost but offer less live interaction and placement support than our partner universities' online MCA programmes. We can help you compare the trade-offs."
  },
  {
    q: "Q8. Is a 2-year distance learning MCA the same duration as an online MCA?",
    a: "Yes. Both online and distance MCA programmes are typically structured as a 2-year, 4-semester postgraduate degree; the difference lies in delivery format (live and interactive versus self-study), not overall duration."
  },
  {
    q: "Q9. What specializations can I choose in an online MCA?",
    a: "Depending on the university, you can specialise in AI & Data Science (or AI & Machine Learning), Cloud Computing, Cybersecurity or standalone Data Science, selected in the final two semesters."
  },
  {
    q: "Q10. Is EMI available for the online MCA course fee?",
    a: "Yes. Both of our partner universities offer EMI and instalment options, along with scholarships for eligible candidates."
  }
];
