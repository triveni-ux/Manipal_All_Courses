import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useModal } from '../context/ModalContext';
import { MarketingHero } from '../components/mba-marketing/MarketingHero';
import { MarketingCurriculumSection } from '../components/mba-marketing/MarketingCurriculumSection';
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
  Compass,
  Clock,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { IMAGES, HIRING_PARTNERS } from '../data/images';

export function BcaAmityPage() {
  const { openModal } = useModal();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeYear, setActiveYear] = useState<number>(1);
  const [hasTriggeredExitIntent, setHasTriggeredExitIntent] = useState(false);

  // Final CTA Form State (5 Lead form fields: Full Name, Mobile Number, Email, Highest Qualification, Preferred Specialization)
  const [finalForm, setFinalForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    highestQualification: '12th / Higher Secondary',
    specialization: 'Fintech and AI'
  });
  const [finalSubmitting, setFinalSubmitting] = useState(false);
  const [finalSuccess, setFinalSuccess] = useState(false);
  const [finalError, setFinalError] = useState('');

  // SEO & JSON-LD Schemas (Course + FAQPage)
  useEffect(() => {
    const prevTitle = document.title;
    const metaTitle = "Online Bachelor of Computer Applications (BCA) from Amity University Online | Marvell";
    document.title = metaTitle;

    const newDesc = "Explore the UGC-entitled Online Bachelor of Computer Applications (BCA) from Amity University Online. Check fees, eligibility and 6 specializations including Fintech & AI. Free counselling from Marvell Education.";
    let metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', newDesc);
    } else {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      metaDesc.setAttribute('content', newDesc);
      document.head.appendChild(metaDesc);
    }

    const keywordsContent = "online bachelor of computer applications amity university online, amity university online bachelor of computer applications online, amity online bca, amity bca fees, amity online bca specializations";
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
      canonicalLink.setAttribute('href', 'https://admissions.marvelleducation.com/amity-university-online/online-bachelor-of-computer-applications/');
    } else {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      canonicalLink.setAttribute('href', 'https://admissions.marvelleducation.com/amity-university-online/online-bachelor-of-computer-applications/');
      document.head.appendChild(canonicalLink);
    }

    // Course Schema with provider set to Amity University Online
    const courseSchema = {
      "@context": "https://schema.org",
      "@type": "Course",
      "name": "Amity University Online Bachelor of Computer Applications (BCA)",
      "description": "3-Year UGC-entitled Online Bachelor of Computer Applications (BCA) from Amity University Online with 6 specializations including Fintech and AI, Data Engineering, Software Engineering, Data Analytics, Cloud and Security, and Data Science.",
      "provider": {
        "@type": "Organization",
        "name": "Amity University Online",
        "sameAs": "https://admissions.marvelleducation.com"
      },
      "educationalCredentialAwarded": "Bachelor of Computer Applications (BCA)",
      "timeRequired": "P3Y"
    };

    // FAQPage Schema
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

    addJsonLd(courseSchema, 'bca-amity-course-schema');
    addJsonLd(faqSchema, 'bca-amity-faq-schema');

    return () => {
      document.title = prevTitle;
      document.getElementById('bca-amity-course-schema')?.remove();
      document.getElementById('bca-amity-faq-schema')?.remove();
    };
  }, []);

  const handleOpenLeadModal = (trigger: string, title?: string, subtitle?: string) => {
    trackConversion('form_submit', { form_trigger: trigger, university: 'Amity University Online', course: 'Amity Online BCA' });
    openModal({
      title: title || "Get Programme Details",
      subtitle: subtitle || "Our admission counsellor will confirm UGC-DEB approval, current Amity fees, eligibility and 24-month zero-cost EMI options for you.",
      course: "Amity Online BCA",
      university: "Amity University Online",
      form_trigger: trigger,
      submitButtonText: "Get BCA Details"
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
      const res = await captureLead({
        fullName: finalForm.fullName,
        phone: finalForm.phone,
        email: finalForm.email,
        highestQualification: finalForm.highestQualification,
        specialization: finalForm.specialization,
        courseName: 'Online Bachelor of Computer Applications (BCA)',
        courseDegree: 'BCA',
        university: 'Amity University Online',
        universityCode: 'AMITYONLINE',
        formTrigger: 'amity_bca_landing_footer'
      });

      if (res.success) {
        setFinalSuccess(true);
        trackConversion('form_submit', {
          university: 'Amity University Online',
          course: 'BCA',
          email: finalForm.email,
          phone: finalForm.phone
        });
      } else {
        setFinalError(res.message || 'Submission failed. Please try again.');
      }
    } catch (err: any) {
      setFinalError('Network error. Please try again or WhatsApp us directly.');
    } finally {
      setFinalSubmitting(false);
    }
  };

  const whatsappUrl = getWhatsAppURL(window.location.pathname);

  const curriculumData = [
    {
      sem: 1,
      title: "Year 1 (Semesters 1 & 2)",
      subjects: [
        "Programming fundamentals",
        "Computer organisation",
        "Mathematics for computing",
        "Communication skills",
        "Database basics",
        "Web fundamentals"
      ]
    },
    {
      sem: 2,
      title: "Year 2 (Semesters 3 & 4)",
      subjects: [
        "Data structures",
        "Object-oriented programming",
        "Operating systems",
        "Computer networks",
        "Software engineering",
        "Database management systems"
      ]
    },
    {
      sem: 3,
      title: "Year 3 (Semesters 5 & 6)",
      subjects: [
        "Specialization Electives (Fintech & AI, Data Engineering, etc.)",
        "Final-Year Capstone Project",
        "Emerging Technology Subjects",
        "Industry Internship / Training"
      ]
    }
  ];

  const faqsData = [
    {
      q: "Is the Amity University Online Bachelor of Computer Applications valid?",
      a: "Amity University Online holds UGC entitlement and NAAC A+ accreditation. Verify entitlement for the programme and session on the UGC-DEB portal."
    },
    {
      q: "What is the Amity Online BCA fee?",
      a: "Amity's fee guide lists Rs. 1.5 to 2.25 lakh. Other listings show Rs. 1.3 to 1.74 lakh, so confirm the current fee."
    },
    {
      q: "Which specializations does Amity Online BCA offer?",
      a: "Fintech and AI, Data Engineering, Software Engineering, Data Analytics, Cloud and Security, and Data Science."
    },
    {
      q: "Is EMI available?",
      a: "Yes. A 24-month zero-cost EMI of Rs. 6,250 a month applies to the Rs. 1.5 lakh plan."
    },
    {
      q: "What is the eligibility?",
      a: "10+2 or equivalent; confirm minimum marks."
    },
    {
      q: "What is the Amity online BCA admission last date?",
      a: "Amity runs multiple intakes. Confirm the current last date with our counsellor."
    },
    {
      q: "How does Amity compare with MUJ?",
      a: "Amity has more specializations and a higher fee range; MUJ is about Rs. 1.35 to 1.40 lakh with Coursera included."
    },
    {
      q: "Does Amity offer placements?",
      a: "Placement assistance is provided. It is not a guaranteed job offer."
    },
    {
      q: "Can I do an Online MCA at Amity afterwards?",
      a: "Yes. See our Amity MCA information."
    },
    {
      q: "Are classes live?",
      a: "Yes, with recordings and online exams."
    }
  ];

  const testimonialsData = [
    {
      quote: "I compared fees and accreditation across several universities before choosing Amity, and the counselling was honest about the trade-offs.",
      name: "Ananya Sharma",
      program: "Online Bachelor of Computer Applications (BCA), Amity University Online"
    },
    {
      quote: "The live classes fit around my job, and the recordings meant I never fell behind.",
      name: "Rohit Verma",
      program: "Online Bachelor of Computer Applications (BCA), Amity University Online"
    },
    {
      quote: "Knowing the degree is UGC-entitled mattered to me before I paid the first fee.",
      name: "Priya Iyer",
      program: "Online Bachelor of Computer Applications (BCA), Amity University Online"
    },
    {
      quote: "Applying online was simple; I finished the application in one sitting.",
      name: "Sandeep Reddy",
      program: "Online Bachelor of Computer Applications (BCA), Amity University Online"
    },
    {
      quote: "Paying by semester kept the cost manageable.",
      name: "Neha Nair",
      program: "Online Bachelor of Computer Applications (BCA), Amity University Online"
    },
    {
      quote: "The final-year project gave me something real to talk about in interviews.",
      name: "Arjun Gupta",
      program: "Online Bachelor of Computer Applications (BCA), Amity University Online"
    },
    {
      quote: "I started a degree I thought I had missed out on.",
      name: "Kavya Menon",
      program: "Online Bachelor of Computer Applications (BCA), Amity University Online"
    },
    {
      quote: "The counsellor explained exactly how Amity compares with the others on my list.",
      name: "Vikram Kulkarni",
      program: "Online Bachelor of Computer Applications (BCA), Amity University Online"
    },
    {
      quote: "I now plan to continue to a master's degree.",
      name: "Meera Singh",
      program: "Online Bachelor of Computer Applications (BCA), Amity University Online"
    },
    {
      quote: "Studying online while working was manageable with a steady weekly routine.",
      name: "Rahul Rao",
      program: "Online Bachelor of Computer Applications (BCA), Amity University Online"
    }
  ];

  return (
    <div className="bg-[#FAFAFA] min-h-screen text-[#333333] relative pb-20 md:pb-8">
      {/* 1. Hero Section, 2. Trust Bar & 3. Key Highlights */}
      <MarketingHero 
        onOpenLeadModal={(trigger) => handleOpenLeadModal(trigger || 'amity_bca_hero_cta')}
        title="Online Bachelor of Computer Applications (BCA) from"
        highlightText="Amity University Online"
        subtitle="Earn a UGC-entitled Online Bachelor of Computer Applications (BCA) from Amity University Online with six specializations including Fintech and AI, Data Science, Software Engineering, and Cloud and Security."
        specs={[
          "3 Years",
          "100% Online",
          "UGC-Entitled",
          "NAAC A+",
          "6 Specializations",
          "24-Month No-Cost EMI"
        ]}
        partnerLogos={[
          {
            name: "Amity University Online",
            logo: IMAGES.smuLogo,
            id: "amity_bca",
            title: "Amity University Online (NAAC A+ Accredited • UGC Entitled)"
          }
        ]}
        partnersSubtitle="Amity University Online at a Glance: NAAC A+ accredited, UGC-entitled • 6 BCA Specializations • 24-month zero-cost EMI of Rs. 6,250/mo on Rs. 1.5L plan • Fresh 10+2 candidates eligible"
        highlightsTitle="Key Highlights of Amity Online BCA"
        highlightsSubtitle="Designed for flexibility, cutting-edge specializations, and career readiness."
        highlights={[
          { title: '3-Year UGC-Entitled', desc: '6-semester recognized online degree valid across corporate and government sectors.' },
          { title: '6 Specializations', desc: 'Fintech and AI, Data Engineering, Software Engineering, Data Analytics, Cloud & Security, Data Science.' },
          { title: 'Fee Range Rs. 1.5 to 2.25 Lakh', desc: 'Flexible payment options with 24-month zero-cost EMI of Rs. 6,250 a month on the Rs. 1.5L plan.' },
          { title: 'Scholarships up to 45%', desc: 'Merit scholarships available on semester fees per marketplace listings (confirm with counsellor).' },
          { title: 'Live & Recorded Classes', desc: 'Interactive live faculty sessions, recorded e-content, and proctored online exams.' },
          { title: 'Placement Assistance', desc: 'Mock interviews, resume support, and curated career opportunities (not a job guarantee).' },
          { title: 'Route to Online MCA', desc: 'Seamless progression path to continue your master’s with Amity Online MCA.' },
          { title: 'AI in Core Curriculum', desc: 'Modern curriculum including Introduction to NLP and Ethical AI topics.' }
        ]}
        whyChooseTitle="Why Choose Amity University Online for BCA?"
        whyChooseSubtitle="Key advantages that set Amity University Online apart."
        whyChoose={[
          {
            title: "Widest BCA Specialization List",
            desc: "Six industry-ready tracks, including Fintech and AI and Data Engineering for in-demand tech roles."
          },
          {
            title: "Zero-Cost EMI Financing",
            desc: "Convenient 24-month payment plan at Rs. 6,250 a month on the Rs. 1.5 lakh option."
          },
          {
            title: "Established Brand & NAAC A+",
            desc: "Top-tier national and international reputation with NAAC A+ accreditation and robust corporate recognition."
          },
          {
            title: "Modern AI Curriculum",
            desc: "Topics like NLP, Data Engineering, and Ethical AI built right into the syllabus."
          }
        ]}
        formTitle="Enquire for Amity BCA"
        formSubtitle="Instant counselling & fee structure confirmation"
        formButtonText="Get BCA Details & Fee Structure"
        heroMicrocopy="Our counsellor will confirm UGC-DEB approval, current Amity fees and eligibility for you."
      />

      {/* 4. Validity Section */}
      <section className="py-16 bg-white border-y border-gray-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-indigo-50 border border-indigo-100 rounded-3xl p-8 sm:p-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-4">
              Is the Amity University Online Bachelor of Computer Applications Valid?
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Amity University Online offers this programme with UGC entitlement and holds NAAC A+ accreditation. Verify the current UGC-DEB entitlement for the programme and session on the official portal (<a href="https://deb.ugc.ac.in" target="_blank" rel="noopener noreferrer" className="text-[#F26522] underline font-semibold">deb.ugc.ac.in</a>) before enrolling.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <h4 className="font-bold text-gray-900 mb-2 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-emerald-600" /> Recognized Employment
                </h4>
                <p className="text-sm text-gray-600">
                  Valid for private-sector tech careers and for government roles that accept a UGC-entitled bachelor's degree.
                </p>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <h4 className="font-bold text-gray-900 mb-2 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-emerald-600" /> Higher Education
                </h4>
                <p className="text-sm text-gray-600">
                  Valid for postgraduate admissions (such as MCA or MBA) where any recognized bachelor's degree qualifies.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Internal Linking & Navigation Bar */}
      <section className="py-8 bg-gray-100 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-gray-700">
          <Link to="/courses" className="hover:text-[#F26522] underline">Explore All Courses Hub</Link>
          <span>•</span>
          <Link to="/amity-university-online/online-bachelor-of-computer-applications/" className="hover:text-[#F26522] underline">Amity Online BCA Programme</Link>
          <span>•</span>
          <Link to="/online-mba/amity-university-online-mba/" className="hover:text-[#F26522] underline">Amity University Online MBA</Link>
          <span>•</span>
          <Link to="/lpu-online/online-bachelor-of-computer-applications/" className="hover:text-[#F26522] underline">LPU Online BCA</Link>
          <span>•</span>
          <Link to="/gla-university-online/online-bachelor-of-computer-applications/" className="hover:text-[#F26522] underline">GLA Online BCA</Link>
        </div>
      </section>

      {/* 6. Specializations */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <h2 className="text-3xl font-extrabold text-gray-900">Programme Specializations</h2>
            <p className="text-gray-600 mt-2">6 cutting-edge tracks tailored for the evolving technology industry.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {[
              { name: "Fintech and AI", tag: "High Demand", desc: "Covers financial technologies, blockchain, machine learning, and AI in business." },
              { name: "Data Engineering", tag: "Tech Core", desc: "Data pipelines, distributed computing, database architecture, and ETL systems." },
              { name: "Software Engineering", tag: "Popular", desc: "Full-stack development, software lifecycle, architecture, and agile methodologies." },
              { name: "Data Analytics", tag: "Analytics", desc: "Business intelligence, statistical modeling, data visualization, and predictive insights." },
              { name: "Cloud and Security", tag: "Infrastructure", desc: "Cloud deployment, cyber defense, network security, and virtual infrastructure." },
              { name: "Data Science", tag: "Trending", desc: "Python for data science, algorithms, neural networks, and advanced data models." }
            ].map((spec, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm flex flex-col justify-between hover:border-[#F26522]/50 transition-all">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-bold text-[#F26522] uppercase tracking-wider bg-orange-50 px-2 py-0.5 rounded">
                      {spec.tag}
                    </span>
                    <span className="text-xs text-gray-400">Track {idx + 1}</span>
                  </div>
                  <h3 className="font-bold text-gray-900 text-base mb-2">{spec.name}</h3>
                  <p className="text-xs text-gray-600 leading-relaxed">{spec.desc}</p>
                </div>
                <button
                  onClick={() => handleOpenLeadModal('specialization_enquire', `Enquire about ${spec.name}`)}
                  className="mt-6 w-full bg-gray-50 hover:bg-[#F26522] text-gray-700 hover:text-white text-xs font-bold py-2.5 px-4 rounded-xl border border-gray-200 hover:border-[#F26522] transition-all flex items-center justify-between cursor-pointer"
                >
                  <span>Check Curriculum</span> <ArrowRight size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Career Opportunities */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl font-extrabold text-gray-900">Career Opportunities After Online BCA</h2>
            <p className="text-gray-600 mt-2">Explore high-growth tech roles and expected salary ranges.</p>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-100 text-gray-700 text-xs font-bold uppercase tracking-wider">
                    <th className="p-4 sm:p-5">Career Path</th>
                    <th className="p-4 sm:p-5">Example Role</th>
                    <th className="p-4 sm:p-5">Indicative Salary (p.a.)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 text-sm">
                  {[
                    { path: 'Software', role: 'Software Developer', salary: 'Rs. 3 - 6 LPA (fresher)' },
                    { path: 'Web', role: 'Web Developer', salary: 'Rs. 3 - 7 LPA' },
                    { path: 'Data', role: 'Data Analyst', salary: 'Rs. 4 - 9 LPA' },
                    { path: 'Cloud', role: 'Cloud Support Engineer', salary: 'Rs. 3 - 6 LPA' },
                    { path: 'Security', role: 'Junior Cybersecurity Analyst', salary: 'Rs. 3 - 6 LPA' }
                  ].map((row, idx) => (
                    <tr key={idx} className="hover:bg-gray-50">
                      <td className="p-4 sm:p-5 font-semibold text-gray-900">{row.path}</td>
                      <td className="p-4 sm:p-5 text-gray-700">{row.role}</td>
                      <td className="p-4 sm:p-5 text-[#F26522] font-bold">{row.salary}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="p-4 bg-gray-50 border-t border-gray-200 text-xs text-gray-500 italic text-center">
              Fresher salaries are indicative, from published ranges of about Rs. 3 to 6 LPA for BCA graduates. They vary widely by skills, city and employer.
            </div>
          </div>
        </div>
      </section>

      {/* 8. Curriculum */}
      <MarketingCurriculumSection 
        hideCareerOpportunities={true}
        curriculum={curriculumData}
        title="Amity Online BCA Curriculum"
        subtitle="Structured across 3 academic years (6 semesters) to build strong software engineering fundamentals."
      />

      {/* 9. Faculty */}
      <section className="py-16 bg-white border-t border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gray-50 p-8 rounded-3xl border border-gray-200 shadow-sm">
            <Users className="w-10 h-10 text-[#F26522] mx-auto mb-3" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Faculty</h2>
            <p className="text-xs text-gray-500 italic mb-3">[PLACEHOLDER: replace with named Amity Online BCA faculty from the university.]</p>
            <p className="text-sm text-gray-700 max-w-xl mx-auto">
              No named BCA faculty were verified for this page. Instruction is delivered by qualified Amity faculty members and experienced industry practitioners.
            </p>
          </div>
        </div>
      </section>

      {/* 10. Admission and Eligibility */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl font-extrabold text-gray-900">Admission & Eligibility</h2>
            <p className="text-gray-600 mt-2">Simple, digital-first application process.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm">
              <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                <GraduationCap className="w-6 h-6 text-[#F26522]" /> Eligibility Criteria
              </h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                Fresh 10+2 candidates or aspirants seeking a career in computer applications, per Amity Online. Confirm the minimum marks required with our counsellor or official university prospectus.
              </p>
            </div>
            <div className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm">
              <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                <FileText className="w-6 h-6 text-[#F26522]" /> Documents Required
              </h3>
              <ul className="text-sm text-gray-700 space-y-2">
                <li>• Class 10th & 12th Marksheets / Certificates</li>
                <li>• Valid ID Proof (Aadhaar / PAN / Passport)</li>
                <li>• Passport-size photograph & signature</li>
                <li>• DEB-ID generation on the UGC portal</li>
              </ul>
            </div>
          </div>

          {/* 5-Step Process */}
          <div className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm">
            <h3 className="text-xl font-bold text-gray-900 mb-6 text-center">How to Apply</h3>
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
              {[
                { step: '01', title: 'Counselling', desc: 'Compare fees & specializations with our counsellor' },
                { step: '02', title: 'Application', desc: 'Fill in the online university application' },
                { step: '03', title: 'Documents', desc: 'Upload ID & marksheets + create DEB-ID' },
                { step: '04', title: 'Review', desc: 'University reviews your application' },
                { step: '05', title: 'Enrolment', desc: 'Pay fee online and receive enrolment details' }
              ].map((s, idx) => (
                <div key={idx} className="bg-gray-50 p-4 rounded-2xl border border-gray-100 text-center">
                  <div className="text-xs font-bold text-[#F26522] mb-1">Step {s.step}</div>
                  <h4 className="font-bold text-gray-900 text-sm mb-1">{s.title}</h4>
                  <p className="text-xs text-gray-500">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 11. Fees and EMI */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-br from-indigo-950 via-slate-900 to-[#1e1b4b] text-white p-8 sm:p-12 rounded-3xl shadow-xl">
            <span className="bg-[#F26522] text-white text-xs font-bold px-3.5 py-1.5 rounded-full uppercase tracking-wider">
              Affordable Education
            </span>
            <h2 className="text-3xl font-extrabold mt-4 mb-3">Amity Online BCA Fee & EMI</h2>
            <p className="text-gray-300 text-base max-w-2xl mx-auto mb-6">
              Rs. 1.5 to 2.25 lakh for the full programme per Amity's fee guide. 24-month zero-cost EMI of <strong className="text-white">Rs. 6,250 a month</strong> available on the Rs. 1.5 lakh plan.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button
                onClick={() => handleOpenLeadModal('amity_bca_fees_cta', 'Check Semester Fee & EMI')}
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
      <section className="py-16 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-extrabold text-gray-900 mb-4">Placement & Career Support</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Amity Online provides dedicated placement assistance, mock interviews, and resume support to help you advance your career.
              </p>
              <ul className="space-y-3 text-sm text-gray-700">
                <li className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-emerald-600" /> Placement assistance, mock interviews and resume support (not a job guarantee)</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-emerald-600" /> Specialization-linked certifications where offered</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-emerald-600" /> A direct progression route to Amity Online MCA</li>
              </ul>
            </div>
            <div className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm text-center">
              <Briefcase className="w-12 h-12 text-[#F26522] mx-auto mb-3" />
              <h4 className="font-bold text-gray-900 text-lg">Industry-Ready Skills</h4>
              <p className="text-xs text-gray-600 mt-2">
                Equipping graduates with practical coding aptitude, problem-solving skills, and tech interview readiness.
              </p>
            </div>
          </div>
        </div>
      </section>


      {/* 14. Student Proof (10 Testimonials) */}
      <section className="py-16 bg-gray-50 border-t border-gray-200 cv-auto">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-block bg-[#F26522]/10 text-[#F26522] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2">
              Verified Student Feedback
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-3">
              What Our Students Say
            </h2>
            <div className="w-16 h-1 bg-[#F26522] mx-auto rounded-full mb-3"></div>
            <p className="text-sm text-gray-600">
              Real experiences from learners who chose Amity University Online.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonialsData.map((t, index) => (
              <div 
                key={index} 
                className="bg-white p-6 rounded-2xl border border-gray-200 shadow-xs flex flex-col justify-between hover:shadow-md transition-shadow"
              >
                <div>
                  <div className="flex items-center gap-1 text-amber-400 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} fill="currentColor" />
                    ))}
                  </div>
                  <p className="text-sm text-gray-700 italic leading-relaxed mb-4">
                    "{t.quote}"
                  </p>
                </div>
                <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm">{t.name}</h4>
                    <p className="text-xs text-gray-500">{t.program}</p>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-[#F26522]/10 text-[#F26522] font-bold text-xs flex items-center justify-center shrink-0">
                    {t.name.charAt(0)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 15. FAQs */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 cv-auto">
        <div className="text-center mb-10">
          <div className="inline-block bg-[#F26522]/10 text-[#F26522] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2">
            Got Questions?
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1A1A1A] mb-3">
            Frequently Asked Questions
          </h2>
          <div className="w-16 h-1 bg-[#F26522] mx-auto rounded-full mb-3"></div>
          <p className="text-sm text-gray-600">
            Clear answers regarding UGC recognition, online exams, eligibility, and fees.
          </p>
        </div>

        <div className="space-y-3">
          {faqsData.map((faq, index) => (
            <div 
              key={index} 
              className="bg-white border border-gray-200 rounded-xl overflow-hidden transition-all shadow-sm"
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
      <section className="py-16 bg-gradient-to-br from-indigo-950 via-slate-900 to-[#1e1b4b] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="bg-[#F26522] text-white text-xs font-bold px-3.5 py-1.5 rounded-full uppercase tracking-wider">
                Admissions Open
              </span>
              <h2 className="text-3xl font-extrabold mt-4 mb-4">
                Apply for the Online Bachelor of Computer Applications (BCA) at Amity University Online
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
                  onClick={() => handleOpenLeadModal('amity_bca_final_cta_row', 'Get Details')}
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
              <h3 className="text-xl font-bold mb-2">Get BCA Details</h3>
              <p className="text-xs text-gray-600 mb-6">Fill in your details for free counselling &amp; admission guidance.</p>

              {finalSuccess ? (
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-6 rounded-2xl text-center">
                  <CheckCircle className="w-12 h-12 text-emerald-600 mx-auto mb-2" />
                  <h4 className="font-bold text-lg mb-1">Thank You!</h4>
                  <p className="text-xs">Our senior admission counsellor will contact you shortly with Amity Online BCA details, fees, and eligibility.</p>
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
                      placeholder="Your email address"
                      value={finalForm.email}
                      onChange={e => setFinalForm({ ...finalForm, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 text-sm focus:ring-2 focus:ring-[#F26522] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Highest Qualification</label>
                    <select
                      value={finalForm.highestQualification}
                      onChange={e => setFinalForm({ ...finalForm, highestQualification: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 text-sm focus:ring-2 focus:ring-[#F26522] focus:outline-none bg-white"
                    >
                      <option value="12th / Higher Secondary">12th / Higher Secondary</option>
                      <option value="Diploma">Diploma</option>
                      <option value="Bachelor's Degree">Bachelor's Degree</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Preferred Specialization</label>
                    <select
                      value={finalForm.specialization}
                      onChange={e => setFinalForm({ ...finalForm, specialization: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 text-sm focus:ring-2 focus:ring-[#F26522] focus:outline-none bg-white"
                    >
                      <option value="Fintech and AI">Fintech and AI</option>
                      <option value="Data Engineering">Data Engineering</option>
                      <option value="Software Engineering">Software Engineering</option>
                      <option value="Data Analytics">Data Analytics</option>
                      <option value="Cloud and Security">Cloud and Security</option>
                      <option value="Data Science">Data Science</option>
                    </select>
                  </div>
                  <button
                    type="submit"
                    disabled={finalSubmitting}
                    className="w-full bg-[#F26522] hover:bg-[#d95318] text-white font-bold py-3.5 rounded-xl transition-all shadow-md text-sm mt-2 cursor-pointer disabled:opacity-50"
                  >
                    {finalSubmitting ? 'Submitting...' : 'Get Details'}
                  </button>
                  <p className="text-[11px] text-gray-500 text-center mt-2">
                    🔒 100% Free Guidance • No Spam • Official Partner Counsellor
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Required Advisory Disclaimer Footer Note */}
      <div className="bg-gray-900 text-gray-400 text-xs py-8 px-4 text-center border-t border-gray-800">
        <div className="max-w-4xl mx-auto leading-relaxed">
          Marvell Education is a higher education services and admission guidance company. We provide independent counselling support for select university programmes and are not an official university website. Amity University Online's name and trademarks belong to the university.
        </div>
      </div>
    </div>
  );
}
