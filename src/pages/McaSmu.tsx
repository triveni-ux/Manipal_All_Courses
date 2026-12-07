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
  Gift
} from 'lucide-react';
import { IMAGES, MCA_HIRING_PARTNERS } from '../data/images';
import { getUniversityMcaEmi, getNextUpcomingMonday } from '../data/universityEmiConfig';

export function McaSmu() {
  const { openModal, isOpen } = useModal();
  const [hasTriggeredExitIntent, setHasTriggeredExitIntent] = useState(false);

  // SEO Title & Description, Canonical URL, OpenGraph, Keywords + JSON-LD Schema
  useEffect(() => {
    const prevTitle = document.title;
    const metaTitle = "Sikkim Manipal University Online MCA | Fees & Eligibility";
    document.title = metaTitle;

    const newDesc = "Explore SMU's UGC-DEB entitled Online/Distance MCA. Check fees, eligibility, specializations and reviews. Get free counselling from Marvell Education.";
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
    const keywordsContent = "sikkim manipal university distance mca, sikkim manipal university online mca, smu distance mca, smu distance mca fees, mca sikkim manipal university, sikkim manipal university mca fees, sikkim manipal university mca distance learning, sikkim manipal university distance mca fees, mca distance education sikkim manipal university, sikkim manipal mca, distance mca from sikkim manipal university, mca distance learning from sikkim manipal university, mca from sikkim manipal university reviews, mca sikkim manipal university fees, sikkim manipal distance mca, sikkim manipal university mca course, sikkim manipal university mca eligibility, sikkim manipal university mca fee structure, online mca sikkim manipal university";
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
      canonicalLink.setAttribute('href', 'https://marvelleducation.com/online-mca/sikkim-manipal-university/');
    } else {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      canonicalLink.setAttribute('href', 'https://marvelleducation.com/online-mca/sikkim-manipal-university/');
      document.head.appendChild(canonicalLink);
    }

    // Course Schema (JSON-LD) - Appendix A: Note #12
    const courseSchema = {
      "@context": "https://schema.org",
      "@type": "Course",
      "name": "Sikkim Manipal University Online MCA",
      "description": "Explore SMU's UGC-DEB entitled Online/Distance MCA. Check fees, eligibility, specializations and reviews. Get free counselling from Marvell Education.",
      "keywords": keywordsContent,
      "provider": {
        "@type": "CollegeOrUniversity",
        "name": "Sikkim Manipal University",
        "sameAs": "https://smu.edu.in"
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
        "price": "98000",
        "priceCurrency": "INR",
        "description": "Total indicative course fee for Sikkim Manipal University Online MCA (~Rs. 98,000 to Rs. 1,10,000)"
      }
    };

    // FAQPage Schema (JSON-LD) - Appendix A: Note #12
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
    scriptCourse.id = 'course-schema-mca-smu';
    scriptCourse.text = JSON.stringify(courseSchema);
    document.head.appendChild(scriptCourse);

    const scriptFaq = document.createElement('script');
    scriptFaq.type = 'application/ld+json';
    scriptFaq.id = 'faq-schema-mca-smu';
    scriptFaq.text = JSON.stringify(faqSchema);
    document.head.appendChild(scriptFaq);

    return () => {
      document.title = prevTitle;
      if (metaDesc && prevDesc) metaDesc.setAttribute('content', prevDesc);
      const cScript = document.getElementById('course-schema-mca-smu');
      if (cScript) cScript.remove();
      const fScript = document.getElementById('faq-schema-mca-smu');
      if (fScript) fScript.remove();
    };
  }, []);

  // Exit-Intent Trigger - Appendix A: CRO Note #8
  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (typeof window !== 'undefined' && window.innerWidth < 768) return;
      if (e.clientY <= 0 && !hasTriggeredExitIntent && !isOpen) {
        setHasTriggeredExitIntent(true);
        openModal({
          form_trigger: 'mca_smu_exit_intent',
          course_name: 'Online MCA',
          course_degree: 'Master of Computer Applications',
          university: 'Sikkim Manipal University',
          university_code: 'SMU',
          title: "Still exploring SMU's Online MCA?",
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
    trackConversion('form_submit', { form_trigger: trigger, university: 'Sikkim Manipal University', course: 'Online MCA' });
    openModal({
      form_trigger: trigger,
      course_name: 'Online MCA',
      course_degree: 'Master of Computer Applications',
      university: 'Sikkim Manipal University',
      university_code: 'SMU',
      page_url: window.location.href,
      title: 'Get Programme Details',
      subtitle: 'Our admission counsellor will confirm UGC-DEB approval, current SMU fees, eligibility and the right specialization for you.',
      submitButtonText: 'Get Programme Details'
    });
  };

  const handleDownloadCurriculum = () => {
    trackConversion('form_submit', { form_trigger: 'download_curriculum_smu', university: 'Sikkim Manipal University', course: 'Online MCA' });
    openModal({
      form_trigger: 'download_curriculum_smu',
      course_name: 'Online MCA',
      course_degree: 'Master of Computer Applications',
      university: 'Sikkim Manipal University',
      university_code: 'SMU',
      brochure_url: '/brochures/SMU-MCA.pdf',
      page_url: window.location.href,
      title: 'Download Sikkim Manipal University MCA Brochure',
      subtitle: 'Fill in your details below to receive the detailed semester-wise curriculum PDF.',
      submitButtonText: 'Download Brochure'
    });
  };

  // WhatsApp Pre-filled Message - Appendix A: CRO Note #9
  const whatsappUrl = getWhatsAppURL('Hi, I want to know more about the Online MCA from Sikkim Manipal University.');

  return (
    <div className="bg-white min-h-screen">
      {/* ========================================================
          1. Hero Section & 2. Trust Bar & 3. Key Highlights
         ======================================================== */}
      <MarketingHero 
        onOpenLeadModal={() => handleOpenLeadModal('smu_hero_cta')}
        hideWhyChoose={true}
        courseName="Online MCA"
        courseDegree="Master of Computer Applications"
        universityName="Sikkim Manipal University"
        universityCode="SMU"
        title="Sikkim Manipal University (SMU) Online MCA,"
        highlightText="UGC-DEB Entitled and Affordable"
        subtitle="Earn a valid, UGC-DEB entitled Master of Computer Applications online from Sikkim Manipal University, part of the Manipal Group and one of India's most established distance and online education providers since 1995. Specialize in AI & Machine Learning, Data Science, Cloud Technology or Cyber Security while you continue to work."
        specs={[
          "UGC-DEB Entitled",
          "Part of the Manipal Group",
          "Placement Assistance",
          "Easy EMI from ₹4,080/mo"
        ]}
        partnerLogos={[
          {
            name: "Sikkim Manipal University",
            logo: IMAGES.smuLogo,
            id: "smu",
            title: "Sikkim Manipal University (Established 1995)"
          }
        ]}
        partnersSubtitle="Sikkim Manipal University at a Glance: Established Distance and Online Education Provider Since 1995 • Part of the Manipal Group of Institutions • 150+ Expert Faculty Across Programmes • Global Alumni Network Access for Online Learners"
        partnerNote="Trust badges: UGC-DEB Entitled | Part of the Manipal Group | Placement Assistance | Easy No-Cost EMI"
        formTitle="Get Programme & EMI Details"
        formSubtitle="Our admission counsellor will confirm UGC-DEB approval, monthly EMI plans, eligibility and the right specialization for you."
        formButtonText="Get Programme Details"
        defaultSpecialization="Online MCA - Sikkim Manipal University"
        highlightsTitle="Key Highlights"
        highlightsSubtitle="Everything you need to advance into high-paying software engineering, data science, cloud and cybersecurity roles."
        highlights={[
          {
            title: "Established Since 1995",
            desc: "2-year, UGC-DEB entitled Online MCA from Sikkim Manipal University, one of India's longest-established distance and online education providers"
          },
          {
            title: "4 Industry Specializations",
            desc: "Specialize in AI & Machine Learning, Data Science, Cloud Technology or Cyber Security in the final two semesters"
          },
          {
            title: "Affordable Manipal Group Degree",
            desc: "Among the most affordable Online MCA options within the prestigious Manipal Group of Institutions"
          },
          {
            title: "Live Interactive & Recorded Classes",
            desc: "Live interactive classes plus recorded sessions, so working professionals never miss a session"
          },
          {
            title: "Exhaustive Digital Library & LMS",
            desc: "Access to an exhaustive e-library, video lectures, virtual simulations and self-assessment quizzes"
          },
          {
            title: "Placement Support & Alumni Network",
            desc: "Dedicated placement assistance and access to the SMU global alumni network"
          },
          {
            title: "Scholarships for North-East",
            desc: "Scholarships available for candidates from Sikkim and the North-East, in addition to merit-based scholarships"
          },
          {
            title: "M.Tech Parity for PSUs",
            desc: "Recognised by UGC and treated as equivalent to M.Tech by many government and PSU recruiters"
          }
        ]}
      />

      {/* ========================================================
          4. Is SMU's Online MCA Valid? (UGC-DEB Approval Explained)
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
              Is SMU&apos;s Online MCA Valid? (UGC-DEB Approval Explained)
            </h2>
            <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-6">
              Yes. <strong>Sikkim Manipal University</strong> is entitled by the UGC&apos;s Distance Education Bureau (UGC-DEB) to offer its MCA programme in online and distance mode. This means the degree:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-6">
              {[
                "Carries the same legal validity and recognition as a regular, on-campus MCA",
                "Is valid for private-sector employment across India",
                "Is valid for government and PSU job applications that require a postgraduate qualification",
                "Is valid for further academic study, including Ph.D admission",
                "Is recognised at par with any other on-campus MCA degree, including alumni network privileges"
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
                <strong>Advisory:</strong> Always verify SMU&apos;s current UGC-DEB entitlement status on the official UGC-DEB website before enrolling, since approvals are renewed periodically.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          5. Online vs Distance vs Correspondence MCA at SMU
         ======================================================== */}
      <section className="py-12 bg-gray-50 border-b border-gray-200 cv-auto">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-[#F26522] block mb-1">
              Format Clarification
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1B48] mb-3">
              Online vs Distance vs Correspondence MCA at SMU
            </h2>
            <p className="text-xs sm:text-sm text-gray-600">
              SMU is one of the few universities whose programme is marketed under both &quot;distance&quot; and &quot;online&quot; terminology, since it has offered distance education since 1995 and has since moved its delivery online. Here is what that means in practice today:
            </p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-xs mb-6">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-100/70">
                  <th className="py-3.5 px-4 font-bold text-gray-900 w-1/4">Factor</th>
                  <th className="py-3.5 px-4 font-bold text-[#F26522] bg-orange-50/60 w-1/3">
                    SMU&apos;s Current Online MCA
                  </th>
                  <th className="py-3.5 px-4 font-bold text-gray-700 w-1/4">
                    Older-Style Distance MCA (Historical)
                  </th>
                  <th className="py-3.5 px-4 font-bold text-gray-500 w-1/4">
                    Correspondence MCA
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr>
                  <td className="py-3.5 px-4 font-bold text-gray-900 bg-gray-50/40">Delivery</td>
                  <td className="py-3.5 px-4 text-gray-900 font-medium bg-orange-50/20">
                    Live online classes, recorded videos, e-books, interactive assessments via a digital learning portal
                  </td>
                  <td className="py-3.5 px-4 text-gray-600">
                    Printed study material by post, occasional contact classes
                  </td>
                  <td className="py-3.5 px-4 text-gray-500">
                    Study material only, minimal or no live interaction
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-bold text-gray-900 bg-gray-50/40">Recognition</td>
                  <td className="py-3.5 px-4 text-gray-900 font-medium bg-orange-50/20">
                    UGC-DEB entitled, equivalent to on-campus MCA
                  </td>
                  <td className="py-3.5 px-4 text-gray-600">
                    UGC-DEB entitled where approved, but less interactive by design
                  </td>
                  <td className="py-3.5 px-4 text-gray-500">
                    Often lacks the structured recognition of a UGC-DEB online programme
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-bold text-gray-900 bg-gray-50/40">Best Suited For</td>
                  <td className="py-3.5 px-4 text-gray-900 font-medium bg-orange-50/20">
                    Working professionals wanting structured, interactive learning with placement support at an affordable fee
                  </td>
                  <td className="py-3.5 px-4 text-gray-600">
                    Learners who prefer minimal live interaction
                  </td>
                  <td className="py-3.5 px-4 text-gray-500">
                    Learners prioritising the lowest possible cost over structure or support
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-xs sm:text-sm text-blue-950 leading-relaxed flex items-start gap-3">
            <Info size={18} className="text-blue-700 shrink-0 mt-0.5" />
            <p>
              If you searched for &quot;<strong>SMU distance MCA</strong>,&quot; note that Sikkim Manipal University&apos;s current MCA is delivered through the same modern online format described above; &quot;distance&quot; and &quot;online&quot; refer to the same UGC-DEB entitled programme in SMU&apos;s case, not two separate offerings.
            </p>
          </div>
        </div>
      </section>

      {/* ========================================================
          6. Why Choose SMU for Your Online MCA?
         ======================================================== */}
      <section className="py-14 bg-white border-b border-gray-200 cv-auto">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-[#F26522] block mb-1">
              Institutional Strengths
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1B48] mb-3">
              Why Choose SMU for Your Online MCA?
            </h2>
            <p className="text-xs sm:text-sm text-gray-600">
              Key advantages that make Sikkim Manipal University a premier choice for computer application aspirants:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="p-5 rounded-2xl border border-gray-200 bg-gray-50/50 hover:border-[#F26522] hover:bg-white transition-all shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-orange-100 text-[#F26522] flex items-center justify-center mb-3">
                <Clock size={20} />
              </div>
              <h3 className="text-base font-bold text-gray-900 mb-2">
                One of India&apos;s Most Established Distance Education Providers
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                SMU has offered distance and online education since 1995, giving it a long track record in remote learning delivery specifically, not just a recent pivot online.
              </p>
            </div>

            <div className="p-5 rounded-2xl border border-gray-200 bg-gray-50/50 hover:border-[#F26522] hover:bg-white transition-all shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-3">
                <DollarSign size={20} />
              </div>
              <h3 className="text-base font-bold text-gray-900 mb-2">
                Among the Most Affordable Options in the Manipal Group
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed mb-3">
                SMU&apos;s Online MCA fee is meaningfully lower than Manipal University Jaipur&apos;s, making it a strong choice for cost-conscious learners who still want Manipal Group recognition.
              </p>
              <Link to="/online-mca/" className="text-xs font-bold text-[#F26522] hover:underline inline-flex items-center gap-1">
                Compare MUJ vs SMU Online MCA →
              </Link>
            </div>

            <div className="p-5 rounded-2xl border border-gray-200 bg-gray-50/50 hover:border-[#F26522] hover:bg-white transition-all shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center mb-3">
                <Building2 size={20} />
              </div>
              <h3 className="text-base font-bold text-gray-900 mb-2">
                Part of the Trusted Manipal Group
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                SMU benefits from the shared academic infrastructure, high academic standards, and brand recognition of the wider Manipal Group of Institutions.
              </p>
            </div>

            <div className="p-5 rounded-2xl border border-gray-200 bg-gray-50/50 hover:border-[#F26522] hover:bg-white transition-all shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center mb-3">
                <Laptop size={20} />
              </div>
              <h3 className="text-base font-bold text-gray-900 mb-2">
                In-Demand Specializations
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Choose from AI &amp; Machine Learning, Data Science, Cloud Technology or Cyber Security, aligned with current industry hiring and high-growth job roles.
              </p>
            </div>

            <div className="p-5 rounded-2xl border border-gray-200 bg-gray-50/50 hover:border-[#F26522] hover:bg-white transition-all shadow-xs md:col-span-2 lg:col-span-2">
              <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center mb-3">
                <Gift size={20} />
              </div>
              <h3 className="text-base font-bold text-gray-900 mb-2">
                Scholarships for Sikkim and North-East Candidates
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                In addition to merit-based scholarships, SMU offers dedicated scholarship support for candidates from Sikkim and the North-East, significantly reducing the total cost of acquiring an accredited postgraduate IT qualification.
              </p>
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
              Career Tracks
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
                <h3 className="text-sm font-bold text-gray-900 mb-1">AI &amp; Machine Learning</h3>
                <p className="text-xs text-gray-600 leading-relaxed mb-3">
                  Machine learning algorithms, deep learning and natural language processing (NLP).
                </p>
              </div>
              <span className="text-xs font-bold text-[#F26522] inline-flex items-center gap-1">
                View Specialization Details →
              </span>
            </Link>

            <Link
              to="/online-mca/data-science/"
              className="p-5 rounded-xl border border-gray-200 bg-white hover:border-[#F26522] hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700 bg-blue-100 px-2.5 py-0.5 rounded-full inline-block mb-2">
                  Analytics Track
                </span>
                <h3 className="text-sm font-bold text-gray-900 mb-1">Data Science</h3>
                <p className="text-xs text-gray-600 leading-relaxed mb-3">
                  Statistical computing, big data analytics, predictive modeling and data visualization.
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
                <h3 className="text-sm font-bold text-gray-900 mb-1">Cloud Technology</h3>
                <p className="text-xs text-gray-600 leading-relaxed mb-3">
                  Cloud architecture, AWS/Azure virtualization, containers and DevOps fundamentals.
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
                <h3 className="text-sm font-bold text-gray-900 mb-1">Cyber Security</h3>
                <p className="text-xs text-gray-600 leading-relaxed mb-3">
                  Ethical hacking, applied cryptography, network security and digital forensics.
                </p>
              </div>
              <span className="text-xs font-bold text-[#F26522] inline-flex items-center gap-1">
                View Specialization Details →
              </span>
            </Link>
          </div>
          <p className="text-[11px] text-gray-500 text-center mb-6">
            See our dedicated specialization pages for a full syllabus and career breakdown of each option.
          </p>

          {/* Internal Linking: Compare MUJ vs SMU (Appendix A: CRO Note #13) */}
          <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-orange-50 via-white to-orange-50/70 border border-orange-200/90 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-2xs">
            <div className="text-center sm:text-left">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#F26522] bg-orange-100 px-2.5 py-0.5 rounded-full inline-block mb-1.5">
                University Comparison Guide
              </span>
              <p className="text-sm sm:text-base font-bold text-[#0B1B48]">
                Comparing Sikkim Manipal University with Manipal University Jaipur?
              </p>
              <p className="text-xs text-gray-600 mt-1 max-w-2xl">
                Evaluate side-by-side fees (~Rs. 98K vs ~Rs. 1.58L), NAAC A+ vs established distance heritage, curriculum depth, and recruiter ecosystems.
              </p>
            </div>
            <Link
              to="/online-mca/"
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
        careerSubtitle="Indicative career pathways, roles, and salary brackets for SMU Online MCA graduates:"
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
        curriculumSubtitle="Semester-wise structure at SMU (indicative; specialization subjects vary by chosen elective):"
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
              "Choice of AI & Machine Learning, Data Science, Cloud Technology or Cyber Security core subjects"
            ]
          },
          {
            sem: 4,
            title: "Semester 4 (Specialization)",
            isSpecialization: true,
            subjects: [
              "Advanced specialization subjects",
              "Capstone Project",
              "Domain Elective I",
              "Domain Elective II"
            ]
          }
        ]}
        downloadTitle="Download Sikkim Manipal University Online MCA Curriculum"
        downloadSubtitle="Get the official semester-wise curriculum PDF along with course electives, lab requirements, and grading criteria."
        universities={[
          {
            name: "Sikkim Manipal University",
            specialization: "Online MCA (UGC-DEB Entitled & Affordable)",
            logo: IMAGES.smuLogo,
            fallbackLogo: "/images/smu-logo.svg",
            image: IMAGES.smuBuilding,
            accreditation: "UGC-DEB Entitled | Manipal Group Est. 1995",
            duration: "24 Months",
            emi: getUniversityMcaEmi("Sikkim Manipal University"),
            batch: getNextUpcomingMonday(),
            pdfSize: "Download Brochure PDF"
          }
        ]}
      />

      {/* ========================================================
          10. Faculty, 11. Who Should Choose, 12. Learning Experience, 15. Placement Support, 16. Hiring Companies
         ======================================================== */}
      <MarketingFacultyTestimonials 
        showVideoTestimonials={false}
        hiringPartnersList={MCA_HIRING_PARTNERS}
        facultyTitle="Learn From SMU's Distance and Online Education Faculty"
        facultySubtitle="Guidance from experienced computer science educators, cloud practitioners, data scientists, and dedicated academic mentors."
        genericFacultyList={[
          {
            role: "Programme Coordinators",
            desc: "SMU's MCA programme coordinators oversee curriculum delivery and student progress across the distance/online cohort."
          },
          {
            role: "Specialization Faculty",
            desc: "Faculty specialising in AI, Data Science, Cloud Technology and Cyber Security teach the applied specialization modules."
          },
          {
            role: "Academic Support Team",
            desc: "A dedicated academic support and doubt-resolution team, reflecting SMU's three-decade experience in remote learner support."
          },
          {
            role: "Academic Mentor",
            desc: "Dedicated mentor support for doubt resolution, assignment guidance and semester progress tracking."
          }
        ]}
        facultyPlaceholderNotice="[PLACEHOLDER - replace with current SMU faculty names, photographs and designations before publishing.]"
        whoShouldChooseItems={[
          "Graduates and working professionals who want an affordable, UGC-recognised postgraduate computing degree without leaving their job",
          "Candidates who searched for \"SMU distance MCA\" or \"Sikkim Manipal University online MCA\" specifically and want direct programme details",
          "Budget-conscious learners who still want Manipal Group recognition and support",
          "Candidates from Sikkim and the North-East who want to check dedicated scholarship eligibility",
          "Government and PSU job aspirants who need a postgraduate qualification recognised as equivalent to M.Tech"
        ]}
        learningExperienceItems={[
          "Live interactive classes conducted by SMU faculty",
          "Recorded video lectures and audio-visual interactive material",
          "Access to an exhaustive e-library with downloadable and printable e-books",
          "Virtual classroom sessions, audio podcasts and virtual simulations",
          "Self-assessment quizzes and tests built into the learning portal",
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
            title: "Recruiter Networks & Alumni Portal",
            desc: "Access to recruiter networks and the SMU global alumni portal"
          },
          {
            title: "Peer & Professional Networking",
            desc: "Access to peer and professional networking through the alumni community"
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
        hiringDisclaimer="This is an illustrative list based on published industry sources, not a confirmed SMU placement partner list; verify current recruiter tie-ups with SMU's placement cell."
      />

      {/* ========================================================
          13. Admission & 14. Fees & 18. FAQs & 19. Final CTA
         ======================================================== */}
      <MarketingComparisonFaq 
        admissionEligibility={{
          title: "Bachelor's Degree with Mathematics or Statistics at 10+2 or Graduation Level",
          description: "Eligibility: A bachelor's degree in any discipline from a recognised university with Mathematics or Statistics as a subject at 10+2 or graduation level, typically with a minimum of 50% aggregate marks (may vary slightly; relaxations may apply for reserved categories). Candidates without a computing background may need to complete a compulsory bridge course in computer fundamentals and, where applicable, in mathematics."
        }}
        admissionSteps={[
          {
            step: '01',
            title: "Check eligibility for SMU's Online MCA",
            subtitle: 'Step 1',
            description: 'Verify your graduation marks and mathematical background with our admission counsellors.',
            icon: Building2,
            badge: 'Step 1'
          },
          {
            step: '02',
            title: 'Select your preferred specialization for Semesters 3 and 4',
            subtitle: 'Step 2',
            description: 'Choose AI & Machine Learning, Data Science, Cloud Technology or Cyber Security.',
            icon: GraduationCap,
            badge: 'Step 2'
          },
          {
            step: '03',
            title: 'Submit the application form with required documents',
            subtitle: 'Step 3',
            description: 'Submit your basic profile, academic certificates and identity proof online.',
            icon: FileText,
            badge: 'Step 3'
          },
          {
            step: '04',
            title: 'Complete the eligibility review',
            subtitle: 'Step 4',
            description: 'SMU document verification and UGC entitlement review.',
            icon: UploadCloud,
            badge: 'Step 4'
          },
          {
            step: '05',
            title: 'Pay fees and confirm admission',
            subtitle: 'Step 5',
            description: 'Pay semester fees online or opt for easy EMI options to receive LMS login credentials.',
            icon: CreditCard,
            badge: 'Step 5'
          }
        ]}
        feeHighlights={[
          {
            title: "SMU Total Fee & EMI: ~Rs. 98,000 - 1,10,000",
            tag: "Affordable • From ~₹4,080/mo",
            description: "Payable across 4 semesters at approximately Rs. 24,500 to Rs. 27,500 per semester with easy monthly EMI",
            icon: CreditCard
          },
          {
            title: "Manipal Group Advantage",
            tag: "Value",
            description: "Among the most affordable Online MCA options within the prestigious Manipal Group network",
            icon: Sparkles
          },
          {
            title: "Scholarships Available",
            tag: "Merit & North-East",
            description: "Scholarships available for meritorious candidates, and dedicated scholarships for candidates from Sikkim and the North-East",
            icon: Star
          },
          {
            title: "Zero-Cost Monthly EMI",
            tag: "Flexible",
            description: "Semester-wise instalment and easy 0% interest financing options starting from ~₹4,080/mo",
            icon: ShieldCheck
          }
        ]}
        feePlaceholderNotice="[CLIENT TO PROVIDE: current exact fee slabs, instalment terms and scholarship percentages for accurate on-page display]"
        comparisonTitle="Compare With Other IT Pathways"
        comparisonSubtitle="Evaluate Sikkim Manipal University against general online programs:"
        comparisonColumns={{
          col1: "Factor",
          col2: "SMU Online MCA",
          col3: "Regular On-Campus MCA",
          col4: "Traditional Distance / Correspondence"
        }}
        comparisonRows={[
          {
            factor: "Delivery",
            thisSpec: "Live online classes, recorded videos, e-library & virtual simulations",
            alt: "Full-time physical classroom attendance requiring relocation",
            alt2: "Printed study material only, minimal live classes"
          },
          {
            factor: "Indicative Fee & EMI",
            thisSpec: "Affordable: ~Rs. 98,000 to Rs. 1,10,000 (EMI from ~₹4,080/mo)",
            alt: "Rs. 2,00,000 to Rs. 4,50,000+ plus living costs",
            alt2: "Low cost but lacks live interaction or digital labs"
          },
          {
            factor: "Recognition",
            thisSpec: "UGC-DEB entitled, valid across private sector, PSUs & Ph.D",
            alt: "Standard UGC recognition",
            alt2: "Varies by open university"
          }
        ]}
        faqsData={faqsData}
        ctaTitle="Get Complete Sikkim Manipal University Online MCA Programme Information"
        ctaSubtitle="Get details about:"
        ctaChecklist={[
          "Eligibility",
          "EMI Plans & Fee Structure",
          "Specializations and Curriculum",
          "Career Opportunities",
          "Admission Process",
          "UGC-DEB Validity Confirmation"
        ]}
        ctaFormTitle="Get MCA Details"
        ctaFormSubtitle="Our admission counsellor will confirm UGC-DEB approval, monthly EMI plans and the right specialization for you."
        ctaButtonText="Get MCA Details"
        ctaMicrocopy="Our admission counsellor will confirm UGC-DEB approval, monthly EMI plans, eligibility and the right specialization for you."
        thankYouMessage="Thank you. Your details have been received. An admission counsellor will contact you within 24 hours with UGC-DEB validity confirmation, EMI options and next steps."
        whatsappUrl={whatsappUrl}
        defaultSpecialization="Online MCA - Sikkim Manipal University"
        specializationOptions={[
          "AI & Machine Learning",
          "Data Science",
          "Cloud Technology",
          "Cyber Security",
          "Not Sure Yet"
        ]}
      />

      {/* ========================================================
          Statutory / Independence Counselling Disclaimer
         ======================================================== */}
      <section className="bg-gray-50 border-t border-gray-200 py-6 mb-16 md:mb-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs text-gray-500 leading-relaxed max-w-4xl mx-auto">
            Marvell Education is a higher education services and admission guidance company. We provide independent counselling support for select university programmes and are not an official university website. Sikkim Manipal University&apos;s name, logo and trademarks belong to the university.
          </p>
        </div>
      </section>

      {/* ========================================================
          Mobile Sticky CTA Footer (Appendix A: CRO Note #7)
         ======================================================== */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-2 z-40 flex items-center gap-2 shadow-[0_-4px_16px_rgba(0,0,0,0.08)]">
        <button
          onClick={() => {
            trackConversion('form_submit', { form_trigger: 'mobile_sticky_get_details_smu', course: 'Online MCA', university: 'SMU' });
            handleOpenLeadModal('mobile_sticky_get_details_smu');
          }}
          className="flex-1 bg-[#F26522] hover:bg-[#D4551A] text-white py-2.5 px-2 rounded-lg font-bold text-xs flex items-center justify-center gap-1 shadow-sm cursor-pointer"
        >
          <span>Get Details</span>
        </button>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackConversion('whatsapp_click', { course: 'Online MCA', university: 'SMU' })}
          className="flex-1 bg-[#25D366] text-white py-2.5 px-2 rounded-lg font-bold text-xs text-center flex items-center justify-center gap-1 shadow-sm cursor-pointer"
        >
          <MessageSquare size={14} /> WhatsApp
        </a>
        <a
          href="tel:+919986893013"
          onClick={() => trackConversion('call_click', { course: 'Online MCA', university: 'SMU' })}
          className="flex-1 bg-gray-800 text-white py-2.5 px-2 rounded-lg font-bold text-xs text-center flex items-center justify-center gap-1 shadow-sm font-sans cursor-pointer"
        >
          <Phone size={14} /> Call
        </a>
      </div>
    </div>
  );
}

// 10 Detailed FAQs (Section 18)
const faqsData = [
  {
    q: "Q1. Is Sikkim Manipal University's online MCA valid?",
    a: "Yes. SMU is entitled by the UGC's Distance Education Bureau (UGC-DEB) to offer its MCA programme in online and distance mode, making the degree legally equivalent to a regular, on-campus MCA for employment, government jobs and further studies."
  },
  {
    q: "Q2. What is the fee for SMU's online MCA?",
    a: "The indicative total fee is approximately Rs. 98,000 to Rs. 1,10,000 for the full 2-year programme, payable across 4 semesters at approximately Rs. 24,500 to Rs. 27,500 per semester. Confirm the current exact fee structure with our counselling team, as fees are revised periodically."
  },
  {
    q: "Q3. Is SMU's MCA a distance programme or an online programme?",
    a: "Both terms describe SMU's current offering. SMU has provided distance education since 1995 and now delivers its MCA through live online classes, recorded videos and a digital learning portal, so its \"distance MCA\" and \"online MCA\" refer to the same current, UGC-DEB entitled programme."
  },
  {
    q: "Q4. What specializations does SMU offer in its online MCA?",
    a: "SMU offers AI & Machine Learning, Data Science, Cloud Technology and Cyber Security as specialization electives in the final two semesters."
  },
  {
    q: "Q5. What is the eligibility for SMU's online MCA?",
    a: "A bachelor's degree in any discipline from a recognised university with Mathematics or Statistics at the 10+2 or graduation level, typically with a minimum of 50% aggregate marks. Candidates without a computing background may need to complete bridge courses."
  },
  {
    q: "Q6. Are there genuine reviews available for SMU's online MCA?",
    a: "We recommend checking verified student reviews on independent education portals and speaking with SMU alumni and current learners to evaluate course curriculum, faculty responsiveness, and LMS experience."
  },
  {
    q: "Q7. How does SMU's fee compare to Manipal University Jaipur's?",
    a: "SMU is generally the more affordable option, with an indicative total fee of Rs. 98,000 to Rs. 1,10,000 compared to MUJ's approximately Rs. 1,58,000, while both remain part of the same Manipal Group and carry UGC-DEB entitlement. See our combined MUJ vs SMU comparison page (/online-mca/) for full details."
  },
  {
    q: "Q8. Can I get a government job with an SMU online MCA?",
    a: "Yes, provided SMU's UGC-DEB entitlement is current at the time you complete the programme. The degree is treated as equivalent to M.Tech by many government and PSU recruiters for eligibility purposes."
  },
  {
    q: "Q9. Does SMU offer scholarships?",
    a: "Yes. In addition to merit-based scholarships, SMU offers dedicated scholarship support for candidates from Sikkim and the North-East."
  },
  {
    q: "Q10. Is EMI or instalment payment available for SMU's MCA fee?",
    a: "Yes. SMU's fee is payable in semester-wise instalments, and our counselling team can confirm current instalment and any EMI options available."
  }
];
