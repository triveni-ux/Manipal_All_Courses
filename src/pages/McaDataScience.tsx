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
import { getUniversityEmi, getUniversityMcaEmi, getNextUpcomingMonday } from '../data/universityEmiConfig';

export function McaDataScience() {
  const { openModal, isOpen } = useModal();
  const [hasTriggeredExitIntent, setHasTriggeredExitIntent] = useState(false);

  // SEO Title & Description, Canonical URL, OpenGraph, Keywords + JSON-LD Schema (Appendix A: CRO & Google Ads)
  useEffect(() => {
    const prevTitle = document.title;
    const metaTitle = "Online MCA in Data Science | Compare Top Universities - Marvell";
    document.title = metaTitle;

    const newDesc = "Explore the UGC-entitled Online MCA in Data Science programme. Check fees, eligibility, career scope and EMI. Get free counselling.";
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

    // Target Keywords (Appendix A: Note #3a)
    const keywordsContent = "mca in data science, online mca in data science, mca in ai and data science, mca in data science salary, mca in data science colleges, mca data science colleges in india, mca in data science online, mca in data science colleges in india, mca in data science and artificial intelligence, mca in data science & analytics programme, mca in data science and ai, data science in mca, mca in data science syllabus, mca specialization in data science, mca in data science colleges in bangalore, mca in data science colleges in pune, mca in ai and data science colleges, mca in data science colleges in mumbai, mca data science colleges in pune, mca data science colleges in chennai, mca data science colleges in kerala, mca in data science fees, mca in data science, bangalore, ignou mca in data science, mca in data science mumbai, mca specialization in data science career, mca in artificial intelligence and data science, mca data science colleges in hyderabad, mca in ai and data science salary, mca in data science bangalore, best mca data science college in up, mca in data science and analytics, mca in data science ignou, mca in data science colleges in hyderabad, mca data science colleges in chhattisgarh, mca in data science in pune, mca in data science subjects, mca data science colleges in mumbai, mca data science and analytics course in pune, mca in data science colleges in maharashtra, can i do mca in data science, mca data science colleges in tamilnadu, mca data science salary in india, mca data science courses in raipur, mca in data science in india";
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
      canonicalLink.setAttribute('href', 'https://marvelleducation.com/online-mca/data-science/');
    } else {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      canonicalLink.setAttribute('href', 'https://marvelleducation.com/online-mca/data-science/');
      document.head.appendChild(canonicalLink);
    }

    // Course Schema (JSON-LD) - Appendix A: Note #12
    const courseSchema = {
      "@context": "https://schema.org",
      "@type": "Course",
      "name": "Online MCA in Data Science",
      "description": "2-Year UGC-entitled Online MCA in Data Science covering statistics, big data analytics, machine learning, Python, and data visualization from top universities in India.",
      "keywords": keywordsContent,
      "provider": {
        "@type": "Organization",
        "name": "Marvell Education",
        "sameAs": "https://marvelleducation.com"
      },
      "educationalCredentialAwarded": "Master of Computer Applications in Data Science",
      "timeRequired": "P2Y"
    };

    // FAQPage Schema (JSON-LD) - Appendix A: Note #12
    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is an MCA in Data Science?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "An MCA in Data Science is a 2-year, UGC-entitled postgraduate degree that combines core computer applications subjects with a specialization in statistics, big data analytics, machine learning and data visualization. Some universities offer it as a combined 'AI and Data Science' track."
          }
        },
        {
          "@type": "Question",
          "name": "Can I do MCA in Data Science without a computer science background?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Most universities accept graduates from any discipline provided they have studied Mathematics or Statistics at the 10+2 or graduation level, though a computer science, IT or statistics background is common and helpful."
          }
        },
        {
          "@type": "Question",
          "name": "What is the MCA in Data Science syllabus?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The syllabus covers core computing subjects such as programming, data structures, algorithms and databases in the first year, followed by specialization subjects like machine learning, big data analytics, data visualization, NLP and predictive analytics in the second year."
          }
        },
        {
          "@type": "Question",
          "name": "What is the salary after MCA in Data Science in India?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Entry-level salaries for MCA Data Science graduates in India typically range from approximately Rs. 6 to 10 LPA, which works out to roughly Rs. 50,000 to Rs. 83,000 per month before tax. Experienced data scientists and analytics leads can earn Rs. 20 LPA and above."
          }
        },
        {
          "@type": "Question",
          "name": "Which are the best MCA in Data Science colleges in India?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Among universities offering a verified Online MCA in Data Science (or AI and Data Science), LPU Online and Sikkim Manipal University offer it as a standalone specialization, while Manipal University Jaipur offers a combined AI and Data Science track."
          }
        },
        {
          "@type": "Question",
          "name": "Is there an MCA in Data Science through IGNOU?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "IGNOU offers postgraduate computer applications and data science-related programmes through its own distance education mode, but it is a separate public university and not part of our partner network. Main trade-offs are lower fees at IGNOU versus stronger live faculty interaction, industry-aligned curriculum and placement support with partner universities."
          }
        },
        {
          "@type": "Question",
          "name": "Is an Online MCA in Data Science valid for jobs in India?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. A UGC-entitled Online MCA from an approved university is recognised across India for employment and further studies, on par with a regular, on-campus MCA degree."
          }
        },
        {
          "@type": "Question",
          "name": "What is the difference between MCA in Data Science and MCA in AI and Data Science?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "These are largely overlapping specialization names used by different universities. MCA in Data Science typically emphasises statistics, big data and analytics, while MCA in AI and Data Science places more weight on machine learning and applied AI; check the exact syllabus of your chosen university, as naming conventions vary."
          }
        },
        {
          "@type": "Question",
          "name": "I am based in a city like Bangalore, Pune, Mumbai, Chennai, Hyderabad, Kerala, Maharashtra, Chhattisgarh (Raipur) or UP. Can I still join this MCA?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Since this is a 100% online, UGC-entitled MCA, you can enrol and study from any city in India, including Bangalore, Pune, Mumbai, Chennai, Hyderabad, Kerala, Maharashtra, Chhattisgarh and UP, without relocating. Live classes and recordings are accessible from anywhere with an internet connection."
          }
        },
        {
          "@type": "Question",
          "name": "Is EMI available for the programme fee?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Most partner universities offer EMI and instalment options, along with scholarships for eligible candidates."
          }
        }
      ]
    };

    const scriptCourse = document.createElement('script');
    scriptCourse.type = 'application/ld+json';
    scriptCourse.id = 'course-schema-mca-ds';
    scriptCourse.text = JSON.stringify(courseSchema);
    document.head.appendChild(scriptCourse);

    const scriptFaq = document.createElement('script');
    scriptFaq.type = 'application/ld+json';
    scriptFaq.id = 'faq-schema-mca-ds';
    scriptFaq.text = JSON.stringify(faqSchema);
    document.head.appendChild(scriptFaq);

    return () => {
      document.title = prevTitle;
      if (metaDesc && prevDesc) metaDesc.setAttribute('content', prevDesc);
      const cScript = document.getElementById('course-schema-mca-ds');
      if (cScript) cScript.remove();
      const fScript = document.getElementById('faq-schema-mca-ds');
      if (fScript) fScript.remove();
    };
  }, []);

  // Exit-Intent Trigger (Appendix A: CRO Note #8)
  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (typeof window !== 'undefined' && window.innerWidth < 768) return;
      if (e.clientY <= 0 && !hasTriggeredExitIntent && !isOpen) {
        setHasTriggeredExitIntent(true);
        openModal({
          form_trigger: 'mca_data_science_exit_intent',
          course_name: 'Online MCA in Data Science',
          course_degree: 'Master of Computer Applications',
          title: 'Still Exploring MCA in Data Science Options?',
          subtitle: 'Get a free comparison of fees, specialization depth and placement support.',
          submitButtonText: 'Get Programme Details',
          page_url: window.location.href
        });
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [hasTriggeredExitIntent, isOpen, openModal]);

  const handleOpenLeadModal = (trigger: string, universityName?: string) => {
    trackConversion('form_submit', { form_trigger: trigger, university: universityName, course: 'MCA in Data Science' });
    openModal({
      form_trigger: trigger,
      course_name: 'Online MCA in Data Science',
      course_degree: 'Master of Computer Applications',
      university: universityName,
      page_url: window.location.href,
      title: 'Get MCA Details',
      subtitle: 'Check eligibility, compare university fees and get free admission counselling.',
      submitButtonText: 'Get Details'
    });
  };

  const handleDownloadCurriculum = (universityName: string) => {
    trackConversion('form_submit', { form_trigger: 'curriculum_download', university: universityName, course: 'MCA in Data Science' });
    openModal({
      form_trigger: `download_curriculum_${universityName.toLowerCase().replace(/\s+/g, '_')}`,
      course_name: 'Online MCA in Data Science',
      course_degree: 'Master of Computer Applications',
      university: universityName,
      page_url: window.location.href,
      title: `Download ${universityName} Curriculum`,
      subtitle: 'Provide your details below to receive the detailed semester-wise curriculum PDF.',
      submitButtonText: 'Download Curriculum PDF'
    });
  };

  // WhatsApp pre-filled message (Appendix A: CRO Note #9)
  const whatsappUrl = getWhatsAppURL('Hi, I want to know more about the MCA in Data Science programme.');

  return (
    <div className="bg-white min-h-screen">
      {/* 1. Hero Section & 2. Trust Bar & 3. Key Highlights & 4. Why Choose Section */}
      <MarketingHero 
        onOpenLeadModal={handleOpenLeadModal}
        title="Online MCA in Data Science for"
        highlightText="High-Demand Careers in Data Analytics and AI"
        subtitle="Build advanced expertise in statistics, big data, machine learning and data visualization with a UGC-entitled Online MCA in Data Science from top universities in India."
        specs={["UGC Entitled", "NAAC A+ Partner Universities", "Placement Assistance", "Easy EMI from ₹4,080/mo"]}
        partnerLogos={[
          { name: "Manipal University Jaipur", logo: IMAGES.mujLogo, id: "muj", title: "Manipal University Jaipur" },
          { name: "LPU Online", logo: IMAGES.lpuLogo, id: "lpu", title: "LPU Online" },
          { name: "Sikkim Manipal University", logo: IMAGES.smuLogo, id: "smu", title: "Sikkim Manipal University" }
        ]}
        formTitle="Get MCA Details"
        formSubtitle="Check eligibility, compare university EMI plans and get free admission counselling"
        formButtonText="Get Details"
        defaultSpecialization="MCA in Data Science"
        highlightsTitle="Key Highlights"
        highlightsSubtitle="Everything you need to master statistics, Python, big data, and machine learning."
        highlights={[
          {
            title: "UGC-Entitled 2-Year MCA",
            desc: "2-year UGC-entitled Online MCA with a dedicated Data Science specialization"
          },
          {
            title: "Comprehensive Data Science Curriculum",
            desc: "Curriculum covers statistics, Python for data science, big data analytics, machine learning and data visualization"
          },
          {
            title: "Live Interactive & Recorded Sessions",
            desc: "Live interactive classes plus recorded sessions, so working IT professionals never miss a session"
          },
          {
            title: "Hands-on Real Datasets",
            desc: "Hands-on projects using real datasets, not just theoretical statistics"
          },
          {
            title: "Business Capstone Project",
            desc: "Capstone project applying data science techniques to a real business problem"
          },
          {
            title: "Dedicated Analytics Placement",
            desc: "Dedicated placement assistance for roles in data analytics, data engineering and applied AI"
          },
          {
            title: "Zero-Cost Monthly EMI",
            desc: "Transparent MCA in Data Science syllabus, flexible monthly EMI options and salary outcomes"
          },
          {
            title: "Top Accredited Universities",
            desc: "Choose an Online MCA in Data Science from top universities including Manipal University Jaipur, LPU Online and Sikkim Manipal University"
          }
        ]}
        whyChooseTitle="Why Choose an Online MCA in Data Science?"
        whyChooseSubtitle="Every data-driven business now needs professionals who can turn raw data into decisions."
        whyChoose={[
          {
            title: "Specialise in One of the Highest-Demand Tech Skills",
            desc: "Every data-driven business now needs professionals who can turn raw data into decisions, making data science one of the most consistently in-demand postgraduate specializations in IT."
          },
          {
            title: "Build Job-Ready Analytical and Technical Skills",
            desc: "Learn statistics, Python, SQL, big data tools and machine learning through hands-on projects on real datasets, not just classroom theory."
          },
          {
            title: "Bridge Data Science and Artificial Intelligence",
            desc: "The curriculum connects core data science with applied AI and machine learning, reflecting how the two fields overlap in real industry roles."
          },
          {
            title: "Study Alongside a Full-Time Job",
            desc: "The online format lets working IT and analytics professionals upskill into data science without a career break or relocation."
          },
          {
            title: "Open Doors Across Every Industry",
            desc: "Data science skills apply directly to IT services, BFSI, e-commerce, healthcare and manufacturing, all of which are expanding their data teams."
          }
        ]}
      />

      {/* 5. Career Opportunities, 6. Curriculum, 7. Download Curriculum Cards */}
      <MarketingCurriculumSection 
        onDownloadCurriculum={handleDownloadCurriculum}
        specializationName="MCA in Data Science"
        careerTitle="What Can You Do After an Online MCA in Data Science?"
        careerSubtitle="Explore career pathways, example designations, and indicative annual salary structures for MCA Data Science graduates in India."
        careerRoles={[
          { path: "Data Analytics", role: "Data Analyst", salary: "Rs. 6 - 13 LPA" },
          { path: "Data Science", role: "Data Scientist", salary: "Rs. 10 - 22 LPA" },
          { path: "Machine Learning", role: "Machine Learning Engineer", salary: "Rs. 10 - 20 LPA" },
          { path: "Data Engineering", role: "Data Engineer", salary: "Rs. 9 - 18 LPA" },
          { path: "Business Intelligence", role: "Business Intelligence Analyst", salary: "Rs. 7 - 14 LPA" },
          { path: "Big Data", role: "Big Data Engineer", salary: "Rs. 9 - 18 LPA" },
          { path: "Research", role: "AI/Data Science Researcher", salary: "Rs. 9 - 17 LPA" },
          { path: "Leadership", role: "Lead Data Scientist / Analytics Manager (with experience)", salary: "Rs. 22 LPA and above" }
        ]}
        salaryDisclaimer="Salary ranges are indicative, compiled from published industry salary benchmarking sources for MCA Data Science graduates in India, and vary by role, employer (IT services, product company, startup) and city. Entry-level packages typically fall around Rs. 6 to 10 LPA (roughly Rs. 50,000 to Rs. 83,000 per month before tax), with experienced data scientists and analytics leads earning considerably more."
        curriculumTitle="Semester-Wise Curriculum"
        curriculumSubtitle="Semester-wise structure (indicative; may vary slightly by university):"
        semesterData={[
          {
            sem: 1,
            title: "Semester 1: Foundation of Computing & Statistics",
            subjects: [
              "Programming in Python",
              "Computer Organisation and Architecture",
              "Data Structures and Algorithms",
              "Discrete Mathematics",
              "Database Management Systems",
              "Statistics for Data Science"
            ]
          },
          {
            sem: 2,
            title: "Semester 2: Advanced Systems & Exploratory Analysis",
            subjects: [
              "Operating Systems",
              "Computer Networks",
              "Design and Analysis of Algorithms",
              "Data Wrangling and Exploratory Data Analysis",
              "Software Engineering",
              "Introduction to Machine Learning"
            ]
          },
          {
            sem: 3,
            title: "Semester 3 (Specialization): Big Data, Machine Learning & Cloud",
            isSpecialization: true,
            subjects: [
              "Machine Learning Algorithms",
              "Big Data Analytics",
              "Data Visualization",
              "SQL and NoSQL Databases",
              "Deep Learning Fundamentals",
              "Cloud Computing for Data Science"
            ]
          },
          {
            sem: 4,
            title: "Semester 4 (Specialization): NLP, Predictive Analytics & Capstone",
            isSpecialization: true,
            subjects: [
              "Natural Language Processing",
              "Predictive Analytics",
              "AI for Data-Driven Decision-Making",
              "Data Science Capstone Project",
              "Elective",
              "Elective"
            ]
          }
        ]}
        downloadTitle="Download Curriculum by University"
        downloadSubtitle="Compare the Online MCA in Data Science across our partner universities and download the detailed, semester-wise curriculum PDF for each. Every card below is a self-contained lead-capture unit for the page. Verified specialization availability: LPU Online and Sikkim Manipal University offer a dedicated, standalone &quot;Data Science&quot; MCA specialization. Manipal University Jaipur offers this as a combined &quot;AI &amp; Data Science&quot; specialization rather than a standalone Data Science track, though the curriculum overlap is substantial. Amity University Online's officially listed MCA specializations currently show a combined &quot;Machine Learning &amp; Artificial Intelligence&quot; track rather than a separate Data Science elective, so it has not been included here pending confirmation. Arka Jain University does not currently offer an online MCA programme. IGNOU is a separate public university and is not part of this partner network; it is referenced only in the comparison and FAQ sections for search context."
        universities={[
          {
            name: "Manipal University Jaipur",
            specialization: "MCA in Data Science",
            logo: IMAGES.mujLogo,
            fallbackLogo: "/images/muj_jaipur_logo.svg",
            image: IMAGES.mujBuilding,
            accreditation: "NAAC A+ | UGC-Entitled | AICTE Approved",
            duration: "24 Months",
            emi: getUniversityMcaEmi("Manipal University Jaipur"),
            batch: getNextUpcomingMonday(),
            pdfSize: "Download Curriculum"
          },
          {
            name: "LPU Online",
            specialization: "MCA in Data Science",
            logo: IMAGES.lpuLogo,
            fallbackLogo: "/images/lpu-logo.svg",
            image: IMAGES.lpuBuilding,
            accreditation: "NAAC A++ | UGC-Entitled | NIRF Top 50",
            duration: "24 Months",
            emi: getUniversityMcaEmi("LPU Online"),
            batch: getNextUpcomingMonday(),
            pdfSize: "Download Curriculum"
          },
          {
            name: "Sikkim Manipal University",
            specialization: "MCA in Data Science",
            logo: IMAGES.smuLogo,
            fallbackLogo: "/images/smu-logo.svg",
            image: IMAGES.smuBuilding,
            accreditation: "NAAC A+ | UGC-Entitled | AICTE Approved",
            duration: "24 Months",
            emi: getUniversityMcaEmi("Sikkim Manipal University"),
            batch: getNextUpcomingMonday(),
            pdfSize: "Download Curriculum"
          }
        ]}
      />

      {/* 8. Faculty, 9. Who Should Choose, 10. Learning Experience, 11. Video Testimonials, 14. Placement Support, 15. Hiring Companies */}
      <MarketingFacultyTestimonials 
        whoShouldChooseItems={[
          "Computer science, IT, statistics and mathematics graduates who want to specialise in data science",
          "Working software developers, analysts or BI professionals looking to move into dedicated data science roles",
          "BCA and B.Sc (IT/CS/Statistics) graduates wanting a technical postgraduate degree in a high-demand analytics field",
          "Career switchers with a quantitative or technical aptitude who enjoy working with data",
          "Professionals aiming for roles such as Data Scientist, Data Analyst, Machine Learning Engineer or Data Engineer"
        ]}
        learningExperienceItems={[
          "Live interactive classes conducted by industry-experienced faculty",
          "Recorded sessions available for revision, anytime and anywhere",
          "Real-world case studies and a specialization-focused capstone project",
          "Access to a Learning Management System (LMS) with study material, assignments and assessments",
          "Mentorship and doubt-resolution support throughout the programme",
          "Peer learning through discussion forums and group projects"
        ]}
        facultyTitle="Learn From Faculty Who Bring the MCA in Data Science Industry Into the Classroom"
        facultySubtitle="Guidance from data science leaders, big data architects, machine learning researchers, and experienced academic mentors."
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
        videoPlaceholderNotice="[PLACEHOLDER - embed real, consent-given video testimonials on the live page. Placeholder thumbnails and durations shown for layout reference only.]"
        genericVideos={[
          {
            id: "mca-ds-video-1",
            studentName: "Rohit Verma",
            programme: "Online MCA in Data Science",
            university: "Manipal University Jaipur",
            thumbnail: "/images/manipal-campus.png",
            youtubeId: "dQw4w9WgXcQ",
            context: "The live classes fit perfectly around my job, and the MCA in Data Science specialization gave me the exact skills I needed to move into a Data Analyst role.",
            batchOrPlacement: "Now working as: Data Analyst",
            duration: "1:42"
          },
          {
            id: "mca-ds-video-2",
            studentName: "Neha Nair",
            programme: "Online MCA in Data Science",
            university: "LPU Online",
            thumbnail: "/images/lovely-campus.webp",
            youtubeId: "dQw4w9WgXcQ",
            context: "The capstone project and real datasets felt real, not just theory. It helped me speak confidently about machine learning models in interviews.",
            batchOrPlacement: "Now working as: Machine Learning Engineer",
            duration: "2:05"
          },
          {
            id: "mca-ds-video-3",
            studentName: "Vikram Kulkarni",
            programme: "Online MCA in Data Science",
            university: "Sikkim Manipal University",
            thumbnail: "/images/smu-mba.svg",
            youtubeId: "dQw4w9WgXcQ",
            context: "The placement assistance team helped me rework my resume and prepare for interviews. I landed a Business Intelligence Analyst role within months of graduating.",
            batchOrPlacement: "Now working as: Business Intelligence Analyst",
            duration: "1:58"
          }
        ]}
        placementTitle="Placement / Career Support"
        placementSubtitle="End-to-end guidance connecting your practical analytics competencies with leading enterprise data hiring teams."
        placementPillars={[
          {
            title: "Placement Assistance & Career Counselling",
            desc: "Placement assistance and career counselling throughout and after the programme"
          },
          {
            title: "Resume Building & Interview Preparation",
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
        hiringTitle="Top Hiring Companies"
        hiringSubtitle="Organisations actively hiring for data science roles in India include:"
        hiringCompanies={[
          "TCS",
          "Infosys",
          "Wipro",
          "Accenture",
          "Cognizant",
          "Amazon",
          "Flipkart",
          "Deloitte"
        ]}
        hiringDisclaimer="This is an illustrative list of companies known to hire for this specialization in India, based on published industry sources. It is not a confirmed placement partner list; verify current recruiter tie-ups with each partner university's placement cell before publishing as a claim."
      />

      {/* 13. Internal Linking & Navigation (Appendix A: CRO Note #13) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-[#F26522] block mb-1">
                Explore Universities &amp; Programmes
              </span>
              <h3 className="text-2xl font-extrabold text-[#1A1A1A] mb-2">
                Featured Universities for Online MCA in Data Science
              </h3>
              <p className="text-xs sm:text-sm text-gray-600">
                Compare accredited Online MCA programmes across top partner universities or browse the complete Online MCA curriculum and admissions directory.
              </p>
            </div>
            <Link
              to="/courses?category=IT"
              className="inline-flex items-center gap-2 self-start sm:self-auto bg-gray-900 hover:bg-[#F26522] text-white px-4 py-2.5 rounded-lg text-xs font-bold transition-colors shadow-xs"
            >
              <span>Explore Online MCA Homepage</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {/* Manipal University Jaipur */}
            <div className="border border-gray-200 rounded-xl p-4 bg-gray-50/50 hover:border-[#F26522] hover:bg-white transition-all flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold bg-orange-100 text-[#F26522] px-2 py-0.5 rounded-full inline-block mb-2">
                  NAAC A+ Accredited
                </span>
                <h4 className="text-sm font-bold text-gray-900 mb-1">Manipal University Jaipur</h4>
                <p className="text-xs text-gray-600 mb-3 leading-relaxed">
                  Online MCA with combined AI &amp; Data Science specialization featuring practical analytics labs and dedicated placements.
                </p>
              </div>
              <div className="flex items-center justify-between gap-2 pt-2 border-t border-gray-100">
                <button
                  onClick={() => handleOpenLeadModal('nav_card_muj', 'Manipal University Jaipur')}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#F26522] hover:underline cursor-pointer"
                >
                  <span>Get Details</span>
                  <ArrowRight size={13} />
                </button>
                <Link
                  to="/it/online-mca-muj"
                  className="text-xs font-semibold text-[#0B1B48] hover:text-[#F26522] hover:underline"
                >
                  MUJ MCA Page →
                </Link>
              </div>
            </div>

            {/* LPU Online */}
            <div className="border border-gray-200 rounded-xl p-4 bg-gray-50/50 hover:border-[#F26522] hover:bg-white transition-all flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full inline-block mb-2">
                  NAAC A++ Accredited
                </span>
                <h4 className="text-sm font-bold text-gray-900 mb-1">LPU Online</h4>
                <p className="text-xs text-gray-600 mb-3 leading-relaxed">
                  Dedicated standalone Data Science track with big data architectures, predictive modeling, and top NIRF rankings.
                </p>
              </div>
              <div className="flex items-center justify-between gap-2 pt-2 border-t border-gray-100">
                <button
                  onClick={() => handleOpenLeadModal('nav_card_lpu', 'LPU Online')}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#F26522] hover:underline cursor-pointer"
                >
                  <span>Get Details</span>
                  <ArrowRight size={13} />
                </button>
                <Link
                  to="/courses?category=IT"
                  className="text-xs font-semibold text-[#0B1B48] hover:text-[#F26522] hover:underline"
                >
                  LPU MCA Info →
                </Link>
              </div>
            </div>

            {/* Sikkim Manipal University */}
            <div className="border border-gray-200 rounded-xl p-4 bg-gray-50/50 hover:border-[#F26522] hover:bg-white transition-all flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full inline-block mb-2">
                  NAAC A+ Accredited
                </span>
                <h4 className="text-sm font-bold text-gray-900 mb-1">Sikkim Manipal University</h4>
                <p className="text-xs text-gray-600 mb-3 leading-relaxed">
                  Standalone Data Science MCA with statistical learning, academic mentorship, and budget-friendly fee structure.
                </p>
              </div>
              <div className="flex items-center justify-between gap-2 pt-2 border-t border-gray-100">
                <button
                  onClick={() => handleOpenLeadModal('nav_card_smu', 'Sikkim Manipal University')}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#F26522] hover:underline cursor-pointer"
                >
                  <span>Get Details</span>
                  <ArrowRight size={13} />
                </button>
                <Link
                  to="/it/online-mca-smu"
                  className="text-xs font-semibold text-[#0B1B48] hover:text-[#F26522] hover:underline"
                >
                  SMU MCA Page →
                </Link>
              </div>
            </div>
          </div>

          {/* Related Programmes Navigation */}
          <div className="pt-6 border-t border-gray-100">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h4 className="text-sm font-bold text-gray-900">Explore Other Technical &amp; Analytics Programmes</h4>
                <p className="text-xs text-gray-500">Compare curriculum, career outcomes, and eligibility across postgraduate tracks.</p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Link
                  to="/online-mca/artificial-intelligence-machine-learning/"
                  className="text-xs font-semibold text-[#0B1B48] hover:text-[#F26522] hover:bg-orange-50 bg-blue-50/60 border border-blue-200 px-2.5 py-1 rounded-md transition-colors"
                >
                  MCA in AI &amp; ML →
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
                  All IT &amp; Online MCA Programmes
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
          title: "Bachelor's Degree with Mathematics or Statistics at 10+2 or Graduation Level",
          description: "Eligibility: A bachelor's degree in any discipline from a recognised university with Mathematics or Statistics as a subject at 10+2 or graduation level, typically with a minimum of 50% aggregate marks (may vary slightly by university). BCA, B.Sc (IT/CS/Statistics) and other computing or analytics graduates are common applicants."
        }}
        admissionSteps={[
          {
            step: '01',
            title: 'Choose your university',
            subtitle: 'Step 1',
            description: 'Select your preferred university among Manipal University Jaipur, LPU Online, or Sikkim Manipal University.',
            icon: Building2,
            badge: 'Step 1'
          },
          {
            step: '02',
            title: 'Select MCA in Data Science as your specialization',
            subtitle: 'Step 2',
            description: 'Choose Data Science (or AI & Data Science) as your specialized postgraduate computing track.',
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
        comparisonTitle="Online MCA in Data Science vs a Regular MCA or IGNOU Programme"
        comparisonSubtitle="Detailed comparison between curriculum focus, delivery model, faculty interaction, and career mobility"
        comparisonColumns={{
          col1: "Factor",
          col2: "Online MCA in Data Science (This Programme)",
          col3: "Regular General MCA",
          col4: "IGNOU / Public University Distance MCA"
        }}
        comparisonRows={[
          {
            factor: "Specialization Depth",
            thisSpec: "70-80% data-focused electives: statistics, big data, machine learning, visualization, NLP",
            alt: "General MCA: broad computing curriculum with data science as one elective at most",
            alt2: "Varies; IGNOU and similar public university distance MCAs are typically broader and less data-focused, with limited live interaction"
          },
          {
            factor: "Delivery & Support",
            thisSpec: "Live online classes, recorded sessions, LMS, placement assistance and mentorship",
            alt: "Regular full-time, on-campus delivery only",
            alt2: "Primarily self-study with study material, limited live faculty interaction"
          },
          {
            factor: "Best Suited For",
            thisSpec: "Working professionals and graduates wanting a focused data science career path with full flexibility",
            alt: "Fresh graduates able to attend full-time, on-campus classes",
            alt2: "Learners prioritising the lowest cost over specialization depth or placement support"
          }
        ]}
        faqsData={[
          {
            q: "Q1. What is an MCA in Data Science?",
            a: "An MCA in Data Science is a 2-year, UGC-entitled postgraduate degree that combines core computer applications subjects with a specialization in statistics, big data analytics, machine learning and data visualization. Some universities offer it as a combined \"AI and Data Science\" track."
          },
          {
            q: "Q2. Can I do MCA in Data Science without a computer science background?",
            a: "Yes. Most universities accept graduates from any discipline provided they have studied Mathematics or Statistics at the 10+2 or graduation level, though a computer science, IT or statistics background is common and helpful."
          },
          {
            q: "Q3. What is the MCA in Data Science syllabus?",
            a: "The syllabus covers core computing subjects such as programming, data structures, algorithms and databases in the first year, followed by specialization subjects like machine learning, big data analytics, data visualization, NLP and predictive analytics in the second year. A full semester-wise breakdown is provided in the Curriculum section above."
          },
          {
            q: "Q4. What is the salary after MCA in Data Science in India?",
            a: "Entry-level salaries for MCA Data Science graduates in India typically range from approximately Rs. 6 to 10 LPA, which works out to roughly Rs. 50,000 to Rs. 83,000 per month before tax. Experienced data scientists and analytics leads can earn Rs. 20 LPA and above."
          },
          {
            q: "Q5. Which are the best MCA in Data Science colleges in India?",
            a: "Among universities offering a verified Online MCA in Data Science (or AI and Data Science), LPU Online and Sikkim Manipal University offer it as a standalone specialization, while Manipal University Jaipur offers a combined AI and Data Science track. We recommend comparing these directly through our counselling team before choosing."
          },
          {
            q: "Q6. Is there an MCA in Data Science through IGNOU?",
            a: "IGNOU offers postgraduate computer applications and data science-related programmes through its own distance education mode, but it is a separate public university and not part of our partner network. If you are comparing IGNOU against a private online MCA in Data Science, the main trade-offs are typically lower fees at IGNOU versus stronger live faculty interaction, industry-aligned curriculum and placement support with our partner universities."
          },
          {
            q: "Q7. Is an Online MCA in Data Science valid for jobs in India?",
            a: "Yes. A UGC-entitled Online MCA from an approved university is recognised across India for employment and further studies, on par with a regular, on-campus MCA degree."
          },
          {
            q: "Q8. What is the difference between MCA in Data Science and MCA in AI and Data Science?",
            a: "These are largely overlapping specialization names used by different universities. MCA in Data Science typically emphasises statistics, big data and analytics, while MCA in AI and Data Science places more weight on machine learning and applied AI; check the exact syllabus of your chosen university, as naming conventions vary."
          },
          {
            q: "Q9. I am based in a city like Bangalore, Pune, Mumbai, Chennai, Hyderabad, Kerala, Maharashtra, Chhattisgarh (Raipur) or UP. Can I still join this MCA?",
            a: "Yes. Since this is a 100% online, UGC-entitled MCA, you can enrol and study from any city in India, including Bangalore, Pune, Mumbai, Chennai, Hyderabad, Kerala, Maharashtra, Chhattisgarh and UP, without relocating. Live classes and recordings are accessible from anywhere with an internet connection."
          },
          {
            q: "Q10. Is EMI available for the programme fee?",
            a: "Yes. Most partner universities offer EMI and instalment options, along with scholarships for eligible candidates."
          }
        ]}
        ctaTitle="Get Complete MCA in Data Science Programme Information"
        ctaSubtitle="Get details about: Eligibility, Fees & EMI, Curriculum, Career Opportunities, Admission Process, Programme Duration"
        ctaButtonText="Get Details"
        defaultSpecialization="MCA in Data Science"
      />
      
      {/* Mobile Sticky CTA Footer */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-2 z-40 flex items-center gap-2 shadow-[0_-4px_16px_rgba(0,0,0,0.08)]">
        <button
          onClick={() => {
            trackConversion('form_submit', { form_trigger: 'mobile_sticky_get_details', course: 'MCA in Data Science' });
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
          onClick={() => trackConversion('whatsapp_click', { course: 'MCA in Data Science' })}
          className="flex-1 bg-[#25D366] text-white py-2.5 px-2 rounded-lg font-bold text-xs text-center flex items-center justify-center gap-1 shadow-sm cursor-pointer"
        >
          <MessageSquare size={14} /> WhatsApp
        </a>
        <a
          href="tel:+919986893013"
          onClick={() => trackConversion('call_click', { course: 'MCA in Data Science' })}
          className="flex-1 bg-gray-800 text-white py-2.5 px-2 rounded-lg font-bold text-xs text-center flex items-center justify-center gap-1 shadow-sm font-sans cursor-pointer"
        >
          <Phone size={14} /> Call
        </a>
      </div>
    </div>
  );
}
