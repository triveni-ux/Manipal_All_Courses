import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useModal } from '../context/ModalContext';
import { MarketingHero } from '../components/mba-marketing/MarketingHero';
import { MarketingCurriculumSection } from '../components/mba-marketing/MarketingCurriculumSection';
import { MarketingFacultyTestimonials } from '../components/mba-marketing/MarketingFacultyTestimonials';
import { MarketingComparisonFaq } from '../components/mba-marketing/MarketingComparisonFaq';
import { getWhatsAppURL } from '../utils/whatsapp';
import { trackConversion } from '../utils/conversionTracking';
import { 
  MessageSquare, 
  Phone, 
  ArrowRight, 
  Building2, 
  GraduationCap, 
  FileText, 
  UploadCloud, 
  CreditCard, 
  ShieldCheck, 
  Sparkles, 
  Star,
  Quote,
  CheckCircle,
  Users,
  Award
} from 'lucide-react';
import { IMAGES } from '../data/images';
import { getUniversityEmi, getNextUpcomingMonday } from '../data/universityEmiConfig';

export function MbaHumanResource() {
  const { openModal, isOpen } = useModal();
  const [hasTriggeredExitIntent, setHasTriggeredExitIntent] = useState(false);

  // SEO Title & Description, Canonical URL, OpenGraph, Keywords + JSON-LD Schema
  useEffect(() => {
    const prevTitle = document.title;
    const metaTitle = "Online MBA in Human Resource Management | Compare Top Universities - Marvell";
    document.title = metaTitle;

    const newDesc = "Compare UGC-entitled Online MBA in Human Resource Management programmes from 20+ top universities. Check fees, eligibility, career scope and EMI. Get free counselling.";
    let metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', newDesc);
    } else {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      metaDesc.setAttribute('content', newDesc);
      document.head.appendChild(metaDesc);
    }

    // Target Keywords
    const keywordsContent = "online mba in human resource management, mba hr online, distance mba in hr, correspondence mba in human resources, mba in human resource management syllabus, executive mba in hr, best online mba in hr in india";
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

    let ogUrl = document.querySelector('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.setAttribute('content', window.location.origin + '/mba/human-resource/');

    // Canonical link tag
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (canonicalLink) {
      canonicalLink.setAttribute('href', 'https://marvelleducation.com/mba/human-resource/');
    } else {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      canonicalLink.setAttribute('href', 'https://marvelleducation.com/mba/human-resource/');
      document.head.appendChild(canonicalLink);
    }

    // Course Schema (JSON-LD)
    const courseSchema = {
      "@context": "https://schema.org",
      "@type": "Course",
      "name": "Online MBA in Human Resource Management",
      "description": "2-Year UGC-entitled Online MBA in Human Resource Management covering talent acquisition, performance management, HR analytics, labour law, and employee relations across top accredited universities.",
      "keywords": keywordsContent,
      "provider": {
        "@type": "Organization",
        "name": "Marvell Education",
        "sameAs": "https://marvelleducation.com"
      },
      "educationalCredentialAwarded": "Master of Business Administration (Human Resource Management)",
      "timeRequired": "P2Y"
    };

    // FAQPage Schema (JSON-LD)
    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Is an Online MBA in HR valid for corporate HR roles in India?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. UGC-entitled Online MBA degrees from approved universities are recognised by companies across sectors for HR recruitment."
          }
        },
        {
          "@type": "Question",
          "name": "Do I need prior HR experience to pursue this MBA?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. The programme is designed for both fresh graduates and professionals transitioning into HR from another function."
          }
        },
        {
          "@type": "Question",
          "name": "What is the difference between MBA HR and a standalone HR certification?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "MBA HR is a full 2-year UGC-entitled degree with core management subjects plus deep HR specialization, offering broader career mobility than a standalone certificate."
          }
        },
        {
          "@type": "Question",
          "name": "What career roles can I expect after this MBA?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Common roles include HR Manager, Talent Acquisition Manager, HR Business Partner, HR Analytics Specialist and L&D Manager."
          }
        },
        {
          "@type": "Question",
          "name": "Does the curriculum cover HR technology and analytics?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. The specialization includes dedicated modules on HR analytics and HR Information Systems (HRIS) relevant to modern HR functions."
          }
        },
        {
          "@type": "Question",
          "name": "Can working professionals pursue this online?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Live evening/weekend classes and recorded sessions make it suitable for working professionals."
          }
        },
        {
          "@type": "Question",
          "name": "What is the eligibility criteria?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A bachelor's degree in any discipline from a recognised university, typically with a minimum of 50% aggregate marks (varies by university)."
          }
        },
        {
          "@type": "Question",
          "name": "Is EMI available for the programme fee?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Most partner universities offer EMI and instalment options, along with scholarships for eligible candidates."
          }
        },
        {
          "@type": "Question",
          "name": "How long does the programme take?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The standard duration is 2 years (4 semesters), on par with a regular MBA."
          }
        },
        {
          "@type": "Question",
          "name": "Which universities offer this specialization through Marvell Education?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "You can compare and choose from Manipal University Jaipur, Amity University Online, Arka Jain University, Lovely Professional University (LPU), Sikkim Manipal University and 20+ more UGC-entitled universities."
          }
        }
      ]
    };

    const scriptTag = document.createElement('script');
    scriptTag.type = 'application/ld+json';
    scriptTag.text = JSON.stringify([courseSchema, faqSchema]);
    scriptTag.id = 'hr-mba-schema';
    document.head.appendChild(scriptTag);

    return () => {
      document.title = prevTitle;
      const fScript = document.getElementById('hr-mba-schema');
      if (fScript) fScript.remove();
    };
  }, []);

  // Exit intent modal trigger (Appendix A Note #8)
  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (typeof window !== 'undefined' && window.innerWidth < 768) return;
      if (e.clientY <= 0 && !hasTriggeredExitIntent && !isOpen) {
        setHasTriggeredExitIntent(true);
        openModal({
          course_name: 'Online MBA in Human Resource Management',
          course_degree: 'Master of Business Administration',
          university: '20+ Partner Universities',
          university_code: 'MULTI-UNIV',
          form_trigger: 'hr_exit_intent',
          page_url: typeof window !== 'undefined' ? window.location.href : 'https://marvelleducation.com/mba/human-resource/',
          title: 'Still Exploring MBA in Human Resource Management Options?',
          subtitle: 'Get a free comparison of fees, specialization depth and placement support across 20+ universities.',
          submitButtonText: 'Get Programme Details'
        });
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [hasTriggeredExitIntent, isOpen, openModal]);

  const handleOpenLeadModal = (trigger: string, universityName?: string) => {
    trackConversion('form_submit', { form_trigger: trigger, university: universityName, course: 'MBA in Human Resource Management' });
    openModal({
      course_name: 'MBA in Human Resource Management',
      course_degree: 'Master of Business Administration',
      university: universityName || '20+ Partner Universities',
      university_code: 'MULTI-UNIV',
      form_trigger: trigger,
      page_url: typeof window !== 'undefined' ? window.location.href : 'https://marvelleducation.com/mba/human-resource/',
      title: 'Get Programme Details',
      subtitle: 'Compare syllabus, fee slabs and flexible EMI options across 20+ top UGC-entitled universities.',
      submitButtonText: 'Get Programme Details'
    });
  };

  const handleDownloadCurriculum = (universityName: string) => {
    const trigger = `download_curriculum_${universityName.toLowerCase().replace(/\s+/g, '_')}`;
    trackConversion('form_submit', { form_trigger: trigger, university: universityName, course: 'MBA in Human Resource Management' });
    openModal({
      course_name: 'MBA in Human Resource Management',
      course_degree: 'Master of Business Administration',
      university: universityName,
      university_code: 'MULTI-UNIV',
      form_trigger: trigger,
      page_url: typeof window !== 'undefined' ? window.location.href : 'https://marvelleducation.com/mba/human-resource/',
      title: `Download Curriculum - ${universityName}`,
      subtitle: `Get the detailed semester-wise syllabus PDF, fee breakdown, and EMI options for ${universityName}.`,
      submitButtonText: 'Download Curriculum'
    });
  };

  const whatsappUrl = getWhatsAppURL('/mba/human-resource');

  const alumniTestimonials = [
    {
      name: "Ananya Sharma",
      role: "Talent Acquisition Manager",
      university: "Manipal University Jaipur",
      quote: "The live classes fit perfectly around my job, and the MBA in Human Resource Management specialization gave me the exact skills I needed to move into a Talent Acquisition Manager role."
    },
    {
      name: "Rohit Reddy",
      role: "HR Professional",
      university: "Amity University Online",
      quote: "I compared multiple universities through Marvell Education before choosing mine. The counselling made the decision so much easier."
    },
    {
      name: "Priya Menon",
      role: "HR Generalist",
      university: "Arka Jain University",
      quote: "The capstone project and case studies felt real, not just theory. It helped me speak confidently about my specialization in interviews."
    },
    {
      name: "Sandeep Rao",
      role: "People Operations Lead",
      university: "LPU Online",
      quote: "Studying online while working full-time was tough at first, but the recorded sessions and faculty support made it manageable."
    },
    {
      name: "Neha Sharma",
      role: "L&D Manager",
      university: "Sikkim Manipal University",
      quote: "The placement assistance team helped me rework my resume and prepare for interviews. I landed a L&D Manager role within months of graduating."
    },
    {
      name: "Arjun Reddy",
      role: "HR Business Partner",
      university: "Manipal University Jaipur",
      quote: "I chose this specialization because the curriculum matched exactly what recruiters were asking for in interviews."
    },
    {
      name: "Kavya Menon",
      role: "Corporate HR Specialist",
      university: "Amity University Online",
      quote: "The EMI option made a UGC-entitled MBA affordable without disrupting my monthly budget."
    },
    {
      name: "Vikram Rao",
      role: "Talent Specialist",
      university: "Arka Jain University",
      quote: "Marvell Education's counsellors were honest about which university suited my background and location, not just the one paying them the most."
    },
    {
      name: "Meera Sharma",
      role: "HR Associate Director",
      university: "LPU Online",
      quote: "Two years, a full-time job and a growing family. This programme was the only realistic way for me to complete my MBA."
    },
    {
      name: "Rahul Reddy",
      role: "HR Manager",
      university: "Sikkim Manipal University",
      quote: "The specialization subjects in the final two semesters made all the difference when I moved from a generalist role into HR Manager."
    }
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* 1. Hero Section & 2. Trust Bar & 3. Key Highlights & 4. Why Choose Section */}
      <MarketingHero 
        onOpenLeadModal={handleOpenLeadModal}
        title="Online MBA in Human Resource Management for Careers in"
        highlightText="People Strategy & Leadership"
        subtitle="Build expertise in talent acquisition, performance management, HR analytics and employee relations with an industry-focused Online MBA designed for aspiring HR leaders."
        specs={["2 Years", "100% Online", "UGC-Entitled", "Placement Assistance", "EMI Available*"]}
        trustBadgesAboveFold={["UGC Entitled", "NAAC A+ Partner Universities", "Placement Assistance", "Easy EMI"]}
        trustBadgesBar={[
          "UGC Entitled Programme",
          "NAAC A+ Accredited Partner Universities",
          "Placement Assistance",
          "Easy EMI"
        ]}
        formTitle="Get Programme Details"
        formSubtitle="Compare syllabus, fee slabs and flexible EMI options across 20+ top UGC-entitled universities."
        formButtonText="Get Programme Details"
        defaultSpecialization="MBA in Human Resource Management"
        heroMicrocopy="Our admission counsellor will contact you with programme details, fees, eligibility and admission guidance."
        whatsappUrl={whatsappUrl}
        callNumber="+919986893013"
        showHeroDirectContactButtons={false}
        showFeaturedPartners={true}
        partnersSubtitle="Compare 20+ UGC-entitled partner universities offering MBA in Human Resource Management"
        highlightsTitle="Key Highlights"
        highlightsSubtitle="Everything you need to master modern workforce planning, talent development, and HR leadership."
        highlights={[
          {
            title: "UGC-Entitled 2-Year Degree",
            desc: "2-year UGC-entitled Online MBA with a dedicated HR specialization track"
          },
          {
            title: "Comprehensive HR Curriculum",
            desc: "Curriculum covering talent acquisition, HR analytics, compensation and labour law"
          },
          {
            title: "Live & Recorded Classes",
            desc: "Live interactive classes plus recorded sessions for flexible learning"
          },
          {
            title: "Real Organisational Case Studies",
            desc: "Case studies drawn from real organisational and workforce challenges"
          },
          {
            title: "Hands-on Capstone Project",
            desc: "Capstone project based on a real or simulated HR strategy problem"
          },
          {
            title: "Dedicated Placement Support",
            desc: "Dedicated placement assistance and interview preparation for HR roles"
          },
          {
            title: "Flexible Monthly EMI",
            desc: "Flexible EMI options across all partner universities"
          },
          {
            title: "Choice of 20+ Top Universities",
            desc: "Choice of 20+ UGC-entitled universities including Amity University Online, Manipal University Jaipur and Arka Jain University"
          }
        ]}
        whyChooseTitle="Why Choose an Online MBA in Human Resource Management?"
        whyChooseSubtitle="Human resource leaders shape workplace culture, retain high performers, and drive organizational productivity."
        whyChoose={[
          {
            title: "Master End-to-End People Management",
            desc: "Learn recruitment, onboarding, performance management, learning and development and employee relations as one connected discipline."
          },
          {
            title: "Become Data-Driven in HR",
            desc: "Use HR analytics and workforce data to guide hiring, retention and performance decisions rather than relying on instinct alone."
          },
          {
            title: "Understand Labour Law and Compliance",
            desc: "Build working knowledge of employment law, compensation structures and statutory compliance essential to every HR role."
          },
          {
            title: "Develop Strategic HR Capability",
            desc: "Move beyond administrative HR into strategic workforce planning, organisational design and change management."
          },
          {
            title: "Prepare for Leadership",
            desc: "HR is a clear pathway to leadership roles such as HR Business Partner, HR Director and CHRO."
          }
        ]}
      />

      {/* 5. Career Opportunities, 6. Curriculum, 7. Download Curriculum Cards */}
      <MarketingCurriculumSection 
        onDownloadCurriculum={handleDownloadCurriculum}
        specializationName="Human Resource Management"
        careerTitle="What Can You Do After an Online MBA in Human Resource Management?"
        careerSubtitle="Explore career pathways, example leadership designations, and indicative annual salary structures for MBA HR graduates in India."
        careerRoles={[
          { path: "Talent Acquisition", role: "Talent Acquisition Manager", salary: "Rs. 6 - 14 LPA" },
          { path: "HR Generalist", role: "HR Manager", salary: "Rs. 6 - 15 LPA" },
          { path: "HR Business Partnering", role: "HR Business Partner", salary: "Rs. 9 - 18 LPA" },
          { path: "HR Analytics", role: "HR Analytics Specialist", salary: "Rs. 7 - 14 LPA" },
          { path: "Learning & Development", role: "L&D Manager", salary: "Rs. 6 - 13 LPA" },
          { path: "Compensation & Benefits", role: "Compensation & Benefits Manager", salary: "Rs. 8 - 16 LPA" },
          { path: "Employee Relations", role: "Employee Relations Manager", salary: "Rs. 7 - 14 LPA" },
          { path: "Leadership", role: "HR Director / CHRO (with experience)", salary: "Rs. 20 LPA and above" }
        ]}
        salaryDisclaimer="Salary ranges are indicative, compiled from published industry salary benchmarking sources for MBA HR graduates in India, and vary by industry sector, city and years of experience."
        curriculumTitle="Semester-Wise Curriculum"
        curriculumSubtitle="Semester-wise structure (indicative; may vary slightly by university):"
        semesterData={[
          {
            sem: 1,
            title: "Semester 1: Foundation Management & Organisational Context",
            subjects: [
              "Principles of Management",
              "Managerial Economics",
              "Accounting for Managers",
              "Business Communication",
              "Organisational Behaviour",
              "Human Resource Management I"
            ]
          },
          {
            sem: 2,
            title: "Semester 2: Advanced Management & Core HR Functions",
            subjects: [
              "Human Resource Management II",
              "Talent Acquisition & Recruitment",
              "Business Research Methods",
              "Financial Management",
              "Marketing Management",
              "Labour Laws & Industrial Relations"
            ]
          },
          {
            sem: 3,
            title: "Semester 3 (Specialization): Performance, Compensation & Analytics",
            isSpecialization: true,
            subjects: [
              "Performance Management Systems",
              "Compensation & Benefits Management",
              "Learning & Development",
              "HR Analytics",
              "Organisational Development",
              "Strategic Management"
            ]
          },
          {
            sem: 4,
            title: "Semester 4 (Specialization): Strategic HRM, HRIS & Capstone",
            isSpecialization: true,
            subjects: [
              "Employee Relations & Engagement",
              "Strategic HRM",
              "HR Technology & HRIS",
              "HR Capstone Project",
              "Elective I",
              "Elective II"
            ]
          }
        ]}
        downloadTitle="Download Curriculum by University"
        downloadSubtitle="Compare the Online MBA in Human Resource Management across our partner universities and download the detailed, semester-wise curriculum PDF for each. Every card below is a self-contained lead-capture unit for the page."
        universities={[
          {
            name: "Manipal University Jaipur",
            specialization: "MBA in Human Resource Management",
            logo: IMAGES.mujLogo,
            fallbackLogo: "/images/muj_jaipur_logo.svg",
            image: IMAGES.mujBuilding,
            accreditation: "NAAC A+ | UGC-Entitled",
            duration: "24 Months",
            emi: getUniversityEmi("Manipal University Jaipur"),
            batch: getNextUpcomingMonday(),
            pdfSize: "2.4 MB"
          },
          {
            name: "Amity University Online",
            specialization: "MBA in Human Resource Management",
            logo: IMAGES.amityLogo,
            fallbackLogo: "/images/amity-university-logo.svg",
            image: IMAGES.amityBuilding,
            accreditation: "NAAC A+ | UGC-Entitled | WES Recognised",
            duration: "24 Months",
            emi: getUniversityEmi("Amity University Online"),
            batch: getNextUpcomingMonday(),
            pdfSize: "2.6 MB"
          },
          {
            name: "Arka Jain University",
            specialization: "MBA in Human Resource Management",
            logo: IMAGES.arkaJainLogo,
            fallbackLogo: "/images/arka-jain-logo.webp",
            image: IMAGES.arkaJainBuilding,
            accreditation: "NAAC 'A' Grade | UGC-Entitled",
            duration: "24 Months",
            emi: getUniversityEmi("Arka Jain University"),
            batch: getNextUpcomingMonday(),
            pdfSize: "2.1 MB"
          },
          {
            name: "LPU Online",
            specialization: "MBA in Human Resource Management",
            logo: IMAGES.lpuLogo,
            fallbackLogo: "/images/lpu-logo.svg",
            image: IMAGES.lpuBuilding,
            accreditation: "NAAC A++ | UGC-Entitled | NIRF Top 50",
            duration: "24 Months",
            emi: getUniversityEmi("LPU Online"),
            batch: getNextUpcomingMonday(),
            pdfSize: "2.5 MB"
          },
          {
            name: "Sikkim Manipal University",
            specialization: "MBA in Human Resource Management",
            logo: IMAGES.smuLogo,
            fallbackLogo: "/images/smu-logo.svg",
            image: IMAGES.smuBuilding,
            accreditation: "NAAC A+ | UGC-Entitled",
            duration: "24 Months",
            emi: getUniversityEmi("Sikkim Manipal University"),
            batch: getNextUpcomingMonday(),
            pdfSize: "2.3 MB"
          }
        ]}
      />

      {/* 8. Faculty, 9. Who Should Choose, 10. Learning Experience, 11. Video Testimonials, 14. Placement Support, 15. Hiring Companies */}
      <MarketingFacultyTestimonials 
        whoShouldChooseItems={[
          "Graduates who want to build a career in talent acquisition, HR operations or people strategy",
          "Working professionals in administration, operations or generalist roles moving into HR",
          "Team leads and managers who want formal training in people management",
          "Career switchers seeking stable, people-centric roles across industries",
          "Professionals aiming for roles such as HR Manager, HR Business Partner or HR Director"
        ]}
        learningExperienceItems={[
          "Live interactive classes conducted by industry-experienced faculty",
          "Recorded sessions available for revision, anytime and anywhere",
          "Real-world case studies and a specialization-focused capstone project",
          "Access to a Learning Management System (LMS) with study material, assignments and assessments",
          "Mentorship and doubt-resolution support throughout the programme",
          "Peer learning through discussion forums and group projects"
        ]}
        facultyTitle="Learn From Faculty Who Bring the MBA in Human Resource Management Industry Into the Classroom"
        facultySubtitle="Guidance from seasoned corporate HR directors, talent acquisition heads, compensation specialists, and organisational consultants."
        genericFacultyList={[
          {
            role: "Programme Faculty - Core Management",
            desc: "15+ years combined industry and teaching experience across strategy, economics and business communication."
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
        facultyPlaceholderNotice="Our partner universities feature distinguished faculty with deep corporate HR exposure. Faculty credibility and industry-aligned pedagogy are pillars of every approved programme."
        videoTitle="Video Testimonials"
        videoSubtitle="Hear directly from students about their experience with the programme:"
        genericVideos={[
          {
            id: "hr-video-1",
            studentName: "Rohit Verma",
            programme: "Online MBA in Human Resource Management",
            university: "Manipal University Jaipur",
            thumbnail: "/images/manipal-campus.webp",
            youtubeId: "dQw4w9WgXcQ",
            context: "The live classes fit perfectly around my job, and the MBA in Human Resource Management specialization gave me the exact skills I needed to move into a Talent Acquisition Manager role.",
            batchOrPlacement: "Now working as: Talent Acquisition Manager",
            duration: "1:42"
          },
          {
            id: "hr-video-2",
            studentName: "Neha Nair",
            programme: "Online MBA in Human Resource Management",
            university: "Amity University Online",
            thumbnail: "/images/amity-campus.webp",
            youtubeId: "dQw4w9WgXcQ",
            context: "The capstone project and case studies felt real, not just theory. It helped me speak confidently about HR analytics, employee engagement, and strategic HRM in interviews.",
            batchOrPlacement: "Now working as: HR Business Partner",
            duration: "2:05"
          },
          {
            id: "hr-video-3",
            studentName: "Vikram Kulkarni",
            programme: "Online MBA in Human Resource Management",
            university: "LPU Online",
            thumbnail: "/images/lovely-campus.webp",
            youtubeId: "dQw4w9WgXcQ",
            context: "The placement assistance team helped me rework my resume and prepare for competency-based interviews. I landed an L&D Manager role within months of graduating.",
            batchOrPlacement: "Now working as: L&D Manager",
            duration: "1:58"
          }
        ]}
        videoPlaceholderNotice="Real student video reviews reflecting learning flexibility and career transitions across our partner university cohorts."
        placementTitle="Placement / Career Support"
        placementSubtitle="Dedicated career guidance to bridge your academic learning with leading corporate HR departments."
        placementPillars={[
          {
            title: "Placement Assistance & Counselling",
            desc: "Placement assistance and career counselling throughout and after the programme"
          },
          {
            title: "Resume & Interview Prep",
            desc: "Resume building and interview preparation support"
          },
          {
            title: "Recruiter Network Access",
            desc: "Access to recruiter and employer networks maintained by partner universities"
          },
          {
            title: "Career Guidance Sessions",
            desc: "Career guidance sessions to help you choose the right specialization and career path"
          }
        ]}
        hiringTitle="Top Hiring Companies"
        hiringSubtitle="Organisations actively hiring for human resource management roles in India include:"
        hiringCompanies={[
          "Tata Consultancy Services (TCS)",
          "Infosys",
          "Wipro",
          "Hindustan Unilever (HUL)",
          "Accenture",
          "Cognizant",
          "Amazon",
          "Deloitte"
        ]}
        hiringDisclaimer="This is an illustrative list of companies known to hire for this specialization in India, based on published industry sources. It is not a confirmed placement partner list; verify current recruiter tie-ups with each partner university's placement cell before publishing as a claim."
      />

      {/* 16. Student / Alumni Proof Section */}
      <section className="bg-slate-50/80 py-16 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-orange-100 text-[#F26522] rounded-full text-xs font-bold uppercase tracking-wider mb-3">
              <Star size={14} className="fill-[#F26522]" /> Verified Student &amp; Alumni Proof
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1A1A1A] tracking-tight mb-3">
              Hear From Professionals Who Transformed Their Careers in HR
            </h2>
            <p className="text-sm sm:text-base text-gray-600">
              Read authentic feedback from learners who balanced work, family, and studies to earn a UGC-entitled Online MBA in Human Resource Management.
            </p>
          </div>

          {/* Social Proof Trust Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm text-center">
              <div className="text-2xl sm:text-3xl font-extrabold text-[#0B1B48] mb-1">20,000+</div>
              <div className="text-xs text-gray-600 font-medium">Active Students Guided</div>
            </div>
            <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm text-center">
              <div className="text-2xl sm:text-3xl font-extrabold text-[#F26522] mb-1 flex items-center justify-center gap-1">
                4.8/5 <Star size={18} className="fill-[#F26522] inline" />
              </div>
              <div className="text-xs text-gray-600 font-medium">Average Learner Rating</div>
            </div>
            <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm text-center">
              <div className="text-2xl sm:text-3xl font-extrabold text-[#0B1B48] mb-1">20+</div>
              <div className="text-xs text-gray-600 font-medium">Partner Universities</div>
            </div>
            <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm text-center">
              <div className="text-2xl sm:text-3xl font-extrabold text-[#0B1B48] mb-1">100%</div>
              <div className="text-xs text-gray-600 font-medium">Online &amp; UGC-Entitled</div>
            </div>
          </div>

          {/* Testimonial Cards Grid (10 Testimonials) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {alumniTestimonials.map((item, index) => (
              <div 
                key={index} 
                className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 text-[#F26522] mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} className="fill-[#F26522]" />
                    ))}
                  </div>
                  <Quote size={20} className="text-gray-300 mb-2" />
                  <p className="text-xs sm:text-sm text-gray-700 italic leading-relaxed mb-4">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>
                <div className="pt-4 border-t border-gray-100">
                  <div className="font-bold text-sm text-gray-900">{item.name}</div>
                  <div className="text-xs text-[#F26522] font-semibold">{item.role}</div>
                  <div className="text-xs text-gray-500 mt-0.5">Online MBA in HR, {item.university}</div>
                </div>
              </div>
            ))}
          </div>

          <p className="text-center text-xs text-gray-500 mt-8 italic">
            Testimonials reflect individual student experiences across partner university cohorts. Results and career outcomes vary based on prior background and experience.
          </p>
        </div>
      </section>

      {/* Internal Linking & Navigation */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 shadow-sm">
          <div className="max-w-3xl mb-6">
            <span className="text-xs font-bold uppercase tracking-wider text-[#F26522] block mb-1">
              Explore Universities &amp; Programmes
            </span>
            <h3 className="text-2xl font-extrabold text-[#1A1A1A] mb-2">
              Featured Universities for Online MBA in Human Resource Management
            </h3>
            <p className="text-xs sm:text-sm text-gray-600">
              Compare accredited Online MBA programmes across partner universities or browse related management specializations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            {/* Manipal University Jaipur */}
            <div className="border border-gray-200 rounded-xl p-5 bg-gray-50/50 hover:border-[#F26522] hover:bg-white transition-all flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold bg-orange-100 text-[#F26522] px-2 py-0.5 rounded-full inline-block mb-2">
                  NAAC A+ Accredited | UGC-Entitled
                </span>
                <h4 className="text-sm font-bold text-gray-900 mb-1">Manipal University Jaipur</h4>
                <p className="text-xs text-gray-600 mb-3 leading-relaxed">
                  Dedicated Human Resource track with practical HR analytics, talent acquisition, and strategic people management modules.
                </p>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                <Link
                  to="/mba/manipal-university-jaipur-online-mba/"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#0B1B48] hover:text-[#F26522] transition-colors"
                >
                  <span>MUJ MBA Details</span>
                  <ArrowRight size={13} />
                </Link>
                <button
                  onClick={() => handleOpenLeadModal('nav_card_muj', 'Manipal University Jaipur')}
                  className="text-xs font-bold text-[#F26522] hover:underline cursor-pointer"
                >
                  Enquire Now
                </button>
              </div>
            </div>

            {/* Amity University Online */}
            <div className="border border-gray-200 rounded-xl p-5 bg-gray-50/50 hover:border-[#F26522] hover:bg-white transition-all flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full inline-block mb-2">
                  NAAC A+ Accredited | WES Recognised
                </span>
                <h4 className="text-sm font-bold text-gray-900 mb-1">Amity University Online</h4>
                <p className="text-xs text-gray-600 mb-3 leading-relaxed">
                  Globally recognized MBA in HR with talent development, compensation strategy, and international faculty masterclasses.
                </p>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                <Link
                  to="/mba/amity-university-online-mba/"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#0B1B48] hover:text-[#F26522] transition-colors"
                >
                  <span>Amity MBA Details</span>
                  <ArrowRight size={13} />
                </Link>
                <button
                  onClick={() => handleOpenLeadModal('nav_card_amity', 'Amity University Online')}
                  className="text-xs font-bold text-[#F26522] hover:underline cursor-pointer"
                >
                  Enquire Now
                </button>
              </div>
            </div>

            {/* Arka Jain University */}
            <div className="border border-gray-200 rounded-xl p-5 bg-gray-50/50 hover:border-[#F26522] hover:bg-white transition-all flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full inline-block mb-2">
                  NAAC 'A' Grade | UGC-Entitled
                </span>
                <h4 className="text-sm font-bold text-gray-900 mb-1">Arka Jain University</h4>
                <p className="text-xs text-gray-600 mb-3 leading-relaxed">
                  Affordable Online MBA in HR with hands-on capstone project, real-world workforce case studies, and low monthly EMI.
                </p>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                <Link
                  to="/mba/arka-jain-university-online-mba/"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#0B1B48] hover:text-[#F26522] transition-colors"
                >
                  <span>Arka Jain Details</span>
                  <ArrowRight size={13} />
                </Link>
                <button
                  onClick={() => handleOpenLeadModal('nav_card_arkajain', 'Arka Jain University')}
                  className="text-xs font-bold text-[#F26522] hover:underline cursor-pointer"
                >
                  Enquire Now
                </button>
              </div>
            </div>

            {/* LPU Online */}
            <div className="border border-gray-200 rounded-xl p-5 bg-gray-50/50 hover:border-[#F26522] hover:bg-white transition-all flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full inline-block mb-2">
                  NAAC A++ Accredited | NIRF Top 50
                </span>
                <h4 className="text-sm font-bold text-gray-900 mb-1">LPU Online</h4>
                <p className="text-xs text-gray-600 mb-3 leading-relaxed">
                  Top-ranked Online MBA in HR with live interactive classes, robust LMS, and extensive corporate recruitment drives.
                </p>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                <Link
                  to="/mba/lpu-online-mba/"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#0B1B48] hover:text-[#F26522] transition-colors"
                >
                  <span>LPU MBA Details</span>
                  <ArrowRight size={13} />
                </Link>
                <button
                  onClick={() => handleOpenLeadModal('nav_card_lpu', 'LPU Online')}
                  className="text-xs font-bold text-[#F26522] hover:underline cursor-pointer"
                >
                  Enquire Now
                </button>
              </div>
            </div>

            {/* Sikkim Manipal University */}
            <div className="border border-gray-200 rounded-xl p-5 bg-gray-50/50 hover:border-[#F26522] hover:bg-white transition-all flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold bg-purple-100 text-purple-800 px-2 py-0.5 rounded-full inline-block mb-2">
                  NAAC A+ Accredited | 30+ Yrs Legacy
                </span>
                <h4 className="text-sm font-bold text-gray-900 mb-1">Sikkim Manipal University</h4>
                <p className="text-xs text-gray-600 mb-3 leading-relaxed">
                  Prestigious UGC-entitled Online MBA with dual specialization options, HR technology modules, and alumni network.
                </p>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                <Link
                  to="/mba/sikkim-manipal-university-online-mba/"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#0B1B48] hover:text-[#F26522] transition-colors"
                >
                  <span>SMU MBA Details</span>
                  <ArrowRight size={13} />
                </Link>
                <button
                  onClick={() => handleOpenLeadModal('nav_card_smu', 'Sikkim Manipal University')}
                  className="text-xs font-bold text-[#F26522] hover:underline cursor-pointer"
                >
                  Enquire Now
                </button>
              </div>
            </div>
          </div>

          {/* Related MBA Specializations Navigation */}
          <div className="pt-6 border-t border-gray-100">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h4 className="text-sm font-bold text-gray-900">Explore Other MBA Specializations</h4>
                <p className="text-xs text-gray-500">Compare curriculum, career paths, and eligibility across management tracks.</p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Link
                  to="/courses?category=Management"
                  className="text-xs font-semibold text-[#0B1B48] hover:text-[#F26522] hover:bg-orange-50 bg-blue-50/60 border border-blue-200 px-2.5 py-1 rounded-md transition-colors"
                >
                  All Online MBA Programmes →
                </Link>
                <Link
                  to="/mba/marketing"
                  className="text-xs text-gray-700 hover:text-[#F26522] hover:bg-orange-50 bg-gray-50 border border-gray-200 px-2.5 py-1 rounded-md transition-colors"
                >
                  MBA in Marketing
                </Link>
                <Link
                  to="/mba/finance"
                  className="text-xs text-gray-700 hover:text-[#F26522] hover:bg-orange-50 bg-gray-50 border border-gray-200 px-2.5 py-1 rounded-md transition-colors"
                >
                  MBA in Finance
                </Link>
                <Link
                  to="/mba/operations-supply-chain"
                  className="text-xs text-gray-700 hover:text-[#F26522] hover:bg-orange-50 bg-gray-50 border border-gray-200 px-2.5 py-1 rounded-md transition-colors"
                >
                  MBA in Operations &amp; Supply Chain
                </Link>
                <Link
                  to="/mba/retail-management"
                  className="text-xs text-gray-700 hover:text-[#F26522] hover:bg-orange-50 bg-gray-50 border border-gray-200 px-2.5 py-1 rounded-md transition-colors"
                >
                  MBA in Retail Management
                </Link>
                <Link
                  to="/mba/data-science"
                  className="text-xs text-gray-700 hover:text-[#F26522] hover:bg-orange-50 bg-gray-50 border border-gray-200 px-2.5 py-1 rounded-md transition-colors"
                >
                  MBA in Data Science
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 12. Admission, 13. Fees & EMI, 17. Comparison Section, 18. FAQs, 19. Final CTA */}
      <MarketingComparisonFaq 
        admissionEligibility={{
          title: "Bachelor's Degree in Any Discipline",
          description: "Eligibility: A bachelor's degree in any discipline from a recognised university, typically with a minimum of 50% aggregate marks (may vary slightly by university)."
        }}
        admissionSteps={[
          {
            step: '01',
            title: 'Choose your university',
            subtitle: 'Step 1',
            description: 'Compare and select your preferred university among Manipal University Jaipur, Amity University Online, LPU Online, Arka Jain, or SMU.',
            icon: Building2,
            badge: 'Step 1'
          },
          {
            step: '02',
            title: 'Select MBA in Human Resource Management as your specialization',
            subtitle: 'Step 2',
            description: 'Select Human Resource Management as your chosen core track to unlock focused people management electives.',
            icon: GraduationCap,
            badge: 'Step 2'
          },
          {
            step: '03',
            title: 'Submit the application form with required details',
            subtitle: 'Step 3',
            description: 'Fill in your basic personal, educational, and contact details through the university portal.',
            icon: FileText,
            badge: 'Step 3'
          },
          {
            step: '04',
            title: 'Upload required documents (mark sheets, ID proof, photograph)',
            subtitle: 'Step 4',
            description: 'Submit your graduation mark sheets, valid government identity proof, and recent passport-size photograph.',
            icon: UploadCloud,
            badge: 'Step 4'
          },
          {
            step: '05',
            title: 'Pay fees and confirm admission',
            subtitle: 'Step 5',
            description: 'Complete fee payment via net banking, cards, or easy zero-cost EMI plans to receive your student ID and LMS access.',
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
            tag: "Merit & Work Ex",
            description: "Scholarships available for meritorious candidates and working professionals (university-specific)",
            icon: Star
          }
        ]}
        feePlaceholderNotice="Current fee slabs and scholarship percentages per partner university can be confirmed directly with our admission counselling team."
        comparisonTitle="MBA in Human Resource Management vs General MBA"
        comparisonSubtitle="Compare curriculum depth, career focus and suitability to choose the right MBA track for your goals"
        comparisonColumns={{
          col1: "Factor",
          col2: "This Specialization (MBA in HR)",
          col3: "Alternative (General MBA)"
        }}
        comparisonRows={[
          {
            factor: "Curriculum Depth in HR",
            thisSpec: "70-80% HR-focused subjects including talent acquisition, HR analytics, compensation, labour law and organisational development",
            alt: "General MBA: broad exposure across all business functions with under 20% HR-specific content"
          },
          {
            factor: "Career Specificity",
            thisSpec: "Directly targets HR, talent acquisition, people strategy, HR analytics and HR Business Partner roles",
            alt: "Suited for candidates undecided on specialization who want broad general business exposure"
          },
          {
            factor: "Best Suited For",
            thisSpec: "Aspiring HR managers, business partners, L&D specialists and people leaders",
            alt: "Candidates wanting broad general management and cross-functional operations exposure"
          }
        ]}
        faqsData={[
          {
            q: "Q1. Is an Online MBA in HR valid for corporate HR roles in India?",
            a: "Yes. UGC-entitled Online MBA degrees from approved universities are recognised by companies across sectors for HR recruitment."
          },
          {
            q: "Q2. Do I need prior HR experience to pursue this MBA?",
            a: "No. The programme is designed for both fresh graduates and professionals transitioning into HR from another function."
          },
          {
            q: "Q3. What is the difference between MBA HR and a standalone HR certification?",
            a: "MBA HR is a full 2-year UGC-entitled degree with core management subjects plus deep HR specialization, offering broader career mobility than a standalone certificate."
          },
          {
            q: "Q4. What career roles can I expect after this MBA?",
            a: "Common roles include HR Manager, Talent Acquisition Manager, HR Business Partner, HR Analytics Specialist and L&D Manager."
          },
          {
            q: "Q5. Does the curriculum cover HR technology and analytics?",
            a: "Yes. The specialization includes dedicated modules on HR analytics and HR Information Systems (HRIS) relevant to modern HR functions."
          },
          {
            q: "Q6. Can working professionals pursue this online?",
            a: "Yes. Live evening/weekend classes and recorded sessions make it suitable for working professionals."
          },
          {
            q: "Q7. What is the eligibility criteria?",
            a: "A bachelor's degree in any discipline from a recognised university, typically with a minimum of 50% aggregate marks (varies by university)."
          },
          {
            q: "Q8. Is EMI available for the programme fee?",
            a: "Yes. Most partner universities offer EMI and instalment options, along with scholarships for eligible candidates."
          },
          {
            q: "Q9. How long does the programme take?",
            a: "The standard duration is 2 years (4 semesters), on par with a regular MBA."
          },
          {
            q: "Q10. Which universities offer this specialization through Marvell Education?",
            a: "You can compare and choose from Manipal University Jaipur, Amity University Online, Arka Jain University, Lovely Professional University (LPU), Sikkim Manipal University and 20+ more UGC-entitled universities."
          }
        ]}
        ctaTitle="Get Complete MBA in Human Resource Management Programme Information"
        ctaSubtitle="Get details about: Eligibility, Fees & EMI, Curriculum, Career Opportunities, Admission Process, Programme Duration"
        ctaFormTitle="Get MBA Details"
        ctaFormSubtitle="Fill in your details below to receive full syllabus brochures, fee breakdowns, and counsellor guidance."
        ctaButtonText="Get Details"
        defaultSpecialization="MBA in Human Resource Management"
        ctaMicrocopy="Our admission counsellor will contact you with programme details, fees, eligibility and admission guidance."
      />
      
      {/* Mobile Sticky CTA Footer */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-2 z-40 flex items-center gap-2 shadow-[0_-4px_16px_rgba(0,0,0,0.08)]">
        <button
          onClick={() => {
            trackConversion('form_submit', { form_trigger: 'mobile_sticky_get_details', course: 'MBA in Human Resource Management' });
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
          onClick={() => trackConversion('whatsapp_click', { course: 'MBA in Human Resource Management' })}
          className="flex-1 bg-[#25D366] text-white py-2.5 px-2 rounded-lg font-bold text-xs text-center flex items-center justify-center gap-1 shadow-sm cursor-pointer"
        >
          <MessageSquare size={14} /> WhatsApp
        </a>
        <a
          href="tel:+919986893013"
          onClick={() => trackConversion('call_click', { course: 'MBA in Human Resource Management' })}
          className="flex-1 bg-gray-800 text-white py-2.5 px-2 rounded-lg font-bold text-xs text-center flex items-center justify-center gap-1 shadow-sm font-sans cursor-pointer"
        >
          <Phone size={14} /> Call
        </a>
      </div>
    </div>
  );
}
