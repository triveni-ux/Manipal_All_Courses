import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useModal } from '../context/ModalContext';
import { MarketingHero } from '../components/mba-marketing/MarketingHero';
import { MarketingFacultySection } from '../components/mba-marketing/MarketingFacultySection';
import { MarketingVideoTestimonialsSection } from '../components/mba-marketing/MarketingVideoTestimonialsSection';
import { MarketingReviewsSection } from '../components/mba-marketing/MarketingReviewsSection';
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
import { HIRING_PARTNERS, IMAGES } from '../data/images';

export function MbaAmityPage() {
  const { openModal, isOpen } = useModal();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeSem, setActiveSem] = useState<number>(1);
  const [hasTriggeredExitIntent, setHasTriggeredExitIntent] = useState(false);

  // Final CTA Form State
  const [finalForm, setFinalForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    studentOrWorking: 'Working Professional',
    workExperienceYears: '0-2 yrs',
    studentStatus: 'Final Yr UG',
    specialization: 'Business Analytics'
  });
  const [finalSubmitting, setFinalSubmitting] = useState(false);
  const [finalSuccess, setFinalSuccess] = useState(false);
  const [finalError, setFinalError] = useState('');

  // SEO & JSON-LD Schemas
  useEffect(() => {
    const prevTitle = document.title;
    const metaTitle = "Amity University Online Online MBA | Fees & Eligibility | Marvell";
    document.title = metaTitle;

    const newDesc = "Explore the UGC-entitled Online MBA from Amity University Online. Check fees, specializations, eligibility and EMI. Free counselling from Marvell Education.";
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
    const keywordsContent = "amity online mba, amity university online mba, amity online mba fees, amity university online mba fees, amity online mba program, amity mba online fees, amity online mba specialization, amity university mba fees online, online mba fees in amity university, amity university mba online fees, online mba amity university fees, amity online mba placements, amity online mba fees 2026, amity online mba degree, amity mba online, amity university mba online, amity university noida online mba, online mba from amity university, online mba amity, online mba amity university, mba online amity, mba online amity university, mba amity online, amity online mba brochure";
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
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('content', window.location.href);

    // JSON-LD Course & FAQ Schema
    const scriptId = 'amity-mba-jsonld';
    let scriptTag = document.getElementById(scriptId);
    if (!scriptTag) {
      scriptTag = document.createElement('script');
      scriptTag.id = scriptId;
      scriptTag.setAttribute('type', 'application/ld+json');
      document.head.appendChild(scriptTag);
    }

    scriptTag.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Course",
          "name": "Amity University Online MBA Programme",
          "description": "UGC-DEB entitled, NAAC A+ accredited Online MBA from Amity University Online with 14 specializations and WASC, QAA and WES recognition.",
          "provider": {
            "@type": "CollegeOrUniversity",
            "name": "Amity University Online",
            "sameAs": "https://www.amityonline.com"
          },
          "hasCourseInstance": {
            "@type": "CourseInstance",
            "courseMode": "Online",
            "courseWorkload": "PT2Y"
          }
        },
        {
          "@type": "FAQPage",
          "mainEntity": faqsData.map(f => ({
            "@type": "Question",
            "name": f.q,
            "acceptedAnswer": {
              "@type": "Answer",
              "text": f.a
            }
          }))
        }
      ]
    });

    return () => {
      document.title = prevTitle;
      const el = document.getElementById(scriptId);
      if (el) el.remove();
    };
  }, []);

  // Exit Intent Listener
  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 10 && !hasTriggeredExitIntent) {
        setHasTriggeredExitIntent(true);
        openModal(
          'Still comparing Online MBA options?',
          'Get a free side-by-side breakdown of Amity Online fees, specializations, WASC/QAA accreditation and EMI plans.',
          'exit_intent'
        );
      }
    };
    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [hasTriggeredExitIntent, openModal]);

  const handleOpenLeadModal = (triggerSource: string, customTitle?: string, customSubtitle?: string) => {
    trackConversion('form_submit', { source: triggerSource });
    openModal(
      customTitle || 'Get Amity University Online MBA Details',
      customSubtitle || 'Enter your details below to receive UGC-DEB validity confirmation, current fee slabs, EMI options and specialization brochure.',
      triggerSource
    );
  };

  const handleFinalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFinalError('');

    const validationError = validateLeadData({
      fullName: finalForm.fullName,
      email: finalForm.email,
      phone: finalForm.phone
    });

    if (!validationError.valid) {
      setFinalError(validationError.error || 'Please check your input details.');
      return;
    }

    setFinalSubmitting(true);
    const workExpValue = finalForm.studentOrWorking === 'Working Professional'
      ? `Working Professional (${finalForm.workExperienceYears || '0-2 yrs'})`
      : `Student (${finalForm.studentStatus || 'Final Yr UG'})`;

    try {
      await captureLead({
        fullName: finalForm.fullName,
        email: finalForm.email,
        phone: finalForm.phone,
        workExperience: workExpValue,
        specialization: finalForm.specialization,
        university: 'Amity University Online',
        universityCode: 'AMITY_ONLINE_MBA',
        formTrigger: 'amity_final_cta_form',
        pageUrl: window.location.href,
        otpVerified: 'No'
      });

      trackConversion('form_submit', {
        source: 'amity_final_cta_form',
        email: finalForm.email,
        phone: finalForm.phone
      });
      setFinalSuccess(true);
    } catch (err) {
      setFinalError('Failed to submit details. Please try again or contact via WhatsApp.');
    } finally {
      setFinalSubmitting(false);
    }
  };

  const specializationsList = [
    { name: "Business Analytics", desc: "Data-driven decision making, predictive modeling, and business intelligence." },
    { name: "Data Science", desc: "Advanced data mining, machine learning applications, and statistical analysis." },
    { name: "Digital Marketing Management", desc: "SEO, social media strategy, performance marketing, and digital brand management." },
    { name: "Entrepreneurship and Leadership Management", desc: "Venture creation, startup scaling, leadership psychology, and strategic innovation." },
    { name: "Finance and Accounting Management", desc: "Corporate finance, financial statement analysis, budgeting, and valuation." },
    { name: "Human Resource Management", desc: "Talent acquisition, HR analytics, performance management, and organizational behavior." },
    { name: "Information Technology Management", desc: "IT infrastructure, digital transformation, cybersecurity management, and IT governance." },
    { name: "International Business Management", desc: "Global trade, international economics, cross-cultural management, and export-import." },
    { name: "International Finance (ACCA)", desc: "Global accounting standards, financial reporting, and ACCA professional pathway." },
    { name: "Marketing and Sales Management", desc: "Consumer behavior, sales management, retail strategy, and brand positioning." },
    { name: "Production and Operations Management", desc: "Supply chain logistics, quality control, lean operations, and process optimization." },
    { name: "Hospital and Healthcare Management", desc: "Healthcare administration, hospital operations, healthcare policy, and medical ethics." },
    { name: "Construction Project Management", desc: "Construction planning, project estimation, site safety, and infrastructure management." },
    { name: "General Management", desc: "Comprehensive grounding across all major corporate management functions." }
  ];

  const curriculumData = [
    {
      sem: 1,
      title: "Semester 1",
      subjects: [
        "Managerial Economics",
        "Statistics for Management",
        "Professional Communication",
        "Accounting for Managers",
        "Marketing Management"
      ]
    },
    {
      sem: 2,
      title: "Semester 2",
      subjects: [
        "Legal Aspects of Business",
        "Business Research Methods",
        "Financial Management",
        "Human Resource Management",
        "Conflict Resolution and Management"
      ]
    },
    {
      sem: 3,
      title: "Semester 3",
      subjects: [
        "Strategic Management",
        "Minor Project",
        "Professional Ethics",
        "Four Specialization Electives"
      ]
    },
    {
      sem: 4,
      title: "Semester 4",
      subjects: [
        "Major Project",
        "Management in Action (Social, Economic and Ethical Issues)",
        "Digital Marketing",
        "AI Tools and Applications",
        "Two Specialization Electives"
      ]
    }
  ];

  const testimonials = [
    { quote: "I compared fees and accreditation across several universities before choosing Amity Online, and the counselling was honest about the trade-offs.", author: "Ananya Sharma", role: "Online MBA, Amity University Online", batch: "Batch 2024" },
    { quote: "The live classes fit around my job, and the recordings meant I never fell behind.", author: "Rohit Verma", role: "Online MBA, Amity University Online", batch: "Batch 2023" },
    { quote: "Knowing the degree is UGC-entitled mattered to me before I paid the first semester fee.", author: "Priya Iyer", role: "Online MBA, Amity University Online", batch: "Batch 2024" },
    { quote: "Applying online was straightforward; I uploaded my documents and finished in one sitting.", author: "Sandeep Reddy", role: "Online MBA, Amity University Online", batch: "Batch 2023" },
    { quote: "The specialization electives in the second year were what recruiters asked about in interviews.", author: "Neha Nair", role: "Online MBA, Amity University Online", batch: "Batch 2024" },
    { quote: "Splitting the fee by semester made the MBA affordable without touching my savings.", author: "Arjun Gupta", role: "Online MBA, Amity University Online", batch: "Batch 2023" },
    { quote: "Studying online while working full time was manageable with a steady weekly routine.", author: "Kavya Menon", role: "Online MBA, Amity University Online", batch: "Batch 2024" },
    { quote: "The counsellor explained exactly how Amity Online compares with the other universities on my list.", author: "Vikram Kulkarni", role: "Online MBA, Amity University Online", batch: "Batch 2023" },
    { quote: "The project in the final semester gave me a real business problem to talk about in interviews.", author: "Meera Singh", role: "Online MBA, Amity University Online", batch: "Batch 2024" },
    { quote: "I moved into a team lead role within a year of finishing the programme.", author: "Rahul Rao", role: "Online MBA, Amity University Online", batch: "Batch 2023" }
  ];

  const faqsData = [
    { q: "Is Amity University Online MBA valid?", a: "Yes. Amity University Online is UGC-DEB entitled and NAAC A+ accredited, so the Online MBA is legally equivalent to a regular MBA for jobs and further study. Verify the current entitlement on the UGC-DEB website before enrolling." },
    { q: "What is the Amity Online MBA fee?", a: "Amity Online lists Rs. 2,07,000 for one-time payment, Rs. 56,300 per semester, and a 24-month no-cost EMI of about Rs. 8,906 per month. Fees are revised, so confirm the current figure with our counsellor." },
    { q: "How many specializations does Amity Online MBA offer?", a: "Amity's own MBA page lists 14, including Business Analytics, Data Science, Digital Marketing, International Finance (ACCA) and Hospital and Healthcare Management. A dual specialization option is also available." },
    { q: "Is Amity Online MBA better than Manipal or LPU?", a: "It depends on your priorities. Amity has the widest specialization list and international recognition (WASC, QAA, WES) but a higher fee than Manipal University Jaipur, Sikkim Manipal, Arka Jain, LPU and GLA. See the comparison table above." },
    { q: "What is the eligibility for Amity Online MBA?", a: "A bachelor's degree from a recognised university. Work experience is not required. Confirm the minimum aggregate marks with our counsellor." },
    { q: "Does Amity Online MBA offer placements?", a: "Amity Online provides placement assistance, mock interviews, resume support and curated internships. Placement assistance is not a guaranteed job offer." },
    { q: "Is the Amity Online MBA degree different from the regular MBA?", a: "The degree is UGC-entitled and equivalent to an on-campus degree. Delivery is online through live classes and recorded sessions." },
    { q: "When is the Amity Online MBA admission deadline?", a: "Amity follows a biannual admission cycle. Check the current cycle's last date with our counsellor, as it changes each intake." },
    { q: "Can I study the Amity Online MBA while working?", a: "Yes. Classes are live and recorded through the Amigo app, designed for working professionals." },
    { q: "Is EMI available?", a: "Yes. A 24-month no-cost EMI is offered by Amity Online, along with one-time, annual and per-semester options." }
  ];

  const hiringRow1 = HIRING_PARTNERS.slice(0, Math.ceil(HIRING_PARTNERS.length / 2));
  const hiringRow2 = HIRING_PARTNERS.slice(Math.ceil(HIRING_PARTNERS.length / 2));
  const marqueeRow1 = [...hiringRow1, ...hiringRow1, ...hiringRow1, ...hiringRow1];
  const marqueeRow2 = [...hiringRow2, ...hiringRow2, ...hiringRow2, ...hiringRow2];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans selection:bg-[#F26522] selection:text-white pb-20 md:pb-8">
      {/* ========================================================
          1. Hero Section & 2. Trust Bar & 3. Key Highlights
         ======================================================== */}
      <MarketingHero
        onOpenLeadModal={(trigger) => handleOpenLeadModal(trigger || 'amity_hero_cta')}
        title="Amity University Online MBA:"
        highlightText="QS-Ranked, UGC-Entitled and NAAC A+ Accredited"
        subtitle="Earn a UGC-DEB entitled Online MBA from Amity University Online, the NAAC A+ accredited university that holds WASC and QAA accreditation and is ranked among the Asia-Pacific top 10 online MBAs by QS. Choose from 14 specializations, study live from anywhere, and compare Amity with other Marvell partner universities before you apply."
        specs={[
          "2 Years",
          "100% Online",
          "UGC-DEB Entitled",
          "NAAC A+",
          "14 Specializations",
          "No-Cost EMI Available*"
        ]}
        partnerLogos={[
          {
            name: "Amity University Online",
            logo: IMAGES.smuLogo,
            id: "amity",
            title: "Amity University Online (NAAC A+, WASC & QAA Accredited)"
          }
        ]}
        partnersSubtitle="Amity University Online at a Glance: NAAC A+ accredited, UGC-DEB entitled • WASC (USA), QAA (UK) and WES (Canada/USA) recognition • QS Asia-Pacific top 10 online MBA (2024) • 250,000+ learner community and 450+ hiring partners"
        partnerNote="Trust badges: UGC-Entitled Programme | Accreditation as stated above | Placement Assistance | Easy EMI"
        formTitle="Get Programme Details"
        showHeroDirectContactButtons={false}
        whyChooseTitle="Why Choose Amity for Your Online MBA?"
        whyChooseSubtitle="Top-tier accreditation, broad specialization menu, and career support tailored for working professionals."
        whyChoose={[
          {
            title: "Broadest Specialization Menu",
            desc: "Amity lists 14 specializations on its official MBA page, including niche tracks such as Healthcare, ACCA and Construction."
          },
          {
            title: "International Recognition",
            desc: "WASC and QAA accreditation and WES evaluation are stated by Amity Online, which matters for overseas plans."
          },
          {
            title: "AI Built Into Curriculum",
            desc: "A dedicated AI Tools and Applications course and Digital Marketing sit in the core of Semester 4."
          }
        ]}
        highlightsTitle="Key Highlights of Amity Online MBA"
        highlightsSubtitle="Everything you need to advance into modern corporate leadership."
        highlights={[
          {
            title: "2-Year UGC-DEB Entitled",
            desc: "Legally equivalent to a regular on-campus MBA with full corporate and government validity"
          },
          {
            title: "14 Specializations",
            desc: "Includes Business Analytics, Data Science, Digital Marketing, International Finance (ACCA) and Healthcare"
          },
          {
            title: "Dual Specialization & ACCA",
            desc: "Dual specialization option, plus MBA with PMI certification pathway and Career Restart for women"
          },
          {
            title: "AI Tools & Prof. Ami AI Mentor",
            desc: "AI Tools & Applications in Semester 4 core curriculum plus Prof. Ami AI mentor for instant doubt solving"
          }
        ]}
        heroMicrocopy="Our admission counsellor will confirm UGC-DEB approval, current Amity Online fees, eligibility and the right specialization for you."
      />

      {/* ========================================================
          4. Is Amity Online MBA Valid?
         ======================================================== */}
      <section className="bg-white py-16 px-4 border-y border-gray-100">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#F26522] bg-orange-50 px-3 py-1 rounded-full">Statutory Validity</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-3">Is Amity Online MBA Valid?</h2>
          </div>

          <div className="bg-gray-50 rounded-2xl p-6 sm:p-8 border border-gray-200 space-y-4 text-sm text-gray-700 leading-relaxed">
            <p>
              Amity University Online is entitled by the UGC's Distance Education Bureau (UGC-DEB) to offer the Online MBA and is accredited NAAC A+. The degree is legally equivalent to an on-campus MBA for private employment, most government roles and further study. Amity Online also states WASC, QAA and WES recognition, which can help if you plan to study or work abroad.
            </p>
            <ul className="space-y-2 pt-2">
              <li className="flex items-start gap-2">
                <Check className="w-5 h-5 text-[#F26522] shrink-0 mt-0.5" />
                <span>Valid for private-sector employment across India</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-5 h-5 text-[#F26522] shrink-0 mt-0.5" />
                <span>Valid for government and PSU applications that accept UGC-entitled online degrees</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-5 h-5 text-[#F26522] shrink-0 mt-0.5" />
                <span>Valid for further academic study, including doctoral admission</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-5 h-5 text-[#F26522] shrink-0 mt-0.5" />
                <span>Not a correspondence certificate: delivery is online with live and recorded classes and online exams</span>
              </li>
            </ul>
            <div className="pt-4 border-t border-gray-200 text-xs sm:text-sm text-gray-500 italic">
              *Always verify the programme and academic session on the official UGC-DEB portal (<a href="https://deb.ugc.ac.in" target="_blank" rel="noopener noreferrer" className="underline text-gray-700 font-semibold">deb.ugc.ac.in</a>) before enrolling, since entitlements are reviewed each year.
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
          <p className="text-sm sm:text-base text-gray-600 mt-2">Accreditation and financing structures compiled from official university pages and published listings. Confirm current figures with our counsellor.</p>
        </div>

        <div className="overflow-x-auto shadow-sm rounded-2xl border border-gray-200 bg-white">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-gray-900 text-white">
                <th className="p-4 font-bold">University</th>
                <th className="p-4 font-bold">Accreditation</th>
                <th className="p-4 font-bold">Financing &amp; EMI Options</th>
                <th className="p-4 font-bold">Specializations</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 text-gray-700">
              <tr className="bg-orange-50/60 font-medium">
                <td className="p-4 font-bold text-[#F26522]">Amity University Online (This Page)</td>
                <td className="p-4">NAAC A+, UGC-DEB entitled</td>
                <td className="p-4 font-extrabold text-[#F26522]">Zero-Cost EMI from ~₹8,906/mo</td>
                <td className="p-4 font-bold text-gray-900">14 specializations</td>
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
              <tr className="hover:bg-gray-50">
                <td className="p-4 font-semibold text-gray-900">LPU Online</td>
                <td className="p-4">NAAC A++, UGC-entitled, AICTE-approved</td>
                <td className="p-4 font-semibold text-emerald-700">Zero-Cost EMI from ~₹6,730/mo</td>
                <td className="p-4">12, single or dual</td>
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
          6. Official Portal Highlights: QS Rankings, Prof. AMI & Hybrid Delivery
         ======================================================== */}
      <UniversityOfficialHighlightsSection
        universityId="amity"
        onOpenLeadModal={handleOpenLeadModal}
      />

      {/* ========================================================
          7. Specializations Available
         ======================================================== */}
      <section className="py-16 px-4 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#F26522] bg-orange-50 px-3 py-1 rounded-full">Elective Tracks</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-3">Specializations Available</h2>
          <p className="text-sm sm:text-base text-gray-600 mt-2">Choose from 14 career-focused elective tracks designed for modern corporate roles.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {specializationsList.map((spec, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm hover:border-[#F26522] transition-colors flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-[#F26522] bg-orange-50 px-2.5 py-1 rounded-md">Track 0{idx + 1}</span>
                  <Award className="w-5 h-5 text-gray-400" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{spec.name}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{spec.desc}</p>
              </div>
              <button
                onClick={() => handleOpenLeadModal(`amity_spec_${spec.name}`)}
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#F26522] hover:text-[#d95319]"
              >
                <span>Check syllabus &amp; fee details</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
        <p className="text-xs text-center text-gray-500 mt-6">
          *Some third-party sites list 18 or 19 specializations. The list above is from Amity Online's own MBA page; confirm the current intake list before publishing.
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
            *Salary ranges are indicative, compiled from published industry sources for MBA graduates in India. They vary by specialization, employer, city and prior experience, and are not a promise of outcome.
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
          <p className="text-sm sm:text-base text-gray-600 mt-2">Comprehensive 4-semester syllabus integrating core business foundations with AI and practical project work.</p>
        </div>

        {/* Semester Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {curriculumData.map((semObj) => (
            <button
              key={semObj.sem}
              onClick={() => setActiveSem(semObj.sem)}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all ${
                activeSem === semObj.sem
                  ? 'bg-[#F26522] text-white shadow-md'
                  : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-100'
              }`}
            >
              Semester {semObj.sem}
            </button>
          ))}
        </div>

        <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-gray-200 max-w-4xl mx-auto">
          <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-[#F26522]" />
            <span>{curriculumData[activeSem - 1].title} Subjects</span>
          </h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {curriculumData[activeSem - 1].subjects.map((subj, idx) => (
              <li key={idx} className="flex items-start gap-3 bg-gray-50 p-4 rounded-xl border border-gray-100">
                <Check className="w-5 h-5 text-[#F26522] shrink-0 mt-0.5" />
                <span className="text-sm font-medium text-gray-800">{subj}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ========================================================
          10. Faculty
         ======================================================== */}
      <MarketingFacultySection 
        universityId="amity"
        title="Learn From Faculty Who Bring Industry Leadership Into the Classroom"
        subtitle="Industry leaders, experienced professors and guest lecturers bringing real corporate experience into every module."
      />

      {/* ========================================================
          11. Who Should Choose This Programme?
         ======================================================== */}
      <section className="py-16 px-4 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#F26522] bg-orange-50 px-3 py-1 rounded-full">Target Audience</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-3">Who Should Choose This Programme?</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            "Working professionals who want a UGC-entitled MBA without leaving their job",
            "Graduates comparing Amity Online against other online MBA options on fees and accreditation",
            "Career switchers who want a specialization in finance, marketing, HR, analytics or operations",
            "Learners who need a postgraduate qualification for promotion or government eligibility",
            "Candidates who want to pay by semester or EMI instead of a large upfront fee"
          ].map((text, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl border border-gray-200 flex items-start gap-3 shadow-sm">
              <CheckCircle className="w-5 h-5 text-[#F26522] shrink-0 mt-0.5" />
              <span className="text-sm font-medium text-gray-800 leading-relaxed">{text}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================
          12. Learning Experience
         ======================================================== */}
      <section className="bg-white py-16 px-4 border-y border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#F26522] bg-orange-50 px-3 py-1 rounded-full">Online Pedagogy</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-3">Your Online Learning Experience</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Live & Recorded Classes", desc: "Live interactive classes plus recorded sessions for revision via the Amigo app." },
              { title: "Digital E-Resources", desc: "Online learning platform with e-resources, assignments and assessments." },
              { title: "Online Proctored Exams", desc: "Online proctored examinations you can take securely from home." },
              { title: "Capstone & Minor Projects", desc: "Project or capstone work in your chosen specialization." },
              { title: "Faculty & Mentor Support", desc: "Faculty and mentor support for continuous doubt resolution." },
              { title: "Prof. Ami AI Mentor", desc: "Instant AI mentor assistance for 24/7 academic query resolution." }
            ].map((item, idx) => (
              <div key={idx} className="bg-gray-50 p-6 rounded-2xl border border-gray-200">
                <h3 className="text-base font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          13. Admission & Eligibility
         ======================================================== */}
      <section className="py-16 px-4 max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#F26522] bg-orange-50 px-3 py-1 rounded-full">Easy Enrollment</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-3">Admission Process & Eligibility</h2>
        </div>

        <div className="bg-white border border-gray-200 rounded-2xl p-6 mb-10 shadow-sm">
          <h3 className="font-bold text-gray-900 mb-2">Eligibility Criteria:</h3>
          <p className="text-sm text-gray-700 leading-relaxed">
            Bachelor's degree from a recognised university. Work experience is not required. Confirm the minimum aggregate marks and any category relaxation with the university or our counsellor.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
          {[
            { step: "Step 1", title: "Compare & Choose", desc: "Compare universities and choose your specialization." },
            { step: "Step 2", title: "Online Form", desc: "Fill in the online application form." },
            { step: "Step 3", title: "Upload Docs", desc: "Upload ID proof, mark sheets and degree certificate." },
            { step: "Step 4", title: "University Review", desc: "University reviews your application." },
            { step: "Step 5", title: "Fee & Enrolment", desc: "Pay the fee online and receive your enrolment details." }
          ].map((s, idx) => (
            <div key={idx} className="bg-white p-5 rounded-2xl border border-gray-200 flex flex-col justify-between shadow-sm">
              <div>
                <span className="text-xs font-extrabold text-[#F26522]">{s.step}</span>
                <h4 className="text-sm font-bold text-gray-900 mt-1 mb-1">{s.title}</h4>
                <p className="text-xs text-gray-600">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================
          14. Zero-Cost EMI & Flexible Financing Options
         ======================================================== */}
      <section className="bg-white py-16 px-4 border-y border-gray-100">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#F26522] bg-orange-50 px-3 py-1 rounded-full">Investment &amp; Financing</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-3">Zero-Cost EMI &amp; Flexible Payment Plans</h2>
          </div>

          <div className="bg-gray-50 rounded-2xl p-8 border border-gray-200 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-xl border border-gray-200 text-center shadow-sm">
                <span className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-1">No-Cost EMI</span>
                <div className="text-2xl font-extrabold text-[#F26522] mb-1">From ~₹8,906 /mo</div>
                <p className="text-xs text-gray-500">24-month zero-interest tenure</p>
              </div>
              <div className="bg-white p-6 rounded-xl border border-gray-200 text-center shadow-sm">
                <span className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-1">Semester Pacing</span>
                <div className="text-2xl font-extrabold text-gray-900 mb-1">Pay Per Semester</div>
                <p className="text-xs text-gray-500">Flexible 4-semester payment schedule</p>
              </div>
              <div className="bg-white p-6 rounded-xl border border-gray-200 text-center shadow-sm">
                <span className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-1">Financing Options</span>
                <div className="text-2xl font-extrabold text-gray-900 mb-1">0% Interest</div>
                <p className="text-xs text-gray-500">University-backed financing partners</p>
              </div>
            </div>

            <div className="bg-orange-50/60 border border-orange-200 p-5 rounded-xl text-xs sm:text-sm text-gray-700 leading-relaxed">
              <strong>Scholarships &amp; Grants:</strong> Amity lists scholarship options with varying eligibility criteria. Current fee slabs, scholarship percentages and next admission cycle dates can be confirmed directly with our admission counsellor.
            </div>

            <div className="text-center pt-2">
              <button
                onClick={() => handleOpenLeadModal('amity_get_full_fee_details', 'Get Full Fee & EMI Details', 'Enter your details below to receive the complete Amity Online fee structure, scholarship guide, and EMI tenure breakdown.')}
                className="bg-[#F26522] hover:bg-[#d95314] text-white font-bold py-3 px-8 rounded-xl text-sm transition-colors shadow-lg shadow-orange-500/25 inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Get full fee details</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          Degree Certificate & Official Verification Showcase
         ======================================================== */}
      <UniversityCertificateSection
        universityId="amity"
        onOpenLeadModal={handleOpenLeadModal}
      />

      {/* ========================================================
          15. Placement / Career Support
         ======================================================== */}
      <section className="py-16 px-4 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#F26522] bg-orange-50 px-3 py-1 rounded-full">Career Support</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-3">Placement & Career Support</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: "Placement Assistance", desc: "Amity Online states 100% placement assistance and 450+ hiring partners (assistance, not a job guarantee)." },
            { title: "AI-Powered Job Search", desc: "Easy-apply tools and career portal access for streamlined job matching." },
            { title: "Curated Internships", desc: "Internship opportunities through the Amity corporate network." },
            { title: "Mock Interviews", desc: "Personalized interview preparation and resume building sessions." },
            { title: "Industry Certifications", desc: "Special industry certifications integrated directly into the programme." }
          ].map((item, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
              <h3 className="text-base font-bold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>


      {/* ========================================================
          17. Alumni Hiring Networks & Corporate Logos (Scrolling Marquee)
         ======================================================== */}
      <section className="py-16 px-4 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-[#F26522] bg-orange-50 px-3 py-1 rounded-full">Alumni Career Outcomes</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-3">Where Our Learners &amp; Alumni Work</h2>
          <p className="text-sm sm:text-base text-gray-600 mt-2">
            Graduates and online learners work across leading multinational corporations, top Indian conglomerates, and fast-growing enterprises.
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
      </section>

      {/* ========================================================
          17. Verified Student & Alumni Testimonials + Video Stories
         ======================================================== */}
      <MarketingReviewsSection defaultUnivId="amity" />
      <MarketingVideoTestimonialsSection defaultUnivId="amity" />

      {/* ========================================================
          18. FAQs
         ======================================================== */}
      <section className="bg-white py-16 px-4 border-y border-gray-100">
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
          19. Final CTA & Lead Form
         ======================================================== */}
      <section className="py-20 px-4 max-w-7xl mx-auto">
        <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-3xl p-8 sm:p-12 text-white shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#F26522]/10 rounded-full blur-3xl pointer-events-none"></div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-orange-400 bg-orange-500/20 px-3 py-1 rounded-full">Start Your Journey</span>
              <h2 className="text-2xl sm:text-4xl font-extrabold mt-4 mb-4 leading-tight">
                Get Complete Amity University Online MBA Information
              </h2>
              <p className="text-sm sm:text-base text-gray-300 mb-6 leading-relaxed">
                Get details about eligibility, fees &amp; EMI, specializations and curriculum, career opportunities, admission process, and UGC-DEB validity confirmation.
              </p>
              <ul className="space-y-3 text-sm text-gray-300">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#F26522]" />
                  <span>UGC-DEB Validity Confirmation</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#F26522]" />
                  <span>Current Fee Slabs &amp; No-Cost EMI Options</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#F26522]" />
                  <span>14 Specializations &amp; Syllabus Guide</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#F26522]" />
                  <span>Admission Deadlines &amp; Scholarship Info</span>
                </li>
              </ul>
            </div>

            <div className="bg-white text-gray-900 p-8 rounded-2xl shadow-2xl">
              {finalSuccess ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">✓</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Thank You!</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Thank you. Your details have been received. An admission counsellor will contact you within 24 hours with UGC-DEB validity confirmation, current Amity Online fees and next steps.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleFinalSubmit} className="space-y-4">
                  <h3 className="text-lg font-bold text-gray-900 mb-1">Get MBA Details</h3>
                  <div className="bg-orange-50 border border-orange-200/80 rounded-lg p-2.5 text-[11px] sm:text-xs text-[#9A3412] flex items-center gap-1.5 leading-snug">
                    <span className="font-bold text-[#F26522] shrink-0">Eligibility:</span>
                    <span>3–4 yr UG degree (min. 50%) • Final year students eligible provisionally • Open to freshers & working pros</span>
                  </div>

                  {finalError && (
                    <div className="bg-red-50 text-red-700 p-3 rounded-xl text-xs font-medium">
                      {finalError}
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="Enter your full name"
                      value={finalForm.fullName}
                      onChange={(e) => setFinalForm({ ...finalForm, fullName: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl border border-gray-300 text-xs focus:outline-none focus:border-[#F26522]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Mobile Number *</label>
                    <input
                      type="tel"
                      required
                      placeholder="10-digit mobile number"
                      value={finalForm.phone}
                      onChange={(e) => setFinalForm({ ...finalForm, phone: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl border border-gray-300 text-xs focus:outline-none focus:border-[#F26522]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      placeholder="your.email@example.com"
                      value={finalForm.email}
                      onChange={(e) => setFinalForm({ ...finalForm, email: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl border border-gray-300 text-xs focus:outline-none focus:border-[#F26522]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">Student or Working *</label>
                      <select
                        value={finalForm.studentOrWorking}
                        onChange={(e) => setFinalForm({ ...finalForm, studentOrWorking: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-xl border border-gray-300 text-xs focus:outline-none focus:border-[#F26522] bg-white"
                      >
                        <option value="Working Professional">Working Professional</option>
                        <option value="Student">Student</option>
                      </select>
                    </div>

                    {finalForm.studentOrWorking === 'Working Professional' ? (
                      <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">Work Experience *</label>
                        <select
                          value={finalForm.workExperienceYears}
                          onChange={(e) => setFinalForm({ ...finalForm, workExperienceYears: e.target.value })}
                          className="w-full px-3 py-2.5 rounded-xl border border-gray-300 text-xs focus:outline-none focus:border-[#F26522] bg-white"
                        >
                          <option value="0-2 yrs">0-2 yrs</option>
                          <option value="3-5 yrs">3-5 yrs</option>
                          <option value="5+ yrs">5+ yrs</option>
                        </select>
                      </div>
                    ) : (
                      <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">Academic Status *</label>
                        <select
                          value={finalForm.studentStatus}
                          onChange={(e) => setFinalForm({ ...finalForm, studentStatus: e.target.value })}
                          className="w-full px-3 py-2.5 rounded-xl border border-gray-300 text-xs focus:outline-none focus:border-[#F26522] bg-white"
                        >
                          <option value="Undergraduate">Undergraduate</option>
                          <option value="Postgraduate">Postgraduate</option>
                          <option value="Final Yr UG">Final Yr UG</option>
                          <option value="Final Yr PG">Final Yr PG</option>
                        </select>
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Preferred Specialization *</label>
                    <select
                      value={finalForm.specialization}
                      onChange={(e) => setFinalForm({ ...finalForm, specialization: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl border border-gray-300 text-xs focus:outline-none focus:border-[#F26522]"
                    >
                      {specializationsList.map((s, i) => (
                        <option key={i} value={s.name}>{s.name}</option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="submit"
                    disabled={finalSubmitting}
                    className="w-full bg-[#F26522] hover:bg-[#d95314] text-white font-bold py-3 px-6 rounded-xl text-sm transition-colors shadow-lg shadow-orange-500/25 cursor-pointer disabled:opacity-50"
                  >
                    {finalSubmitting ? 'Submitting...' : 'Get Details'}
                  </button>

                  <p className="text-[11px] text-gray-500 text-center mt-3">
                    Our admission counsellor will confirm UGC-DEB approval, current Amity Online fees and the right specialization for you.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          19. Internal Linking & Institutional Disclaimer
         ======================================================== */}
      <section className="bg-gray-100 py-12 px-4 border-t border-gray-200">
        <div className="max-w-7xl mx-auto space-y-8">
          <div>
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">Explore Online MBA Hub &amp; Partner Universities</h3>
            <div className="flex flex-wrap gap-2 text-xs">
              <Link to="/courses" className="px-3 py-1.5 bg-white rounded-lg border border-gray-300 text-gray-700 hover:border-[#F26522] hover:text-[#F26522] font-medium">Online MBA Hub</Link>
              <Link to="/online-mba/amity-university-online-mba/" className="px-3 py-1.5 bg-white rounded-lg border border-gray-300 text-gray-700 hover:border-[#F26522] hover:text-[#F26522] font-medium">Amity Online MBA</Link>
              <Link to="/online-mba/manipal-university-jaipur-online-mba/" className="px-3 py-1.5 bg-white rounded-lg border border-gray-300 text-gray-700 hover:border-[#F26522] hover:text-[#F26522] font-medium">Manipal University Jaipur Online MBA</Link>
              <Link to="/online-mba/sikkim-manipal-university-online-mba/" className="px-3 py-1.5 bg-white rounded-lg border border-gray-300 text-gray-700 hover:border-[#F26522] hover:text-[#F26522] font-medium">Sikkim Manipal University Online MBA</Link>
              <Link to="/online-mba/arka-jain-university-online-mba/" className="px-3 py-1.5 bg-white rounded-lg border border-gray-300 text-gray-700 hover:border-[#F26522] hover:text-[#F26522] font-medium">Arka Jain Online MBA</Link>
              <Link to="/online-mba/lpu-online-mba/" className="px-3 py-1.5 bg-white rounded-lg border border-gray-300 text-gray-700 hover:border-[#F26522] hover:text-[#F26522] font-medium">LPU Online MBA</Link>
              <Link to="/online-mba/gla-university-online-mba/" className="px-3 py-1.5 bg-white rounded-lg border border-gray-300 text-gray-700 hover:border-[#F26522] hover:text-[#F26522] font-medium">GLA University Online MBA</Link>
              <Link to="/online-mba/marketing-management/" className="px-3 py-1.5 bg-white rounded-lg border border-gray-300 text-gray-700 hover:border-[#F26522] hover:text-[#F26522] font-medium">Marketing Specialization</Link>
              <Link to="/online-mba/digital-marketing/" className="px-3 py-1.5 bg-white rounded-lg border border-gray-300 text-gray-700 hover:border-[#F26522] hover:text-[#F26522] font-medium">Digital Marketing Specialization</Link>
              <Link to="/online-mba/finance/" className="px-3 py-1.5 bg-white rounded-lg border border-gray-300 text-gray-700 hover:border-[#F26522] hover:text-[#F26522] font-medium">Finance Specialization</Link>
              <Link to="/online-mba/operations/" className="px-3 py-1.5 bg-white rounded-lg border border-gray-300 text-gray-700 hover:border-[#F26522] hover:text-[#F26522] font-medium">Operations Specialization</Link>
              <Link to="/online-mba/data-science/" className="px-3 py-1.5 bg-white rounded-lg border border-gray-300 text-gray-700 hover:border-[#F26522] hover:text-[#F26522] font-medium">Data Science Specialization</Link>
            </div>
          </div>

          <div className="pt-6 border-t border-gray-200 text-xs text-gray-500 leading-relaxed">
            <p>
              Marvell Education is a higher education services and admission guidance company. We provide independent counselling support for select university programmes and are not an official university website. Amity University Online's name, logo and trademarks belong to the university.
            </p>
          </div>
        </div>
      </section>

      {/* ========================================================
          Sticky Mobile CTA Bar
         ======================================================== */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-gray-200 p-3 sm:hidden z-40 flex items-center justify-between gap-2 shadow-lg">
        <button
          onClick={() => handleOpenLeadModal('sticky_mobile_get_details')}
          className="flex-1 bg-gray-900 text-white py-2.5 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5"
        >
          <FileText className="w-4 h-4 text-[#F26522]" />
          <span>Get Details</span>
        </button>
        <a
          href={getWhatsAppURL("Hi, I want to know more about the Online MBA from Amity University Online.")}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackConversion('whatsapp_click', { source: 'sticky_mobile' })}
          className="flex-1 bg-emerald-600 text-white py-2.5 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5"
        >
          <MessageSquare className="w-4 h-4" />
          <span>WhatsApp Us</span>
        </a>
        <a
          href="tel:+919876543210"
          onClick={() => trackConversion('call_click', { source: 'sticky_mobile' })}
          className="bg-gray-100 text-gray-900 p-2.5 rounded-xl font-bold text-xs flex items-center justify-center border border-gray-200"
        >
          <Phone className="w-4 h-4 text-[#F26522]" />
        </a>
      </div>
    </div>
  );
}
