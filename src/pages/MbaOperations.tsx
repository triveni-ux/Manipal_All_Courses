import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useModal } from '../context/ModalContext';
import { MarketingHero } from '../components/mba-marketing/MarketingHero';
import { MarketingCurriculumSection } from '../components/mba-marketing/MarketingCurriculumSection';
import { MarketingFacultyTestimonials } from '../components/mba-marketing/MarketingFacultyTestimonials';
import { MarketingComparisonFaq } from '../components/mba-marketing/MarketingComparisonFaq';
import { MarketingReviewsSection } from '../components/mba-marketing/MarketingReviewsSection';
import { getWhatsAppURL } from '../utils/whatsapp';
import { trackConversion } from '../utils/conversionTracking';
import { MessageSquare, Phone, ArrowRight, Building2, GraduationCap, FileText, UploadCloud, CreditCard, ShieldCheck, Sparkles, ExternalLink, BookOpen } from 'lucide-react';

export function MbaOperations() {
  const { openModal, isOpen } = useModal();
  const [hasTriggeredExitIntent, setHasTriggeredExitIntent] = useState(false);

  // SEO Title & Description, Canonical URL, OpenGraph, + JSON-LD Schema
  useEffect(() => {
    const prevTitle = document.title;
    const metaTitle = "Online MBA in Operations Management | Compare Top Universities - Marvell";
    document.title = metaTitle;

    const newDesc = "Compare UGC-entitled Online MBA in Operations Management programmes from 20+ top universities. Check fees, eligibility, career scope and EMI. Get free counselling.";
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
    ogUrl.setAttribute('content', window.location.origin + '/mba/operations/');

    // Canonical link
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    let createdCanonical = false;
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
      createdCanonical = true;
    }
    canonicalLink.setAttribute('href', window.location.origin + '/mba/operations/');

    const courseSchema = {
      "@context": "https://schema.org",
      "@type": "Course",
      "name": "Online MBA in Operations Management",
      "description": "2-Year UGC-entitled Online MBA in Operations Management covering global supply chain management, Lean Six Sigma, total quality management, procurement, logistics, and operations analytics across top accredited universities.",
      "provider": {
        "@type": "Organization",
        "name": "Marvell Education",
        "sameAs": "https://admissions.marvelleducation.com"
      },
      "educationalCredentialAwarded": "Master of Business Administration (Operations Management)",
      "timeRequired": "P2Y"
    };

    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Is an Online MBA in Operations Management valid for manufacturing and supply chain jobs in India?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. UGC-entitled Online MBA degrees from approved universities are recognised by manufacturing, e-commerce, logistics and retail companies for recruitment."
          }
        },
        {
          "@type": "Question",
          "name": "Do I need an engineering background to pursue MBA in Operations?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No, though it is common among engineering graduates. The programme is open to graduates from any discipline; the curriculum builds operational fundamentals from the ground up."
          }
        },
        {
          "@type": "Question",
          "name": "What career roles can I expect after this MBA?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Common roles include Operations Manager, Supply Chain Manager, Logistics Manager, Plant Manager and Procurement Manager."
          }
        },
        {
          "@type": "Question",
          "name": "Does the curriculum cover Six Sigma and quality management?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. The specialization includes dedicated modules on Quality Management, Six Sigma and Total Quality Management."
          }
        },
        {
          "@type": "Question",
          "name": "Can working professionals in operations pursue this online?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Live evening/weekend classes and recorded sessions make it suitable for working operations and supply chain professionals."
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
          "name": "Does the programme cover ERP and digital supply chain tools?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Enterprise Resource Planning (ERP) and operations analytics are included as part of the specialization curriculum."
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
    scriptTag.id = 'operations-mba-schema';
    document.head.appendChild(scriptTag);

    return () => {
      document.title = prevTitle;
      if (metaDesc && prevDesc) {
        metaDesc.setAttribute('content', prevDesc);
      }
      const existingScript = document.getElementById('operations-mba-schema');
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
      if (e.clientY <= 20 && !hasTriggeredExitIntent && !isOpen) {
        setHasTriggeredExitIntent(true);
        openModal({
          course_name: 'MBA in Operations Management',
          course_degree: 'Master of Business Administration',
          university: '20+ Partner Universities',
          university_code: 'MULTI-UNIV',
          form_trigger: 'operations_mba_exit_intent',
          page_url: window.location.href
        });
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [hasTriggeredExitIntent, isOpen, openModal]);

  const handleOpenLeadModal = (trigger: string, universityName?: string) => {
    openModal({
      course_name: 'MBA in Operations Management',
      course_degree: 'Master of Business Administration',
      university: universityName || '20+ Partner Universities',
      university_code: 'MULTI-UNIV',
      form_trigger: trigger,
      page_url: window.location.href
    });
  };

  const whatsappUrl = getWhatsAppURL('/mba/operations');

  return (
    <div className="bg-[#FAFAFA] min-h-screen text-[#333333] relative pb-20 md:pb-8">
      <MarketingHero 
        onOpenLeadModal={handleOpenLeadModal}
        title="Online MBA in Operations Management for"
        highlightText="Careers in Manufacturing, Supply Chain and Business Efficiency"
        subtitle="Build expertise in production systems, supply chain management, logistics and quality management with an industry-focused Online MBA for operations leadership."
        specs={["UGC Entitled", "NAAC A+ Partner Universities", "Placement Assistance", "Easy EMI"]}
        highlightsTitle="Key Highlights"
        highlightsSubtitle="Dedicated Operations Management specialization track designed to accelerate your career in manufacturing, supply chain, logistics, and process excellence."
        defaultSpecialization="MBA in Operations Management"
        showSpecializationField={true}
        formTitle="Get Programme & Fee Details"
        formSubtitle="Compare 20+ universities offering Online MBA in Operations Management."
        formButtonText="Get Programme Details"
        highlights={[
          {
            title: "2-Year UGC-Entitled Degree",
            desc: "2-year UGC-entitled Online MBA with a dedicated Operations Management specialization track"
          },
          {
            title: "Comprehensive Curriculum",
            desc: "Curriculum covering supply chain, logistics, quality management and process improvement"
          },
          {
            title: "Live Interactive Classes",
            desc: "Live interactive classes with recorded sessions for flexible learning"
          },
          {
            title: "Real Industry Case Studies",
            desc: "Case studies drawn from real manufacturing, retail, e-commerce and logistics scenarios"
          },
          {
            title: "Hands-on Capstone Project",
            desc: "Capstone project based on a real or simulated operations improvement problem"
          },
          {
            title: "Dedicated Placement Assistance",
            desc: "Dedicated placement assistance for operations and supply chain roles"
          },
          {
            title: "Flexible EMI Options",
            desc: "Flexible EMI options across all partner universities"
          },
          {
            title: "Choice of 20+ Top Universities",
            desc: "Choice of 20+ UGC-entitled universities including Manipal University Jaipur, Amity University Online and Arka Jain University"
          }
        ]}
        whyChooseTitle="Why Choose an Online MBA in Operations Management?"
        whyChooseSubtitle="Operations leaders are the backbone of every resilient, profitable organization in manufacturing, e-commerce, and services."
        whyChoose={[
          {
            title: "Master End-to-End Operations",
            desc: "Learn production planning, procurement, inventory control, logistics and quality management as one connected system."
          },
          {
            title: "Build In-Demand Analytical Skills",
            desc: "Use data and process analytics to reduce costs, improve efficiency and manage large-scale operations with confidence."
          },
          {
            title: "Work Across High-Growth Industries",
            desc: "Operations skills apply directly to manufacturing, e-commerce, retail, logistics, healthcare and IT-enabled services."
          },
          {
            title: "Prepare for Industry 4.0",
            desc: "Study automation, digital supply chains and technology-driven operations relevant to India's growing manufacturing and logistics sectors."
          },
          {
            title: "Build a Path to Senior Leadership",
            desc: "Operations experience is one of the most direct routes to COO and senior general management roles."
          }
        ]}
      />
      
      <MarketingCurriculumSection 
        onDownloadCurriculum={(univName) => handleOpenLeadModal('operations_download_curriculum', univName)}
        careerTitle="Career Opportunities"
        careerSubtitle="What Can You Do After an Online MBA in Operations Management?"
        careerRoles={[
          { path: "Operations Management", role: "Operations Manager", salary: "Rs. 6 - 15 LPA" },
          { path: "Supply Chain", role: "Supply Chain Manager", salary: "Rs. 7 - 16 LPA" },
          { path: "Logistics", role: "Logistics Manager", salary: "Rs. 6 - 13 LPA" },
          { path: "Manufacturing", role: "Plant / Production Manager", salary: "Rs. 8 - 18 LPA" },
          { path: "Procurement", role: "Procurement Manager", salary: "Rs. 7 - 14 LPA" },
          { path: "Quality", role: "Quality Management Manager (Six Sigma)", salary: "Rs. 7 - 15 LPA" },
          { path: "Consulting", role: "Operations Consultant", salary: "Rs. 9 - 18 LPA" },
          { path: "Leadership", role: "General Operations Manager / COO track (with experience)", salary: "Rs. 20 LPA and above" }
        ]}
        salaryDisclaimer="Salary ranges are indicative, compiled from published industry salary benchmarking sources for MBA Operations Management graduates in India, and vary by industry (manufacturing, e-commerce, logistics), city and experience."
        curriculumTitle="Curriculum"
        curriculumSubtitle="Semester-wise structure (indicative; may vary slightly by university):"
        semesterData={[
          {
            sem: 1,
            title: "Semester 1",
            subjects: [
              "Principles of Management",
              "Managerial Economics",
              "Accounting for Managers",
              "Business Communication",
              "Organisational Behaviour",
              "Operations Management I"
            ]
          },
          {
            sem: 2,
            title: "Semester 2",
            subjects: [
              "Operations Management II",
              "Financial Management",
              "Marketing Management",
              "Human Resource Management",
              "Business Research Methods",
              "Production & Materials Management"
            ]
          },
          {
            sem: 3,
            title: "Semester 3 (Specialization)",
            isSpecialization: true,
            subjects: [
              "Supply Chain Management",
              "Logistics & Distribution Management",
              "Quality Management & Six Sigma",
              "Project Management",
              "Operations Analytics",
              "Strategic Management"
            ]
          },
          {
            sem: 4,
            title: "Semester 4 (Specialization)",
            isSpecialization: true,
            subjects: [
              "Total Quality Management",
              "Enterprise Resource Planning (ERP)",
              "Operations Strategy",
              "Operations Capstone Project",
              "Elective",
              "Elective"
            ]
          }
        ]}
        downloadTitle="Download Curriculum by University"
        downloadSubtitle="Compare the Online MBA in Operations Management across our partner universities and download the detailed, semester-wise curriculum PDF for each. Every card below is a self-contained lead-capture unit for the page."
        specializationName="MBA in Operations Management"
        universities={[
          {
            name: "Manipal University Jaipur",
            logo: "/images/online-manipal-logo.jpg",
            fallbackLogo: "/images/muj_jaipur_logo.svg",
            image: "/images/manipal-campus.png",
            specialization: "MBA in Operations Management",
            accreditation: "Specialization: MBA in Operations Management",
            duration: "24 Months",
            emi: "[CLIENT TO PROVIDE]",
            batch: "[CLIENT TO PROVIDE - confirm next intake]",
            pdfSize: "Download Curriculum"
          },
          {
            name: "Amity University Online",
            logo: "/images/amity-online-logo.jpg",
            fallbackLogo: "/images/amity-university-logo.svg",
            image: "/images/amity-campus.webp",
            specialization: "MBA in Operations Management",
            accreditation: "Specialization: MBA in Operations Management",
            duration: "24 Months",
            emi: "[CLIENT TO PROVIDE]",
            batch: "[CLIENT TO PROVIDE - confirm next intake]",
            pdfSize: "Download Curriculum"
          },
          {
            name: "Arka Jain University",
            logo: "/images/arkajain-logo.jpg",
            fallbackLogo: "/images/arka-jain-logo.png",
            image: "/images/arkajain-campus.webp",
            specialization: "MBA in Operations Management",
            accreditation: "Specialization: MBA in Operations Management",
            duration: "24 Months",
            emi: "[CLIENT TO PROVIDE]",
            batch: "[CLIENT TO PROVIDE - confirm next intake]",
            pdfSize: "Download Curriculum"
          },
          {
            name: "LPU Online",
            logo: "/images/lovely-logo.png",
            fallbackLogo: "/images/lpu-logo.svg",
            image: "/images/lovely-campus.webp",
            specialization: "MBA in Operations Management",
            accreditation: "Specialization: MBA in Operations Management",
            duration: "24 Months",
            emi: "[CLIENT TO PROVIDE]",
            batch: "[CLIENT TO PROVIDE - confirm next intake]",
            pdfSize: "Download Curriculum"
          },
          {
            name: "Sikkim Manipal University",
            logo: "/images/smu-logo.png",
            fallbackLogo: "/images/smu_logo.svg",
            image: "/images/smu-campus.jpg",
            specialization: "MBA in Operations Management",
            accreditation: "Specialization: MBA in Operations Management",
            duration: "24 Months",
            emi: "[CLIENT TO PROVIDE]",
            batch: "[CLIENT TO PROVIDE - confirm next intake]",
            pdfSize: "Download Curriculum"
          }
        ]}
      />
      
      <MarketingFacultyTestimonials 
        whoShouldChooseItems={[
          "Engineering and technical graduates who want to move into operations leadership",
          "Working professionals in manufacturing, logistics, procurement or supply chain roles",
          "Professionals in e-commerce and retail operations seeking career progression",
          "Career switchers who enjoy problem-solving, process improvement and resource management",
          "Aspiring Operations Managers, Supply Chain Managers and Plant Managers"
        ]}
        learningExperienceItems={[
          "Live interactive classes conducted by industry-experienced faculty",
          "Recorded sessions available for revision, anytime and anywhere",
          "Real-world case studies and a specialization-focused capstone project",
          "Access to a Learning Management System (LMS) with study material, assignments and assessments",
          "Mentorship and doubt-resolution support throughout the programme",
          "Peer learning through discussion forums and group projects"
        ]}
        facultyTitle="Learn From Faculty Who Bring the MBA in Operations Management Industry Into the Classroom"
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
        facultyPlaceholderNotice="[PLACEHOLDER - replace with real faculty names, photographs, designations and university affiliations before publishing. Faculty credibility is a strong trust signal for this specialization and should not remain generic on the live page.]"
        videoTitle="Video Testimonials"
        videoSubtitle="Hear directly from students about their experience with the programme:"
        genericVideos={[
          {
            id: 'operations-video-1',
            studentName: 'Rohit Verma',
            programme: 'Online MBA in Operations Management',
            university: 'Manipal University Jaipur',
            thumbnail: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600&h=400',
            youtubeId: 'placeholder_ops1',
            batchOrPlacement: 'Now working as: Operations Manager',
            context: 'Now working as: Operations Manager',
            duration: '1:42'
          },
          {
            id: 'operations-video-2',
            studentName: 'Neha Nair',
            programme: 'Online MBA in Operations Management',
            university: 'Amity University Online',
            thumbnail: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600&h=400',
            youtubeId: 'placeholder_ops2',
            batchOrPlacement: 'Now working as: Logistics Manager',
            context: 'Now working as: Logistics Manager',
            duration: '2:05'
          },
          {
            id: 'operations-video-3',
            studentName: 'Vikram Kulkarni',
            programme: 'Online MBA in Operations Management',
            university: 'LPU Online',
            thumbnail: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=600&h=400',
            youtubeId: 'placeholder_ops3',
            batchOrPlacement: 'Now working as: Procurement Manager',
            context: 'Now working as: Procurement Manager',
            duration: '1:58'
          }
        ]}
        videoPlaceholderNotice="[PLACEHOLDER - embed real, consent-given video testimonials on the live page. Placeholder thumbnails and durations shown for layout reference only.]"
        placementTitle="Placement / Career Support"
        placementSubtitle="Comprehensive career assistance and counselling to help you achieve your professional goals."
        placementPillars={[
          {
            title: "Placement Assistance",
            desc: "Placement assistance and career counselling throughout and after the programme"
          },
          {
            title: "Resume & Interview Prep",
            desc: "Resume building and interview preparation support"
          },
          {
            title: "Recruiter & Employer Networks",
            desc: "Access to recruiter and employer networks maintained by partner universities"
          },
          {
            title: "Career Guidance Sessions",
            desc: "Career guidance sessions to help you choose the right specialization and career path"
          }
        ]}
        hiringCompanies={[
          "Amazon", "Flipkart", "DHL", "TCS", "Reliance Retail", "Maruti Suzuki", "Tata Motors", "Ecom Express"
        ]}
        hiringTitle="Top Hiring Companies"
        hiringSubtitle="Organisations actively hiring for operations management roles in India include:"
        hiringDisclaimer="This is an illustrative list of companies known to hire for this specialization in India, based on published industry sources. It is not a confirmed placement partner list; verify current recruiter tie-ups with each partner university's placement cell before publishing as a claim."
      />

      <MarketingReviewsSection 
        reviewsTitle="Student / Alumni Proof"
        reviewsSubtitle="The following are placeholder testimonials illustrating tone, length and format. Replace every quote with a real, consent-given student or alumni testimonial (with name, photo and university) before this page goes live."
        reviewsPlaceholderNotice="The following are placeholder testimonials illustrating tone, length and format. Replace every quote with a real, consent-given student or alumni testimonial (with name, photo and university) before this page goes live."
        stats={[
          { value: '20,000+', label: 'Active Students Guided' },
          { value: '4.8/5', label: 'Average Learner Rating' },
          { value: '20+', label: 'Partner Universities' }
        ]}
        genericReviews={[
          {
            id: 'rev-ops-1',
            studentName: 'Ananya Sharma',
            programme: 'Online MBA in Operations Management',
            university: 'Manipal University Jaipur',
            rating: 5,
            reviewText: 'The live classes fit perfectly around my job, and the MBA in Operations Management specialization gave me the exact skills I needed to move into a Operations Manager role.'
          },
          {
            id: 'rev-ops-2',
            studentName: 'Rohit Reddy',
            programme: 'Online MBA in Operations Management',
            university: 'Amity University Online',
            rating: 5,
            reviewText: 'I compared multiple universities through Marvell Education before choosing mine. The counselling made the decision so much easier.'
          },
          {
            id: 'rev-ops-3',
            studentName: 'Priya Menon',
            programme: 'Online MBA in Operations Management',
            university: 'Arka Jain University',
            rating: 5,
            reviewText: 'The capstone project and case studies felt real, not just theory. It helped me speak confidently about my specialization in interviews.'
          },
          {
            id: 'rev-ops-4',
            studentName: 'Sandeep Rao',
            programme: 'Online MBA in Operations Management',
            university: 'LPU Online',
            rating: 5,
            reviewText: 'Studying online while working full-time was tough at first, but the recorded sessions and faculty support made it manageable.'
          },
          {
            id: 'rev-ops-5',
            studentName: 'Neha Sharma',
            programme: 'Online MBA in Operations Management',
            university: 'Sikkim Manipal University',
            rating: 5,
            reviewText: 'The placement assistance team helped me rework my resume and prepare for interviews. I landed a Procurement Manager role within months of graduating.'
          },
          {
            id: 'rev-ops-6',
            studentName: 'Arjun Reddy',
            programme: 'Online MBA in Operations Management',
            university: 'Manipal University Jaipur',
            rating: 5,
            reviewText: 'I chose this specialization because the curriculum matched exactly what recruiters were asking for in interviews.'
          },
          {
            id: 'rev-ops-7',
            studentName: 'Kavya Menon',
            programme: 'Online MBA in Operations Management',
            university: 'Amity University Online',
            rating: 5,
            reviewText: 'The EMI option made a UGC-entitled MBA affordable without disrupting my monthly budget.'
          },
          {
            id: 'rev-ops-8',
            studentName: 'Vikram Rao',
            programme: 'Online MBA in Operations Management',
            university: 'Arka Jain University',
            rating: 5,
            reviewText: 'Marvell Education\'s counsellors were honest about which university suited my background and location, not just the one paying them the most.'
          },
          {
            id: 'rev-ops-9',
            studentName: 'Meera Sharma',
            programme: 'Online MBA in Operations Management',
            university: 'LPU Online',
            rating: 5,
            reviewText: 'Two years, a full-time job and a growing family. This programme was the only realistic way for me to complete my MBA.'
          },
          {
            id: 'rev-ops-10',
            studentName: 'Rahul Reddy',
            programme: 'Online MBA in Operations Management',
            university: 'Sikkim Manipal University',
            rating: 5,
            reviewText: 'The specialization subjects in the final two semesters made all the difference when I moved from a generalist role into Supply Chain Manager.'
          }
        ]}
      />

      {/* Internal Linking & University Hub Navigation (Appendix A: CRO Note 13) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 shadow-sm">
          <div className="max-w-3xl mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-[#F26522] block mb-1">
              Explore Universities &amp; Programmes
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#1A1A1A] mb-2">
              Compare Partner Universities &amp; Related MBA Pathways
            </h3>
            <p className="text-sm text-gray-600">
              Explore university-specific Online MBA accredited programmes or browse sister specializations to find your exact career fit.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {/* Manipal University Jaipur */}
            <div className="border border-gray-200 rounded-xl p-4 bg-gray-50/50 hover:border-[#F26522] hover:bg-white transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-bold bg-orange-100 text-[#F26522] px-2 py-0.5 rounded-full">
                    NAAC A+ Accredited
                  </span>
                  <Building2 size={16} className="text-gray-400" />
                </div>
                <h4 className="text-sm font-bold text-gray-900 mb-1">Manipal University Jaipur</h4>
                <p className="text-xs text-gray-600 mb-4 leading-relaxed">
                  2-Year UGC-entitled Online MBA with 10+ specializations, live faculty masterclasses, and strong placement tie-ups.
                </p>
              </div>
              <Link
                to="/management/online-mba-muj"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F26522] hover:underline"
              >
                <span>View MUJ Online MBA</span>
                <ArrowRight size={14} />
              </Link>
            </div>

            {/* Sikkim Manipal University */}
            <div className="border border-gray-200 rounded-xl p-4 bg-gray-50/50 hover:border-[#F26522] hover:bg-white transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-bold bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full">
                    50+ Year Legacy
                  </span>
                  <Building2 size={16} className="text-gray-400" />
                </div>
                <h4 className="text-sm font-bold text-gray-900 mb-1">Sikkim Manipal University</h4>
                <p className="text-xs text-gray-600 mb-4 leading-relaxed">
                  Pioneering distance &amp; online education institution offering UGC-DEB entitled Online MBA with budget-friendly fees.
                </p>
              </div>
              <Link
                to="/management/online-mba-smu"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F26522] hover:underline"
              >
                <span>View SMU Online MBA</span>
                <ArrowRight size={14} />
              </Link>
            </div>

            {/* Amity University Online */}
            <div className="border border-gray-200 rounded-xl p-4 bg-gray-50/50 hover:border-[#F26522] hover:bg-white transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-bold bg-purple-100 text-purple-800 px-2 py-0.5 rounded-full">
                    QS Globally Ranked
                  </span>
                  <Building2 size={16} className="text-gray-400" />
                </div>
                <h4 className="text-sm font-bold text-gray-900 mb-1">Amity University Online</h4>
                <p className="text-xs text-gray-600 mb-4 leading-relaxed">
                  Globally recognized degrees with foreign faculty lectures, virtual job drives, and Harvard Business Publishing case studies.
                </p>
              </div>
              <button
                onClick={() => handleOpenLeadModal('internal_link_amity', 'Amity University Online')}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F26522] hover:underline text-left"
              >
                <span>Enquire for Amity MBA</span>
                <ArrowRight size={14} />
              </button>
            </div>

            {/* Arka Jain University */}
            <div className="border border-gray-200 rounded-xl p-4 bg-gray-50/50 hover:border-[#F26522] hover:bg-white transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-bold bg-green-100 text-green-800 px-2 py-0.5 rounded-full">
                    Affordable Fee EMI
                  </span>
                  <Building2 size={16} className="text-gray-400" />
                </div>
                <h4 className="text-sm font-bold text-gray-900 mb-1">Arka Jain University</h4>
                <p className="text-xs text-gray-600 mb-4 leading-relaxed">
                  High-value Online MBA designed for maximum career mobility with dedicated mentor support and low installment rates.
                </p>
              </div>
              <button
                onClick={() => handleOpenLeadModal('internal_link_arkajain', 'Arka Jain University')}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F26522] hover:underline text-left"
              >
                <span>Enquire for Arka Jain MBA</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>

          {/* Quick Hub Navigation & Sister Specializations */}
          <div className="pt-6 border-t border-gray-100 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h5 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3 flex items-center gap-1.5">
                <BookOpen size={14} className="text-[#F26522]" /> Online MBA Directory &amp; University Hub
              </h5>
              <div className="flex flex-wrap gap-2.5">
                <Link
                  to="/"
                  className="text-xs font-semibold bg-gray-100 hover:bg-[#F26522] hover:text-white text-gray-800 px-3 py-1.5 rounded-lg transition-colors inline-flex items-center gap-1"
                >
                  Marvell Education Home <ArrowRight size={12} />
                </Link>
                <Link
                  to="/courses"
                  className="text-xs font-semibold bg-gray-100 hover:bg-[#F26522] hover:text-white text-gray-800 px-3 py-1.5 rounded-lg transition-colors inline-flex items-center gap-1"
                >
                  All 50+ UGC Online Programmes <ArrowRight size={12} />
                </Link>
              </div>
            </div>

            <div>
              <h5 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3 flex items-center gap-1.5">
                <GraduationCap size={14} className="text-[#F26522]" /> Related Online MBA Specializations
              </h5>
              <div className="flex flex-wrap gap-2">
                <Link
                  to="/mba/marketing-management"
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
                  to="/mba/healthcare-management"
                  className="text-xs text-gray-700 hover:text-[#F26522] hover:bg-orange-50 bg-gray-50 border border-gray-200 px-2.5 py-1 rounded-md transition-colors"
                >
                  MBA in Healthcare
                </Link>
                <Link
                  to="/mba/digital-marketing"
                  className="text-xs text-gray-700 hover:text-[#F26522] hover:bg-orange-50 bg-gray-50 border border-gray-200 px-2.5 py-1 rounded-md transition-colors"
                >
                  MBA in Digital Marketing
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

      <MarketingComparisonFaq 
        admissionEligibility={{
          title: "Bachelor's Degree in Any Discipline",
          description: "A bachelor's degree in any discipline from a recognised university, typically with a minimum of 50% aggregate marks (may vary slightly by university)."
        }}
        admissionSteps={[
          {
            step: 'Step 1',
            title: 'Choose your university',
            description: 'Compare partner universities offering an Online MBA in Operations Management to select the best match.',
            icon: Building2,
            badge: 'Step 1'
          },
          {
            step: 'Step 2',
            title: 'Select MBA in Operations Management as your specialization',
            description: 'Confirm Operations Management as your chosen postgraduate specialization.',
            icon: GraduationCap,
            badge: 'Step 2'
          },
          {
            step: 'Step 3',
            title: 'Submit the application form with required details',
            description: 'Fill out the digital application form with your personal, contact, and academic credentials.',
            icon: FileText,
            badge: 'Step 3'
          },
          {
            step: 'Step 4',
            title: 'Upload required documents (mark sheets, ID proof, photograph)',
            description: 'Provide digital copies of graduation mark sheets, valid government ID proof, and passport-size photograph.',
            icon: UploadCloud,
            badge: 'Step 4'
          },
          {
            step: 'Step 5',
            title: 'Pay fees and confirm admission',
            description: 'Complete fee payment through flexible instalment or no-cost EMI options to confirm admission and receive your LMS login.',
            icon: CreditCard,
            badge: 'Step 5'
          }
        ]}
        feeHighlights={[
          {
            title: 'Total Programme Fee Varies by University',
            tag: 'Exact Quote',
            description: 'Total programme fee varies by university; get an exact quote based on your chosen university and specialization.',
            icon: FileText
          },
          {
            title: 'Low Application Fee',
            tag: 'Easy Start',
            description: 'Low application fee to begin the admission process.',
            icon: ShieldCheck
          },
          {
            title: 'No-Cost EMI & Instalments',
            tag: 'Select Universities',
            description: 'No-cost EMI and instalment options available on select universities.',
            icon: CreditCard
          },
          {
            title: 'Merit & Professional Scholarships',
            tag: 'University-Specific',
            description: 'Scholarships available for meritorious candidates and working professionals (university-specific).',
            icon: Sparkles
          }
        ]}
        feePlaceholderNotice="[CLIENT TO PROVIDE: current fee slabs and scholarship percentages per partner university for accurate on-page display]"
        comparisonTitle="MBA in Operations Management vs General MBA"
        comparisonSubtitle="Detailed comparison to help you choose the right educational pathway for your career goals"
        comparisonColumns={{
          col1: "Factor",
          col2: "This Specialization",
          col3: "Alternative"
        }}
        comparisonRows={[
          { 
            factor: "Curriculum Depth in Operations", 
            thisSpec: "70-80% operations-focused subjects including supply chain, quality and ERP", 
            alt: "General MBA: broad exposure, under 20% operations-specific content" 
          },
          { 
            factor: "Career Specificity", 
            thisSpec: "Directly targets manufacturing, supply chain and logistics leadership roles", 
            alt: "Suited for candidates undecided on specialization" 
          },
          { 
            factor: "Best Suited For", 
            thisSpec: "Aspiring operations, supply chain and plant managers", 
            alt: "Candidates wanting broad general management exposure" 
          }
        ]}
        faqsData={[
          { 
            q: "Is an Online MBA in Operations Management valid for manufacturing and supply chain jobs in India?", 
            a: "Yes. UGC-entitled Online MBA degrees from approved universities are recognised by manufacturing, e-commerce, logistics and retail companies for recruitment." 
          },
          { 
            q: "Do I need an engineering background to pursue MBA in Operations?", 
            a: "No, though it is common among engineering graduates. The programme is open to graduates from any discipline; the curriculum builds operational fundamentals from the ground up." 
          },
          { 
            q: "What career roles can I expect after this MBA?", 
            a: "Common roles include Operations Manager, Supply Chain Manager, Logistics Manager, Plant Manager and Procurement Manager." 
          },
          { 
            q: "Does the curriculum cover Six Sigma and quality management?", 
            a: "Yes. The specialization includes dedicated modules on Quality Management, Six Sigma and Total Quality Management." 
          },
          { 
            q: "Can working professionals in operations pursue this online?", 
            a: "Yes. Live evening/weekend classes and recorded sessions make it suitable for working operations and supply chain professionals." 
          },
          { 
            q: "What is the eligibility criteria?", 
            a: "A bachelor's degree in any discipline from a recognised university, typically with a minimum of 50% aggregate marks (varies by university)." 
          },
          { 
            q: "Does the programme cover ERP and digital supply chain tools?", 
            a: "Yes. Enterprise Resource Planning (ERP) and operations analytics are included as part of the specialization curriculum." 
          },
          { 
            q: "Is EMI available for the programme fee?", 
            a: "Yes. Most partner universities offer EMI and instalment options, along with scholarships for eligible candidates." 
          },
          { 
            q: "How long does the programme take?", 
            a: "The standard duration is 2 years (4 semesters), on par with a regular MBA." 
          },
          { 
            q: "Which universities offer this specialization through Marvell Education?", 
            a: "You can compare and choose from Manipal University Jaipur, Amity University Online, Arka Jain University, Lovely Professional University (LPU), Sikkim Manipal University and 20+ more UGC-entitled universities." 
          }
        ]}
        ctaTitle="Get Complete MBA in Operations Management Programme Information" 
        ctaSubtitle="Get details about:"
        ctaButtonText="Get Programme Details"
        defaultSpecialization="MBA in Operations Management"
      />
      
      {/* Mobile Sticky CTA Footer */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-2.5 z-40 flex items-center gap-2 shadow-[0_-4px_16px_rgba(0,0,0,0.08)]">
        <button
          onClick={() => handleOpenLeadModal('mobile_sticky_get_details')}
          className="flex-1 bg-[#F26522] hover:bg-[#D4551A] text-white py-2.5 px-2 rounded-lg font-bold text-xs flex items-center justify-center gap-1 shadow-sm"
        >
          <span>Get Details</span>
          <ArrowRight size={14} />
        </button>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackConversion('whatsapp_click')}
          className="flex-1 bg-[#25D366] text-white py-2.5 px-2 rounded-lg font-bold text-xs text-center flex items-center justify-center gap-1 shadow-sm"
        >
          <MessageSquare size={14} /> WhatsApp
        </a>
        <a
          href="tel:+919986893013"
          onClick={() => trackConversion('call_click')}
          className="bg-gray-800 text-white py-2.5 px-3 rounded-lg font-bold text-xs text-center flex items-center justify-center gap-1 shadow-sm"
        >
          <Phone size={14} /> Call
        </a>
      </div>
    </div>
  );
}
