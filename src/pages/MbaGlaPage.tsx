import React, { useState, useEffect, lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { useModal } from '../context/ModalContext';
import { MarketingHero } from '../components/mba-marketing/MarketingHero';
const MarketingFacultySection = lazy(() => import('../components/mba-marketing/MarketingFacultySection').then(m => ({ default: m.MarketingFacultySection })));
const MarketingVideoTestimonialsSection = lazy(() => import('../components/mba-marketing/MarketingVideoTestimonialsSection').then(m => ({ default: m.MarketingVideoTestimonialsSection })));
const MarketingReviewsSection = lazy(() => import('../components/mba-marketing/MarketingReviewsSection').then(m => ({ default: m.MarketingReviewsSection })));
import { UniversityOfficialHighlightsSection } from '../components/mba-marketing/UniversityOfficialHighlightsSection';
import { UniversityCertificateSection } from '../components/mba-marketing/UniversityCertificateSection';
import { captureLead, validateLeadData } from '../services/leadService';
import { getWhatsAppURL } from '../utils/whatsapp';
import { trackConversion } from '../utils/conversionTracking';
import {
  MessageSquare,
  Phone,
  ArrowRight,
  GraduationCap,
  FileText,
  CreditCard,
  ShieldCheck,
  Sparkles,
  Star,
  CheckCircle,
  Award,
  BookOpen,
  Briefcase,
  Users,
  ChevronDown,
  ChevronUp,
  Download,
  Building,
  Check,
  TrendingUp,
  HelpCircle,
  DollarSign,
  Laptop,
  Compass
} from 'lucide-react';
import { IMAGES, HIRING_PARTNERS, MCA_HIRING_PARTNERS } from '../data/images';

export function MbaGlaPage() {
  const { openModal, isOpen } = useModal();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeSem, setActiveSem] = useState<number>(1);
  const [selectedSpec, setSelectedSpec] = useState<number>(0);
  const [hasTriggeredExitIntent, setHasTriggeredExitIntent] = useState(false);

  // Final CTA Form State
  const [finalForm, setFinalForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    studentOrWorking: 'Working Professional',
    workExperienceYears: '0-2 Yrs',
    studentStatus: 'Final Yr UG',
    specialization: 'Marketing'
  });
  const [finalSubmitting, setFinalSubmitting] = useState(false);
  const [finalSuccess, setFinalSuccess] = useState(false);
  const [finalError, setFinalError] = useState('');

  // SEO & JSON-LD Schemas (Appendix A: CRO & Google Ads Delivery Notes)
  useEffect(() => {
    // Defer non-critical SEO updates to allow main thread to process initial paint
    const timer = setTimeout(() => {
      const prevTitle = document.title;
      const metaTitle = "GLA University Online Online MBA | Fees & Eligibility | Marvell";
      document.title = metaTitle;

      const newDesc = "Explore the UGC-entitled Online MBA from GLA University Online. Check fees, specializations, eligibility and EMI. Free counselling from Marvell Education.";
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

      // Primary, Secondary and LSI Keywords
      const keywordsContent = "gla online mba, gla university online mba, gla university online mba fees, gla online mba fees, gla university online mba fees structure, gla mba online fees, gla university mba fees online, gla university online mba placement, online mba fees in gla university mathura, gla university mba online fees, gla university online mba last date to apply, gla university mathura online mba fees, gla mathura online mba fees, gla university online mba review, online mba gla university, gla mba online, gla mathura online mba, online mba from gla university";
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
        canonicalLink.setAttribute('href', 'https://marvelleducation.com/mba/gla-university-online-mba/');
      } else {
        canonicalLink = document.createElement('link');
        canonicalLink.setAttribute('rel', 'canonical');
        canonicalLink.setAttribute('href', 'https://marvelleducation.com/mba/gla-university-online-mba/');
        document.head.appendChild(canonicalLink);
      }

      // Course Schema (JSON-LD) with Provider set to GLA University Online
      const courseSchema = {
        "@context": "https://schema.org",
        "@type": "Course",
        "name": "GLA University Online MBA",
        "description": "2-Year UGC-DEB entitled Master of Business Administration online from GLA University Online, Mathura, a NAAC A+ accredited university (3.46 CGPA) with nine specializations.",
        "keywords": keywordsContent,
        "provider": {
          "@type": "CollegeOrUniversity",
          "name": "GLA University Online",
          "sameAs": "https://gla.ac.in"
        },
        "educationalCredentialAwarded": "Master of Business Administration",
        "timeRequired": "P2Y",
        "hasCourseInstance": {
          "@type": "CourseInstance",
          "courseMode": "Online",
          "courseWorkload": "PT15H"
        },
        "offers": {
          "@type": "Offer",
          "category": "Tuition",
          "price": "97000",
          "priceCurrency": "INR",
          "description": "Published indicative total fee of about Rs. 97,000 (about Rs. 24,250 per semester)"
        }
      };

      // FAQ Schema (JSON-LD)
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
      scriptCourse.id = 'course-schema-mba-gla';
      scriptCourse.text = JSON.stringify(courseSchema);
      document.head.appendChild(scriptCourse);

      const scriptFaq = document.createElement('script');
      scriptFaq.type = 'application/ld+json';
      scriptFaq.id = 'faq-schema-mba-gla';
      scriptFaq.text = JSON.stringify(faqSchema);
      document.head.appendChild(scriptFaq);
    }, 500); // 500ms delay

    return () => {
      clearTimeout(timer);
      // Clean up logic
    };
  }, []);

  // Exit intent popup (Desktop only)
  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (typeof window !== 'undefined' && window.innerWidth < 768) return;
      if (e.clientY <= 25 && !hasTriggeredExitIntent && !isOpen) {
        setHasTriggeredExitIntent(true);
        openModal({
          course_name: 'Online MBA',
          course_degree: 'Master of Business Administration',
          university: 'GLA University Online',
          university_code: 'GLA',
          form_trigger: 'gla_mba_exit_intent',
          page_url: window.location.href,
          title: "Still comparing Online MBA options?",
          subtitle: "Get a free side-by-side breakdown of GLA fees, specializations and accreditation.",
          submitButtonText: "Get MBA Details"
        });
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [hasTriggeredExitIntent, isOpen, openModal]);

  const handleOpenLeadModal = (trigger: string, title?: string, subtitle?: string, submitButtonText?: string) => {
    openModal({
      form_trigger: trigger,
      course_name: 'Online MBA',
      course_degree: 'Master of Business Administration',
      university: 'GLA University Online',
      university_code: 'GLA',
      page_url: window.location.href,
      title: title || 'Get Programme Details',
      subtitle: subtitle || 'Our admission counsellor will confirm UGC-DEB approval, current GLA fees, eligibility and the right specialization for you.',
      submitButtonText: submitButtonText || 'Get Programme Details'
    });
  };

  const handleDownloadBrochure = () => {
    openModal({
      form_trigger: 'download_brochure_gla_mba',
      course_name: 'Online MBA',
      course_degree: 'Master of Business Administration',
      university: 'GLA University Online',
      university_code: 'GLA',
      page_url: window.location.href,
      title: 'Download GLA University MBA Brochure',
      subtitle: 'Fill in your details below to receive the detailed semester-wise curriculum & fee PDF.',
      submitButtonText: 'Download Brochure'
    });
  };

  const handleFinalFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFinalError('');
    const validation = validateLeadData(finalForm);
    if (!validation.valid) {
      setFinalError(validation.error || 'Please fill all required fields correctly.');
      return;
    }
    setFinalSubmitting(true);
    const workExpValue = finalForm.studentOrWorking === 'Working Professional'
      ? `Working Professional (${finalForm.workExperienceYears || '0-2 Yrs'})`
      : `Student (${finalForm.studentStatus || 'Final Yr UG'})`;

    try {
      const res = await captureLead({
        fullName: finalForm.fullName,
        phone: finalForm.phone,
        email: finalForm.email,
        workExperience: workExpValue,
        specialization: finalForm.specialization,
        courseName: 'Online MBA',
        courseDegree: 'Master of Business Administration',
        university: 'GLA University Online',
        universityCode: 'GLA',
        formTrigger: 'gla_mba_final_form',
        pageUrl: window.location.href,
        otpVerified: 'No'
      });
      if (res.success) {
        setFinalSuccess(true);
        trackConversion('form_submit', {
          form_trigger: 'gla_mba_final_form',
          university: 'GLA University Online',
          course: 'Online MBA',
          email: finalForm.email,
          phone: finalForm.phone
        });
      } else {
        setFinalError(res.message || 'Submission failed. Please try again.');
      }
    } catch {
      setFinalError('Something went wrong. Please try again.');
    } finally {
      setFinalSubmitting(false);
    }
  };

  const whatsappUrl = getWhatsAppURL('Hi, I want to know more about the Online MBA from GLA University Online.');

  const allHiringLogos = [
    ...HIRING_PARTNERS,
    ...MCA_HIRING_PARTNERS.filter(p => !HIRING_PARTNERS.some(h => h.name === p.name))
  ];
  const halfHiringLen = Math.ceil(allHiringLogos.length / 2);
  const hiringRow1 = allHiringLogos.slice(0, halfHiringLen);
  const hiringRow2 = allHiringLogos.slice(halfHiringLen);
  const marqueeRow1 = [...hiringRow1, ...hiringRow1, ...hiringRow1];
  const marqueeRow2 = [...hiringRow2, ...hiringRow2, ...hiringRow2];

  return (
    <div className="bg-[#FAFAFA] min-h-screen text-[#333333] relative pb-20 md:pb-8">

      {/* ========================================================
          1. Hero Section & 2. Trust Bar & 3. Key Highlights & 6. Why Choose
          (Rendered with the exact MarketingHero design system used in /mba/marketing-management/)
         ======================================================== */}
      <MarketingHero 
        onOpenLeadModal={(trigger, univ) => handleOpenLeadModal(trigger || 'gla_hero_cta')}
        title="GLA University Online MBA:"
        highlightText="UGC-DEB Entitled & NAAC A+ Accredited (3.46 CGPA)"
        subtitle="Earn a UGC-entitled Online MBA from GLA University, Mathura, a NAAC A+ accredited university (3.46 CGPA), with nine career-focused specializations and flexible online learning. No entrance exam is required."
        specs={[
          "2 Years",
          "100% Online",
          "UGC-DEB Entitled",
          "NAAC A+",
          "9 Specializations",
          "Easy EMI from ₹4,040/mo"
        ]}
        partnerLogos={[
          {
            name: "GLA University Online",
            logo: IMAGES.glaOnlineLogo,
            id: "gla",
            title: "GLA University Mathura (NAAC A+ 3.46 CGPA)"
          }
        ]}
        partnersSubtitle="GLA University Online at a Glance: NAAC A+ accredited (3.46 CGPA), UGC-DEB entitled, AICTE approved, per published sources • State private university based in Mathura, Uttar Pradesh • No entrance exam; admission on academic merit • Specialization chosen in Semesters 3 and 4"
        partnerNote="Trust badges: UGC-Entitled Programme | Accreditation as stated above | Placement Assistance | Easy EMI"
        formTitle="Get Programme Details"
        formSubtitle="Our admission counsellor will confirm UGC-DEB approval, current GLA fees, eligibility and the right specialization for you."
        formButtonText="Get Programme Details"
        defaultSpecialization="Online MBA - GLA University"
        showSpecializationField={false}
        heroMicrocopy="Our admission counsellor will confirm UGC-DEB approval, current GLA fees, eligibility and the right specialization for you."
        showHeroDirectContactButtons={false}
        whatsappUrl={whatsappUrl}
        callNumber="+919986893013"
        highlightsTitle="Key Highlights of GLA Online MBA"
        highlightsSubtitle="Everything you need to advance into modern business leadership with an affordable, UGC-entitled degree."
        highlights={[
          {
            title: "2-Year UGC-Entitled Degree",
            desc: "2-year UGC-entitled Online MBA across 4 semesters with legal parity to regular on-campus degrees"
          },
          {
            title: "Nine Specializations",
            desc: "Marketing, HRM, Finance, International Business, IT, Operations, Banking & Financial Services, Business Analytics and Supply Chain"
          },
          {
            title: "Flexible EMI & Payment Options",
            desc: "Budget-friendly options with flexible semester payment schedules and easy zero-cost EMI options."
          },
          {
            title: "No Entrance Exam Required",
            desc: "Direct admission based on a bachelor's degree in any discipline from a recognised university"
          },
          {
            title: "Managerial Aptitude Courses",
            desc: "Managerial Aptitude courses across all four semesters build placement-ready skills and corporate confidence"
          },
          {
            title: "Research Project in Final Sem",
            desc: "Hands-on capstone research project in the final semester to solve real-world business challenges"
          },
          {
            title: "Elective Choice in Semesters 3 & 4",
            desc: "Tailor your learning in the second year with four specialized elective subjects in each semester"
          },
          {
            title: "100% Online Examinations",
            desc: "Convenient, secure AI-proctored online exams you can take from home without travelling to exam centres"
          }
        ]}
        whyChooseTitle="Why Choose GLA for Your Online MBA?"
        whyChooseSubtitle="Five compelling reasons why career-focused learners and working professionals choose GLA University Online."
        whyChoose={[
          {
            title: "Highly Affordable Online Degree",
            desc: "One of the most cost-effective UGC-entitled online MBA options among top accredited universities, with semester-wise payment and easy EMI support."
          },
          {
            title: "No entrance exam required",
            desc: "Admission is on previous academic merit, so you can apply directly without preparing for a competitive test."
          },
          {
            title: "Nine career-aligned specializations",
            desc: "Choose from Marketing, HRM, Finance, International Business, IT, Operations, Banking and Financial Services, Business Analytics and Supply Chain."
          },
          {
            title: "Aptitude built into every semester",
            desc: "Managerial Aptitude I to IV run alongside the core and electives to continuously enhance employability."
          },
          {
            title: "Open to any graduate",
            desc: "A bachelor's degree in any discipline from a recognised university qualifies for direct admission."
          }
        ]}
      />

      {/* ========================================================
          4. Is GLA Online MBA Valid? (UGC-DEB Approval Explained)
         ======================================================== */}
      <section className="py-12 sm:py-16 bg-white border-b border-gray-200 cv-auto">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-gray-50 via-white to-emerald-50/30 rounded-2xl border border-gray-200 p-6 sm:p-9 shadow-xs">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full">
                Statutory Entitlement &amp; Validity
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-4">
              Is GLA Online MBA Valid?
            </h2>

            <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-6">
              GLA University Online is UGC-DEB entitled and the university is NAAC A+ accredited with a CGPA of 3.46. Published sources also state AICTE approval for its professional online postgraduate programmes. Verify the current UGC-DEB entitlement on the official portal before enrolling.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-2xs">
                <Check className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-bold text-gray-900">Private-Sector Employment</h3>
                  <p className="text-xs text-gray-600 mt-0.5">
                    Valid for private-sector employment across India in leading corporations, startups and MNCs.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-2xs">
                <Check className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-bold text-gray-900">Government &amp; PSU Applications</h3>
                  <p className="text-xs text-gray-600 mt-0.5">
                    Valid for government and PSU applications that accept UGC-entitled online postgraduate degrees.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-2xs">
                <Check className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-bold text-gray-900">Further Academic Study</h3>
                  <p className="text-xs text-gray-600 mt-0.5">
                    Valid for higher academic research, including doctoral / Ph.D. degree admissions.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-2xs">
                <Check className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-bold text-gray-900">Not a Correspondence Certificate</h3>
                  <p className="text-xs text-gray-600 mt-0.5">
                    Delivery is online with interactive live &amp; recorded classes, assignments, and online exams.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-xs sm:text-sm text-amber-900 flex items-start gap-3">
              <HelpCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
              <p>
                <strong>Important Notice:</strong> Always verify the programme and academic session on the official UGC-DEB portal (<code>deb.ugc.ac.in</code>) before enrolling, since entitlements are reviewed each year.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          5. Compare With Other Marvell Partner Universities
         ======================================================== */}
      <section className="py-12 sm:py-16 bg-[#FAFAFA] border-b border-gray-200 cv-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-[#C87A18] block mb-1">
              University Benchmarking
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1B48]">
              Compare With Other Marvell Partner Universities
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 mt-2 italic">
              Fee and accreditation figures are indicative and compiled from official university pages and published listings. Confirm current figures with our counsellor.
            </p>
          </div>

          {/* Comparison Table */}
          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-xs bg-white mb-6">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#0B1B48] text-white font-bold">
                  <th className="p-3.5 sm:p-4">University</th>
                  <th className="p-3.5 sm:p-4">Accreditation</th>
                  <th className="p-3.5 sm:p-4">Financing &amp; EMI Options</th>
                  <th className="p-3.5 sm:p-4">Specializations</th>
                  <th className="p-3.5 sm:p-4 text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="hover:bg-gray-50 transition-colors">
                  <td className="p-3.5 sm:p-4 font-bold text-gray-900">Amity University Online</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">NAAC A+, UGC-DEB entitled</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">
                    <div className="font-semibold text-emerald-700">Zero-Cost EMI from ~₹8,906/mo</div>
                  </td>
                  <td className="p-3.5 sm:p-4 text-gray-700">14 listed on official page</td>
                  <td className="p-3.5 sm:p-4 text-center">
                    <button
                      onClick={() => handleOpenLeadModal('compare_amity', 'Compare Amity Online MBA')}
                      className="text-[#F26522] hover:underline font-semibold text-xs"
                    >
                      Compare
                    </button>
                  </td>
                </tr>

                <tr className="hover:bg-gray-50 transition-colors">
                  <td className="p-3.5 sm:p-4 font-bold text-gray-900">Manipal University Jaipur</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">NAAC A+, UGC-entitled</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">
                    <div className="font-semibold text-emerald-700">Zero-Cost EMI from ~₹7,290/mo</div>
                  </td>
                  <td className="p-3.5 sm:p-4 text-gray-700">13 electives</td>
                  <td className="p-3.5 sm:p-4 text-center">
                    <button
                      onClick={() => handleOpenLeadModal('compare_muj', 'Compare MUJ Online MBA')}
                      className="text-[#F26522] hover:underline font-semibold text-xs"
                    >
                      Compare
                    </button>
                  </td>
                </tr>

                <tr className="hover:bg-gray-50 transition-colors">
                  <td className="p-3.5 sm:p-4 font-bold text-gray-900">Sikkim Manipal University</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">NAAC A+, UGC-entitled</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">
                    <div className="font-semibold text-emerald-700">Zero-Cost EMI from ~₹4,580/mo</div>
                  </td>
                  <td className="p-3.5 sm:p-4 text-gray-700">Dual specialization from 5 tracks</td>
                  <td className="p-3.5 sm:p-4 text-center">
                    <button
                      onClick={() => handleOpenLeadModal('compare_smu', 'Compare SMU Online MBA')}
                      className="text-[#F26522] hover:underline font-semibold text-xs"
                    >
                      Compare
                    </button>
                  </td>
                </tr>

                <tr className="hover:bg-gray-50 transition-colors">
                  <td className="p-3.5 sm:p-4 font-bold text-gray-900">Arka Jain University</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">NAAC A, UGC-entitled</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">
                    <div className="font-semibold text-emerald-700">Zero-Cost EMI from ~₹4,500/mo</div>
                  </td>
                  <td className="p-3.5 sm:p-4 text-gray-700">7 Specializations</td>
                  <td className="p-3.5 sm:p-4 text-center">
                    <button
                      onClick={() => handleOpenLeadModal('compare_arkajain', 'Compare Arka Jain Online MBA')}
                      className="text-[#F26522] hover:underline font-semibold text-xs"
                    >
                      Compare
                    </button>
                  </td>
                </tr>

                <tr className="hover:bg-gray-50 transition-colors">
                  <td className="p-3.5 sm:p-4 font-bold text-gray-900">LPU Online</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">NAAC A++, UGC-entitled, AICTE-approved MBA</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">
                    <div className="font-semibold text-emerald-700">Zero-Cost EMI from ~₹6,730/mo</div>
                  </td>
                  <td className="p-3.5 sm:p-4 text-gray-700">12, single or dual</td>
                  <td className="p-3.5 sm:p-4 text-center">
                    <button
                      onClick={() => handleOpenLeadModal('compare_lpu', 'Compare LPU Online MBA')}
                      className="text-[#F26522] hover:underline font-semibold text-xs"
                    >
                      Compare
                    </button>
                  </td>
                </tr>

                {/* Highlighted GLA Row */}
                <tr className="bg-orange-50/90 border-2 border-[#F26522]">
                  <td className="p-3.5 sm:p-4 font-extrabold text-[#F26522] flex items-center gap-2">
                    <span>GLA University Online (this page)</span>
                    <span className="bg-[#F26522] text-white text-[10px] uppercase font-bold px-2 py-0.5 rounded-sm">Lowest EMI Plan</span>
                  </td>
                  <td className="p-3.5 sm:p-4 font-bold text-gray-900">NAAC A+ (3.46), UGC-DEB, AICTE</td>
                  <td className="p-3.5 sm:p-4">
                    <div className="text-xs font-black text-[#F26522]">Zero-Cost EMI from ~₹4,040/month</div>
                  </td>
                  <td className="p-3.5 sm:p-4 font-bold text-gray-900">9 Specializations</td>
                  <td className="p-3.5 sm:p-4 text-center">
                    <button
                      onClick={() => handleOpenLeadModal('compare_gla_row', 'Get GLA MBA Details')}
                      className="bg-[#F26522] text-white px-3.5 py-1.5 rounded-md font-bold text-xs hover:bg-[#d95314] shadow-xs"
                    >
                      Apply Now
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ========================================================
          6. Official Portal Highlights: Times B-School Rank, WES & LMS
         ======================================================== */}
      <UniversityOfficialHighlightsSection
        universityId="gla"
        onOpenLeadModal={handleOpenLeadModal}
      />

      {/* ========================================================
          7. Specializations Available
         ======================================================== */}
      <section className="py-12 sm:py-16 bg-white border-b border-gray-200 cv-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-[#C87A18] block mb-1">
              Elective Tracks
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1B48]">
              Specializations Available in GLA Online MBA
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 mt-2">
              Select your high-growth specialization in Semesters 3 and 4 to align with your career goals.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
            {[
              { name: "Marketing", desc: "Digital marketing, brand management, consumer insights, sales & retail distribution strategies." },
              { name: "Human Resource Management", desc: "Talent acquisition, corporate culture, HR analytics, labour laws and strategic workforce planning." },
              { name: "Finance", desc: "Corporate financial management, investment banking, risk analysis, portfolio strategy and financial modelling." },
              { name: "International Business Management", desc: "Global trade policies, export-import management, cross-cultural leadership and foreign exchange." },
              { name: "Information Technology", desc: "Enterprise systems, IT project leadership, cloud governance, cybersecurity basics and digital systems." },
              { name: "Operations Management", desc: "Process optimization, total quality management, logistics, lean manufacturing and project execution." },
              { name: "Banking and Financial Services", desc: "Commercial banking operations, retail credit, fintech, treasury management and compliance." },
              { name: "Business Analytics", desc: "Data visualization, predictive analytics, managerial statistics and data-driven executive decisions." },
              { name: "Supply Chain Management", desc: "Global logistics, inventory control, procurement, warehouse automation and sustainable supply networks." }
            ].map((spec, idx) => (
              <div
                key={idx}
                onClick={() => setSelectedSpec(idx)}
                className={`p-5 rounded-2xl border transition-all cursor-pointer ${
                  selectedSpec === idx
                    ? 'border-[#F26522] bg-orange-50/50 shadow-sm'
                    : 'border-gray-200 bg-[#FAFAFA] hover:border-gray-300 hover:bg-white'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-bold text-gray-900 text-base">{spec.name}</h3>
                  <span className="text-xs font-extrabold text-[#F26522] bg-orange-100 px-2 py-0.5 rounded-md">0{idx + 1}</span>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">{spec.desc}</p>
              </div>
            ))}
          </div>

          <p className="text-xs text-gray-500 text-center italic">
            Careers360 (Jan 2025) lists nine; another source lists eight. Confirm the current intake list with the university before publishing.
          </p>
        </div>
      </section>

      {/* ========================================================
          8. Career Opportunities
         ======================================================== */}
      <section className="py-12 sm:py-16 bg-[#FAFAFA] border-b border-gray-200 cv-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-[#C87A18] block mb-1">
              Career Scope
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1B48]">
              Career Opportunities &amp; Indicative Salaries
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 mt-2">
              Explore potential job roles across key management functions post-MBA.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-xs bg-white mb-4">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#0B1B48] text-white font-bold">
                  <th className="p-3.5 sm:p-4">Career Path</th>
                  <th className="p-3.5 sm:p-4">Example Role</th>
                  <th className="p-3.5 sm:p-4 text-right">Indicative Salary Range (p.a.)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="hover:bg-gray-50">
                  <td className="p-3.5 sm:p-4 font-bold text-gray-900">Marketing and Sales</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">Marketing Manager / Brand Manager</td>
                  <td className="p-3.5 sm:p-4 text-right font-bold text-emerald-700">Rs. 6 - 15 LPA</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="p-3.5 sm:p-4 font-bold text-gray-900">Finance and Banking</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">Financial Analyst / Credit Manager</td>
                  <td className="p-3.5 sm:p-4 text-right font-bold text-emerald-700">Rs. 6 - 14 LPA</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="p-3.5 sm:p-4 font-bold text-gray-900">Human Resources</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">HR Manager / Talent Acquisition Lead</td>
                  <td className="p-3.5 sm:p-4 text-right font-bold text-emerald-700">Rs. 6 - 14 LPA</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="p-3.5 sm:p-4 font-bold text-gray-900">Operations and Supply Chain</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">Operations Manager / Supply Chain Manager</td>
                  <td className="p-3.5 sm:p-4 text-right font-bold text-emerald-700">Rs. 6 - 15 LPA</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="p-3.5 sm:p-4 font-bold text-gray-900">Analytics and IT</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">Business Analyst / IT Project Manager</td>
                  <td className="p-3.5 sm:p-4 text-right font-bold text-emerald-700">Rs. 7 - 16 LPA</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="p-3.5 sm:p-4 font-bold text-gray-900">Consulting and Strategy</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">Management Consultant</td>
                  <td className="p-3.5 sm:p-4 text-right font-bold text-emerald-700">Rs. 8 - 18 LPA</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-xs text-gray-500 italic text-center">
            Salary ranges are indicative, compiled from published industry sources for MBA graduates in India. They vary by specialization, employer, city and prior experience, and are not a promise of outcome.
          </p>
        </div>
      </section>

      {/* ========================================================
          9. Curriculum
         ======================================================== */}
      <section className="py-12 sm:py-16 bg-white border-b border-gray-200 cv-auto">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-[#C87A18] block mb-1">
              Syllabus Structure
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1B48]">
              Comprehensive Semester-Wise Curriculum
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 mt-2">
              Semester-wise structure designed by academic leaders and industry experts.
            </p>
          </div>

          {/* Semester Switcher Tabs */}
          <div className="flex rounded-xl bg-gray-100 p-1 mb-8 max-w-md mx-auto">
            {[1, 2, 3, 4].map((sem) => (
              <button
                key={sem}
                onClick={() => setActiveSem(sem)}
                className={`flex-1 py-2.5 text-xs sm:text-sm font-bold rounded-lg transition-all cursor-pointer ${
                  activeSem === sem
                    ? 'bg-[#F26522] text-white shadow-xs'
                    : 'text-gray-700 hover:text-gray-900'
                }`}
              >
                Semester {sem}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="bg-[#FAFAFA] rounded-2xl border border-gray-200 p-6 sm:p-8">
            {activeSem === 1 && (
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <BookOpen className="text-[#F26522]" size={20} />
                  <span>Semester 1: Foundation of Management &amp; Analytics</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
                  {[
                    "Business Environment",
                    "Business Accounting",
                    "Managerial Economics",
                    "Management Process and Organizational Behavior",
                    "Business Statistics",
                    "Business Laws",
                    "Marketing Management",
                    "Managerial Aptitude I"
                  ].map((sub, i) => (
                    <div key={i} className="flex items-center gap-2.5 bg-white p-3 rounded-lg border border-gray-200 text-xs sm:text-sm font-medium text-gray-800 shadow-2xs">
                      <CheckCircle size={15} className="text-[#F26522] shrink-0" />
                      <span>{sub}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeSem === 2 && (
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <BookOpen className="text-[#F26522]" size={20} />
                  <span>Semester 2: Core Functions &amp; Quantitative Methods</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
                  {[
                    "Entrepreneurship Management",
                    "Financial Management",
                    "Research Methodology",
                    "Operations Research",
                    "Operations Management",
                    "International Business Management",
                    "Human Resource Management",
                    "Managerial Aptitude II"
                  ].map((sub, i) => (
                    <div key={i} className="flex items-center gap-2.5 bg-white p-3 rounded-lg border border-gray-200 text-xs sm:text-sm font-medium text-gray-800 shadow-2xs">
                      <CheckCircle size={15} className="text-[#F26522] shrink-0" />
                      <span>{sub}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeSem === 3 && (
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <BookOpen className="text-[#F26522]" size={20} />
                  <span>Semester 3: Strategic Leadership &amp; Electives</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
                  {[
                    "Strategic Management",
                    "Supply Chain Management",
                    "Specialization Elective 1",
                    "Specialization Elective 2",
                    "Specialization Elective 3",
                    "Specialization Elective 4",
                    "Managerial Aptitude III"
                  ].map((sub, i) => (
                    <div key={i} className="flex items-center gap-2.5 bg-white p-3 rounded-lg border border-gray-200 text-xs sm:text-sm font-medium text-gray-800 shadow-2xs">
                      <CheckCircle size={15} className="text-[#F26522] shrink-0" />
                      <span>{sub}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeSem === 4 && (
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <BookOpen className="text-[#F26522]" size={20} />
                  <span>Semester 4: Ethics, Capstone Project &amp; Advanced Electives</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
                  {[
                    "Corporate Governance and Business Ethics",
                    "Project Management",
                    "Specialization Elective 5",
                    "Specialization Elective 6",
                    "Specialization Elective 7",
                    "Specialization Elective 8",
                    "Research Project (Capstone)",
                    "Managerial Aptitude IV"
                  ].map((sub, i) => (
                    <div key={i} className="flex items-center gap-2.5 bg-white p-3 rounded-lg border border-gray-200 text-xs sm:text-sm font-medium text-gray-800 shadow-2xs">
                      <CheckCircle size={15} className="text-[#F26522] shrink-0" />
                      <span>{sub}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-6 pt-5 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-xs text-gray-600">
                Want the detailed PDF with semester breakdown and elective syllabi?
              </span>
              <button
                onClick={handleDownloadBrochure}
                className="bg-[#F26522] hover:bg-[#d95314] text-white px-5 py-2.5 rounded-lg font-bold text-xs flex items-center gap-2 shadow-xs cursor-pointer"
              >
                <Download size={15} />
                <span>Download Full Curriculum PDF</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          10. Academic Leadership & Partner Faculty Explorer
         ======================================================== */}
      <Suspense fallback={<div className="h-40" />}>
        <MarketingFacultySection 
          universityId="gla"
          title="Learn From Faculty Who Bring Industry Leadership Into the Classroom"
          subtitle="Industry leaders, experienced professors and guest lecturers bringing real corporate experience into every module."
        />
      </Suspense>

      {/* ========================================================
          11. Who Should Choose This Programme? & 12. Learning Experience
         ======================================================== */}
      <section className="py-12 sm:py-16 bg-white border-b border-gray-200 cv-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-[#C87A18] block mb-1">
              Target Candidates &amp; Delivery
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1B48]">
              Who Should Choose This Programme?
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 mt-2">
              Tailored specifically for working professionals, budget-conscious graduates, and career changers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
            {[
              {
                title: "Working Professionals",
                desc: "Working professionals who want a UGC-entitled MBA without leaving their job"
              },
              {
                title: "Value & Budget Evaluators",
                desc: "Graduates comparing GLA against other online MBA options on fees and accreditation"
              },
              {
                title: "Career Switchers",
                desc: "Career switchers who want a specialization in finance, marketing, HR, analytics or operations"
              },
              {
                title: "Promotion & Govt Aspirants",
                desc: "Learners who need a postgraduate qualification for promotion or government eligibility"
              },
              {
                title: "Flexible EMI Candidates",
                desc: "Candidates who want to pay by semester or EMI instead of a large upfront fee"
              },
              {
                title: "Aspiring Managers",
                desc: "Engineers, sales reps and analysts seeking general management competence"
              }
            ].map((item, idx) => (
              <div key={idx} className="bg-[#FAFAFA] p-5 rounded-2xl border border-gray-200 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="text-[#F26522] shrink-0" size={18} />
                    <h3 className="font-bold text-gray-900 text-sm sm:text-base">{item.title}</h3>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* 12. Learning Experience */}
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 text-white rounded-2xl p-6 sm:p-10 shadow-lg">
            <div className="text-center max-w-2xl mx-auto mb-8">
              <span className="text-xs font-bold uppercase tracking-wider text-[#F26522]">Digital Pedagogy</span>
              <h3 className="text-xl sm:text-2xl font-bold mt-1">Flexible Online Learning Experience</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              <div className="bg-white/10 backdrop-blur-xs p-4 rounded-xl border border-white/10">
                <Laptop className="text-[#F26522] mb-2" size={24} />
                <h4 className="font-bold text-sm text-white mb-1">Live &amp; Recorded Sessions</h4>
                <p className="text-xs text-gray-300">Live interactive classes plus recorded sessions for revision anytime.</p>
              </div>

              <div className="bg-white/10 backdrop-blur-xs p-4 rounded-xl border border-white/10">
                <BookOpen className="text-[#F26522] mb-2" size={24} />
                <h4 className="font-bold text-sm text-white mb-1">Modern LMS Platform</h4>
                <p className="text-xs text-gray-300">Online learning platform with e-resources, assignments and assessments.</p>
              </div>

              <div className="bg-white/10 backdrop-blur-xs p-4 rounded-xl border border-white/10">
                <ShieldCheck className="text-[#F26522] mb-2" size={24} />
                <h4 className="font-bold text-sm text-white mb-1">Online Proctored Exams</h4>
                <p className="text-xs text-gray-300">Online proctored examinations you can take conveniently from home.</p>
              </div>

              <div className="bg-white/10 backdrop-blur-xs p-4 rounded-xl border border-white/10">
                <Briefcase className="text-[#F26522] mb-2" size={24} />
                <h4 className="font-bold text-sm text-white mb-1">Specialization Capstone</h4>
                <p className="text-xs text-gray-300">Project or capstone work in your chosen specialization domain.</p>
              </div>

              <div className="bg-white/10 backdrop-blur-xs p-4 rounded-xl border border-white/10">
                <Users className="text-[#F26522] mb-2" size={24} />
                <h4 className="font-bold text-sm text-white mb-1">Faculty &amp; Mentor Support</h4>
                <p className="text-xs text-gray-300">Faculty and mentor support for personalized doubt resolution.</p>
              </div>

              <div className="bg-white/10 backdrop-blur-xs p-4 rounded-xl border border-white/10 flex flex-col justify-center text-center">
                <button
                  onClick={() => handleOpenLeadModal('learning_experience_cta', 'Speak to Academic Advisor')}
                  className="bg-[#F26522] hover:bg-[#d95314] text-white font-bold py-2.5 px-4 rounded-lg text-xs"
                >
                  Speak to Academic Advisor
                </button>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ========================================================
          13. Admission & Eligibility & 14. Fees & EMI
         ======================================================== */}
      <section className="py-12 sm:py-16 bg-[#FAFAFA] border-b border-gray-200 cv-auto">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-[#C87A18] block mb-1">
              Admission Roadmap
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1B48]">
              Admission Process, Eligibility &amp; Enrollment Roadmap
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 mt-2">
              Seamless 5-step digital admission process with zero test preparation needed.
            </p>
          </div>

          {/* Eligibility Box */}
          <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-7 shadow-xs mb-8">
            <h3 className="text-base font-bold text-gray-900 mb-2 flex items-center gap-2">
              <GraduationCap className="text-[#F26522]" size={22} />
              <span>Eligibility Criteria</span>
            </h3>
            <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
              <strong>Bachelor's degree</strong> in any discipline from a recognised university. (One source cites 50% marks; confirm the minimum with the university). <strong>No entrance exam is required.</strong>
            </p>
          </div>

          {/* 5 Steps */}
          <div className="space-y-3 mb-10">
            {[
              { step: "Step 1", title: "Compare universities and choose your specialization", desc: "Select your career-aligned specialization with free counselling support." },
              { step: "Step 2", title: "Fill in the online application form", desc: "Submit your basic personal, educational and professional details." },
              { step: "Step 3", title: "Upload your documents", desc: "Upload ID proof, graduation mark sheets, and degree certificates." },
              { step: "Step 4", title: "University reviews your application", desc: "GLA admissions committee conducts academic eligibility verification." },
              { step: "Step 5", title: "Pay the fee online and receive your enrolment details", desc: "Pay semester fee or easy EMI to receive your LMS access and student ID." }
            ].map((item, idx) => (
              <div key={idx} className="flex items-start gap-4 bg-white p-4 rounded-xl border border-gray-200 shadow-2xs">
                <span className="text-xs font-bold bg-[#0B1B48] text-white px-2.5 py-1 rounded-md shrink-0">
                  {item.step}
                </span>
                <div>
                  <h4 className="text-sm font-bold text-gray-900">{item.title}</h4>
                  <p className="text-xs text-gray-600 mt-0.5">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* 14. Fees & EMI Breakdown */}
          <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 shadow-xs">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <CreditCard className="text-[#F26522]" size={20} />
              <span>Zero-Cost EMI &amp; Flexible Payment Options</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs sm:text-sm text-gray-700 mb-4">
              <div className="bg-orange-50/80 p-4 rounded-xl border border-orange-200">
                <span className="text-[10px] font-bold uppercase tracking-wider bg-[#F26522] text-white px-2 py-0.5 rounded-full inline-block mb-1">
                  Most Popular
                </span>
                <p className="text-xs text-gray-600">Zero-Cost Monthly EMI</p>
                <p className="text-xl font-extrabold text-[#F26522] mt-0.5">From ~₹4,040 / mo</p>
                <p className="text-[11px] text-gray-500 mt-1">Easy monthly instalments with 0% interest on loan approval</p>
              </div>

              <div className="bg-[#FAFAFA] p-4 rounded-xl border border-gray-200">
                <p className="text-xs text-gray-500">Flexible Tenure Options</p>
                <p className="text-lg font-extrabold text-gray-900 mt-0.5">6, 12, 18 or 24 Months</p>
                <p className="text-[11px] text-gray-500 mt-1">Select a tenure plan that suits your monthly budget</p>
              </div>

              <div className="bg-[#FAFAFA] p-4 rounded-xl border border-gray-200">
                <p className="text-xs text-gray-500">Semester Payment Flexibility</p>
                <p className="text-lg font-extrabold text-emerald-700 mt-0.5">Pay-Per-Semester</p>
                <p className="text-[11px] text-gray-500 mt-1">No large upfront commitment required</p>
              </div>
            </div>

            <ul className="space-y-2 text-xs text-gray-600 mb-4">
              <li>• Zero-cost EMI options available through leading banking and NBFC partners on instant digital approval.</li>
              <li>• Flexible monthly tenure options with quick eligibility check.</li>
              <li>• Simple online application process with minimal documentation required.</li>
            </ul>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-gray-100">
              <span className="text-xs text-gray-500 italic">
                Speak with our counsellor to confirm current instalment schedules and EMI eligibility.
              </span>
              <button
                onClick={() => handleOpenLeadModal('fee_structure_cta', 'Get Full Fee Details', 'Our admission counsellor will provide a complete breakdown of EMI options and fee structures.')}
                className="bg-[#F26522] hover:bg-[#d95314] text-white font-bold text-xs px-5 py-2.5 rounded-lg cursor-pointer shadow-xs flex items-center gap-2"
              >
                <span>Get full fee details</span>
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* ========================================================
          Degree Certificate & Official Verification Showcase
         ======================================================== */}
      <UniversityCertificateSection
        universityId="gla"
        onOpenLeadModal={handleOpenLeadModal}
      />

      {/* ========================================================
          15. Placement Support & 16. Top Hiring Companies
         ======================================================== */}
      <section className="py-12 sm:py-16 bg-white border-b border-gray-200 cv-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-[#C87A18] block mb-1">
              Career Assistance
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1B48]">
              Placement &amp; Career Services
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 mt-2">
              Assisting you in landing high-impact management opportunities across India.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-[#FAFAFA] p-6 rounded-2xl border border-gray-200">
              <Briefcase className="text-[#F26522] mb-3" size={24} />
              <h3 className="font-bold text-gray-900 text-base mb-1">Placement Assistance</h3>
              <p className="text-xs sm:text-sm text-gray-600">
                Placement assistance and career counselling (assistance, not a guaranteed job) to connect students with corporate recruiters.
              </p>
            </div>

            <div className="bg-[#FAFAFA] p-6 rounded-2xl border border-gray-200">
              <TrendingUp className="text-[#F26522] mb-3" size={24} />
              <h3 className="font-bold text-gray-900 text-base mb-1">Managerial Aptitude Courses</h3>
              <p className="text-xs sm:text-sm text-gray-600">
                Managerial Aptitude courses for interview readiness, analytical problem-solving and business case presentation skills.
              </p>
            </div>

            <div className="bg-[#FAFAFA] p-6 rounded-2xl border border-gray-200">
              <FileText className="text-[#F26522] mb-3" size={24} />
              <h3 className="font-bold text-gray-900 text-base mb-1">Resume Support</h3>
              <p className="text-xs sm:text-sm text-gray-600">
                Professional profile enhancement, resume optimization and industry-specific mock interview guidance.
              </p>
            </div>
          </div>

          <p className="text-xs text-gray-500 text-center italic mb-10">
            Ranked #1 in North India &amp; #3 in India (Top 40 Private Universities — Times B-School Rankings); alumni work across Deloitte, PepsiCo, EY, and leading enterprises.
          </p>

          {/* 16. Top Hiring Companies */}
          <div className="bg-[#FAFAFA] rounded-2xl border border-gray-200 p-6 sm:p-8">
            <div className="text-center max-w-3xl mx-auto mb-8">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#1A1A1A] mb-3">
                Top Hiring Companies
              </h3>
              <div className="w-16 h-1 bg-[#F26522] mx-auto rounded-full mb-3"></div>
              <p className="text-xs sm:text-sm text-gray-600">
                Organisations actively hiring for MBA graduates across India include:
              </p>
            </div>

            {/* 2 Rows Auto-Horizontal Scrolling Marquee */}
            <div className="logo-strip-container overflow-hidden max-w-7xl mx-auto py-3 space-y-4 mb-6">
              {/* Row 1: Scrolling Left */}
              <div className="flex gap-4 logo-row-1 w-max hover:[animation-play-state:paused]">
                {marqueeRow1.map((partner, i) => (
                  <div
                    key={`row1-${i}`}
                    className="bg-white border border-gray-200 rounded-2xl px-5 py-3 h-20 w-44 sm:w-48 shrink-0 flex flex-col items-center justify-center shadow-2xs hover:border-[#F26522] hover:shadow-md transition-all group"
                    title={partner.name}
                  >
                    <img
                      src={partner.logo}
                      alt={partner.name}
                      loading="lazy"
                      decoding="async"
                      width="110"
                      height="36"
                      referrerPolicy="no-referrer"
                      className="max-h-8 max-w-[110px] w-auto object-contain transition-transform group-hover:scale-105"
                    />
                    <span className="text-[10px] font-semibold text-gray-500 mt-1 text-center group-hover:text-[#F26522] truncate max-w-full">{partner.name}</span>
                  </div>
                ))}
              </div>

              {/* Row 2: Scrolling Right */}
              <div className="flex gap-4 logo-row-2 w-max hover:[animation-play-state:paused]">
                {marqueeRow2.map((partner, i) => (
                  <div
                    key={`row2-${i}`}
                    className="bg-white border border-gray-200 rounded-2xl px-5 py-3 h-20 w-44 sm:w-48 shrink-0 flex flex-col items-center justify-center shadow-2xs hover:border-[#F26522] hover:shadow-md transition-all group"
                    title={partner.name}
                  >
                    <img
                      src={partner.logo}
                      alt={partner.name}
                      loading="lazy"
                      decoding="async"
                      width="110"
                      height="36"
                      referrerPolicy="no-referrer"
                      className="max-h-8 max-w-[110px] w-auto object-contain transition-transform group-hover:scale-105"
                    />
                    <span className="text-[10px] font-semibold text-gray-500 mt-1 text-center group-hover:text-[#F26522] truncate max-w-full">{partner.name}</span>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-xs text-gray-500 italic text-center max-w-2xl mx-auto mb-6">
              This is an illustrative list of companies known to hire for this specialization in India, based on published industry sources. It is not a confirmed placement partner list; verify current recruiter tie-ups with each partner university's placement cell before publishing as a claim.
            </p>

            <div className="text-center">
              <button
                onClick={() => handleOpenLeadModal('placement_report_cta', 'Get Placement Report')}
                className="bg-[#F26522] hover:bg-[#d9531e] text-white px-7 py-3 rounded-lg font-bold text-xs sm:text-sm transition-all shadow-md hover:shadow-lg inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Download Placement Report &amp; Recruiter Directory</span>
                <ArrowRight size={16} />
              </button>
              <p className="text-[11px] text-gray-500 font-medium mt-2">
                ⚡ 500+ Partner Recruiters • 100% Placement Support • Highest CTC ₹25+ LPA
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* ========================================================
          17. Verified Student & Alumni Testimonials + Video Stories
         ======================================================== */}
      <Suspense fallback={<div className="h-40" />}>
        <MarketingReviewsSection defaultUnivId="gla" />
        <MarketingVideoTestimonialsSection 
          defaultUnivId="gla"
        />
      </Suspense>

      {/* ========================================================
          18. FAQs (All 10 FAQs)
         ======================================================== */}
      <section className="py-12 sm:py-16 bg-white border-b border-gray-200 cv-auto">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-[#C87A18] block mb-1">
              FAQ Helpdesk
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1B48]">
              Frequently Asked Questions About GLA Online MBA
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 mt-2">
              Everything you need to know regarding statutory entitlements, tuition fees, electives and admissions.
            </p>
          </div>

          <div className="space-y-3">
            {faqsData.map((faq, idx) => {
              const isOpenItem = openFaq === idx;
              return (
                <div key={idx} className="border border-gray-200 rounded-xl overflow-hidden bg-[#FAFAFA] shadow-2xs">
                  <button
                    onClick={() => setOpenFaq(isOpenItem ? null : idx)}
                    className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-4 hover:bg-gray-100/70 transition-colors cursor-pointer"
                  >
                    <span className="font-bold text-gray-900 text-sm sm:text-base">
                      {faq.q}
                    </span>
                    {isOpenItem ? (
                      <ChevronUp className="text-[#F26522] shrink-0" size={18} />
                    ) : (
                      <ChevronDown className="text-gray-400 shrink-0" size={18} />
                    )}
                  </button>

                  {isOpenItem && (
                    <div className="px-4 pb-4 sm:px-5 sm:pb-5 pt-0 text-xs sm:text-sm text-gray-700 leading-relaxed border-t border-gray-200 bg-white">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================
          19. Final CTA & Lead Form
         ======================================================== */}
      <section className="py-14 sm:py-20 bg-gradient-to-br from-[#0B1B48] via-[#10245C] to-[#0B1B48] text-white relative cv-auto">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Column */}
            <div className="lg:col-span-6">
              <span className="text-xs font-bold uppercase tracking-wider bg-orange-500/20 text-[#F26522] border border-[#F26522]/30 px-3 py-1 rounded-full">
                Admissions Open
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white mt-4 mb-4 leading-tight">
                Get Complete GLA University Online Online MBA Information
              </h2>
              <p className="text-xs sm:text-sm text-gray-200 mb-6">
                Get details about:
              </p>

              <ul className="space-y-2.5 text-xs sm:text-sm text-gray-200 mb-6">
                {[
                  "Eligibility & Direct Admission Criteria",
                  "Fees & EMI Structure Breakdown",
                  "Specializations and Semester Curriculum",
                  "Career Opportunities & Salary Benchmarks",
                  "Admission Process & Document Submission",
                  "UGC-DEB Validity Confirmation"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-2.5">
                    <CheckCircle className="text-[#F26522] shrink-0" size={16} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Mobile direct buttons */}
              <div className="flex flex-wrap gap-2.5 pt-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#25D366] text-white px-4 py-2.5 rounded-lg font-bold text-xs flex items-center gap-1.5"
                >
                  <MessageSquare size={15} /> WhatsApp Us
                </a>
                <a
                  href="tel:+919986893013"
                  className="bg-gray-800 text-white px-4 py-2.5 rounded-lg font-bold text-xs flex items-center gap-1.5"
                >
                  <Phone size={15} /> Call Now
                </a>
              </div>
            </div>

            {/* Right Column Form */}
            <div className="lg:col-span-6">
              <div className="bg-white text-gray-900 rounded-2xl p-6 sm:p-7 shadow-2xl border border-gray-100">
                <h3 className="text-xl font-bold text-gray-900 mb-1">
                  Get MBA Details
                </h3>
                <p className="text-xs text-gray-600 mb-4">
                  Fill in your details for immediate admission guidance.
                </p>

                {finalSuccess ? (
                  <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-5 text-center my-4">
                    <CheckCircle className="w-12 h-12 text-emerald-600 mx-auto mb-2" />
                    <h4 className="font-bold text-emerald-900 text-base">Details Received</h4>
                    <p className="text-xs text-emerald-700 mt-1">
                      Our admission counsellor will confirm UGC-DEB approval, current GLA fees and the right specialization for you within 24 hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleFinalFormSubmit} className="space-y-3">
                    {finalError && (
                      <div className="p-2.5 bg-red-50 border border-red-200 rounded-lg text-xs text-red-700">
                        {finalError}
                      </div>
                    )}

                    <div className="bg-orange-50 border border-orange-200/80 rounded-lg p-2.5 text-[11px] text-[#9A3412] leading-tight flex items-center gap-1.5">
                      <span className="font-bold text-[#F26522] shrink-0">Eligibility:</span>
                      <span>3–4 yr UG degree (min. 50%) • Final year students eligible provisionally • Open to freshers & working pros</span>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">Full Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="Your full name"
                        value={finalForm.fullName}
                        onChange={e => setFinalForm({ ...finalForm, fullName: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-xs sm:text-sm text-gray-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F26522]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">Mobile Number *</label>
                      <input
                        type="tel"
                        required
                        placeholder="10-digit mobile number"
                        value={finalForm.phone}
                        onChange={e => setFinalForm({ ...finalForm, phone: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-xs sm:text-sm text-gray-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F26522]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">Email *</label>
                      <input
                        type="email"
                        required
                        placeholder="name@example.com"
                        value={finalForm.email}
                        onChange={e => setFinalForm({ ...finalForm, email: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-xs sm:text-sm text-gray-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F26522]"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1">Student or Working *</label>
                        <select
                          value={finalForm.studentOrWorking}
                          onChange={e => setFinalForm({ ...finalForm, studentOrWorking: e.target.value })}
                          className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-xs text-gray-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F26522]"
                        >
                          <option value="Working Professional">Working Professional</option>
                          <option value="Student">Student</option>
                        </select>
                      </div>

                      {finalForm.studentOrWorking === 'Working Professional' ? (
                        <div>
                          <label className="block text-xs font-semibold text-gray-700 mb-1">Work Experience *</label>
                          <select
                            value={finalForm.workExperienceYears}
                            onChange={e => setFinalForm({ ...finalForm, workExperienceYears: e.target.value })}
                            className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-xs text-gray-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F26522]"
                          >
                            <option value="0-2 Yrs">0-2 Yrs</option>
                            <option value="2-5 Yrs">2-5 Yrs</option>
                            <option value="5+ Yrs">5+ Yrs</option>
                          </select>
                        </div>
                      ) : (
                        <div>
                          <label className="block text-xs font-semibold text-gray-700 mb-1">Academic Status *</label>
                          <select
                            value={finalForm.studentStatus}
                            onChange={e => setFinalForm({ ...finalForm, studentStatus: e.target.value })}
                            className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-xs text-gray-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F26522]"
                          >
                            <option value="Undergraduate">Undergraduate</option>
                            <option value="Postgraduate">Postgraduate</option>
                            <option value="Final Yr UG">Final Yr UG</option>
                          </select>
                        </div>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">Preferred Specialization</label>
                      <select
                        value={finalForm.specialization}
                        onChange={e => setFinalForm({ ...finalForm, specialization: e.target.value })}
                        className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-xs text-gray-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F26522]"
                      >
                          <option value="Marketing">Marketing</option>
                          <option value="Finance">Finance</option>
                          <option value="Human Resource Management">HRM</option>
                          <option value="Business Analytics">Business Analytics</option>
                          <option value="Information Technology">IT</option>
                          <option value="Operations Management">Operations</option>
                          <option value="International Business">International Business</option>
                          <option value="Banking & Financial Services">Banking & Finance</option>
                          <option value="Supply Chain Management">Supply Chain</option>
                        </select>
                      </div>

                    <button
                      type="submit"
                      disabled={finalSubmitting}
                      className="w-full bg-[#F26522] hover:bg-[#d95314] text-white font-bold py-3 px-4 rounded-xl text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer mt-2 disabled:opacity-75"
                    >
                      {finalSubmitting ? <span>Processing...</span> : <span>Get Details</span>}
                    </button>

                    <p className="text-[11px] text-gray-500 text-center italic mt-2">
                      Our admission counsellor will confirm UGC-DEB approval, current GLA fees and the right specialization for you.
                    </p>
                  </form>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================
          Appendix A: CRO Note #15 - Internal Linking
         ======================================================== */}
      <section className="py-12 bg-white border-t border-gray-200 cv-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <h3 className="text-lg font-bold text-[#0B1B48]">
              Explore Other Online Programmes &amp; Partner Universities
            </h3>
            <p className="text-xs text-gray-500 mt-1">
              Compare accredited universities, fees, and specialized management tracks across Marvell Education.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs sm:text-sm">
            {/* Hub & University Links */}
            <div className="bg-[#FAFAFA] p-5 rounded-xl border border-gray-200">
              <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#F26522]">
                <Building size={14} /> Partner Universities
              </h4>
              <ul className="space-y-2 text-gray-700">
                <li>
                  <Link to="/online-mba/" className="hover:text-[#F26522] transition-colors flex items-center justify-between">
                    <span>Online MBA Hub (All 20+ Universities)</span>
                    <ArrowRight size={13} className="text-gray-400" />
                  </Link>
                </li>
                <li>
                  <Link to="/online-mba/amity-university-online-mba/" className="hover:text-[#F26522] transition-colors flex items-center justify-between">
                    <span>Amity University Online MBA</span>
                    <ArrowRight size={13} className="text-gray-400" />
                  </Link>
                </li>
                <li>
                  <Link to="/online-mba/manipal-university-jaipur-online-mba/" className="hover:text-[#F26522] transition-colors flex items-center justify-between">
                    <span>Manipal University Jaipur (MUJ)</span>
                    <ArrowRight size={13} className="text-gray-400" />
                  </Link>
                </li>
                <li>
                  <Link to="/online-mba/sikkim-manipal-university-online-mba/" className="hover:text-[#F26522] transition-colors flex items-center justify-between">
                    <span>Sikkim Manipal University (SMU)</span>
                    <ArrowRight size={13} className="text-gray-400" />
                  </Link>
                </li>
                <li>
                  <Link to="/online-mba/arka-jain-university-online-mba/" className="hover:text-[#F26522] transition-colors flex items-center justify-between">
                    <span>Arka Jain University Online MBA</span>
                    <ArrowRight size={13} className="text-gray-400" />
                  </Link>
                </li>
                <li>
                  <Link to="/online-mba/lpu-online-mba/" className="hover:text-[#F26522] transition-colors flex items-center justify-between">
                    <span>LPU Online MBA</span>
                    <ArrowRight size={13} className="text-gray-400" />
                  </Link>
                </li>
              </ul>
            </div>

            {/* Specialization Links 1 */}
            <div className="bg-[#FAFAFA] p-5 rounded-xl border border-gray-200">
              <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#F26522]">
                <Compass size={14} /> MBA Specializations (Part 1)
              </h4>
              <ul className="space-y-2 text-gray-700">
                <li>
                  <Link to="/online-mba/marketing-management/" className="hover:text-[#F26522] transition-colors flex items-center justify-between">
                    <span>MBA in Marketing Management</span>
                    <ArrowRight size={13} className="text-gray-400" />
                  </Link>
                </li>
                <li>
                  <Link to="/online-mba/digital-marketing/" className="hover:text-[#F26522] transition-colors flex items-center justify-between">
                    <span>MBA in Digital Marketing</span>
                    <ArrowRight size={13} className="text-gray-400" />
                  </Link>
                </li>
                <li>
                  <Link to="/online-mba/finance/" className="hover:text-[#F26522] transition-colors flex items-center justify-between">
                    <span>MBA in Finance Management</span>
                    <ArrowRight size={13} className="text-gray-400" />
                  </Link>
                </li>
                <li>
                  <Link to="/online-mba/operations/" className="hover:text-[#F26522] transition-colors flex items-center justify-between">
                    <span>MBA in Operations Management</span>
                    <ArrowRight size={13} className="text-gray-400" />
                  </Link>
                </li>
              </ul>
            </div>

            {/* Specialization Links 2 */}
            <div className="bg-[#FAFAFA] p-5 rounded-xl border border-gray-200">
              <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#F26522]">
                <TrendingUp size={14} /> MBA Specializations (Part 2)
              </h4>
              <ul className="space-y-2 text-gray-700">
                <li>
                  <Link to="/online-mba/data-science/" className="hover:text-[#F26522] transition-colors flex items-center justify-between">
                    <span>MBA in Business Analytics &amp; Data Science</span>
                    <ArrowRight size={13} className="text-gray-400" />
                  </Link>
                </li>
                <li>
                  <Link to="/online-mba/international-business/" className="hover:text-[#F26522] transition-colors flex items-center justify-between">
                    <span>MBA in International Business</span>
                    <ArrowRight size={13} className="text-gray-400" />
                  </Link>
                </li>
                <li>
                  <Link to="/online-mba/information-systems/" className="hover:text-[#F26522] transition-colors flex items-center justify-between">
                    <span>MBA in Information Systems</span>
                    <ArrowRight size={13} className="text-gray-400" />
                  </Link>
                </li>
                <li>
                  <Link to="/online-mba/operations-supply-chain/" className="hover:text-[#F26522] transition-colors flex items-center justify-between">
                    <span>MBA in Supply Chain Management</span>
                    <ArrowRight size={13} className="text-gray-400" />
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Statutory Independence Disclaimer (Appendix A) */}
      <section className="bg-gray-100 py-6 border-t border-gray-200 text-center px-4">
        <div className="max-w-4xl mx-auto">
          <p className="text-xs text-gray-500 leading-relaxed">
            Marvell Education is a higher education services and admission guidance company. We provide independent counselling support for select university programmes and are not an official university website. GLA University Online's name, logo and trademarks belong to the university.
          </p>
        </div>
      </section>

      {/* Mobile Sticky CTA Row (Appendix A: CRO Note #10 - Get Details | WhatsApp | Call) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-2.5 z-40 flex items-center gap-2 shadow-[0_-4px_16px_rgba(0,0,0,0.08)]">
        <button
          onClick={() => handleOpenLeadModal('mobile_sticky_gla_details', 'Get MBA Details', 'Our admission counsellor will confirm UGC-DEB approval, current GLA fees and the right specialization for you.', 'Get Details')}
          className="flex-1 bg-[#F26522] hover:bg-[#d95314] text-white py-2.5 px-2 rounded-lg font-bold text-xs flex items-center justify-center gap-1 shadow-xs"
        >
          <span>Get Details</span>
          <ArrowRight size={14} />
        </button>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackConversion('whatsapp_click', { university: 'GLA University Online', course: 'Online MBA' })}
          className="flex-1 bg-[#25D366] text-white py-2.5 px-2 rounded-lg font-bold text-xs text-center flex items-center justify-center gap-1 shadow-xs"
        >
          <MessageSquare size={14} /> WhatsApp
        </a>

        <a
          href="tel:+919986893013"
          onClick={() => trackConversion('call_click', { university: 'GLA University Online', course: 'Online MBA' })}
          className="bg-gray-800 text-white py-2.5 px-3 rounded-lg font-bold text-xs text-center flex items-center justify-center gap-1 shadow-xs"
        >
          <Phone size={14} /> Call
        </a>
      </div>

    </div>
  );
}

// 10 FAQs Data
const faqsData = [
  {
    q: "Is GLA University Online MBA valid?",
    a: "GLA University Online is UGC-DEB entitled and the university is NAAC A+ accredited (3.46 CGPA). Verify the current entitlement on the official UGC-DEB portal (deb.ugc.ac.in) before enrolling."
  },
  {
    q: "What is the GLA University Online MBA fee?",
    a: "Published sources show about Rs. 97,000 in total (about Rs. 24,250 per semester). One marketplace shows fees from Rs. 1.4 lakh, so confirm the current fee with our counsellor."
  },
  {
    q: "Is there an entrance exam for GLA Online MBA?",
    a: "No. Admission is based on previous academic merit in your bachelor's degree without requiring CAT, MAT, or GMAT scores."
  },
  {
    q: "What specializations does GLA Online MBA offer?",
    a: "Careers360 lists nine: Marketing, HRM, Finance, International Business, IT, Operations, Banking and Financial Services, Business Analytics and Supply Chain. You choose in Semesters 3 and 4."
  },
  {
    q: "What is the eligibility?",
    a: "A bachelor's degree in any discipline from a recognised university. Confirm the minimum marks (often 50%) with the university."
  },
  {
    q: "Is GLA Online MBA the same as the full-time GLA MBA?",
    a: "No. The full-time MBA on the Mathura campus has a much higher fee. The online programme is a separate, UGC-entitled online degree designed for working professionals and remote learners."
  },
  {
    q: "Can I study while working?",
    a: "Yes. The programme is specifically designed for working professionals and fresh graduates with live sessions, recorded modules, and flexible study hours."
  },
  {
    q: "How does GLA compare with Arka Jain and SMU?",
    a: "GLA, Arka Jain and SMU are the three lowest-fee options. GLA holds NAAC A+ (3.46 CGPA), Arka Jain holds NAAC A, and SMU holds NAAC A+. See the comparison table for complete side-by-side details."
  },
  {
    q: "Does GLA Online offer placements?",
    a: "Placement assistance and career counselling are provided, alongside Managerial Aptitude courses to strengthen employability. They are placement assistance and not a guaranteed job offer."
  },
  {
    q: "Is EMI available?",
    a: "Yes, flexible semester payment and no-cost EMI options are available through partner financial institutions. Confirm EMI options and instalment schedules with our counsellor."
  }
];
