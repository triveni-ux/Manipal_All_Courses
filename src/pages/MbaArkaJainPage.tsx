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
import { IMAGES, HIRING_PARTNERS, MCA_HIRING_PARTNERS } from '../data/images';

export function MbaArkaJainPage() {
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
    specialization: 'Finance'
  });
  const [finalSubmitting, setFinalSubmitting] = useState(false);
  const [finalSuccess, setFinalSuccess] = useState(false);
  const [finalError, setFinalError] = useState('');

  // SEO & JSON-LD Schemas (Zero fee mention policy, focusing on EMI)
  useEffect(() => {
    const prevTitle = document.title;
    const metaTitle = "Arka Jain University Online MBA | EMI & Eligibility | Marvell";
    document.title = metaTitle;

    const newDesc = "Explore the UGC-entitled Online MBA from Arka Jain University. Check EMI options, specializations, eligibility. Free counselling from Marvell Education.";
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
    const keywordsContent = "arka jain online mba, arka jain university online mba, arka jain university online mba emi";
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
      canonicalLink.setAttribute('href', 'https://marvelleducation.com/mba/arka-jain-university-online-mba/');
    } else {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      canonicalLink.setAttribute('href', 'https://marvelleducation.com/mba/arka-jain-university-online-mba/');
      document.head.appendChild(canonicalLink);
    }

    // Course Schema (JSON-LD) with provider set to Arka Jain University (No fee mention)
    const courseSchema = {
      "@context": "https://schema.org",
      "@type": "Course",
      "name": "Arka Jain University Online MBA",
      "description": "2-Year UGC-entitled Online MBA from Arka Jain University, Jamshedpur (JGI Group), NAAC A accredited with 7 specializations and zero-cost EMI options.",
      "keywords": keywordsContent,
      "provider": {
        "@type": "CollegeOrUniversity",
        "name": "Arka Jain University",
        "sameAs": "https://arkajainuniversity.ac.in"
      },
      "educationalCredentialAwarded": "Master of Business Administration",
      "timeRequired": "P2Y",
      "hasCourseInstance": {
        "@type": "CourseInstance",
        "courseMode": "Online",
        "courseWorkload": "PT15H"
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

    addJsonLd(courseSchema, 'arka-jain-course-schema');
    addJsonLd(faqSchema, 'arka-jain-faq-schema');

    return () => {
      document.title = prevTitle;
      const cSchema = document.getElementById('arka-jain-course-schema');
      const fSchema = document.getElementById('arka-jain-faq-schema');
      if (cSchema) cSchema.remove();
      if (fSchema) fSchema.remove();
    };
  }, []);

  // Exit intent popup trigger
  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 10 && !hasTriggeredExitIntent) {
        setHasTriggeredExitIntent(true);
        openModal({
          title: "Still comparing Online MBA options?",
          subtitle: "Still comparing Online MBA options? Get a free side-by-side breakdown of Arka Jain EMI options, specializations and accreditation.",
          course: "Arka Jain Online MBA",
          university: "Arka Jain University",
          form_trigger: "exit_intent_arka_jain"
        });
      }
    };
    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [hasTriggeredExitIntent, openModal]);

  const handleOpenLeadModal = (trigger: string, title?: string, subtitle?: string) => {
    openModal({
      title: title || "Get Programme Details",
      subtitle: subtitle || "Our admission counsellor will confirm UGC-DEB approval, current Arka Jain EMI options, eligibility and the right specialization for you.",
      course: "Arka Jain Online MBA",
      university: "Arka Jain University",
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

    const workExpValue = finalForm.studentOrWorking === 'Working Professional'
      ? `Working Professional (${finalForm.workExperienceYears || '0-2 Yrs'})`
      : `Student (${finalForm.studentStatus || 'Final Yr UG'})`;

    setFinalSubmitting(true);
    try {
      await captureLead({
        fullName: finalForm.fullName,
        phone: finalForm.phone,
        email: finalForm.email,
        workExperience: workExpValue,
        specialization: finalForm.specialization,
        courseName: 'Arka Jain Online MBA',
        university: 'Arka Jain University',
        universityCode: 'ArkaJain',
        formTrigger: 'arka_jain_bottom_lead_form',
        otpVerified: 'No'
      });
      trackConversion('form_submit', {
        form_trigger: 'arka_jain_bottom_lead_form',
        course: 'Arka Jain Online MBA',
        university: 'Arka Jain University',
        email: finalForm.email,
        phone: finalForm.phone
      });
      setFinalSubmitting(false);
      setFinalSuccess(true);
    } catch (err) {
      setFinalSubmitting(false);
      setFinalError('Something went wrong. Please try again or use WhatsApp / Call.');
    }
  };

  const whatsappUrl = getWhatsAppURL(
    'Hi, I want to know more about the Online MBA from Arka Jain University.'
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

  const curriculumData = [
    {
      sem: 1,
      title: "Semester 1",
      subjects: [
        "Business Economics",
        "Sustainability and Ethics",
        "Financial Reporting and Corporate Finance",
        "Organisational Behaviour and HRM",
        "Quantitative Techniques for Business Decisions",
        "Generative AI for Online Learners"
      ]
    },
    {
      sem: 2,
      title: "Semester 2",
      subjects: [
        "Entrepreneurship",
        "Marketing Management",
        "Operations Research",
        "Business Law and Corporate Governance",
        "Business Analytics and Artificial Intelligence"
      ]
    },
    {
      sem: 3,
      title: "Semester 3",
      subjects: [
        "Business Research Methods",
        "Operations Management",
        "Specialization Electives (e.g., Consumer Behavior, IMC and Omni-Channel Marketing)",
        "Open Elective"
      ]
    },
    {
      sem: 4,
      title: "Semester 4",
      subjects: [
        "Strategic Management",
        "Specialization Advanced Subjects (e.g., B2B Marketing, Retail and Service Marketing, Digital Marketing)",
        "Master's Thesis or Project"
      ]
    }
  ];

  const specializationsList = [
    {
      name: "Finance",
      desc: "Covers corporate finance, financial analysis, investment management, and banking systems."
    },
    {
      name: "Marketing",
      desc: "Focuses on consumer behavior, digital marketing, brand management, and sales strategy."
    },
    {
      name: "Human Resource Management (HRM)",
      desc: "Covers talent acquisition, organizational behavior, performance management, and labor laws."
    },
    {
      name: "Data Analytics and AI",
      desc: "Integrates business intelligence, data modeling, predictive analytics, and artificial intelligence tools."
    },
    {
      name: "Operations and Supply Chain",
      desc: "Focuses on logistics, procurement, production planning, and supply chain optimization."
    },
    {
      name: "Project Management",
      desc: "Teaches agile methodologies, resource planning, risk management, and project execution lifecycle."
    },
    {
      name: "Healthcare Management",
      desc: "Covers hospital administration, healthcare policy, quality management, and medical informatics."
    }
  ];

  const faqsData = [
    {
      q: "Is Arka Jain University Online MBA valid?",
      a: "Arka Jain University is UGC-entitled for its Online MBA and NAAC A accredited. Verify the current UGC-DEB entitlement on the official portal before enrolling."
    },
    {
      q: "Is Arka Jain University the same as JAIN University Bengaluru?",
      a: "No. Arka Jain University is in Jamshedpur, Jharkhand, under the JGI Group. JAIN (Deemed-to-be University) is in Bengaluru and is a separate institution."
    },
    {
      q: "What financing and zero-cost EMI options are available?",
      a: "Arka Jain University offers flexible payment structures and zero-cost EMI options to help working professionals pay in easy monthly installments. Confirm the exact installment breakdown with our counsellor."
    },
    {
      q: "What specializations does Arka Jain Online MBA offer?",
      a: "Careers360 lists seven: Finance, Marketing, HRM, Data Analytics and AI, Operations and Supply Chain, Project Management and Healthcare Management. Confirm the current list with the university."
    },
    {
      q: "What is the eligibility?",
      a: "A 3-year bachelor's degree with at least 50% marks (45% for reserved categories). Final-semester students can apply."
    },
    {
      q: "How are exams conducted?",
      a: "Online proctored exams. Continuous evaluation carries 30% and the end-term exam 70%, with exams held twice a year."
    },
    {
      q: "Is there a thesis or project?",
      a: "Yes. A Master's Thesis or Project is completed in the final semester."
    },
    {
      q: "How does Arka Jain compare with LPU and GLA?",
      a: "Arka Jain, GLA and SMU are accessible options with flexible EMI plans. LPU holds a higher NAAC grade (A++) while Arka Jain holds NAAC A. See the comparison table on this page."
    },
    {
      q: "Does Arka Jain offer placements?",
      a: "Placement support is provided as assistance. It is not a guaranteed job offer."
    },
    {
      q: "Is EMI available?",
      a: "Yes, zero-cost EMI plans and semester-wise financing options are available directly through the university. Confirm terms with our counsellor."
    }
  ];

  return (
    <div className="bg-[#FAFAFA] min-h-screen text-[#333333] relative pb-20 md:pb-8">

      {/* ========================================================
          1. Hero Section & 2. Trust Bar & 3. Key Highlights
         ======================================================== */}
      <MarketingHero 
        onOpenLeadModal={(trigger) => handleOpenLeadModal(trigger || 'arka_jain_hero_cta')}
        title="Arka Jain University Online MBA:"
        highlightText="UGC-Entitled & NAAC A Accredited"
        subtitle="Earn a UGC-entitled Online MBA from Arka Jain University, Jamshedpur, a NAAC A accredited university under the JGI Group, with seven specializations and flexible zero-cost EMI options. Arka Jain University is separate from JAIN (Deemed-to-be University), Bengaluru."
        specs={[
          "2 Years",
          "100% Online",
          "UGC-Entitled",
          "NAAC A",
          "7 Specializations",
          "Flexible EMI Options"
        ]}
        partnerLogos={[
          {
            name: "Arka Jain University",
            logo: IMAGES.smuLogo,
            id: "arka_jain",
            title: "Arka Jain University, Jamshedpur (NAAC A • JGI Group)"
          }
        ]}
        partnersSubtitle="Arka Jain University at a Glance: NAAC A accredited, UGC-entitled online degree • Based in Jamshedpur, Jharkhand, under the JGI Group • Live sessions plus recorded lectures on the SWAYAM LMS • Final-semester graduation students can apply"
        partnerNote="Trust badges: UGC-Entitled Programme | Accreditation as stated above | Placement Assistance | Easy EMI"
        formTitle="Get Programme Details"
        showHeroDirectContactButtons={false}
        highlightsTitle="Key Highlights of Arka Jain Online MBA"
        highlightsSubtitle="Everything you need to advance into modern corporate leadership with a UGC-entitled degree."
        highlights={[
          {
            title: "2-Year UGC-Entitled MBA",
            desc: "Structured across 4 semesters with dual focus and AI-infused core modules."
          },
          {
            title: "7 Specializations Available",
            desc: "Finance, Marketing, HRM, Data Analytics & AI, Operations & Supply Chain, Project Management, Healthcare Management."
          },
          {
            title: "Flexible Financing Plans",
            desc: "Zero-cost EMI options and flexible payment structures offered directly through the university."
          },
          {
            title: "AI in Core Curriculum",
            desc: "Generative AI for Online Learners in Sem 1 and Business Analytics & AI in Sem 2 built into core studies."
          },
          {
            title: "Master's Thesis or Project",
            desc: "Hands-on capstone project or thesis in Semester 4 to apply knowledge to real business scenarios."
          },
          {
            title: "Online Proctored Exams",
            desc: "Continuous evaluation (30%) and online proctored end-term examinations (70%) conducted twice a year."
          }
        ]}
        whyChooseTitle="Why Choose Arka Jain for Your Online MBA?"
        whyChooseSubtitle="Top-tier NAAC A accreditation, flexible specializations, and career support tailored for working professionals."
        whyChoose={[
          {
            title: "NAAC A Accredited Standing",
            desc: "Arka Jain University holds NAAC A accreditation and UGC entitlement for recognized corporate and public-sector validity."
          },
          {
            title: "Work-Friendly Live + Recorded Schedule",
            desc: "Attend weekend live sessions or catch up with recorded SWAYAM LMS lectures anytime around your work schedule."
          },
          {
            title: "Dedicated Academic & Career Mentors",
            desc: "Continuous guidance for project selection, resume enhancement, and specialization interview preparation."
          },
          {
            title: "Full Campus Degree Equivalence",
            desc: "UGC-entitled MBA carries legal parity with regular on-campus programmes across Indian and multinational employers."
          },
          {
            title: "Open to Final-Semester Students",
            desc: "Graduating students can apply before their final results, shortening the gap to a postgraduate degree."
          },
          {
            title: "JGI Group Backing",
            desc: "Backed by the JGI Group network with robust online delivery via the SWAYAM LMS."
          }
        ]}
      />

      {/* Institutional Note / Important Clarification Banner */}
      <section className="bg-amber-50 border-y border-amber-200 py-3.5 px-4">
        <div className="max-w-7xl mx-auto flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm text-amber-900 leading-relaxed">
            <strong>Important Institutional Note:</strong> Arka Jain University is based in Jamshedpur, Jharkhand under the JGI Group and holds NAAC A accreditation. It is <strong>not</strong> the same institution as JAIN (Deemed-to-be University) in Bengaluru (which holds NAAC A++). Please verify entitlements on the official UGC-DEB portal (<a href="https://deb.ugc.ac.in" target="_blank" rel="noopener noreferrer" className="underline font-semibold hover:text-amber-950">deb.ugc.ac.in</a>) before enrolling.
          </p>
        </div>
      </section>

      {/* ========================================================
          4. Is Arka Jain Online MBA Valid?
         ======================================================== */}
      <section className="bg-white py-16 px-4 border-y border-gray-100">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#F26522] bg-orange-50 px-3 py-1 rounded-full">Statutory Recognition</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-3">Is Arka Jain Online MBA Valid?</h2>
          </div>

          <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed bg-gray-50 p-6 sm:p-8 rounded-2xl border border-gray-200">
            <p>
              Arka Jain University is NAAC A accredited and holds UGC entitlement for its Online MBA programme. Based in Jamshedpur, Jharkhand under the JGI Group, the degree is delivered via the SWAYAM LMS with live and recorded sessions.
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
              *Always verify the programme and academic session on the official UGC-DEB portal (<a href="https://deb.ugc.ac.in" target="_blank" rel="noopener noreferrer" className="underline text-gray-700 font-semibold">deb.ugc.ac.in</a>) before enrolling, as entitlements are reviewed periodically.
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
              <tr className="bg-orange-50/60 font-medium">
                <td className="p-4 font-bold text-[#F26522]">Arka Jain University (This Page)</td>
                <td className="p-4">NAAC A, UGC-entitled</td>
                <td className="p-4 font-extrabold text-[#F26522]">Zero-Cost EMI from ~₹4,500/mo</td>
                <td className="p-4 font-bold text-gray-900">7 specializations</td>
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
          6. Official Portal Highlights: JGI Ecosystem, AI Core & 30:70 Assessment
         ======================================================== */}
      <UniversityOfficialHighlightsSection
        universityId="arkajain"
        onOpenLeadModal={handleOpenLeadModal}
      />

      {/* ========================================================
          7. Specializations Available
         ======================================================== */}
      <section className="py-16 px-4 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#F26522] bg-orange-50 px-3 py-1 rounded-full">Elective Tracks</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-3">Specializations Available</h2>
          <p className="text-sm sm:text-base text-gray-600 mt-2">Careers360 lists seven professional tracks tailored for modern industry demands.</p>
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
                onClick={() => handleOpenLeadModal(`arka_jain_spec_${spec.name}`)}
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#F26522] hover:text-[#d95319]"
              >
                <span>Check syllabus &amp; EMI plans</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
        <p className="text-xs text-center text-gray-500 mt-6">
          *Careers360 lists seven; published syllabus details primarily cover Finance, Marketing and HRM. Confirm current intake list with our counsellor.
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
          <p className="text-sm sm:text-base text-gray-600 mt-2">Comprehensive 4-semester syllabus integrating core business foundations with AI and practical capstone research.</p>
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
        universityId="arkajain"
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
              "Graduates comparing Arka Jain against other online MBA options on EMI and accreditation",
              "Career switchers who want a specialization in finance, marketing, HR, analytics or operations",
              "Learners who need a postgraduate qualification for promotion or government eligibility",
              "Candidates who want to pay by semester or zero-cost EMI instead of a large upfront payment",
              "Final-semester graduation students looking to secure admission early"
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
            { title: "Live & Recorded Classes", desc: "Live interactive classes plus recorded sessions for revision on the SWAYAM LMS." },
            { title: "Digital E-Resources", desc: "24/7 access to digital study material, e-library, assignments and assessments." },
            { title: "Online Proctored Exams", desc: "Take your examinations securely from home with online proctored testing." },
            { title: "Capstone Thesis", desc: "Project or capstone research work in your chosen specialization in Semester 4." },
            { title: "Faculty Mentorship", desc: "Continuous academic support and doubt resolution from experienced faculty." },
            { title: "Flexible Pacing", desc: "Designed for working professionals to study alongside full-time jobs." }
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
              Bachelor's degree of at least three years from a recognised university with a minimum of 50% marks (45% for reserved categories). Candidates in the final semester of their bachelor's degree can apply. Teaching and exams are in English.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
            {[
              { step: "01", title: "Compare & Choose", desc: "Select your preferred specialization." },
              { step: "02", title: "Online Form", desc: "Fill in the application details." },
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
          14. Zero-Cost EMI & Flexible Payment Plans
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

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-gray-100">
            <span className="text-xs text-gray-500 italic">
              Speak with our counsellor to confirm current instalment schedules and EMI eligibility.
            </span>
            <button
              onClick={() => handleOpenLeadModal('get_full_fee_details_cta', 'Get Full Fee Details', 'Our admission counsellor will provide a complete breakdown of EMI options and fee structures.')}
              className="bg-[#F26522] hover:bg-[#d95314] text-white font-bold text-xs px-5 py-2.5 rounded-lg cursor-pointer shadow-xs flex items-center gap-2"
            >
              <span>Get full fee details</span>
            </button>
          </div>
        </div>
      </section>

      {/* ========================================================
          Degree Certificate & Official Verification Showcase
         ======================================================== */}
      <UniversityCertificateSection
        universityId="arkajain"
        onOpenLeadModal={handleOpenLeadModal}
      />

      {/* ========================================================
          15. Placement Support & 16. Top Hiring Companies (Logo Marquee)
         ======================================================== */}
      <section className="py-16 px-4 max-w-7xl mx-auto border-y border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#F26522] bg-orange-50 px-3 py-1 rounded-full">Career Support</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-3">Placement Support &amp; Top Hiring Companies</h2>
            <p className="text-sm sm:text-base text-gray-600 mt-2">Career guidance aligned to your chosen specialization, resume building, and interview preparation.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200">
              <h3 className="text-base font-bold text-gray-900 mb-3 flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-[#F26522]" />
                <span>Placement Assistance</span>
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Placement support is provided through the online programme as assistance and career guidance. It is not a guaranteed job offer, but helps bridge learners to top corporate recruiters.
              </p>
            </div>
            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200">
              <h3 className="text-base font-bold text-gray-900 mb-3 flex items-center gap-2">
                <Building className="w-5 h-5 text-[#F26522]" />
                <span>Top Recruiting Sectors</span>
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Graduates commonly find opportunities across Banking & Financial Services, IT & Analytics, Consulting, FMCG, Retail, and Healthcare sectors.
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
              *Illustrative list based on industry sources, not a confirmed Arka Jain placement partner list.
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
          16. Verified Student & Alumni Testimonials + Video Stories
         ======================================================== */}
      <MarketingReviewsSection defaultUnivId="arkajain" />
      <MarketingVideoTestimonialsSection defaultUnivId="arkajain" />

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
                Get Complete Arka Jain University Online MBA Information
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
                  <span>Current Arka Jain EMI &amp; Payment Options</span>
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
                  <p className="text-xs">Thank you. Your details have been received. An admission counsellor will contact you within 24 hours with UGC-DEB validity confirmation, current Arka Jain EMI options and next steps.</p>
                </div>
              ) : (
                <form onSubmit={handleFinalSubmit} className="space-y-4">
                  <div className="bg-orange-50 border border-orange-200/80 rounded-lg p-2.5 text-[11px] sm:text-xs text-[#9A3412] flex items-center gap-1.5 leading-snug">
                    <span className="font-bold text-[#F26522] shrink-0">Eligibility:</span>
                    <span>3–4 yr UG degree (min. 50%) • Final year students eligible provisionally • Open to freshers & working pros</span>
                  </div>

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
                      <label className="block text-xs font-bold text-gray-700 mb-1">Preferred Specialization</label>
                      <select
                        value={finalForm.specialization}
                        onChange={(e) => setFinalForm({ ...finalForm, specialization: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-xl border border-gray-300 text-xs focus:outline-none focus:border-[#F26522]"
                      >
                        <option value="Finance">Finance</option>
                        <option value="Marketing">Marketing</option>
                        <option value="HRM">HRM</option>
                        <option value="Data Analytics & AI">Data Analytics & AI</option>
                        <option value="Operations & Supply Chain">Operations & Supply Chain</option>
                        <option value="Project Management">Project Management</option>
                        <option value="Healthcare Management">Healthcare Management</option>
                      </select>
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
                    Our admission counsellor will confirm UGC-DEB approval, current Arka Jain EMI options and the right specialization for you.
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
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">Explore Online MBA Hub & Partner Universities</h3>
            <div className="flex flex-wrap gap-2 text-xs">
              <Link to="/courses" className="px-3 py-1.5 bg-white rounded-lg border border-gray-300 text-gray-700 hover:border-[#F26522] hover:text-[#F26522] font-medium">Online MBA Hub</Link>
              <Link to="/online-mba/arka-jain-university-online-mba/" className="px-3 py-1.5 bg-white rounded-lg border border-gray-300 text-gray-700 hover:border-[#F26522] hover:text-[#F26522] font-medium">Arka Jain Online MBA</Link>
              <Link to="/online-mba/gla-university-online-mba/" className="px-3 py-1.5 bg-white rounded-lg border border-gray-300 text-gray-700 hover:border-[#F26522] hover:text-[#F26522] font-medium">GLA University Online MBA</Link>
              <Link to="/online-mba/manipal-university-jaipur-online-mba/" className="px-3 py-1.5 bg-white rounded-lg border border-gray-300 text-gray-700 hover:border-[#F26522] hover:text-[#F26522] font-medium">Manipal University Jaipur Online MBA</Link>
              <Link to="/online-mba/sikkim-manipal-university-online-mba/" className="px-3 py-1.5 bg-white rounded-lg border border-gray-300 text-gray-700 hover:border-[#F26522] hover:text-[#F26522] font-medium">Sikkim Manipal University Online MBA</Link>
              <Link to="/online-mba/marketing-management/" className="px-3 py-1.5 bg-white rounded-lg border border-gray-300 text-gray-700 hover:border-[#F26522] hover:text-[#F26522] font-medium">Marketing Specialization</Link>
              <Link to="/online-mba/finance/" className="px-3 py-1.5 bg-white rounded-lg border border-gray-300 text-gray-700 hover:border-[#F26522] hover:text-[#F26522] font-medium">Finance Specialization</Link>
              <Link to="/online-mba/operations/" className="px-3 py-1.5 bg-white rounded-lg border border-gray-300 text-gray-700 hover:border-[#F26522] hover:text-[#F26522] font-medium">Operations Specialization</Link>
            </div>
          </div>

          <div className="pt-6 border-t border-gray-200 text-xs text-gray-500 leading-relaxed">
            <p>
              Marvell Education is a higher education services and admission guidance company. We provide independent counselling support for select university programmes and are not an official university website. Arka Jain University's name, logo and trademarks belong to the university.
            </p>
          </div>
        </div>
      </section>

      {/* Sticky Mobile CTA Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-200 px-4 py-3 md:hidden shadow-lg flex items-center justify-between gap-3">
        <button
          onClick={() => handleOpenLeadModal('arka_jain_mobile_sticky_get_details')}
          className="flex-1 py-2.5 bg-[#F26522] text-white text-xs font-bold rounded-xl shadow-md text-center"
        >
          Get Details
        </button>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackConversion('whatsapp_click', { course: 'Arka Jain Online MBA', university: 'Arka Jain University' })}
          className="px-4 py-2.5 bg-emerald-600 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5"
        >
          <MessageSquare className="w-4 h-4" />
          <span>WhatsApp</span>
        </a>
        <a
          href="tel:1800000000"
          onClick={() => trackConversion('call_click', { course: 'Arka Jain Online MBA', university: 'Arka Jain University' })}
          className="px-4 py-2.5 bg-gray-900 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5"
        >
          <Phone className="w-4 h-4" />
          <span>Call</span>
        </a>
      </div>

    </div>
  );
}
