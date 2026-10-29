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

export function BcaGlaPage() {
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
    const metaTitle = "Online Bachelor of Computer Applications (BCA) from GLA University Online | Marvell";
    document.title = metaTitle;

    const newDesc = "Explore the UGC-entitled Online Bachelor of Computer Applications (BCA) from GLA University Online. Check fees, eligibility and specializations. Free counselling from Marvell Education.";
    let metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', newDesc);
    } else {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      metaDesc.setAttribute('content', newDesc);
      document.head.appendChild(metaDesc);
    }

    const keywordsContent = "online bachelor of computer applications gla university online, gla university online bachelor of computer applications online, gla university online bca, gla online bca fees, gla bca eligibility";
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
      canonicalLink.setAttribute('href', 'https://admissions.marvelleducation.com/gla-university-online/online-bachelor-of-computer-applications/');
    } else {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      canonicalLink.setAttribute('href', 'https://admissions.marvelleducation.com/gla-university-online/online-bachelor-of-computer-applications/');
      document.head.appendChild(canonicalLink);
    }

    // Course Schema with provider set to GLA University Online
    const courseSchema = {
      "@context": "https://schema.org",
      "@type": "Course",
      "name": "GLA University Online Bachelor of Computer Applications (BCA)",
      "description": "3-Year UGC-entitled Online Bachelor of Computer Applications (BCA) from GLA University Online, Mathura, NAAC A+ accredited with affordable fee and flexible EMI options.",
      "provider": {
        "@type": "Organization",
        "name": "GLA University Online",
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

    addJsonLd(courseSchema, 'bca-gla-course-schema');
    addJsonLd(faqSchema, 'bca-gla-faq-schema');

    return () => {
      document.title = prevTitle;
      document.getElementById('bca-gla-course-schema')?.remove();
      document.getElementById('bca-gla-faq-schema')?.remove();
    };
  }, []);

  const handleOpenLeadModal = (trigger: string, title?: string, subtitle?: string) => {
    openModal({
      title: title || "Get Programme Details",
      subtitle: subtitle || "Our admission counsellor will confirm UGC-DEB approval, current GLA fees, eligibility and EMI options for you.",
      course: "GLA Online BCA",
      university: "GLA University Online",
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
        university: 'GLA University Online',
        universityCode: 'GLAONLINE',
        formTrigger: 'gla_bca_landing_footer'
      });

      if (res.success) {
        setFinalSuccess(true);
        trackConversion('form_submit', {
          university: 'GLA University Online',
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
        "Final-Year Project Work",
        "Emerging Technology Subjects",
        "Industry Internship / Training"
      ]
    }
  ];

  const faqsData = [
    {
      q: "Is the online bachelor of computer applications gla university online valid?",
      a: "GLA University Online is UGC-DEB entitled and NAAC A+ accredited. Verify on the UGC-DEB portal (deb.ugc.ac.in)."
    },
    {
      q: "What is the GLA University online BCA fees?",
      a: "About Rs. 99,500 in total per Careers360. Confirm the current figure, since another listing shows higher fees for GLA programmes."
    },
    {
      q: "What is the eligibility?",
      a: "10+2 or equivalent; confirm minimum marks with GLA Online."
    },
    {
      q: "Which specializations are offered?",
      a: "The general programme is listed; confirm others with the university."
    },
    {
      q: "Is EMI available?",
      a: "Confirm EMI options with our counsellor."
    },
    {
      q: "How does GLA compare with Arka Jain?",
      a: "Both are low-fee options; Arka Jain is listed at about Rs. 78,500 and GLA at about Rs. 99,500."
    },
    {
      q: "Does GLA offer placements?",
      a: "Placement assistance is provided. It is not a guaranteed job offer."
    },
    {
      q: "Can I do an Online MCA or MBA at GLA afterwards?",
      a: "Yes. See our GLA Online MCA and GLA University Online MBA information."
    },
    {
      q: "Are classes live?",
      a: "Live and recorded classes are reported; confirm schedule."
    },
    {
      q: "Does GLA offer an Online BBA?",
      a: "We could not verify an Online BBA at GLA, so this page covers the BCA only."
    }
  ];

  const testimonialsData = [
    {
      quote: "I compared fees and accreditation across several universities before choosing GLA, and the counselling was honest about the trade-offs.",
      name: "Ananya Sharma",
      program: "Online Bachelor of Computer Applications (BCA), GLA University Online"
    },
    {
      quote: "The live classes fit around my job, and the recordings meant I never fell behind.",
      name: "Rohit Verma",
      program: "Online Bachelor of Computer Applications (BCA), GLA University Online"
    },
    {
      quote: "Knowing the degree is UGC-entitled mattered to me before I paid the first fee.",
      name: "Priya Iyer",
      program: "Online Bachelor of Computer Applications (BCA), GLA University Online"
    },
    {
      quote: "Applying online was simple; I finished the application in one sitting.",
      name: "Sandeep Reddy",
      program: "Online Bachelor of Computer Applications (BCA), GLA University Online"
    },
    {
      quote: "Paying by semester kept the cost manageable.",
      name: "Neha Nair",
      program: "Online Bachelor of Computer Applications (BCA), GLA University Online"
    },
    {
      quote: "The final-year project gave me something real to talk about in interviews.",
      name: "Arjun Gupta",
      program: "Online Bachelor of Computer Applications (BCA), GLA University Online"
    },
    {
      quote: "I started a degree I thought I had missed out on.",
      name: "Kavya Menon",
      program: "Online Bachelor of Computer Applications (BCA), GLA University Online"
    },
    {
      quote: "The counsellor explained exactly how GLA compares with the others on my list.",
      name: "Vikram Kulkarni",
      program: "Online Bachelor of Computer Applications (BCA), GLA University Online"
    },
    {
      quote: "I now plan to continue to a master's degree.",
      name: "Meera Singh",
      program: "Online Bachelor of Computer Applications (BCA), GLA University Online"
    },
    {
      quote: "Studying online while working was manageable with a steady weekly routine.",
      name: "Rahul Rao",
      program: "Online Bachelor of Computer Applications (BCA), GLA University Online"
    }
  ];

  return (
    <div className="bg-[#FAFAFA] min-h-screen text-[#333333] relative pb-20 md:pb-8">
      {/* 1. Hero Section, Trust Bar & Key Highlights */}
      <MarketingHero 
        onOpenLeadModal={(trigger) => handleOpenLeadModal(trigger || 'gla_bca_hero_cta')}
        courseName="Online BCA"
        courseDegree="Bachelor of Computer Applications"
        universityName="GLA University Online"
        universityCode="GLA"
        title="Online Bachelor of Computer Applications (BCA) from"
        highlightText="GLA University Online"
        subtitle="Earn a UGC-entitled online bachelor of computer applications gla university online, Mathura, a NAAC A+ accredited university, for about Rs. 99,500 in total."
        specs={[
          "3 Years",
          "100% Online",
          "UGC-Entitled",
          "NAAC A+",
          "About Rs. 99,500 Total",
          "EMI Available"
        ]}
        partnerLogos={[
          {
            name: "GLA University Online",
            logo: IMAGES.glaOnlineLogo,
            id: "gla_bca",
            title: "GLA University Online, Mathura (NAAC A+ Accredited)"
          }
        ]}
        highlightsTitle="GLA University Online BCA Highlights"
        highlightsSubtitle="Designed for flexibility, career readiness, and academic excellence."
        highlights={[
          { title: '3-Year UGC-Entitled', desc: 'Valid recognized undergraduate degree structured across 6 semesters.' },
          { title: 'About Rs. 99,500 Total', desc: 'Affordable tuition fee per published sources (per Careers360).' },
          { title: 'Live & Recorded Classes', desc: 'Engaging interactive lectures and online examinations.' },
          { title: 'Eligibility: 10+2', desc: 'Open to eligible higher secondary passouts.' },
          { title: 'Placement Assistance', desc: 'Career counselling and placement assistance (not a job guarantee).' },
          { title: 'Final-Year Project', desc: 'Practical hands-on project work in the final year.' },
          { title: 'MCA Pathway', desc: 'A direct progression route to the GLA Online MCA.' },
          { title: 'Counsellor Confirmation', desc: 'Counsellor-led fee and eligibility confirmation before enrolment.' }
        ]}
        whyChooseTitle="Why Choose GLA University Online for BCA?"
        whyChooseSubtitle="Key advantages that set GLA University Online apart."
        whyChoose={[
          {
            title: "Low Published Fee",
            desc: "About Rs. 99,500 in total makes GLA one of the lower-fee options for a NAAC A+ accredited online degree."
          },
          {
            title: "NAAC A+ Accreditation",
            desc: "Renowned academic standards and quality assurance stated on published sources."
          },
          {
            title: "Direct MCA Route",
            desc: "Seamlessly transition into the GLA Online MCA programme upon graduation."
          }
        ]}
        formTitle="Enquire for GLA BCA"
        formSubtitle="Instant counselling & fee structure confirmation"
        formButtonText="Get BCA Details & Fee Structure"
        heroMicrocopy="Our counsellor will confirm UGC-DEB approval, current GLA fees and eligibility for you."
      />

      {/* 4. Validity Section */}
      <section className="py-16 bg-white border-y border-gray-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-indigo-50 border border-indigo-100 rounded-3xl p-8 sm:p-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-4">
              Is the gla university online bachelor of computer applications online valid?
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              GLA University Online is UGC-DEB entitled and the university holds NAAC A+ accreditation. Verify the current UGC-DEB entitlement for the programme and session on the official portal (<a href="https://deb.ugc.ac.in" target="_blank" rel="noopener noreferrer" className="text-[#F26522] underline font-semibold">deb.ugc.ac.in</a>) before enrolling.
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
          <Link to="/gla-university-online/online-bachelor-of-computer-applications/" className="hover:text-[#F26522] underline">Online BCA Programme</Link>
          <span>•</span>
          <Link to="/arka-jain-university/online-bachelor-of-computer-applications/" className="hover:text-[#F26522] underline">Arka Jain Online BCA</Link>
          <span>•</span>
          <Link to="/mba/gla-university-online-mba" className="hover:text-[#F26522] underline">GLA University Online MBA</Link>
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
        title="GLA University Online BCA Curriculum"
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
                10+2 or equivalent from a recognized board. Confirm the minimum marks with GLA Online.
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
            <h2 className="text-3xl font-extrabold mt-4 mb-3">GLA University Online BCA Fee & EMI</h2>
            <p className="text-gray-300 text-base max-w-2xl mx-auto mb-6">
              About <strong className="text-white">Rs. 99,500 in total</strong> per Careers360. Exam fee and registration fee apply per published table. Flexible EMI plans available.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button
                onClick={() => handleOpenLeadModal('gla_bca_fees_cta', 'Check Semester Fee & EMI')}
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
                GLA University Online provides comprehensive placement assistance and career counselling to help you transition into the tech industry.
              </p>
              <ul className="space-y-3 text-sm text-gray-700">
                <li className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-emerald-600" /> Career counselling & guidance</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-emerald-600" /> Resume & interview support</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-emerald-600" /> Placement assistance (assistance, not a job guarantee)</li>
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
              Real experiences from learners who chose GLA University Online.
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

      {/* 15. FAQs & 16. Final CTA */}
      <MarketingComparisonFaq
        faqsData={faqsData}
        title="Frequently Asked Questions"
        subtitle="Got questions about GLA University Online BCA? Find answers here."
      />

      {/* Required Advisory Disclaimer Footer Note */}
      <div className="bg-gray-900 text-gray-400 text-xs py-8 px-4 text-center border-t border-gray-800">
        <div className="max-w-4xl mx-auto leading-relaxed">
          Marvell Education is a higher education services and admission guidance company. We provide independent counselling support for select university programmes and are not an official university website. GLA University Online's name and trademarks belong to the university.
        </div>
      </div>
    </div>
  );
}
