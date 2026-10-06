import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useModal } from '../context/ModalContext';
import { MarketingHero } from '../components/mba-marketing/MarketingHero';
import { MarketingFacultySection } from '../components/mba-marketing/MarketingFacultySection';
import { MarketingVideoTestimonialsSection } from '../components/mba-marketing/MarketingVideoTestimonialsSection';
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

export function MbaLpuPage() {
  const { openModal, isOpen } = useModal();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeSem, setActiveSem] = useState<number>(1);
  const [hasTriggeredExitIntent, setHasTriggeredExitIntent] = useState(false);

  // Final CTA Form State
  const [finalForm, setFinalForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    highestQualification: "Bachelor's Degree",
    specialization: 'Marketing'
  });
  const [finalSubmitting, setFinalSubmitting] = useState(false);
  const [finalSuccess, setFinalSuccess] = useState(false);
  const [finalError, setFinalError] = useState('');

  // SEO & JSON-LD Schemas (Zero fee mention policy, focusing on EMI)
  useEffect(() => {
    const prevTitle = document.title;
    const metaTitle = "LPU Online MBA | EMI & Eligibility | Marvell";
    document.title = metaTitle;

    const newDesc = "Explore the UGC-entitled & AICTE-approved Online MBA from LPU. Check EMI options, specializations, eligibility. Free counselling from Marvell Education.";
    let metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', newDesc);
    } else {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      metaDesc.setAttribute('content', newDesc);
      document.head.appendChild(metaDesc);
    }

    // Keywords
    const keywordsContent = "lpu online mba, lovely professional university online mba, lpu online mba emi, lpu mba online, online mba lpu university";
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
      canonicalLink.setAttribute('href', 'https://marvelleducation.com/mba/lpu-online-mba/');
    } else {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      canonicalLink.setAttribute('href', 'https://marvelleducation.com/mba/lpu-online-mba/');
      document.head.appendChild(canonicalLink);
    }

    // Course Schema (JSON-LD) with provider set to LPU Online (No fee mention)
    const courseSchema = {
      "@context": "https://schema.org",
      "@type": "Course",
      "name": "LPU Online MBA",
      "description": "2-Year UGC-entitled and AICTE-approved Online MBA from Lovely Professional University, NAAC A++ accredited with 12 specializations (single or dual) and zero-cost EMI.",
      "keywords": keywordsContent,
      "provider": {
        "@type": "CollegeOrUniversity",
        "name": "Lovely Professional University Online",
        "sameAs": "https://www.lpu.in"
      },
      "educationalCredentialAwarded": "Master of Business Administration",
      "timeRequired": "P2Y",
      "hasCourseInstance": {
        "@type": "CourseInstance",
        "courseMode": "Online",
        "courseWorkload": "PT10H"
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

    const addJsonLd = (schema: object, id: string) => {
      let script = document.getElementById(id) as HTMLScriptElement | null;
      if (!script) {
        script = document.createElement('script');
        script.id = id;
        script.type = 'application/ld+json';
        document.head.appendChild(script);
      }
      script.textContent = JSON.stringify(schema);
    };

    addJsonLd(courseSchema, 'lpu-course-schema');
    addJsonLd(faqSchema, 'lpu-faq-schema');

    return () => {
      document.title = prevTitle;
      const cSchema = document.getElementById('lpu-course-schema');
      const fSchema = document.getElementById('lpu-faq-schema');
      if (cSchema) cSchema.remove();
      if (fSchema) fSchema.remove();
    };
  }, []);

  // Exit intent popup trigger
  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 10 && !hasTriggeredExitIntent) {
        setHasTriggeredExitIntent(true);
        trackConversion('form_submit', { form_trigger: 'exit_intent_lpu', university: 'LPU Online', course: 'LPU Online MBA' });
        openModal({
          title: "Still comparing Online MBA options?",
          subtitle: "Still comparing Online MBA options? Get a free side-by-side breakdown of LPU EMI options, specializations, NAAC A++ accreditation and grant deadlines.",
          course: "LPU Online MBA",
          university: "LPU Online",
          form_trigger: "exit_intent_lpu"
        });
      }
    };
    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [hasTriggeredExitIntent, openModal]);

  const handleOpenLeadModal = (trigger: string, title?: string, subtitle?: string) => {
    trackConversion('form_submit', { form_trigger: trigger, university: 'LPU Online', course: 'LPU Online MBA' });
    openModal({
      title: title || "Get Programme Details",
      subtitle: subtitle || "Our admission counsellor will confirm UGC-DEB approval, current LPU EMI options, eligibility and the right specialization for you.",
      course: "LPU Online MBA",
      university: "LPU Online",
      form_trigger: trigger,
      submitButtonText: "Get MBA Details"
    });
  };

  const handleFinalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFinalError('');
    const validation = validateLeadData({
      fullName: finalForm.fullName,
      phone: finalForm.phone,
      email: finalForm.email
    });
    if (!validation.valid) {
      setFinalError(validation.error || 'Please enter valid contact details.');
      return;
    }

    setFinalSubmitting(true);
    try {
      await captureLead({
        fullName: finalForm.fullName,
        phone: finalForm.phone,
        email: finalForm.email,
        workExperience: finalForm.highestQualification,
        specialization: finalForm.specialization,
        courseName: 'LPU Online MBA',
        university: 'LPU Online',
        universityCode: 'LPU',
        formTrigger: 'lpu_bottom_lead_form'
      });
      trackConversion('form_submit', { form_trigger: 'lpu_bottom_lead_form', course: 'LPU Online MBA', university: 'LPU Online' });
      setFinalSubmitting(false);
      setFinalSuccess(true);
    } catch (err) {
      setFinalSubmitting(false);
      setFinalError('Something went wrong. Please try again or use WhatsApp / Call.');
    }
  };

  const whatsappUrl = getWhatsAppURL(
    'Hi, I want to know more about the Online MBA from LPU Online.'
  );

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
    "Marketing",
    "Digital Marketing",
    "Finance",
    "Information Technology",
    "Human Resource Management",
    "Operations",
    "International Business",
    "Data Science",
    "Logistics and Supply Chain Management",
    "Business Analytics",
    "Hospital and Healthcare Management",
    "Banking and Financial Services"
  ];

  const faqsData = [
    {
      q: "Is LPU Online MBA valid?",
      a: "Yes. LPU Online is UGC-entitled, the MBA is approved by AICTE and LPU holds NAAC A++ (score 3.68 of 4). Verify current UGC-DEB entitlement on the official portal before enrolling."
    },
    {
      q: "What financing and zero-cost EMI options are available?",
      a: "LPU Online offers flexible payment structures and zero-cost EMI options to help working professionals pay in easy monthly installments. Confirm the exact installment breakdown with our counsellor."
    },
    {
      q: "How many specializations does LPU Online MBA have?",
      a: "Twelve, with single and dual specialization options."
    },
    {
      q: "Can I take a dual specialization at LPU?",
      a: "Yes. LPU Online offers both single and dual specialization pathways."
    },
    {
      q: "What is the eligibility for LPU Online MBA?",
      a: "A bachelor's degree in any discipline or equivalent from a recognised university."
    },
    {
      q: "Are classes live?",
      a: "Yes. Live lectures are held on weekends, with recorded video lectures for revision."
    },
    {
      q: "How many hours per week do I need?",
      a: "LPU recommends 8 to 10 hours per week."
    },
    {
      q: "When is the admission deadline?",
      a: "LPU Online currently shows an application deadline of 10 Oct 2026, with batches every 6 months. Confirm the current deadline with our counsellor."
    },
    {
      q: "How does LPU compare with Amity and Manipal?",
      a: "LPU has the highest NAAC grade (A++) of the group, and flexible EMI plans. Amity has more specializations at a higher tuition tier."
    },
    {
      q: "Does LPU Online offer placements?",
      a: "LPU Online runs placement drives and provides placement support. It is assistance, not a guaranteed job offer."
    }
  ];

  return (
    <div className="bg-[#FAFAFA] min-h-screen text-[#333333] relative pb-20 md:pb-8">

      {/* ========================================================
          1. Hero Section & 2. Trust Bar & 3. Key Highlights
         ======================================================== */}
      <MarketingHero 
        onOpenLeadModal={(trigger) => handleOpenLeadModal(trigger || 'lpu_hero_cta')}
        title="LPU Online MBA:"
        highlightText="NAAC A++, UGC-Entitled with 12 Specializations"
        subtitle="Earn a UGC-entitled, AICTE-approved Online MBA from Lovely Professional University, a NAAC A++ accredited university (score 3.68 of 4). Choose from 12 specializations in single or dual mode, attend live weekend lectures, and get LinkedIn Learning access."
        specs={[
          "2 Years",
          "100% Online",
          "UGC-Entitled",
          "NAAC A++",
          "AICTE-Approved",
          "12 Specializations"
        ]}
        partnerLogos={[
          {
            name: "LPU Online",
            logo: IMAGES.smuLogo,
            id: "lpu",
            title: "Lovely Professional University Online (NAAC A++ • Score 3.68)"
          }
        ]}
        partnersSubtitle="LPU Online at a Glance: NAAC A++ accredited (3.68 on a 4-point scale), per LPU Online • UGC-entitled online degree; MBA and MCA approved by AICTE • 30,000+ students and 500+ hiring partners • LinkedIn Learning access to 10,000+ courses"
        partnerNote="Trust badges: UGC-Entitled Programme | Accreditation as stated above | Placement Assistance | Easy EMI"
        formTitle="Get Programme Details"
        showHeroDirectContactButtons={false}
        whyChooseTitle="Why Choose LPU for Your Online MBA?"
        whyChooseSubtitle="Top-tier accreditation, flexible specializations, and career support tailored for working professionals."
        whyChoose={[
          {
            title: "Highest NAAC Grade",
            desc: "LPU's NAAC A++ rating (3.68 out of 4) is the strongest accreditation in this partner group."
          },
          {
            title: "AICTE Approval for MBA",
            desc: "In addition to UGC entitlement, LPU states AICTE approval for its Online MBA and MCA."
          },
          {
            title: "Flexible Specializations",
            desc: "Twelve specializations with single and dual options let you build a profile around your career goal."
          },
          {
            title: "Low Weekly Commitment",
            desc: "LPU recommends 8 to 10 hours per week, with live lectures scheduled on weekends."
          },
          {
            title: "Added Learning Resources",
            desc: "LinkedIn Learning access, master classes and guest lectures add depth beyond the core syllabus."
          },
          {
            title: "Flexible Financing Plans",
            desc: "Zero-cost EMI options and semester-wise financing structures offered directly through the university."
          }
        ]}
      />

      {/* ========================================================
          3. Key Highlights
         ======================================================== */}
      <section className="py-16 px-4 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#F26522] bg-orange-50 px-3 py-1 rounded-full">Program Features</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-3">Key Highlights of LPU Online MBA</h2>
          <p className="text-sm sm:text-base text-gray-600 mt-2">Designed for working professionals and graduates seeking top-tier accreditation and flexibility.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              title: "12 Career Specializations",
              desc: "Choose single or dual specialization pathways tailored for modern corporate leadership.",
              icon: Award
            },
            {
              title: "NAAC A++ & AICTE Approved",
              desc: "Top accreditation with a 3.68 CGPA score out of 4, plus AICTE approval for the MBA programme.",
              icon: ShieldCheck
            },
            {
              title: "Weekend Live Lectures",
              desc: "Interactive live weekend classes by expert faculty plus recorded video lectures for revision.",
              icon: Laptop
            },
            {
              title: "Low Weekly Commitment",
              desc: "Only 8 to 10 recommended hours per week, perfectly balanced for working professionals.",
              icon: TrendingUp
            },
            {
              title: "LinkedIn Learning Access",
              desc: "Complimentary access to 10,000+ professional courses and master classes by industry experts.",
              icon: Sparkles
            },
            {
              title: "Flexible Financing Plans",
              desc: "Zero-cost EMI options and semester-wise financing structures offered directly through the university.",
              icon: DollarSign
            }
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 rounded-xl bg-orange-50 text-[#F26522] flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ========================================================
          4. Is LPU Online MBA Valid?
         ======================================================== */}
      <section className="bg-white py-16 px-4 border-y border-gray-100">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#F26522] bg-orange-50 px-3 py-1 rounded-full">Statutory Recognition</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-3">Is LPU Online MBA Valid?</h2>
          </div>

          <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed bg-gray-50 p-6 sm:p-8 rounded-2xl border border-gray-200">
            <p>
              LPU Online is the online division of Lovely Professional University, which holds NAAC A++ accreditation (score 3.68 out of 4). The Online MBA is UGC-entitled and the MBA is approved by AICTE. LPU Online states the degree is equivalent to a regular on-campus degree.
            </p>
            <ul className="space-y-3 pt-2">
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>Private & Corporate Sector:</strong> Fully valid for employment across private sector companies in India and multinational corporations.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>Government & PSUs:</strong> Valid for government and public sector undertaking applications that accept UGC-entitled online degrees.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>Higher Education:</strong> Valid for further academic pursuits, including doctoral research (Ph.D.) admission.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>Not Correspondence:</strong> This is a UGC-entitled online degree with structured live sessions, online proctored exams, and digital learning resources.</span>
              </li>
            </ul>
            <div className="pt-4 border-t border-gray-200 text-xs sm:text-sm text-gray-500 italic">
              *Always verify the programme and academic session on the official UGC-DEB portal (<a href="https://deb.ugc.ac.in" target="_blank" rel="noopener noreferrer" className="underline text-gray-700 font-semibold">deb.ugc.ac.in</a>) before enrolling, as entitlements are reviewed each year.
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          5. Compare With Other Marvell Partner Universities
         ======================================================== */}
      <section className="py-16 px-4 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#F26522] bg-orange-50 px-3 py-1 rounded-full">University Benchmarking</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-3">Compare With Other Marvell Partner Universities</h2>
          <p className="text-sm sm:text-base text-gray-600 mt-2">Accreditation and financing structures compiled from official university pages and published listings.</p>
        </div>

        <div className="overflow-x-auto shadow-sm rounded-2xl border border-gray-200 bg-white">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-gray-900 text-white">
                <th className="p-4 font-bold">University</th>
                <th className="p-4 font-bold">Accreditation</th>
                <th className="p-4 font-bold">Financing &amp; EMI</th>
                <th className="p-4 font-bold">Specializations</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 text-gray-700">
              <tr className="hover:bg-gray-50">
                <td className="p-4 font-semibold text-gray-900">Amity University Online</td>
                <td className="p-4">NAAC A+, UGC-DEB entitled</td>
                <td className="p-4 font-semibold text-emerald-700">Zero-Cost EMI from ~₹8,906/mo</td>
                <td className="p-4">14 listed on official page</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-4 font-semibold text-gray-900">Manipal University Jaipur</td>
                <td className="p-4">NAAC A+, UGC-entitled</td>
                <td className="p-4 font-semibold text-emerald-700">Zero-Cost EMI from ~₹7,290/mo</td>
                <td className="p-4">13 electives</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-4 font-semibold text-gray-900">Sikkim Manipal University</td>
                <td className="p-4">NAAC A+, UGC-entitled</td>
                <td className="p-4 font-semibold text-emerald-700">Zero-Cost EMI from ~₹4,580/mo</td>
                <td className="p-4">Dual specialization from 5 tracks</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-4 font-semibold text-gray-900">Arka Jain University</td>
                <td className="p-4">NAAC A, UGC-entitled</td>
                <td className="p-4 font-semibold text-emerald-700">Zero-Cost EMI from ~₹4,500/mo</td>
                <td className="p-4">7 specializations</td>
              </tr>
              <tr className="bg-orange-50/60 font-medium">
                <td className="p-4 font-bold text-[#F26522]">LPU Online (This Page)</td>
                <td className="p-4">NAAC A++, UGC-entitled, AICTE-approved MBA</td>
                <td className="p-4 font-extrabold text-[#F26522]">Zero-Cost EMI from ~₹6,730/mo</td>
                <td className="p-4 font-bold text-gray-900">12, single or dual</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-4 font-semibold text-gray-900">GLA University Online</td>
                <td className="p-4">NAAC A+ (3.46), UGC-DEB, AICTE</td>
                <td className="p-4 font-semibold text-emerald-700">Zero-Cost EMI from ~₹4,040/mo</td>
                <td className="p-4">9 specializations</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* ========================================================
          6. Why Choose LPU for Your Online MBA?
         ======================================================== */}
      <section className="bg-white py-16 px-4 border-y border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#F26522] bg-orange-50 px-3 py-1 rounded-full">Value Proposition</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-3">Why Choose LPU for Your Online MBA?</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Highest NAAC Grade",
                desc: "LPU's NAAC A++ rating (3.68 out of 4) is the strongest accreditation in this partner group."
              },
              {
                title: "AICTE Approval for MBA",
                desc: "In addition to UGC entitlement, LPU states AICTE approval for its Online MBA and MCA."
              },
              {
                title: "Flexible Specializations",
                desc: "Twelve specializations with single and dual options let you build a profile around your career goal."
              },
              {
                title: "Low Weekly Commitment",
                desc: "LPU recommends 8 to 10 hours per week, with live lectures scheduled on weekends."
              },
              {
                title: "Added Learning Resources",
                desc: "LinkedIn Learning access, master classes and guest lectures add depth beyond the core syllabus."
              },
              {
                title: "Flexible Financing Plans",
                desc: "Zero-cost EMI options and semester-wise financing structures offered directly through the university."
              }
            ].map((item, idx) => (
              <div key={idx} className="bg-gray-50 rounded-2xl p-6 border border-gray-200">
                <div className="w-8 h-8 rounded-lg bg-[#F26522]/10 text-[#F26522] flex items-center justify-center font-bold text-sm mb-3">
                  0{idx + 1}
                </div>
                <h3 className="text-base font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          7. Specializations Available
         ======================================================== */}
      <section className="py-16 px-4 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#F26522] bg-orange-50 px-3 py-1 rounded-full">Elective Tracks</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-3">Specializations Available</h2>
          <p className="text-sm sm:text-base text-gray-600 mt-2">LPU states 12 specializations with single or dual options tailored for modern careers.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {specializationsList.map((spec, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm hover:border-[#F26522] transition-colors flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-[#F26522] bg-orange-50 px-2.5 py-1 rounded-md">Track 0{idx + 1}</span>
                  <Award className="w-5 h-5 text-gray-400" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{spec}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">Advanced elective courses and practical projects in {spec}.</p>
              </div>
              <button
                onClick={() => handleOpenLeadModal(`lpu_spec_${spec}`)}
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#F26522] hover:text-[#d95319]"
              >
                <span>Check syllabus &amp; EMI plans</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
        <p className="text-xs text-center text-gray-500 mt-6">
          *The list above is compiled from published sources; confirm the current intake list before publishing.
        </p>
      </section>

      {/* ========================================================
          8. Career Opportunities
         ======================================================== */}
      <section className="bg-white py-16 px-4 border-y border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#F26522] bg-orange-50 px-3 py-1 rounded-full">Career Growth</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-3">Career Opportunities & Salary Ranges</h2>
            <p className="text-sm sm:text-base text-gray-600 mt-2">Indicative salary ranges compiled from published industry sources for MBA graduates in India.</p>
          </div>

          <div className="overflow-x-auto shadow-sm rounded-2xl border border-gray-200">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-gray-900 text-white">
                  <th className="p-4 font-bold">Career Path</th>
                  <th className="p-4 font-bold">Example Role</th>
                  <th className="p-4 font-bold">Indicative Salary Range (p.a.)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 text-gray-700">
                {[
                  { path: "Marketing and Sales", role: "Marketing Manager / Brand Manager", salary: "Rs. 6 - 15 LPA" },
                  { path: "Finance and Banking", role: "Financial Analyst / Credit Manager", salary: "Rs. 6 - 14 LPA" },
                  { path: "Human Resources", role: "HR Manager / Talent Acquisition Lead", salary: "Rs. 6 - 14 LPA" },
                  { path: "Operations and Supply Chain", role: "Operations Manager / Supply Chain Manager", salary: "Rs. 6 - 15 LPA" },
                  { path: "Analytics and IT", role: "Business Analyst / IT Project Manager", salary: "Rs. 7 - 16 LPA" },
                  { path: "Consulting and Strategy", role: "Management Consultant", salary: "Rs. 8 - 18 LPA" }
                ].map((row, idx) => (
                  <tr key={idx} className="hover:bg-gray-50">
                    <td className="p-4 font-semibold text-gray-900">{row.path}</td>
                    <td className="p-4">{row.role}</td>
                    <td className="p-4 font-bold text-emerald-700">{row.salary}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mt-4 text-center">
            *Salary ranges vary by specialization, employer, city and prior experience, and are not a promise of outcome.
          </p>
        </div>
      </section>

      {/* ========================================================
          9. Curriculum
         ======================================================== */}
      <section className="py-16 px-4 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#F26522] bg-orange-50 px-3 py-1 rounded-full">Academic Structure</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-3">Programme Curriculum</h2>
          <p className="text-sm sm:text-base text-gray-600 mt-2">Comprehensive 4-semester syllabus integrating core business foundations with specialized electives.</p>
        </div>

        {/* Semester Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {[
            { sem: 1, title: "Semesters 1 & 2" },
            { sem: 2, title: "Semesters 3 & 4" }
          ].map((s) => (
            <button
              key={s.sem}
              onClick={() => setActiveSem(s.sem)}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all ${
                activeSem === s.sem
                  ? 'bg-[#F26522] text-white shadow-md'
                  : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-100'
              }`}
            >
              {s.title}
            </button>
          ))}
        </div>

        <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-gray-200 max-w-4xl mx-auto">
          {activeSem === 1 ? (
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-[#F26522]" />
                <span>Semesters 1 and 2: Core Foundation</span>
              </h3>
              <p className="text-sm text-gray-700 leading-relaxed mb-4">
                Core management foundation covering economics, accounting, statistics, marketing, finance, HR, operations and business communication.
              </p>
            </div>
          ) : (
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-[#F26522]" />
                <span>Semesters 3 and 4: Specializations &amp; Capstone</span>
              </h3>
              <p className="text-sm text-gray-700 leading-relaxed mb-4">
                Specialization courses (single or dual pathways) plus a comprehensive capstone project. Master classes, guest lectures and LinkedIn Learning run alongside the core syllabus.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* ========================================================
          10. Faculty
         ======================================================== */}
      <MarketingFacultySection 
        title="Learn From Faculty Who Bring Industry Leadership Into the Classroom"
        subtitle="Industry leaders, experienced professors and guest lecturers bringing real corporate experience into every module."
      />

      {/* ========================================================
          11. Who Should Choose This Programme?
         ======================================================== */}
      <section className="bg-white py-16 px-4 border-y border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#F26522] bg-orange-50 px-3 py-1 rounded-full">Target Audience</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-3">Who Should Choose This Programme?</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              "Working professionals who want a UGC-entitled MBA without leaving their job",
              "Graduates comparing LPU against other online MBA options on EMI and accreditation",
              "Career switchers who want a specialization in finance, marketing, HR, analytics or operations",
              "Learners who need a postgraduate qualification for promotion or government eligibility",
              "Candidates who want to pay by semester or zero-cost EMI instead of a large upfront payment"
            ].map((text, idx) => (
              <div key={idx} className="bg-gray-50 p-6 rounded-2xl border border-gray-200 flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-[#F26522] shrink-0 mt-0.5" />
                <span className="text-sm font-medium text-gray-800 leading-relaxed">{text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          12. Learning Experience
         ======================================================== */}
      <section className="py-16 px-4 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#F26522] bg-orange-50 px-3 py-1 rounded-full">Online Pedagogy</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-3">Your Online Learning Experience</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: "Live Weekend Classes", desc: "Live interactive weekend classes plus recorded sessions for flexible revision." },
            { title: "Digital E-Resources", desc: "Online learning platform with e-resources, assignments and assessments." },
            { title: "Online Proctored Exams", desc: "Take your examinations securely from home with online proctored testing." },
            { title: "Capstone Project", desc: "Project or capstone work in your chosen single or dual specialization." },
            { title: "LinkedIn Learning", desc: "Complimentary access to 10,000+ courses for professional upskilling." },
            { title: "Faculty Mentorship", desc: "Faculty and mentor support for doubt resolution and academic guidance." }
          ].map((item, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
              <h3 className="text-base font-bold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================
          13. Admission & Eligibility
         ======================================================== */}
      <section className="bg-white py-16 px-4 border-y border-gray-100">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#F26522] bg-orange-50 px-3 py-1 rounded-full">Easy Enrollment</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-3">Admission Process & Eligibility</h2>
          </div>

          <div className="bg-orange-50/50 border border-orange-200 rounded-2xl p-6 mb-10">
            <h3 className="font-bold text-gray-900 mb-2">Eligibility Criteria:</h3>
            <p className="text-sm text-gray-700 leading-relaxed">
              Bachelor's degree (any discipline) or equivalent from a recognised university. Instruction and exams are in English.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
            {[
              { step: "01", title: "Compare & Choose", desc: "Select single or dual specialization." },
              { step: "02", title: "Online Form", desc: "Fill in the application form." },
              { step: "03", title: "Upload Docs", desc: "Submit ID proof and mark sheets." },
              { step: "04", title: "University Review", desc: "Verification by admissions team." },
              { step: "05", title: "Enrollment", desc: "Complete payment setup & get LMS access." }
            ].map((s, idx) => (
              <div key={idx} className="bg-gray-50 p-5 rounded-2xl border border-gray-200 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-extrabold text-[#F26522]">{s.step}</span>
                  <h4 className="text-sm font-bold text-gray-900 mt-1 mb-1">{s.title}</h4>
                  <p className="text-xs text-gray-600">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          14. Zero-Cost EMI & Flexible Payment Plans (No Fee Numbers)
         ======================================================== */}
      <section className="py-16 px-4 max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#F26522] bg-orange-50 px-3 py-1 rounded-full">Investment &amp; Financing</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-3">Zero-Cost EMI &amp; Flexible Payment Plans</h2>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200 space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 border-b border-gray-100">
            <div>
              <h3 className="text-lg font-bold text-gray-900">Easy Monthly Financing</h3>
              <p className="text-xs text-gray-500 mt-1">Split your tuition into manageable monthly installments with zero-cost EMI.</p>
            </div>
            <div className="text-xl sm:text-2xl font-extrabold text-[#F26522] bg-orange-50 px-4 py-2 rounded-xl border border-orange-200">
              Zero-Cost EMI Available
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-gray-50 p-5 rounded-xl border border-gray-100">
              <h4 className="text-sm font-bold text-gray-900 mb-1">Flexible EMI Tenure</h4>
              <p className="text-xs text-gray-600 leading-relaxed">
                Choose convenient monthly tenure options through university-backed financing partners to make your MBA budget-friendly.
              </p>
            </div>
            <div className="bg-gray-50 p-5 rounded-xl border border-gray-100">
              <h4 className="text-sm font-bold text-gray-900 mb-1">Semester-Wise Pacing</h4>
              <p className="text-xs text-gray-600 leading-relaxed">
                Pay per semester or opt for recurring monthly installments instead of heavy upfront tuition payments.
              </p>
            </div>
          </div>

          <div className="bg-blue-50/60 border border-blue-200 p-4 rounded-xl text-xs text-blue-900">
            <strong>Counsellor Guidance:</strong> Confirmed semester schedules, exact EMI tenure breakdown, scholarship details and next batch start date can be confirmed directly with our admission counsellor.
          </div>

          <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-xs text-gray-500">
              Want to check complete semester financing and grant breakdown?
            </span>
            <button
              onClick={() => handleOpenLeadModal('get_full_fee_details_cta', 'Get Full Fee & EMI Details', 'Our admission counsellor will provide a complete breakdown of EMI options and fee structures.')}
              className="bg-[#F26522] hover:bg-[#d95314] text-white font-bold py-2.5 px-6 rounded-xl text-xs sm:text-sm transition-colors shadow-md inline-flex items-center gap-2 cursor-pointer shrink-0"
            >
              <span>Get full fee details</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* ========================================================
          15. Placement Support & 16. Top Hiring Companies (Logo Marquee)
         ======================================================== */}
      <section className="py-16 px-4 max-w-7xl mx-auto border-y border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#F26522] bg-orange-50 px-3 py-1 rounded-full">Career Support</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-3">Placement Support &amp; Top Hiring Companies</h2>
            <p className="text-sm sm:text-base text-gray-600 mt-2">Placement drives and career support through LPU Online with 500+ hiring partners.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200">
              <h3 className="text-base font-bold text-gray-900 mb-3 flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-[#F26522]" />
                <span>Placement Assistance</span>
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Placement drives and career support are provided through LPU Online as assistance (not a guaranteed job offer), connecting graduates to 500+ hiring partners.
              </p>
            </div>
            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200">
              <h3 className="text-base font-bold text-gray-900 mb-3 flex items-center gap-2">
                <Building className="w-5 h-5 text-[#F26522]" />
                <span>Upskilling &amp; Master Classes</span>
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Master classes and guest lectures from industry experts combined with LinkedIn Learning access for professional upskilling.
              </p>
            </div>
          </div>

          {/* Hiring Partners Logo Marquee Section */}
          <div className="bg-gray-50 rounded-2xl border border-gray-200 p-6 sm:p-8">
            <div className="text-center max-w-3xl mx-auto mb-8">
              <h3 className="text-xl sm:text-2xl font-extrabold text-gray-900 mb-2">
                Top Hiring Companies
              </h3>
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

            <p className="text-xs text-center text-gray-400 mb-6">
              *Illustrative list based on industry sources, not a confirmed LPU placement partner list.
            </p>

            <div className="text-center">
              <button
                onClick={() => handleOpenLeadModal('download_placement_report', 'Download Placement Report & Recruiter Directory', 'Enter your details below to receive the complete placement report and top recruiter directory.')}
                className="bg-[#F26522] hover:bg-[#d95314] text-white font-bold py-3 px-8 rounded-xl text-sm transition-colors shadow-lg shadow-orange-500/25 inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Download Placement Report &amp; Recruiter Directory</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <p className="text-xs text-gray-500 mt-2">
                ⚡ 500+ Partner Recruiters • 100% Placement Support • Highest CTC ₹22+ LPA
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          16. Verified Student Stories & Video Testimonials Explorer
         ======================================================== */}
      <MarketingVideoTestimonialsSection defaultUnivId="lpu" />

      {/* ========================================================
          17. FAQs
         ======================================================== */}
      <section className="bg-white py-16 px-4 border-b border-gray-100">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#F26522] bg-orange-50 px-3 py-1 rounded-full">Got Questions?</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-3">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-4">
            {faqsData.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="border border-gray-200 rounded-2xl overflow-hidden transition-all bg-gray-50">
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-5 text-left font-bold text-gray-900 flex items-center justify-between gap-4 hover:bg-gray-100/50"
                  >
                    <span className="text-sm sm:text-base">{faq.q}</span>
                    {isOpen ? <ChevronUp className="w-5 h-5 text-[#F26522] shrink-0" /> : <ChevronDown className="w-5 h-5 text-gray-400 shrink-0" />}
                  </button>
                  {isOpen && (
                    <div className="p-5 pt-0 text-sm text-gray-600 leading-relaxed border-t border-gray-200/60 bg-white">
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
          18. Final CTA & Lead Form
         ======================================================== */}
      <section className="py-20 px-4 max-w-7xl mx-auto">
        <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-3xl p-8 sm:p-12 text-white shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#F26522]/10 rounded-full blur-3xl pointer-events-none"></div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-orange-400 bg-orange-500/20 px-3 py-1 rounded-full">Start Your Journey</span>
              <h2 className="text-2xl sm:text-4xl font-extrabold mt-4 mb-4 leading-tight">
                Get Complete LPU Online Online MBA Information
              </h2>
              <p className="text-sm sm:text-base text-gray-300 mb-6 leading-relaxed">
                Get details about eligibility, zero-cost EMI options, specializations, curriculum, career opportunities, and UGC-DEB validity confirmation.
              </p>
              <ul className="space-y-3 text-sm text-gray-300">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#F26522]" />
                  <span>UGC-DEB Validity Confirmation</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#F26522]" />
                  <span>Current LPU EMI &amp; Payment Options</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#F26522]" />
                  <span>Specialization &amp; Curriculum Guidance</span>
                </li>
              </ul>
            </div>

            <div className="bg-white text-gray-900 rounded-2xl p-6 sm:p-8 shadow-2xl">
              <h3 className="text-xl font-bold mb-2">Request Free Counselling</h3>
              <p className="text-xs text-gray-500 mb-6">Speak with an admission expert within 24 hours.</p>

              {finalSuccess ? (
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-6 rounded-xl text-center space-y-2">
                  <CheckCircle className="w-10 h-10 text-emerald-600 mx-auto" />
                  <h4 className="font-bold text-lg">Thank You!</h4>
                  <p className="text-xs">Thank you. Your details have been received. An admission counsellor will contact you within 24 hours with UGC-DEB validity confirmation, current LPU EMI options and next steps.</p>
                </div>
              ) : (
                <form onSubmit={handleFinalSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Full Name *</label>
                    <input
                      type="text"
                      value={finalForm.fullName}
                      onChange={(e) => setFinalForm({ ...finalForm, fullName: e.target.value })}
                      placeholder="Enter your full name"
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-[#F26522]"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Mobile Number *</label>
                    <input
                      type="tel"
                      value={finalForm.phone}
                      onChange={(e) => setFinalForm({ ...finalForm, phone: e.target.value })}
                      placeholder="10-digit mobile number"
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-[#F26522]"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Email Address *</label>
                    <input
                      type="email"
                      value={finalForm.email}
                      onChange={(e) => setFinalForm({ ...finalForm, email: e.target.value })}
                      placeholder="your.email@example.com"
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-[#F26522]"
                      required
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">Highest Qualification</label>
                      <select
                        value={finalForm.highestQualification}
                        onChange={(e) => setFinalForm({ ...finalForm, highestQualification: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-xl border border-gray-300 text-xs focus:outline-none focus:border-[#F26522]"
                      >
                        <option value="Bachelor's Degree">Bachelor's Degree</option>
                        <option value="Master's Degree">Master's Degree</option>
                        <option value="Working Professional">Working Professional</option>
                        <option value="Final Year Student">Final Year Student</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">Preferred Specialization</label>
                      <select
                        value={finalForm.specialization}
                        onChange={(e) => setFinalForm({ ...finalForm, specialization: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-xl border border-gray-300 text-xs focus:outline-none focus:border-[#F26522]"
                      >
                        {specializationsList.map((spec, i) => (
                          <option key={i} value={spec}>{spec}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {finalError && <p className="text-xs text-red-600 font-medium">{finalError}</p>}

                  <button
                    type="submit"
                    disabled={finalSubmitting}
                    className="w-full py-3 bg-[#F26522] hover:bg-[#d95319] text-white font-bold rounded-xl text-sm transition-colors shadow-lg shadow-orange-500/25 flex items-center justify-center gap-2"
                  >
                    <span>{finalSubmitting ? 'Submitting...' : 'Get MBA Details'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <p className="text-[11px] text-gray-500 text-center leading-relaxed">
                    Our admission counsellor will confirm UGC-DEB approval, current LPU EMI options and the right specialization for you.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          20. Internal Linking & Institutional Disclaimer
         ======================================================== */}
      <section className="bg-gray-100 py-12 px-4 border-t border-gray-200">
        <div className="max-w-7xl mx-auto space-y-8">
          <div>
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">Explore Online MBA Hub & Partner Universities</h3>
            <div className="flex flex-wrap gap-2 text-xs">
              <Link to="/courses" className="px-3 py-1.5 bg-white rounded-lg border border-gray-300 text-gray-700 hover:border-[#F26522] hover:text-[#F26522] font-medium">Online MBA Hub</Link>
              <Link to="/mba/lpu-online-mba/" className="px-3 py-1.5 bg-white rounded-lg border border-gray-300 text-gray-700 hover:border-[#F26522] hover:text-[#F26522] font-medium">LPU Online MBA</Link>
              <Link to="/mba/arka-jain-university-online-mba/" className="px-3 py-1.5 bg-white rounded-lg border border-gray-300 text-gray-700 hover:border-[#F26522] hover:text-[#F26522] font-medium">Arka Jain Online MBA</Link>
              <Link to="/mba/gla-university-online-mba/" className="px-3 py-1.5 bg-white rounded-lg border border-gray-300 text-gray-700 hover:border-[#F26522] hover:text-[#F26522] font-medium">GLA University Online MBA</Link>
              <Link to="/mba/manipal-university-jaipur-online-mba/" className="px-3 py-1.5 bg-white rounded-lg border border-gray-300 text-gray-700 hover:border-[#F26522] hover:text-[#F26522] font-medium">Manipal University Jaipur Online MBA</Link>
              <Link to="/mba/sikkim-manipal-university-online-mba/" className="px-3 py-1.5 bg-white rounded-lg border border-gray-300 text-gray-700 hover:border-[#F26522] hover:text-[#F26522] font-medium">Sikkim Manipal University Online MBA</Link>
              <Link to="/mba/marketing-management/" className="px-3 py-1.5 bg-white rounded-lg border border-gray-300 text-gray-700 hover:border-[#F26522] hover:text-[#F26522] font-medium">Marketing Specialization</Link>
              <Link to="/mba/finance/" className="px-3 py-1.5 bg-white rounded-lg border border-gray-300 text-gray-700 hover:border-[#F26522] hover:text-[#F26522] font-medium">Finance Specialization</Link>
              <Link to="/mba/operations/" className="px-3 py-1.5 bg-white rounded-lg border border-gray-300 text-gray-700 hover:border-[#F26522] hover:text-[#F26522] font-medium">Operations Specialization</Link>
            </div>
          </div>

          <div className="pt-6 border-t border-gray-200 text-xs text-gray-500 leading-relaxed">
            <p>
              Marvell Education is a higher education services and admission guidance company. We provide independent counselling support for select university programmes and are not an official university website. Lovely Professional University's name, logo and trademarks belong to the university.
            </p>
          </div>
        </div>
      </section>

      {/* Sticky Mobile CTA Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-200 px-4 py-3 md:hidden shadow-lg flex items-center justify-between gap-3">
        <button
          onClick={() => handleOpenLeadModal('lpu_mobile_sticky_get_details')}
          className="flex-1 py-2.5 bg-[#F26522] text-white text-xs font-bold rounded-xl shadow-md text-center"
        >
          Get Details
        </button>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackConversion('whatsapp_click', { course: 'LPU Online MBA', university: 'LPU Online' })}
          className="px-4 py-2.5 bg-emerald-600 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5"
        >
          <MessageSquare className="w-4 h-4" />
          <span>WhatsApp</span>
        </a>
        <a
          href="tel:1800000000"
          onClick={() => trackConversion('call_click', { course: 'LPU Online MBA', university: 'LPU Online' })}
          className="px-4 py-2.5 bg-gray-900 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5"
        >
          <Phone className="w-4 h-4" />
          <span>Call</span>
        </a>
      </div>

    </div>
  );
}
