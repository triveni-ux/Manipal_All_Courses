import { Course } from './courses';
import { IMAGES } from './images';

export type UniversitySlug =
  | 'manipal-university-jaipur-muj'
  | 'sikkim-manipal-university-smu'
  | 'amity-university-online'
  | 'lpu-online'
  | 'gla-university-online'
  | 'arka-jain-university';

export interface UniversityHighlight {
  title: string;
  description: string;
}

export interface UniversityFeeItem {
  program: string;
  duration: string;
  feeSummary: string;
  emiInfo: string;
}

export interface UniversityEligibilityItem {
  program: string;
  criteria: string;
}

export interface UniversityFaq {
  question: string;
  answer: string;
}

export interface UniversityPortalPillar {
  number: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface UniversityPortalExperience {
  portalName: string;
  portalHeadline: string;
  portalDescription: string;
  evaluationModel: string;
  intakeCycles: string;
  learningMode: string;
  careerPartnersStat: string;
  pillars: UniversityPortalPillar[];
}

export interface UniversityProfile {
  slug: UniversitySlug;
  name: string;
  shortName: string;
  code: 'MUJ' | 'SMU' | 'AMITY' | 'LPU' | 'GLA' | 'AJU';
  location: string;
  logo: string;
  campusImage: string;
  theme: string;
  accentBadgeClass: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;
  canonicalUrl: string;
  officialUrl: string;
  features: string[];
  quickStats: { label: string; value: string }[];
  highlights: UniversityHighlight[];
  portalExperience: UniversityPortalExperience;
  eligibilityList: UniversityEligibilityItem[];
  feeOverview: UniversityFeeItem[];
  documentsRequired: string[];
  admissionSteps: { step: string; title: string; description: string }[];
  placementSummary: string;
  placementHighlights: string[];
  faqs: UniversityFaq[];
  courses?: Course[];
}

export const UNIVERSITY_ALIAS_MAP: Record<string, UniversitySlug> = {
  'manipal-university-jaipur-muj': 'manipal-university-jaipur-muj',
  'manipal-university-jaipur': 'manipal-university-jaipur-muj',
  'muj': 'manipal-university-jaipur-muj',
  'sikkim-manipal-university-smu': 'sikkim-manipal-university-smu',
  'sikkim-manipal-university': 'sikkim-manipal-university-smu',
  'smu': 'sikkim-manipal-university-smu',
  'amity-university-online': 'amity-university-online',
  'amity-online': 'amity-university-online',
  'amity-university': 'amity-university-online',
  'amity': 'amity-university-online',
  'lpu-online': 'lpu-online',
  'lovely-professional-university': 'lpu-online',
  'lpu': 'lpu-online',
  'gla-university-online': 'gla-university-online',
  'gla-online': 'gla-university-online',
  'gla-university': 'gla-university-online',
  'gla': 'gla-university-online',
  'arka-jain-university': 'arka-jain-university',
  'arka-jain': 'arka-jain-university',
  'aju': 'arka-jain-university',
};

export const UNIVERSITY_PROFILES: Record<UniversitySlug, UniversityProfile> = {
  'manipal-university-jaipur-muj': {
    slug: 'manipal-university-jaipur-muj',
    name: 'Manipal University Jaipur',
    shortName: 'MUJ',
    code: 'MUJ',
    location: 'Jaipur, Rajasthan',
    logo: IMAGES.mujLogo,
    campusImage: IMAGES.mujBuilding,
    theme: 'from-[#0F766E] to-[#115E59]',
    accentBadgeClass: 'bg-[#0F766E] text-white',
    description:
      'Manipal University Jaipur (MUJ) offers world-class, UGC-entitled online degree programs designed to empower working professionals and students. With NAAC A+ accreditation and modern digital learning infrastructure, MUJ brings academic excellence to your fingertips.',
    seoTitle: 'Manipal University Jaipur (MUJ) Online Degrees | Fees & Courses | Marvell Education',
    seoDescription:
      'Explore UGC-entitled online MBA, BBA, MCA, BCA, BCom, MCom & MA degrees from Manipal University Jaipur (NAAC A+). Check fees, eligibility & EMI options.',
    seoKeywords:
      'manipal university jaipur online, muj online degrees, muj online mba fees, muj online bca, muj online mca',
    canonicalUrl: 'https://admissions.marvelleducation.com/university/manipal-university-jaipur-muj',
    officialUrl: 'https://www.onlinemanipal.com',
    features: ['NAAC A+ Accredited', 'UGC Entitled', 'Est. 1999', 'Jaipur, Rajasthan'],
    quickStats: [
      { label: 'Accreditation', value: 'NAAC A+' },
      { label: 'Recognition', value: 'UGC-Entitled & AICTE' },
      { label: 'Programs Listed', value: '9 Online Degrees' },
      { label: 'Exam Format', value: 'Online Proctored' },
    ],
    highlights: [
      {
        title: 'NAAC A+ & UGC-Entitled',
        description:
          'Recognised online degrees holding equivalence with conventional campus qualifications for corporate roles and higher study.',
      },
      {
        title: 'Broad UG & PG Portfolio',
        description:
          'Offers Online MBA, BBA, MCA, BCA, B.Com, M.Com, MA Economics, and MA in Journalism & Mass Communication.',
      },
      {
        title: 'Live & Self-Paced LMS',
        description:
          'Interactive weekend faculty lectures, e-libraries, and recorded content accessible anytime across devices.',
      },
      {
        title: 'Coursera & Career Services',
        description:
          'Industry-aligned skill certifications, resume workshops, and placement support for graduates and professionals.',
      },
    ],
    portalExperience: {
      portalName: 'Online Manipal · MUJ Learning Portal',
      portalHeadline: 'How Learning Works at Manipal University Jaipur Online',
      portalDescription:
        'Modeled directly on the Online Manipal digital campus: flexible weekend live faculty interaction paired with low-bandwidth mobile LMS access, Coursera skill tracks, and remote proctored exams.',
      evaluationModel: '70% Online Proctored TEE · 30% Continuous Internal Assessment',
      intakeCycles: 'January & July Admission Cycles',
      learningMode: 'Live Weekend Lectures + Recorded LMS & e-Books',
      careerPartnersStat: '500+ Recruiters & Virtual Placement Drives',
      pillars: [
        {
          number: '01',
          title: 'Interactive Digital LMS',
          subtitle: 'Live & Self-Paced Modules',
          description: 'Attend weekend live lectures, stream recorded replays anytime, and read downloadable e-books optimized even for low-bandwidth connections.',
        },
        {
          number: '02',
          title: '10,000+ Coursera Access',
          subtitle: 'Included Global Certifications',
          description: 'Complimentary Coursera subscription lets MUJ learners earn industry certificates in analytics, cloud, leadership, and AI alongside semester credits.',
        },
        {
          number: '03',
          title: 'Remote Proctored Assessments',
          subtitle: 'Flexible Exam Slots',
          description: 'Attempt term-end examinations safely from home using secure online proctoring and self-booked exam windows.',
        },
        {
          number: '04',
          title: 'EKAM & Campus Immersion',
          subtitle: '1,50,000+ Alumni Network',
          description: 'Connect with peers at optional campus immersion events and receive guidance from dedicated MUJ academic mentors.',
        },
      ],
    },
    eligibilityList: [
      {
        program: 'PG Programmes (MBA, MCA, M.Com, MA)',
        criteria: "Recognised Bachelor's degree (min. 50% aggregate for MBA/MCA; Mathematics background required/preferred for MCA).",
      },
      {
        program: 'UG Programmes (BBA, BCA, B.Com)',
        criteria: '10+2 or equivalent qualification from a recognised central or state board.',
      },
    ],
    feeOverview: [
      { program: 'Online MBA', duration: '24 Months', feeSummary: '₹1,80,000 Total (₹45,000/sem)', emiInfo: 'EMI from ₹2,500/month' },
      { program: 'Online MCA', duration: '24 Months', feeSummary: '₹1,58,000 Total', emiInfo: 'No-cost EMI from ₹5,925/month' },
      { program: 'Online BBA / BCA', duration: '36 Months', feeSummary: '₹1,39,500 Total (₹23,250/sem)', emiInfo: 'EMI from ₹3,750/month' },
      { program: 'Online B.Com / M.Com / MA', duration: '24–36 Months', feeSummary: '₹80,000 – ₹1,08,000 Total', emiInfo: 'Easy monthly EMI options' },
    ],
    documentsRequired: [
      'Class 10th & 12th Marksheets and Certificates',
      'Graduation Marksheets & Degree Certificate (for PG applicants)',
      'Government-issued Photo ID (Aadhaar / PAN / Passport)',
      'Recent Passport-Size Photograph & DEB-ID',
    ],
    admissionSteps: [
      { step: '01', title: 'Counselling & Selection', description: 'Shortlist the right MUJ degree and specialization with an academic advisor.' },
      { step: '02', title: 'Online Application', description: 'Submit personal, educational, and contact details on the admission portal.' },
      { step: '03', title: 'Document Upload', description: 'Upload scanned marksheets, photo ID proof, and UGC DEB-ID.' },
      { step: '04', title: 'Verification', description: 'Admissions team reviews eligibility and academic credentials.' },
      { step: '05', title: 'Fee Payment & LMS Access', description: 'Pay semester fees or set up EMI to receive student enrolment and LMS login.' },
    ],
    placementSummary:
      'Manipal University Jaipur provides career readiness modules, mock interviews, resume clinics, and placement assistance connecting students with leading corporate recruiters.',
    placementHighlights: [
      'Dedicated career services & resume building',
      'Virtual placement drives & hiring partner network',
      'Industry mentorship & capstone project guidance',
    ],
    faqs: [
      {
        question: 'Are Manipal University Jaipur online degrees valid for jobs and higher studies?',
        answer:
          'Yes. MUJ online degree programmes are UGC-entitled and the university holds NAAC A+ accreditation, giving them parity with regular degrees.',
      },
      {
        question: 'Does MUJ offer EMI or semester-wise payment?',
        answer:
          'Yes, students can pay semester by semester or opt for flexible monthly EMI plans across UG and PG programmes.',
      },
      {
        question: 'How are MUJ online examinations conducted?',
        answer:
          'Examinations are conducted in a secure, online proctored format that learners can take remotely.',
      },
    ],
  },

  'sikkim-manipal-university-smu': {
    slug: 'sikkim-manipal-university-smu',
    name: 'Sikkim Manipal University',
    shortName: 'SMU',
    code: 'SMU',
    location: 'Gangtok, Sikkim',
    logo: IMAGES.smuLogo,
    campusImage: 'https://www.smu.edu.in/img/gallery/gallery-1.JPG',
    theme: 'from-[#0B1B19] to-[#134E4A]',
    accentBadgeClass: 'bg-[#0B1B19] text-white',
    description:
      'Sikkim Manipal University (SMU) is a pioneer in online education, offering affordable, NAAC A+ accredited and UGC-entitled degree programs that bridge the gap between academia and the modern corporate world.',
    seoTitle: 'Sikkim Manipal University (SMU) Online Degrees | Fees & Courses | Marvell Education',
    seoDescription:
      'Explore affordable UGC-entitled online MBA, MCA, BCom, MCom, BA & MA degrees from Sikkim Manipal University (NAAC A+). Check fees, eligibility & admission details.',
    seoKeywords:
      'sikkim manipal university online, smu online mba, smu online mca, smu online ba, smu online bcom',
    canonicalUrl: 'https://admissions.marvelleducation.com/university/sikkim-manipal-university-smu',
    officialUrl: 'https://www.onlinemanipal.com',
    features: ['NAAC A+ Accredited', 'UGC Entitled', 'Pioneer in Online Education', 'Gangtok, Sikkim'],
    quickStats: [
      { label: 'Accreditation', value: 'NAAC A+' },
      { label: 'Recognition', value: 'UGC-Entitled' },
      { label: 'Programs Listed', value: '7 Online Degrees' },
      { label: 'Fee Advantage', value: 'High Affordability' },
    ],
    highlights: [
      {
        title: 'Pioneer in Distance & Online Learning',
        description:
          'Decades of academic experience delivering accessible higher education across India with NAAC A+ quality standards.',
      },
      {
        title: 'Dual-Specialization MBA & Arts Suite',
        description:
          'Offers dual-specialization Online MBA alongside MCA, B.Com, M.Com, BA, MA English, MA Sociology, and MA Political Science.',
      },
      {
        title: 'Budget-Friendly Fee Structure',
        description:
          'Designed to keep accredited postgraduate and undergraduate degrees affordable with easy EMI and semester payments.',
      },
      {
        title: '100% Online Learning & Assessment',
        description:
          'Flexible digital classes, downloadable e-content, and remote online proctored semester exams.',
      },
    ],
    portalExperience: {
      portalName: 'Online Manipal · SMU Digital Campus',
      portalHeadline: 'The Sikkim Manipal Online Learning Experience',
      portalDescription:
        'Built on three decades of pioneering distance and online pedagogy since 1995—delivering budget-friendly, UGC-entitled degrees through an AI-enabled LMS and dedicated placement cell.',
      evaluationModel: '70% Term-End Online Exam · 30% Internal Assignments',
      intakeCycles: 'January & July Admission Cycles',
      learningMode: '15–20 Hrs/Week · Live Weekend + Recorded Lectures',
      careerPartnersStat: 'Manipal Alumni Network & Placement Cell',
      pillars: [
        {
          number: '01',
          title: 'Pioneer Legacy Since 1995',
          subtitle: 'UGC-Entitled & NAAC A+',
          description: 'One of India’s earliest universities in flexible higher education, awarding degrees with full parity to regular on-campus programs.',
        },
        {
          number: '02',
          title: 'Dual-Specialization Edge',
          subtitle: 'Two MBA Tracks, One Fee',
          description: 'Choose two complementary management specializations in your final semesters without paying extra tuition fees.',
        },
        {
          number: '03',
          title: 'AI-Enabled Mobile LMS',
          subtitle: '24x7 Digital Library & Forums',
          description: 'Access recorded sessions, e-content, practice quizzes, and faculty doubt-clearing discussion boards across phone and laptop.',
        },
        {
          number: '04',
          title: 'Interview & Resume Readiness',
          subtitle: 'Career Orientation Cell',
          description: 'Dedicated employability skill workshops, resume critiques, and corporate placement assistance for graduates.',
        },
      ],
    },
    eligibilityList: [
      {
        program: 'PG Programmes (MBA, MCA, M.Com, MA)',
        criteria: "Recognised Bachelor's degree (45%+ aggregate for MBA; BCA/B.Sc IT or Mathematics at 10+2 for MCA).",
      },
      {
        program: 'UG Programmes (B.Com, BA, BBA)',
        criteria: '10+2 or equivalent from a recognised educational board in any stream.',
      },
    ],
    feeOverview: [
      { program: 'Online MBA (Dual Specialization)', duration: '24 Months', feeSummary: '₹1,20,000 Total (₹30,000/sem)', emiInfo: 'Easy monthly EMI options' },
      { program: 'Online MCA', duration: '24 Months', feeSummary: '₹1,10,000 Total (₹27,500/sem)', emiInfo: 'No-cost EMI from ₹4,083/month' },
      { program: 'Online B.Com / BA', duration: '36 Months', feeSummary: '₹75,000 Total', emiInfo: 'EMI from ₹2,083/month' },
      { program: 'Online M.Com / MA Programmes', duration: '24 Months', feeSummary: '₹75,000 Total', emiInfo: 'EMI from ₹3,125/month' },
    ],
    documentsRequired: [
      'Class 10th & 12th Marksheets and Passing Certificates',
      'Graduation Degree & Semester Marksheets (for PG courses)',
      'Valid Government ID Proof (Aadhaar / PAN / Passport)',
      'Passport-Size Photo & UGC DEB-ID',
    ],
    admissionSteps: [
      { step: '01', title: 'Programme Guidance', description: 'Compare SMU degrees and select your preferred track with our counsellor.' },
      { step: '02', title: 'Online Form', description: 'Complete the digital application with academic and personal information.' },
      { step: '03', title: 'Upload Documents', description: 'Submit academic transcripts, ID proof, and DEB-ID online.' },
      { step: '04', title: 'Eligibility Check', description: 'University admissions desk verifies your submitted documents.' },
      { step: '05', title: 'Enrolment Confirmation', description: 'Pay semester fee or EMI plan and begin classes on the LMS.' },
    ],
    placementSummary:
      'SMU supports students with placement assistance, interview preparation, employability skill sessions, and alumni networking opportunities.',
    placementHighlights: [
      'Resume & interview coaching workshops',
      'Employability & soft-skills training modules',
      'Career placement assistance across corporate sectors',
    ],
    faqs: [
      {
        question: 'Is Sikkim Manipal University accredited and UGC-entitled?',
        answer:
          'Yes, SMU holds NAAC A+ accreditation and offers UGC-entitled online degree programmes valid for private jobs, government exams, and higher studies.',
      },
      {
        question: 'Are dual specializations included in the SMU Online MBA?',
        answer:
          'Yes, SMU offers dual specializations in its Online MBA without extra specialization fees.',
      },
      {
        question: 'Can working professionals manage SMU online classes?',
        answer:
          'Yes. Live weekend classes paired with 24x7 recorded lectures allow working professionals to study at their own pace.',
      },
    ],
  },

  'amity-university-online': {
    slug: 'amity-university-online',
    name: 'Amity University Online',
    shortName: 'Amity Online',
    code: 'AMITY',
    location: 'Noida, Uttar Pradesh',
    logo: IMAGES.amityOnlineLogo,
    campusImage: IMAGES.amityBuilding,
    theme: 'from-[#0B2E2A] to-[#114B44]',
    accentBadgeClass: 'bg-[#0B2E2A] text-white',
    description:
      'Amity University Online is one of India’s premier private online education providers, holding NAAC A+ accreditation alongside international WASC (USA) and QAA (UK) recognition, WES evaluation, and QS Asia-Pacific Top 10 Online MBA ranking.',
    seoTitle: 'Amity University Online | Online MBA & BCA Courses, Fees & Eligibility | Marvell Education',
    seoDescription:
      'Explore UGC-DEB entitled Online MBA & BCA programs from Amity University Online (NAAC A+, WASC & QAA accredited). Check fees, 24-month zero-cost EMI, eligibility & admission process.',
    seoKeywords:
      'amity university online, amity online courses, amity online mba, amity online bca, amity online fees, amity university online eligibility',
    canonicalUrl: 'https://admissions.marvelleducation.com/university/amity-university-online',
    officialUrl: 'https://www.amityonline.com',
    features: ['NAAC A+ Accredited', 'UGC-DEB Entitled', 'WASC & QAA Accredited', 'WES Recognised', 'Noida, Uttar Pradesh'],
    quickStats: [
      { label: 'Accreditation', value: 'NAAC A+ | WASC | QAA' },
      { label: 'Global Ranking', value: 'QS Top 10 Asia-Pacific' },
      { label: 'Learner Network', value: '250,000+ Students' },
      { label: 'Hiring Partners', value: '450+ Recruiters' },
    ],
    highlights: [
      {
        title: 'International Accreditation & WES Parity',
        description:
          'Holds WASC (USA) and QAA (UK) accreditations plus WES recognition, supporting international careers and overseas education plans.',
      },
      {
        title: 'AI-Integrated Curriculum & Prof. Ami Mentor',
        description:
          'Features dedicated AI Tools & Applications coursework alongside Prof. Ami AI tutor for instant academic doubt resolution.',
      },
      {
        title: '14 MBA & 6 BCA Specializations',
        description:
          'Choose specialized tracks including Business Analytics, Data Science, International Finance (ACCA), Fintech & AI, Cloud & Security, and Software Engineering.',
      },
      {
        title: '24-Month Zero-Cost EMI Options',
        description:
          'Flexible monthly EMI financing and semester-wise payment options alongside scholarship pathways.',
      },
    ],
    portalExperience: {
      portalName: 'Amity Online · AI-Integrated LMS & Career Hub',
      portalHeadline: 'Inside the Amity University Online Learning Ecosystem',
      portalDescription:
        'Recognised by WASC (USA), QAA (UK), and QS Asia-Pacific Top 10 rankings—combining 24/7 Prof. AMI AI mentoring with structured Prepare · Assess · Place career services.',
      evaluationModel: 'Continuous Quizzes & Case Projects · Proctored Semester Exams',
      intakeCycles: 'January & July Admission Cycles',
      learningMode: 'Live Masterclasses + Prof. AMI 24/7 AI Tutor',
      careerPartnersStat: '450+ Global & Indian Hiring Partners',
      pillars: [
        {
          number: '01',
          title: 'Prof. AMI Virtual AI Mentor',
          subtitle: '24/7 Concept & Doubt Support',
          description: 'GPT-powered AI academic tutor built inside the LMS answers subject questions, summarizes modules, and guides exam revision round the clock.',
        },
        {
          number: '02',
          title: 'Prepare · Assess · Place',
          subtitle: '3-Stage Career Framework',
          description: 'Includes an AI Resume Builder, psychometric skill assessments, video resume coaching, and curated interviews with 450+ recruiters.',
        },
        {
          number: '03',
          title: 'WASC, QAA & WES Benchmarking',
          subtitle: 'Global Academic Mobility',
          description: 'Meets US regional (WASC) and UK (QAA) higher-education quality standards alongside WES parity for international careers.',
        },
        {
          number: '04',
          title: 'Hybrid Noida Campus & BeSocial',
          subtitle: '250,000+ Learner Community',
          description: 'Join virtual peer study circles, faculty masterclasses, and optional campus immersion events across Amity cohorts.',
        },
      ],
    },
    eligibilityList: [
      {
        program: 'Amity Online MBA (2 Years / 4 Semesters)',
        criteria:
          "Bachelor's degree in any discipline from a recognised university. Prior work experience is not mandatory; confirm minimum marks and scholarship rules with our counsellor.",
      },
      {
        program: 'Amity Online BCA (3 Years / 6 Semesters)',
        criteria:
          '10+2 / Higher Secondary pass from a recognised board. Designed for fresh school graduates and aspiring tech professionals.',
      },
    ],
    feeOverview: [
      {
        program: 'Amity Online MBA (14 Specializations)',
        duration: '24 Months (4 Semesters)',
        feeSummary: 'Contact for current semester & scholarship slabs',
        emiInfo: '24-month zero-cost EMI from ~₹8,906/month',
      },
      {
        program: 'Amity Online BCA (6 Specializations)',
        duration: '36 Months (6 Semesters)',
        feeSummary: '₹1.50 Lakh – ₹2.25 Lakh Total (per Amity fee guide)',
        emiInfo: '24-month zero-cost EMI from ₹6,250/month (on ₹1.5L plan)',
      },
    ],
    documentsRequired: [
      'Class 10th & 12th Marksheets / Passing Certificates',
      'Graduation Marksheets & Provisional/Degree Certificate (for MBA)',
      'Government Photo ID Proof (Aadhaar / PAN / Passport)',
      'Recent Passport-Size Photograph & Signature + UGC DEB-ID',
    ],
    admissionSteps: [
      { step: '01', title: 'Compare & Shortlist', description: 'Compare specializations and EMI options with our free admission counsellor.' },
      { step: '02', title: 'Online Application', description: 'Fill out the digital Amity University Online application form.' },
      { step: '03', title: 'Document Submission', description: 'Upload scanned academic marksheets, ID proof, and UGC DEB-ID.' },
      { step: '04', title: 'University Review', description: 'Amity admissions team verifies your eligibility and submitted records.' },
      { step: '05', title: 'Fee & LMS Onboarding', description: 'Pay per semester or activate 0% EMI and receive LMS credentials.' },
    ],
    placementSummary:
      'Amity University Online connects learners with 450+ hiring partners through AI-powered job matching, curated internships, mock interviews, and industry-integrated certifications.',
    placementHighlights: [
      '450+ corporate hiring partners & placement drives (assistance, not a job guarantee)',
      'AI-powered job search & career services portal',
      'Curated internships, resume workshops & mock interviews',
    ],
    faqs: [
      {
        question: 'Is Amity University Online valid for jobs and overseas education?',
        answer:
          'Yes. Amity University Online is UGC-DEB entitled and NAAC A+ accredited, and also states WASC (USA), QAA (UK), and WES recognition.',
      },
      {
        question: 'What online degree programmes are available at Amity on Marvell Education?',
        answer:
          'You can explore and apply for the Amity University Online MBA (14 specializations) and Amity University Online BCA (6 specializations including Fintech & AI, Cloud & Security, and Data Engineering).',
      },
      {
        question: 'Are no-cost EMI plans available for Amity Online?',
        answer:
          'Yes, 24-month zero-cost EMI options (starting from ~₹8,906/mo for MBA and ₹6,250/mo for BCA) as well as per-semester payment schedules are available.',
      },
      {
        question: 'Does Amity Online require any entrance exam?',
        answer:
          'No entrance exam is required for direct enrolment; admission is based on qualifying academic eligibility.',
      },
    ],
    courses: [
      {
        id: 'mba-amity',
        slug: '/online-mba/amity-university-online-mba/',
        category: 'Management',
        degree: 'Master of Business Administration (Online MBA)',
        shortName: 'MBA',
        university: 'Amity University Online',
        universityCode: 'AMITY',
        duration: '24 months',
        fees: 'Contact for Fee Slabs',
        rating: 4.8,
        badge: 'Most Popular',
        emi: '8,906',
        eligibility: "Bachelor's degree from a recognised university (no prior work experience required)",
        summary:
          'QS Asia-Pacific Top 10 ranked, UGC-DEB entitled 2-year Online MBA with 14 specializations, WASC/QAA/WES recognition, and Prof. Ami AI mentor.',
        image: IMAGES.amityBuilding,
        specializations: [
          'Business Analytics',
          'Data Science',
          'Digital Marketing Management',
          'Entrepreneurship & Leadership',
          'Finance & Accounting',
          'Human Resource Management',
          'Information Technology Management',
          'International Business Management',
          'International Finance (ACCA)',
          'Marketing & Sales Management',
          'Production & Operations',
          'Hospital & Healthcare',
          'Construction Project Management',
          'General Management',
        ],
      },
      {
        id: 'bca-amity',
        slug: '/amity-university-online/online-bachelor-of-computer-applications/',
        category: 'Information Technology',
        degree: 'Bachelor of Computer Applications (Online BCA)',
        shortName: 'BCA',
        university: 'Amity University Online',
        universityCode: 'AMITY',
        duration: '36 months',
        fees: '1,50,000 - 2,25,000',
        rating: 4.7,
        badge: 'Trending',
        emi: '6,250',
        eligibility: '10+2 or equivalent from a recognised board',
        summary:
          '3-year UGC-entitled Online BCA offering 6 industry-focused tracks including Fintech & AI, Data Engineering, Software Engineering, Cloud & Security, and Data Science.',
        image: IMAGES.amityBuilding,
        specializations: [
          'Fintech and AI',
          'Data Engineering',
          'Software Engineering',
          'Data Analytics',
          'Cloud and Security',
          'Data Science',
        ],
      },
    ],
  },

  'lpu-online': {
    slug: 'lpu-online',
    name: 'Lovely Professional University (LPU Online)',
    shortName: 'LPU Online',
    code: 'LPU',
    location: 'Phagwara, Punjab',
    logo: IMAGES.lpuLogo,
    campusImage: IMAGES.lpuBuilding,
    theme: 'from-[#115E59] to-[#134E4A]',
    accentBadgeClass: 'bg-[#115E59] text-white',
    description:
      'LPU Online is the online education wing of Lovely Professional University, holding NAAC A++ accreditation (3.68 out of 4 score), UGC entitlement, and AICTE approval for its professional Online MBA & MCA programmes—combining weekend live classes with LinkedIn Learning access.',
    seoTitle: 'LPU Online | Lovely Professional University Courses, EMI & Eligibility | Marvell Education',
    seoDescription:
      'Explore NAAC A++ accredited (3.68/4), UGC-entitled & AICTE-approved Online MBA and BCA degrees from LPU Online. Check eligibility, zero-cost EMI, specializations & admission details.',
    seoKeywords:
      'lpu online, lovely professional university online, lpu online mba, lpu online bca, lpu online fees emi, lpu online eligibility',
    canonicalUrl: 'https://admissions.marvelleducation.com/university/lpu-online',
    officialUrl: 'https://www.lpu.in',
    features: ['NAAC A++ (3.68/4)', 'UGC-Entitled', 'AICTE Approved (MBA & MCA)', 'NIRF Top Ranked', 'Phagwara, Punjab'],
    quickStats: [
      { label: 'NAAC Grade', value: 'A++ (3.68 / 4.0)' },
      { label: 'Approvals', value: 'UGC-Entitled & AICTE' },
      { label: 'Weekly Study', value: '8–10 Hours / Week' },
      { label: 'Hiring Network', value: '500+ Partners' },
    ],
    highlights: [
      {
        title: 'Highest NAAC A++ Grade (3.68 / 4)',
        description:
          'Lovely Professional University holds a top NAAC A++ institutional grade alongside NIRF top-50 university recognition.',
      },
      {
        title: 'Single or Dual MBA Specializations',
        description:
          'Choose from 12 specializations in single or dual mode, tailoring your degree to Finance, Marketing, Analytics, HR, IT, or Operations.',
      },
      {
        title: 'Weekend Live Lectures + LinkedIn Learning',
        description:
          'Interactive live weekend sessions designed for 8–10 hrs/week commitment, plus complimentary access to 10,000+ LinkedIn Learning courses.',
      },
      {
        title: 'Zero-Cost EMI & Student Grant Options',
        description:
          'University-backed zero-cost monthly EMI plans and semester-wise payment flexibility with eligible student grants.',
      },
    ],
    portalExperience: {
      portalName: 'LPU e-Connect · Digital Learning Hub',
      portalHeadline: 'Inside the LPU Online e-Connect & PEP Ecosystem',
      portalDescription:
        'Powered by NAAC A++ (3.68 / 4.0) academic rigor—uniting live weekend faculty classes, the LPU e-Connect single-sign-on dashboard, LinkedIn Learning, and PEP career training.',
      evaluationModel: 'Continuous Assessments · Proctored End-Term Exams',
      intakeCycles: 'January & July Admission Cycles',
      learningMode: '8–10 Hrs/Week · Live Weekend + Recorded Lectures',
      careerPartnersStat: '500+ Corporate Recruiters & Placement Drives',
      pillars: [
        {
          number: '01',
          title: 'LPU e-Connect Student Portal',
          subtitle: 'Unified Academic Dashboard',
          description: 'Single-sign-on portal for live classes, recorded lectures, assignment uploads, fee receipts, date-sheets, and academic tracking.',
        },
        {
          number: '02',
          title: 'Professional Enhancement (PEP)',
          subtitle: 'Masterclasses & Placement Prep',
          description: 'Specialized career workshops, aptitude training, industry masterclasses, and mock interviews led by corporate experts.',
        },
        {
          number: '03',
          title: 'LinkedIn Learning Included',
          subtitle: '10,000+ Global Skill Courses',
          description: 'Complement single or dual specializations with industry-recognised certifications from LinkedIn Learning at no additional cost.',
        },
        {
          number: '04',
          title: 'NAAC A++ (3.68/4.0) Standards',
          subtitle: 'UGC-Entitled & AICTE Approved',
          description: 'NIRF top-ranked faculty teaching practical curricula designed specifically around working professionals and career switchers.',
        },
      ],
    },
    eligibilityList: [
      {
        program: 'LPU Online MBA (2 Years / 4 Semesters)',
        criteria:
          "Bachelor's degree in any discipline or equivalent from a recognised university. Instruction and examinations are conducted in English.",
      },
      {
        program: 'LPU Online BCA (3 Years / 6 Semesters)',
        criteria:
          '10+2 or equivalent in any stream from a recognised board. Structured across 6 semesters with 12+ hrs live and 20+ hrs recorded content per course.',
      },
    ],
    feeOverview: [
      {
        program: 'LPU Online MBA (12 Specializations — Single / Dual)',
        duration: '24 Months (4 Semesters)',
        feeSummary: 'Semester-wise financing & student grant options',
        emiInfo: 'Zero-cost EMI available (check current tenure slabs)',
      },
      {
        program: 'LPU Online BCA',
        duration: '36 Months (6 Semesters)',
        feeSummary: '₹1.33 Lakh – ₹1.50 Lakh Total (depending on grant)',
        emiInfo: 'No-cost EMI & biannual Jan/July intakes',
      },
    ],
    documentsRequired: [
      'Class 10th & 12th Marksheets and Certificates',
      'Graduation Marksheets & Degree Certificate (for MBA applicants)',
      'Valid Government ID Proof (Aadhaar / PAN / Passport)',
      'Passport-Size Photograph & UGC DEB-ID',
    ],
    admissionSteps: [
      { step: '01', title: 'Counselling & Track Choice', description: 'Select your LPU Online programme and single or dual specialization.' },
      { step: '02', title: 'Application Submission', description: 'Complete the online application form with personal and educational records.' },
      { step: '03', title: 'Document Upload', description: 'Upload academic transcripts, ID proof, and generated DEB-ID.' },
      { step: '04', title: 'University Verification', description: 'LPU Online admissions committee reviews eligibility and documents.' },
      { step: '05', title: 'Payment & LMS Onboarding', description: 'Choose semester fee or 0% EMI plan and activate your LMS portal.' },
    ],
    placementSummary:
      'LPU Online backs learners with dedicated placement drives, 500+ corporate hiring partners, interview coaching, and career mentoring (assistance, not a guaranteed job offer).',
    placementHighlights: [
      '500+ hiring partners & organized online placement drives',
      'Complimentary LinkedIn Learning library (10,000+ courses)',
      'Master classes, guest lectures & interview preparation support',
    ],
    faqs: [
      {
        question: 'Is LPU Online UGC-entitled and AICTE-approved?',
        answer:
          'Yes. Lovely Professional University holds NAAC A++ accreditation (3.68/4 score). Its Online degrees are UGC-entitled and its Online MBA and MCA are AICTE-approved.',
      },
      {
        question: 'Can I choose dual specializations in LPU Online MBA?',
        answer:
          'Yes, LPU Online MBA lets you pick from 12 specializations in either single or dual specialization mode.',
      },
      {
        question: 'When do LPU Online batches start and how much time is needed weekly?',
        answer:
          'LPU Online offers biannual intakes (January and July) with weekend live classes requiring roughly 8 to 10 hours per week.',
      },
      {
        question: 'Does LPU Online provide zero-cost EMI?',
        answer:
          'Yes, zero-cost EMI options and semester-wise payment plans are available to keep tuition affordable.',
      },
    ],
    courses: [
      {
        id: 'mba-lpu',
        slug: '/online-mba/lpu-online-mba/',
        category: 'Management',
        degree: 'Master of Business Administration (Online MBA)',
        shortName: 'MBA',
        university: 'LPU Online',
        universityCode: 'LPU',
        duration: '24 months',
        fees: 'Contact for Grant & Sem Fee',
        rating: 4.8,
        badge: 'Most Popular',
        emi: '6,733',
        eligibility: "Bachelor's degree (any discipline) or equivalent from a recognised university",
        summary:
          'NAAC A++ (3.68/4), UGC-entitled & AICTE-approved 2-year Online MBA with 12 specializations (single or dual), weekend live lectures, and LinkedIn Learning access.',
        image: IMAGES.lpuBuilding,
        specializations: [
          'Marketing',
          'Finance',
          'Human Resource Management',
          'Operations Management',
          'Information Technology',
          'Business Analytics',
          'Data Science',
          'Digital Marketing',
          'International Business',
          'Logistics & Supply Chain',
          'Banking & Financial Services',
          'Hospital & Healthcare Management',
        ],
      },
      {
        id: 'bca-lpu',
        slug: '/lpu-online/online-bachelor-of-computer-applications/',
        category: 'Information Technology',
        degree: 'Bachelor of Computer Applications (Online BCA)',
        shortName: 'BCA',
        university: 'LPU Online',
        universityCode: 'LPU',
        duration: '36 months',
        fees: '1,33,000 - 1,50,000',
        rating: 4.7,
        eligibility: '10+2 or equivalent in any stream from a recognised board',
        summary:
          '3-year UGC-entitled Online BCA from NAAC A++ university featuring 12+ hours live instruction and 20+ hours recorded content per course.',
        image: IMAGES.lpuBuilding,
      },
    ],
  },

  'gla-university-online': {
    slug: 'gla-university-online',
    name: 'GLA University Online',
    shortName: 'GLA Online',
    code: 'GLA',
    location: 'Mathura, Uttar Pradesh',
    logo: IMAGES.glaOnlineLogo,
    campusImage: '/images/gla-clean-logo.webp',
    theme: 'from-[#065F46] to-[#047857]',
    accentBadgeClass: 'bg-[#065F46] text-white',
    description:
      'GLA University Online (Mathura, UP) combines NAAC A+ accreditation (3.46 CGPA) and UGC-DEB entitlement with some of India’s most budget-friendly online tuition plans, direct merit-based admission without entrance exams, and home-based AI-proctored examinations.',
    seoTitle: 'GLA University Online | MBA & BCA Fees, Eligibility & Admission | Marvell Education',
    seoDescription:
      'Explore affordable UGC-DEB entitled Online MBA (approx. ₹97,000 total) and Online BCA (approx. ₹99,500 total) from GLA University Online, Mathura (NAAC A+ 3.46 CGPA). No entrance exam required.',
    seoKeywords:
      'gla university online, gla online mba, gla online bca, gla university online fees, gla mathura online degrees, gla online eligibility',
    canonicalUrl: 'https://admissions.marvelleducation.com/university/gla-university-online',
    officialUrl: 'https://gla.ac.in',
    features: ['NAAC A+ (3.46 CGPA)', 'UGC-DEB Entitled', 'AICTE Approved', 'No Entrance Exam', 'Mathura, UP'],
    quickStats: [
      { label: 'NAAC Grade', value: 'A+ (3.46 CGPA)' },
      { label: 'Entrance Exam', value: 'Not Required' },
      { label: 'MBA Total Fee', value: '~₹97,000 Indicative' },
      { label: 'BCA Total Fee', value: '~₹99,500 Indicative' },
    ],
    highlights: [
      {
        title: 'High Affordability with NAAC A+ Quality',
        description:
          'Among the lowest total fees across NAAC A+ (3.46 CGPA) accredited private universities, with pay-per-semester and zero-cost EMI options.',
      },
      {
        title: 'Zero Entrance Exam Admission',
        description:
          'Direct online admission based on academic eligibility—no CAT, MAT, or competitive entrance test scores needed.',
      },
      {
        title: 'Managerial Aptitude Built Into Every MBA Semester',
        description:
          'All four MBA semesters integrate Managerial Aptitude modules alongside core courses and 9 career specializations.',
      },
      {
        title: '100% Online AI-Proctored Exams',
        description:
          'Take assessments securely from home via online proctored examinations while balancing work or other studies.',
      },
    ],
    portalExperience: {
      portalName: 'GLA-LMS · Learn, Engage, Track, Achieve',
      portalHeadline: 'How GLA University Online Delivers Affordable Excellence',
      portalDescription:
        'Structured around GLA Online’s signature LMS motto—Learn, Engage, Track, Achieve—combining NAAC A+ (3.46 CGPA) accreditation with zero entrance tests and built-in Managerial Aptitude.',
      evaluationModel: 'Internal Assignments · AI-Proctored Online Exams',
      intakeCycles: 'January & July Direct Merit Intakes',
      learningMode: 'GLA-LMS Live Masterclasses + Self-Paced Video Modules',
      careerPartnersStat: '300+ Hiring Partners & Job Portal Access',
      pillars: [
        {
          number: '01',
          title: 'Centralized GLA-LMS Portal',
          subtitle: 'Learn · Engage · Track · Achieve',
          description: 'One unified portal for live faculty classes, recorded sessions, attendance tracking, digital study guides, and assignment submissions.',
        },
        {
          number: '02',
          title: 'Managerial Aptitude I–IV',
          subtitle: 'Embedded Career Readiness',
          description: 'Dedicated aptitude, reasoning, and executive communication modules woven across every semester to sharpen recruiter readiness.',
        },
        {
          number: '03',
          title: 'No Entrance Test Required',
          subtitle: 'Direct Academic Merit Admission',
          description: 'Fast, transparent digital enrolment without CAT, MAT, or competitive test barriers—ideal for working professionals and graduates.',
        },
        {
          number: '04',
          title: 'NAAC A+ (3.46) Value Tuition',
          subtitle: 'WES Eligible & Zero-Cost EMI',
          description: 'Among the most affordable NAAC A+ online degrees in India, supported by semester payment plans and AI-proctored home exams.',
        },
      ],
    },
    eligibilityList: [
      {
        program: 'GLA Online MBA (2 Years / 4 Semesters)',
        criteria:
          "Bachelor's degree in any discipline from a recognised university (min. 50% marks per published listing). No entrance exam required.",
      },
      {
        program: 'GLA Online BCA (3 Years / 6 Semesters)',
        criteria:
          '10+2 or equivalent qualification from a recognised board. Confirm minimum percentage criteria with our counsellor.',
      },
    ],
    feeOverview: [
      {
        program: 'GLA University Online MBA (9 Specializations)',
        duration: '24 Months (4 Semesters)',
        feeSummary: 'Indicative total ~₹97,000 (~₹24,250/sem)',
        emiInfo: 'Zero-cost EMI from ~₹4,040/month',
      },
      {
        program: 'GLA University Online BCA',
        duration: '36 Months (6 Semesters)',
        feeSummary: 'Indicative total ~₹99,500 (exam & reg. fee extra per table)',
        emiInfo: 'Flexible semester & monthly EMI options',
      },
    ],
    documentsRequired: [
      'Class 10th & 12th Marksheets and Passing Certificates',
      'Bachelor’s Degree Marksheets & Certificate (for MBA)',
      'Valid Government ID Proof (Aadhaar / PAN / Passport)',
      'Passport-Size Photograph, Signature & UGC DEB-ID',
    ],
    admissionSteps: [
      { step: '01', title: 'Free Counselling', description: 'Compare GLA fees, specializations, and eligibility with our advisor.' },
      { step: '02', title: 'Online Form', description: 'Submit the digital application with academic and contact details.' },
      { step: '03', title: 'Upload Documents', description: 'Upload ID proof, marksheets, and UGC DEB-ID.' },
      { step: '04', title: 'Merit Review', description: 'GLA admissions team verifies academic eligibility directly (no test).' },
      { step: '05', title: 'Fee & Enrolment', description: 'Pay semester fee or opt for EMI and access your online LMS.' },
    ],
    placementSummary:
      'GLA University Online offers placement assistance, corporate interview readiness, and dedicated Managerial Aptitude coursework across every semester to enhance employability.',
    placementHighlights: [
      'Managerial Aptitude I–IV embedded across all MBA semesters',
      'Placement assistance & recruiter outreach (assistance, not a job guarantee)',
      'Specialization capstone & research project in final semester',
    ],
    faqs: [
      {
        question: 'Is an online degree from GLA University valid?',
        answer:
          'Yes. GLA University Online holds NAAC A+ accreditation (3.46 CGPA) and UGC-DEB entitlement (with AICTE approval per published sources), giving degrees legal equivalence to on-campus degrees.',
      },
      {
        question: 'Is any entrance test needed for GLA University Online MBA or BCA?',
        answer:
          'No. Admission is granted purely on previous academic merit with no entrance exam required.',
      },
      {
        question: 'What are the approximate fees for GLA Online MBA and BCA?',
        answer:
          'Indicative published total tuition is around ₹97,000 for Online MBA (zero-cost EMI from ~₹4,040/mo) and around ₹99,500 for Online BCA.',
      },
      {
        question: 'How many specializations are available in GLA Online MBA?',
        answer:
          'Nine specializations are offered in Semesters 3 and 4: Marketing, HRM, Finance, International Business, IT, Operations, Banking & Financial Services, Business Analytics, and Supply Chain.',
      },
    ],
    courses: [
      {
        id: 'mba-gla',
        slug: '/online-mba/gla-university-online-mba/',
        category: 'Management',
        degree: 'Master of Business Administration (Online MBA)',
        shortName: 'MBA',
        university: 'GLA University Online',
        universityCode: 'GLA',
        duration: '24 months',
        fees: '97,000',
        semesterFee: '24,250',
        rating: 4.6,
        badge: 'Trending',
        emi: '4,040',
        eligibility: "Bachelor's degree in any discipline (50% aggregate); no entrance exam",
        summary:
          'NAAC A+ (3.46 CGPA) UGC-DEB entitled Online MBA featuring 9 career specializations, Managerial Aptitude courses in every semester, and home-based AI-proctored exams.',
        image: IMAGES.glaBuilding,
        imageFit: 'contain',
        specializations: [
          'Marketing',
          'Human Resource Management',
          'Finance',
          'International Business',
          'Information Technology',
          'Operations Management',
          'Banking & Financial Services',
          'Business Analytics',
          'Supply Chain Management',
        ],
      },
      {
        id: 'bca-gla',
        slug: '/gla-university-online/online-bachelor-of-computer-applications/',
        category: 'Information Technology',
        degree: 'Bachelor of Computer Applications (Online BCA)',
        shortName: 'BCA',
        university: 'GLA University Online',
        universityCode: 'GLA',
        duration: '36 months',
        fees: '99,500',
        rating: 4.5,
        eligibility: '10+2 or equivalent from a recognised board',
        summary:
          'Cost-effective 3-year UGC-entitled Online BCA with live & recorded instruction, strong software engineering fundamentals, and semester-wise flexibility.',
        image: '/images/gla-clean-logo.webp',
        imageFit: 'contain',
      },
    ],
  },

  'arka-jain-university': {
    slug: 'arka-jain-university',
    name: 'Arka Jain University',
    shortName: 'Arka Jain',
    code: 'AJU',
    location: 'Jamshedpur, Jharkhand',
    logo: IMAGES.arkaJainLogo,
    campusImage: IMAGES.arkaJainBuilding,
    theme: 'from-[#134E4A] to-[#0F766E]',
    accentBadgeClass: 'bg-[#134E4A] text-white',
    description:
      'Arka Jain University (Jamshedpur, Jharkhand — part of the JGI Group) offers NAAC A accredited and UGC-entitled Online MBA and Online BCA programmes delivered on the SWAYAM LMS with AI-infused modules and ultra-accessible fee plans. (Separate from JAIN Deemed-to-be University, Bengaluru.)',
    seoTitle: 'Arka Jain University Online | MBA & BCA Courses, Fees & Eligibility | Marvell Education',
    seoDescription:
      'Explore UGC-entitled, NAAC A accredited Online MBA and Online BCA (approx. ₹78,500 total) from Arka Jain University, Jamshedpur (JGI Group). Check eligibility, EMI & admission details.',
    seoKeywords:
      'arka jain university online, arka jain online mba, arka jain online bca, arka jain university fees, arka jain eligibility',
    canonicalUrl: 'https://admissions.marvelleducation.com/university/arka-jain-university',
    officialUrl: 'https://arkajainuniversity.ac.in',
    features: ['NAAC A Accredited', 'UGC-Entitled', 'JGI Group', 'SWAYAM LMS', 'Jamshedpur, Jharkhand'],
    quickStats: [
      { label: 'Accreditation', value: 'NAAC A' },
      { label: 'Group', value: 'JGI Group (Jamshedpur)' },
      { label: 'MBA EMI From', value: '₹4,166 / month' },
      { label: 'BCA Total Fee', value: '~₹78,500 Indicative' },
    ],
    highlights: [
      {
        title: 'Most Accessible Tuition & Zero-Cost EMI',
        description:
          'Designed for budget-conscious learners with Online BCA around ₹78,500 total and Online MBA zero-cost EMI starting from ₹4,166/month.',
      },
      {
        title: 'AI Embedded in Core Studies',
        description:
          'Online MBA core semesters include Generative AI for Online Learners and Business Analytics & AI alongside 7 specializations.',
      },
      {
        title: 'SWAYAM LMS + Live & Recorded Classes',
        description:
          'Interactive live classes paired with recorded lectures on the SWAYAM platform, evaluated via 30% continuous assessment and 70% online proctored exams.',
      },
      {
        title: 'Final-Semester Students Eligible for MBA',
        description:
          'Candidates in the final semester of their bachelor’s degree can also apply for the Online MBA alongside working graduates.',
      },
    ],
    portalExperience: {
      portalName: 'Arka Jain Online · SWAYAM LMS',
      portalHeadline: 'Inside Arka Jain University’s SWAYAM Online Ecosystem',
      portalDescription:
        'Delivered under the JGI Group on UGC-approved SWAYAM LMS infrastructure—combining Outcome-Based Education (OBE), Generative AI modules, and accessible semester financing.',
      evaluationModel: '30% Continuous Internal Assessment · 70% Proctored TEE',
      intakeCycles: 'Bi-Annual Admission Windows',
      learningMode: 'SWAYAM LMS Live & Recorded Classes + e-Resources',
      careerPartnersStat: 'Placement Assistance & Capstone Thesis Mentoring',
      pillars: [
        {
          number: '01',
          title: 'UGC-Approved SWAYAM LMS',
          subtitle: '24/7 Multi-Device Learning',
          description: 'Structured digital courses, downloadable e-notes, live faculty interaction, and real-time progress tracking across phone and desktop.',
        },
        {
          number: '02',
          title: 'AI Embedded in Core Curriculum',
          subtitle: 'GenAI & Business Analytics Modules',
          description: 'Includes Generative AI for Online Learners and Business Analytics & AI directly inside foundational management semesters.',
        },
        {
          number: '03',
          title: '30:70 Balanced Evaluation',
          subtitle: 'Twice-Yearly Proctored Exams',
          description: 'Steady 30% internal assessment paired with 70% online proctored semester exams conducted remotely from home.',
        },
        {
          number: '04',
          title: 'Accessible JGI Tuition Plans',
          subtitle: 'Open to Final-Sem Undergrads',
          description: 'Budget-friendly online BCA and MBA fee structures with zero-cost EMI and eligibility for final-semester bachelor’s candidates.',
        },
      ],
    },
    eligibilityList: [
      {
        program: 'Arka Jain Online MBA (2 Years / 4 Semesters)',
        criteria:
          "3-year Bachelor's degree with min. 50% marks (45% for reserved categories). Final-semester undergraduate students are also eligible to apply.",
      },
      {
        program: 'Arka Jain Online BCA (3 Years / 6 Semesters)',
        criteria:
          'Pass in 10+2 (Higher Secondary) or equivalent examination from a recognised board.',
      },
    ],
    feeOverview: [
      {
        program: 'Arka Jain Online MBA (7 Specializations)',
        duration: '24 Months (4 Semesters)',
        feeSummary: 'Flexible per-semester & university payment plans',
        emiInfo: 'Zero-cost EMI starting from ₹4,166/month',
      },
      {
        program: 'Arka Jain Online BCA',
        duration: '36 Months (6 Semesters)',
        feeSummary: 'Indicative total ~₹78,500 (per published listing)',
        emiInfo: 'Per-semester payment & zero-cost EMI plans available',
      },
    ],
    documentsRequired: [
      'Class 10th & 12th Marksheets and Passing Certificates',
      'Graduation Marksheets & Degree Certificate (for MBA)',
      'Valid Photo ID Proof (Aadhaar / PAN / Passport)',
      'Passport-Size Photograph, Signature & UGC DEB-ID',
    ],
    admissionSteps: [
      { step: '01', title: 'Counselling', description: 'Compare fees, specializations, and SWAYAM LMS format with our counsellor.' },
      { step: '02', title: 'Online Form', description: 'Fill in the online university application form.' },
      { step: '03', title: 'Upload Documents', description: 'Submit academic marksheets, photo ID proof, and UGC DEB-ID.' },
      { step: '04', title: 'Verification', description: 'Arka Jain University verifies academic eligibility and records.' },
      { step: '05', title: 'Enrolment & LMS', description: 'Complete semester fee or EMI setup to unlock LMS credentials.' },
    ],
    placementSummary:
      'Arka Jain University provides placement assistance, career guidance, and capstone/thesis mentorship to help online graduates prepare for corporate and technical roles.',
    placementHighlights: [
      'Placement support & career preparation workshops (not a guaranteed job offer)',
      'Final-semester Master’s Thesis / Capstone Project mentoring',
      'Online proctored exams conducted twice a year from home',
    ],
    faqs: [
      {
        question: 'Is Arka Jain University the same as JAIN (Deemed-to-be University), Bengaluru?',
        answer:
          'No. Arka Jain University is located in Jamshedpur, Jharkhand, under the JGI Group. JAIN (Deemed-to-be University) in Bengaluru is a separate institution.',
      },
      {
        question: 'Is Arka Jain University Online MBA & BCA UGC-entitled?',
        answer:
          'Yes. Arka Jain University holds NAAC A accreditation and is UGC-entitled for its online degree programmes. Verify the latest academic session on deb.ugc.ac.in before enrolling.',
      },
      {
        question: 'What are the specializations in Arka Jain Online MBA?',
        answer:
          'Seven specializations are offered: Finance, Marketing, HRM, Data Analytics & AI, Operations & Supply Chain, Project Management, and Healthcare Management.',
      },
      {
        question: 'Can final-year graduates apply for Arka Jain Online MBA?',
        answer:
          'Yes, final-semester undergraduate students meeting the 50% (45% reserved) aggregate criterion can apply.',
      },
    ],
    courses: [
      {
        id: 'mba-arka-jain',
        slug: '/online-mba/arka-jain-university-online-mba/',
        category: 'Management',
        degree: 'Master of Business Administration (Online MBA)',
        shortName: 'MBA',
        university: 'Arka Jain University',
        universityCode: 'AJU',
        duration: '24 months',
        fees: 'Contact for Semester Fee',
        rating: 4.5,
        emi: '4,166',
        eligibility: "3-year Bachelor's degree with 50% marks (45% reserved); final-sem students eligible",
        summary:
          'NAAC A accredited, UGC-entitled 2-year Online MBA from Jamshedpur (JGI Group) with 7 specializations, Generative AI & Analytics modules, and zero-cost EMI from ₹4,166/month.',
        image: IMAGES.arkaJainBuilding,
        specializations: [
          'Finance',
          'Marketing',
          'Human Resource Management',
          'Data Analytics and AI',
          'Operations and Supply Chain',
          'Project Management',
          'Healthcare Management',
        ],
      },
      {
        id: 'bca-arka-jain',
        slug: '/arka-jain-university/online-bachelor-of-computer-applications/',
        category: 'Information Technology',
        degree: 'Bachelor of Computer Applications (Online BCA)',
        shortName: 'BCA',
        university: 'Arka Jain University',
        universityCode: 'AJU',
        duration: '36 months',
        fees: '78,500',
        rating: 4.4,
        eligibility: 'Pass in 10+2 (Higher Secondary) or equivalent from a recognised board',
        summary:
          'One of the most affordable NAAC A accredited 3-year Online BCA programmes in India (indicative total ~₹78,500), preparing learners for software & MCA pathways.',
        image: IMAGES.arkaJainBuilding,
      },
    ],
  },
};

export const ALL_UNIVERSITIES_LIST: UniversityProfile[] = [
  UNIVERSITY_PROFILES['manipal-university-jaipur-muj'],
  UNIVERSITY_PROFILES['sikkim-manipal-university-smu'],
  UNIVERSITY_PROFILES['amity-university-online'],
  UNIVERSITY_PROFILES['lpu-online'],
  UNIVERSITY_PROFILES['gla-university-online'],
  UNIVERSITY_PROFILES['arka-jain-university'],
];
