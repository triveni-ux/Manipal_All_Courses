import React, { useEffect, useState } from 'react';
import { useModal } from '../context/ModalContext';
import { MarketingHero } from '../components/mba-marketing/MarketingHero';
import { MarketingCurriculumSection } from '../components/mba-marketing/MarketingCurriculumSection';
import { MarketingFacultyTestimonials } from '../components/mba-marketing/MarketingFacultyTestimonials';
import { MarketingComparisonFaq } from '../components/mba-marketing/MarketingComparisonFaq';
import { getWhatsAppURL } from '../utils/whatsapp';
import { MessageSquare, Phone, ArrowRight, Building2, GraduationCap, FileText, UploadCloud, CreditCard, ShieldCheck, Sparkles } from 'lucide-react';
import { getUniversityEmi, getNextUpcomingMonday } from '../data/universityEmiConfig';

export function MbaHealthcareManagement() {
  const { openModal, isOpen } = useModal();
  const [hasTriggeredExitIntent, setHasTriggeredExitIntent] = useState(false);

  // SEO Title & Description + JSON-LD Schema
  useEffect(() => {
    const prevTitle = document.title;
    const metaTitle = "Online MBA in Healthcare Management | Compare Top Universities - Marvell";
    document.title = metaTitle;

    let metaDesc = document.querySelector('meta[name="description"]');
    const prevDesc = metaDesc ? metaDesc.getAttribute('content') : '';
    const newDesc = 'Compare UGC-entitled Online MBA in Healthcare Management programmes from 20+ top universities. Check fees, eligibility, career scope and EMI. Get free counselling.';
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
    ogUrl.setAttribute('content', window.location.origin + '/mba/healthcare-management/');

    // Canonical link
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    let createdCanonical = false;
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
      createdCanonical = true;
    }
    canonicalLink.setAttribute('href', window.location.origin + '/mba/healthcare-management/');

    const courseSchema = {
      "@context": "https://schema.org",
      "@type": "Course",
      "name": "Online MBA in Healthcare Management",
      "description": "2-Year UGC-entitled Online MBA in Healthcare Management offered across 20+ premier accredited universities with placement assistance.",
      "provider": {
        "@type": "Organization",
        "name": "Marvell Education",
        "sameAs": "https://admissions.marvelleducation.com"
      },
      "educationalCredentialAwarded": "Master of Business Administration (Healthcare Management)",
      "timeRequired": "P2Y"
    };

    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Is an Online MBA in Healthcare Management valid for hospital jobs in India?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. UGC-entitled Online MBA degrees from approved universities are recognised by hospitals, healthcare chains and government health organisations."
          }
        },
        {
          "@type": "Question",
          "name": "Do I need a medical background to pursue this MBA?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. The programme welcomes graduates from science, commerce, arts and engineering backgrounds, as well as doctors, nurses and paramedics."
          }
        },
        {
          "@type": "Question",
          "name": "Is this the same as an MHA (Master of Hospital Administration)?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. MBA Healthcare Management is a general management degree with a healthcare specialization, offering broader applicability, while MHA is entirely healthcare-focused."
          }
        },
        {
          "@type": "Question",
          "name": "What career roles can I expect after this MBA?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Common roles include Hospital Administrator, Healthcare Operations Manager, Healthcare Consultant, Health Insurance Manager and Healthcare Quality Manager."
          }
        },
        {
          "@type": "Question",
          "name": "Can working healthcare professionals pursue this online?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Live evening/weekend classes and recorded sessions make it suitable for working doctors, nurses and healthcare administrators."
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

    const scriptTag = document.createElement('script');
    scriptTag.type = 'application/ld+json';
    scriptTag.text = JSON.stringify([courseSchema, faqSchema]);
    scriptTag.id = 'healthcare-mba-schema';
    document.head.appendChild(scriptTag);

    return () => {
      document.title = prevTitle;
      if (metaDesc && prevDesc) {
        metaDesc.setAttribute('content', prevDesc);
      }
      const existingScript = document.getElementById('healthcare-mba-schema');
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
      if (typeof window !== 'undefined' && window.innerWidth < 768) return;
      if (e.clientY <= 20 && !hasTriggeredExitIntent && !isOpen) {
        setHasTriggeredExitIntent(true);
        openModal({
          course_name: 'MBA in Healthcare Management',
          course_degree: 'Master of Business Administration',
          university: '20+ Partner Universities',
          university_code: 'MULTI-UNIV',
          form_trigger: 'healthcare_mba_exit_intent',
          page_url: window.location.href
        });
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [hasTriggeredExitIntent, isOpen, openModal]);

  const handleOpenLeadModal = (trigger: string, universityName?: string) => {
    openModal({
      course_name: 'MBA in Healthcare Management',
      course_degree: 'Master of Business Administration',
      university: universityName || '20+ Partner Universities',
      university_code: 'MULTI-UNIV',
      form_trigger: trigger,
      page_url: window.location.href
    });
  };

  const whatsappUrl = getWhatsAppURL('/mba/healthcare-management');

  return (
    <div className="bg-[#F6FBF9] min-h-screen text-[#333333] relative pb-20 md:pb-8">
      <MarketingHero 
        onOpenLeadModal={handleOpenLeadModal}
        title="Online MBA in Healthcare Management for"
        highlightText="Leadership Roles in India's Fast-Growing Healthcare Sector"
        subtitle="Build expertise in hospital administration, healthcare operations, health policy and patient services management with an industry-focused Online MBA for the healthcare economy."
        specs={["2 Years", "100% Online", "UGC-Entitled", "Placement Assistance", "EMI Available*"]}
        highlightsTitle="Key Programme Highlights"
        highlightsSubtitle="Everything you need to build expertise in healthcare leadership, hospital operations, and digital health." defaultSpecialization="MBA in Healthcare Management" formTitle="Get Programme & Fee Details" formSubtitle="Compare 20+ universities offering Online MBA in Healthcare Management."
        highlights={[
          {
            title: "2-year UGC-entitled Online MBA",
            desc: "2-year UGC-entitled Online MBA with a dedicated Healthcare Management specialization track"
          },
          {
            title: "Comprehensive Curriculum",
            desc: "Curriculum covering hospital operations, healthcare policy, health informatics and quality management"
          },
          {
            title: "Live Classes + Recordings",
            desc: "Live interactive classes with recorded sessions for flexible learning"
          },
          {
            title: "Real-World Case Studies",
            desc: "Case studies drawn from real hospital administration and healthcare business scenarios"
          },
          {
            title: "Capstone Project",
            desc: "Capstone project based on a real or simulated healthcare management problem"
          },
          {
            title: "Placement Assistance",
            desc: "Dedicated placement assistance for hospital, pharma and health-tech roles"
          },
          {
            title: "Flexible EMI Options",
            desc: "Flexible EMI options across all partner universities"
          },
          {
            title: "20+ UGC Universities",
            desc: "Choice of 20+ UGC-entitled universities including Manipal University Jaipur, Amity University Online and Arka Jain University"
          }
        ]}
        whyChooseTitle="Why Choose an Online MBA in Healthcare Management?"
        whyChooseSubtitle="The healthcare sector is one of the fastest-growing industries, requiring specialized management professionals."
        whyChoose={[
          {
            title: "Combine Business Skill With Healthcare Knowledge",
            desc: "Learn hospital operations, health policy and patient services management alongside core MBA business subjects."
          },
          {
            title: "Enter a Recession-Resilient, High-Growth Sector",
            desc: "India's healthcare industry is expanding rapidly, creating consistent demand for skilled non-clinical management professionals."
          },
          {
            title: "Open Doors Beyond Hospitals",
            desc: "Prepare for roles across hospital chains, health insurance, pharmaceutical companies, health-tech startups and public health organisations."
          },
          {
            title: "Build Operational and Quality Management Skills",
            desc: "Learn healthcare quality frameworks, patient experience management and operational efficiency practices used by leading hospital groups."
          },
          {
            title: "Suitable for Clinical and Non-Clinical Backgrounds",
            desc: "Doctors, nurses, paramedics and non-medical graduates alike can pursue this specialization to move into administrative and strategic roles."
          }
        ]}
      />
      
      <MarketingCurriculumSection 
        onDownloadCurriculum={handleOpenLeadModal}
        careerTitle="Career Opportunities: What Can You Do After an Online MBA in Healthcare Management?"
        careerSubtitle="Graduates can access high-impact leadership paths across hospitals, health-tech, pharma, and consulting."
        careerRoles={[
          { path: "Hospital Administration", role: "Hospital Administrator", salary: "Rs. 5 - 12 LPA" },
          { path: "Healthcare Operations", role: "Healthcare Operations Manager", salary: "Rs. 7 - 15 LPA" },
          { path: "Clinic & Centre Management", role: "Clinic / Centre Manager", salary: "Rs. 5 - 10 LPA" },
          { path: "Health Insurance", role: "Health Insurance / Claims Manager", salary: "Rs. 6 - 12 LPA" },
          { path: "Healthcare Consulting", role: "Healthcare Consultant", salary: "Rs. 8 - 16 LPA" },
          { path: "Pharma & Health-Tech", role: "Healthcare Project Manager", salary: "Rs. 7 - 14 LPA" },
          { path: "Quality & Compliance", role: "Healthcare Quality Manager", salary: "Rs. 6 - 13 LPA" },
          { path: "Leadership", role: "Regional Operations Head / Healthcare Director (with experience)", salary: "Rs. 15 - 25 LPA" }
        ]}
        salaryDisclaimer="* Salary ranges are indicative, compiled from published industry sources on healthcare management compensation in India, and vary by organisation type (hospital, insurer, pharma, consulting), city and experience."
        curriculumTitle="Comprehensive Semester-Wise Curriculum"
        curriculumSubtitle="Semester-wise structure designed by industry experts (indicative; may vary slightly by university)."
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
              "Introduction to Healthcare Systems"
            ]
          },
          {
            sem: 2,
            title: "Semester 2",
            subjects: [
              "Financial Management",
              "Marketing Management",
              "Human Resource Management",
              "Business Research Methods",
              "Hospital Operations Management",
              "Healthcare Policy & Regulation"
            ]
          },
          {
            sem: 3,
            title: "Semester 3 (Specialization)",
            isSpecialization: true,
            subjects: [
              "Health Informatics & Technology",
              "Quality Management in Healthcare",
              "Patient Experience & Services Management",
              "Healthcare Marketing",
              "Pharmaceutical & Health-Tech Management",
              "Strategic Management"
            ]
          },
          {
            sem: 4,
            title: "Semester 4 (Specialization)",
            isSpecialization: true,
            subjects: [
              "Hospital Planning & Infrastructure",
              "Healthcare Financial Management",
              "Health Insurance & Public Health Systems",
              "Healthcare Capstone Project",
              "Elective",
              "Elective"
            ]
          }
        ]}
        downloadTitle="Download Curriculum by University"
        downloadSubtitle="Compare the Online MBA in Healthcare Management across our partner universities and download the detailed, semester-wise curriculum PDF for each. Every card below is a self-contained lead-capture unit for the page."
        universities={[
          {
            name: "Manipal University Jaipur",
            logo: "/images/muj_jaipur_logo.svg",
            fallbackLogo: "/images/muj_jaipur_logo.svg",
            image: "/images/manipal-campus.png",
            accreditation: "Specialization: MBA in Healthcare Management",
            duration: "24 Months",
            emi: getUniversityEmi("Manipal University Jaipur"),
            batch: getNextUpcomingMonday(),
            pdfSize: "2.8 MB"
          },
          {
            name: "Amity University Online",
            logo: "/images/amity-online-logo.jpg",
            fallbackLogo: "/images/amity-university-logo.svg",
            image: "/images/amity-campus.webp",
            accreditation: "Specialization: MBA in Healthcare Management",
            duration: "24 Months",
            emi: getUniversityEmi("Amity University Online"),
            batch: getNextUpcomingMonday(),
            pdfSize: "3.2 MB"
          },
          {
            name: "Arka Jain University",
            logo: "/images/arkajain-logo.jpg",
            fallbackLogo: "/images/arka-jain-logo.png",
            image: "/images/arkajain-campus.webp",
            accreditation: "Specialization: MBA in Healthcare Management",
            duration: "24 Months",
            emi: getUniversityEmi("Arka Jain University"),
            batch: getNextUpcomingMonday(),
            pdfSize: "2.4 MB"
          },
          {
            name: "LPU Online",
            logo: "/images/lovely-logo.png",
            fallbackLogo: "/images/lpu-logo.svg",
            image: "/images/lovely-campus.webp",
            accreditation: "Specialization: MBA in Healthcare Management",
            duration: "24 Months",
            emi: getUniversityEmi("LPU Online"),
            batch: getNextUpcomingMonday(),
            pdfSize: "2.6 MB"
          },
          {
            name: "Sikkim Manipal University",
            logo: "/images/smu-logo.png",
            fallbackLogo: "/images/smu_logo.svg",
            image: "/images/smu-campus.jpg",
            accreditation: "Specialization: MBA in Healthcare Management",
            duration: "24 Months",
            emi: getUniversityEmi("Sikkim Manipal University"),
            batch: getNextUpcomingMonday(),
            pdfSize: "3.1 MB"
          }
        ]}
      />
      
      <MarketingFacultyTestimonials 
        whoShouldChooseItems={[
          "Doctors, nurses, pharmacists and paramedics moving into administrative or leadership roles",
          "Science, commerce or life-sciences graduates interested in the business side of healthcare",
          "Working professionals in hospital or healthcare operations seeking career progression",
          "Professionals from pharma, insurance or health-tech backgrounds seeking a management qualification",
          "Aspiring Hospital Administrators, Healthcare Operations Managers and Healthcare Consultants"
        ]}
        learningExperienceItems={[
          "Live interactive classes conducted by industry-experienced faculty",
          "Recorded sessions available for revision, anytime and anywhere",
          "Real-world case studies and a specialization-focused capstone project",
          "Access to a Learning Management System (LMS) with study material, assignments and assessments",
          "Mentorship and doubt-resolution support throughout the programme",
          "Peer learning through discussion forums and group projects"
        ]}
        facultyTitle="Learn From Faculty Who Bring the MBA in Healthcare Management Industry Into the Classroom"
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
            title: "Recruiter Networks",
            desc: "Access to recruiter and employer networks maintained by partner universities"
          },
          {
            title: "Career Mentorship",
            desc: "Career guidance sessions to help you choose the right specialization and career path"
          }
        ]}
        hiringCompanies={[
          "Apollo Hospitals", "Fortis Healthcare", "Max Healthcare", "Medanta", "Manipal Hospitals", "Cipla", "Practo", "Star Health Insurance"
        ]}
        hiringTitle="Top Hiring Companies for Healthcare Roles"
        hiringSubtitle="Organisations actively hiring for healthcare management roles in India include:"
        hiringDisclaimer="* This is an illustrative list of companies known to hire for this specialization in India, based on published industry sources. It is not a confirmed placement partner list; verify current recruiter tie-ups with each partner university's placement cell before publishing as a claim."
      />

      <MarketingComparisonFaq 
        admissionEligibility={{
          title: "Bachelor's Degree in Any Discipline",
          description: "A bachelor's degree in any discipline from a recognised university, typically with a minimum of 50% aggregate marks (may vary slightly by university)."
        }}
        feeHighlights={[
          {
            title: 'University-Specific Fee Structure',
            tag: 'Get an Exact Quote',
            description: 'Total programme fee varies by university; get an exact quote based on your chosen university and specialization.',
            icon: FileText
          },
          {
            title: 'Minimal Token Booking',
            tag: 'Low Application Fee',
            description: 'Low application fee to begin the admission process.',
            icon: ShieldCheck
          },
          {
            title: 'No-Cost Monthly EMI',
            tag: 'Select Universities',
            description: 'No-cost EMI and instalment options available on select universities.',
            icon: CreditCard
          },
          {
            title: 'Merit & Special Scholarships',
            tag: 'University-Specific',
            description: 'Scholarships available for meritorious candidates and working professionals (university-specific). [CLIENT TO PROVIDE: current fee slabs and scholarship percentages]',
            icon: Sparkles
          }
        ]}
        admissionSteps={[
          {
            step: 'Step 1',
            title: 'Choose your university',
            subtitle: '',
            description: 'Compare and select your preferred university.',
            icon: Building2,
            badge: 'Step 1'
          },
          {
            step: 'Step 2',
            title: 'Select MBA in Healthcare Management as your specialization',
            subtitle: '',
            description: 'Lock in your specialization choice during the application.',
            icon: GraduationCap,
            badge: 'Step 2'
          },
          {
            step: 'Step 3',
            title: 'Submit the application form with required details',
            subtitle: '',
            description: 'Fill out the standardized admission form online.',
            icon: FileText,
            badge: 'Step 3'
          },
          {
            step: 'Step 4',
            title: 'Upload required documents',
            subtitle: '(mark sheets, ID proof, photograph)',
            description: 'Upload digital copies for university verification.',
            icon: UploadCloud,
            badge: 'Step 4'
          },
          {
            step: 'Step 5',
            title: 'Pay fees and confirm admission',
            subtitle: '',
            description: 'Complete the fee payment to secure your seat.',
            icon: CreditCard,
            badge: 'Step 5'
          }
        ]}
        comparisonTitle="MBA in Healthcare Management vs MHA (Master of Hospital Administration)"
        comparisonSubtitle="Detailed comparison between the healthcare management specialization and MHA"
        comparisonColumns={{
          col1: "Factor",
          col2: "This Specialization",
          col3: "Alternative"
        }}
        comparisonRows={[
          { factor: "Scope", thisSpec: "Broader management degree with a healthcare-focused specialization", alt: "MHA: entirely healthcare-focused, narrower general management exposure" },
          { factor: "Career Flexibility", thisSpec: "Applicable to healthcare and general management roles", alt: "Primarily healthcare-sector roles" },
          { factor: "Best Suited For", thisSpec: "Those who want healthcare depth with cross-industry flexibility", alt: "Those committed exclusively to a healthcare administration career" }
        ]}
        faqsData={[
          { q: "Is an Online MBA in Healthcare Management valid for hospital jobs in India?", a: "Yes. UGC-entitled Online MBA degrees from approved universities are recognised by hospitals, healthcare chains and government health organisations." },
          { q: "Do I need a medical background to pursue this MBA?", a: "No. The programme welcomes graduates from science, commerce, arts and engineering backgrounds, as well as doctors, nurses and paramedics." },
          { q: "Is this the same as an MHA (Master of Hospital Administration)?", a: "No. MBA Healthcare Management is a general management degree with a healthcare specialization, offering broader applicability, while MHA is entirely healthcare-focused." },
          { q: "What career roles can I expect after this MBA?", a: "Common roles include Hospital Administrator, Healthcare Operations Manager, Healthcare Consultant, Health Insurance Manager and Healthcare Quality Manager." },
          { q: "Does the programme include a hospital or healthcare project?", a: "Yes. The specialization includes a capstone project based on a real or simulated healthcare management scenario." },
          { q: "Can working healthcare professionals pursue this online?", a: "Yes. Live evening/weekend classes and recorded sessions make it suitable for working doctors, nurses and healthcare administrators." },
          { q: "What is the eligibility criteria?", a: "A bachelor's degree in any discipline from a recognised university, typically with a minimum of 50% aggregate marks (varies by university)." },
          { q: "Is EMI available for the programme fee?", a: "Yes. Most partner universities offer EMI and instalment options, along with scholarships for eligible candidates." },
          { q: "How long does the programme take?", a: "The standard duration is 2 years (4 semesters), on par with a regular MBA." },
          { q: "Which universities offer this specialization through Marvell Education?", a: "You can compare and choose from Manipal University Jaipur, Amity University Online, Arka Jain University, Lovely Professional University (LPU), Sikkim Manipal University and 20+ more UGC-entitled universities." }
        ]}
        ctaTitle="Get Complete MBA in Healthcare Management Programme Information" defaultSpecialization="MBA in Healthcare Management"
      />
      
      {/* Mobile Sticky CTA Footer */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-2.5 z-40 flex items-center gap-2 shadow-[0_-4px_16px_rgba(0,0,0,0.08)]">
        <button
          onClick={() => handleOpenLeadModal('mobile_sticky_get_details')}
          className="flex-1 bg-[#0F766E] hover:bg-[#115E59] text-white py-2.5 px-2 rounded-lg font-bold text-xs flex items-center justify-center gap-1 shadow-sm"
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
          <MessageSquare size={14} /> WhatsApp
        </a>
        <a
          href="tel:+919986893013"
          className="bg-gray-800 text-white py-2.5 px-3 rounded-lg font-bold text-xs text-center flex items-center justify-center gap-1 shadow-sm"
        >
          <Phone size={14} /> Call
        </a>
      </div>
    </div>
  );
}
