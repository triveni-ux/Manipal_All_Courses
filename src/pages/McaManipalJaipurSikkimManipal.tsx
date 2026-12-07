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

export function McaManipalJaipurSikkimManipal() {
  const { openModal, isOpen } = useModal();
  const [hasTriggeredExitIntent, setHasTriggeredExitIntent] = useState(false);

  // SEO Title & Description, Canonical URL, OpenGraph, Keywords + JSON-LD Schema
  useEffect(() => {
    const prevTitle = document.title;
    const metaTitle = "Online MCA from MUJ & SMU | UGC-Approved | Marvell";
    document.title = metaTitle;

    const newDesc = "Compare UGC-DEB approved Online MCA from Manipal University Jaipur and Sikkim Manipal University. Check fees, validity, specializations and EMI.";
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
    const keywordsContent = "best distance education for mca, best distance mca, best university for distance mca, mca distance education best university, mca distance education is valid, online mca is valid, ugc approved online mca, best online mca, best online mca university, best university for online mca, master of computer application online, mca online course university, mca online degree, online mca, online mca best university, online mca course, online mca degree, online mca program, mca distance education fees, mca online course fees, mca online fees, online mca course fees, online mca fees, distance mca, distance mca colleges, master of computer application distance education, mca correspondence course, mca degree distance education, mca distance education, mca distance learning, mca distance university, online mca distance education, manipal university jaipur mca, manipal university jaipur online mca, muj mca, manipal university jaipur mca fees, mca manipal jaipur online";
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
      canonicalLink.setAttribute('href', 'https://marvelleducation.com/online-mca/manipal-jaipur-sikkim-manipal/');
    } else {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      canonicalLink.setAttribute('href', 'https://marvelleducation.com/online-mca/manipal-jaipur-sikkim-manipal/');
      document.head.appendChild(canonicalLink);
    }

    // Course Schema (JSON-LD) listing both MUJ and SMU as providers
    const courseSchema = {
      "@context": "https://schema.org",
      "@type": "Course",
      "name": "UGC-Approved Online MCA from Manipal University Jaipur and Sikkim Manipal University",
      "description": "Compare UGC-DEB approved Online MCA from Manipal University Jaipur and Sikkim Manipal University. Check fees, validity, specializations and EMI.",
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
      "educationalCredentialAwarded": "Master of Computer Applications",
      "timeRequired": "P2Y",
      "hasCourseInstance": {
        "@type": "CourseInstance",
        "courseMode": "Online",
        "courseWorkload": "PT15H"
      },
      "offers": [
        {
          "@type": "Offer",
          "category": "Tuition",
          "price": "158000",
          "priceCurrency": "INR",
          "description": "Total indicative course fee for Manipal University Jaipur Online MCA"
        },
        {
          "@type": "Offer",
          "category": "Tuition",
          "price": "98000",
          "priceCurrency": "INR",
          "description": "Total indicative course fee for Sikkim Manipal University Online MCA"
        }
      ]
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
    scriptCourse.id = 'course-schema-mca-manipal-compare';
    scriptCourse.text = JSON.stringify(courseSchema);
    document.head.appendChild(scriptCourse);

    const scriptFaq = document.createElement('script');
    scriptFaq.type = 'application/ld+json';
    scriptFaq.id = 'faq-schema-mca-manipal-compare';
    scriptFaq.text = JSON.stringify(faqSchema);
    document.head.appendChild(scriptFaq);

    return () => {
      document.title = prevTitle;
      if (metaDesc && prevDesc) metaDesc.setAttribute('content', prevDesc);
      const cScript = document.getElementById('course-schema-mca-manipal-compare');
      if (cScript) cScript.remove();
      const fScript = document.getElementById('faq-schema-mca-manipal-compare');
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
          form_trigger: 'mca_manipal_compare_exit_intent',
          course_name: 'Online MCA',
          course_degree: 'Master of Computer Applications',
          university: 'Manipal University Jaipur & Sikkim Manipal University',
          title: "Still deciding between MUJ and SMU?",
          subtitle: "Get a free side-by-side comparison of fees and specializations.",
          submitButtonText: 'Get Programme Details',
          page_url: window.location.href
        });
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [hasTriggeredExitIntent, isOpen, openModal]);

  const handleOpenLeadModal = (trigger: string, universityName: string = 'Manipal University Jaipur & Sikkim Manipal University') => {
    trackConversion('form_submit', { form_trigger: trigger, university: universityName, course: 'Online MCA' });
    openModal({
      form_trigger: trigger,
      course_name: 'Online MCA',
      course_degree: 'Master of Computer Applications',
      university: universityName,
      page_url: window.location.href,
      title: 'Get Programme Details',
      subtitle: 'Our admission counsellor will confirm UGC-DEB approval, fees, eligibility and the right specialization for you.',
      submitButtonText: 'Get Programme Details'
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
      submitButtonText: 'Download Brochure'
    });
  };

  const whatsappUrl = getWhatsAppURL('Hi, I want to know more about the Online MCA from Manipal University Jaipur and Sikkim Manipal University.');

  return (
    <div className="bg-white min-h-screen">
      {/* ========================================================
          1. Hero Section & 2. Trust Bar & 3. Key Highlights
         ======================================================== */}
      <MarketingHero 
        onOpenLeadModal={() => handleOpenLeadModal('hero_primary_cta')}
        hideTrustBadgesBar={true}
        title="UGC-Approved Online MCA from"
        highlightText="Manipal University Jaipur and Sikkim Manipal University"
        subtitle="Earn a valid, UGC-entitled Master of Computer Applications online, with specializations in AI & Data Science, Cloud Computing and Cybersecurity, from two trusted names in the Manipal Group. Compare MUJ and SMU on fees, curriculum and career outcomes before you choose."
        specs={[
          "UGC-DEB Entitled",
          "NAAC A+ (MUJ)",
          "Placement Assistance",
          "Easy EMI from ₹4,080/mo"
        ]}
        partnerLogos={[
          { name: "Manipal University Jaipur", logo: IMAGES.mujLogo, id: "muj", title: "Manipal University Jaipur (NAAC A+)" },
          { name: "Sikkim Manipal University", logo: IMAGES.smuLogo, id: "smu", title: "Sikkim Manipal University (Established 1995)" }
        ]}
        partnersSubtitle="Our Featured University Partners: Part of the Manipal Group of Institutions • 150+ Expert Faculty Across Programmes • 20,000+ Active Students Guided • 4.8/5 Average Learner Rating"
        partnerNote="Trust badges: UGC-DEB Entitled Programme | NAAC A+ Accredited (MUJ) | AICTE-Approved Institution Network | Placement Assistance | Easy No-Cost EMI"
        formTitle="Get Programme & EMI Details"
        formSubtitle="Our admission counsellor will confirm UGC-DEB approval, monthly EMI plans, eligibility and the right specialization for you."
        formButtonText="Get Programme Details"
        defaultSpecialization="Online MCA"
        highlightsTitle="Key Highlights"
        highlightsSubtitle="Everything you need to compare, evaluate, and enrol in top UGC-DEB entitled online MCA programmes."
        highlights={[
          {
            title: "2-Year UGC-DEB Entitled MCA",
            desc: "2-year, UGC-DEB entitled Online MCA, legally equivalent to a regular on-campus MCA, not a correspondence-only degree"
          },
          {
            title: "Two Manipal Group Universities",
            desc: "Choice of two established Manipal Group universities: Manipal University Jaipur (NAAC A+) and Sikkim Manipal University"
          },
          {
            title: "In-Demand Specializations",
            desc: "Specialize in AI & Data Science, Cloud Computing or Cybersecurity in the final two semesters"
          },
          {
            title: "Interactive & Recorded Sessions",
            desc: "Live interactive classes plus recorded sessions, so working professionals never miss a session"
          },
          {
            title: "Virtual Labs & Real-World Projects",
            desc: "Hands-on virtual labs, real-world projects and a capstone project in your chosen specialization"
          },
          {
            title: "Dedicated Placement Assistance",
            desc: "Dedicated placement assistance and access to recruiter networks"
          },
          {
            title: "Transparent Fees & EMI Options",
            desc: "Transparent fees with semester-wise payment and EMI options on both universities"
          },
          {
            title: "M.Tech Parity for PSUs",
            desc: "Recognised by UGC and treated as equivalent to M.Tech by many government and PSU recruiters"
          }
        ]}
        whyChooseTitle="Why Choose an Online MCA from MUJ or SMU?"
        whyChooseSubtitle="Compare NAAC A+ accreditation and budget-friendly Manipal Group options built for modern software, cloud, and AI careers."
        whyChoose={[
          {
            title: "Manipal Group Legacy Since 1953 / 1995",
            desc: "Both Manipal University Jaipur (NAAC A+) and Sikkim Manipal University carry strong institutional recognition across employers."
          },
          {
            title: "Specialised Tech Tracks",
            desc: "Build deep skills in AI & Data Science, Machine Learning, Cloud Computing, and Cybersecurity in Semesters 3 and 4."
          },
          {
            title: "Side-by-Side Fee Flexibility",
            desc: "Pick NAAC A+ accredited MUJ (~Rs. 1.58L) or value-focused SMU (~Rs. 98K–1.10L) with zero-cost EMI options."
          }
        ]}
      />

      {/* ========================================================
          4. Is Online MCA Valid? (UGC-DEB Approval Explained)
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
              Yes. An Online MCA from a university approved by the UGC&apos;s Distance Education Bureau (UGC-DEB) carries the same legal validity and recognition as a regular, on-campus MCA. Both <strong>Manipal University Jaipur</strong> and <strong>Sikkim Manipal University</strong> are UGC-DEB entitled to offer this programme online, which means:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-6">
              {[
                "The degree is valid for private-sector employment across India",
                "The degree is valid for government and PSU job applications that require a postgraduate qualification",
                "The degree is valid for further academic study, including Ph.D admission",
                "The degree is not a \"correspondence\" or informal certificate; it carries full statutory recognition when the offering university is UGC-DEB entitled"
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
                <strong>Advisory:</strong> Always verify a university&apos;s current UGC-DEB entitlement status on the official UGC-DEB website before enrolling, since approvals are renewed periodically.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          6. Compare MUJ and SMU Online MCA (Dedicated Table Card)
         ======================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 cv-auto">
        <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-[#F26522] block mb-1">
                Direct Comparison
              </span>
              <h3 className="text-2xl font-extrabold text-[#1A1A1A] mb-2">
                Compare MUJ and SMU Online MCA
              </h3>
              <p className="text-xs sm:text-sm text-gray-600">
                Detailed side-by-side comparison between Manipal University Jaipur (MUJ) and Sikkim Manipal University (SMU).
              </p>
            </div>
            <button
              onClick={() => handleOpenLeadModal('compare_header_cta')}
              className="inline-flex items-center gap-2 self-start sm:self-auto bg-[#F26522] hover:bg-[#D4551A] text-white px-5 py-2.5 rounded-lg text-xs font-bold transition-colors shadow-xs cursor-pointer"
            >
              <span>Get Programme Details</span>
              <ArrowRight size={14} />
            </button>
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
                    UGC-entitled, part of the Manipal Group
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-bold text-gray-900 bg-gray-50/30">Indicative Total Fee</td>
                  <td className="py-3.5 px-4 text-gray-900">
                    <strong>Approximately Rs. 1,58,000</strong> <br />
                    <span className="text-xs text-gray-500">(Rs. 39,500 per semester)</span>
                  </td>
                  <td className="py-3.5 px-4 text-gray-900">
                    <strong>Approximately Rs. 98,000 to Rs. 1,10,000</strong> <br />
                    <span className="text-xs text-gray-500">(Rs. 24,500 to Rs. 27,500 per semester)</span>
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
            Fee figures above are indicative, compiled from published third-party sources, and may change. Confirm the current fee structure directly with our counselling team before enrolling.
          </p>

          {/* ========================================================
              7. Specializations Available
             ======================================================== */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <span className="text-xs font-bold uppercase tracking-wider text-[#F26522] block mb-1">
              Choose Your Specialization
            </span>
            <h4 className="text-lg font-extrabold text-gray-900 mb-1">
              Specializations Available
            </h4>
            <p className="text-xs text-gray-600 mb-4">
              Both universities let you choose a specialization in the final two semesters. Popular options include:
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
                  View Specialization Details →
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
                  View Specialization Details →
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
                  View Specialization Details →
                </span>
              </Link>

              <Link
                to="/online-mca/data-science/"
                className="p-4 rounded-xl border border-gray-200 hover:border-[#F26522] hover:bg-orange-50/30 transition-all flex flex-col justify-between"
              >
                <div>
                  <h5 className="text-sm font-bold text-gray-900 mb-1">Data Science</h5>
                  <p className="text-xs text-gray-600 leading-relaxed mb-3">
                    Statistics, big data analytics, predictive modeling and data visualization.
                  </p>
                </div>
                <span className="text-xs font-bold text-[#F26522] inline-flex items-center gap-1">
                  View Specialization Details →
                </span>
              </Link>
            </div>
            <p className="text-[11px] text-gray-500 mt-3 text-center sm:text-left">
              See our dedicated specialization pages for a full syllabus and career breakdown of each option.
            </p>
          </div>

          {/* Featured Universities Cards */}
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
                    High-value UGC-entitled Online MCA from the pioneer distance institution since 1995 with easy EMI options and comprehensive career support.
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
          8. Career Opportunities & 9. Curriculum
         ======================================================== */}
      <MarketingCurriculumSection 
        onDownloadCurriculum={handleDownloadCurriculum}
        specializationName="Online MCA"
        careerTitle="Career Opportunities"
        careerSubtitle="Indicative career pathways, roles, and salary brackets for MCA graduates in India:"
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
        curriculumSubtitle="Semester-wise structure (indicative; specialization subjects vary by chosen elective):"
        semesterData={[
          {
            sem: 1,
            title: "Semester 1",
            subjects: [
              "Programming in C/Java",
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
              "Operating Systems",
              "Computer Networks",
              "Design and Analysis of Algorithms",
              "Web Technologies",
              "Software Engineering",
              "Object-Oriented Programming"
            ]
          },
          {
            sem: 3,
            title: "Semester 3 (Specialization)",
            isSpecialization: true,
            subjects: [
              "Choice of AI & Data Science, Cloud Computing or Cybersecurity core subjects",
              "Cloud Computing Foundations (common elective)"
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
        downloadTitle="Compare Our Online MCA Universities & Download Curriculum"
        downloadSubtitle="Choose between Manipal University Jaipur (NAAC A+) and Sikkim Manipal University (affordable) and download the detailed semester-wise curriculum PDF."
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
          10. Faculty, 11. Who Should Choose, 12. Learning Experience, 15. Placement Support, 16. Hiring Companies
         ======================================================== */}
      <MarketingFacultyTestimonials 
        showVideoTestimonials={false}
        hiringPartnersList={MCA_HIRING_PARTNERS}
        facultyTitle="Learn From Faculty Backed by the Manipal Group's Academic Network"
        facultySubtitle="Guidance from cloud architects, data scientists, cybersecurity practitioners, and experienced academic coordinators."
        genericFacultyList={[
          {
            role: "Programme Faculty - Core Computing",
            desc: "Experienced faculty teaching programming, data structures and systems subjects across both universities."
          },
          {
            role: "Specialization Faculty",
            desc: "Practitioners with industry experience in AI, cloud or cybersecurity, teaching applied, project-based modules."
          },
          {
            role: "Programme Coordinators",
            desc: "Dedicated coordinators (typically Ph.D/M.Tech qualified) overseeing curriculum delivery and student progress."
          },
          {
            role: "Academic Mentor",
            desc: "Dedicated mentor for doubt resolution, assignment guidance and semester progress tracking."
          }
        ]}
        facultyPlaceholderNotice="[PLACEHOLDER - replace with real faculty names, photographs and designations from MUJ and SMU before publishing.]"
        whoShouldChooseItems={[
          "Graduates and working professionals who want a UGC-recognised postgraduate computing degree without leaving their job",
          "Candidates who searched for \"distance MCA\" or \"correspondence MCA\" but want a more structured, interactive online format instead",
          "Government and PSU job aspirants who need a postgraduate qualification recognised as equivalent to M.Tech",
          "BCA, B.Sc (IT/CS) and other computing graduates wanting to specialise in AI, cloud or cybersecurity",
          "Candidates comparing Manipal Group universities on fees and choosing between MUJ and SMU specifically"
        ]}
        learningExperienceItems={[
          "Live interactive classes conducted by qualified faculty",
          "Recorded sessions available for revision, anytime and anywhere",
          "Virtual programming labs and hands-on specialization projects",
          "Access to a Learning Management System (LMS) with e-libraries, discussion boards and quizzes",
          "Additional certifications and benefits (Coursera access, Microsoft certifications) at select universities",
          "Mentorship and doubt-resolution support throughout the programme"
        ]}
        placementTitle="Placement / Career Support"
        placementSubtitle="End-to-end guidance connecting your practical technical competencies with recruiter networks:"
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
            desc: "MUJ reports approximately 86% of Online MCA students placed (per third-party sources; confirm current figure before publishing)"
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
          5. Online vs Distance vs Correspondence MCA & 13. Admission & 14. Fees & 18. FAQs & 19. Final CTA
         ======================================================== */}
      <MarketingComparisonFaq 
        admissionEligibility={{
          title: "Bachelor's Degree with Mathematics or Statistics at 10+2 or Graduation Level",
          description: "Eligibility: A bachelor's degree in any discipline from a recognised university with Mathematics or Statistics as a subject at 10+2 or graduation level, typically with a minimum of 50% aggregate marks (45% for SC/ST candidates at some universities; varies by university). Candidates without a computing background may need to complete foundation bridge courses."
        }}
        admissionSteps={[
          {
            step: '01',
            title: 'Choose your university (MUJ or SMU)',
            subtitle: 'Step 1',
            description: 'Evaluate university options with guidance from our admission counsellors based on accreditation and fee budget.',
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
            description: 'Submit your contact information, academic mark sheets and identity documents online.',
            icon: FileText,
            badge: 'Step 3'
          },
          {
            step: '04',
            title: 'Complete the eligibility and (where applicable) merit review',
            subtitle: 'Step 4',
            description: 'University verification of qualifying graduation degree and mathematics background.',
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
            description: "Payable across 4 semesters (approximately Rs. 39,500 per semester) with zero-cost EMI options",
            icon: CreditCard
          },
          {
            title: "SMU Total Fee & EMI: ~Rs. 98,000 - 1,10,000",
            tag: "Affordable • From ~₹4,080/mo",
            description: "Payable across 4 semesters (approximately Rs. 24,500 to Rs. 27,500 per semester) with easy monthly EMI",
            icon: Sparkles
          },
          {
            title: "Zero-Cost Monthly EMI",
            tag: "Flexible",
            description: "No-cost EMI options available on both universities with zero interest to ease payment",
            icon: ShieldCheck
          },
          {
            title: "Scholarships Available",
            tag: "Merit & North-East",
            description: "Scholarships available for meritorious candidates; SMU also offers scholarships for candidates from Sikkim and the North-East",
            icon: Star
          }
        ]}
        feePlaceholderNotice="[CLIENT TO PROVIDE: current exact fee slabs, EMI provider terms and scholarship percentages for accurate on-page display]"
        comparisonTitle="Online vs Distance vs Correspondence MCA"
        comparisonSubtitle="These three terms are often used interchangeably in search, but they describe different delivery models. Here is how they actually compare:"
        comparisonColumns={{
          col1: "Factor",
          col2: "Online MCA (MUJ / SMU)",
          col3: "Traditional Distance MCA",
          col4: "Correspondence MCA"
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
        ctaTitle="Get Complete Online MCA Programme Information (MUJ and SMU)"
        ctaSubtitle="Get details about:"
        ctaChecklist={[
          "Eligibility",
          "EMI Plans & Fees at MUJ and SMU",
          "Specializations and Curriculum",
          "Career Opportunities",
          "Admission Process",
          "UGC-DEB Validity Confirmation"
        ]}
        ctaFormTitle="Get MCA Details"
        ctaFormSubtitle="Our admission counsellor will confirm UGC-DEB approval, monthly EMI options and the right specialization for you."
        ctaButtonText="Get Details"
        ctaMicrocopy="Our admission counsellor will confirm UGC-DEB approval, monthly EMI options and the right specialization for you."
        thankYouMessage="Thank you. Your details have been received. An admission counsellor will contact you within 24 hours with UGC-DEB validity confirmation, EMI options and next steps."
        whatsappUrl={whatsappUrl}
        universityOptions={[
          "Manipal University Jaipur (MUJ)",
          "Sikkim Manipal University (SMU)",
          "Help Me Decide"
        ]}
        defaultSpecialization="Online MCA"
      />

      {/* ========================================================
          Statutory / Independence Counselling Disclaimer
         ======================================================== */}
      <section className="bg-gray-50 border-t border-gray-200 py-6 mb-16 md:mb-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs text-gray-500 leading-relaxed max-w-4xl mx-auto">
            Marvell Education is a higher education services and admission guidance company. We provide independent counselling support for select university programmes and are not an official university website. All university names, logos and trademarks belong to their respective owners.
          </p>
        </div>
      </section>

      {/* ========================================================
          Mobile Sticky CTA Footer (Appendix A: CRO Note #7)
         ======================================================== */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-2 z-40 flex items-center gap-2 shadow-[0_-4px_16px_rgba(0,0,0,0.08)]">
        <button
          onClick={() => {
            trackConversion('form_submit', { form_trigger: 'mobile_sticky_get_details', course: 'Online MCA', university: 'MUJ & SMU' });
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
          onClick={() => trackConversion('whatsapp_click', { course: 'Online MCA', university: 'MUJ & SMU' })}
          className="flex-1 bg-[#25D366] text-white py-2.5 px-2 rounded-lg font-bold text-xs text-center flex items-center justify-center gap-1 shadow-sm cursor-pointer"
        >
          <MessageSquare size={14} /> WhatsApp
        </a>
        <a
          href="tel:+919986893013"
          onClick={() => trackConversion('call_click', { course: 'Online MCA', university: 'MUJ & SMU' })}
          className="flex-1 bg-gray-800 text-white py-2.5 px-2 rounded-lg font-bold text-xs text-center flex items-center justify-center gap-1 shadow-sm font-sans cursor-pointer"
        >
          <Phone size={14} /> Call
        </a>
      </div>
    </div>
  );
}

// 18. Detailed FAQs
const faqsData = [
  {
    q: "Q1. Is an online MCA valid in India?",
    a: "Yes. An Online MCA from a UGC-DEB entitled university, such as Manipal University Jaipur or Sikkim Manipal University, carries the same legal validity as a regular, on-campus MCA for employment, government jobs and further studies."
  },
  {
    q: "Q2. Is online MCA the same as distance MCA or correspondence MCA?",
    a: "Not exactly. All three can be UGC-recognised, but online MCA typically includes live classes, recorded sessions and an LMS, while distance and correspondence formats usually rely more on self-study with limited live interaction. See the comparison table above for details."
  },
  {
    q: "Q3. Which is the best university for online MCA, MUJ or SMU?",
    a: "Both are UGC-DEB entitled options from the Manipal Group. MUJ offers NAAC A+ accreditation at a higher fee, while SMU offers a lower overall fee within the same group. The better fit depends on your budget and priorities; our counselling team can help you compare directly."
  },
  {
    q: "Q4. What is the MCA fees at Manipal University Jaipur?",
    a: "The indicative total fee for MUJ's Online MCA is approximately Rs. 1,58,000, payable across 4 semesters. Confirm the current exact figure with our counselling team, as fees are revised periodically."
  },
  {
    q: "Q5. What is the online MCA course fees at Sikkim Manipal University?",
    a: "The indicative total fee for SMU's Online MCA is approximately Rs. 98,000 to Rs. 1,10,000, payable across 4 semesters. Confirm the current exact figure with our counselling team."
  },
  {
    q: "Q6. What is the eligibility for online MCA?",
    a: "A bachelor's degree in any discipline from a recognised university with Mathematics or Statistics at the 10+2 or graduation level, typically with a minimum of 50% aggregate marks (varies slightly by university)."
  },
  {
    q: "Q7. What specializations can I choose in this online MCA?",
    a: "Both MUJ and SMU offer specializations in AI & Data Science (or AI & Machine Learning), Cloud Computing and Cybersecurity, selected in the final two semesters."
  },
  {
    q: "Q8. Is UGC approval the same as UGC-DEB entitlement?",
    a: "For distance and online postgraduate programmes, the relevant approval is UGC-DEB (Distance Education Bureau) entitlement, which is what makes an online degree from an entitled university legally equivalent to an on-campus degree. Always check a university's current entitlement status on the official UGC-DEB website."
  },
  {
    q: "Q9. Can I get a government job with an online MCA?",
    a: "Yes, provided the offering university is UGC-DEB entitled at the time you complete the programme. The degree is treated as equivalent to M.Tech by many government and PSU recruiters for eligibility purposes."
  },
  {
    q: "Q10. Is EMI available for the programme fee?",
    a: "Yes. Both MUJ and SMU offer EMI and instalment options, along with scholarships for eligible candidates."
  }
];
