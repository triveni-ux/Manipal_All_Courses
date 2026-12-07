import React, { useState, useEffect } from 'react';
import { useModal } from '../context/ModalContext';
import { MarketingHero } from '../components/mba-marketing/MarketingHero';
import { MarketingFacultySection } from '../components/mba-marketing/MarketingFacultySection';
import { MarketingVideoTestimonialsSection } from '../components/mba-marketing/MarketingVideoTestimonialsSection';
import { MarketingReviewsSection } from '../components/mba-marketing/MarketingReviewsSection';
import { UniversityOfficialHighlightsSection } from '../components/mba-marketing/UniversityOfficialHighlightsSection';
import { UniversityCertificateSection } from '../components/mba-marketing/UniversityCertificateSection';
import { captureLead } from '../services/leadService';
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
  Check,
  TrendingUp,
  HelpCircle,
  Laptop,
  Building
} from 'lucide-react';
import { IMAGES, HIRING_PARTNERS, MCA_HIRING_PARTNERS } from '../data/images';

export function MbaManipalJaipurPage() {
  const { openModal, isOpen } = useModal();
  const [hasTriggeredExitIntent, setHasTriggeredExitIntent] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeSem, setActiveSem] = useState<number>(1);
  const [selectedSpec, setSelectedSpec] = useState<number>(0);

  // Final CTA Form State
  const [finalForm, setFinalForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    studentOrWorking: 'Working Professional',
    workExperienceYears: '0-2 Yrs',
    studentStatus: 'Final Yr UG',
    specialization: 'Finance'
  });
  const [finalSubmitting, setFinalSubmitting] = useState(false);
  const [finalSuccess, setFinalSuccess] = useState(false);
  const [finalError, setFinalError] = useState('');

  // SEO & JSON-LD Schemas (Appendix A: CRO & Google Ads Delivery Notes)
  useEffect(() => {
    const prevTitle = document.title;
    // 1. Meta Title (60 chars)
    const metaTitle = "Manipal University Jaipur Online MBA | Fees & Eligibility | Marvell";
    document.title = metaTitle;

    // 2. Meta Description (155 chars)
    const newDesc = "Explore the UGC-entitled Online MBA from Manipal University Jaipur. Check fees, specializations, eligibility and EMI. Free counselling from Marvell Education.";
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

    // 4, 5, 6. Primary, Secondary & LSI Keywords
    const keywordsContent = "manipal online mba, manipal university online mba, muj online mba, manipal university jaipur online mba, manipal university jaipur mba fees, manipal university mba fees, manipal university online mba fees, manipal online mba fees, manipal mba fees, manipal university jaipur online mba fees, manipal university online mba degree, manipal university mba fees structure, manipal jaipur mba fees, manipal university jaipur mba fees online, mba fees in manipal university jaipur, manipal online mba placements, online mba manipal university, manipal mba, manipal university mba, manipal mba online, online manipal mba, manipal jaipur online mba, manipal university mba online, online mba in manipal, online mba manipal, mba in manipal university";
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
      canonicalLink.setAttribute('href', 'https://marvelleducation.com/mba/manipal-university-jaipur-online-mba/');
    } else {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      canonicalLink.setAttribute('href', 'https://marvelleducation.com/mba/manipal-university-jaipur-online-mba/');
      document.head.appendChild(canonicalLink);
    }

    const courseSchema = {
      "@context": "https://schema.org",
      "@type": "Course",
      "name": "Manipal University Jaipur Online MBA",
      "description": "Explore the UGC-entitled Online MBA from Manipal University Jaipur. Check fees, specializations, eligibility and EMI. Free counselling from Marvell Education.",
      "keywords": keywordsContent,
      "provider": {
        "@type": "CollegeOrUniversity",
        "name": "Manipal University Jaipur",
        "sameAs": "https://jaipur.manipal.edu"
      },
      "educationalCredentialAwarded": "Master of Business Administration",
      "timeRequired": "P2Y",
      "offers": {
        "@type": "Offer",
        "category": "Tuition",
        "price": "175000",
        "priceCurrency": "INR",
        "description": "Rs. 43,750 per semester across 4 semesters with zero-cost EMI from Rs. 7,290/month"
      }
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
    scriptCourse.id = 'course-schema-muj-mba';
    scriptCourse.text = JSON.stringify(courseSchema);
    document.head.appendChild(scriptCourse);

    const scriptFaq = document.createElement('script');
    scriptFaq.type = 'application/ld+json';
    scriptFaq.id = 'faq-schema-muj-mba';
    scriptFaq.text = JSON.stringify(faqSchema);
    document.head.appendChild(scriptFaq);

    return () => {
      document.title = prevTitle;
      if (metaDesc && prevDesc) metaDesc.setAttribute('content', prevDesc);
      scriptCourse.remove();
      scriptFaq.remove();
    };
  }, []);

  // Appendix A #11: Exit-Intent Popup Trigger (Desktop Mouseleave)
  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (typeof window !== 'undefined' && window.innerWidth < 768) return;
      if (e.clientY <= 25 && !hasTriggeredExitIntent && !isOpen) {
        setHasTriggeredExitIntent(true);
        openModal({
          course_name: 'Online MBA',
          course_degree: 'Master of Business Administration',
          university: 'Manipal University Jaipur',
          university_code: 'MUJ',
          form_trigger: 'muj_mba_exit_intent',
          page_url: window.location.href,
          title: "Still comparing Online MBA options?",
          subtitle: "Get a free side-by-side breakdown of MUJ fees, specializations and accreditation.",
          submitButtonText: "Get MBA Details"
        });
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [hasTriggeredExitIntent, isOpen, openModal]);

  const handleOpenLeadModal = (trigger: string, title?: string, subtitle?: string, submitButtonText?: string) => {
    openModal({
      course_name: 'Online MBA',
      course_degree: 'Master of Business Administration',
      university: 'Manipal University Jaipur',
      university_code: 'MUJ',
      form_trigger: trigger,
      page_url: window.location.href,
      title: title || 'Get Manipal University Jaipur Online MBA Details',
      subtitle: subtitle || 'Our admission counsellor will confirm UGC-DEB approval, current MUJ fees, eligibility and the right specialization for you.',
      submitButtonText: submitButtonText || 'Get Programme Details'
    });
  };

  const handleDownloadBrochure = () => {
    handleOpenLeadModal(
      'muj_download_brochure',
      'Download MUJ Online MBA Brochure',
      'Fill in your details below to receive the detailed semester-wise curriculum & fee PDF.',
      'Download Brochure PDF'
    );
  };

  const handleFinalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFinalError('');
    if (!finalForm.fullName.trim() || !finalForm.phone.trim() || !finalForm.email.trim()) {
      setFinalError('Please complete all required fields.');
      return;
    }
    if (!/^\d{10}$/.test(finalForm.phone.trim())) {
      setFinalError('Please provide a valid 10-digit mobile number.');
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
        university: 'Manipal University Jaipur',
        universityCode: 'MUJ',
        formTrigger: 'muj_mba_final_form',
        pageUrl: window.location.href,
        otpVerified: 'No'
      });
      if (res.success) {
        setFinalSuccess(true);
        trackConversion('form_submit', {
          form_trigger: 'muj_mba_final_form',
          university: 'Manipal University Jaipur',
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

  const whatsappUrl = getWhatsAppURL('Hi, I want to know more about the Online MBA from Manipal University Jaipur.');

  const allHiringLogos = [
    ...HIRING_PARTNERS,
    ...MCA_HIRING_PARTNERS.filter(p => !HIRING_PARTNERS.some(h => h.name === p.name))
  ];
  const halfHiringLen = Math.ceil(allHiringLogos.length / 2);
  const hiringRow1 = allHiringLogos.slice(0, halfHiringLen);
  const hiringRow2 = allHiringLogos.slice(halfHiringLen);
  const marqueeRow1 = [...hiringRow1, ...hiringRow1, ...hiringRow1];
  const marqueeRow2 = [...hiringRow2, ...hiringRow2, ...hiringRow2];

  const specializationsList = [
    { name: "Finance", desc: "Corporate finance, investments, banking, risk analysis, portfolio management, and financial modelling." },
    { name: "Marketing", desc: "Brand management, consumer psychology, digital marketing, sales leadership, and growth strategy." },
    { name: "Human Resource Management", desc: "Strategic HR, talent acquisition, people analytics, organisational leadership, and labour laws." },
    { name: "Analytics and Data Science", desc: "Business intelligence, predictive modelling, big data analytics, Python, and data-driven decision-making." },
    { name: "IT and FinTech", desc: "Financial technology, blockchain, digital banking, enterprise architecture, and tech-driven business models." },
    { name: "Operations Management", desc: "Supply chain logistics, quality management, lean manufacturing, project execution, and process engineering." },
    { name: "International Business", desc: "Cross-border trade, global supply chains, international finance, geopolitical risk, and export management." },
    { name: "Information System Management", desc: "Enterprise systems, database architecture, IT governance, cloud solutions, and cyber risk management." },
    { name: "Project Management", desc: "Agile methodologies, project lifecycles, risk management, budget allocation, and stakeholder alignment." },
    { name: "Supply Chain Management", desc: "Strategic sourcing, global freight, warehouse automation, inventory planning, and sustainable networks." },
    { name: "BFSI (Banking, Financial Services & Insurance)", desc: "Retail banking, wealth management, insurance operations, commercial credit, and compliance." },
    { name: "Digital Marketing", desc: "Performance marketing, SEO/SEM, social media strategy, content marketing, and martech analytics." },
    { name: "Retail Management", desc: "Omnichannel retail, merchandising, consumer experience, store operations, and e-commerce logistics." }
  ];

  return (
    <div className="bg-[#FAFAFA] min-h-screen text-[#333333] relative pb-20 md:pb-8">

      {/* ========================================================
          1. Hero Section & 2. Trust Bar & 3. Key Highlights & 6. Why Choose
         ======================================================== */}
      <MarketingHero 
        onOpenLeadModal={(trigger) => handleOpenLeadModal(trigger || 'muj_hero_cta')}
        title="Manipal University Jaipur Online MBA:"
        highlightText="NAAC A+ and UGC-Entitled"
        subtitle="Earn a UGC-entitled Online MBA from Manipal University Jaipur (MUJ), Rajasthan's first NAAC A+ accredited university, with 13 career-focused specializations and flexible zero-cost EMI options. Join the 1,50,000+ Manipal alumni network."
        specs={[
          "2 Years",
          "100% Online",
          "UGC-Entitled",
          "NAAC A+",
          "13 Specializations",
          "Easy EMI Available"
        ]}
        partnerLogos={[
          {
            name: "Manipal University Jaipur",
            logo: IMAGES.mujLogo,
            id: "muj",
            title: "Manipal University Jaipur (NAAC A+)"
          }
        ]}
        partnersSubtitle="Manipal University Jaipur at a Glance: NAAC A+ accredited, Rajasthan's first, per Online Manipal • MBA programme accredited by NBA, per Online Manipal (confirm scope) • Manipal alumni network of 1,50,000+ and 70+ year legacy, per Online Manipal • UGC-entitled online degree equivalent to a campus degree"
        partnerNote="Trust badges: UGC-Entitled Programme | Accreditation as stated above | Placement Assistance | Easy EMI"
        formTitle="Get Programme Details"
        formSubtitle="Our admission counsellor will confirm UGC-DEB approval, current MUJ fees, eligibility and the right specialization for you."
        formButtonText="Get Programme Details"
        defaultSpecialization="Online MBA - Manipal University Jaipur"
        showSpecializationField={false}
        heroMicrocopy="Our admission counsellor will confirm UGC-DEB approval, current MUJ fees, eligibility and the right specialization for you."
        showHeroDirectContactButtons={false}
        whatsappUrl={whatsappUrl}
        callNumber="+919986893013"
        highlightsTitle="Key Highlights of MUJ Online MBA"
        highlightsSubtitle="Everything you need to advance into modern business leadership with an accredited, career-focused degree."
        highlights={[
          {
            title: "2-Year UGC-Entitled Degree",
            desc: "2-year UGC-entitled Online MBA from NAAC A+ accredited Manipal University Jaipur"
          },
          {
            title: "13 Career Specializations",
            desc: "13 career-focused specializations, with single or dual specialization options"
          },
          {
            title: "Live Interactive Learning",
            desc: "Live interactive sessions, e-resources, case studies and capstone projects"
          },
          {
            title: "Flexible EMI & Payment Options",
            desc: "Budget-friendly options with flexi-payment instalments and a scholarship scheme"
          },
          {
            title: "1,50,000+ Manipal Alumni",
            desc: "Manipal alumni status and access to an active 1,50,000+ member global network"
          },
          {
            title: "Direct Bachelor's Eligibility",
            desc: "Bachelor's degree with 50% marks (45% for reserved categories); work experience preferred but not mandatory"
          },
          {
            title: "Global Admissions",
            desc: "Open to Indian and international students across diverse industries and functions"
          },
          {
            title: "Online Proctored Exams",
            desc: "Online proctored examinations that you can conveniently schedule and take from home"
          }
        ]}
        whyChooseTitle="Why Choose MUJ for Your Online MBA?"
        whyChooseSubtitle="Five compelling reasons why career-focused learners and working professionals choose Manipal University Jaipur."
        whyChoose={[
          {
            title: "NAAC A+ credential",
            desc: "Online Manipal describes MUJ as Rajasthan's first NAAC A+ accredited university, a trust signal for employers and for government document verification."
          },
          {
            title: "Manipal brand and alumni network",
            desc: "A 70+ year Manipal legacy and a 1,50,000+ member alumni network sit behind the degree."
          },
          {
            title: "13 specializations",
            desc: "Choose from finance, marketing, HR, IT and FinTech, operations, analytics and data science and more, with a single or dual track."
          },
          {
            title: "Fixed per-semester fee",
            desc: "A published Rs. 43,750 per semester makes budgeting simple, with instalment options and a scholarship scheme."
          },
          {
            title: "Campus immersion option",
            desc: "The programme is fully online with optional campus immersion, so you keep your job while still seeing the campus."
          }
        ]}
      />

      {/* Appendix A Note #7: Institution Entity Clarification (Routing & Risk Notes) */}
      <div className="bg-amber-50 border-b border-amber-200 py-3 px-4 text-xs text-amber-900">
        <div className="max-w-7xl mx-auto flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <span className="font-bold uppercase tracking-wider text-[10px] bg-amber-200 text-amber-900 px-2 py-0.5 rounded-sm shrink-0">Institutional Note</span>
            <span>
              This page specifically covers the <strong>Online MBA</strong> offered by <strong>Manipal University Jaipur (MUJ)</strong>, accredited <strong>NAAC A+</strong> and UGC-entitled. Note that MUJ is a distinct entity from MAHE (Manipal Academy of Higher Education, Karnataka); tuition fees and admissions apply specifically to MUJ.
            </span>
          </div>
          <button
            onClick={() => handleOpenLeadModal('muj_mahe_disambiguation', 'Confirm MUJ Eligibility & Fees')}
            className="text-amber-800 underline font-bold hover:text-amber-950 text-xs cursor-pointer ml-auto shrink-0"
          >
            Confirm MUJ Eligibility &rarr;
          </button>
        </div>
      </div>

      {/* ========================================================
          4. Is MUJ Online MBA Valid? (UGC-DEB Approval Explained)
         ======================================================== */}
      <section className="py-12 sm:py-16 bg-white border-b border-gray-200 cv-auto">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-gray-50 via-white to-emerald-50/30 rounded-2xl border border-gray-200 p-6 sm:p-9 shadow-xs">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full">
                Statutory Entitlement &amp; Validity
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1B48] mb-4">
              Is MUJ Online MBA Valid? (Manipal University Online MBA Degree Recognition)
            </h2>

            <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-6">
              Manipal University Jaipur offers its Online MBA with UGC entitlement and NAAC A+ accreditation, and states that the degree is at par with its on-campus degree. Online Manipal also notes that the MBA programme is accredited by NBA. Always check the current UGC-DEB entitlement on the official portal before paying any fee, and pay only through the official onlinemanipal.com links.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-2xs">
                <Check className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-gray-900">Private-Sector Employment</h4>
                  <p className="text-xs text-gray-600 mt-0.5">
                    Valid for private-sector employment across India in leading multinational enterprises and corporations.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-2xs">
                <Check className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-gray-900">Government &amp; PSU Applications</h4>
                  <p className="text-xs text-gray-600 mt-0.5">
                    Valid for government and PSU applications that accept UGC-entitled online degrees.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-2xs">
                <Check className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-gray-900">Further Academic Study</h4>
                  <p className="text-xs text-gray-600 mt-0.5">
                    Valid for further academic study, including postgraduate research and doctoral (Ph.D.) admission.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-2xs">
                <Check className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-gray-900">Not a Correspondence Certificate</h4>
                  <p className="text-xs text-gray-600 mt-0.5">
                    Delivery is online with live and recorded classes, LMS portal access, and online proctored exams.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-xs sm:text-sm text-amber-900 flex items-start gap-3">
              <HelpCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
              <p>
                <strong>Statutory Check:</strong> Always verify the programme and academic session on the official UGC-DEB portal (<code>deb.ugc.ac.in</code>) before enrolling, since entitlements are reviewed each year.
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
                  <th className="p-3.5 sm:p-4">Indicative Fee &amp; Monthly EMI</th>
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
                      className="text-[#F26522] hover:underline font-semibold text-xs cursor-pointer"
                    >
                      Compare
                    </button>
                  </td>
                </tr>

                {/* Highlighted MUJ Row (This Page) */}
                <tr className="bg-orange-50/90 border-2 border-[#F26522]">
                  <td className="p-3.5 sm:p-4 font-extrabold text-[#F26522] flex items-center gap-2">
                    <span>Manipal University Jaipur (this page)</span>
                    <span className="bg-[#F26522] text-white text-[10px] uppercase font-bold px-2 py-0.5 rounded-sm">Featured</span>
                  </td>
                  <td className="p-3.5 sm:p-4 font-bold text-gray-900">NAAC A+, UGC-entitled</td>
                  <td className="p-3.5 sm:p-4">
                    <div className="text-xs font-black text-[#F26522]">Zero-Cost EMI from ~₹7,290/month</div>
                  </td>
                  <td className="p-3.5 sm:p-4 font-bold text-gray-900">13 electives</td>
                  <td className="p-3.5 sm:p-4 text-center">
                    <button
                      onClick={() => handleOpenLeadModal('compare_muj_row', 'Apply for MUJ Online MBA')}
                      className="bg-[#F26522] text-white px-3.5 py-1.5 rounded-md font-bold text-xs hover:bg-[#d95314] shadow-xs cursor-pointer"
                    >
                      Apply Now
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
                      className="text-[#F26522] hover:underline font-semibold text-xs cursor-pointer"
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
                      className="text-[#F26522] hover:underline font-semibold text-xs cursor-pointer"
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
                      className="text-[#F26522] hover:underline font-semibold text-xs cursor-pointer"
                    >
                      Compare
                    </button>
                  </td>
                </tr>

                <tr className="hover:bg-gray-50 transition-colors">
                  <td className="p-3.5 sm:p-4 font-bold text-gray-900">GLA University Online</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">NAAC A+ (3.46), UGC-DEB, AICTE</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">
                    <div className="font-semibold text-emerald-700">Zero-Cost EMI from ~₹4,040/mo</div>
                  </td>
                  <td className="p-3.5 sm:p-4 text-gray-700">9</td>
                  <td className="p-3.5 sm:p-4 text-center">
                    <button
                      onClick={() => handleOpenLeadModal('compare_gla', 'Compare GLA Online MBA')}
                      className="text-[#F26522] hover:underline font-semibold text-xs cursor-pointer"
                    >
                      Compare
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ========================================================
          6. Official Portal Highlights: Rankings, Coursera & 70:30 Evaluation
         ======================================================== */}
      <UniversityOfficialHighlightsSection
        universityId="muj"
        onOpenLeadModal={handleOpenLeadModal}
      />

      {/* ========================================================
          7. Specializations Available (13 Electives)
         ======================================================== */}
      <section className="py-12 sm:py-16 bg-white border-b border-gray-200 cv-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-[#C87A18] block mb-1">
              Elective Tracks
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1B48]">
              13 Career-Focused Specializations Available
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 mt-2">
              Select your high-growth specialization in Semesters 3 and 4 with single or dual specialization options.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
            {specializationsList.map((spec, idx) => (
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
                  <span className="text-xs font-extrabold text-[#F26522] bg-orange-100 px-2 py-0.5 rounded-md">
                    {idx < 9 ? `0${idx + 1}` : idx + 1}
                  </span>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">{spec.desc}</p>
              </div>
            ))}
          </div>

          <p className="text-xs text-gray-500 text-center italic">
            MUJ states 13 electives. The list above is compiled from published sources; confirm the exact current intake list with the university before publishing.
          </p>
        </div>
      </section>

      {/* ========================================================
          8. Career Opportunities & Salary Benchmarks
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
          9. Curriculum Structure
         ======================================================== */}
      <section className="py-12 sm:py-16 bg-white border-b border-gray-200 cv-auto">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-[#C87A18] block mb-1">
              Syllabus Structure
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1B48]">
              Semester-Wise Curriculum Roadmap
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 mt-2">
              Core management foundation in year one followed by specialized electives and a capstone project.
            </p>
          </div>

          {/* Semester Tabs */}
          <div className="flex rounded-xl bg-gray-100 p-1 mb-8 max-w-md mx-auto">
            <button
              onClick={() => setActiveSem(1)}
              className={`flex-1 py-2.5 text-xs sm:text-sm font-bold rounded-lg transition-all cursor-pointer ${
                activeSem === 1 ? 'bg-[#F26522] text-white shadow-xs' : 'text-gray-700 hover:text-gray-900'
              }`}
            >
              Semesters 1 &amp; 2
            </button>
            <button
              onClick={() => setActiveSem(3)}
              className={`flex-1 py-2.5 text-xs sm:text-sm font-bold rounded-lg transition-all cursor-pointer ${
                activeSem === 3 ? 'bg-[#F26522] text-white shadow-xs' : 'text-gray-700 hover:text-gray-900'
              }`}
            >
              Semester 3
            </button>
            <button
              onClick={() => setActiveSem(4)}
              className={`flex-1 py-2.5 text-xs sm:text-sm font-bold rounded-lg transition-all cursor-pointer ${
                activeSem === 4 ? 'bg-[#F26522] text-white shadow-xs' : 'text-gray-700 hover:text-gray-900'
              }`}
            >
              Semester 4
            </button>
          </div>

          {/* Curriculum Content */}
          <div className="bg-[#FAFAFA] rounded-2xl border border-gray-200 p-6 sm:p-8">
            {activeSem === 1 && (
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <BookOpen className="text-[#F26522]" size={20} />
                  <span>Semesters 1 and 2: Core Management Foundation</span>
                </h3>
                <p className="text-xs text-gray-600 mb-4">
                  Rigorous core foundation modules preparing you for strategic business leadership:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
                  {[
                    "Management and Organisational Behaviour",
                    "Managerial Economics",
                    "Financial & Management Accounting",
                    "Business Statistics & Analytics",
                    "Marketing Management",
                    "Corporate Finance Fundamentals",
                    "Human Resource Management",
                    "Operations Fundamentals & Supply Chain",
                    "Business Communication & Soft Skills"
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
                  <span>Semester 3: Specialization Electives &amp; Research</span>
                </h3>
                <p className="text-xs text-gray-600 mb-4">
                  Domain-specific electives paired with corporate strategy and modern research methodologies:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
                  {[
                    "Strategic Management",
                    "Business Research Methods",
                    "Specialization Elective Track I (Subject 1)",
                    "Specialization Elective Track I (Subject 2)",
                    "Specialization Elective Track I (Subject 3)",
                    "Dual Specialization Elective Track II (Subject 1)"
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
                  <span>Semester 4: Advanced Specialization &amp; Capstone Project</span>
                </h3>
                <p className="text-xs text-gray-600 mb-4">
                  Advanced specialized applications culminate in a substantial industry-facing capstone project:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
                  {[
                    "Advanced Specialization Elective (Subject 1)",
                    "Advanced Specialization Elective (Subject 2)",
                    "Corporate Governance, Ethics & Law",
                    "Industry Capstone Project & Dissertation",
                    "Viva-Voce & Research Assessment"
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
              <span className="text-xs text-gray-500 italic">
                Note: [CLIENT TO PROVIDE: semester-wise subject list from the MUJ MBA prospectus 2025-26 before publishing]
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
          10. Faculty & Academic Leadership
         ======================================================== */}
      <section className="py-12 sm:py-16 bg-[#FAFAFA] border-b border-gray-200 cv-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-[#C87A18] block mb-1">
              Academic Faculty
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1B48]">
              Distinguished Faculty &amp; Academic Mentors
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 mt-2">
              Learn from experienced MBA and PhD faculty alongside top corporate practitioners.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-2xs">
              <div className="w-12 h-12 rounded-xl bg-orange-100 text-[#F26522] flex items-center justify-center mb-4">
                <GraduationCap size={24} />
              </div>
              <h3 className="font-bold text-gray-900 text-base mb-1">Programme Faculty</h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                MUJ faculty with MBA and PhD qualifications deliver live interactive online sessions and curriculum modules.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-2xs">
              <div className="w-12 h-12 rounded-xl bg-blue-100 text-[#0B1B48] flex items-center justify-center mb-4">
                <Briefcase size={24} />
              </div>
              <h3 className="font-bold text-gray-900 text-base mb-1">Specialization Faculty</h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                Faculty and industry practitioners teach finance, marketing, HR, analytics and operations electives.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-2xs">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-4">
                <Users size={24} />
              </div>
              <h3 className="font-bold text-gray-900 text-base mb-1">Academic Mentors</h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                Dedicated academic mentors provide continuous doubt-resolution and assignment guidance through the online platform.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Shared Interactive Faculty Section */}
      <MarketingFacultySection 
        universityId="muj"
        title="Learn From Faculty Who Bring Industry Leadership Into the Classroom"
        subtitle="Industry leaders, experienced professors and guest lecturers bringing real corporate experience into every module."
      />

      {/* ========================================================
          11. Who Should Choose This Programme? & 12. Learning Experience
         ======================================================== */}
      <section className="py-12 sm:py-16 bg-white border-b border-gray-200 cv-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-[#C87A18] block mb-1">
              Target Candidates
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1B48]">
              Who Should Choose This Programme?
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 mt-2">
              Designed for career-focused professionals seeking accelerated business acumen and credentials.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
            {[
              {
                title: "Working Professionals",
                desc: "Working professionals who want a UGC-entitled MBA without leaving their job"
              },
              {
                title: "University Evaluators",
                desc: "Graduates comparing MUJ against other online MBA options on fees and accreditation"
              },
              {
                title: "Career Switchers",
                desc: "Career switchers who want a specialization in finance, marketing, HR, analytics or operations"
              },
              {
                title: "Promotion & Govt Seekers",
                desc: "Learners who need a postgraduate qualification for promotion or government eligibility"
              },
              {
                title: "Flexible Instalment Seekers",
                desc: "Candidates who want to pay by semester or EMI instead of a large upfront fee"
              },
              {
                title: "Global Management Aspirants",
                desc: "Aspiring entrepreneurs and managers seeking international standard business foundation"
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
          <div className="bg-gradient-to-br from-[#0B1B48] via-[#10245C] to-[#0B1B48] text-white rounded-2xl p-6 sm:p-10 shadow-lg">
            <div className="text-center max-w-2xl mx-auto mb-8">
              <span className="text-xs font-bold uppercase tracking-wider text-[#F26522]">Digital Delivery</span>
              <h3 className="text-xl sm:text-2xl font-bold mt-1">Modern Online Learning Experience</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              <div className="bg-white/10 backdrop-blur-xs p-4 rounded-xl border border-white/10">
                <Laptop className="text-[#F26522] mb-2" size={24} />
                <h4 className="font-bold text-sm text-white mb-1">Live &amp; Recorded Sessions</h4>
                <p className="text-xs text-gray-200">Live interactive classes plus recorded sessions for revision anytime.</p>
              </div>

              <div className="bg-white/10 backdrop-blur-xs p-4 rounded-xl border border-white/10">
                <BookOpen className="text-[#F26522] mb-2" size={24} />
                <h4 className="font-bold text-sm text-white mb-1">Online Learning Platform</h4>
                <p className="text-xs text-gray-200">Online learning platform with e-resources, assignments and assessments.</p>
              </div>

              <div className="bg-white/10 backdrop-blur-xs p-4 rounded-xl border border-white/10">
                <ShieldCheck className="text-[#F26522] mb-2" size={24} />
                <h4 className="font-bold text-sm text-white mb-1">Online Proctored Exams</h4>
                <p className="text-xs text-gray-200">Online proctored examinations you can take from home with complete security.</p>
              </div>

              <div className="bg-white/10 backdrop-blur-xs p-4 rounded-xl border border-white/10">
                <Briefcase className="text-[#F26522] mb-2" size={24} />
                <h4 className="font-bold text-sm text-white mb-1">Capstone Specialization</h4>
                <p className="text-xs text-gray-200">Project or capstone work in your chosen specialization addressing real business problems.</p>
              </div>

              <div className="bg-white/10 backdrop-blur-xs p-4 rounded-xl border border-white/10">
                <Users className="text-[#F26522] mb-2" size={24} />
                <h4 className="font-bold text-sm text-white mb-1">Faculty &amp; Mentor Support</h4>
                <p className="text-xs text-gray-200">Continuous faculty and mentor support for assignment feedback and doubt resolution.</p>
              </div>

              <div className="bg-white/10 backdrop-blur-xs p-4 rounded-xl border border-white/10 flex flex-col justify-center text-center">
                <button
                  onClick={() => handleOpenLeadModal('learning_exp_cta', 'Speak with Admission Counsellor')}
                  className="bg-[#F26522] hover:bg-[#d95314] text-white font-bold py-2.5 px-4 rounded-lg text-xs cursor-pointer shadow-xs"
                >
                  Speak with Counsellor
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
              Admission Process, Eligibility &amp; Fee Structure
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 mt-2">
              100% digital admission process with dedicated counsellor support at every step.
            </p>
          </div>

          {/* Eligibility Box */}
          <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-7 shadow-xs mb-8">
            <h3 className="text-base font-bold text-gray-900 mb-2 flex items-center gap-2">
              <GraduationCap className="text-[#F26522]" size={22} />
              <span>Eligibility Criteria</span>
            </h3>
            <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
              <strong>Bachelor's degree</strong> with a minimum of <strong>50% marks</strong> (<strong>45%</strong> for reserved categories). Work experience is preferred but not mandatory. Open to Indian and international students.
            </p>
          </div>

          {/* 5 Steps */}
          <div className="space-y-3 mb-10">
            {[
              { step: "Step 1", title: "Compare universities and choose your specialization", desc: "Select your career-aligned specialization with free guidance from our admission counsellors." },
              { step: "Step 2", title: "Fill in the online application form", desc: "Submit your basic contact, academic background and employment information." },
              { step: "Step 3", title: "Upload your documents", desc: "Upload ID proof, graduation mark sheets, and degree certificates online." },
              { step: "Step 4", title: "University reviews your application", desc: "Manipal University Jaipur admissions committee verifies eligibility credentials." },
              { step: "Step 5", title: "Pay the fee online and receive your enrolment details", desc: "Pay semester fee or easy EMI to confirm enrollment and receive your LMS login credentials." }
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
                  Popular Financing
                </span>
                <p className="text-xs text-gray-600">Zero-Cost Monthly EMI</p>
                <p className="text-xl font-extrabold text-[#F26522] mt-0.5">From ~₹7,290 / mo</p>
                <p className="text-[11px] text-gray-500 mt-1">Easy monthly instalments with 0% interest financing</p>
              </div>

              <div className="bg-[#FAFAFA] p-4 rounded-xl border border-gray-200">
                <p className="text-xs text-gray-500">Flexible Tenure Options</p>
                <p className="text-lg font-extrabold text-gray-900 mt-0.5">6, 12, 18 or 24 Months</p>
                <p className="text-[11px] text-gray-500 mt-1">Choose a tenure that fits your monthly budget</p>
              </div>

              <div className="bg-[#FAFAFA] p-4 rounded-xl border border-gray-200">
                <p className="text-xs text-gray-500">Semester Payment Flexibility</p>
                <p className="text-lg font-extrabold text-emerald-700 mt-0.5">Pay-Per-Semester</p>
                <p className="text-[11px] text-gray-500 mt-1">Semester-wise payment options available</p>
              </div>
            </div>

            <ul className="space-y-2 text-xs text-gray-600 mb-4">
              <li>• Flexi-payment instalment options available through leading banking and NBFC partners.</li>
              <li>• Scholarship scheme includes concessions for eligible candidates and alumni.</li>
              <li>• Zero-cost EMI options provided on instant digital approval with minimal documentation.</li>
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
        universityId="muj"
        onOpenLeadModal={handleOpenLeadModal}
      />

      {/* ========================================================
          15. Placement / Career Support & 16. Top Hiring Companies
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
              Comprehensive support to connect online learners with high-impact corporate roles.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-[#FAFAFA] p-6 rounded-2xl border border-gray-200">
              <Briefcase className="text-[#F26522] mb-3" size={24} />
              <h3 className="font-bold text-gray-900 text-base mb-1">Placement Assistance</h3>
              <p className="text-xs sm:text-sm text-gray-600">
                Placement assistance and career services through Online Manipal (assistance, not a guaranteed job).
              </p>
            </div>

            <div className="bg-[#FAFAFA] p-6 rounded-2xl border border-gray-200">
              <Award className="text-[#F26522] mb-3" size={24} />
              <h3 className="font-bold text-gray-900 text-base mb-1">Industry Certifications</h3>
              <p className="text-xs sm:text-sm text-gray-600">
                Industry-recognised certifications and real-world capstone projects built into your learning.
              </p>
            </div>

            <div className="bg-[#FAFAFA] p-6 rounded-2xl border border-gray-200">
              <Users className="text-[#F26522] mb-3" size={24} />
              <h3 className="font-bold text-gray-900 text-base mb-1">Manipal Alumni Network</h3>
              <p className="text-xs sm:text-sm text-gray-600">
                1,50,000+ member Manipal global alumni network for professional referrals and executive mentoring.
              </p>
            </div>

            <div className="bg-[#FAFAFA] p-6 rounded-2xl border border-gray-200">
              <FileText className="text-[#F26522] mb-3" size={24} />
              <h3 className="font-bold text-gray-900 text-base mb-1">Resume &amp; Interview Prep</h3>
              <p className="text-xs sm:text-sm text-gray-600">
                Dedicated resume reviews, profile enhancement, and mock interviews with industry leaders.
              </p>
            </div>
          </div>

          {/* 16. Top Hiring Companies */}
          <div className="bg-[#FAFAFA] rounded-2xl border border-gray-200 p-6 sm:p-8">
            <div className="text-center max-w-3xl mx-auto mb-8">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#1A1A1A] mb-3">
                Top Hiring Companies
              </h3>
              <div className="w-16 h-1 bg-[#F26522] mx-auto rounded-full mb-3"></div>
              <p className="text-xs sm:text-sm text-gray-600">
                Organisations that commonly hire MBA graduates in India include:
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
              Illustrative list based on industry sources, not a confirmed MUJ placement partner list. Replace with verified recruiters from the university.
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
      <MarketingReviewsSection defaultUnivId="muj" />
      <MarketingVideoTestimonialsSection defaultUnivId="muj" />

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
              Frequently Asked Questions About MUJ Online MBA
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
                Get Complete Manipal University Jaipur Online MBA Information
              </h2>
              <p className="text-xs sm:text-sm text-gray-200 mb-6">
                Get details about:
              </p>

              <ul className="space-y-2.5 text-xs sm:text-sm text-gray-200 mb-6">
                {[
                  "Eligibility",
                  "Fees & EMI",
                  "Specializations and Curriculum",
                  "Career Opportunities",
                  "Admission Process",
                  "UGC-DEB Validity Confirmation"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-2.5">
                    <CheckCircle className="text-[#F26522] shrink-0" size={16} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Column: Lead Capture Form */}
            <div className="lg:col-span-6">
              <div className="bg-white text-gray-900 rounded-2xl p-6 sm:p-8 shadow-2xl border border-gray-100">
                <h3 className="text-xl font-bold text-[#0B1B48] mb-1">
                  Get MBA Details
                </h3>
                <p className="text-xs text-gray-500 mb-6">
                  Our admission counsellor will confirm UGC-DEB approval, current MUJ fees and the right specialization for you.
                </p>

                {finalSuccess ? (
                  <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6 text-center">
                    <CheckCircle className="text-emerald-600 mx-auto mb-2" size={32} />
                    <h4 className="font-bold text-emerald-900 text-sm mb-1">Thank you. Your details have been received.</h4>
                    <p className="text-xs text-emerald-700">
                      An admission counsellor will contact you within 24 hours with UGC-DEB validity confirmation, current MUJ fees and next steps.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleFinalSubmit} className="space-y-4">
                    <div className="bg-orange-50 border border-orange-200/80 rounded-lg p-2.5 text-[11px] sm:text-xs text-[#9A3412] flex items-center gap-1.5 leading-snug">
                      <span className="font-bold text-[#F26522] shrink-0">Eligibility:</span>
                      <span>3–4 yr UG degree (min. 50%) • Final year students eligible provisionally • Open to freshers & working pros</span>
                    </div>

                    {finalError && (
                      <div className="bg-red-50 text-red-600 text-xs p-3 rounded-lg border border-red-200">
                        {finalError}
                      </div>
                    )}

                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">Full Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Rahul Sharma"
                        value={finalForm.fullName}
                        onChange={(e) => setFinalForm({ ...finalForm, fullName: e.target.value })}
                        className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#F26522]"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1">Mobile Number *</label>
                        <input
                          type="tel"
                          required
                          maxLength={10}
                          placeholder="10-digit number"
                          value={finalForm.phone}
                          onChange={(e) => setFinalForm({ ...finalForm, phone: e.target.value.replace(/\D/g, '') })}
                          className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#F26522]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1">Email Address *</label>
                        <input
                          type="email"
                          required
                          placeholder="rahul@example.com"
                          value={finalForm.email}
                          onChange={(e) => setFinalForm({ ...finalForm, email: e.target.value })}
                          className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#F26522]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1">Student or Working *</label>
                        <select
                          value={finalForm.studentOrWorking}
                          onChange={(e) => setFinalForm({ ...finalForm, studentOrWorking: e.target.value })}
                          className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#F26522] bg-white"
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
                            onChange={(e) => setFinalForm({ ...finalForm, workExperienceYears: e.target.value })}
                            className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#F26522] bg-white"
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
                            onChange={(e) => setFinalForm({ ...finalForm, studentStatus: e.target.value })}
                            className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#F26522] bg-white"
                          >
                            <option value="Undergraduate">Undergraduate</option>
                            <option value="Postgraduate">Postgraduate</option>
                            <option value="Final Yr UG">Final Yr UG</option>
                          </select>
                        </div>
                      )}
                    </div>

                      <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1">Preferred Specialization *</label>
                        <select
                          value={finalForm.specialization}
                          onChange={(e) => setFinalForm({ ...finalForm, specialization: e.target.value })}
                          className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#F26522] bg-white"
                        >
                          <option value="Finance">Finance</option>
                          <option value="Marketing">Marketing</option>
                          <option value="Human Resource Management">Human Resource Management</option>
                          <option value="Analytics and Data Science">Analytics and Data Science</option>
                          <option value="IT and FinTech">IT and FinTech</option>
                          <option value="Operations Management">Operations Management</option>
                          <option value="International Business">International Business</option>
                          <option value="Information System Management">Information System Management</option>
                          <option value="Project Management">Project Management</option>
                          <option value="Supply Chain Management">Supply Chain Management</option>
                          <option value="BFSI">BFSI</option>
                          <option value="Digital Marketing">Digital Marketing</option>
                          <option value="Retail Management">Retail Management</option>
                          <option value="Dual Specialization">Dual Specialization</option>
                          <option value="Not Decided Yet">Not Decided Yet</option>
                        </select>
                      </div>

                    <button
                      type="submit"
                      disabled={finalSubmitting}
                      className="w-full bg-[#F26522] hover:bg-[#d9531e] text-white py-3 rounded-lg font-bold text-sm transition-colors shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                    >
                      <span>{finalSubmitting ? 'Submitting...' : 'Get MBA Details'}</span>
                      <ArrowRight size={16} />
                    </button>

                    <p className="text-[11px] text-gray-500 text-center leading-relaxed">
                      Our admission counsellor will confirm UGC-DEB approval, current MUJ fees and the right specialization for you.
                    </p>
                  </form>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================
          15. Internal Linking (Appendix A: CRO Note #15)
         ======================================================== */}
      <section className="py-12 bg-white border-t border-gray-200 cv-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-[#C87A18] block mb-1">
              Internal Navigation
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
              Explore Partner Universities &amp; MBA Specializations
            </h3>
            <p className="text-xs sm:text-sm text-gray-500">
              Compare accredited universities, check fees and discover domain-aligned MBA programmes across Marvell Education.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            {/* Other 5 Partner Universities */}
            <div className="bg-[#FAFAFA] p-5 rounded-2xl border border-gray-200">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#0B1B48] mb-3 flex items-center gap-1.5">
                <Building size={16} className="text-[#F26522]" />
                <span>Marvell Partner Universities (Online MBA)</span>
              </h4>
              <div className="flex flex-wrap gap-2 text-xs font-semibold">
                <a href="/online-mba/gla-university-online-mba/" className="px-3 py-1.5 rounded-lg bg-white hover:bg-orange-50 hover:text-[#F26522] text-gray-700 border border-gray-200 transition-colors">
                  GLA University Online MBA (NAAC A+)
                </a>
                <a href="/online-mba/amity-university-online-mba/" className="px-3 py-1.5 rounded-lg bg-white hover:bg-orange-50 hover:text-[#F26522] text-gray-700 border border-gray-200 transition-colors">
                  Amity University Online MBA
                </a>
                <a href="/online-mba/sikkim-manipal-university-online-mba/" className="px-3 py-1.5 rounded-lg bg-white hover:bg-orange-50 hover:text-[#F26522] text-gray-700 border border-gray-200 transition-colors">
                  Sikkim Manipal University Online MBA (NAAC A+)
                </a>
                <a href="/online-mba/lpu-online-mba/" className="px-3 py-1.5 rounded-lg bg-white hover:bg-orange-50 hover:text-[#F26522] text-gray-700 border border-gray-200 transition-colors">
                  LPU Online MBA (NAAC A++)
                </a>
                <a href="/online-mba/arka-jain-university-online-mba/" className="px-3 py-1.5 rounded-lg bg-white hover:bg-orange-50 hover:text-[#F26522] text-gray-700 border border-gray-200 transition-colors">
                  Arka Jain University Online MBA
                </a>
                <a href="/online-mba/" className="px-3 py-1.5 rounded-lg bg-white hover:bg-orange-50 hover:text-[#F26522] text-[#0B1B48] border border-blue-200 font-bold transition-colors">
                  Browse All 20+ Universities &rarr;
                </a>
              </div>
            </div>

            {/* Specialization Links */}
            <div className="bg-[#FAFAFA] p-5 rounded-2xl border border-gray-200">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#0B1B48] mb-3 flex items-center gap-1.5">
                <Briefcase size={16} className="text-[#F26522]" />
                <span>Popular MBA Specializations</span>
              </h4>
              <div className="flex flex-wrap gap-2 text-xs font-semibold">
                <a href="/online-mba/marketing-management/" className="px-3 py-1.5 rounded-lg bg-white hover:bg-orange-50 hover:text-[#F26522] text-gray-700 border border-gray-200 transition-colors">
                  Marketing Management
                </a>
                <a href="/online-mba/finance/" className="px-3 py-1.5 rounded-lg bg-white hover:bg-orange-50 hover:text-[#F26522] text-gray-700 border border-gray-200 transition-colors">
                  Finance
                </a>
                <a href="/online-mba/data-science/" className="px-3 py-1.5 rounded-lg bg-white hover:bg-orange-50 hover:text-[#F26522] text-gray-700 border border-gray-200 transition-colors">
                  Analytics &amp; Data Science
                </a>
                <a href="/online-mba/it-fintech/" className="px-3 py-1.5 rounded-lg bg-white hover:bg-orange-50 hover:text-[#F26522] text-gray-700 border border-gray-200 transition-colors">
                  IT and FinTech
                </a>
                <a href="/online-mba/operations-supply-chain/" className="px-3 py-1.5 rounded-lg bg-white hover:bg-orange-50 hover:text-[#F26522] text-gray-700 border border-gray-200 transition-colors">
                  Operations &amp; Supply Chain
                </a>
                <a href="/online-mba/digital-marketing/" className="px-3 py-1.5 rounded-lg bg-white hover:bg-orange-50 hover:text-[#F26522] text-gray-700 border border-gray-200 transition-colors">
                  Digital Marketing
                </a>
                <a href="/online-mba/international-business/" className="px-3 py-1.5 rounded-lg bg-white hover:bg-orange-50 hover:text-[#F26522] text-gray-700 border border-gray-200 transition-colors">
                  International Business
                </a>
                <a href="/online-mba/bfsi/" className="px-3 py-1.5 rounded-lg bg-white hover:bg-orange-50 hover:text-[#F26522] text-gray-700 border border-gray-200 transition-colors">
                  BFSI Management
                </a>
                <a href="/online-mba/information-systems/" className="px-3 py-1.5 rounded-lg bg-white hover:bg-orange-50 hover:text-[#F26522] text-gray-700 border border-gray-200 transition-colors">
                  Information Systems
                </a>
                <a href="/online-mba/retail-management/" className="px-3 py-1.5 rounded-lg bg-white hover:bg-orange-50 hover:text-[#F26522] text-gray-700 border border-gray-200 transition-colors">
                  Retail Management
                </a>
                <a href="/online-mba/healthcare-management/" className="px-3 py-1.5 rounded-lg bg-white hover:bg-orange-50 hover:text-[#F26522] text-gray-700 border border-gray-200 transition-colors">
                  Healthcare Management
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Institutional Disclaimer */}
      <section className="bg-gray-50 border-t border-gray-200 py-6 text-gray-500 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center leading-relaxed">
          <p>
            <strong>Disclaimer:</strong> Marvell Education is a higher education services and admission guidance company. We provide independent counselling support for select university programmes and are not an official university website. Manipal University Jaipur&apos;s name, logo and trademarks belong to the university.
          </p>
        </div>
      </section>

      {/* ========================================================
          Mobile Sticky CTA Bar
         ======================================================== */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-2.5 z-40 flex items-center gap-2 shadow-[0_-4px_16px_rgba(0,0,0,0.08)]">
        <button
          onClick={() => handleOpenLeadModal('mobile_sticky_muj_details', 'Get MBA Details', 'Our admission counsellor will confirm UGC-DEB approval, current MUJ fees and the right specialization for you.', 'Get Details')}
          className="flex-1 bg-[#F26522] hover:bg-[#D4551A] text-white py-2.5 px-2 rounded-lg font-bold text-xs flex items-center justify-center gap-1 shadow-sm cursor-pointer"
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
          <MessageSquare size={14} /> WhatsApp Us
        </a>

        <a
          href="tel:+919986893013"
          onClick={() => trackConversion('call_click')}
          className="bg-gray-800 text-white py-2.5 px-3 rounded-lg font-bold text-xs text-center flex items-center justify-center gap-1 shadow-sm"
        >
          <Phone size={14} /> Call Now
        </a>
      </div>

    </div>
  );
}

const faqsData = [
  {
    q: "Q1. Is Manipal University Jaipur Online MBA valid?",
    a: "Yes. MUJ is NAAC A+ accredited and the Online MBA is UGC-entitled, so the degree is at par with an on-campus degree. Verify current UGC-DEB entitlement on the official portal before enrolling."
  },
  {
    q: "Q2. What is the Manipal University Online MBA fee?",
    a: "MUJ's Online MBA fee is Rs. 43,750 per semester, approximately Rs. 1,75,000 for 4 semesters. Confirm the current fee and any scholarship with our counsellor."
  },
  {
    q: "Q3. Is Manipal University Online MBA the same as MAHE Online MBA?",
    a: "No. Manipal University Jaipur (MUJ) and Manipal Academy of Higher Education (MAHE) are different institutions with different eligibility and fees. This page covers MUJ."
  },
  {
    q: "Q4. How many specializations does MUJ Online MBA have?",
    a: "MUJ lists 13 career-focused electives, with single or dual specialization options."
  },
  {
    q: "Q5. What is the eligibility for MUJ Online MBA?",
    a: "A bachelor's degree with at least 50% marks (45% for reserved categories). Work experience is preferred but not required."
  },
  {
    q: "Q6. Is MUJ Online MBA a distance MBA?",
    a: "It is an online MBA delivered through live sessions, recorded content and an online platform with proctored exams, which is more interactive than a traditional distance or correspondence course."
  },
  {
    q: "Q7. Does MUJ Online MBA offer placements?",
    a: "Online Manipal provides placement assistance and career services. This is assistance, not a guaranteed job offer."
  },
  {
    q: "Q8. How does MUJ compare with Amity and LPU?",
    a: "MUJ sits in the middle on fee (about Rs. 1.75 lakh) and carries NAAC A+. LPU holds NAAC A++ with a similar fee after its current grant; Amity costs more with more specializations. See the comparison table."
  },
  {
    q: "Q9. Can I get a scholarship?",
    a: "Online Manipal lists a scholarship scheme, including a 20% concession for MUJ alumni. Ask our counsellor which category applies to you."
  },
  {
    q: "Q10. Is EMI available?",
    a: "Yes. Flexi-payment and EMI options are available through Online Manipal's official payment links."
  }
];
