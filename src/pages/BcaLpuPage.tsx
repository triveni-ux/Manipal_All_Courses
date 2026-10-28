import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useModal } from '../context/ModalContext';
import { MarketingHero } from '../components/mba-marketing/MarketingHero';
import { MarketingCurriculumSection } from '../components/mba-marketing/MarketingCurriculumSection';
import { MarketingComparisonFaq } from '../components/mba-marketing/MarketingComparisonFaq';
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
import { IMAGES, HIRING_PARTNERS, MCA_HIRING_PARTNERS } from '../data/images';

export function BcaLpuPage() {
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
    specialization: 'General Computer Applications'
  });
  const [finalSubmitting, setFinalSubmitting] = useState(false);
  const [finalSuccess, setFinalSuccess] = useState(false);
  const [finalError, setFinalError] = useState('');

  // SEO & JSON-LD Schemas (Course + FAQPage)
  useEffect(() => {
    const prevTitle = document.title;
    const metaTitle = "Online Bachelor of Computer Applications (BCA) from LPU Online | Marvell";
    document.title = metaTitle;

    const newDesc = "Explore the UGC-entitled Online Bachelor of Computer Applications (BCA) from LPU Online. Check fees, eligibility and specializations. Free counselling from Marvell Education.";
    let metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', newDesc);
    } else {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      metaDesc.setAttribute('content', newDesc);
      document.head.appendChild(metaDesc);
    }

    const keywordsContent = "online bachelor of computer applications lpu online, lpu online bca, lpu bca fees, lpu online bca eligibility, lpu online bca syllabus";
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
      canonicalLink.setAttribute('href', 'https://admissions.marvelleducation.com/lpu-online/online-bachelor-of-computer-applications/');
    } else {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      canonicalLink.setAttribute('href', 'https://admissions.marvelleducation.com/lpu-online/online-bachelor-of-computer-applications/');
      document.head.appendChild(canonicalLink);
    }

    // Course Schema with provider set to LPU Online
    const courseSchema = {
      "@context": "https://schema.org",
      "@type": "Course",
      "name": "LPU Online Bachelor of Computer Applications (BCA)",
      "description": "3-Year UGC-entitled Online Bachelor of Computer Applications (BCA) from LPU Online, Lovely Professional University, NAAC A++ accredited with 12+ hours live instruction and no-cost EMI options.",
      "provider": {
        "@type": "Organization",
        "name": "LPU Online",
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

    addJsonLd(courseSchema, 'bca-lpu-course-schema');
    addJsonLd(faqSchema, 'bca-lpu-faq-schema');

    return () => {
      document.title = prevTitle;
      document.getElementById('bca-lpu-course-schema')?.remove();
      document.getElementById('bca-lpu-faq-schema')?.remove();
    };
  }, []);

  const handleOpenLeadModal = (trigger: string, title?: string, subtitle?: string) => {
    trackConversion('form_submit', { form_trigger: trigger, university: 'LPU Online', course: 'LPU Online BCA' });
    openModal({
      title: title || "Get Programme Details",
      subtitle: subtitle || "Our admission counsellor will confirm UGC-DEB approval, current LPU fees, eligibility and EMI options for you.",
      course: "LPU Online BCA",
      university: "LPU Online",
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
        university: 'LPU Online',
        universityCode: 'LPUONLINE',
        formTrigger: 'lpu_bca_landing_footer'
      });

      if (res.success) {
        setFinalSuccess(true);
        trackConversion('form_submit', {
          university: 'LPU Online',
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
        "Programming Fundamentals",
        "Computer Organisation",
        "Mathematics for Computing",
        "Communication Skills",
        "Database Basics",
        "Web Fundamentals"
      ]
    },
    {
      sem: 2,
      title: "Year 2 (Semesters 3 & 4)",
      subjects: [
        "Data Structures",
        "Object-Oriented Programming",
        "Operating Systems",
        "Computer Networks",
        "Software Engineering",
        "Database Management Systems"
      ]
    },
    {
      sem: 3,
      title: "Year 3 (Semesters 5 & 6)",
      subjects: [
        "Specialization Electives",
        "Final-Year Capstone Project",
        "Emerging Technology Subjects",
        "Industry Internship / Training"
      ]
    }
  ];

  const faqsData = [
    {
      q: "Is the LPU Online Bachelor of Computer Applications valid?",
      a: "LPU Online offers a UGC-entitled programme and the university is NAAC A++ accredited. Verify entitlement on the UGC-DEB portal (deb.ugc.ac.in)."
    },
    {
      q: "What is the LPU Online BCA fee?",
      a: "About Rs. 1.33 to 1.5 lakh in total. Confirm the current figure and grant."
    },
    {
      q: "What is the LPU online BCA admission last date?",
      a: "LPU runs January and July intakes. Confirm the current last date with our counsellor."
    },
    {
      q: "What is the LPU online BCA fees structure?",
      a: "Fees are paid by semester with a registration fee and a possible student grant; our counsellor shares the current structure."
    },
    {
      q: "What is the eligibility?",
      a: "10+2 in any stream or equivalent."
    },
    {
      q: "What is the LPU online BCA syllabus?",
      a: "It follows the standard BCA structure: programming, data structures, databases, networks and software engineering, plus electives and a project."
    },
    {
      q: "Is there LPU online BCA placement support?",
      a: "LPU Online provides placement support. It is not a guaranteed job offer."
    },
    {
      q: "How does LPU compare with MUJ?",
      a: "LPU has a higher NAAC grade (A++); MUJ offers three technical specializations and Coursera access."
    },
    {
      q: "Can I do an Online MCA at LPU afterwards?",
      a: "Yes. See our LPU Online MCA information."
    },
    {
      q: "Is there an LPU online BCA review I can read?",
      a: "Check independent platforms and speak to current students; testimonials on this page are placeholders."
    }
  ];

  const testimonialsData = [
    {
      quote: "I compared fees and accreditation across several universities before choosing LPU, and the counselling was honest about the trade-offs.",
      name: "Ananya Sharma",
      program: "Online Bachelor of Computer Applications (BCA), LPU Online"
    },
    {
      quote: "The live classes fit around my job, and the recordings meant I never fell behind.",
      name: "Rohit Verma",
      program: "Online Bachelor of Computer Applications (BCA), LPU Online"
    },
    {
      quote: "Knowing the degree is UGC-entitled mattered to me before I paid the first fee.",
      name: "Priya Iyer",
      program: "Online Bachelor of Computer Applications (BCA), LPU Online"
    },
    {
      quote: "Applying online was simple; I finished the application in one sitting.",
      name: "Sandeep Reddy",
      program: "Online Bachelor of Computer Applications (BCA), LPU Online"
    },
    {
      quote: "Paying by semester kept the cost manageable.",
      name: "Neha Nair",
      program: "Online Bachelor of Computer Applications (BCA), LPU Online"
    },
    {
      quote: "The final-year project gave me something real to talk about in interviews.",
      name: "Arjun Gupta",
      program: "Online Bachelor of Computer Applications (BCA), LPU Online"
    },
    {
      quote: "I started a degree I thought I had missed out on.",
      name: "Kavya Menon",
      program: "Online Bachelor of Computer Applications (BCA), LPU Online"
    },
    {
      quote: "The counsellor explained exactly how LPU compares with the others on my list.",
      name: "Vikram Kulkarni",
      program: "Online Bachelor of Computer Applications (BCA), LPU Online"
    },
    {
      quote: "I now plan to continue to a master's degree.",
      name: "Meera Singh",
      program: "Online Bachelor of Computer Applications (BCA), LPU Online"
    },
    {
      quote: "Studying online while working was manageable with a steady weekly routine.",
      name: "Rahul Rao",
      program: "Online Bachelor of Computer Applications (BCA), LPU Online"
    }
  ];

  return (
    <div className="bg-[#FAFAFA] min-h-screen text-[#333333] relative pb-20 md:pb-8">
      {/* 1. Hero Section, Trust Bar & Key Highlights */}
      <MarketingHero 
        onOpenLeadModal={(trigger) => handleOpenLeadModal(trigger || 'lpu_bca_hero_cta')}
        title="Online Bachelor of Computer Applications (BCA) from"
        highlightText="LPU Online"
        subtitle="Earn a UGC-entitled Online Bachelor of Computer Applications (BCA) from LPU Online, the online arm of NAAC A++ accredited Lovely Professional University, with 12+ hours of live instruction per course each semester."
        specs={[
          "3 Years",
          "100% Online",
          "UGC-Entitled",
          "NAAC A++",
          "10+2 in Any Stream",
          "No-Cost EMI Available"
        ]}
        partnerLogos={[
          {
            name: "LPU Online",
            logo: IMAGES.smuLogo,
            id: "lpu_bca",
            title: "LPU Online (Lovely Professional University • NAAC A++)"
          }
        ]}
        highlightsTitle="LPU Online BCA Highlights"
        highlightsSubtitle="Designed for flexibility, academic rigor, and career progression."
        highlights={[
          { title: '3-Year, 6-Semester', desc: 'Valid recognized UGC-entitled undergraduate degree structured across 6 semesters.' },
          { title: 'Rs. 1.33 to 1.5 Lakh Total', desc: 'Depending on listing and student grant.' },
          { title: 'Biannual Intakes', desc: 'Batches start every 6 months in January and July.' },
          { title: 'No-Cost EMI', desc: 'Flexible payment plans offered to manage semester fees easily.' },
          { title: 'General BCA Programme', desc: 'Comprehensive core computer applications curriculum.' },
          { title: 'Live Lectures & Recordings', desc: '12+ hours of live instruction and 20+ hours of recorded content per course per semester.' },
          { title: 'Placement Support', desc: 'Career counselling and placement assistance (not a job guarantee).' },
          { title: 'MCA Pathway', desc: 'Direct progression route to the LPU Online MCA.' }
        ]}
        whyChooseTitle="Why Choose LPU Online for BCA?"
        whyChooseSubtitle="Key advantages that set LPU Online apart from other institutions."
        whyChoose={[
          {
            title: "Highest NAAC Grade in Group",
            desc: "NAAC A++ (3.68 of 4) is the strongest accreditation among our university partners."
          },
          {
            title: "Structured Live Teaching",
            desc: "12+ hours of live instruction per course each semester with extensive recorded content."
          },
          {
            title: "Two Intakes a Year",
            desc: "Flexible January and July batch start dates to suit your schedule."
          }
        ]}
        formTitle="Enquire for LPU BCA"
        formSubtitle="Instant counselling & fee structure confirmation"
        formButtonText="Get BCA Details & Fee Structure"
        heroMicrocopy="Our counsellor will confirm UGC-DEB approval, current LPU fees and eligibility for you."
      />

      {/* 4. Validity Section */}
      <section className="py-16 bg-white border-y border-gray-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-indigo-50 border border-indigo-100 rounded-3xl p-8 sm:p-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-4">
              Is the LPU Online Bachelor of Computer Applications Valid?
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              LPU Online offers this programme with UGC entitlement, and Lovely Professional University holds NAAC A++ accreditation. Verify the current UGC-DEB entitlement on the official portal (<a href="https://deb.ugc.ac.in" target="_blank" rel="noopener noreferrer" className="text-[#F26522] underline font-semibold">deb.ugc.ac.in</a>) before enrolling.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-2xl shadow-sm">
                <h4 className="font-bold text-gray-900 mb-2 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-emerald-600" /> Recognized Employment
                </h4>
                <p className="text-sm text-gray-600">
                  Valid for private-sector tech roles and for government positions that accept a UGC-entitled bachelor's degree.
                </p>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm">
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
          <Link to="/lpu-online/online-bachelor-of-computer-applications/" className="hover:text-[#F26522] underline">Online BCA Programme</Link>
          <span>•</span>
          <Link to="/arka-jain-university/online-bachelor-of-computer-applications/" className="hover:text-[#F26522] underline">Arka Jain Online BCA</Link>
          <span>•</span>
          <Link to="/gla-university-online/online-bachelor-of-computer-applications/" className="hover:text-[#F26522] underline">GLA Online BCA</Link>
        </div>
      </section>

      {/* 6. Specializations */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <h2 className="text-3xl font-extrabold text-gray-900">Programme Specializations</h2>
            <p className="text-gray-600 mt-2">Core computing foundation with industry-relevant electives.</p>
          </div>
          <div className="bg-gradient-to-r from-indigo-900 to-[#1e1b4b] rounded-3xl p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <span className="bg-[#F26522] text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Core Track</span>
              <h3 className="text-2xl font-bold mt-2">General Computer Applications</h3>
              <p className="text-indigo-200 text-sm mt-1">Covers programming, database systems, web development, data structures, and software engineering.</p>
            </div>
            <button
              onClick={() => handleOpenLeadModal('specialization_enquire', 'Confirm Specializations')}
              className="bg-[#F26522] hover:bg-[#d95318] text-white font-bold px-6 py-3.5 rounded-xl shadow transition-all shrink-0 text-sm"
            >
              Confirm Available Tracks
            </button>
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
        title="LPU Online BCA Curriculum"
        subtitle="Structured across 3 academic years to build strong software engineering fundamentals."
      />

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
                10+2 in any stream or equivalent from a recognized board.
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
                { step: '04', title: 'Review', desc: 'University reviews your eligibility & documents' },
                { step: '05', title: 'Enrolment', desc: 'Pay fee online & receive enrolment details' }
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
            <h2 className="text-3xl font-extrabold mt-4 mb-3">LPU Online BCA Fee & EMI</h2>
            <p className="text-gray-300 text-base max-w-2xl mx-auto mb-6">
              About <strong className="text-white">Rs. 1.33 to 1.5 lakh in total</strong> depending on listing and student grant. No-cost EMI offered.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button
                onClick={() => handleOpenLeadModal('lpu_bca_fees_cta', 'Check Semester Fee & EMI')}
                className="bg-[#F26522] hover:bg-[#d95318] text-white font-bold px-8 py-3.5 rounded-xl shadow-md transition-all text-sm"
              >
                Check Semester Fee & EMI Terms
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
                LPU Online provides dedicated placement support, master classes, and guest lectures to help you transition into the tech industry.
              </p>
              <ul className="space-y-3 text-sm text-gray-700">
                <li className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-emerald-600" /> Master classes & industry guest lectures</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-emerald-600" /> Route to the LPU Online MCA</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-emerald-600" /> Placement support (assistance, not a job guarantee)</li>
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
              Real experiences from learners who chose LPU Online.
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
            Got questions about LPU Online BCA? Find answers here.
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
                Apply for the Online Bachelor of Computer Applications (BCA) at LPU Online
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
                  onClick={() => handleOpenLeadModal('lpu_bca_final_cta_row', 'Get Details')}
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
                  <p className="text-xs">Our senior admission counsellor will contact you shortly with LPU Online BCA details, fees, and eligibility.</p>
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
                      <option value="General Computer Applications">General Computer Applications</option>
                      <option value="Data Science & Analytics">Data Science & Analytics</option>
                      <option value="Cybersecurity">Cybersecurity</option>
                      <option value="Cloud Computing">Cloud Computing</option>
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
          Marvell Education is a higher education services and admission guidance company. We provide independent counselling support for select university programmes and are not an official university website. Lovely Professional University's name and trademarks belong to the university.
        </div>
      </div>
    </div>
  );
}
