import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useModal } from '../context/ModalContext';
import { MarketingHero } from '../components/mba-marketing/MarketingHero';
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
  Building,
  Layers,
  Clock,
  Laptop,
  Compass,
  CheckCircle2,
  DollarSign,
  TrendingUp,
  Sparkles,
  HelpCircle,
  UserCheck
} from 'lucide-react';
import { IMAGES, HIRING_PARTNERS, MCA_HIRING_PARTNERS } from '../data/images';

export function BbaSmuPage() {
  const { openModal, isOpen } = useModal();
  const [hasTriggeredExitIntent, setHasTriggeredExitIntent] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeSem, setActiveSem] = useState<number>(1);
  const [selectedSpec, setSelectedSpec] = useState<number>(0);

  // Final CTA Form State (5 Lead Form Fields)
  const [finalForm, setFinalForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    highestQualification: '10+2 / Intermediate',
    specialization: 'Business Analytics & FinTech'
  });
  const [finalSubmitting, setFinalSubmitting] = useState(false);
  const [finalSuccess, setFinalSuccess] = useState(false);
  const [finalError, setFinalError] = useState('');

  // SEO Title & Description, Canonical URL, OpenGraph, Keywords + JSON-LD Schema
  useEffect(() => {
    const prevTitle = document.title;
    const metaTitle = "Online Bachelor of Business Administration (BBA) from Sikkim Manipal University | Marvell";
    document.title = metaTitle;

    const newDesc = "Explore the UGC-entitled Online Bachelor of Business Administration (BBA) from Sikkim Manipal University. Check fees, eligibility and specializations. Free counselling from Marvell Education.";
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

    const keywordsContent = "sikkim manipal university online bba, smu online bba, sikkim manipal online bba, sikkim manipal university online bba fees, smu online bba fees, online bachelor of business administration sikkim manipal university, sikkim manipal university bachelor of business administration online";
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
      canonicalLink.setAttribute('href', 'https://marvelleducation.com/sikkim-manipal-university/online-bachelor-of-business-administration/');
    } else {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      canonicalLink.setAttribute('href', 'https://marvelleducation.com/sikkim-manipal-university/online-bachelor-of-business-administration/');
      document.head.appendChild(canonicalLink);
    }

    const courseSchema = {
      "@context": "https://schema.org",
      "@type": "Course",
      "name": "Online Bachelor of Business Administration (BBA) from Sikkim Manipal University",
      "description": "Explore the UGC-entitled Online Bachelor of Business Administration (BBA) from Sikkim Manipal University. Check fees, eligibility and specializations. Free counselling from Marvell Education.",
      "keywords": keywordsContent,
      "provider": {
        "@type": "CollegeOrUniversity",
        "name": "Sikkim Manipal University",
        "sameAs": "https://smu.edu.in"
      },
      "educationalCredentialAwarded": "Bachelor of Business Administration (BBA)",
      "timeRequired": "P3Y",
      "offers": {
        "@type": "Offer",
        "category": "Tuition",
        "price": "90000",
        "priceCurrency": "INR",
        "description": "Rs. 15,000 per semester across 6 semesters with flexible EMI from Rs. 2,500/month or Rs. 81,000 with 10% one-time payment discount."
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
    scriptCourse.id = 'course-schema-smu-bba';
    scriptCourse.text = JSON.stringify(courseSchema);
    document.head.appendChild(scriptCourse);

    const scriptFaq = document.createElement('script');
    scriptFaq.type = 'application/ld+json';
    scriptFaq.id = 'faq-schema-smu-bba';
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
          course_name: 'Online BBA',
          course_degree: 'Bachelor of Business Administration',
          university: 'Sikkim Manipal University',
          university_code: 'SMU',
          form_trigger: 'smu_bba_exit_intent',
          page_url: window.location.href,
          title: "Still exploring Online BBA options?",
          subtitle: "Get a free breakdown of SMU fees (Rs. 15,000/sem), eligibility, and specializations.",
          submitButtonText: "Get BBA Details"
        });
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [hasTriggeredExitIntent, isOpen, openModal]);

  const handleOpenLeadModal = (trigger: string, title?: string, subtitle?: string, submitButtonText?: string) => {
    openModal({
      course_name: 'Online BBA',
      course_degree: 'Bachelor of Business Administration',
      university: 'Sikkim Manipal University',
      university_code: 'SMU',
      form_trigger: trigger,
      page_url: window.location.href,
      title: title || 'Get Sikkim Manipal University Online BBA Details',
      subtitle: subtitle || 'Our admission counsellor will confirm UGC-DEB approval, current SMU fees and eligibility for you.',
      submitButtonText: submitButtonText || 'Get Programme Details'
    });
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

    try {
      const res = await captureLead({
        fullName: finalForm.fullName,
        phone: finalForm.phone,
        email: finalForm.email,
        qualification: finalForm.highestQualification,
        specialization: finalForm.specialization,
        courseName: 'Online BBA',
        courseDegree: 'Bachelor of Business Administration',
        university: 'Sikkim Manipal University',
        universityCode: 'SMU',
        formTrigger: 'smu_bba_final_form',
        pageUrl: window.location.href,
        otpVerified: 'No'
      });
      if (res.success) {
        setFinalSuccess(true);
        trackConversion('form_submit', {
          form_trigger: 'smu_bba_final_form',
          university: 'Sikkim Manipal University',
          course: 'Online BBA',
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

  const whatsappUrl = getWhatsAppURL('Hi, I want to know more about the Online BBA from Sikkim Manipal University.');

  // Recruiter list for Section 13 marquee
  const recruiterPartners = [
    { name: "Accenture", logo: "https://upload.wikimedia.org/wikipedia/commons/c/cd/Accenture.svg" },
    { name: "TCS", logo: "https://upload.wikimedia.org/wikipedia/commons/b/b1/Tata_Consultancy_Services_Logo.svg" },
    { name: "Infosys", logo: "https://upload.wikimedia.org/wikipedia/commons/9/95/Infosys_logo.svg" },
    { name: "Wipro", logo: "https://upload.wikimedia.org/wikipedia/commons/a/a0/Wipro_Logo_Generic.svg" },
    { name: "HDFC Bank", logo: "https://upload.wikimedia.org/wikipedia/commons/2/28/HDFC_Bank_Logo.svg" },
    { name: "Amazon", logo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" },
    { name: "Deloitte", logo: "https://upload.wikimedia.org/wikipedia/commons/5/56/Deloitte.svg" },
    { name: "Cognizant", logo: "https://upload.wikimedia.org/wikipedia/commons/4/43/Cognizant_logo_2022.svg" }
  ];
  const marqueeRecruiters = [...recruiterPartners, ...recruiterPartners, ...recruiterPartners];

  const specializationsList = [
    {
      title: "Business Analytics & FinTech",
      tagline: "Data-Driven Financial Strategy",
      desc: "Learn to leverage business intelligence, financial technology applications, predictive models, spreadsheet analysis, and algorithmic decision tools for modern commerce.",
      careerPath: "Financial Analyst, Business Analyst, FinTech Operations Specialist",
      courses: ["Business Analytics Basics", "FinTech Essentials", "Spreadsheet Modeling", "Financial Data Analysis"]
    },
    {
      title: "Operations & Supply Chain Management",
      tagline: "Logistics & Global Fulfillment",
      desc: "Master lean management, global logistics systems, inventory optimization, procurement protocols, vendor relations, and cross-border distribution frameworks.",
      careerPath: "Supply Chain Coordinator, Operations Executive, Procurement Associate",
      courses: ["Supply Chain Logistics", "Inventory Planning", "Quality Systems", "Procurement Management"]
    },
    {
      title: "Banking & Insurance",
      tagline: "Commercial Risk & Wealth Principles",
      desc: "Understand retail and commercial banking structures, credit management, life and general underwriting, risk mitigation strategies, and statutory compliance.",
      careerPath: "Banking Operations Officer, Credit Analyst, Relationship Manager",
      courses: ["Retail Banking Operations", "Credit & Risk Analysis", "Insurance Principles", "Wealth Planning"]
    },
    {
      title: "Entrepreneurship & Family Business",
      tagline: "Venture Creation & Scalable Models",
      desc: "Develop foundational skills in identifying business opportunities, lean bootstrapping, venture capital pitches, unit economics, and next-generation family firm leadership.",
      careerPath: "Startup Founder, Business Development Manager, Family Enterprise Head",
      courses: ["Venture Ideation & Models", "Seed Capital & Pitching", "SME Operations", "Growth Marketing"]
    }
  ];

  const careerRolesData = [
    { role: "Business Development Executive (BDE)", path: "Corporate Sales & Alliances", salary: "Rs. 3.5 - 5.0 LPA" },
    { role: "Marketing & Digital Marketing Executive", path: "Brand, Social & Growth Media", salary: "Rs. 3.5 - 5.0 LPA" },
    { role: "Financial Analyst / Trainee", path: "Corporate Finance & Budgeting", salary: "Rs. 4.0 - 6.0 LPA" },
    { role: "Human Resources Executive", path: "Talent Acquisition & People Ops", salary: "Rs. 3.5 - 5.0 LPA" },
    { role: "Operations / Supply Chain Coordinator", path: "Logistics, Vendor & Dispatch", salary: "Rs. 3.5 - 5.0 LPA" }
  ];

  const curriculumData = [
    {
      sem: 1,
      year: "Year 1",
      title: "Semester 1: Management Foundations",
      subjects: [
        "Principles of Management",
        "Business Communication",
        "Managerial Economics",
        "Financial Accounting",
        "Computer Applications in Business"
      ]
    },
    {
      sem: 2,
      year: "Year 1",
      title: "Semester 2: Quantitative Tools & Core Functions",
      subjects: [
        "Organisational Behaviour",
        "Business Statistics",
        "Marketing Management",
        "Business Law & Regulatory Frameworks",
        "Environmental Studies"
      ]
    },
    {
      sem: 3,
      year: "Year 2",
      title: "Semester 3: Financial Management & First Elective",
      subjects: [
        "Financial Management",
        "Human Resource Management",
        "Business Ethics & Corporate Governance",
        "Management Information Systems (MIS)",
        "Specialization Elective 1"
      ]
    },
    {
      sem: 4,
      year: "Year 2",
      title: "Semester 4: Operational Strategy & Research",
      subjects: [
        "Cost & Management Accounting",
        "Production & Operations Management",
        "Research Methodology",
        "Specialization Elective 2",
        "Specialization Elective 3"
      ]
    },
    {
      sem: 5,
      year: "Year 3",
      title: "Semester 5: Global Enterprise & Strategy",
      subjects: [
        "Strategic Management",
        "Entrepreneurship Development",
        "International Business Management",
        "Specialization Elective 4",
        "Specialization Elective 5"
      ]
    },
    {
      sem: 6,
      year: "Year 3",
      title: "Semester 6: Capstone Project & Applied Industry Domain",
      subjects: [
        "Business Analytics & Data-Driven Decision Making",
        "Specialization Elective 6",
        "Industry Capstone Project Work",
        "Comprehensive Project Defense & Viva Voce"
      ]
    }
  ];

  const facultyData = [
    {
      name: "Dr. Madan Chettri",
      designation: "Associate Professor, Department of Management Studies",
      experience: "18+ Years Experience",
      expertise: "Strategic Management, Marketing Systems & Consumer Behaviour",
      bio: "Senior academician and researcher with extensive corporate consultancy experience across FMCG, retail, and digital market expansion."
    },
    {
      name: "Dr. Anupam Kumar Pandey",
      designation: "Assistant Professor, Finance & Quantitative Analytics",
      experience: "12+ Years Experience",
      expertise: "FinTech, Financial Modeling & Managerial Economics",
      bio: "Specializes in data-backed financial decisions, corporate financial restructuring, and spreadsheet analytics for emerging business models."
    },
    {
      name: "Dr. Urgen Mangar",
      designation: "Assistant Professor, Operations & Supply Chain",
      experience: "10+ Years Experience",
      expertise: "Lean Operations, Global Logistics & Project Management",
      bio: "Focuses on supply chain resilience, lean management principles, and modern ERP implementations for manufacturing and service sectors."
    }
  ];

  const faqsData = [
    {
      q: "Is the Sikkim Manipal University bachelor of business administration online degree UGC-entitled and valid for jobs?",
      a: "Yes. Sikkim Manipal University (SMU) is recognized by the UGC under the UGC (Open and Distance Learning Programmes and Online Programmes) Regulations and holds NAAC A+ accreditation. As per UGC regulations, an online bachelor of business administration awarded by recognized Indian universities is treated at par with degrees earned on campus for employment in corporate and government sectors (including UPSC, SSC, and Banking) as well as for higher postgraduate studies (such as a regular or online MBA/MCA)."
    },
    {
      q: "What is the fee structure for the online bachelor of business administration Sikkim Manipal University (smu online bba fees)?",
      a: "The total fee for Sikkim Manipal University online BBA is Rs. 90,000, payable at Rs. 15,000 per semester across 6 semesters. Students opting for a one-time lump-sum payment receive an upfront 10% concession, paying Rs. 81,000. Flexible no-cost EMI options are also available starting from Rs. 2,500 per month."
    },
    {
      q: "What is the eligibility criteria for the SMU online BBA admission?",
      a: "Candidates must have passed 10+2 (Higher Secondary) or its equivalent in any stream (Commerce, Science, or Arts) from a recognized Central or State Board. Alternatively, candidates holding a 3-year Polytechnic Diploma (10+3) recognized by AICTE or State Technical Boards are eligible. No entrance exam like CUET or IPMAT is required; admission is purely merit-based."
    },
    {
      q: "How does Sikkim Manipal University online BBA differ from Southern Methodist University (SMU USA)?",
      a: "Sikkim Manipal University (SMU) is an Indian university established in 1995 in Gangtok, Sikkim, in partnership with the Manipal Group, offering UGC-entitled Indian undergraduate degrees for Rs. 90,000 total. It is completely independent of Southern Methodist University (SMU / Cox School of Business in Dallas, Texas, United States). This page exclusively provides guidance for Sikkim Manipal University, India."
    },
    {
      q: "How are classes and semester exams conducted for SMU online BBA?",
      a: "The programme is delivered 100% online through SMU's modern Learning Management System (LMS). Learners access live interactive lectures, high-definition recorded sessions, digital course notes, and e-library resources. Semester examinations are conducted 100% online using secure AI-assisted proctoring, allowing you to take exams safely from home."
    },
    {
      q: "Can I pursue an Online MBA or Master's degree after completing this BBA?",
      a: "Yes. The UGC-entitled Online BBA from Sikkim Manipal University fulfills the 3-year undergraduate degree requirement for master's programs across India and internationally. Graduates can proceed directly to an Online MBA (from SMU, MUJ, or Amity) or sit for CAT, XAT, MAT, and CMAT."
    },
    {
      q: "Are scholarships available for Sikkim Manipal University online BBA students?",
      a: "Yes. SMU provides a 30% tuition fee scholarship for students residing in Sikkim and North-Eastern states. Additionally, a 20% concession is offered to defence personnel, differently-abled (Divyang) learners, and SMU alumni."
    },
    {
      q: "What specializations are available in the SMU online BBA curriculum?",
      a: "SMU offers specialized elective tracks in high-demand business functions: (1) Business Analytics & FinTech, (2) Operations & Supply Chain Management, (3) Banking & Insurance, and (4) Entrepreneurship & Family Business."
    },
    {
      q: "Does Sikkim Manipal University provide placement assistance for online BBA graduates?",
      a: "Yes. SMU offers structured career assistance including AI resume enhancement, mock interviews, communication workshops, and access to virtual placement drives and the 1,50,000+ Manipal alumni network."
    },
    {
      q: "How do I apply for the Sikkim Manipal University bachelor of business administration online?",
      a: "You can apply 100% digitally through Marvell Education's free counselling desk. Our counsellor verifies your 10+2 marksheets, assists with generating your mandatory UGC DEB-ID on deb.ugc.ac.in, helps select your elective track, and guides your university fee payment."
    }
  ];

  return (
    <div className="bg-[#FAFAFA] min-h-screen text-[#333333] relative pb-20 md:pb-8">
      {/* 1. Hero Section, 2. Trust Bar & 3. Key Highlights */}
      <MarketingHero 
        onOpenLeadModal={(trigger) => handleOpenLeadModal(trigger || 'smu_bba_hero_cta')}
        title="Online Bachelor of Business Administration (BBA) from"
        highlightText="Sikkim Manipal University"
        subtitle="Earn a UGC-entitled Online Bachelor of Business Administration (BBA) from Sikkim Manipal University (SMU), a NAAC A+ accredited Manipal Group university, for about Rs. 90,000 in total with specializations in business analytics and FinTech, operations and banking."
        specs={[
          "3 Years",
          "100% Online",
          "UGC-Entitled",
          "NAAC A+",
          "Rs. 15,000 / Sem",
          "EMI from Rs. 2,500/Mo"
        ]}
        partnerLogos={[
          {
            name: "Sikkim Manipal University",
            logo: IMAGES.smuLogo,
            id: "smu_bba",
            title: "Sikkim Manipal University (NAAC A+ • Manipal Group Estd. 1995)"
          }
        ]}
        partnersSubtitle="Sikkim Manipal University at a Glance: NAAC A+ accredited, established 1995, per Online Manipal • UGC-entitled online degree equivalent to a campus degree • Scholarships for defence personnel, differently-abled learners, SMU alumni and Sikkim & North-East students • Merit-based admission without an entrance test requirement"
        highlightsTitle="Key Highlights of SMU Online BBA"
        highlightsSubtitle="Affordable, flexible, and career-oriented business administration education backed by Manipal excellence."
        highlights={[
          { title: '3-Year UGC-Entitled Degree', desc: '6-semester recognized online degree valid across corporate, civil service, and government exams.' },
          { title: 'Only Rs. 90,000 Total Fee', desc: 'Pay Rs. 15,000 per semester or save 10% with Rs. 81,000 full one-time payment.' },
          { title: 'Lowest Fee in Manipal Network', desc: 'One of the most budget-friendly and accessible BBA degrees in the prestigious Manipal ecosystem.' },
          { title: 'EMI from Rs. 2,500/Month', desc: 'Easy no-cost installment plans to spread tuition comfortably across each semester.' },
          { title: 'Career-Focused Electives', desc: 'High-demand tracks in Business Analytics & FinTech, Operations, Banking, and Entrepreneurship.' },
          { title: '100% Digital & Proctored', desc: 'Live lectures, recorded videos, assignments, and secure online proctored exams from your home.' },
          { title: 'Placement Assistance', desc: 'Skill assessments, AI mock interviews, resume critiques, and virtual hiring drives.' },
          { title: '1,50,000+ Manipal Alumni', desc: 'Connect with a vast network of leaders across top multinational firms and startup hubs.' }
        ]}
        whyChooseTitle="Why Choose Sikkim Manipal University for Your BBA?"
        whyChooseSubtitle="Key advantages that make SMU Online BBA the smartest undergraduate decision."
        whyChoose={[
          {
            title: "Lowest Total Fee (Rs. 90,000 Total)",
            desc: "At Rs. 15,000 per semester, SMU offers quality Manipal-pedigree education at a fraction of the cost of campus programs."
          },
          {
            title: "Prestigious Manipal Group Pedigree",
            desc: "Benefit from the 70-year educational heritage of Manipal Group and access to an active 1,50,000+ alumni network."
          },
          {
            title: "Three Decades of Distance Excellence",
            desc: "SMU has pioneered distance and remote education since 1995, featuring a refined digital LMS and robust student support."
          },
          {
            title: "Generous Regional & Merit Scholarships",
            desc: "30% scholarship for Sikkim and North-East residents, and 20% concession for alumni, defence, and divyang candidates."
          }
        ]}
        formTitle="Enquire for SMU Online BBA"
        formSubtitle="Instant counselling & fee structure confirmation"
        formButtonText="Get BBA Details & Fee Structure"
        heroMicrocopy="Our counsellor will confirm UGC-DEB approval, current SMU fees and eligibility for you."
      />

      {/* 4. Validity Section */}
      <section className="py-16 bg-white border-y border-gray-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-indigo-50 to-orange-50/50 border border-indigo-100/80 rounded-3xl p-8 sm:p-12 shadow-xs">
            <div className="inline-block bg-[#F26522]/10 text-[#F26522] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2">
              Govt. &amp; Industry Recognition
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-4">
              Is the Sikkim Manipal University Bachelor of Business Administration Online Valid?
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Yes, absolutely. Sikkim Manipal University (SMU) is recognized by the University Grants Commission (UGC) under UGC (Open and Distance Learning Programmes and Online Programmes) Regulations and holds NAAC A+ accreditation. As per UGC guidelines, online degrees from recognized universities hold equal academic standing to on-campus degrees. You can verify SMU's current UGC-DEB entitlement on the official portal (<a href="https://deb.ugc.ac.in" target="_blank" rel="noopener noreferrer" className="text-[#F26522] underline font-semibold">deb.ugc.ac.in</a>).
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <h4 className="font-bold text-gray-900 mb-2 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" /> Corporate Careers
                </h4>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Fully accepted by Indian and multinational corporations across IT, banking, FMCG, logistics, and retail.
                </p>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <h4 className="font-bold text-gray-900 mb-2 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" /> Higher Studies (MBA)
                </h4>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Valid for admissions into MBA, MCA, and postgraduate programs at top Indian and global universities.
                </p>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <h4 className="font-bold text-gray-900 mb-2 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" /> Government &amp; PSU Exams
                </h4>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Eligible for UPSC Civil Services, SSC CGL, IBPS Bank PO, state PSCs, and defence commission exams.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Entity Disambiguation, Routing & Comparison Advisory (Appendix A Note 8) */}
      <section className="py-8 bg-amber-50/70 border-b border-amber-200/80">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-amber-200 rounded-3xl p-6 sm:p-8 shadow-xs flex flex-col md:flex-row items-start gap-5">
            <div className="p-3.5 bg-amber-100 text-amber-800 rounded-2xl shrink-0">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <h3 className="text-base sm:text-lg font-bold text-gray-900">
                  Entity Clarity &amp; Negative Keyword Routing Advisory
                </h3>
                <span className="text-[11px] font-bold bg-amber-100 text-amber-800 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                  SMU India vs. SMU USA
                </span>
              </div>
              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed mb-4">
                <strong>Sikkim Manipal University (SMU), Gangtok, Sikkim, India:</strong> This programme is offered by Sikkim Manipal University, established in 1995 as a public-private partnership between the Government of Sikkim and the Manipal Group (NAAC A+ accredited, UGC-DEB entitled). It is strictly <em>not</em> affiliated with Southern Methodist University (SMU / Cox School of Business located in Dallas, Texas, USA). In Google Ads and digital marketing delivery, negative keywords (including <code>cox</code>, <code>texas</code>, and <code>dallas</code>) should be maintained to prevent search confusion.
              </p>
              <div className="text-xs text-gray-700 bg-amber-50/90 rounded-2xl p-4 border border-amber-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="leading-relaxed">
                  <strong>Fee Intent &amp; Comparative Benchmarking:</strong> With branded demand in India (~120 monthly searches) heavily focused on fee queries (<code>smu online bba fees</code>: 200/mo intent), SMU offers the lowest fee among top online BBA programmes at <strong>Rs. 15,000 per semester</strong> (Rs. 90,000 total). This landing page serves direct fee benchmarking, eligibility checks, and counsellor referrals.
                </div>
                <button
                  onClick={() => handleOpenLeadModal('smu_bba_disambiguation_cta', 'Get SMU BBA Fee & Comparison Sheet', 'Compare SMU BBA fees and curriculum side-by-side with other universities.')}
                  className="shrink-0 bg-[#0C2340] hover:bg-[#1a3860] text-white font-bold px-4 py-2 rounded-xl text-xs transition-colors self-start sm:self-auto cursor-pointer"
                >
                  Compare Fees →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Specializations */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-block bg-[#F26522]/10 text-[#F26522] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2">
              Industry-Aligned Electives
            </div>
            <h2 className="text-3xl font-extrabold text-gray-900">
              SMU Online BBA Specializations &amp; Elective Tracks
            </h2>
            <div className="w-16 h-1 bg-[#F26522] mx-auto rounded-full my-3"></div>
            <p className="text-gray-600">
              Customize your degree with high-growth business domains designed for tomorrow’s enterprise requirements.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {specializationsList.map((spec, idx) => (
              <div 
                key={idx}
                className="bg-gray-50 border border-gray-200 rounded-3xl p-8 hover:border-[#F26522] hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#0C2340] text-white">
                      Track 0{idx + 1}
                    </span>
                    <span className="text-xs font-semibold text-[#F26522]">
                      {spec.tagline}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{spec.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed mb-6">
                    {spec.desc}
                  </p>
                  
                  <div className="mb-6">
                    <h5 className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Key Modules Included:</h5>
                    <div className="grid grid-cols-2 gap-2">
                      {spec.courses.map((course, cIdx) => (
                        <div key={cIdx} className="bg-white px-3 py-2 rounded-xl text-xs text-gray-700 border border-gray-200/80 flex items-center gap-1.5 font-medium">
                          <CheckCircle2 size={13} className="text-[#F26522] shrink-0" />
                          <span className="truncate">{course}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-200">
                  <p className="text-xs text-gray-500 mb-3">
                    <strong className="text-gray-800">Target Roles:</strong> {spec.careerPath}
                  </p>
                  <button
                    onClick={() => handleOpenLeadModal('smu_bba_spec_cta', `Enquire for ${spec.title}`, 'Receive detailed syllabus and placement scope for this track.')}
                    className="w-full bg-white hover:bg-[#F26522] hover:text-white text-[#0C2340] font-bold py-2.5 px-4 rounded-xl border border-gray-300 hover:border-[#F26522] text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Check Elective Syllabus &amp; Eligibility</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Career Opportunities */}
      <section className="py-16 bg-gray-50 border-y border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-block bg-[#F26522]/10 text-[#F26522] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2">
              Career Trajectory
            </div>
            <h2 className="text-3xl font-extrabold text-gray-900">
              Career Opportunities After Sikkim Manipal Online BBA
            </h2>
            <div className="w-16 h-1 bg-[#F26522] mx-auto rounded-full my-3"></div>
            <p className="text-gray-600">
              Accelerate your professional journey across high-growth corporate paths and commercial leadership functions.
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-sm border border-gray-200 overflow-hidden mb-8">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-100/80 text-gray-700 text-xs font-bold uppercase tracking-wider">
                    <th className="p-4 sm:p-5">Job Profile / Designation</th>
                    <th className="p-4 sm:p-5">Functional Department</th>
                    <th className="p-4 sm:p-5">Indicative Starting CTC</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 text-sm">
                  {careerRolesData.map((row, idx) => (
                    <tr key={idx} className="hover:bg-gray-50/80 transition-colors">
                      <td className="p-4 sm:p-5 font-bold text-gray-900">{row.role}</td>
                      <td className="p-4 sm:p-5 text-gray-600">{row.path}</td>
                      <td className="p-4 sm:p-5 text-[#F26522] font-extrabold">{row.salary}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="p-4 bg-gray-50 border-t border-gray-200 text-xs text-gray-500 italic text-center">
              * Indicative fresher salaries compiled from published Indian salary benchmarking reports for BBA graduates. Compensation varies depending on candidate aptitude, technical skills, employer tier, and location.
            </div>
          </div>

          <div className="text-center">
            <button
              onClick={() => handleOpenLeadModal('smu_bba_career_cta', 'Get Career & Placement Guide', 'Connect with our counsellor to explore role suitability and company placement reports.')}
              className="bg-[#0C2340] hover:bg-[#1a3860] text-white font-bold px-8 py-3.5 rounded-xl shadow-md text-sm transition-all inline-flex items-center gap-2 cursor-pointer"
            >
              <span>Download Career &amp; Placement Report</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* 8. Curriculum */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-block bg-[#F26522]/10 text-[#F26522] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2">
              Semester-Wise Syllabus
            </div>
            <h2 className="text-3xl font-extrabold text-gray-900">
              Curriculum: Sikkim Manipal University Bachelor of Business Administration Online
            </h2>
            <div className="w-16 h-1 bg-[#F26522] mx-auto rounded-full my-3"></div>
            <p className="text-gray-600">
              A comprehensive 6-semester framework blending core business principles, quantitative analytics, and elective mastery.
            </p>
          </div>

          {/* Semester Selector Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {curriculumData.map((sem) => (
              <button
                key={sem.sem}
                onClick={() => setActiveSem(sem.sem)}
                className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  activeSem === sem.sem
                    ? 'bg-[#F26522] text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Semester {sem.sem}
              </button>
            ))}
          </div>

          {/* Active Semester Card */}
          {(() => {
            const currentSem = curriculumData.find(s => s.sem === activeSem) || curriculumData[0];
            return (
              <div className="bg-gray-50 border border-gray-200 rounded-3xl p-6 sm:p-10 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-gray-200">
                  <div>
                    <span className="text-xs font-bold text-[#F26522] uppercase tracking-wider block">
                      {currentSem.year} • 6-Month Duration
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mt-1">
                      {currentSem.title}
                    </h3>
                  </div>
                  <button
                    onClick={() => handleOpenLeadModal('smu_bba_curriculum_pdf', 'Download Detailed SMU BBA Syllabus PDF', 'Get course codes, credits, and reference materials.')}
                    className="inline-flex items-center gap-2 text-xs font-bold text-gray-700 hover:text-[#F26522] bg-white border border-gray-300 px-4 py-2 rounded-xl transition-colors cursor-pointer"
                  >
                    <Download size={14} /> Download PDF
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {currentSem.subjects.map((sub, i) => (
                    <div 
                      key={i} 
                      className="bg-white p-4 rounded-2xl border border-gray-200/80 shadow-2xs flex items-center gap-3"
                    >
                      <div className="w-8 h-8 rounded-xl bg-orange-50 text-[#F26522] font-bold text-xs flex items-center justify-center shrink-0">
                        0{i + 1}
                      </div>
                      <span className="text-sm font-semibold text-gray-800">{sub}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })()}
        </div>
      </section>

      {/* 9. Faculty */}
      <section className="py-16 bg-gray-50 border-t border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-block bg-[#F26522]/10 text-[#F26522] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2">
              Academic Excellence
            </div>
            <h2 className="text-3xl font-extrabold text-gray-900">
              Learn From Distinguished SMU Faculty
            </h2>
            <div className="w-16 h-1 bg-[#F26522] mx-auto rounded-full my-3"></div>
            <p className="text-gray-600">
              Experienced professors and corporate mentors committed to practical learning and business mentorship.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {facultyData.map((prof, idx) => (
              <div 
                key={idx}
                className="bg-white p-8 rounded-3xl border border-gray-200 shadow-xs flex flex-col justify-between hover:shadow-md transition-shadow"
              >
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#0C2340] to-indigo-900 text-white font-bold text-lg flex items-center justify-center mb-6 shadow-sm">
                    {prof.name.split(' ')[1]?.charAt(0) || prof.name.charAt(0)}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{prof.name}</h3>
                  <p className="text-xs font-semibold text-[#F26522] mb-3">{prof.designation}</p>
                  <div className="inline-block bg-gray-100 text-gray-700 text-[11px] font-bold px-2.5 py-1 rounded-lg mb-4">
                    {prof.experience}
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed mb-4">
                    {prof.bio}
                  </p>
                </div>
                <div className="pt-4 border-t border-gray-100 text-[11px] text-gray-500">
                  <strong className="text-gray-700">Specialization:</strong> {prof.expertise}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Admission and Eligibility */}
      <section className="py-16 bg-white border-t border-gray-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-block bg-[#F26522]/10 text-[#F26522] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2">
              Straightforward Enrolment
            </div>
            <h2 className="text-3xl font-extrabold text-gray-900">
              SMU Online BBA Admission &amp; Eligibility
            </h2>
            <div className="w-16 h-1 bg-[#F26522] mx-auto rounded-full my-3"></div>
            <p className="text-gray-600">
              100% digital admission process with zero entrance test requirements.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="bg-gray-50 p-8 rounded-3xl border border-gray-200 shadow-xs">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-[#F26522]" /> Academic Eligibility Criteria
              </h3>
              <ul className="space-y-3 text-sm text-gray-700">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>10+2 (Higher Secondary):</strong> Passed in any stream (Commerce, Science, or Arts) from a recognized Central or State Board (CBSE, ICSE, State Boards).</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Or 3-Year Polytechnic Diploma (10+3):</strong> Recognized by AICTE or State Board of Technical Education.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>No Entrance Exam:</strong> Admission is purely merit-based on previous qualifying marks.</span>
                </li>
              </ul>
            </div>

            <div className="bg-gray-50 p-8 rounded-3xl border border-gray-200 shadow-xs">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5 text-[#F26522]" /> Mandatory Documents Required
              </h3>
              <ul className="space-y-2.5 text-sm text-gray-700">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#F26522]"></div>
                  <span>Class 10th Marksheet &amp; Passing Certificate (DOB proof)</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#F26522]"></div>
                  <span>Class 12th Marksheet &amp; Certificate (or Diploma Marksheets)</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#F26522]"></div>
                  <span>Government Photo ID Proof (Aadhaar Card / Voter ID / Passport)</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#F26522]"></div>
                  <span>Recent Passport-Size Photograph &amp; Signature</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#F26522]"></div>
                  <span>UGC DEB-ID generated via deb.ugc.ac.in (guided by counsellor)</span>
                </li>
              </ul>
            </div>
          </div>

          {/* 5-Step Admission Flow */}
          <div className="bg-white p-8 rounded-3xl border border-gray-200 shadow-xs">
            <h3 className="text-xl font-bold text-gray-900 mb-6 text-center">5-Step Digital Admission Process</h3>
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
              {[
                { step: '01', title: 'Free Counselling', desc: 'Verify eligibility, scholarships and fee plan with Marvell Education counsellor' },
                { step: '02', title: 'Application Form', desc: 'Complete the digital university form and upload self-attested documents' },
                { step: '03', title: 'DEB-ID & Verification', desc: 'University reviews your marksheets and confirms UGC-DEB student registration' },
                { step: '04', title: 'Fee Payment', desc: 'Pay Rs. 15,000 semester fee or choose zero-cost EMI from Rs. 2,500/month' },
                { step: '05', title: 'LMS Onboarding', desc: 'Receive your official student ID, LMS credentials, and orientation schedule' }
              ].map((s, idx) => (
                <div key={idx} className="bg-gray-50 p-4 rounded-2xl border border-gray-100 text-center flex flex-col justify-between">
                  <div>
                    <div className="text-xs font-extrabold text-[#F26522] mb-1">Step {s.step}</div>
                    <h4 className="font-bold text-gray-900 text-sm mb-1">{s.title}</h4>
                  </div>
                  <p className="text-[11px] text-gray-500 leading-tight mt-2">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 11. Fees and EMI */}
      <section className="py-16 bg-gray-50 border-t border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-br from-[#0C2340] via-[#122B4A] to-[#1E3A8A] text-white p-8 sm:p-12 rounded-3xl shadow-xl">
            <span className="bg-[#F26522] text-white text-xs font-bold px-3.5 py-1.5 rounded-full uppercase tracking-wider">
              Most Cost-Effective BBA
            </span>
            <h2 className="text-3xl font-extrabold mt-4 mb-3">Online Bachelor of Business Administration Sikkim Manipal University Fees &amp; EMI Structure</h2>
            <p className="text-gray-300 text-base max-w-2xl mx-auto mb-8">
              At only <strong className="text-white">Rs. 15,000 per semester</strong> (Rs. 90,000 total across 3 years), SMU offers the most accessible BBA degree in the Manipal Group.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8 text-left">
              <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20">
                <span className="text-xs text-gray-300 uppercase font-semibold">Semester Plan</span>
                <div className="text-2xl font-extrabold text-white mt-1">₹15,000</div>
                <p className="text-xs text-gray-300 mt-2">Pay per semester across 6 terms. Total Rs. 90,000.</p>
              </div>

              <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-[#F26522]/50 relative">
                <div className="absolute -top-3 right-4 bg-[#F26522] text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                  Save 10%
                </div>
                <span className="text-xs text-gray-300 uppercase font-semibold">One-Time Full Pay</span>
                <div className="text-2xl font-extrabold text-white mt-1">₹81,000</div>
                <p className="text-xs text-gray-300 mt-2">Upfront lump-sum payment saves Rs. 9,000 instantly.</p>
              </div>

              <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20">
                <span className="text-xs text-gray-300 uppercase font-semibold">No-Cost EMI</span>
                <div className="text-2xl font-extrabold text-white mt-1">From ₹2,500<span className="text-xs font-normal">/mo</span></div>
                <p className="text-xs text-gray-300 mt-2">Flexible monthly financing with leading partner banks.</p>
              </div>
            </div>

            <div className="bg-white/10 rounded-2xl p-4 mb-8 text-xs text-gray-200 text-center max-w-xl mx-auto">
              ✨ <strong>Scholarship Note:</strong> 30% scholarship for Sikkim &amp; North-East students. 20% concession for defence personnel, differently-abled, and SMU alumni. Application fee: Rs. 500.
            </div>

            <div className="flex flex-wrap justify-center gap-4">
              <button
                onClick={() => handleOpenLeadModal('smu_bba_fees_cta', 'Check Semester Fee & EMI Terms', 'Instant counsellor confirmation of exact fee slabs and discount options.')}
                className="bg-[#F26522] hover:bg-[#d95318] text-white font-bold px-8 py-3.5 rounded-xl shadow-md transition-all text-sm cursor-pointer"
              >
                Check Semester Fee &amp; EMI Terms
              </button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-6 py-3.5 rounded-xl transition-all flex items-center gap-2 text-sm"
              >
                <MessageSquare className="w-4 h-4" /> Enquire via WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 12. Placement and Career Support */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block bg-[#F26522]/10 text-[#F26522] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2">
                Placement Cell
              </div>
              <h2 className="text-3xl font-extrabold text-gray-900 mb-4">Placement &amp; Career Support</h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                Sikkim Manipal University provides structured placement assistance to prepare undergraduate learners for recruitment cycles at leading Indian and multinational enterprises.
              </p>
              <ul className="space-y-3.5 text-sm text-gray-700">
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>AI Mock Interviews &amp; Resume Critiques:</strong> Personalized feedback to strengthen your resume and communication aptitude.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Virtual Hiring Drives &amp; Job Portal:</strong> Direct access to exclusive job postings and recruitment drives organized across the year.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Manipal Alumni Mentorship:</strong> Leverage an active 1,50,000+ member professional network for referrals and career insights.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Skill Assessment &amp; Soft Skills:</strong> Pre-placement training in business aptitude, group discussions, and email etiquette.</span>
                </li>
              </ul>
            </div>
            <div className="bg-gray-50 p-8 rounded-3xl border border-gray-200 shadow-sm text-center">
              <Briefcase className="w-12 h-12 text-[#F26522] mx-auto mb-3" />
              <h4 className="font-bold text-gray-900 text-lg">Industry-Ready Readiness</h4>
              <p className="text-xs text-gray-600 mt-2 mb-6">
                Equipping BBA graduates with foundational business intellect, analytics skills, and corporate interview confidence.
              </p>
              <div className="bg-white p-4 rounded-2xl border border-gray-200 text-left text-xs text-gray-600 space-y-2">
                <div className="flex justify-between font-semibold text-gray-800">
                  <span>Placement Support Type:</span>
                  <span className="text-[#F26522]">Career Assistance</span>
                </div>
                <div className="flex justify-between">
                  <span>Alumni Community:</span>
                  <span className="font-semibold text-gray-800">1,50,000+ Alumni</span>
                </div>
                <div className="flex justify-between">
                  <span>Corporate Tie-ups:</span>
                  <span className="font-semibold text-gray-800">Pan-India Hiring Pool</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 13. Top Hiring Companies (Recruiter Marquee) */}
      <section className="py-12 bg-gray-50 border-t border-gray-200 overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-8">
          <div className="inline-block bg-[#F26522]/10 text-[#F26522] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2">
            Recruiter Ecosystem
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
            Top Hiring Companies
          </h2>
          <div className="w-16 h-1 bg-[#F26522] mx-auto rounded-full my-3"></div>
          <p className="text-xs sm:text-sm text-gray-600">
            Organisations that commonly hire business management graduates in India include:
          </p>
        </div>

        {/* Marquee Row */}
        <div className="logo-strip-container overflow-hidden max-w-5xl mx-auto py-2 mb-4">
          <div className="flex gap-4 logo-row-1 w-max">
            {marqueeRecruiters.map((p, idx) => (
              <div 
                key={idx}
                className="bg-white border border-gray-200 px-6 py-3 rounded-2xl shadow-2xs font-bold text-sm text-gray-800 flex items-center justify-center shrink-0 min-w-[130px] hover:border-[#F26522] transition-colors"
              >
                {p.name}
              </div>
            ))}
          </div>
        </div>

        <p className="text-[11px] text-gray-500 italic text-center max-w-xl mx-auto px-4">
          * Illustrative list of prominent recruiters in India, not a confirmed Sikkim Manipal University placement partner list.
        </p>
      </section>


      {/* 15. FAQs */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 cv-auto">
        <div className="text-center mb-10">
          <div className="inline-block bg-[#F26522]/10 text-[#F26522] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2">
            Got Questions?
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1A1A1A] mb-3">
            Frequently Asked Questions
          </h2>
          <div className="w-16 h-1 bg-[#F26522] mx-auto rounded-full mb-3"></div>
          <p className="text-sm text-gray-600">
            Clear answers regarding UGC recognition, online exams, eligibility, fees, and career pathways.
          </p>
        </div>

        <div className="space-y-3">
          {faqsData.map((faq, index) => (
            <div 
              key={index} 
              className="bg-white border border-gray-200 rounded-xl overflow-hidden transition-all shadow-xs"
            >
              <button
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
                className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-gray-900 hover:text-[#F26522] transition-colors cursor-pointer"
              >
                <span>{index + 1}. {faq.q}</span>
                {openFaq === index ? (
                  <ChevronUp size={18} className="text-[#F26522] shrink-0" />
                ) : (
                  <ChevronDown size={18} className="text-gray-400 shrink-0" />
                )}
              </button>
              {openFaq === index && (
                <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-gray-600 border-t border-gray-100 bg-gray-50/50 leading-relaxed">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 16. Final CTA */}
      <section className="py-16 bg-gradient-to-br from-[#0C2340] via-[#122B4A] to-[#1E3A8A] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="bg-[#F26522] text-white text-xs font-bold px-3.5 py-1.5 rounded-full uppercase tracking-wider">
                Admissions Open • Jan &amp; July Intakes
              </span>
              <h2 className="text-3xl font-extrabold mt-4 mb-4">
                Apply for the Online Bachelor of Business Administration (BBA) at Sikkim Manipal University
              </h2>
              <p className="text-gray-300 text-sm mb-6">
                Get details about:
              </p>
              <ul className="space-y-2.5 text-sm text-gray-200 mb-8">
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-[#F26522]" /> Eligibility</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-[#F26522]" /> Fees and EMI</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-[#F26522]" /> Specializations and Curriculum</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-[#F26522]" /> Career Opportunities</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-[#F26522]" /> How to Apply Online</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-[#F26522]" /> UGC-DEB Validity Confirmation</li>
              </ul>
              
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={() => handleOpenLeadModal('smu_bba_final_cta_row', 'Get Details')}
                  className="bg-[#F26522] hover:bg-[#d95318] text-white font-bold px-7 py-3 rounded-xl transition-all shadow-md text-sm cursor-pointer"
                >
                  Get Details
                </button>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-6 py-3 rounded-xl transition-all flex items-center gap-2 text-sm"
                >
                  <MessageSquare className="w-4 h-4" /> WhatsApp Us
                </a>
                <a
                  href="tel:+919986893013"
                  className="bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3 rounded-xl transition-all flex items-center gap-2 text-sm"
                >
                  <Phone className="w-4 h-4" /> Call Now
                </a>
              </div>
            </div>

            <div className="bg-white text-gray-900 p-8 rounded-3xl shadow-2xl border border-gray-100">
              <h3 className="text-xl font-bold mb-1">Get BBA Details</h3>
              <p className="text-xs text-gray-600 mb-6">Fill in your details for free counselling &amp; fee verification.</p>

              {finalSuccess ? (
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-6 rounded-2xl text-center">
                  <CheckCircle className="w-12 h-12 text-emerald-600 mx-auto mb-2" />
                  <h4 className="font-bold text-lg mb-1">Thank You!</h4>
                  <p className="text-xs">Our senior admission counsellor will contact you shortly with Sikkim Manipal University Online BBA details, fees, and eligibility.</p>
                </div>
              ) : (
                <form onSubmit={handleFinalSubmit} className="space-y-4">
                  {finalError && (
                    <div className="bg-red-50 text-red-700 text-xs p-3 rounded-xl border border-red-200">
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
                      onChange={e => setFinalForm({ ...finalForm, fullName: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 text-sm focus:ring-2 focus:ring-[#F26522] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Mobile Number *</label>
                    <input
                      type="tel"
                      required
                      maxLength={10}
                      placeholder="10-digit mobile number"
                      value={finalForm.phone}
                      onChange={e => setFinalForm({ ...finalForm, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 text-sm focus:ring-2 focus:ring-[#F26522] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Email *</label>
                    <input
                      type="email"
                      required
                      placeholder="Enter your email address"
                      value={finalForm.email}
                      onChange={e => setFinalForm({ ...finalForm, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 text-sm focus:ring-2 focus:ring-[#F26522] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Highest Qualification *</label>
                    <select
                      value={finalForm.highestQualification}
                      onChange={e => setFinalForm({ ...finalForm, highestQualification: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 text-sm focus:ring-2 focus:ring-[#F26522] focus:outline-none bg-white"
                    >
                      <option value="10+2 / Intermediate">10+2 / Intermediate (Commerce/Science/Arts)</option>
                      <option value="3-Year Polytechnic Diploma">3-Year Polytechnic Diploma (10+3)</option>
                      <option value="Undergraduate (Currently Enrolled)">Undergraduate (Currently Enrolled)</option>
                      <option value="Graduate / Other">Graduate / Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Preferred Specialization *</label>
                    <select
                      value={finalForm.specialization}
                      onChange={e => setFinalForm({ ...finalForm, specialization: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 text-sm focus:ring-2 focus:ring-[#F26522] focus:outline-none bg-white"
                    >
                      <option value="Business Analytics & FinTech">Business Analytics &amp; FinTech</option>
                      <option value="Operations & Supply Chain Management">Operations &amp; Supply Chain Management</option>
                      <option value="Banking & Insurance">Banking &amp; Insurance</option>
                      <option value="Entrepreneurship & Family Business">Entrepreneurship &amp; Family Business</option>
                      <option value="Undecided / Need Counselling Guidance">Undecided / Need Counselling Guidance</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    disabled={finalSubmitting}
                    className="w-full bg-[#F26522] hover:bg-[#d95318] text-white font-bold py-3.5 px-4 rounded-xl shadow-md transition-all text-sm cursor-pointer disabled:opacity-50"
                  >
                    {finalSubmitting ? 'Submitting Details...' : 'Get Details'}
                  </button>

                  <p className="text-[11px] text-gray-500 text-center">
                    🔒 Your information is confidential. Our counsellor will confirm UGC-DEB approval, current SMU fees and eligibility for you.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 17. Internal Linking & Programme Hub Navigation (Appendix A Note 11) */}
      <section className="py-12 bg-white border-t border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-[#F26522] block mb-1">
              Explore More Programmes &amp; Comparison Hubs
            </span>
            <h3 className="text-xl sm:text-2xl font-extrabold text-[#0C2340]">
              Related Degrees &amp; University Options
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 mt-1">
              Explore the Online BBA Hub, benchmark other accredited university programmes, or inspect postgraduate progression options.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
            {/* Category 1: BBA Hub & Other Universities for BBA */}
            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200">
              <h4 className="font-bold text-[#0C2340] mb-3 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#F26522]" />
                Online BBA Hub &amp; Universities
              </h4>
              <ul className="space-y-2 text-xs text-gray-700">
                <li>
                  <Link to="/courses" className="hover:text-[#F26522] transition-colors flex items-center justify-between font-semibold text-gray-900">
                    <span>Online Bachelor of Business Administration (BBA) Hub</span>
                    <ArrowRight className="w-3 h-3 text-gray-400" />
                  </Link>
                </li>
                <li>
                  <Link to="/manipal-university-jaipur/online-bachelor-of-business-administration/" className="hover:text-[#F26522] transition-colors flex items-center justify-between font-semibold text-gray-900">
                    <span>Manipal University Jaipur (MUJ) Online BBA</span>
                    <ArrowRight className="w-3 h-3 text-gray-400" />
                  </Link>
                </li>
                <li>
                  <Link to="/courses" className="hover:text-[#F26522] transition-colors flex items-center justify-between">
                    <span>Amity University Online BBA</span>
                    <ArrowRight className="w-3 h-3 text-gray-400" />
                  </Link>
                </li>
                <li>
                  <Link to="/courses" className="hover:text-[#F26522] transition-colors flex items-center justify-between">
                    <span>LPU Online BBA Programme</span>
                    <ArrowRight className="w-3 h-3 text-gray-400" />
                  </Link>
                </li>
              </ul>
            </div>

            {/* Category 2: Sikkim Manipal University Programmes */}
            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200">
              <h4 className="font-bold text-[#0C2340] mb-3 flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-[#F26522]" />
                Sikkim Manipal University Degrees
              </h4>
              <ul className="space-y-2 text-xs text-gray-700">
                <li>
                  <Link to="/online-mba/sikkim-manipal-university-online-mba/" className="hover:text-[#F26522] transition-colors flex items-center justify-between font-semibold text-gray-900">
                    <span>SMU Online MBA (Master of Business Administration)</span>
                    <ArrowRight className="w-3 h-3 text-gray-400" />
                  </Link>
                </li>
                <li>
                  <Link to="/online-mca/sikkim-manipal-university/" className="hover:text-[#F26522] transition-colors flex items-center justify-between font-semibold text-gray-900">
                    <span>SMU Online MCA (Master of Computer Applications)</span>
                    <ArrowRight className="w-3 h-3 text-gray-400" />
                  </Link>
                </li>
                <li>
                  <Link to="/online-mca/manipal-jaipur-sikkim-manipal/" className="hover:text-[#F26522] transition-colors flex items-center justify-between">
                    <span>Manipal Jaipur vs. Sikkim Manipal MCA Comparison</span>
                    <ArrowRight className="w-3 h-3 text-gray-400" />
                  </Link>
                </li>
              </ul>
            </div>

            {/* Category 3: Alternative Online Undergraduate & Master Programmes */}
            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200">
              <h4 className="font-bold text-[#0C2340] mb-3 flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#F26522]" />
                Other University Online Degrees
              </h4>
              <ul className="space-y-2 text-xs text-gray-700">
                <li>
                  <Link to="/amity-university-online/online-bachelor-of-computer-applications/" className="hover:text-[#F26522] transition-colors flex items-center justify-between">
                    <span>Amity University Online BCA</span>
                    <ArrowRight className="w-3 h-3 text-gray-400" />
                  </Link>
                </li>
                <li>
                  <Link to="/lpu-online/online-bachelor-of-computer-applications/" className="hover:text-[#F26522] transition-colors flex items-center justify-between">
                    <span>LPU Online BCA Programme</span>
                    <ArrowRight className="w-3 h-3 text-gray-400" />
                  </Link>
                </li>
                <li>
                  <Link to="/online-mba/manipal-jaipur-online-mba/" className="hover:text-[#F26522] transition-colors flex items-center justify-between">
                    <span>MUJ Online MBA Programme</span>
                    <ArrowRight className="w-3 h-3 text-gray-400" />
                  </Link>
                </li>
                <li>
                  <Link to="/online-mba/amity-university-online-mba/" className="hover:text-[#F26522] transition-colors flex items-center justify-between">
                    <span>Amity University Online MBA</span>
                    <ArrowRight className="w-3 h-3 text-gray-400" />
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Required Advisory Disclaimer Footer Note */}
      <div className="bg-gray-900 text-gray-400 text-xs py-8 px-4 text-center border-t border-gray-800">
        <div className="max-w-4xl mx-auto leading-relaxed">
          Marvell Education is a higher education services and admission guidance company. We provide independent counselling support for select university programmes and are not an official university website. Sikkim Manipal University's name and trademarks belong to the university.
        </div>
      </div>

      {/* Floating / Mobile Sticky Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-200 px-4 py-2.5 sm:hidden shadow-lg flex items-center justify-between gap-2">
        <button
          onClick={() => handleOpenLeadModal('smu_bba_mobile_bar', 'Get Details')}
          className="flex-1 bg-[#F26522] text-white font-bold py-2.5 px-3 rounded-xl text-xs text-center shadow-xs"
        >
          Get Details
        </button>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-emerald-600 text-white font-semibold py-2.5 px-3 rounded-xl text-xs flex items-center justify-center gap-1 shrink-0"
        >
          <MessageSquare size={14} /> WhatsApp Us
        </a>
        <a
          href="tel:+919986893013"
          className="bg-[#0C2340] text-white font-semibold py-2.5 px-3 rounded-xl text-xs flex items-center justify-center gap-1 shrink-0"
        >
          <Phone size={14} /> Call Now
        </a>
      </div>
    </div>
  );
}

export default BbaSmuPage;
