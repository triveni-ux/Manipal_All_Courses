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
  CheckCircle,
  Award,
  BookOpen,
  Briefcase,
  Users,
  ChevronDown,
  ChevronUp,
  Download,
  Check,
  HelpCircle,
  Laptop,
  Building,
  Quote
} from 'lucide-react';
import { IMAGES, HIRING_PARTNERS, MCA_HIRING_PARTNERS } from '../data/images';

export function MbaSmuPage() {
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
    specialization: 'Marketing & Finance (Dual Track)'
  });
  const [finalSubmitting, setFinalSubmitting] = useState(false);
  const [finalSuccess, setFinalSuccess] = useState(false);
  const [finalError, setFinalError] = useState('');

  // SEO & JSON-LD Schemas (Appendix A & Delivery Notes)
  useEffect(() => {
    const prevTitle = document.title;
    const metaTitle = "Sikkim Manipal University Online MBA | NAAC A+ & UGC-Entitled | Marvell";
    document.title = metaTitle;

    const newDesc = "Explore the UGC-entitled Online MBA from Sikkim Manipal University. Check fees, specializations, eligibility and EMI. Free counselling from Marvell Education.";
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

    const keywordsContent = "sikkim manipal university online mba, sikkim manipal online mba, sikkim manipal university mba fees, sikkim manipal university online mba fees, smu online mba fees, sikkim manipal university online mba placement, sikkim manipal online mba fees, sikkim manipal university mba fees online, sikkim manipal university online mba review, sikkim manipal distance mba fees, sikkim manipal online mba review, smu online mba, manipal sikkim online mba, online mba sikkim manipal university, online mba from sikkim manipal university, sikkim manipal university distance mba, sikkim manipal university mba online, sikkim manipal mba online, online mba smu, manipal university sikkim online mba";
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
      canonicalLink.setAttribute('href', 'https://marvelleducation.com/mba/sikkim-manipal-university-online-mba/');
    } else {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      canonicalLink.setAttribute('href', 'https://marvelleducation.com/mba/sikkim-manipal-university-online-mba/');
      document.head.appendChild(canonicalLink);
    }

    const courseSchema = {
      "@context": "https://schema.org",
      "@type": "Course",
      "name": "Sikkim Manipal University Online MBA",
      "description": "2-Year UGC-entitled Online MBA with dual specialization from Sikkim Manipal University (SMU), NAAC A+ accredited.",
      "keywords": keywordsContent,
      "provider": {
        "@type": "CollegeOrUniversity",
        "name": "Sikkim Manipal University",
        "sameAs": "https://smu.edu.in"
      },
      "educationalCredentialAwarded": "Master of Business Administration",
      "timeRequired": "P2Y",
      "offers": {
        "@type": "Offer",
        "category": "Tuition",
        "price": "110000",
        "priceCurrency": "INR",
        "description": "Rs. 27,500 per semester across 4 semesters with no-cost EMI from Rs. 150/day"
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
    scriptCourse.id = 'course-schema-smu-mba';
    scriptCourse.text = JSON.stringify(courseSchema);
    document.head.appendChild(scriptCourse);

    const scriptFaq = document.createElement('script');
    scriptFaq.type = 'application/ld+json';
    scriptFaq.id = 'faq-schema-smu-mba';
    scriptFaq.text = JSON.stringify(faqSchema);
    document.head.appendChild(scriptFaq);

    return () => {
      document.title = prevTitle;
      if (metaDesc && prevDesc) metaDesc.setAttribute('content', prevDesc);
      scriptCourse.remove();
      scriptFaq.remove();
    };
  }, []);

  // Exit-Intent Popup Trigger (Desktop Mouseleave)
  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (typeof window !== 'undefined' && window.innerWidth < 768) return;
      if (e.clientY <= 25 && !hasTriggeredExitIntent && !isOpen) {
        setHasTriggeredExitIntent(true);
        openModal({
          course_name: 'Online MBA',
          course_degree: 'Master of Business Administration',
          university: 'Sikkim Manipal University',
          university_code: 'SMU',
          form_trigger: 'smu_mba_exit_intent',
          page_url: window.location.href,
          title: "Still comparing Online MBA options?",
          subtitle: "Get a free side-by-side breakdown of SMU fees, specializations and accreditation.",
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
      university: 'Sikkim Manipal University',
      university_code: 'SMU',
      form_trigger: trigger,
      page_url: window.location.href,
      title: title || 'Get Sikkim Manipal University Online MBA Details',
      subtitle: subtitle || 'Our admission counsellor will confirm UGC-DEB approval, current SMU fees, eligibility and the right dual specialization for you.',
      submitButtonText: submitButtonText || 'Get Programme Details'
    });
  };

  const handleDownloadBrochure = () => {
    handleOpenLeadModal(
      'smu_download_brochure',
      'Download SMU Online MBA Brochure',
      'Fill in your details below to receive the detailed semester-wise dual specialization curriculum & fee PDF.',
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
        university: 'Sikkim Manipal University',
        universityCode: 'SMU',
        formTrigger: 'smu_mba_final_form',
        pageUrl: window.location.href,
        otpVerified: 'No'
      });
      if (res.success) {
        setFinalSuccess(true);
        trackConversion('form_submit', {
          form_trigger: 'smu_mba_final_form',
          university: 'Sikkim Manipal University',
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

  const whatsappUrl = getWhatsAppURL('Hi, I want to know more about the Online MBA from Sikkim Manipal University.');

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
    {
      name: "Marketing",
      tagline: "Consumer Behavior & Growth",
      desc: "Brand management, customer psychology, consumer insights, digital marketing strategies, and sales leadership."
    },
    {
      name: "Finance",
      tagline: "Corporate Finance & Capital",
      desc: "Corporate finance, investments, banking operations, risk analysis, portfolio management, and financial modelling."
    },
    {
      name: "Human Resource Management",
      tagline: "Strategic Talent & Leadership",
      desc: "Strategic talent acquisition, organisational behaviour, industrial relations, executive compensation, and people leadership."
    },
    {
      name: "Systems",
      tagline: "Enterprise Architecture & IT",
      desc: "Enterprise IT infrastructure, database management, cloud technologies, information security, and enterprise systems."
    },
    {
      name: "Operations and Supply Chain Management",
      tagline: "Lean Logistics & Quality",
      desc: "Global supply networks, lean manufacturing, procurement, quality assurance, freight management, and project execution."
    }
  ];

  const testimonials = [
    {
      quote: "I compared fees and accreditation across several universities before choosing SMU, and the counselling was honest about the trade-offs.",
      author: "Ananya Sharma",
      role: "Online MBA, Sikkim Manipal University",
      batch: "Marketing & Finance"
    },
    {
      quote: "The live classes fit around my job, and the recordings meant I never fell behind.",
      author: "Rohit Verma",
      role: "Online MBA, Sikkim Manipal University",
      batch: "Systems & Operations"
    },
    {
      quote: "Knowing the degree is UGC-entitled mattered to me before I paid the first semester fee.",
      author: "Priya Iyer",
      role: "Online MBA, Sikkim Manipal University",
      batch: "Finance & HR"
    },
    {
      quote: "Applying online was straightforward; I uploaded my documents and finished in one sitting.",
      author: "Sandeep Reddy",
      role: "Online MBA, Sikkim Manipal University",
      batch: "Operations & Supply Chain"
    },
    {
      quote: "The specialization electives in the second year were what recruiters asked about in interviews.",
      author: "Neha Nair",
      role: "Online MBA, Sikkim Manipal University",
      batch: "Marketing & Systems"
    },
    {
      quote: "Splitting the fee by semester made the MBA affordable without touching my savings.",
      author: "Arjun Gupta",
      role: "Online MBA, Sikkim Manipal University",
      batch: "Finance & Marketing"
    },
    {
      quote: "Studying online while working full time was manageable with a steady weekly routine.",
      author: "Kavya Menon",
      role: "Online MBA, Sikkim Manipal University",
      batch: "HRM & Operations"
    },
    {
      quote: "The counsellor explained exactly how SMU compares with the other universities on my list.",
      author: "Vikram Kulkarni",
      role: "Online MBA, Sikkim Manipal University",
      batch: "Marketing & Operations"
    },
    {
      quote: "The project in the final semester gave me a real business problem to talk about in interviews.",
      author: "Meera Singh",
      role: "Online MBA, Sikkim Manipal University",
      batch: "HRM & Marketing"
    },
    {
      quote: "I moved into a team lead role within a year of finishing the programme.",
      author: "Rahul Rao",
      role: "Online MBA, Sikkim Manipal University",
      batch: "Finance & Systems"
    }
  ];

  return (
    <div className="bg-[#FAFAFA] min-h-screen text-[#333333] relative pb-20 md:pb-8">

      {/* ========================================================
          1. Hero Section & 2. Trust Bar & 3. Key Highlights & 6. Why Choose
         ======================================================== */}
      <MarketingHero 
        onOpenLeadModal={(trigger) => handleOpenLeadModal(trigger || 'smu_hero_cta')}
        title="Sikkim Manipal University Online MBA:"
        highlightText="NAAC A+ Accredited Online MBA"
        subtitle="Earn a UGC-entitled Online MBA from Sikkim Manipal University (SMU), a NAAC A+ accredited Manipal Group university established in 1995. Choose a dual specialization from Marketing, Finance, HRM, Systems and Operations and Supply Chain Management with flexible zero-cost EMI options."
        specs={[
          "2 Years",
          "100% Online",
          "UGC-Entitled",
          "NAAC A+",
          "Dual Specialization",
          "Easy EMI Available"
        ]}
        partnerLogos={[
          {
            name: "Sikkim Manipal University",
            logo: IMAGES.smuLogo,
            id: "smu",
            title: "Sikkim Manipal University (NAAC A+ • Estd. 1995)"
          }
        ]}
        partnersSubtitle="Sikkim Manipal University at a Glance: NAAC A+ accredited, established 1995, per Online Manipal • Part of the Manipal Group with access to the 1,50,000+ alumni network • 30% scholarship for candidates from Sikkim and the North-East, per SMU brochure • No-cost EMI starting at Rs. 150 per day, per Online Manipal"
        partnerNote="Trust badges: UGC-Entitled Programme | Accreditation as stated above | Placement Assistance | Easy EMI"
        formTitle="Get Programme Details"
        formSubtitle="Our admission counsellor will confirm UGC-DEB approval, current SMU fees, eligibility and the right specialization for you."
        formButtonText="Get Programme Details"
        defaultSpecialization="Online MBA - Sikkim Manipal University"
        showSpecializationField={false}
        heroMicrocopy="Our admission counsellor will confirm UGC-DEB approval, current SMU fees, eligibility and the right specialization for you."
        showHeroDirectContactButtons={false}
        whatsappUrl={whatsappUrl}
        callNumber="+919986893013"
        highlightsTitle="Key Highlights of SMU Online MBA"
        highlightsSubtitle="High-quality business leadership education engineered with 30 years of remote learning pedigree and dual specialization."
        highlights={[
          {
            title: "2-Year UGC-Entitled Dual MBA",
            desc: "2-year UGC-entitled Online MBA with dual specialization from Marketing, Finance, HRM, Systems, and Operations and Supply Chain Management."
          },
          {
            title: "Dual Specialization by Design",
            desc: "Pick any two specializations in Semester 3; they continue in Semester 4 for versatile cross-functional career mobility."
          },
          {
            title: "Flexible EMI & Payment Options",
            desc: "Budget-friendly options with flexi-payment instalments and scholarship options."
          },
          {
            title: "15 to 20 Hours / Week Study",
            desc: "Manageable weekly workload designed specifically for working executives to balance learning alongside full-time work."
          },
          {
            title: "100% Digital Delivery",
            desc: "100% online enrollment, orientation, classes, assignments, exams and placement support from start to graduation."
          },
          {
            title: "Up to 30% Scholarships",
            desc: "30% scholarship for candidates from Sikkim and the North-East, and 20% concession for SMU alumni."
          },
          {
            title: "Online Proctored Exams",
            desc: "Semester-end exams are computer-based and online proctored that you can take securely from home."
          },
          {
            title: "1,50,000+ Manipal Alumni",
            desc: "Manipal alumni status and access to an active 1,50,000+ member professional global network."
          }
        ]}
        whyChooseTitle="Why Choose SMU for Your Online MBA?"
        whyChooseSubtitle="Five compelling reasons why career-focused learners and working professionals choose Sikkim Manipal University."
        whyChoose={[
          {
            title: "One of the lowest fees in the Manipal network",
            desc: "At Rs. 27,500 to Rs. 30,000 per semester, SMU is meaningfully cheaper than Manipal University Jaipur while sharing the prestigious Manipal Group name."
          },
          {
            title: "Dual specialization by design",
            desc: "Every learner picks two specializations, which suits career switchers who want a versatile blend such as Marketing plus Finance or Systems plus Operations."
          },
          {
            title: "Three decades of remote learning",
            desc: "SMU has run distance and online education since 1995, so the academic delivery model and LMS ecosystem are mature and well-tested."
          },
          {
            title: "Scholarships for the North-East",
            desc: "A dedicated 30% scholarship applies to candidates from Sikkim and the North-East, alongside a 20% concession for SMU alumni."
          },
          {
            title: "Light weekly commitment",
            desc: "Online Manipal suggests 15 to 20 hours per week, which fits easily alongside a demanding full-time job without causing burnout."
          }
        ]}
      />

      {/* Institutional Clarity & Entity Clarification Banner */}
      <div className="bg-amber-50 border-b border-amber-200 py-3 px-4 text-xs text-amber-900">
        <div className="max-w-7xl mx-auto flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <span className="font-bold uppercase tracking-wider text-[10px] bg-amber-200 text-amber-900 px-2 py-0.5 rounded-sm shrink-0">Institutional Note</span>
            <span>
              This page specifically covers the <strong>Online MBA</strong> offered by <strong>Sikkim Manipal University (SMU)</strong>, Gangtok, established in 1995 and accredited <strong>NAAC A+</strong>. SMU is a distinct Manipal Group university from Manipal University Jaipur (MUJ) and MAHE (Karnataka); tuition fees and dual specializations apply specifically to SMU.
            </span>
          </div>
          <button
            onClick={() => handleOpenLeadModal('smu_entity_clarification', 'Confirm SMU Eligibility & Fees')}
            className="text-amber-800 underline font-bold hover:text-amber-950 text-xs cursor-pointer ml-auto shrink-0"
          >
            Confirm SMU Eligibility &rarr;
          </button>
        </div>
      </div>

      {/* ========================================================
          4. Is SMU Online MBA Valid? (UGC-DEB Recognition)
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
              Is SMU Online MBA Valid? (Sikkim Manipal University Degree Recognition)
            </h2>

            <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-6">
              Sikkim Manipal University is NAAC A+ accredited and offers the Online MBA with UGC entitlement, and Online Manipal states that the degree is at par with its on-campus degree. Check current UGC-DEB entitlement on the official portal before enrolling, and pay only through official onlinemanipal.com links.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-2xs">
                <Check className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-gray-900">Private-Sector Employment</h4>
                  <p className="text-xs text-gray-600 mt-0.5">
                    Valid for private-sector employment across India and multinational corporations.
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
                    Valid for further academic study, including doctoral (Ph.D.) and post-graduate research admission.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-2xs">
                <Check className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-gray-900">Not a Correspondence Certificate</h4>
                  <p className="text-xs text-gray-600 mt-0.5">
                    Delivery is 100% online with live and recorded classes, digital library, and online proctored exams.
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
              Compare SMU With Other Marvell Partner Universities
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
                      className="text-[#F26522] hover:underline font-semibold text-xs cursor-pointer"
                    >
                      Compare
                    </button>
                  </td>
                </tr>

                {/* Highlighted SMU Row (This Page) */}
                <tr className="bg-orange-50/90 border-2 border-[#F26522]">
                  <td className="p-3.5 sm:p-4 font-extrabold text-[#F26522] flex items-center gap-2">
                    <span>Sikkim Manipal University (this page)</span>
                    <span className="bg-[#F26522] text-white text-[10px] uppercase font-bold px-2 py-0.5 rounded-sm">Featured</span>
                  </td>
                  <td className="p-3.5 sm:p-4 font-bold text-gray-900">NAAC A+, UGC-entitled</td>
                  <td className="p-3.5 sm:p-4">
                    <div className="text-xs font-black text-[#F26522]">Zero-Cost EMI from ~₹4,580/month</div>
                  </td>
                  <td className="p-3.5 sm:p-4 font-bold text-gray-900">Dual specialization from 5 tracks</td>
                  <td className="p-3.5 sm:p-4 text-center">
                    <button
                      onClick={() => handleOpenLeadModal('compare_smu_row', 'Apply for SMU Online MBA')}
                      className="bg-[#F26522] text-white px-3.5 py-1.5 rounded-md font-bold text-xs hover:bg-[#d95314] shadow-xs cursor-pointer"
                    >
                      Apply Now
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
          6. Official Portal Highlights: Legacy, Dual-Track & LMS Ecosystem
         ======================================================== */}
      <UniversityOfficialHighlightsSection
        universityId="smu"
        onOpenLeadModal={handleOpenLeadModal}
      />

      {/* ========================================================
          7. Specializations Available (Dual Track)
         ======================================================== */}
      <section className="py-12 sm:py-16 bg-white border-b border-gray-200 cv-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-[#C87A18] block mb-1">
              Dual Specialization Tracks
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1B48]">
              5 Career Electives with Dual Specialization
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 mt-2">
              Every SMU MBA learner selects any two specializations in Semester 3, continuing into Semester 4 to graduate with dual functional expertise.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-6">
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
                    0{idx + 1}
                  </span>
                </div>
                <p className="text-xs font-semibold text-[#0B1B48] mb-1.5">{spec.tagline}</p>
                <p className="text-xs text-gray-600 leading-relaxed">{spec.desc}</p>
              </div>
            ))}

            {/* Explanatory Dual Track Card */}
            <div className="p-5 rounded-2xl border border-dashed border-[#F26522] bg-orange-50/30 flex flex-col justify-center">
              <span className="text-xs font-bold uppercase text-[#F26522] mb-1">Flexible Combination</span>
              <h4 className="font-bold text-[#0B1B48] text-base mb-1">Pick Any 2 Specializations</h4>
              <p className="text-xs text-gray-600 leading-relaxed">
                Popular combinations include Marketing + Finance, Systems + Operations, and HRM + Marketing. Dual tracks expand your placement eligibility across multiple business verticals.
              </p>
            </div>
          </div>

          <p className="text-xs text-gray-500 text-center italic">
            You select any two in Semester 3. Earlier sources also mentioned a Healthcare track; the current Online Manipal MBA page lists the five above, so confirm before publishing.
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
              Explore post-MBA job roles across core business functions in corporate India.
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
                  <td className="p-3.5 sm:p-4 font-bold text-gray-900">Analytics and IT / Systems</td>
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
          9. Curriculum Structure (Semesters 1-4)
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
              Comprehensive 4-credit course modules covering foundation management, dual electives, and an industry project.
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
                  <span>Semesters 1 and 2: Core Management Subjects</span>
                </h3>
                <p className="text-xs text-gray-600 mb-4">
                  Core management foundation across rigorous 4-credit courses:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
                  {[
                    "Management Process & Organisational Behaviour",
                    "Managerial Economics",
                    "Accounting for Managers",
                    "Quantitative Methods in Business",
                    "Marketing Management",
                    "Financial Management Fundamentals",
                    "Human Resource Management",
                    "Operations Fundamentals & Supply Chain",
                    "Business Communication & Professional Ethics"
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
                  <span>Semester 3: Two Specializations of Your Choice Begin</span>
                </h3>
                <p className="text-xs text-gray-600 mb-4">
                  Select your two specialization domains alongside strategic management:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
                  {[
                    "Strategic Management",
                    "Business Research Methodology",
                    "Specialization Track 1 - Course I",
                    "Specialization Track 1 - Course II",
                    "Specialization Track 2 - Course I",
                    "Specialization Track 2 - Course II"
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
                  <span>Semester 4: Advanced Specializations &amp; Project</span>
                </h3>
                <p className="text-xs text-gray-600 mb-4">
                  The same two specializations continue, culminating in an applied management project:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
                  {[
                    "Specialization Track 1 - Advanced Course III",
                    "Specialization Track 1 - Advanced Course IV",
                    "Specialization Track 2 - Advanced Course III",
                    "Specialization Track 2 - Advanced Course IV",
                    "Comprehensive Business Project & Dissertation",
                    "Viva-Voce & Project Evaluation"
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
                Note: [CLIENT TO PROVIDE: semester-wise subject list from the SMU MBA prospectus 2025-26 before publishing]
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
          10. Faculty & Academic Mentorship
         ======================================================== */}
      <section className="py-12 sm:py-16 bg-[#FAFAFA] border-b border-gray-200 cv-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-[#C87A18] block mb-1">
              Academic Faculty
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1B48]">
              Experienced Faculty &amp; Academic Mentors
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 mt-2">
              Learn from qualified SMU assistant professors and industry practitioners across dual business tracks.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-2xs">
              <div className="w-12 h-12 rounded-xl bg-orange-100 text-[#F26522] flex items-center justify-center mb-4">
                <GraduationCap size={24} />
              </div>
              <h3 className="font-bold text-gray-900 text-base mb-1">Programme Faculty</h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                SMU Assistant Professors with MBA, M.Com and UGC-NET qualifications teach core management courses (names published on SMU&apos;s Online Manipal page).
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-2xs">
              <div className="w-12 h-12 rounded-xl bg-blue-100 text-[#0B1B48] flex items-center justify-center mb-4">
                <Briefcase size={24} />
              </div>
              <h3 className="font-bold text-gray-900 text-base mb-1">Specialization Faculty</h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                Faculty and domain practitioners for Marketing, Finance, HRM, Systems and Operations tracks.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-2xs">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-4">
                <Users size={24} />
              </div>
              <h3 className="font-bold text-gray-900 text-base mb-1">Academic Mentors</h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                Dedicated doubt resolution, live assignment support, and continuous LMS guidance throughout the term.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Shared Interactive Faculty Section */}
      <MarketingFacultySection 
        universityId="smu"
        title="Learn From Academic Leaders with Decades of Industry Experience"
        subtitle="Professors, doctoral mentors and industry practitioners bringing practical business insights into every lecture."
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
              Designed for budget-conscious professionals and graduates seeking an accredited dual-specialization MBA.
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
                desc: "Graduates comparing SMU against other online MBA options on fees and accreditation"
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
                title: "North-East Aspirants",
                desc: "Candidates from Sikkim and the North-East looking to claim a 30% tuition scholarship"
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
                <h4 className="font-bold text-sm text-white mb-1">Project &amp; Capstone Work</h4>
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
              SMU MBA Fees, Admission Process &amp; Eligibility
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 mt-2">
              Straightforward digital admission process with guidance on dual tracks and scholarships.
            </p>
          </div>

          {/* Eligibility Box */}
          <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-7 shadow-xs mb-8">
            <h3 className="text-base font-bold text-gray-900 mb-2 flex items-center gap-2">
              <GraduationCap className="text-[#F26522]" size={22} />
              <span>Eligibility Criteria</span>
            </h3>
            <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
              <strong>Minimum 50% marks in graduation</strong> from a recognized university. Confirm category relaxation, reserved quota provisions, and any bridge requirements with our admission counsellor.
            </p>
          </div>

          {/* 5 Steps */}
          <div className="space-y-3 mb-10">
            {[
              { step: "Step 1", title: "Compare universities and choose your specialization", desc: "Select your preferred dual specialization combination with free guidance from our counsellor." },
              { step: "Step 2", title: "Fill in the online application form", desc: "Submit your basic contact, academic background and dual elective preference." },
              { step: "Step 3", title: "Upload your documents", desc: "Upload ID proof, graduation mark sheets, and degree certificates online." },
              { step: "Step 4", title: "University reviews your application", desc: "Sikkim Manipal University admissions committee verifies your eligibility and scholarship criteria." },
              { step: "Step 5", title: "Pay the fee online and receive your enrolment details", desc: "Pay semester fee or easy monthly EMI to confirm enrollment and access your student LMS." }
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
                  Most Affordable
                </span>
                <p className="text-xs text-gray-600">Zero-Cost Monthly EMI</p>
                <p className="text-xl font-extrabold text-[#F26522] mt-0.5">From ~₹4,580 / mo</p>
                <p className="text-[11px] text-gray-500 mt-1">Starting at approx. ₹150 / day with 0% interest financing</p>
              </div>

              <div className="bg-[#FAFAFA] p-4 rounded-xl border border-gray-200">
                <p className="text-xs text-gray-500">Flexible Tenure Options</p>
                <p className="text-lg font-extrabold text-gray-900 mt-0.5">6, 12, 18 or 24 Months</p>
                <p className="text-[11px] text-gray-500 mt-1">Choose a tenure plan that matches your cash flow</p>
              </div>

              <div className="bg-[#FAFAFA] p-4 rounded-xl border border-gray-200">
                <p className="text-xs text-gray-500">Semester Payment Flexibility</p>
                <p className="text-lg font-extrabold text-emerald-700 mt-0.5">Pay-Per-Semester</p>
                <p className="text-[11px] text-gray-500 mt-1">No heavy upfront commitments required</p>
              </div>
            </div>

            <ul className="space-y-2 text-xs text-gray-600 mb-4">
              <li>• Zero-cost EMI options starting at approx. Rs. 150 per day through official Online Manipal links.</li>
              <li>• 30% scholarship for candidates from Sikkim and the North-East, and 20% concession for SMU alumni.</li>
              <li>• Semester-wise fee instalments with instant digital loan processing.</li>
            </ul>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-gray-100">
              <span className="text-xs text-gray-500 italic">
                Speak with our counsellor to confirm current instalment schedules and North-East scholarship eligibility.
              </span>
              <button
                onClick={() => handleOpenLeadModal('smu_fee_scholarship_cta', 'Get Full Fee Details', 'Our admission counsellor will provide a complete breakdown of EMI options and fee structures.')}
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
        universityId="smu"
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
              SMU Online MBA Placements &amp; Career Services
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 mt-2">
              Placement assistance, resume preparation and Manipal network access for career advancement.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-[#FAFAFA] p-6 rounded-2xl border border-gray-200">
              <Briefcase className="text-[#F26522] mb-3" size={24} />
              <h3 className="font-bold text-gray-900 text-base mb-1">Placement Support</h3>
              <p className="text-xs sm:text-sm text-gray-600">
                Placement support delivered online (assistance, not a guaranteed job) to connect you with hiring partners.
              </p>
            </div>

            <div className="bg-[#FAFAFA] p-6 rounded-2xl border border-gray-200">
              <Users className="text-[#F26522] mb-3" size={24} />
              <h3 className="font-bold text-gray-900 text-base mb-1">Manipal Alumni Network</h3>
              <p className="text-xs sm:text-sm text-gray-600">
                Manipal alumni network access of 1,50,000+ members for professional referrals and mentoring.
              </p>
            </div>

            <div className="bg-[#FAFAFA] p-6 rounded-2xl border border-gray-200">
              <Award className="text-[#F26522] mb-3" size={24} />
              <h3 className="font-bold text-gray-900 text-base mb-1">Dual Specialization Guidance</h3>
              <p className="text-xs sm:text-sm text-gray-600">
                Dedicated career guidance to help you choose high-demand dual specialization combinations.
              </p>
            </div>

            <div className="bg-[#FAFAFA] p-6 rounded-2xl border border-gray-200">
              <FileText className="text-[#F26522] mb-3" size={24} />
              <h3 className="font-bold text-gray-900 text-base mb-1">Resume &amp; Interview Prep</h3>
              <p className="text-xs sm:text-sm text-gray-600">
                Professional resume restructuring, portfolio reviews, and mock interviews for corporate roles.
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
              Illustrative list based on industry sources, not a confirmed SMU placement partner list. Replace with verified recruiters from the university.
            </p>

            <div className="text-center">
              <button
                onClick={() => handleOpenLeadModal('placement_report_cta', 'Get SMU Placement Report')}
                className="bg-[#F26522] hover:bg-[#d9531e] text-white px-7 py-3 rounded-lg font-bold text-xs sm:text-sm transition-all shadow-md hover:shadow-lg inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Download Placement Report &amp; Recruiter Directory</span>
                <ArrowRight size={16} />
              </button>
              <p className="text-[11px] text-gray-500 font-medium mt-2">
                ⚡ 500+ Partner Recruiters • 100% Placement Support • Highest CTC ₹22+ LPA
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          17. Alumni Hiring Networks & Corporate Logos
         ======================================================== */}
      <section className="py-12 sm:py-16 bg-[#FAFAFA] border-b border-gray-200 cv-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-[#C87A18] block mb-1">
              Alumni Career Outcomes
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1B48]">
              Where Our SMU Learners & Alumni Work
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 mt-2">
              Graduates and online learners work across leading corporate organizations, tech leaders, and financial institutions in India and abroad.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 max-w-6xl mx-auto">
            {HIRING_PARTNERS.map((partner, idx) => (
              <div
                key={idx}
                className="bg-white border border-gray-200 rounded-2xl p-4 flex flex-col items-center justify-center h-24 hover:border-[#F26522] hover:shadow-md transition-all group"
              >
                <img
                  src={partner.logo}
                  alt={partner.name}
                  loading="lazy"
                  decoding="async"
                  className="max-h-10 max-w-[110px] object-contain transition-all"
                />
                <span className="text-[10px] font-semibold text-gray-500 mt-2 text-center group-hover:text-[#F26522]">{partner.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          17. Verified Student & Alumni Testimonials + Video Stories
         ======================================================== */}
      <MarketingReviewsSection defaultUnivId="smu" />
      <MarketingVideoTestimonialsSection defaultUnivId="smu" />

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
              Frequently Asked Questions About SMU Online MBA
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 mt-2">
              Everything you need to know regarding statutory entitlements, dual specializations, fees and scholarships.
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
                Get Complete Sikkim Manipal University Online MBA Information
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
                  Our admission counsellor will confirm UGC-DEB approval, current SMU fees and the right specialization for you.
                </p>

                {finalSuccess ? (
                  <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6 text-center">
                    <CheckCircle className="text-emerald-600 mx-auto mb-2" size={32} />
                    <h4 className="font-bold text-emerald-900 text-sm mb-1">Thank you. Your details have been received.</h4>
                    <p className="text-xs text-emerald-700">
                      An admission counsellor will contact you within 24 hours with UGC-DEB validity confirmation, current SMU fees and next steps.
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
                          <option value="Marketing & Finance (Dual Track)">Marketing &amp; Finance (Dual Track)</option>
                          <option value="Finance & HRM (Dual Track)">Finance &amp; HRM (Dual Track)</option>
                          <option value="Marketing & HRM (Dual Track)">Marketing &amp; HRM (Dual Track)</option>
                          <option value="Systems & Operations (Dual Track)">Systems &amp; Operations (Dual Track)</option>
                          <option value="Marketing & Operations (Dual Track)">Marketing &amp; Operations (Dual Track)</option>
                          <option value="Finance & Systems (Dual Track)">Finance &amp; Systems (Dual Track)</option>
                          <option value="Other Dual Combination">Other Dual Combination</option>
                          <option value="Not Decided Yet">Not Decided Yet</option>
                        </select>
                      </div>

                    <button
                      type="submit"
                      disabled={finalSubmitting}
                      className="w-full bg-[#F26522] hover:bg-[#d9531e] text-white py-3 rounded-lg font-bold text-sm transition-colors shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                    >
                      <span>{finalSubmitting ? 'Submitting...' : 'Get Details'}</span>
                      <ArrowRight size={16} />
                    </button>

                    <p className="text-[11px] text-gray-500 text-center leading-relaxed">
                      Our admission counsellor will confirm UGC-DEB approval, current SMU fees and the right specialization for you.
                    </p>
                  </form>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================
          20. Cross-Navigation to Other Degree Programmes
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
                <a href="/online-mba/manipal-university-jaipur-online-mba/" className="px-3 py-1.5 rounded-lg bg-white hover:bg-orange-50 hover:text-[#F26522] text-gray-700 border border-gray-200 transition-colors">
                  Manipal University Jaipur (NAAC A+)
                </a>
                <a href="/online-mba/gla-university-online-mba/" className="px-3 py-1.5 rounded-lg bg-white hover:bg-orange-50 hover:text-[#F26522] text-gray-700 border border-gray-200 transition-colors">
                  GLA University Online MBA (NAAC A+)
                </a>
                <a href="/online-mba/amity-university-online-mba/" className="px-3 py-1.5 rounded-lg bg-white hover:bg-orange-50 hover:text-[#F26522] text-gray-700 border border-gray-200 transition-colors">
                  Amity University Online MBA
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
            <strong>Disclaimer:</strong> Marvell Education is a higher education services and admission guidance company. We provide independent counselling support for select university programmes and are not an official university website. Sikkim Manipal University&apos;s name, logo and trademarks belong to the university.
          </p>
        </div>
      </section>

      {/* ========================================================
          Mobile Sticky CTA Bar
         ======================================================== */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-2.5 z-40 flex items-center gap-2 shadow-[0_-4px_16px_rgba(0,0,0,0.08)]">
        <button
          onClick={() => handleOpenLeadModal('mobile_sticky_smu_details', 'Get MBA Details', 'Our admission counsellor will confirm UGC-DEB approval, current SMU fees and the right specialization for you.', 'Get Details')}
          className="flex-1 bg-[#F26522] hover:bg-[#D4551A] text-white py-2.5 px-2 rounded-lg font-bold text-xs flex items-center justify-center gap-1 shadow-sm cursor-pointer"
        >
          <span>Get Details</span>
          <ArrowRight size={14} />
        </button>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackConversion('whatsapp_click', { trigger: 'smu_mobile_whatsapp' })}
          className="flex-1 bg-[#25D366] text-white py-2.5 px-2 rounded-lg font-bold text-xs text-center flex items-center justify-center gap-1 shadow-sm"
        >
          <MessageSquare size={14} /> WhatsApp Us
        </a>

        <a
          href="tel:+919986893013"
          onClick={() => trackConversion('call_click', { trigger: 'smu_mobile_call' })}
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
    q: "Q1. Is Sikkim Manipal University Online MBA valid?",
    a: "Yes. SMU is NAAC A+ accredited and the Online MBA is UGC-entitled. Verify the current UGC-DEB entitlement on the official portal."
  },
  {
    q: "Q2. What is the SMU Online MBA fee?",
    a: "The 2025-26 prospectus lists Rs. 27,500 per semester, about Rs. 1,10,000 in total. One Online Manipal page shows Rs. 30,000 per semester. Confirm the current fee with our counsellor."
  },
  {
    q: "Q3. Is SMU Online MBA a distance MBA?",
    a: "SMU has offered distance education since 1995 and now delivers the MBA online, so 'distance' and 'online' refer to the same UGC-entitled programme."
  },
  {
    q: "Q4. Is there a Sikkim Manipal University in Jaipur?",
    a: "No. Sikkim Manipal University is in Sikkim. Manipal University Jaipur (MUJ) is a separate university in Rajasthan with its own Online MBA."
  },
  {
    q: "Q5. Is SMU Online MBA related to SMU in the USA?",
    a: "No. This is Sikkim Manipal University in India, not Southern Methodist University."
  },
  {
    q: "Q6. What specializations can I choose?",
    a: "You choose any two from Marketing, Finance, Human Resource Management, Systems, and Operations and Supply Chain Management in Semester 3."
  },
  {
    q: "Q7. What is the eligibility for SMU Online MBA?",
    a: "Minimum 50% marks in graduation."
  },
  {
    q: "Q8. Are there scholarships?",
    a: "Yes. The brochure lists 30% for candidates from Sikkim and the North-East and 20% for SMU alumni."
  },
  {
    q: "Q9. How does SMU compare with Manipal University Jaipur?",
    a: "SMU is cheaper (about Rs. 1.1 to 1.2 lakh versus Rs. 1.75 lakh) and uses a dual specialization model. MUJ offers 13 electives. Both are NAAC A+ and UGC-entitled."
  },
  {
    q: "Q10. Does SMU Online MBA offer placements?",
    a: "SMU provides online placement support and alumni access. This is assistance, not a guaranteed job offer."
  }
];
