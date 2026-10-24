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

export function McaArtificialIntelligenceMachineLearning() {
  const { openModal, isOpen } = useModal();
  const [hasTriggeredExitIntent, setHasTriggeredExitIntent] = useState(false);

  // SEO Title & Description, Canonical URL, OpenGraph, Keywords + JSON-LD Schema
  useEffect(() => {
    const prevTitle = document.title;
    const metaTitle = "Online MCA in Artificial Intelligence and Machine Learning | Compare Top Universities - Marvell";
    document.title = metaTitle;

    const newDesc = "Explore the UGC-entitled Online MCA in Artificial Intelligence and Machine Learning programme. Check fees, eligibility, career scope and EMI. Get free counselling.";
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
    const keywordsContent = "mca in ai and ml, mca in ai, mca in artificial intelligence, mca in artificial intelligence and machine learning, mca in ai and ml colleges in india, mca in ai and data science, online mca in artificial intelligence, mca in artificial intelligence colleges in india, online mca in ai and ml, mca in artificial intelligence salary, mca in ai ml, mca ai and ml colleges in india, ai in mca, mca in ai and ml colleges in bangalore, mca in ai and ml colleges, mca in data science and artificial intelligence, mca in ai and ml salary, mca in data science and ai, mca in ai and ml online, mca in ai and ml colleges in pune, mca ai ml college in gurugram, mca in ai ml salary, mca ai and ml colleges in chennai, mca in ai and data science colleges, mca in ai and machine learning, mca with ai colleges in kerala, online mca in ai, mca in artificial intelligence salary per month, mca in ai ml colleges, mca in ai and ml ignou, best mca ai ml college in gurugram, mca in ai salary, mca specialization in artificial intelligence, mca artificial intelligence colleges in kerala, ignou mca in artificial intelligence, mca in artificial intelligence and data science, mca in ai and data science salary, mca in ai ml chandigarh university, mca ai salary in india, mca in ai online, best mca ai ml colleges in up, mca in ai and ml colleges in mumbai, can i do mca in ai and ml, mca in ai syllabus, best mca ai ml colleges in lucknow, mca artificial intelligence salary in india, mca in artificial intelligence colleges in pune, artificial intelligence subject in mca, mca in machine learning and ai, mca in ml and ai";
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
      canonicalLink.setAttribute('href', 'https://marvelleducation.com/online-mca/artificial-intelligence-machine-learning/');
    } else {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      canonicalLink.setAttribute('href', 'https://marvelleducation.com/online-mca/artificial-intelligence-machine-learning/');
      document.head.appendChild(canonicalLink);
    }

    // Course Schema (JSON-LD)
    const courseSchema = {
      "@context": "https://schema.org",
      "@type": "Course",
      "name": "Online MCA in Artificial Intelligence and Machine Learning",
      "description": "2-Year UGC-entitled Online MCA in AI & ML covering Python, machine learning algorithms, deep learning, computer vision, NLP, generative AI and LLMs from top universities.",
      "keywords": keywordsContent,
      "provider": {
        "@type": "Organization",
        "name": "Marvell Education",
        "sameAs": "https://marvelleducation.com"
      },
      "educationalCredentialAwarded": "Master of Computer Applications (AI & ML)",
      "timeRequired": "P2Y"
    };

    // FAQPage Schema (JSON-LD)
    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is an MCA in AI and ML?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "An MCA in Artificial Intelligence and Machine Learning is a 2-year, UGC-entitled postgraduate degree that combines core computer applications subjects with a specialization in AI, machine learning, deep learning and related technologies."
          }
        },
        {
          "@type": "Question",
          "name": "Can I do MCA in AI and ML without a computer science background?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Most universities accept graduates from any discipline provided they have studied Mathematics or Statistics at the 10+2 or graduation level, though a computer science, IT or engineering background is common and helpful."
          }
        },
        {
          "@type": "Question",
          "name": "What is the MCA in AI syllabus?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The syllabus covers core computing subjects such as programming, data structures, algorithms and databases in the first year, followed by specialization subjects like machine learning, deep learning, NLP, computer vision, big data and generative AI in the second year."
          }
        },
        {
          "@type": "Question",
          "name": "What is the salary after MCA in AI and ML in India?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Entry-level salaries for MCA AI and ML graduates in India typically range from approximately Rs. 10 to Rs. 16 LPA depending on the role and employer (Rs. 83,000 to Rs. 1,33,000 per month before tax). Senior roles in machine learning engineering, data science and AI research can pay significantly more."
          }
        },
        {
          "@type": "Question",
          "name": "Is an Online MCA in AI and ML valid for jobs in India?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. A UGC-entitled Online MCA from an approved university is recognised across India for employment and further studies, on par with a regular, on-campus MCA degree."
          }
        }
      ]
    };

    const courseScript = document.createElement('script');
    courseScript.type = 'application/ld+json';
    courseScript.id = 'course-schema-mca-aiml';
    courseScript.text = JSON.stringify(courseSchema);
    document.head.appendChild(courseScript);

    const faqScript = document.createElement('script');
    faqScript.type = 'application/ld+json';
    faqScript.id = 'faq-schema-mca-aiml';
    faqScript.text = JSON.stringify(faqSchema);
    document.head.appendChild(faqScript);

    return () => {
      document.title = prevTitle;
      const cScript = document.getElementById('course-schema-mca-aiml');
      if (cScript) cScript.remove();
      const fScript = document.getElementById('faq-schema-mca-aiml');
      if (fScript) fScript.remove();
    };
  }, []);

  // Exit intent modal trigger
  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (typeof window !== 'undefined' && window.innerWidth < 768) return;
      if (e.clientY <= 0 && !hasTriggeredExitIntent && !isOpen) {
        setHasTriggeredExitIntent(true);
        openModal('mca_aiml_exit_intent', {
          course_name: 'Online MCA in Artificial Intelligence and Machine Learning',
          course_degree: 'Master of Computer Applications',
          title: 'Still Exploring MCA in AI and Machine Learning Options?',
          subtitle: 'Get a free comparison of fees, specialization depth and placement support.',
          form_trigger: 'mca_aiml_exit_intent',
          page_url: window.location.href
        });
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [hasTriggeredExitIntent, isOpen, openModal]);

  const handleOpenLeadModal = (trigger: string, universityName?: string) => {
    trackConversion('form_submit', { form_trigger: trigger, university: universityName, course: 'MCA in AI & ML' });
    openModal(trigger, universityName || 'MCA in AI & ML');
  };

  const handleDownloadCurriculum = (universityName: string) => {
    trackConversion('form_submit', { form_trigger: 'curriculum_download', university: universityName, course: 'MCA in AI & ML' });
    openModal(`download_curriculum_${universityName.toLowerCase().replace(/\s+/g, '_')}`, universityName);
  };

  const whatsappUrl = getWhatsAppURL('Hi, I want to know more about the MCA in Artificial Intelligence and Machine Learning programme.');

  return (
    <div className="bg-white min-h-screen">
      {/* 1. Hero Section & 2. Trust Bar & 3. Key Highlights & 4. Why Choose Section */}
      <MarketingHero 
        onOpenLeadModal={handleOpenLeadModal}
        title="Online MCA in Artificial Intelligence and Machine Learning for"
        highlightText="Future-Ready Tech Careers"
        subtitle="Build advanced expertise in AI algorithms, machine learning, deep learning, data science and computer vision with a UGC-entitled Online MCA in AI and ML from top universities in India."
        specs={["2 Years", "100% Online", "UGC-Entitled", "Placement Assistance", "Easy EMI from ₹4,080/mo"]}
        formTitle="Get MCA Details"
        formSubtitle="Check eligibility, compare university EMI plans and get free admission counselling"
        formButtonText="Get Details"
        defaultSpecialization="MCA in AI & ML"
        highlightsTitle="Key Highlights"
        highlightsSubtitle="Everything you need to master Python, deep learning, computer vision, NLP, and generative AI systems."
        highlights={[
          {
            title: "UGC-Entitled 2-Year MCA",
            desc: "2-year UGC-entitled Online MCA with a dedicated Artificial Intelligence and Machine Learning specialization"
          },
          {
            title: "Comprehensive AI/ML Curriculum",
            desc: "Curriculum covers Python programming, machine learning algorithms, deep learning, computer vision, NLP and big data analytics"
          },
          {
            title: "Live Interactive & Recorded Sessions",
            desc: "Live interactive classes plus recorded sessions, so working IT professionals never miss a session"
          },
          {
            title: "Hands-on Coding & Virtual Labs",
            desc: "Hands-on coding projects, virtual labs and simulations rather than theory-only learning"
          },
          {
            title: "Industry Capstone Project",
            desc: "Capstone project applying AI/ML techniques to a real-world dataset or business problem"
          },
          {
            title: "Dedicated AI/Data Science Placement",
            desc: "Dedicated placement assistance for roles in AI, machine learning, data science and software development"
          },
          {
            title: "Zero-Cost Monthly EMI",
            desc: "Transparent MCA in AI and ML syllabus, flexible monthly EMI options and salary outcomes"
          },
          {
            title: "Top Accredited Universities",
            desc: "Choose an Online MCA in AI and ML from top universities including Manipal University Jaipur, Amity University Online, LPU Online and Sikkim Manipal University"
          }
        ]}
        whyChooseTitle="Why Choose an Online MCA in Artificial Intelligence and Machine Learning?"
        whyChooseSubtitle="AI and machine learning roles are among the fastest-growing and highest-paid in Indian IT."
        whyChoose={[
          {
            title: "Specialise in One of the Highest-Demand Tech Skills",
            desc: "AI and machine learning roles are among the fastest-growing and highest-paid in Indian IT, as companies across every sector race to build AI-driven products and automate decision-making."
          },
          {
            title: "Build Job-Ready Technical Skills",
            desc: "Learn Python, machine learning frameworks, deep learning, computer vision and NLP through hands-on coding projects, not just theoretical modules."
          },
          {
            title: "Study Alongside a Full-Time Job",
            desc: "The online format lets working IT professionals and fresh graduates upskill into AI/ML without taking a career break or relocating."
          },
          {
            title: "Open Doors Across Every Industry",
            desc: "AI and ML skills apply directly to IT services, fintech, healthcare analytics, e-commerce, R&D and manufacturing, giving graduates far broader options than a single-domain qualification."
          },
          {
            title: "Build a Foundation for Research and Further Study",
            desc: "An MCA in AI and ML also lays the groundwork for further specialisation, certifications, or doctoral research in artificial intelligence."
          }
        ]}
      />

      {/* 5. Career Opportunities, 6. Curriculum, 7. Download Curriculum Cards */}
      <MarketingCurriculumSection 
        onDownloadCurriculum={handleDownloadCurriculum}
        specializationName="Artificial Intelligence & Machine Learning"
        careerTitle="What Can You Do After an Online MCA in Artificial Intelligence and Machine Learning?"
        careerSubtitle="Explore career pathways, example engineering designations, and indicative annual salary structures for MCA AI and ML graduates."
        careerRoles={[
          { path: "Software Development", role: "AI Software Developer", salary: "Rs. 14.5 - 16 LPA" },
          { path: "Machine Learning", role: "Machine Learning Engineer", salary: "Rs. 10 - 20 LPA" },
          { path: "Data Science", role: "Data Scientist", salary: "Rs. 10 - 22 LPA" },
          { path: "AI Research", role: "AI Researcher / Specialist", salary: "Rs. 9 - 18 LPA" },
          { path: "NLP", role: "NLP Engineer", salary: "Rs. 10 - 19 LPA" },
          { path: "Computer Vision", role: "Computer Vision Engineer", salary: "Rs. 10 - 20 LPA" },
          { path: "Business Intelligence", role: "Business Intelligence Analyst", salary: "Rs. 7 - 14 LPA" },
          { path: "Deep Learning", role: "Deep Learning Specialist", salary: "Rs. 11 - 21 LPA" }
        ]}
        salaryDisclaimer="Salary ranges are indicative, compiled from published industry salary benchmarking sources for MCA AI and ML graduates in India, and vary by role, employer (IT services, product company, startup, R&D) and city. At an indicative entry-level annual package of roughly Rs. 10 to 14.5 LPA, this works out to approximately Rs. 83,000 to Rs. 1,20,000 per month before tax; senior AI/ML roles can pay considerably more."
        curriculumTitle="Semester-Wise Curriculum"
        curriculumSubtitle="Semester-wise structure (indicative; may vary slightly by university):"
        semesterData={[
          {
            sem: 1,
            title: "Semester 1: Python & Foundational Computing",
            subjects: [
              "Programming in Python",
              "Computer Organisation and Architecture",
              "Data Structures and Algorithms",
              "Discrete Mathematics",
              "Database Management Systems",
              "Communication Skills"
            ]
          },
          {
            sem: 2,
            title: "Semester 2: Advanced Systems & Statistics for AI/ML",
            subjects: [
              "Object-Oriented Programming with Java",
              "Operating Systems",
              "Design and Analysis of Algorithms",
              "Web Technologies",
              "Statistics for AI/ML",
              "Software Engineering"
            ]
          },
          {
            sem: 3,
            title: "Semester 3 (Specialization): Machine Learning, Deep Learning & Vision",
            isSpecialization: true,
            subjects: [
              "Machine Learning Algorithms",
              "Deep Learning and Neural Networks",
              "Natural Language Processing (NLP)",
              "Computer Vision",
              "Big Data Analytics",
              "Cloud Computing for AI"
            ]
          },
          {
            sem: 4,
            title: "Semester 4 (Specialization): Reinforcement Learning, Generative AI & Capstone",
            isSpecialization: true,
            subjects: [
              "Reinforcement Learning",
              "AI Ethics and Governance",
              "Generative AI and Large Language Models (LLMs)",
              "AI/ML Capstone Project",
              "Elective I",
              "Elective II"
            ]
          }
        ]}
        downloadTitle="Download Curriculum by University"
        downloadSubtitle="Compare the Online MCA in Artificial Intelligence and Machine Learning across our partner universities and download the detailed, semester-wise curriculum PDF for each. Every card below is a self-contained lead-capture unit for the page."
        universities={[
          {
            name: "Manipal University Jaipur",
            specialization: "MCA in AI & Machine Learning",
            logo: IMAGES.mujLogo,
            fallbackLogo: "/images/muj_jaipur_logo.svg",
            image: IMAGES.mujBuilding,
            accreditation: "NAAC A+ | UGC-Entitled | AICTE Approved",
            duration: "24 Months",
            emi: getUniversityMcaEmi("Manipal University Jaipur"),
            batch: getNextUpcomingMonday(),
            pdfSize: "2.5 MB"
          },
          {
            name: "Amity University Online",
            specialization: "MCA in AI & Machine Learning",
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
            specialization: "MCA in AI & Machine Learning",
            logo: IMAGES.lpuLogo,
            fallbackLogo: "/images/lpu-logo.svg",
            image: IMAGES.lpuBuilding,
            accreditation: "NAAC A++ | UGC-Entitled | NIRF Top 50",
            duration: "24 Months",
            emi: getUniversityMcaEmi("LPU Online"),
            batch: getNextUpcomingMonday(),
            pdfSize: "2.4 MB"
          },
          {
            name: "Sikkim Manipal University",
            specialization: "MCA in AI & Machine Learning",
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
          "Computer science, IT and engineering graduates who want to specialise in AI and machine learning",
          "Working software developers and IT professionals looking to move into AI/ML roles",
          "Graduates from mathematics, statistics or analytics backgrounds wanting a technical postgraduate degree",
          "Career switchers with a technical aptitude who want to enter one of the highest-growth areas of technology",
          "Professionals aiming for roles such as Machine Learning Engineer, Data Scientist, AI Researcher or NLP Engineer"
        ]}
        learningExperienceItems={[
          "Live interactive classes conducted by industry-experienced faculty",
          "Recorded sessions available for revision, anytime and anywhere",
          "Real-world case studies and a specialization-focused capstone project",
          "Access to a Learning Management System (LMS) with study material, assignments and assessments",
          "Mentorship and doubt-resolution support throughout the programme",
          "Peer learning through discussion forums and group projects"
        ]}
        facultyTitle="Learn From Faculty Who Bring the MCA in Artificial Intelligence and Machine Learning Industry Into the Classroom"
        facultySubtitle="Guidance from machine learning researchers, deep learning engineers, data scientists, and senior computer applications professors."
        genericFacultyList={[
          {
            role: "Programme Faculty - Core Computing",
            desc: "15+ years combined industry and teaching experience across data structures, algorithms, and computational modeling."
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
            id: "mca-aiml-video-1",
            studentName: "Rohit Verma",
            programme: "Online MCA in Artificial Intelligence and Machine Learning",
            university: "Manipal University Jaipur",
            thumbnail: "/images/manipal-campus.png",
            youtubeId: "dQw4w9WgXcQ",
            context: "The live classes fit perfectly around my job, and the MCA in Artificial Intelligence and Machine Learning specialization gave me the exact skills I needed to move into an AI Software Developer role.",
            batchOrPlacement: "Now working as: AI Software Developer",
            duration: "1:42"
          },
          {
            id: "mca-aiml-video-2",
            studentName: "Neha Nair",
            programme: "Online MCA in Artificial Intelligence and Machine Learning",
            university: "Amity University Online",
            thumbnail: "/images/amity-campus.webp",
            youtubeId: "dQw4w9WgXcQ",
            context: "The capstone project and neural network simulations felt real, not just theory. It helped me speak confidently about deep learning and computer vision in interviews.",
            batchOrPlacement: "Now working as: Data Scientist",
            duration: "2:05"
          },
          {
            id: "mca-aiml-video-3",
            studentName: "Vikram Kulkarni",
            programme: "Online MCA in Artificial Intelligence and Machine Learning",
            university: "LPU Online",
            thumbnail: "/images/lovely-campus.webp",
            youtubeId: "dQw4w9WgXcQ",
            context: "The placement assistance team helped me rework my resume and prepare for interviews. I landed an NLP Engineer role within months of graduating.",
            batchOrPlacement: "Now working as: NLP Engineer",
            duration: "1:58"
          }
        ]}
        placementTitle="Placement / Career Support"
        placementSubtitle="Dedicated assistance bridging machine learning frameworks and large language models with enterprise hiring teams."
        placementPillars={[
          {
            title: "Placement Assistance & Career Counselling",
            desc: "Placement assistance and career counselling throughout and after the programme"
          },
          {
            title: "Resume Building & AI Technical Mock Interviews",
            desc: "Resume building and interview preparation support"
          },
          {
            title: "Recruiter & Tech Employer Networks",
            desc: "Access to recruiter and employer networks maintained by partner universities"
          },
          {
            title: "Career Guidance Sessions",
            desc: "Career guidance sessions to help you choose the right specialization and career path"
          }
        ]}
        hiringTitle="Top Hiring Companies"
        hiringSubtitle="Organisations actively hiring for artificial intelligence and machine learning roles in India include:"
        hiringCompanies={[
          "TCS",
          "Wipro",
          "HCLTech",
          "Capgemini",
          "Infosys",
          "Accenture",
          "Fractal Analytics",
          "Persistent Systems"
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
              Featured Universities for Online MCA in AI &amp; ML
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
                  Online MCA with AI &amp; ML track featuring hands-on coding, live faculty interaction, and placement drives.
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
                  Comprehensive AI curriculum with deep learning, computer vision, and globally recognized credentials.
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
                  UGC-entitled MCA in AI &amp; ML with top NIRF rankings and practical projects in machine learning frameworks.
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
                  Flexible Online MCA with machine learning electives, dedicated academic mentors, and affordable fees.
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
                  to="/online-mca/data-science/"
                  className="text-xs font-semibold text-[#0B1B48] hover:text-[#F26522] hover:bg-orange-50 bg-blue-50/60 border border-blue-200 px-2.5 py-1 rounded-md transition-colors"
                >
                  MCA in Data Science →
                </Link>
                <Link
                  to="/online-mca/cloud-computing/"
                  className="text-xs font-semibold text-[#0B1B48] hover:text-[#F26522] hover:bg-orange-50 bg-blue-50/60 border border-blue-200 px-2.5 py-1 rounded-md transition-colors"
                >
                  MCA in Cloud Computing →
                </Link>
                <Link
                  to="/online-mca/cybersecurity/"
                  className="text-xs font-semibold text-[#0B1B48] hover:text-[#F26522] hover:bg-orange-50 bg-blue-50/60 border border-blue-200 px-2.5 py-1 rounded-md transition-colors"
                >
                  MCA in Cybersecurity →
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
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 12. Admission, 13. Fees & EMI, 17. Comparison Section, 18. FAQs, 19. Final CTA */}
      <MarketingComparisonFaq 
        admissionEligibility={{
          title: "Bachelor's Degree with Mathematics or Statistics at 10+2 or Graduation Level",
          description: "Eligibility: A bachelor's degree in any discipline from a recognised university with Mathematics or Statistics as a subject at 10+2 or graduation level, typically with a minimum of 50% aggregate marks (may vary slightly by university). Candidates from Computer Science, IT, Electronics or related backgrounds are common applicants, though a technical background is not always mandatory."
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
            title: 'Select MCA in Artificial Intelligence and Machine Learning as your specialization',
            subtitle: 'Step 2',
            description: 'Choose AI & ML as your specialized postgraduate computing track.',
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
        comparisonTitle="Online MCA in AI and ML vs a Regular MCA or IGNOU Programme"
        comparisonSubtitle="Detailed comparison between curriculum focus, delivery model, faculty interaction, and career mobility"
        comparisonColumns={{
          col1: "Factor",
          col2: "Online MCA in AI & ML (This Programme)",
          col3: "Regular General MCA",
          col4: "IGNOU / Public University Distance MCA"
        }}
        comparisonRows={[
          {
            factor: "Specialization Depth",
            thisSpec: "70-80% AI/ML-focused electives: machine learning, deep learning, NLP, computer vision, generative AI",
            alt: "General MCA: broad computing curriculum with AI/ML as one elective at most",
            alt2: "Varies; IGNOU and similar public university distance MCAs are typically broader and less AI-focused, with limited live interaction"
          },
          {
            factor: "Delivery & Support",
            thisSpec: "Live online classes, recorded sessions, LMS, placement assistance and mentorship",
            alt: "Regular full-time, on-campus delivery only",
            alt2: "Primarily self-study with study material, limited live faculty interaction"
          },
          {
            factor: "Best Suited For",
            thisSpec: "Working professionals and graduates wanting a focused AI/ML career path with full flexibility",
            alt: "Fresh graduates able to attend full-time, on-campus classes",
            alt2: "Learners prioritising the lowest cost over specialization depth or placement support"
          }
        ]}
        faqsData={[
          {
            q: "Q1. What is an MCA in AI and ML?",
            a: "An MCA in Artificial Intelligence and Machine Learning (also referred to as MCA in AI, MCA AI ML, or MCA in AI and Data Science depending on the university) is a 2-year, UGC-entitled postgraduate degree that combines core computer applications subjects with a specialization in AI, machine learning, deep learning and related technologies."
          },
          {
            q: "Q2. Can I do MCA in AI and ML without a computer science background?",
            a: "Yes. Most universities accept graduates from any discipline provided they have studied Mathematics or Statistics at the 10+2 or graduation level, though a computer science, IT or engineering background is common and helpful."
          },
          {
            q: "Q3. What is the MCA in AI syllabus?",
            a: "The syllabus covers core computing subjects such as programming, data structures, algorithms and databases in the first year, followed by specialization subjects like machine learning, deep learning, NLP, computer vision, big data and generative AI in the second year. A full semester-wise breakdown is provided in the Curriculum section above."
          },
          {
            q: "Q4. What is the salary after MCA in AI and ML in India?",
            a: "Entry-level salaries for MCA AI and ML graduates in India typically range from approximately Rs. 10 to Rs. 16 LPA depending on the role and employer, which works out to roughly Rs. 83,000 to Rs. 1,33,000 per month before tax. Senior roles in machine learning engineering, data science and AI research can pay significantly more with experience."
          },
          {
            q: "Q5. Which are the best MCA in AI and ML colleges in India?",
            a: "Among universities offering a verified Online MCA in AI and ML, Manipal University Jaipur, Amity University Online, LPU Online and Sikkim Manipal University are strong options to compare on curriculum depth, fees and placement support. We recommend comparing these directly through our counselling team before choosing."
          },
          {
            q: "Q6. Is there an MCA in AI and ML through IGNOU?",
            a: "IGNOU offers postgraduate computer applications and data science-related programmes through its own distance education mode, but it is a separate public university and not part of our partner network. If you are comparing IGNOU against a private online MCA in AI and ML, the main trade-offs are typically lower fees at IGNOU versus stronger live faculty interaction, industry-aligned curriculum and placement support with our partner universities."
          },
          {
            q: "Q7. Is an Online MCA in AI and ML valid for jobs in India?",
            a: "Yes. A UGC-entitled Online MCA from an approved university is recognised across India for employment and further studies, on par with a regular, on-campus MCA degree."
          },
          {
            q: "Q8. What is the difference between MCA in AI, MCA in AI and ML, and MCA in AI and Data Science?",
            a: "These are largely overlapping specialization names used by different universities for very similar curricula. MCA in AI and ML typically emphasises machine learning and deep learning, while MCA in AI and Data Science places more weight on data analytics and statistics; check the exact syllabus of your chosen university, as naming conventions vary."
          },
          {
            q: "Q9. I am based in a city like Bangalore, Pune, Chennai, Gurugram, Mumbai, Lucknow or in Kerala or Chandigarh. Can I still join this MCA?",
            a: "Yes. Since this is a 100% online, UGC-entitled MCA, you can enrol and study from any city in India, including Bangalore, Pune, Chennai, Gurugram, Mumbai, Lucknow, Kerala and Chandigarh, without relocating. Live classes and recordings are accessible from anywhere with an internet connection."
          },
          {
            q: "Q10. Is EMI available for the programme fee?",
            a: "Yes. Most partner universities offer EMI and instalment options, along with scholarships for eligible candidates."
          }
        ]}
        ctaTitle="Get Complete MCA in Artificial Intelligence and Machine Learning Programme Information"
        ctaSubtitle="Get details about: Eligibility, Fees & EMI, Curriculum, Career Opportunities, Admission Process, Programme Duration"
        ctaButtonText="Get Details"
        defaultSpecialization="MCA in AI & ML"
      />
      
      {/* Mobile Sticky CTA Footer */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-2 z-40 flex items-center gap-2 shadow-[0_-4px_16px_rgba(0,0,0,0.08)]">
        <button
          onClick={() => {
            trackConversion('form_submit', { form_trigger: 'mobile_sticky_get_details', course: 'MCA in AI & ML' });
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
          onClick={() => trackConversion('whatsapp_click', { course: 'MCA in AI & ML' })}
          className="flex-1 bg-[#25D366] text-white py-2.5 px-2 rounded-lg font-bold text-xs text-center flex items-center justify-center gap-1 shadow-sm cursor-pointer"
        >
          <MessageSquare size={14} /> WhatsApp
        </a>
        <a
          href="tel:+919986893013"
          onClick={() => trackConversion('call_click', { course: 'MCA in AI & ML' })}
          className="flex-1 bg-gray-800 text-white py-2.5 px-2 rounded-lg font-bold text-xs text-center flex items-center justify-center gap-1 shadow-sm font-sans cursor-pointer"
        >
          <Phone size={14} /> Call
        </a>
      </div>
    </div>
  );
}
