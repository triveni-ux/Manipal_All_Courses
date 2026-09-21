import React, { useEffect, useState } from 'react';
import { useModal } from '../context/ModalContext';
import { MarketingHero } from '../components/mba-marketing/MarketingHero';
import { MarketingCurriculumSection } from '../components/mba-marketing/MarketingCurriculumSection';
import { MarketingFacultyTestimonials } from '../components/mba-marketing/MarketingFacultyTestimonials';
import { MarketingReviewsSection, StudentReviewItem } from '../components/mba-marketing/MarketingReviewsSection';
import { MarketingComparisonFaq } from '../components/mba-marketing/MarketingComparisonFaq';
import { getWhatsAppURL } from '../utils/whatsapp';
import { MessageSquare, Phone, ArrowRight } from 'lucide-react';

export function MbaDigitalMarketing() {
  const { openModal, isOpen } = useModal();
  const [hasTriggeredExitIntent, setHasTriggeredExitIntent] = useState(false);

  useEffect(() => {
    const prevTitle = document.title;
    document.title = "Online MBA in Digital Marketing | Compare Top Universities - Marvell";

    let metaDesc = document.querySelector('meta[name="description"]');
    const prevDesc = metaDesc ? metaDesc.getAttribute('content') : '';
    if (metaDesc) {
      metaDesc.setAttribute('content', 'Master SEO, performance marketing, marketing analytics, social media strategy and marketing automation with an industry-aligned Online MBA built for the digital economy.');
    } else {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      metaDesc.setAttribute('content', 'Master SEO, performance marketing, marketing analytics, social media strategy and marketing automation with an industry-aligned Online MBA built for the digital economy.');
      document.head.appendChild(metaDesc);
    }

    const courseSchema = {
      "@context": "https://schema.org",
      "@type": "Course",
      "name": "Online MBA in Digital Marketing",
      "description": "2-Year UGC-entitled Online MBA in Digital Marketing covering modern digital growth, SEO, performance marketing, and MarTech across top accredited universities.",
      "provider": {
        "@type": "Organization",
        "name": "Marvell Education",
        "sameAs": "https://admissions.marvelleducation.com"
      },
      "educationalCredentialAwarded": "Master of Business Administration (Digital Marketing)",
      "timeRequired": "P2Y"
    };

    const scriptTag = document.createElement('script');
    scriptTag.type = 'application/ld+json';
    scriptTag.text = JSON.stringify(courseSchema);
    scriptTag.id = 'digital-marketing-mba-schema';
    document.head.appendChild(scriptTag);

    return () => {
      document.title = prevTitle;
      if (metaDesc && prevDesc) {
        metaDesc.setAttribute('content', prevDesc);
      }
      const existingScript = document.getElementById('digital-marketing-mba-schema');
      if (existingScript) {
        existingScript.remove();
      }
    };
  }, []);

  // Exit intent popup
  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 20 && !hasTriggeredExitIntent && !isOpen) {
        setHasTriggeredExitIntent(true);
        openModal({
          course_name: 'MBA in Digital Marketing',
          course_degree: 'Master of Business Administration',
          university: '20+ Partner Universities',
          university_code: 'MULTI-UNIV',
          form_trigger: 'digital_marketing_mba_exit_intent',
          page_url: window.location.href
        });
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [hasTriggeredExitIntent, isOpen, openModal]);

  const handleOpenLeadModal = (trigger: string, universityName?: string) => {
    openModal({
      course_name: 'MBA in Digital Marketing',
      course_degree: 'Master of Business Administration',
      university: universityName || '20+ Partner Universities',
      university_code: 'MULTI-UNIV',
      form_trigger: trigger,
      page_url: window.location.href
    });
  };

  const whatsappUrl = getWhatsAppURL('/mba/digital-marketing');

  // Custom Highlights (Section 3)
  const highlights = [
    {
      title: "UGC-Entitled Digital Degree",
      desc: "2-year UGC-entitled Online MBA with a dedicated Digital Marketing specialization track"
    },
    {
      title: "Hands-On Exposure",
      desc: "Hands-on exposure to SEO, paid media, marketing analytics tools and social platforms"
    },
    {
      title: "Live & Recorded Classes",
      desc: "Live classes plus recordings, so you never miss a session while working full-time"
    },
    {
      title: "AI & GenAI Marketing Tools",
      desc: "Curriculum updated for AI-assisted content, GenAI marketing tools and automation"
    },
    {
      title: "Real Campaign Capstone",
      desc: "Capstone project executed on a real or simulated digital campaign"
    },
    {
      title: "Placement Assistance",
      desc: "Placement assistance, resume building and interview preparation support"
    },
    {
      title: "Flexible EMI Options",
      desc: "Flexible EMI options across all partner universities"
    },
    {
      title: "20+ Partner Universities",
      desc: "Choose from 20+ UGC-entitled universities including Amity University Online and Manipal University Jaipur"
    }
  ];

  // Custom Why Choose (Section 4)
  const whyChoose = [
    {
      title: "Master the Full Digital Funnel",
      desc: "Learn SEO, performance marketing, content strategy, email and marketing automation as one connected discipline, not isolated tools."
    },
    {
      title: "Become Analytics-Fluent",
      desc: "Build fluency in GA4, campaign dashboards and attribution models so every marketing decision is backed by data."
    },
    {
      title: "Future-Proof Your Career With AI",
      desc: "Work with GenAI tools for content, creative testing and campaign optimisation, a skill set employers are actively hiring for in 2026."
    },
    {
      title: "Bridge Brand and Digital",
      desc: "Combine core MBA business strategy with hands-on digital execution, positioning you for both strategic and hands-on roles."
    },
    {
      title: "Open High-Growth Career Paths",
      desc: "Digital roles increasingly command salary premiums over traditional marketing roles as companies compete for digitally fluent managers."
    }
  ];

  // Custom Career Roles (Section 5)
  const careerRoles = [
    { path: "Performance Marketing", role: "Performance Marketing Manager", salary: "Rs. 7 - 15 LPA" },
    { path: "Search & Content", role: "SEO / Content Strategy Manager", salary: "Rs. 5 - 12 LPA" },
    { path: "Digital Strategy", role: "Digital Marketing Manager", salary: "Rs. 8 - 15 LPA" },
    { path: "Marketing Analytics", role: "Marketing Analytics Manager", salary: "Rs. 8 - 16 LPA" },
    { path: "Social & Community", role: "Social Media Marketing Manager", salary: "Rs. 5 - 10 LPA" },
    { path: "Growth", role: "Growth Marketing Manager", salary: "Rs. 9 - 18 LPA" },
    { path: "Product Marketing", role: "Product Marketing Manager (Digital)", salary: "Rs. 9 - 18 LPA" },
    { path: "Consulting / Agency", role: "Digital Marketing Consultant", salary: "Rs. 6 - 14 LPA" }
  ];

  // Custom Curriculum (Section 6)
  const semesterData = [
    {
      sem: 1,
      title: "Semester 1: Foundation of Management & Business",
      subjects: [
        "Principles of Management",
        "Managerial Economics",
        "Accounting for Managers",
        "Business Communication",
        "Organisational Behaviour",
        "Marketing Management I"
      ]
    },
    {
      sem: 2,
      title: "Semester 2: Core Business & Introduction to Digital",
      subjects: [
        "Marketing Management II",
        "Consumer Behaviour",
        "Business Research Methods",
        "Financial Management",
        "Human Resource Management",
        "Introduction to Digital Marketing"
      ]
    },
    {
      sem: 3,
      title: "Semester 3 (Specialization): Search, Social & Analytics",
      isSpecialization: true,
      subjects: [
        "Search Engine Optimization & SEM",
        "Social Media Marketing",
        "Content Marketing Strategy",
        "Web & Marketing Analytics",
        "E-commerce Management",
        "Strategic Management"
      ]
    },
    {
      sem: 4,
      title: "Semester 4 (Specialization): Automation, AI & Capstone",
      isSpecialization: true,
      subjects: [
        "Marketing Automation & Email Marketing",
        "Performance Marketing & Paid Media",
        "Digital Marketing Capstone Project",
        "AI Tools for Marketing",
        "Elective",
        "Elective"
      ]
    }
  ];

  // Universities Download (Section 7)
  const downloadUniversities = [
    {
      name: "Manipal University Jaipur",
      logo: "/images/muj-logo.webp",
      image: "/images/manipal-campus.png",
      accreditation: "NAAC A+ Accredited • UGC-Entitled",
      specialization: "MBA in Digital Marketing",
      duration: "24 Months",
      emi: "[CLIENT TO PROVIDE]",
      batch: "[CLIENT TO PROVIDE - confirm next intake]",
      pdfSize: "PDF • 2.4 MB"
    },
    {
      name: "Amity University Online",
      logo: "/images/amity-logo.webp",
      image: "/images/amity-campus.webp",
      accreditation: "NAAC A+ Accredited • UGC-Entitled",
      specialization: "MBA in Digital Marketing",
      duration: "24 Months",
      emi: "[CLIENT TO PROVIDE]",
      batch: "[CLIENT TO PROVIDE - confirm next intake]",
      pdfSize: "PDF • 2.1 MB"
    },
    {
      name: "Arka Jain University",
      logo: "/images/arka-jain-logo.webp",
      image: "/images/arka-jain-campus.webp",
      accreditation: "UGC Recognized • NAAC Accredited",
      specialization: "MBA in Digital Marketing",
      duration: "24 Months",
      emi: "[CLIENT TO PROVIDE]",
      batch: "[CLIENT TO PROVIDE - confirm next intake]",
      pdfSize: "PDF • 1.9 MB"
    },
    {
      name: "LPU Online",
      logo: "/images/lpu-logo.webp",
      image: "/images/lovely-campus.webp",
      accreditation: "NAAC A++ Accredited • UGC-Entitled",
      specialization: "MBA in Digital Marketing",
      duration: "24 Months",
      emi: "[CLIENT TO PROVIDE]",
      batch: "[CLIENT TO PROVIDE - confirm next intake]",
      pdfSize: "PDF • 2.8 MB"
    },
    {
      name: "Sikkim Manipal University",
      logo: "/images/smu-logo.png",
      image: "/images/smu-campus.webp",
      accreditation: "NAAC A+ Accredited • UGC-Entitled",
      specialization: "MBA in Digital Marketing",
      duration: "24 Months",
      emi: "[CLIENT TO PROVIDE]",
      batch: "[CLIENT TO PROVIDE - confirm next intake]",
      pdfSize: "PDF • 2.2 MB"
    }
  ];

  // Custom Faculty List (Section 8)
  const genericFacultyList = [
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
  ];

  // Custom Who Should Choose (Section 9)
  const whoShouldChooseItems = [
    "Marketing and communications professionals who want to move into digital-first roles",
    "Fresh graduates who want a career built specifically around digital channels and analytics",
    "Entrepreneurs, freelancers and agency owners scaling their own digital marketing practice",
    "IT or engineering graduates transitioning into digital product or growth marketing",
    "Professionals aiming for roles such as Performance Marketing Manager, Growth Manager or Digital Marketing Head"
  ];

  // Custom Learning Experience (Section 10)
  const learningExperienceItems = [
    "Live interactive classes conducted by industry-experienced faculty",
    "Recorded sessions available for revision, anytime and anywhere",
    "Real-world case studies and a specialization-focused capstone project",
    "Access to a Learning Management System (LMS) with study material, assignments and assessments",
    "Mentorship and doubt-resolution support throughout the programme",
    "Peer learning through discussion forums and group projects"
  ];

  // Custom Video Testimonials (Section 11)
  const genericVideos = [
    {
      id: "video-1",
      studentName: "Rohit Verma",
      programme: "Online MBA in Digital Marketing",
      university: "Manipal University Jaipur",
      thumbnail: "/images/manipal-campus.png",
      youtubeId: "dQw4w9WgXcQ",
      context: "Online MBA in Digital Marketing, Manipal University Jaipur",
      batchOrPlacement: "Now working as: Performance Marketing Manager",
      duration: "1:42"
    },
    {
      id: "video-2",
      studentName: "Neha Nair",
      programme: "Online MBA in Digital Marketing",
      university: "Amity University Online",
      thumbnail: "/images/amity-campus.webp",
      youtubeId: "dQw4w9WgXcQ",
      context: "Online MBA in Digital Marketing, Amity University Online",
      batchOrPlacement: "Now working as: Digital Marketing Manager",
      duration: "2:05"
    },
    {
      id: "video-3",
      studentName: "Vikram Kulkarni",
      programme: "Online MBA in Digital Marketing",
      university: "LPU Online",
      thumbnail: "/images/lovely-campus.webp",
      youtubeId: "dQw4w9WgXcQ",
      context: "Online MBA in Digital Marketing, LPU Online",
      batchOrPlacement: "Now working as: Social Media Marketing Manager",
      duration: "1:58"
    }
  ];

  // Custom Admission Steps (Section 12)
  const admissionEligibility = {
    title: "Eligibility",
    description: "A bachelor's degree in any discipline from a recognised university, typically with a minimum of 50% aggregate marks (may vary slightly by university)."
  };

  const admissionSteps = [
    {
      step: '01',
      title: 'Choose your university',
      subtitle: 'Step 1',
      description: 'Choose your university from 20+ UGC-entitled partner institutions.',
      badge: 'Step 1'
    },
    {
      step: '02',
      title: 'Select MBA in Digital Marketing',
      subtitle: 'Step 2',
      description: 'Select MBA in Digital Marketing as your specialization track.',
      badge: 'Step 2'
    },
    {
      step: '03',
      title: 'Submit application form',
      subtitle: 'Step 3',
      description: 'Submit the application form with required details.',
      badge: 'Step 3'
    },
    {
      step: '04',
      title: 'Upload required documents',
      subtitle: 'Step 4',
      description: 'Upload required documents (mark sheets, ID proof, photograph).',
      badge: 'Step 4'
    },
    {
      step: '05',
      title: 'Pay fees & confirm admission',
      subtitle: 'Step 5',
      description: 'Pay fees and confirm admission to lock in your enrollment.',
      badge: 'Step 5'
    }
  ];

  // Custom Fee Highlights (Section 13)
  const feeHighlights = [
    {
      title: 'University-Specific Fee Quotes',
      tag: 'Total Programme Fee',
      description: 'Total programme fee varies by university; get an exact quote based on your chosen university and specialization.'
    },
    {
      title: 'Low Application Fee',
      tag: 'Easy Admission Start',
      description: 'Low application fee to begin the admission process.'
    },
    {
      title: 'No-Cost EMI Options',
      tag: 'Instalment Plans',
      description: 'No-cost EMI and instalment options available on select universities.'
    },
    {
      title: 'Scholarship Eligibility',
      tag: 'Meritorious & Working Professionals',
      description: 'Scholarships available for meritorious candidates and working professionals (university-specific).'
    }
  ];

  // Custom Hiring Companies (Section 15)
  const hiringCompanies = [
    "Google",
    "Amazon",
    "Flipkart",
    "Dentsu",
    "WATConsult",
    "Publicis",
    "Meesho",
    "Zomato"
  ];

  // Custom Student Reviews (Section 16)
  const genericReviews: StudentReviewItem[] = [
    {
      id: "dm-ananya",
      studentName: "Ananya Sharma",
      programme: "Online MBA in Digital Marketing",
      university: "Manipal University Jaipur",
      placementOrCompany: "Performance Marketing Manager",
      rating: 5,
      reviewText: "The live classes fit perfectly around my job, and the MBA in Digital Marketing specialization gave me the exact skills I needed to move into a Performance Marketing Manager role."
    },
    {
      id: "dm-rohit",
      studentName: "Rohit Reddy",
      programme: "Online MBA in Digital Marketing",
      university: "Amity University Online",
      placementOrCompany: "Digital Marketing Manager",
      rating: 5,
      reviewText: "I compared multiple universities through Marvell Education before choosing mine. The counselling made the decision so much easier."
    },
    {
      id: "dm-priya",
      studentName: "Priya Menon",
      programme: "Online MBA in Digital Marketing",
      university: "Arka Jain University",
      placementOrCompany: "Specialization Graduate",
      rating: 5,
      reviewText: "The capstone project and case studies felt real, not just theory. It helped me speak confidently about my specialization in interviews."
    },
    {
      id: "dm-sandeep",
      studentName: "Sandeep Rao",
      programme: "Online MBA in Digital Marketing",
      university: "LPU Online",
      placementOrCompany: "Working Professional Learner",
      rating: 5,
      reviewText: "Studying online while working full-time was tough at first, but the recorded sessions and faculty support made it manageable."
    },
    {
      id: "dm-neha",
      studentName: "Neha Sharma",
      programme: "Online MBA in Digital Marketing",
      university: "Sikkim Manipal University",
      placementOrCompany: "Social Media Marketing Manager",
      rating: 5,
      reviewText: "The placement assistance team helped me rework my resume and prepare for interviews. I landed a Social Media Marketing Manager role within months of graduating."
    },
    {
      id: "dm-arjun",
      studentName: "Arjun Reddy",
      programme: "Online MBA in Digital Marketing",
      university: "Manipal University Jaipur",
      placementOrCompany: "Digital Marketing Specialist",
      rating: 5,
      reviewText: "I chose this specialization because the curriculum matched exactly what recruiters were asking for in interviews."
    },
    {
      id: "dm-kavya",
      studentName: "Kavya Menon",
      programme: "Online MBA in Digital Marketing",
      university: "Amity University Online",
      placementOrCompany: "Marketing Professional",
      rating: 5,
      reviewText: "The EMI option made a UGC-entitled MBA affordable without disrupting my monthly budget."
    },
    {
      id: "dm-vikram",
      studentName: "Vikram Rao",
      programme: "Online MBA in Digital Marketing",
      university: "Arka Jain University",
      placementOrCompany: "Digital Strategist",
      rating: 5,
      reviewText: "Marvell Education's counsellors were honest about which university suited my background and location, not just the one paying them the most."
    },
    {
      id: "dm-meera",
      studentName: "Meera Sharma",
      programme: "Online MBA in Digital Marketing",
      university: "LPU Online",
      placementOrCompany: "MBA Graduate",
      rating: 5,
      reviewText: "Two years, a full-time job and a growing family. This programme was the only realistic way for me to complete my MBA."
    },
    {
      id: "dm-rahul",
      studentName: "Rahul Reddy",
      programme: "Online MBA in Digital Marketing",
      university: "Sikkim Manipal University",
      placementOrCompany: "SEO / Content Strategy Manager",
      rating: 5,
      reviewText: "The specialization subjects in the final two semesters made all the difference when I moved from a generalist role into SEO / Content Strategy Manager."
    }
  ];

  // Custom Comparison Rows (Section 17)
  const comparisonRows = [
    {
      factor: "Curriculum Focus",
      thisSpec: "SEO, paid media, analytics, automation, AI marketing tools",
      alt: "Broader branding, consumer behaviour and traditional marketing strategy"
    },
    {
      factor: "Tool Exposure",
      thisSpec: "Hands-on with analytics dashboards, ad platforms, SEO and automation tools",
      alt: "Limited to introductory digital modules"
    },
    {
      factor: "Best Suited For",
      thisSpec: "Those targeting digital, growth or performance marketing careers",
      alt: "Those targeting brand management or broad marketing generalist roles"
    }
  ];

  // Custom FAQs (Section 18)
  const faqsData = [
    {
      q: "Q1. Is an Online MBA in Digital Marketing recognised in India?",
      a: "Yes. When pursued through a UGC-entitled university, the degree carries the same recognition as an on-campus MBA for employment and higher studies."
    },
    {
      q: "Q2. Do I need coding or technical skills to pursue this MBA?",
      a: "No. The programme is designed for management learners and teaches digital tools and platforms from the fundamentals upward."
    },
    {
      q: "Q3. What tools will I learn to use?",
      a: "You will get exposure to SEO tools, Google Analytics-style dashboards, social media ad managers, email/marketing automation platforms and AI content tools as part of the curriculum."
    },
    {
      q: "Q4. What is the difference between this and a short-term digital marketing certificate?",
      a: "This is a full 2-year UGC-entitled MBA degree with core management subjects plus a deep digital specialization, unlike a standalone certificate course."
    },
    {
      q: "Q5. Can I freelance or run my own agency after this MBA?",
      a: "Yes. Many graduates use the specialization to freelance, build client-based agencies or scale their own D2C and content businesses."
    },
    {
      q: "Q6. What career roles can I expect after this MBA?",
      a: "Common roles include Performance Marketing Manager, SEO/Content Manager, Digital Marketing Manager, Growth Marketing Manager and Marketing Analytics Manager."
    },
    {
      q: "Q7. Is the curriculum updated for AI and automation trends?",
      a: "Yes. The specialization includes dedicated modules on marketing automation and AI-assisted marketing tools relevant to 2026 hiring requirements."
    },
    {
      q: "Q8. Is EMI available for the programme fee?",
      a: "Yes. Most partner universities offer EMI and instalment plans; scholarship options are available for eligible candidates."
    },
    {
      q: "Q9. How long does the programme take to complete?",
      a: "The standard duration is 2 years (4 semesters), same as a regular MBA."
    },
    {
      q: "Q10. Which universities offer this specialization through Marvell Education?",
      a: "You can compare and choose from Manipal University Jaipur, Amity University Online, Arka Jain University, Lovely Professional University (LPU), Sikkim Manipal University and 20+ more UGC-entitled universities."
    }
  ];

  return (
    <div className="bg-[#FAFAFA] min-h-screen text-[#333333] relative pb-20 md:pb-8">
      {/* 1. Hero & Trust Bar */}
      <MarketingHero
        onOpenLeadModal={handleOpenLeadModal}
        title="Online MBA in Digital Marketing for the"
        highlightText="AI-Driven, Data-First Marketing Era"
        subtitle="Master SEO, performance marketing, marketing analytics, social media strategy and marketing automation with an industry-aligned Online MBA built for the digital economy."
        specs={["2 Years", "100% Online", "UGC-Entitled", "Placement Assistance", "EMI Available*"]}
        highlightsTitle="Key Highlights"
        highlightsSubtitle="Everything you need to master digital channels, marketing technology, and analytics-driven leadership."
        highlights={highlights}
        whyChooseTitle="Why Choose an Online MBA in Digital Marketing?"
        whyChooseSubtitle="Combine core business management with cutting-edge digital execution and AI tools."
        whyChoose={whyChoose}
        formTitle="Get Programme & Fee Details"
        formSubtitle="Compare 20+ universities offering Online MBA in Digital Marketing."
        formButtonText="Get Programme Details"
        defaultSpecialization="MBA in Digital Marketing"
      />

      {/* 2. Career Opportunities, Curriculum & University Downloads */}
      <MarketingCurriculumSection
        onDownloadCurriculum={(univ) => handleOpenLeadModal('download_curriculum_' + univ, univ)}
        specializationName="MBA in Digital Marketing"
        careerTitle="What Can You Do After an Online MBA in Digital Marketing?"
        careerSubtitle="Explore high-growth career roles across performance marketing, digital strategy, growth, and analytics."
        careerRoles={careerRoles}
        salaryDisclaimer="Salary ranges are indicative and compiled from published industry sources on digital marketing compensation in India; actual pay depends on city, industry and prior experience."
        curriculumTitle="Curriculum"
        curriculumSubtitle="Semester-wise structure (indicative; may vary slightly by university):"
        semesterData={semesterData}
        downloadTitle="Download Curriculum by University"
        downloadSubtitle="Compare the Online MBA in Digital Marketing across our partner universities and download the detailed, semester-wise curriculum PDF for each. Every card below is a self-contained lead-capture unit for the page."
        universities={downloadUniversities}
      />

      {/* 3. Faculty, Video Testimonials, Placement & Hiring Partners */}
      <MarketingFacultyTestimonials
        facultyTitle="Learn From Faculty Who Bring the MBA in Digital Marketing Industry Into the Classroom"
        facultySubtitle="Industry leaders, experienced professors and guest lecturers bringing real agency and brand experience into every module."
        genericFacultyList={genericFacultyList}
        facultyPlaceholderNotice="[PLACEHOLDER - replace with real faculty names, photographs, designations and university affiliations before publishing. Faculty credibility is a strong trust signal for this specialization and should not remain generic on the live page.]"
        whoShouldChooseItems={whoShouldChooseItems}
        learningExperienceItems={learningExperienceItems}
        genericVideos={genericVideos}
        videoPlaceholderNotice="[PLACEHOLDER - embed real, consent-given video testimonials on the live page. Placeholder thumbnails and durations shown for layout reference only.]"
        videoTitle="Hear directly from students about their experience with the programme:"
        placementTitle="Placement / Career Support"
        placementSubtitle="Placement assistance and career guidance throughout and after the programme."
        hiringTitle="Top Hiring Companies"
        hiringSubtitle="Organisations actively hiring for digital marketing roles in India include:"
        hiringCompanies={hiringCompanies}
        hiringDisclaimer="This is an illustrative list of companies known to hire for this specialization in India, based on published industry sources. It is not a confirmed placement partner list; verify current recruiter tie-ups with each partner university's placement cell before publishing as a claim."
      />

      {/* 4. Student / Alumni Proof (Section 16) */}
      <MarketingReviewsSection
        reviewsTitle="Student / Alumni Proof"
        reviewsSubtitle="Verified experiences from working professionals and students enrolled in Online MBA in Digital Marketing programmes."
        reviewsPlaceholderNotice="The following are placeholder testimonials illustrating tone, length and format. Replace every quote with a real, consent-given student or alumni testimonial (with name, photo and university) before this page goes live."
        genericReviews={genericReviews}
        stats={[
          { value: '20,000+', label: 'Active Students Guided' },
          { value: '4.8/5', label: 'Average Learner Rating' },
          { value: '20+', label: 'Partner Universities' }
        ]}
      />

      {/* 5. Admission Process, Fees, Comparison, FAQs & Final CTA */}
      <MarketingComparisonFaq
        admissionEligibility={admissionEligibility}
        admissionSteps={admissionSteps}
        feeHighlights={feeHighlights}
        feePlaceholderNotice="[CLIENT TO PROVIDE: current fee slabs and scholarship percentages per partner university for accurate on-page display]"
        comparisonTitle="MBA in Digital Marketing vs MBA in Marketing Management"
        comparisonSubtitle="Detailed comparison between the digital marketing specialization and alternative marketing pathways"
        comparisonColumns={{ col1: "Factor", col2: "This Specialization", col3: "Alternative" }}
        comparisonRows={comparisonRows}
        faqsData={faqsData}
        ctaTitle="Get Complete MBA in Digital Marketing Programme Information"
        ctaSubtitle="Get details about:"
        ctaButtonText="Get Details"
        defaultSpecialization="MBA in Digital Marketing"
      />

      {/* Mobile Sticky CTA Bar: Get Details | WhatsApp Us | Call Now */}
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
          className="flex-1 bg-[#25D366] text-white py-2.5 px-2 rounded-lg font-bold text-xs text-center flex items-center justify-center gap-1 shadow-sm"
        >
          <MessageSquare size={14} /> WhatsApp Us
        </a>

        <a
          href="tel:+919986893013"
          className="bg-gray-800 text-white py-2.5 px-3 rounded-lg font-bold text-xs text-center flex items-center justify-center gap-1 shadow-sm"
        >
          <Phone size={14} /> Call Now
        </a>
      </div>
    </div>
  );
}
