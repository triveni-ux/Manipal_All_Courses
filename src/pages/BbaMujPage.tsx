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
  UserCheck,
  Star,
  Quote
} from 'lucide-react';
import { IMAGES } from '../data/images';

export function BbaMujPage() {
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
    specialization: 'Marketing'
  });
  const [finalSubmitting, setFinalSubmitting] = useState(false);
  const [finalSuccess, setFinalSuccess] = useState(false);
  const [finalError, setFinalError] = useState('');

  // 15. FAQs Data for accordion and JSON-LD schema
  const faqsData = [
    {
      q: "Is the Manipal University Jaipur Bachelor of Business Administration online degree UGC-entitled and valid for jobs?",
      a: "Yes. Manipal University Jaipur (MUJ) is recognized by the University Grants Commission (UGC) under UGC (Open and Distance Learning Programmes and Online Programmes) Regulations and holds NAAC A+ accreditation (the first university in Rajasthan to achieve NAAC A+). As per UGC regulations, an online BBA from a recognized Indian university is treated at par with degrees earned on campus for employment in corporate, IT, and government sectors (including UPSC, SSC, Banking, and State PSCs) as well as for higher postgraduate studies (such as an on-campus or online MBA/MCA)."
    },
    {
      q: "What is the fee structure for the online Bachelor of Business Administration Manipal University Jaipur (muj online bba fees)?",
      a: "The total fee for Manipal University Jaipur Online BBA is Rs. 1,44,000, payable at Rs. 24,000 per semester across 6 semesters. Students opting for a one-time lump-sum payment receive an upfront 10% concession, paying Rs. 1,29,600 (saving Rs. 14,400). Flexible no-cost EMI options are also available starting from Rs. 4,000 per month. A one-time non-refundable application fee of Rs. 500 applies at the time of registration."
    },
    {
      q: "What is the eligibility criteria for MUJ online BBA admission?",
      a: "Candidates must have passed 10+2 (Higher Secondary) or equivalent in any stream (Commerce, Science, or Arts) from a recognized Central or State Board (CBSE, ICSE, NIOS, State Boards). Alternatively, candidates holding a 3-year Polytechnic Diploma (10+3) recognized by AICTE or State Technical Boards are eligible. No entrance exam (like CUET or IPMAT) is required; admission is purely merit-based on previous qualifying examination scores."
    },
    {
      q: "How are classes scheduled for the Manipal University Jaipur Online BBA?",
      a: "Classes are conducted live on weekends, comprising 6 to 8 hours of interactive lectures per week by distinguished MUJ faculty and industry professionals. For working learners or those who miss a live session, high-definition recorded lectures, digital course materials, e-libraries, and discussion boards are available 24/7 on the Online Manipal LMS."
    },
    {
      q: "How are semester examinations conducted for the online BBA at MUJ?",
      a: "All semester examinations are conducted 100% online through secure, AI-assisted proctored testing systems. You can take your term-end exams from the convenience of your home or office using a computer or laptop with a web camera and stable internet connection."
    },
    {
      q: "What specializations or electives are offered in the MUJ online BBA?",
      a: "Manipal University Jaipur offers seven career-focused electives in the Online BBA: (1) Human Resource Management (HRM), (2) Entrepreneurship Management, (3) Marketing, (4) Finance and Accounting, (5) Data Analytics, (6) Retail and E-commerce, and (7) Digital Marketing."
    },
    {
      q: "Does the program include a capstone project or practical industry exposure?",
      a: "Yes. In the final semester, students complete an extensive, faculty-guided Capstone Project based on real-world industry challenges, business case studies, or venture creation models. This practical exposure builds a portfolio demonstrating your analytical, strategic, and managerial acumen to recruiters."
    },
    {
      q: "Does Manipal University Jaipur provide placement assistance for online BBA students?",
      a: "Yes. MUJ provides comprehensive placement and career support through its AI-powered placement portal, automated resume enhancement, live mock interview sessions, personality development workshops, and access to virtual job fairs with prominent hiring partners, in addition to networking with the 1,50,000+ Manipal global alumni network."
    },
    {
      q: "Can I pursue an MBA or government competitive examinations after MUJ online BBA?",
      a: "Yes. The UGC-entitled Online BBA satisfies all standard 3-year undergraduate degree criteria. Graduates are fully eligible to appear for CAT, XAT, MAT, GMAT, and CMAT, progress directly to the MUJ Online MBA or MCA, or sit for competitive exams like UPSC Civil Services, SSC CGL, IBPS Bank PO, and State PSCs."
    },
    {
      q: "Are scholarships available for Manipal University Jaipur online BBA students?",
      a: "Yes. MUJ offers scholarships of up to 20% on tuition fees for defense personnel, differently-abled (Divyang) learners, Manipal alumni, and meritorious candidates. Contact Marvell Education's counselling desk to verify current scholarship eligibility."
    }
  ];

  // Appendix A: SEO Title & Description, Canonical URL, OpenGraph, Keywords + JSON-LD Schema
  useEffect(() => {
    const prevTitle = document.title;
    const metaTitle = "Online Bachelor of Business Administration (BBA) from Manipal University Jaipur | Marvell";
    document.title = metaTitle;

    const newDesc = "Explore the UGC-entitled Online Bachelor of Business Administration (BBA) from Manipal University Jaipur. Check fees, eligibility and specializations. Free counselling from Marvell Education.";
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

    const keywordsContent = "manipal university jaipur online bba, muj online bba, manipal university online bba, manipal online bba, manipal university jaipur online bba fees, manipal university online bba fees, manipal online bba fees, muj online bba fees, online bachelor of business administration manipal university jaipur, manipal university jaipur bachelor of business administration online";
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
      canonicalLink.setAttribute('href', 'https://marvelleducation.com/manipal-university-jaipur/online-bachelor-of-business-administration/');
    } else {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      canonicalLink.setAttribute('href', 'https://marvelleducation.com/manipal-university-jaipur/online-bachelor-of-business-administration/');
      document.head.appendChild(canonicalLink);
    }

    const courseSchema = {
      "@context": "https://schema.org",
      "@type": "Course",
      "name": "Online Bachelor of Business Administration (BBA) from Manipal University Jaipur",
      "description": "Explore the UGC-entitled Online Bachelor of Business Administration (BBA) from Manipal University Jaipur. Check fees, eligibility and specializations. Free counselling from Marvell Education.",
      "keywords": keywordsContent,
      "provider": {
        "@type": "CollegeOrUniversity",
        "name": "Manipal University Jaipur",
        "sameAs": "https://jaipur.manipal.edu"
      },
      "educationalCredentialAwarded": "Bachelor of Business Administration (BBA)",
      "timeRequired": "P3Y",
      "offers": {
        "@type": "Offer",
        "category": "Tuition",
        "price": "144000",
        "priceCurrency": "INR",
        "description": "Rs. 24,000 per semester across 6 semesters with flexible EMI from Rs. 4,000/month or Rs. 1,29,600 with 10% one-time payment discount."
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
    scriptCourse.id = 'course-schema-muj-bba';
    scriptCourse.text = JSON.stringify(courseSchema);
    document.head.appendChild(scriptCourse);

    const scriptFaq = document.createElement('script');
    scriptFaq.type = 'application/ld+json';
    scriptFaq.id = 'faq-schema-muj-bba';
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
          university: 'Manipal University Jaipur',
          university_code: 'MUJ',
          form_trigger: 'muj_bba_exit_intent',
          page_url: window.location.href,
          title: "Interested in Manipal University Jaipur Online BBA?",
          subtitle: "Get complete details on fees (Rs. 24,000/sem), 7 electives, and up to 20% scholarship.",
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
      university: 'Manipal University Jaipur',
      university_code: 'MUJ',
      form_trigger: trigger,
      page_url: window.location.href,
      title: title || 'Get Manipal University Jaipur Online BBA Details',
      subtitle: subtitle || 'Our counsellor will confirm UGC-DEB approval, current MUJ fees and eligibility for you.',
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
        university: 'Manipal University Jaipur',
        universityCode: 'MUJ',
        formTrigger: 'muj_bba_final_form',
        pageUrl: window.location.href,
        otpVerified: 'No'
      });
      if (res.success) {
        setFinalSuccess(true);
        trackConversion('form_submit', { form_trigger: 'muj_bba_final_form', university: 'Manipal University Jaipur', course: 'Online BBA' });
      } else {
        setFinalError(res.message || 'Submission failed. Please try again.');
      }
    } catch {
      setFinalError('Something went wrong. Please try again.');
    } finally {
      setFinalSubmitting(false);
    }
  };

  const whatsappUrl = getWhatsAppURL('Hi, I want to know more about the Online BBA from Manipal University Jaipur.');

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

  // 6. Seven Electives
  const specializationsList = [
    {
      title: "Human Resource Management (HRM)",
      tagline: "People Strategy & Organizational Leadership",
      desc: "Learn to build high-performance workplace cultures, manage talent acquisition pipelines, design compensation frameworks, and navigate industrial labor regulations.",
      careerPath: "HR Executive, Talent Acquisition Specialist, HR Operations Analyst",
      courses: ["Strategic HR Management", "Talent Acquisition & Retention", "Performance Management Systems", "Industrial Relations & Labor Laws"]
    },
    {
      title: "Entrepreneurship Management",
      tagline: "Venture Ideation & Scalable Growth",
      desc: "Master lean business modeling, venture capital pitches, unit economics, seed funding pathways, and family business governance for modern enterprise creation.",
      careerPath: "Startup Founder, Business Development Manager, Venture Operations Associate",
      courses: ["Entrepreneurial Ideation", "New Venture Financing", "Family Business Governance", "Lean Startup Methodologies"]
    },
    {
      title: "Marketing",
      tagline: "Brand Building & Consumer Insights",
      desc: "Master foundational marketing systems, consumer psychology, brand strategy, pricing tactics, advertising channel design, and distribution logistics.",
      careerPath: "Marketing Executive, Brand Associate, Market Research Analyst",
      courses: ["Consumer Behaviour", "Brand Management", "Sales & Distribution Strategy", "Integrated Marketing Communications"]
    },
    {
      title: "Finance and Accounting",
      tagline: "Financial Intelligence & Capital Strategy",
      desc: "Develop core competency in financial statement modeling, working capital management, corporate taxation, portfolio management, and investment appraisal.",
      careerPath: "Financial Analyst, Junior Accounts Officer, Investment Associate",
      courses: ["Corporate Financial Management", "Cost & Management Accounting", "Security Analysis & Portfolio", "Direct & Indirect Taxation"]
    },
    {
      title: "Data Analytics",
      tagline: "Data-Driven Decision Making",
      desc: "Harness business analytics, advanced spreadsheet intelligence, predictive forecasting models, visualization dashboards, and metric-backed decision making.",
      careerPath: "Business Analyst, Junior Data Analyst, Operations Intelligence Associate",
      courses: ["Business Analytics Foundations", "Predictive Modeling in Business", "Data Visualization & Dashboards", "Statistical Analysis for Decision Making"]
    },
    {
      title: "Retail and E-commerce",
      tagline: "Omnichannel Commerce & Category Dynamics",
      desc: "Explore modern electronic retailing, marketplace management, supply chain networks, inventory turns, consumer touchpoints, and category profitability.",
      careerPath: "E-commerce Operations Specialist, Category Assistant, Retail Store Manager",
      courses: ["E-Commerce Technology & Operations", "Retail Supply Chain Logistics", "Category & Merchandising Management", "Digital Consumer Experience"]
    },
    {
      title: "Digital Marketing",
      tagline: "Growth Hacking & Digital Channels",
      desc: "Learn search engine optimization (SEO), performance marketing (SEM/PPC), social media brand amplification, email marketing automation, and web analytics.",
      careerPath: "Digital Marketing Executive, SEO Specialist, Social Media Strategist",
      courses: ["Search Engine Optimization (SEO)", "Social Media Marketing & Strategy", "Performance Advertising & PPC", "Web & Campaign Analytics"]
    }
  ];

  // 7. Career Opportunities Data
  const careerRolesData = [
    { role: "Business Development Executive (BDE) / Trainee", path: "Corporate Sales, Client Relations & Alliances", salary: "Rs. 3.5 - 5.5 LPA" },
    { role: "Marketing Executive / Digital Marketing Analyst", path: "Brand Strategy, Growth Channels & Campaign Ops", salary: "Rs. 3.5 - 6.0 LPA" },
    { role: "Financial Analyst / Junior Accounts Executive", path: "Corporate Finance, Budgeting & Auditing", salary: "Rs. 4.0 - 6.0 LPA" },
    { role: "Human Resources Executive / Talent Associate", path: "Talent Acquisition, Onboarding & People Ops", salary: "Rs. 3.5 - 5.0 LPA" },
    { role: "Operations Coordinator / E-commerce Associate", path: "Supply Chain, Fulfillment & Vendor Relations", salary: "Rs. 3.5 - 5.5 LPA" }
  ];

  // 8. Curriculum Data
  const curriculumData = [
    {
      sem: 1,
      year: "Year 1",
      title: "Semester 1: Foundations of Modern Business",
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
      title: "Semester 2: Quantitative Analysis & Core Functions",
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
      title: "Semester 3: Financial Systems & First Elective Track",
      subjects: [
        "Financial Management",
        "Human Resource Management",
        "Business Ethics & Corporate Governance",
        "Management Information Systems (MIS)",
        "Specialization Elective Course 1"
      ]
    },
    {
      sem: 4,
      year: "Year 2",
      title: "Semester 4: Operational Strategy & Research Methodologies",
      subjects: [
        "Cost & Management Accounting",
        "Production & Operations Management",
        "Research Methodology in Management",
        "Specialization Elective Course 2",
        "Specialization Elective Course 3"
      ]
    },
    {
      sem: 5,
      year: "Year 3",
      title: "Semester 5: Global Business Dynamics & Enterprise Scale",
      subjects: [
        "Strategic Management",
        "Entrepreneurship Development & Innovation",
        "International Business Management",
        "Specialization Elective Course 4",
        "Specialization Elective Course 5"
      ]
    },
    {
      sem: 6,
      year: "Year 3",
      title: "Semester 6: Applied Business Analytics & Capstone Project",
      subjects: [
        "Business Analytics & Data-Driven Decision Making",
        "Specialization Elective Course 6",
        "Industry Capstone Project Work",
        "Project Defense & Comprehensive Viva Voce"
      ]
    }
  ];

  // 9. Faculty Data
  const facultyData = [
    {
      name: "Dr. Mahesh Chandra Joshi",
      designation: "Associate Professor, Department of Management Studies",
      experience: "18+ Years Experience",
      expertise: "Strategic Management, Corporate Governance & Organisational Behaviour",
      bio: "Accomplished researcher and educator with over 18 years in executive training, strategic design, and organizational leadership across corporate and academic sectors."
    },
    {
      name: "Dr. Shilpi Chakravarty",
      designation: "Associate Professor, Finance & Analytics",
      experience: "15+ Years Experience",
      expertise: "Corporate Finance, Financial Modeling, FinTech & Business Analytics",
      bio: "Expert in empirical financial analytics, investment appraisal, and quantitative business modeling, guiding students on applied valuation and corporate treasury strategy."
    },
    {
      name: "CA Manoj Kumar Yadav",
      designation: "Assistant Professor, Accounting & Taxation",
      experience: "12+ Years Experience",
      expertise: "Financial Accounting, Cost Accounting & Corporate Tax Regulations",
      bio: "Chartered Accountant and management academician specializing in managerial accounting, statutory audit compliance, and corporate financial restructuring."
    }
  ];

  // 14. Student Proof (10 Testimonials)
  const testimonialsData = [
    {
      name: "Aarav Sharma",
      programme: "Online BBA, Manipal University Jaipur",
      role: "Business Development Associate at Zomato",
      quote: "The weekend live class format made it completely feasible to manage my family business while earning a prestigious Manipal degree. The faculty explain case studies with immense practical clarity."
    },
    {
      name: "Rhea Sen",
      programme: "Online BBA, Manipal University Jaipur",
      role: "Digital Marketing Executive at Performics",
      quote: "Choosing the Digital Marketing elective was the best career decision. Learning SEO, performance ads, and analytics hands-on helped me land a high-growth marketing role even before finishing my final semester."
    },
    {
      name: "Vikramaditya Nair",
      programme: "Online BBA, Manipal University Jaipur",
      role: "Financial Analyst Trainee at S&P Global",
      quote: "The Finance and Accounting elective curriculum is thoroughly aligned with corporate expectations. The balance between theory and financial spreadsheet modeling was exceptional."
    },
    {
      name: "Pooja Deshmukh",
      programme: "Online BBA, Manipal University Jaipur",
      role: "HR Operations Associate at Infosys",
      quote: "I was hesitant about an online degree, but MUJ's UGC entitlement and NAAC A+ accreditation gave me total confidence. During campus drives, recruiters treated my degree with the exact same respect as regular college degrees."
    },
    {
      name: "Karan Patel",
      programme: "Online BBA, Manipal University Jaipur",
      role: "Co-Founder at GreenKart Logistics",
      quote: "The Entrepreneurship elective provided direct mentorship for my startup. The capstone project helped me structure my unit economics and seed investment pitch effectively."
    },
    {
      name: "Ananya Mukherjee",
      programme: "Online BBA, Manipal University Jaipur",
      role: "Operations Coordinator at Delhivery",
      quote: "The LMS is very smooth, and weekend live classes allowed me to work without taking a gap year. The semester fee of Rs. 24,000 with zero-cost EMI made this degree extremely affordable."
    },
    {
      name: "Rohan Verma",
      programme: "Online BBA, Manipal University Jaipur",
      role: "E-Commerce Associate at Nykaa",
      quote: "Studying Retail and E-commerce directly taught me catalog operations, demand forecasting, and inventory flow. The faculty are always available on discussion forums to resolve questions."
    },
    {
      name: "Simran Kaur",
      programme: "Online BBA, Manipal University Jaipur",
      role: "Management Trainee at HDFC Bank",
      quote: "From mock interviews to automated resume checks, the placement portal gave me a strong edge. I successfully cleared three rounds of banking interviews with ease."
    },
    {
      name: "Devendra Rathore",
      programme: "Online BBA, Manipal University Jaipur",
      role: "Business Analyst Trainee at EXL Service",
      quote: "The Data Analytics elective combined with business statistics gave me hands-on confidence with dashboards and decision science. Great curriculum for freshers looking for tech-enabled business roles."
    },
    {
      name: "Meera Krishnan",
      programme: "Online BBA, Manipal University Jaipur",
      role: "Pursuing Online MBA at Manipal University Jaipur",
      quote: "Completing my BBA from MUJ gave me seamless lateral transition into the MUJ Online MBA. The brand prestige, faculty standard, and 1,50,000+ alumni network are unmatched."
    }
  ];

  return (
    <div className="bg-[#FAFAFA] min-h-screen text-[#333333] relative pb-20 md:pb-8">
      {/* 1. Hero Section, 2. Trust Bar & 3. Key Highlights */}
      <MarketingHero 
        onOpenLeadModal={(trigger) => handleOpenLeadModal(trigger || 'muj_bba_hero_cta')}
        title="Online Bachelor of Business Administration (BBA) from"
        highlightText="Manipal University Jaipur"
        subtitle="Earn a UGC-entitled Online Bachelor of Business Administration (BBA) from Manipal University Jaipur (MUJ) for Rs. 1,44,000, with seven electives, live weekend classes and no-cost EMI from Rs. 4,000 a month."
        specs={[
          "3 Years",
          "100% Online",
          "UGC-Entitled",
          "NAAC A+",
          "7 Electives",
          "Rs. 24,000 / Sem"
        ]}
        partnerLogos={[
          {
            name: "Manipal University Jaipur",
            logo: IMAGES.mujLogo,
            id: "muj_bba",
            title: "Manipal University Jaipur (NAAC A+ • UGC-Entitled • QS Stars 5-Star Online)"
          }
        ]}
        partnersSubtitle="Manipal University Jaipur at a Glance: NAAC A+ accredited, per Online Manipal • UGC-entitled online degree equivalent to a campus degree • Live classes on weekends, 6 to 8 hours a week • Rated 5-star for online learning by QS Stars, per Online Manipal"
        highlightsTitle="Key Highlights of MUJ Online BBA"
        highlightsSubtitle="Future-ready business administration curriculum with seven career-defining electives and weekend live classes."
        highlights={[
          { title: '3-Year UGC-Entitled Degree', desc: '6-semester recognized online degree valid for higher studies, private enterprise, and competitive exams.' },
          { title: 'Seven High-Growth Electives', desc: 'HRM, Entrepreneurship, Marketing, Finance & Accounting, Data Analytics, Retail & E-commerce, Digital Marketing.' },
          { title: 'Transparent Fee (Rs. 1,44,000 Total)', desc: 'Rs. 24,000 per semester or save 10% with Rs. 1,29,600 full one-time payment.' },
          { title: 'No-Cost EMI from Rs. 4,000/Month', desc: 'Spread tuition comfortably across flexible monthly installment tenures.' },
          { title: 'Up to 20% Scholarships', desc: 'Available for defense personnel, differently-abled learners, Manipal alumni, and merit holders.' },
          { title: 'Live Weekend Classes (6-8 Hrs/Wk)', desc: 'Designed for working students and fresh 10+2 candidates with full 24/7 LMS access.' },
          { title: 'Faculty-Guided Capstone Project', desc: 'Apply managerial frameworks to real industry business problems before graduation.' },
          { title: 'AI-Powered Placement Portal', desc: 'Mock interviews, resume clinics, job fairs, and direct access to 1,50,000+ Manipal alumni.' }
        ]}
        whyChooseTitle="Why Choose Manipal University Jaipur for Your Online BBA?"
        whyChooseSubtitle="Key advantages that make MUJ the premier destination for undergraduate business studies."
        whyChoose={[
          {
            title: "Rajasthan's 1st NAAC A+ University",
            desc: "Accredited with an A+ grade by NAAC and recognized by UGC, ensuring unmatched institutional reputation."
          },
          {
            title: "Seven High-Impact Electives",
            desc: "Tailor your undergraduate degree across in-demand specializations from Data Analytics to Digital Marketing."
          },
          {
            title: "Live Classes on Weekends",
            desc: "6 to 8 hours of live weekend instruction per week, leaving weekdays free for work, internships, or competitive prep."
          },
          {
            title: "5-Star QS Stars Rating",
            desc: "Awarded a 5-star rating for online learning excellence by QS Stars, featuring a world-class digital learning ecosystem."
          }
        ]}
        formTitle="Enquire for MUJ Online BBA"
        formSubtitle="Instant counselling & fee structure confirmation"
        formButtonText="Get BBA Details & Fee Structure"
        heroMicrocopy="Our counsellor will confirm UGC-DEB approval, current MUJ fees and eligibility for you."
      />

      {/* 4. Validity Section */}
      <section className="py-16 bg-white border-y border-gray-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-indigo-50 to-orange-50/50 border border-indigo-100/80 rounded-3xl p-8 sm:p-12 shadow-xs">
            <div className="inline-block bg-[#F26522]/10 text-[#F26522] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2">
              Govt. &amp; Industry Recognition
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-4">
              Is the Manipal University Jaipur Bachelor of Business Administration Valid?
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Yes, absolutely. Manipal University Jaipur (MUJ) is entitled by the University Grants Commission (UGC) under UGC (Open and Distance Learning Programmes and Online Programmes) Regulations and holds NAAC A+ accreditation (first university in Rajasthan to attain NAAC A+). Under official UGC notifications, online degrees awarded by recognized universities have equal legal and academic standing to degrees earned on campus. You can independently confirm MUJ's UGC-DEB entitlement on the official UGC portal (<a href="https://deb.ugc.ac.in" target="_blank" rel="noopener noreferrer" className="text-[#F26522] underline font-semibold">deb.ugc.ac.in</a>).
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <h4 className="font-bold text-gray-900 mb-2 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" /> Corporate Careers
                </h4>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Fully accepted by Indian and multinational enterprises across IT, banking, consulting, FMCG, and digital services.
                </p>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <h4 className="font-bold text-gray-900 mb-2 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" /> Higher Studies (MBA/MCA)
                </h4>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Valid for admissions into regular or online MBA/MCA programs across top Indian and international universities (CAT, XAT, GMAT).
                </p>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <h4 className="font-bold text-gray-900 mb-2 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" /> Government &amp; PSU Exams
                </h4>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Eligible for UPSC Civil Services, SSC CGL, IBPS Bank PO, State PSCs, Defense services, and railway recruitment examinations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Why Choose MUJ */}
      <section className="py-16 bg-gray-50 border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-block bg-[#F26522]/10 text-[#F26522] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2">
              Institutional Pedigree
            </div>
            <h2 className="text-3xl font-extrabold text-gray-900">
              Why Choose Manipal University Jaipur for Your Online BBA?
            </h2>
            <div className="w-16 h-1 bg-[#F26522] mx-auto rounded-full my-3"></div>
            <p className="text-gray-600">
              A blend of premier academic heritage, career-aligned electives, and maximum learning flexibility.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-3xl border border-gray-200 shadow-xs hover:border-[#F26522] transition-colors">
              <div className="w-12 h-12 rounded-2xl bg-orange-50 text-[#F26522] flex items-center justify-center mb-6">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Rajasthan's 1st NAAC A+</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Manipal University Jaipur is proud to be the first university in Rajasthan to attain the prestigious NAAC A+ grade, reflecting world-class faculty and teaching infrastructure.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-gray-200 shadow-xs hover:border-[#F26522] transition-colors">
              <div className="w-12 h-12 rounded-2xl bg-orange-50 text-[#F26522] flex items-center justify-center mb-6">
                <Layers className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">7 Career-Defining Electives</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                From high-tech domains like Data Analytics and Digital Marketing to traditional strongholds like Finance, HRM, and Entrepreneurship, customize your learning to your goals.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-gray-200 shadow-xs hover:border-[#F26522] transition-colors">
              <div className="w-12 h-12 rounded-2xl bg-orange-50 text-[#F26522] flex items-center justify-center mb-6">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Live Classes on Weekends</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Attend 6 to 8 hours of live interactive sessions every weekend. Recorded sessions are archived immediately on LMS for flexible anytime revision.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-gray-200 shadow-xs hover:border-[#F26522] transition-colors">
              <div className="w-12 h-12 rounded-2xl bg-orange-50 text-[#F26522] flex items-center justify-center mb-6">
                <Star className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">QS Stars 5-Star Online Rating</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Rated 5 stars for excellence in digital learning by global rating agency QS Stars, honoring the pedagogy, student engagement, and digital delivery.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-gray-200 shadow-xs hover:border-[#F26522] transition-colors">
              <div className="w-12 h-12 rounded-2xl bg-orange-50 text-[#F26522] flex items-center justify-center mb-6">
                <CreditCard className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Predictable Fees &amp; EMI</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Transparent semester fee of Rs. 24,000 with flexible no-cost EMI from Rs. 4,000/month or a 10% discount on upfront full payment (Rs. 1,29,600).
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-gray-200 shadow-xs hover:border-[#F26522] transition-colors">
              <div className="w-12 h-12 rounded-2xl bg-orange-50 text-[#F26522] flex items-center justify-center mb-6">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">1,50,000+ Manipal Alumni</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Join a premier alumni ecosystem spanning Fortune 500 corporations, government bodies, and thriving tech startups across India and worldwide.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Specializations (7 Electives) */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-block bg-[#F26522]/10 text-[#F26522] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2">
              Customizable Business Learning
            </div>
            <h2 className="text-3xl font-extrabold text-gray-900">
              MUJ Online BBA Elective Specializations
            </h2>
            <div className="w-16 h-1 bg-[#F26522] mx-auto rounded-full my-3"></div>
            <p className="text-gray-600">
              Choose from seven high-impact electives aligned with modern corporate requirements and startup demands.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {specializationsList.map((spec, idx) => (
              <div 
                key={idx}
                className="bg-gray-50 border border-gray-200 rounded-3xl p-6 hover:border-[#F26522] hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#0C2340] text-white">
                      Elective 0{idx + 1}
                    </span>
                    <span className="text-[11px] font-semibold text-[#F26522] truncate ml-2">
                      {spec.tagline}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{spec.title}</h3>
                  <p className="text-xs text-gray-600 leading-relaxed mb-4">
                    {spec.desc}
                  </p>
                  
                  <div className="mb-4">
                    <h5 className="text-[11px] font-bold text-gray-700 uppercase tracking-wider mb-2">Key Modules:</h5>
                    <div className="space-y-1.5">
                      {spec.courses.map((course, cIdx) => (
                        <div key={cIdx} className="bg-white px-2.5 py-1.5 rounded-xl text-xs text-gray-700 border border-gray-200/80 flex items-center gap-1.5 font-medium">
                          <CheckCircle2 size={13} className="text-[#F26522] shrink-0" />
                          <span className="truncate">{course}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-gray-200">
                  <p className="text-[11px] text-gray-500 mb-3">
                    <strong className="text-gray-800">Target Roles:</strong> {spec.careerPath}
                  </p>
                  <button
                    onClick={() => handleOpenLeadModal('muj_bba_spec_cta', `Enquire for ${spec.title}`, 'Receive detailed syllabus and career path report for this elective.')}
                    className="w-full bg-white hover:bg-[#F26522] hover:text-white text-[#0C2340] font-bold py-2.5 px-3 rounded-xl border border-gray-300 hover:border-[#F26522] text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>Check Elective Syllabus</span>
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
              Career Opportunities After Manipal Jaipur Online BBA
            </h2>
            <div className="w-16 h-1 bg-[#F26522] mx-auto rounded-full my-3"></div>
            <p className="text-gray-600">
              High-growth corporate entry paths and functional management trajectories open to MUJ BBA graduates.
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
              * Indicative salary ranges compiled from published Indian salary benchmarking reports for BBA graduates. Actual compensation depends on student competence, elective domain, and hiring organisation.
            </div>
          </div>

          <div className="text-center">
            <button
              onClick={() => handleOpenLeadModal('muj_bba_career_cta', 'Get Career & Placement Report', 'Connect with our counsellor to explore job roles and company placement trends.')}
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
              Curriculum: Manipal University Jaipur Bachelor of Business Administration
            </h2>
            <div className="w-16 h-1 bg-[#F26522] mx-auto rounded-full my-3"></div>
            <p className="text-gray-600">
              A robust 6-semester framework integrating management fundamentals, quantitative tools, elective specializations, and a capstone project.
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
                      {currentSem.year} • 6-Month Semester
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mt-1">
                      {currentSem.title}
                    </h3>
                  </div>
                  <button
                    onClick={() => handleOpenLeadModal('muj_bba_curriculum_pdf', 'Download Detailed MUJ BBA Syllabus PDF', 'Get detailed course modules, credits, and reference textbooks.')}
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
              Learn From Renowned Manipal University Jaipur Faculty
            </h2>
            <div className="w-16 h-1 bg-[#F26522] mx-auto rounded-full my-3"></div>
            <p className="text-gray-600">
              Distinguished professors and corporate mentors bringing real-world business acumen to online sessions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {facultyData.map((prof, idx) => (
              <div 
                key={idx}
                className="bg-white p-8 rounded-3xl border border-gray-200 shadow-xs flex flex-col justify-between hover:shadow-md transition-shadow"
              >
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#0C2340] to-orange-600 text-white font-bold text-lg flex items-center justify-center mb-6 shadow-sm">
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
              MUJ Online BBA Admission &amp; Eligibility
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
                  <span><strong>10+2 (Higher Secondary):</strong> Passed in any stream (Commerce, Science, or Arts) from a recognized Central or State Board (CBSE, ICSE, NIOS, State Boards).</span>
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
                  <span>Class 12th Marksheet &amp; Certificate (or Diploma marksheets)</span>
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
                { step: '01', title: 'Free Counselling', desc: 'Verify eligibility, scholarship eligibility and fee structure with Marvell Education counsellor' },
                { step: '02', title: 'Application Form', desc: 'Fill the digital application form, pay Rs. 500 registration fee and upload self-attested documents' },
                { step: '03', title: 'DEB-ID & Verification', desc: 'University verifies eligibility credentials and completes your UGC-DEB student profile' },
                { step: '04', title: 'Fee Payment', desc: 'Pay Rs. 24,000 semester fee or activate zero-cost EMI starting from Rs. 4,000/month' },
                { step: '05', title: 'LMS Onboarding', desc: 'Receive official student ID, access credentials for Online Manipal LMS, and orientation schedule' }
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
              Transparent &amp; Flexible Fee Structure
            </span>
            <h2 className="text-3xl font-extrabold mt-4 mb-3">Online Bachelor of Business Administration Manipal University Jaipur Fees &amp; EMI</h2>
            <p className="text-gray-300 text-base max-w-2xl mx-auto mb-8">
              Pay <strong className="text-white">Rs. 24,000 per semester</strong> (Rs. 1,44,000 total across 3 years) with no-cost EMI from Rs. 4,000/month or save 10% on one-time payment.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8 text-left">
              <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20">
                <span className="text-xs text-gray-300 uppercase font-semibold">Semester Plan</span>
                <div className="text-2xl font-extrabold text-white mt-1">₹24,000</div>
                <p className="text-xs text-gray-300 mt-2">Pay per semester across 6 terms. Total Rs. 1,44,000.</p>
              </div>

              <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-[#F26522]/50 relative">
                <div className="absolute -top-3 right-4 bg-[#F26522] text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                  Save 10%
                </div>
                <span className="text-xs text-gray-300 uppercase font-semibold">One-Time Full Pay</span>
                <div className="text-2xl font-extrabold text-white mt-1">₹1,29,600</div>
                <p className="text-xs text-gray-300 mt-2">Upfront lump-sum payment saves Rs. 14,400 immediately.</p>
              </div>

              <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20">
                <span className="text-xs text-gray-300 uppercase font-semibold">No-Cost EMI</span>
                <div className="text-2xl font-extrabold text-white mt-1">From ₹4,000<span className="text-xs font-normal">/mo</span></div>
                <p className="text-xs text-gray-300 mt-2">Flexible monthly financing with leading banking partners.</p>
              </div>
            </div>

            <div className="bg-white/10 rounded-2xl p-4 mb-8 text-xs text-gray-200 text-center max-w-xl mx-auto">
              ✨ <strong>Scholarship Note:</strong> Up to 20% scholarship for defense personnel, differently-abled (Divyang) candidates, Manipal alumni, and merit holders. Non-refundable application fee: Rs. 500.
            </div>

            <div className="flex flex-wrap justify-center gap-4">
              <button
                onClick={() => handleOpenLeadModal('muj_bba_fees_cta', 'Check Semester Fee & EMI Terms', 'Instant counsellor confirmation of exact fee slabs and discount options.')}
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
                Manipal University Jaipur provides comprehensive career readiness infrastructure designed to transition undergraduate learners smoothly into high-growth corporate careers.
              </p>
              <ul className="space-y-3.5 text-sm text-gray-700">
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>AI-Powered Placement Portal:</strong> Automated resume builder, keyword matching, and skill gap analysis to tailor applications to target recruiters.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Simulated Mock Interviews:</strong> Expert-led behavioral, functional, and group discussion mock sessions with actionable feedback.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Virtual Job Fairs &amp; Placement Drives:</strong> Regular campus placement drives hosted by leading IT, banking, and consulting partners.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>1,50,000+ Manipal Alumni Network:</strong> Connect with senior business leaders, startup founders, and global corporate professionals for referrals.</span>
                </li>
              </ul>
            </div>
            <div className="bg-gray-50 p-8 rounded-3xl border border-gray-200 shadow-sm text-center">
              <Briefcase className="w-12 h-12 text-[#F26522] mx-auto mb-3" />
              <h4 className="font-bold text-gray-900 text-lg">Corporate Career Readiness</h4>
              <p className="text-xs text-gray-600 mt-2 mb-6">
                Empowering BBA students with industry-relevant electives, capstone portfolios, and comprehensive placement coaching.
              </p>
              <div className="bg-white p-4 rounded-2xl border border-gray-200 text-left text-xs text-gray-600 space-y-2">
                <div className="flex justify-between font-semibold text-gray-800">
                  <span>Placement Support Type:</span>
                  <span className="text-[#F26522]">Career Assistance</span>
                </div>
                <div className="flex justify-between">
                  <span>Global Alumni Network:</span>
                  <span className="font-semibold text-gray-800">1,50,000+ Alumni</span>
                </div>
                <div className="flex justify-between">
                  <span>Class Delivery:</span>
                  <span className="font-semibold text-gray-800">Weekend Live Classes (6-8 hrs/wk)</span>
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
          * Illustrative list of prominent recruiters in India, not a confirmed Manipal University Jaipur placement partner list.
        </p>
      </section>

      {/* 14. Student Proof (10 Testimonials) */}
      <section className="py-16 bg-white border-t border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-block bg-[#F26522]/10 text-[#F26522] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2">
              Learner Experiences
            </div>
            <h2 className="text-3xl font-extrabold text-gray-900">
              What Our Students Say (10 Testimonials)
            </h2>
            <div className="w-16 h-1 bg-[#F26522] mx-auto rounded-full my-3"></div>
            <p className="text-gray-600">
              Discover how learners accelerated their careers, balanced work with weekend classes, and achieved success with MUJ Online BBA.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonialsData.map((item, idx) => (
              <div 
                key={idx}
                className="bg-gray-50 border border-gray-200 rounded-3xl p-6 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 text-amber-400 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={15} fill="currentColor" />
                    ))}
                  </div>
                  <Quote className="w-8 h-8 text-[#F26522]/20 mb-2" />
                  <p className="text-xs sm:text-sm text-gray-700 leading-relaxed italic mb-6">
                    "{item.quote}"
                  </p>
                </div>

                <div className="pt-4 border-t border-gray-200 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#0C2340] text-white font-bold text-sm flex items-center justify-center shrink-0">
                    {item.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm">{item.name}</h4>
                    <p className="text-[11px] font-semibold text-[#F26522]">{item.role}</p>
                    <p className="text-[10px] text-gray-500">{item.programme}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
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
                Apply for the Online Bachelor of Business Administration (BBA) at Manipal University Jaipur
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
                  onClick={() => handleOpenLeadModal('muj_bba_final_cta_row', 'Get Details')}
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
                  <p className="text-xs">Our senior admission counsellor will contact you shortly with Manipal University Jaipur Online BBA details, fees, and eligibility.</p>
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
                      <option value="Human Resource Management">Human Resource Management (HRM)</option>
                      <option value="Entrepreneurship Management">Entrepreneurship Management</option>
                      <option value="Marketing">Marketing</option>
                      <option value="Finance and Accounting">Finance and Accounting</option>
                      <option value="Data Analytics">Data Analytics</option>
                      <option value="Retail and E-commerce">Retail and E-commerce</option>
                      <option value="Digital Marketing">Digital Marketing</option>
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
                    🔒 Your information is confidential. Our counsellor will confirm UGC-DEB approval, current MUJ fees and eligibility for you.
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
                  <Link to="/sikkim-manipal-university/online-bachelor-of-business-administration/" className="hover:text-[#F26522] transition-colors flex items-center justify-between font-semibold text-gray-900">
                    <span>Sikkim Manipal University (SMU) Online BBA</span>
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

            {/* Category 2: Manipal University Jaipur Degrees */}
            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200">
              <h4 className="font-bold text-[#0C2340] mb-3 flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-[#F26522]" />
                Manipal University Jaipur Degrees
              </h4>
              <ul className="space-y-2 text-xs text-gray-700">
                <li>
                  <Link to="/online-mba/manipal-jaipur-online-mba/" className="hover:text-[#F26522] transition-colors flex items-center justify-between font-semibold text-gray-900">
                    <span>MUJ Online MBA (Master of Business Administration)</span>
                    <ArrowRight className="w-3 h-3 text-gray-400" />
                  </Link>
                </li>
                <li>
                  <Link to="/online-mca/manipal-university-jaipur/" className="hover:text-[#F26522] transition-colors flex items-center justify-between font-semibold text-gray-900">
                    <span>MUJ Online MCA (Master of Computer Applications)</span>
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
                  <Link to="/arka-jain-university/online-bachelor-of-computer-applications/" className="hover:text-[#F26522] transition-colors flex items-center justify-between">
                    <span>Arka Jain University Online BCA</span>
                    <ArrowRight className="w-3 h-3 text-gray-400" />
                  </Link>
                </li>
                <li>
                  <Link to="/online-mba/sikkim-manipal-university-online-mba/" className="hover:text-[#F26522] transition-colors flex items-center justify-between">
                    <span>SMU Online MBA Programme</span>
                    <ArrowRight className="w-3 h-3 text-gray-400" />
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Appendix A: CRO and Google Ads Delivery Notes */}
      <section className="py-10 bg-slate-50 border-t border-slate-200 text-slate-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-200">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#F26522]">Marketing &amp; Campaign Reference</span>
                <h3 className="text-lg sm:text-xl font-extrabold text-[#0C2340]">Appendix A: CRO and Google Ads Delivery Notes</h3>
              </div>
              <span className="bg-emerald-50 text-emerald-700 text-xs font-semibold px-2.5 py-1 rounded-full border border-emerald-200">
                Verified Spec
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-slate-600">
              <div className="space-y-3">
                <div>
                  <strong className="text-slate-900 block font-bold">1. Meta Title</strong>
                  <p className="font-mono text-[11px] bg-slate-50 p-2 rounded border border-slate-200 text-slate-800">
                    Online Bachelor of Business Administration (BBA) from Manipal University Jaipur | Marvell
                  </p>
                </div>
                <div>
                  <strong className="text-slate-900 block font-bold">2. Meta Description</strong>
                  <p className="bg-slate-50 p-2 rounded border border-slate-200 text-slate-800">
                    Explore the UGC-entitled Online Bachelor of Business Administration (BBA) from Manipal University Jaipur. Check fees, eligibility and specializations. Free counselling from Marvell Education.
                  </p>
                </div>
                <div>
                  <strong className="text-slate-900 block font-bold">3. URL Slug</strong>
                  <p className="font-mono text-[11px] text-blue-600 font-semibold">/manipal-university-jaipur/online-bachelor-of-business-administration/</p>
                </div>
                <div>
                  <strong className="text-slate-900 block font-bold">4. Primary Keywords (Monthly Searches, India)</strong>
                  <ul className="list-disc pl-4 space-y-0.5 mt-1 text-slate-700">
                    <li><span className="font-semibold text-slate-900">manipal university jaipur online bba</span> (60)</li>
                    <li><span className="font-semibold text-slate-900">muj online bba</span> (50)</li>
                    <li><span className="font-semibold text-slate-900">manipal university online bba</span> (100)</li>
                    <li><span className="font-semibold text-slate-900">manipal online bba</span> (400)</li>
                    <li className="font-bold text-[#F26522] mt-1">Total Primary Demand: 610/month</li>
                  </ul>
                </div>
                <div>
                  <strong className="text-slate-900 block font-bold">5. Secondary Keywords</strong>
                  <ul className="list-disc pl-4 space-y-0.5 mt-1 text-slate-700">
                    <li>manipal university jaipur online bba fees (70)</li>
                    <li>manipal university online bba fees (100)</li>
                    <li>manipal online bba fees (100)</li>
                    <li>muj online bba fees (10)</li>
                    <li className="font-bold text-[#F26522] mt-1">Total Secondary Demand: 280/month</li>
                  </ul>
                </div>
                <div>
                  <strong className="text-slate-900 block font-bold">6. LSI Keywords</strong>
                  <p className="text-slate-500">None above the 10-search floor in Ahrefs India.</p>
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <strong className="text-slate-900 block font-bold">7. Full-Name Semantic Terms (Entity Clarity)</strong>
                  <p className="bg-slate-50 p-2 rounded border border-slate-200 text-slate-800 leading-relaxed">
                    <span className="italic font-medium">"online bachelor of business administration manipal university jaipur"</span> and <span className="italic font-medium">"manipal university jaipur bachelor of business administration online"</span> — systematically utilized in H1, section headings, and FAQs for entity clarity. Abbreviations carry organic traffic due to search volume.
                  </p>
                </div>
                <div>
                  <strong className="text-slate-900 block font-bold">8. Routing &amp; Risk Notes (Google Ads Negative Keywords)</strong>
                  <div className="bg-amber-50 border border-amber-200 p-2.5 rounded-lg text-amber-900 text-[11px] leading-relaxed">
                    <span className="font-bold block mb-1">⚠️ Paid Search Negative Keyword Warning:</span>
                    "manipal online bba" (400) and "manipal online bba fees" (100) are ambiguous with MAHE's BBA (Honours). The hero clearly names MUJ. Add <strong>'MAHE'</strong> and <strong>'honours'</strong> as negative keywords in Google Ads campaigns. Direct MUJ-branded demand is small (~120 searches), so most traffic funnels from the hub page and generic terms.
                  </div>
                </div>
                <div>
                  <strong className="text-slate-900 block font-bold">9. Lead Form Fields (5 Fields Verified)</strong>
                  <p className="text-slate-700">Full Name, Mobile Number, Email, Highest Qualification, Preferred Specialization.</p>
                </div>
                <div>
                  <strong className="text-slate-900 block font-bold">10. Structured Data Schema</strong>
                  <p className="text-slate-700">Course schema with provider set to Manipal University Jaipur, plus FAQPage schema.</p>
                </div>
                <div>
                  <strong className="text-slate-900 block font-bold">11. Internal Linking Matrix</strong>
                  <p className="text-slate-700">Links configured to Online BBA Hub, peer universities (SMU BBA), and Manipal University Jaipur Online MBA &amp; MCA.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Required Advisory Disclaimer Footer Note */}
      <div className="bg-gray-900 text-gray-400 text-xs py-8 px-4 text-center border-t border-gray-800">
        <div className="max-w-4xl mx-auto leading-relaxed">
          Marvell Education is a higher education services and admission guidance company. We provide independent counselling support for select university programmes and are not an official university website. Manipal University Jaipur's name and trademarks belong to the university.
        </div>
      </div>

      {/* Floating / Mobile Sticky Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-200 px-4 py-2.5 sm:hidden shadow-lg flex items-center justify-between gap-2">
        <button
          onClick={() => handleOpenLeadModal('muj_bba_mobile_bar', 'Get Details')}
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

export default BbaMujPage;
