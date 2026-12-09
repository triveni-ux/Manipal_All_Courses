import React, { useEffect, useState } from 'react';
import { useModal } from '../context/ModalContext';
import { MarketingHero } from '../components/mba-marketing/MarketingHero';
import { MarketingCurriculumSection } from '../components/mba-marketing/MarketingCurriculumSection';
import { MarketingFacultyTestimonials } from '../components/mba-marketing/MarketingFacultyTestimonials';
import { MarketingComparisonFaq } from '../components/mba-marketing/MarketingComparisonFaq';
import { getWhatsAppURL } from '../utils/whatsapp';
import { MessageSquare, Phone, Download, ArrowRight, CheckCircle, ShieldCheck } from 'lucide-react';

export function MbaFinance() {
  const { openModal, isOpen } = useModal();
  const [hasTriggeredExitIntent, setHasTriggeredExitIntent] = useState(false);

  useEffect(() => {
    const prevTitle = document.title;
    const metaTitle = "Online MBA in Finance | Compare Top Universities - Marvell Education";
    document.title = metaTitle;

    let metaDesc = document.querySelector('meta[name="description"]');
    const prevDesc = metaDesc ? metaDesc.getAttribute('content') : '';
    const newDesc = "Compare UGC-entitled Online MBA in Finance programmes from 20+ top universities. Build expertise in financial management, investment analysis, corporate finance and risk management.";
    
    if (metaDesc) {
      metaDesc.setAttribute('content', newDesc);
    } else {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      metaDesc.setAttribute('content', newDesc);
      document.head.appendChild(metaDesc);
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

    let ogUrl = document.querySelector('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.setAttribute('content', window.location.origin + '/mba/finance/');

    // Canonical link
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    let createdCanonical = false;
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
      createdCanonical = true;
    }
    canonicalLink.setAttribute('href', window.location.origin + '/mba/finance/');

    const courseSchema = {
      "@context": "https://schema.org",
      "@type": "Course",
      "name": "Online MBA in Finance",
      "description": "2-Year UGC-entitled Online MBA in Finance covering financial management, investment analysis, corporate finance, risk management and FinTech across top accredited universities.",
      "provider": {
        "@type": "Organization",
        "name": "Marvell Education",
        "sameAs": "https://admissions.marvelleducation.com"
      },
      "educationalCredentialAwarded": "Master of Business Administration (Finance)",
      "timeRequired": "P2Y"
    };

    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Is an Online MBA in Finance valid for banking sector jobs in India?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. UGC-entitled Online MBA degrees from approved universities are recognised by banks, NBFCs and financial institutions for recruitment."
          }
        },
        {
          "@type": "Question",
          "name": "Do I need a commerce background to pursue MBA in Finance?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. The programme is open to graduates from any discipline; the curriculum builds financial fundamentals from the ground up."
          }
        },
        {
          "@type": "Question",
          "name": "What career roles can I expect after this MBA?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Common roles include Financial Analyst, Investment Banking Analyst, Corporate Finance Manager, Risk Manager and FP&A Manager."
          }
        }
      ]
    };

    const scriptTag = document.createElement('script');
    scriptTag.type = 'application/ld+json';
    scriptTag.text = JSON.stringify([courseSchema, faqSchema]);
    scriptTag.id = 'finance-mba-schema';
    document.head.appendChild(scriptTag);

    return () => {
      document.title = prevTitle;
      if (metaDesc && prevDesc) {
        metaDesc.setAttribute('content', prevDesc);
      }
      const existingScript = document.getElementById('finance-mba-schema');
      if (existingScript) {
        existingScript.remove();
      }
      if (createdCanonical && canonicalLink) {
        canonicalLink.remove();
      }
    };
  }, []);

  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (typeof window !== 'undefined' && window.innerWidth < 768) return;
      if (e.clientY <= 20 && !hasTriggeredExitIntent && !isOpen) {
        setHasTriggeredExitIntent(true);
        openModal({
          course_name: 'MBA in Finance',
          course_degree: 'Master of Business Administration',
          university: '20+ Partner Universities',
          university_code: 'MULTI-UNIV',
          form_trigger: 'finance_mba_exit_intent',
          page_url: window.location.href
        });
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [hasTriggeredExitIntent, isOpen, openModal]);

  const handleOpenLeadModal = (trigger: string, universityName?: string) => {
    openModal({
      course_name: 'MBA in Finance',
      course_degree: 'Master of Business Administration',
      university: universityName || '20+ Partner Universities',
      university_code: 'MULTI-UNIV',
      form_trigger: trigger,
      page_url: window.location.href
    });
  };

  const whatsappUrl = getWhatsAppURL('/mba/finance');

  return (
    <div className="bg-[#F6FBF9] min-h-screen text-[#333333] relative pb-20 md:pb-8">
      <MarketingHero 
        onOpenLeadModal={handleOpenLeadModal}
        title="Online MBA in Finance for"
        highlightText="Careers in Banking, Investment and Corporate Leadership"
        subtitle="Build expertise in financial management, investment analysis, corporate finance and risk management with an industry-focused Online MBA designed for finance and banking careers."
        specs={["2 Years", "100% Online", "UGC-Entitled", "Placement Assistance", "EMI Available*"]}
        highlightsTitle="Key Programme Highlights"
        highlightsSubtitle="Everything you need to build expertise in financial management, investment banking, and corporate leadership."
        highlights={[
          {
            title: "2-year UGC-entitled Online MBA",
            desc: "2-year UGC-entitled Online MBA with a dedicated Finance specialization track"
          },
          {
            title: "Financial Modelling & Banking",
            desc: "Curriculum covering financial modelling, investment banking, corporate finance and FinTech"
          },
          {
            title: "Live Classes + Recordings",
            desc: "Live interactive classes with recorded sessions for flexible revision"
          },
          {
            title: "Real-World Case Studies",
            desc: "Case studies drawn from real financial markets, banking and investment scenarios"
          },
          {
            title: "Capstone Investment Project",
            desc: "Capstone project focused on financial analysis or investment strategy"
          },
          {
            title: "Placement / Career Support",
            desc: "Placement assistance and career counselling throughout and after the programme. Resume building and interview preparation support. Access to recruiter and employer networks maintained by partner universities. Career guidance sessions to help you choose the right specialization and career path"
          },
          {
            title: "Flexible EMI Options",
            desc: "Flexible EMI and instalment options across partner universities"
          },
          {
            title: "20+ UGC Universities",
            desc: "Choice of 20+ UGC-entitled universities including Manipal University Jaipur, Amity University Online and LPU"
          }
        ]}
        whyChooseTitle="Why Choose an Online MBA in Finance?"
        whyChooseSubtitle="Finance is one of the most sought-after and high-paying professional specializations in the global economy."
        whyChoose={[
          {
            title: "Build Deep Financial Expertise",
            desc: "Gain command over financial statements, valuation, budgeting and capital structure decisions used across every industry."
          },
          {
            title: "Open Doors to Banking and Investment",
            desc: "Prepare for roles in investment banking, corporate finance, equity research and portfolio management."
          },
          {
            title: "Understand Risk and Compliance",
            desc: "Learn risk management, financial regulation and governance frameworks that are core to senior finance roles."
          },
          {
            title: "Get FinTech-Ready",
            desc: "Study emerging areas like digital payments, financial technology platforms and data-driven investment decision-making."
          },
          {
            title: "Build a Path to Leadership",
            desc: "Finance is one of the clearest routes to senior leadership roles such as CFO, Finance Director and VP Finance."
          },
          {
            title: "Industry-Aligned Curriculum",
            desc: "Stay ahead with an updated curriculum reflecting real-world financial requirements and corporate standards."
          }
        ]}
      />
      <MarketingCurriculumSection 
        onDownloadCurriculum={handleOpenLeadModal}
        careerTitle="Career Opportunities: What Can You Do After an Online MBA in Finance?"
        careerSubtitle="Graduates can access high-impact corporate finance, investment banking, asset management, and banking leadership paths across India and internationally."
        careerRoles={[
          { path: "Financial Analysis", role: "Financial Analyst", salary: "Rs. 6 - 14 LPA" },
          { path: "Investment Banking", role: "Investment Banking Analyst", salary: "Rs. 10 - 25 LPA" },
          { path: "Corporate Finance", role: "Corporate Finance Manager", salary: "Rs. 12 - 22 LPA" },
          { path: "Risk Management", role: "Risk Manager", salary: "Rs. 8 - 18 LPA" },
          { path: "Banking", role: "Relationship Manager / Credit Manager", salary: "Rs. 6 - 13 LPA" },
          { path: "Financial Planning", role: "Financial Planning & Analysis (FP&A) Manager", salary: "Rs. 9 - 18 LPA" },
          { path: "Consulting", role: "Financial Consultant", salary: "Rs. 8 - 16 LPA" },
          { path: "Leadership", role: "Finance Manager / Controller", salary: "Rs. 12 - 25 LPA" }
        ]}
        salaryDisclaimer="* Salary ranges are indicative, compiled from published industry salary benchmarking sources for MBA Finance graduates in India, and vary significantly by employer type (BFSI, corporate, consulting), city and experience."
        curriculumTitle="Comprehensive Semester-Wise Curriculum"
        curriculumSubtitle="Semester-wise structure designed by industry experts (indicative; may vary slightly by university)."
        semesterData={[
          {
            sem: 1,
            title: "Semester 1: Foundation of Management & Business",
            subjects: [
              "Principles of Management",
              "Managerial Economics",
              "Accounting for Managers",
              "Business Communication",
              "Organisational Behaviour",
              "Financial Management I"
            ]
          },
          {
            sem: 2,
            title: "Semester 2: Advanced Core & Research Methods",
            subjects: [
              "Financial Management II",
              "Corporate Finance",
              "Cost & Management Accounting",
              "Business Research Methods",
              "Marketing Management",
              "Human Resource Management"
            ]
          },
          {
            sem: 3,
            title: "Semester 3 (Specialization): Investment & Markets",
            isSpecialization: true,
            subjects: [
              "Investment Analysis & Portfolio Management",
              "Financial Markets & Institutions",
              "Risk Management",
              "Financial Modelling",
              "International Finance",
              "Strategic Management"
            ]
          },
          {
            sem: 4,
            title: "Semester 4 (Specialization): Banking, FinTech & Capstone",
            isSpecialization: true,
            subjects: [
              "Banking & Financial Services",
              "FinTech & Digital Finance",
              "Mergers & Acquisitions",
              "Finance Capstone Project",
              "Elective I (Applied Finance)",
              "Elective II (Corporate Valuation)"
            ]
          }
        ]}
        downloadTitle="Download Curriculum by University"
        downloadSubtitle="Compare the Online MBA in Finance across our partner universities and download the detailed, semester-wise curriculum PDF for each. Every card below is a self-contained lead-capture unit for the page."
      />
      <MarketingFacultyTestimonials />
      <MarketingComparisonFaq />

      {/* Mobile Sticky CTA Footer */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-2.5 z-40 flex items-center gap-2 shadow-[0_-4px_16px_rgba(0,0,0,0.08)]">
        <button
          onClick={() => handleOpenLeadModal('mobile_sticky_get_details')}
          className="flex-1 bg-[#0F766E] hover:bg-[#115E59] text-white py-2.5 px-2 rounded-lg font-bold text-xs flex items-center justify-center gap-1 shadow-sm"
        >
          <span>Get Details</span>
          <ArrowRight size={14} />
        </button>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 bg-[#25D366] text-white py-2.5 px-2 rounded-lg font-bold text-xs text-center flex items-center justify-center gap-1 shadow-sm"
        >
          <MessageSquare size={14} /> WhatsApp
        </a>

        <a
          href="tel:+919986893013"
          className="bg-gray-800 text-white py-2.5 px-3 rounded-lg font-bold text-xs text-center flex items-center justify-center gap-1 shadow-sm"
        >
          <Phone size={14} /> Call
        </a>
      </div>
    </div>
  );
}
