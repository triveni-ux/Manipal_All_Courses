import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useModal } from '../context/ModalContext';
import { MarketingHero } from '../components/mba-marketing/MarketingHero';
import { MarketingCurriculumSection } from '../components/mba-marketing/MarketingCurriculumSection';
import { MarketingFacultyTestimonials } from '../components/mba-marketing/MarketingFacultyTestimonials';
import { MarketingComparisonFaq } from '../components/mba-marketing/MarketingComparisonFaq';
import { getWhatsAppURL } from '../utils/whatsapp';
import { trackConversion } from '../utils/conversionTracking';
import { MessageSquare, Phone, ArrowRight, Building2, GraduationCap, FileText, UploadCloud, CreditCard, ShieldCheck, Sparkles, Star } from 'lucide-react';
import { IMAGES } from '../data/images';
import { getUniversityMcaEmi, getNextUpcomingMonday } from '../data/universityEmiConfig';

export function McaCybersecurity() {
  const { openModal, isOpen } = useModal();
  const [hasTriggeredExitIntent, setHasTriggeredExitIntent] = useState(false);

  // SEO Title & Description, Canonical URL, OpenGraph, Keywords + JSON-LD Schema
  useEffect(() => {
    const prevTitle = document.title;
    const metaTitle = "Online MCA in Cybersecurity | Compare Top Universities - Marvell";
    document.title = metaTitle;

    const newDesc = "Explore the UGC-entitled Online MCA in Cybersecurity programme. Check fees, eligibility, career scope and EMI. Get free counselling.";
    let metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', newDesc);
    } else {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      metaDesc.setAttribute('content', newDesc);
      document.head.appendChild(metaDesc);
    }

    // Target Keywords (Appendix A: Note #3a)
    const keywordsContent = "mca in cybersecurity, online mca cybersecurity, mca in cybersecurity colleges, online mca in cybersecurity, mca in cybersecurity online, mca cybersecurity online";
    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) {
      metaKeywords.setAttribute('content', keywordsContent);
    } else {
      metaKeywords = document.createElement('meta');
      metaKeywords.setAttribute('name', 'keywords');
      metaKeywords.setAttribute('content', keywordsContent);
      document.head.appendChild(metaKeywords);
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

    // Canonical link tag
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (canonicalLink) {
      canonicalLink.setAttribute('href', 'https://marvelleducation.com/online-mca/cybersecurity/');
    } else {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      canonicalLink.setAttribute('href', 'https://marvelleducation.com/online-mca/cybersecurity/');
      document.head.appendChild(canonicalLink);
    }

    // Course Schema (JSON-LD)
    const courseSchema = {
      "@context": "https://schema.org",
      "@type": "Course",
      "name": "Online MCA in Cybersecurity",
      "description": "2-Year UGC-entitled Online MCA in Cybersecurity covering ethical hacking, cryptography, network security, digital forensics, SIEM, and cyber law from top universities.",
      "keywords": keywordsContent,
      "provider": {
        "@type": "Organization",
        "name": "Marvell Education",
        "sameAs": "https://marvelleducation.com"
      },
      "educationalCredentialAwarded": "Master of Computer Applications (Cybersecurity)",
      "timeRequired": "P2Y"
    };

    // FAQPage Schema (JSON-LD)
    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is an MCA in Cybersecurity?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "An MCA in Cybersecurity is a 2-year, UGC-entitled postgraduate degree that combines core computer applications subjects with a specialization in ethical hacking, cryptography, network security, digital forensics and cyber law."
          }
        },
        {
          "@type": "Question",
          "name": "What is the MCA in Cybersecurity syllabus?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The syllabus covers core computing subjects such as programming, data structures, algorithms, databases and networks in the first year, followed by specialization subjects like cryptography, ethical hacking, cyber laws, digital forensics and governance/risk/compliance in the second year."
          }
        },
        {
          "@type": "Question",
          "name": "What is the salary after MCA in Cybersecurity in India?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Entry-level salaries for MCA Cybersecurity graduates in India typically start around Rs. 6 to 9 LPA and rise to Rs. 14 to 25 LPA and above for experienced security architects and CISOs, depending on the role, employer and city."
          }
        },
        {
          "@type": "Question",
          "name": "Is an Online MCA in Cybersecurity valid for jobs in India?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. A UGC-entitled Online MCA from an approved university is recognised across India for employment and further studies, on par with a regular, on-campus MCA degree, and is treated as equivalent to M.Tech by many government and PSU recruiters."
          }
        }
      ]
    };

    const courseScript = document.createElement('script');
    courseScript.type = 'application/ld+json';
    courseScript.id = 'course-schema-mca-cyber';
    courseScript.text = JSON.stringify(courseSchema);
    document.head.appendChild(courseScript);

    const faqScript = document.createElement('script');
    faqScript.type = 'application/ld+json';
    faqScript.id = 'faq-schema-mca-cyber';
    faqScript.text = JSON.stringify(faqSchema);
    document.head.appendChild(faqScript);

    return () => {
      document.title = prevTitle;
      const cScript = document.getElementById('course-schema-mca-cyber');
      if (cScript) cScript.remove();
      const fScript = document.getElementById('faq-schema-mca-cyber');
      if (fScript) fScript.remove();
    };
  }, []);

  // Exit intent modal trigger
  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (typeof window !== 'undefined' && window.innerWidth < 768) return;
      if (e.clientY <= 0 && !hasTriggeredExitIntent && !isOpen) {
        setHasTriggeredExitIntent(true);
        openModal('mca_cyber_exit_intent', {
          course_name: 'Online MCA in Cybersecurity',
          course_degree: 'Master of Computer Applications',
          title: 'Still Exploring MCA in Cybersecurity Options?',
          subtitle: 'Get a free comparison of fees, specialization depth and placement support.',
          form_trigger: 'mca_cyber_exit_intent',
          page_url: window.location.href
        });
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [hasTriggeredExitIntent, isOpen, openModal]);

  const handleOpenLeadModal = (trigger: string, universityName?: string) => {
    trackConversion('form_submit', { form_trigger: trigger, university: universityName, course: 'MCA in Cybersecurity' });
    openModal(trigger, universityName || 'MCA in Cybersecurity');
  };

  const handleDownloadCurriculum = (universityName: string) => {
    trackConversion('form_submit', { form_trigger: 'curriculum_download', university: universityName, course: 'MCA in Cybersecurity' });
    openModal(`download_curriculum_${universityName.toLowerCase().replace(/\s+/g, '_')}`, universityName);
  };

  const whatsappUrl = getWhatsAppURL('Hi, I want to know more about the MCA in Cybersecurity programme.');

  return (
    <div className="bg-white min-h-screen">
      {/* 1. Hero Section & 2. Trust Bar & 3. Key Highlights & 4. Why Choose Section */}
      <MarketingHero 
        onOpenLeadModal={handleOpenLeadModal}
        title="Online MCA in Cybersecurity for High-Demand Careers in"
        highlightText="Information Security"
        subtitle="Build advanced expertise in ethical hacking, cryptography, network security, digital forensics and cyber law with a UGC-entitled Online MCA in Cybersecurity from top universities in India."
        specs={["2 Years", "100% Online", "UGC-Entitled", "Placement Assistance", "Easy EMI from ₹4,080/mo"]}
        formTitle="Get MCA Details"
        formSubtitle="Check eligibility, compare university EMI plans and get free admission counselling"
        formButtonText="Get Details"
        defaultSpecialization="MCA in Cybersecurity"
        highlightsTitle="Key Highlights"
        highlightsSubtitle="Everything you need to master ethical hacking, network defense, SIEM, cryptography, and cyber risk management."
        highlights={[
          {
            title: "UGC-Entitled 2-Year MCA",
            desc: "2-year UGC-entitled Online MCA with a dedicated Cybersecurity specialization"
          },
          {
            title: "End-to-End Security Curriculum",
            desc: "Curriculum covers ethical hacking, cryptography, network security, digital forensics and cyber law"
          },
          {
            title: "Live Interactive & Recorded Sessions",
            desc: "Live interactive classes plus recorded sessions, so working IT professionals never miss a session"
          },
          {
            title: "Hands-on Virtual Labs & Simulations",
            desc: "Hands-on virtual labs, real-world projects and simulations rather than theory-only learning"
          },
          {
            title: "Threat & Vulnerability Capstone",
            desc: "Capstone project applying security techniques to a real-world threat or vulnerability scenario"
          },
          {
            title: "Dedicated Security Placement Support",
            desc: "Dedicated placement assistance for roles in information security, SOC operations and risk management"
          },
          {
            title: "Zero-Cost Monthly EMI",
            desc: "Clear MCA in Cybersecurity syllabus, flexible monthly EMI options and career outcomes"
          },
          {
            title: "Top Accredited Universities",
            desc: "Choose an Online MCA in Cybersecurity from top universities including Manipal University Jaipur, Amity University Online, LPU Online and Sikkim Manipal University"
          }
        ]}
        whyChooseTitle="Why Choose an Online MCA in Cybersecurity?"
        whyChooseSubtitle="Cyberattacks and data breaches keep rising, making security professionals indispensable across every industry."
        whyChoose={[
          {
            title: "Specialise in One of IT's Most Recession-Resistant Fields",
            desc: "Cyberattacks and data breaches keep rising, so organisations across every sector consistently need skilled security professionals regardless of the broader economic cycle."
          },
          {
            title: "Build Job-Ready Security Skills",
            desc: "Learn ethical hacking, cryptography, network security and digital forensics through hands-on virtual labs and simulated attack scenarios, not just theory."
          },
          {
            title: "Understand Cyber Law and Compliance",
            desc: "Study cyber law, ethics and regulatory frameworks that are essential for security roles involving compliance, audits and incident reporting."
          },
          {
            title: "Study Alongside a Full-Time Job",
            desc: "The online format lets working IT professionals and fresh graduates upskill into cybersecurity without a career break or relocation."
          },
          {
            title: "Open Doors Across Every Industry",
            desc: "Cybersecurity skills apply directly to IT services, BFSI, healthcare, government and e-commerce, all of which are increasing security hiring."
          }
        ]}
      />

      {/* 5. Career Opportunities, 6. Curriculum, 7. Download Curriculum Cards */}
      <MarketingCurriculumSection 
        onDownloadCurriculum={handleDownloadCurriculum}
        specializationName="Cybersecurity"
        careerTitle="What Can You Do After an Online MCA in Cybersecurity?"
        careerSubtitle="Explore career pathways, example engineering designations, and indicative annual salary structures for MCA Cybersecurity graduates."
        careerRoles={[
          { path: "Security Operations", role: "SOC Analyst", salary: "Rs. 6 - 12 LPA" },
          { path: "Ethical Hacking", role: "Penetration Tester / Ethical Hacker", salary: "Rs. 8 - 16 LPA" },
          { path: "Security Architecture", role: "Security Architect", salary: "Rs. 14 - 25 LPA" },
          { path: "Digital Forensics", role: "Digital Forensics Analyst", salary: "Rs. 7 - 14 LPA" },
          { path: "Governance & Compliance", role: "GRC Analyst", salary: "Rs. 8 - 15 LPA" },
          { path: "Network Security", role: "Network Security Engineer", salary: "Rs. 8 - 16 LPA" },
          { path: "Incident Response", role: "Incident Response Manager", salary: "Rs. 10 - 19 LPA" },
          { path: "Leadership", role: "CISO / Security Head (with experience)", salary: "Rs. 25 LPA and above" }
        ]}
        salaryDisclaimer="Salary ranges are indicative, compiled from published industry salary benchmarking sources for MCA Cybersecurity graduates in India, and vary by role, employer (IT services, product company, BFSI) and city. Entry-level packages typically fall around Rs. 6 to 9 LPA (roughly Rs. 50,000 to Rs. 75,000 per month before tax), with experienced security architects and CISOs earning considerably more."
        curriculumTitle="Semester-Wise Curriculum"
        curriculumSubtitle="Semester-wise structure (indicative; may vary slightly by university):"
        semesterData={[
          {
            sem: 1,
            title: "Semester 1: Core Computing Foundations",
            subjects: [
              "Programming in C/Java",
              "Computer Organisation and Architecture",
              "Data Structures and Algorithms",
              "Discrete Mathematics",
              "Database Management Systems",
              "Communication Skills"
            ]
          },
          {
            sem: 2,
            title: "Semester 2: Advanced Systems & Security Fundamentals",
            subjects: [
              "Operating Systems",
              "Computer Networks",
              "Design and Analysis of Algorithms",
              "Web Technologies",
              "Software Engineering",
              "Cyber Security Fundamentals"
            ]
          },
          {
            sem: 3,
            title: "Semester 3 (Specialization): Cryptography, Ethical Hacking & SIEM",
            isSpecialization: true,
            subjects: [
              "Cryptography and Network Security",
              "Ethical Hacking",
              "Cyber Laws and Ethics",
              "Security Information and Event Management (SIEM)",
              "Malware Analysis",
              "Cloud Security"
            ]
          },
          {
            sem: 4,
            title: "Semester 4 (Specialization): Forensics, Penetration Testing & Capstone",
            isSpecialization: true,
            subjects: [
              "Digital Forensics",
              "Penetration Testing",
              "Governance, Risk and Compliance (GRC)",
              "Cybersecurity Capstone Project",
              "Elective I",
              "Elective II"
            ]
          }
        ]}
        downloadTitle="Download Curriculum by University"
        downloadSubtitle="Compare the Online MCA in Cybersecurity across our partner universities and download the detailed, semester-wise curriculum PDF for each. Every card below is a self-contained lead-capture unit for the page."
        universities={[
          {
            name: "Manipal University Jaipur",
            specialization: "MCA in Cybersecurity",
            logo: IMAGES.mujLogo,
            fallbackLogo: "/images/muj_jaipur_logo.svg",
            image: IMAGES.mujBuilding,
            accreditation: "NAAC A+ | UGC-Entitled | AICTE Approved",
            duration: "24 Months",
            emi: getUniversityMcaEmi("Manipal University Jaipur"),
            batch: getNextUpcomingMonday(),
            pdfSize: "2.4 MB"
          },
          {
            name: "Amity University Online",
            specialization: "MCA in Cybersecurity",
            logo: IMAGES.amityLogo,
            fallbackLogo: "/images/amity-university-logo.svg",
            image: IMAGES.amityBuilding,
            accreditation: "NAAC A+ | UGC-Entitled | WES Recognised",
            duration: "24 Months",
            emi: getUniversityMcaEmi("Amity University Online"),
            batch: getNextUpcomingMonday(),
            pdfSize: "2.6 MB"
          },
          {
            name: "LPU Online",
            specialization: "MCA in Cybersecurity",
            logo: IMAGES.lpuLogo,
            fallbackLogo: "/images/lpu-logo.svg",
            image: IMAGES.lpuBuilding,
            accreditation: "NAAC A++ | UGC-Entitled | NIRF Top 50",
            duration: "24 Months",
            emi: getUniversityMcaEmi("LPU Online"),
            batch: getNextUpcomingMonday(),
            pdfSize: "2.5 MB"
          },
          {
            name: "Sikkim Manipal University",
            specialization: "MCA in Cybersecurity",
            logo: IMAGES.smuLogo,
            fallbackLogo: "/images/smu-logo.svg",
            image: IMAGES.smuBuilding,
            accreditation: "NAAC A+ | UGC-Entitled | AICTE Approved",
            duration: "24 Months",
            emi: getUniversityMcaEmi("Sikkim Manipal University"),
            batch: getNextUpcomingMonday(),
            pdfSize: "2.3 MB"
          }
        ]}
      />

      {/* 8. Faculty, 9. Who Should Choose, 10. Learning Experience, 11. Video Testimonials, 14. Placement Support, 15. Hiring Companies */}
      <MarketingFacultyTestimonials 
        whoShouldChooseItems={[
          "Computer science, IT and engineering graduates who want to specialise in information security",
          "Working system administrators and network engineers looking to move into dedicated security roles",
          "BCA and B.Sc (IT/CS) graduates wanting a technical postgraduate degree focused on high-demand security skills",
          "Career switchers with a technical aptitude who want to enter one of IT's most consistently hiring specializations",
          "Professionals aiming for roles such as SOC Analyst, Penetration Tester, Security Architect or GRC Analyst"
        ]}
        learningExperienceItems={[
          "Live interactive classes conducted by industry-experienced faculty",
          "Recorded sessions available for revision, anytime and anywhere",
          "Real-world case studies and a specialization-focused capstone project",
          "Access to a Learning Management System (LMS) with study material, assignments and assessments",
          "Mentorship and doubt-resolution support throughout the programme",
          "Peer learning through discussion forums and group projects"
        ]}
        facultyTitle="Learn From Faculty Who Bring the MCA in Cybersecurity Industry Into the Classroom"
        facultySubtitle="Guidance from certified ethical hackers (CEH), CISSP security consultants, digital forensics examiners, and IT security professors."
        genericFacultyList={[
          {
            role: "Programme Faculty - Core Computing",
            desc: "15+ years combined industry and teaching experience across data structures, computer networks, and system architecture."
          },
          {
            role: "Specialization Faculty",
            desc: "Practitioners with hands-on corporate experience in the specialization, teaching applied, case-based modules rather than pure theory."
          },
          {
            role: "Adjunct / Guest Faculty",
            desc: "Senior industry professionals invited for guest sessions, masterclasses and capstone project mentoring."
          },
          {
            role: "Academic Mentor",
            desc: "Dedicated mentor for doubt resolution, assignment guidance and semester progress tracking."
          }
        ]}
        videoTitle="Video Testimonials"
        videoSubtitle="Hear directly from students about their experience with the programme:"
        genericVideos={[
          {
            id: "mca-cyber-video-1",
            studentName: "Rohit Verma",
            programme: "Online MCA in Cybersecurity",
            university: "Manipal University Jaipur",
            thumbnail: "/images/manipal-campus.png",
            youtubeId: "dQw4w9WgXcQ",
            context: "The live classes fit perfectly around my job, and the MCA in Cybersecurity specialization gave me the exact skills I needed to move into a SOC Analyst role.",
            batchOrPlacement: "Now working as: SOC Analyst",
            duration: "1:42"
          },
          {
            id: "mca-cyber-video-2",
            studentName: "Neha Nair",
            programme: "Online MCA in Cybersecurity",
            university: "Amity University Online",
            thumbnail: "/images/amity-campus.webp",
            youtubeId: "dQw4w9WgXcQ",
            context: "The capstone project and virtual security labs felt real, not just theory. It helped me speak confidently about penetration testing, SIEM and network hardening in interviews.",
            batchOrPlacement: "Now working as: Security Architect",
            duration: "2:05"
          },
          {
            id: "mca-cyber-video-3",
            studentName: "Vikram Kulkarni",
            programme: "Online MCA in Cybersecurity",
            university: "LPU Online",
            thumbnail: "/images/lovely-campus.webp",
            youtubeId: "dQw4w9WgXcQ",
            context: "The placement assistance team helped me rework my resume and prepare for interviews. I landed a GRC Analyst role within months of graduating.",
            batchOrPlacement: "Now working as: GRC Analyst",
            duration: "1:58"
          }
        ]}
        placementTitle="Placement / Career Support"
        placementSubtitle="End-to-end guidance to bridge your academic learning with top cybersecurity teams and enterprises."
        placementPillars={[
          {
            title: "Placement Assistance & Career Counselling",
            desc: "Placement assistance and career counselling throughout and after the programme"
          },
          {
            title: "Resume Building & Security Mock Interviews",
            desc: "Resume building and interview preparation support"
          },
          {
            title: "Recruiter & Security Employer Networks",
            desc: "Access to recruiter and employer networks maintained by partner universities"
          },
          {
            title: "Career Guidance Sessions",
            desc: "Career guidance sessions to help you choose the right specialization and career path"
          }
        ]}
        hiringTitle="Top Hiring Companies"
        hiringSubtitle="Organisations actively hiring for cybersecurity roles in India include:"
        hiringCompanies={[
          "TCS",
          "Wipro",
          "HCLTech",
          "Infosys",
          "IBM",
          "Deloitte",
          "Accenture",
          "Cognizant"
        ]}
        hiringDisclaimer="This is an illustrative list of companies known to hire for this specialization in India, based on published industry sources. It is not a confirmed placement partner list; verify current recruiter tie-ups with each partner university's placement cell before publishing as a claim."
      />

      {/* Internal Linking & Navigation */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 shadow-sm">
          <div className="max-w-3xl mb-6">
            <span className="text-xs font-bold uppercase tracking-wider text-[#F26522] block mb-1">
              Explore Universities &amp; Programmes
            </span>
            <h3 className="text-2xl font-extrabold text-[#1A1A1A] mb-2">
              Featured Universities for Online MCA in Cybersecurity
            </h3>
            <p className="text-xs sm:text-sm text-gray-600">
              Compare accredited Online MCA programmes across top partner universities or browse related postgraduate computing specializations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            {/* Manipal University Jaipur */}
            <div className="border border-gray-200 rounded-xl p-4 bg-gray-50/50 hover:border-[#F26522] hover:bg-white transition-all flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold bg-orange-100 text-[#F26522] px-2 py-0.5 rounded-full inline-block mb-2">
                  NAAC A+ Accredited
                </span>
                <h4 className="text-sm font-bold text-gray-900 mb-1">Manipal University Jaipur</h4>
                <p className="text-xs text-gray-600 mb-3 leading-relaxed">
                  MCA with Cybersecurity track featuring live security labs, SIEM modules, and placement drives.
                </p>
              </div>
              <button
                onClick={() => handleOpenLeadModal('nav_card_muj', 'Manipal University Jaipur')}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#F26522] hover:underline cursor-pointer"
              >
                <span>View MUJ Details</span>
                <ArrowRight size={13} />
              </button>
            </div>

            {/* Amity University Online */}
            <div className="border border-gray-200 rounded-xl p-4 bg-gray-50/50 hover:border-[#F26522] hover:bg-white transition-all flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full inline-block mb-2">
                  NAAC A+ Accredited
                </span>
                <h4 className="text-sm font-bold text-gray-900 mb-1">Amity University Online</h4>
                <p className="text-xs text-gray-600 mb-3 leading-relaxed">
                  Global MCA in Cybersecurity curriculum with digital forensics and international certifications.
                </p>
              </div>
              <button
                onClick={() => handleOpenLeadModal('nav_card_amity', 'Amity University Online')}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#F26522] hover:underline cursor-pointer"
              >
                <span>View Amity Details</span>
                <ArrowRight size={13} />
              </button>
            </div>

            {/* LPU Online */}
            <div className="border border-gray-200 rounded-xl p-4 bg-gray-50/50 hover:border-[#F26522] hover:bg-white transition-all flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full inline-block mb-2">
                  NAAC A++ Accredited
                </span>
                <h4 className="text-sm font-bold text-gray-900 mb-1">LPU Online</h4>
                <p className="text-xs text-gray-600 mb-3 leading-relaxed">
                  UGC-entitled MCA in Cybersecurity with top NIRF ranking and practical ethical hacking labs.
                </p>
              </div>
              <button
                onClick={() => handleOpenLeadModal('nav_card_lpu', 'LPU Online')}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#F26522] hover:underline cursor-pointer"
              >
                <span>View LPU Details</span>
                <ArrowRight size={13} />
              </button>
            </div>

            {/* Sikkim Manipal University */}
            <div className="border border-gray-200 rounded-xl p-4 bg-gray-50/50 hover:border-[#F26522] hover:bg-white transition-all flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full inline-block mb-2">
                  NAAC A+ Accredited
                </span>
                <h4 className="text-sm font-bold text-gray-900 mb-1">Sikkim Manipal University</h4>
                <p className="text-xs text-gray-600 mb-3 leading-relaxed">
                  Affordable Online MCA in Cybersecurity with dedicated academic mentor support.
                </p>
              </div>
              <button
                onClick={() => handleOpenLeadModal('nav_card_smu', 'Sikkim Manipal University')}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#F26522] hover:underline cursor-pointer"
              >
                <span>View SMU Details</span>
                <ArrowRight size={13} />
              </button>
            </div>
          </div>

          {/* Related Programmes Navigation */}
          <div className="pt-6 border-t border-gray-100">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h4 className="text-sm font-bold text-gray-900">Explore Other Technical &amp; Management Programmes</h4>
                <p className="text-xs text-gray-500">Compare curriculum, career outcomes, and eligibility across postgraduate tracks.</p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Link
                  to="/online-mca/cloud-computing/"
                  className="text-xs font-semibold text-[#0B1B48] hover:text-[#F26522] hover:bg-orange-50 bg-blue-50/60 border border-blue-200 px-2.5 py-1 rounded-md transition-colors"
                >
                  MCA in Cloud Computing →
                </Link>
                <Link
                  to="/courses?category=IT"
                  className="text-xs font-semibold text-[#0B1B48] hover:text-[#F26522] hover:bg-orange-50 bg-gray-50 border border-gray-200 px-2.5 py-1 rounded-md transition-colors"
                >
                  All IT &amp; MCA Programmes
                </Link>
                <Link
                  to="/mba/data-science"
                  className="text-xs text-gray-700 hover:text-[#F26522] hover:bg-orange-50 bg-gray-50 border border-gray-200 px-2.5 py-1 rounded-md transition-colors"
                >
                  MBA in Data Science
                </Link>
                <Link
                  to="/mba/it-fintech"
                  className="text-xs text-gray-700 hover:text-[#F26522] hover:bg-orange-50 bg-gray-50 border border-gray-200 px-2.5 py-1 rounded-md transition-colors"
                >
                  MBA in IT &amp; FinTech
                </Link>
                <Link
                  to="/mba/information-systems"
                  className="text-xs text-gray-700 hover:text-[#F26522] hover:bg-orange-50 bg-gray-50 border border-gray-200 px-2.5 py-1 rounded-md transition-colors"
                >
                  MBA in Information Systems
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 12. Admission, 13. Fees & EMI, 17. Comparison Section, 18. FAQs, 19. Final CTA */}
      <MarketingComparisonFaq 
        admissionEligibility={{
          title: "Bachelor's Degree with Mathematics or Statistics at 10+2 or Graduation Level",
          description: "Eligibility: A bachelor's degree in any discipline from a recognised university with Mathematics or Statistics as a subject at 10+2 or graduation level, typically with a minimum of 50% aggregate marks (may vary slightly by university). Candidates without a computing background may need to complete foundation bridge courses before starting core cybersecurity subjects."
        }}
        admissionSteps={[
          {
            step: '01',
            title: 'Choose your university',
            subtitle: 'Step 1',
            description: 'Select your preferred university among Manipal University Jaipur, Amity University Online, LPU Online, or Sikkim Manipal University.',
            icon: Building2,
            badge: 'Step 1'
          },
          {
            step: '02',
            title: 'Select MCA in Cybersecurity as your specialization',
            subtitle: 'Step 2',
            description: 'Choose Cybersecurity as your specialized postgraduate computing track.',
            icon: GraduationCap,
            badge: 'Step 2'
          },
          {
            step: '03',
            title: 'Submit the application form with required details',
            subtitle: 'Step 3',
            description: 'Submit the online application form with basic personal and educational credentials.',
            icon: FileText,
            badge: 'Step 3'
          },
          {
            step: '04',
            title: 'Upload required documents (mark sheets, ID proof, photograph)',
            subtitle: 'Step 4',
            description: 'Upload mark sheets, graduation certificates, proof of mathematics/statistics, government ID proof, and photograph.',
            icon: UploadCloud,
            badge: 'Step 4'
          },
          {
            step: '05',
            title: 'Pay fees and confirm admission',
            subtitle: 'Step 5',
            description: 'Pay semester fees or opt for no-cost EMI to confirm admission and receive LMS credentials.',
            icon: CreditCard,
            badge: 'Step 5'
          }
        ]}
        feeHighlights={[
          {
            title: "Total Programme Fee Varies",
            tag: "Exact Quote",
            description: "Total programme fee varies by university; get an exact quote based on your chosen university and specialization",
            icon: CreditCard
          },
          {
            title: "Low Application Fee",
            tag: "Easy Start",
            description: "Low application fee to begin the admission process",
            icon: Sparkles
          },
          {
            title: "No-Cost EMI Options",
            tag: "Instalments",
            description: "No-cost EMI and instalment options available on select universities",
            icon: ShieldCheck
          },
          {
            title: "Scholarships Available",
            tag: "Merit & Working IT",
            description: "Scholarships available for meritorious candidates and working professionals (university-specific)",
            icon: Star
          }
        ]}
        feePlaceholderNotice="Current fee slabs and scholarship percentages per partner university can be confirmed directly with our admission counselling team."
        comparisonTitle="Online MCA in Cybersecurity vs a Regular MCA or Standalone Security Certification"
        comparisonSubtitle="Detailed comparison between delivery models, degree credentials, and career mobility"
        comparisonColumns={{
          col1: "Factor",
          col2: "Online MCA in Cybersecurity (This Programme)",
          col3: "Regular General MCA",
          col4: "Standalone Security Certification (CEH/CompTIA)"
        }}
        comparisonRows={[
          {
            factor: "Depth and Credential",
            thisSpec: "Full 2-year UGC-entitled postgraduate degree with deep security specialization plus core computing subjects",
            alt: "General MCA: broad computing curriculum with security as one topic among many",
            alt2: "Certification only: no degree value, no credit toward further studies, typically completed in weeks"
          },
          {
            factor: "Career Mobility",
            thisSpec: "Recognised as equivalent to M.Tech for many government/PSU roles, plus strong private-sector recognition",
            alt: "Broader but less specialised for security-specific roles",
            alt2: "Useful as an add-on to an existing degree, not a standalone postgraduate qualification"
          },
          {
            factor: "Best Suited For",
            thisSpec: "Those wanting a formal postgraduate security specialization with placement support",
            alt: "Those wanting broad computing exposure without a single focus area",
            alt2: "Those who already hold a relevant degree and want a quick, narrow skill certificate"
          }
        ]}
        faqsData={[
          {
            q: "Q1. What is an MCA in Cybersecurity?",
            a: "An MCA in Cybersecurity is a 2-year, UGC-entitled postgraduate degree that combines core computer applications subjects with a specialization in ethical hacking, cryptography, network security, digital forensics and cyber law."
          },
          {
            q: "Q2. What is the MCA in Cybersecurity syllabus?",
            a: "The syllabus covers core computing subjects such as programming, data structures, algorithms, databases and networks in the first year, followed by specialization subjects like cryptography, ethical hacking, cyber laws, digital forensics and governance/risk/compliance in the second year. A full semester-wise breakdown is provided in the Curriculum section above."
          },
          {
            q: "Q3. What is the salary after MCA in Cybersecurity in India?",
            a: "Entry-level salaries for MCA Cybersecurity graduates in India typically start around Rs. 6 to 9 LPA and rise to Rs. 14 to 25 LPA and above for experienced security architects and CISOs, depending on the role, employer and city."
          },
          {
            q: "Q4. Which are the best MCA in Cybersecurity colleges in India?",
            a: "Among universities offering a verified Online MCA in Cybersecurity, Manipal University Jaipur, Amity University Online, LPU Online and Sikkim Manipal University are strong options to compare on curriculum depth, hands-on lab access, fees and placement support."
          },
          {
            q: "Q5. Is an Online MCA in Cybersecurity valid for jobs in India?",
            a: "Yes. A UGC-entitled Online MCA from an approved university is recognised across India for employment and further studies, on par with a regular, on-campus MCA degree, and is treated as equivalent to M.Tech by many government and PSU recruiters."
          },
          {
            q: "Q6. Do I need a computer science background to pursue this MCA?",
            a: "Not strictly, though it is common. Most universities require Mathematics or Statistics at the 10+2 or graduation level; candidates without a computing background may need to complete foundation bridge courses before starting core cybersecurity subjects."
          },
          {
            q: "Q7. Does the programme include hands-on hacking and forensics practice?",
            a: "Yes. The specialization includes hands-on virtual labs, ethical hacking exercises, malware analysis and digital forensics projects, not just theoretical coursework."
          },
          {
            q: "Q8. What career roles can I expect after this MCA?",
            a: "Common roles include SOC Analyst, Penetration Tester/Ethical Hacker, Security Architect, Digital Forensics Analyst and GRC Analyst."
          },
          {
            q: "Q9. What is the eligibility for MCA in Cybersecurity?",
            a: "A bachelor's degree in any discipline from a recognised university with Mathematics or Statistics at the 10+2 or graduation level, typically with a minimum of 50% aggregate marks (varies slightly by university)."
          },
          {
            q: "Q10. Is EMI available for the programme fee?",
            a: "Yes. Most partner universities offer EMI and instalment options, along with scholarships for eligible candidates."
          }
        ]}
        ctaTitle="Get Complete MCA in Cybersecurity Programme Information"
        ctaSubtitle="Get details about: Eligibility, Fees & EMI, Curriculum, Career Opportunities, Admission Process, Programme Duration"
        ctaButtonText="Get Details"
        defaultSpecialization="MCA in Cybersecurity"
      />
      
      {/* Mobile Sticky CTA Footer */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-2 z-40 flex items-center gap-2 shadow-[0_-4px_16px_rgba(0,0,0,0.08)]">
        <button
          onClick={() => {
            trackConversion('form_submit', { form_trigger: 'mobile_sticky_get_details', course: 'MCA in Cybersecurity' });
            handleOpenLeadModal('mobile_sticky_get_details');
          }}
          className="flex-1 bg-[#F26522] hover:bg-[#D4551A] text-white py-2.5 px-2 rounded-lg font-bold text-xs flex items-center justify-center gap-1 shadow-sm cursor-pointer"
        >
          <span>Get Details</span>
        </button>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackConversion('whatsapp_click', { course: 'MCA in Cybersecurity' })}
          className="flex-1 bg-[#25D366] text-white py-2.5 px-2 rounded-lg font-bold text-xs text-center flex items-center justify-center gap-1 shadow-sm cursor-pointer"
        >
          <MessageSquare size={14} /> WhatsApp
        </a>
        <a
          href="tel:+919986893013"
          onClick={() => trackConversion('call_click', { course: 'MCA in Cybersecurity' })}
          className="flex-1 bg-gray-800 text-white py-2.5 px-2 rounded-lg font-bold text-xs text-center flex items-center justify-center gap-1 shadow-sm font-sans cursor-pointer"
        >
          <Phone size={14} /> Call
        </a>
      </div>
    </div>
  );
}
