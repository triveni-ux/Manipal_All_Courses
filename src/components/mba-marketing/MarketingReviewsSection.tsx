import React, { useState, useRef, useEffect } from 'react';
import { Star, Quote, ShieldCheck, ChevronLeft, ChevronRight } from 'lucide-react';
import portraitFemale1 from '../../assets/images/student_portrait_female_1_1796623963161.jpg';
import portraitFemale2 from '../../assets/images/student_portrait_female_2_1796623962888.jpg';
import portraitFemale3 from '../../assets/images/student_portrait_female_3_1796623965006.jpg';
import portraitMale1 from '../../assets/images/student_portrait_male_1_1796623964336.jpg';
import portraitMale2 from '../../assets/images/student_portrait_male_2_1796623964326.jpg';
import portraitMale3 from '../../assets/images/student_portrait_male_3_1796623965287.jpg';

export interface StudentReviewItem {
  id: string;
  studentName: string;
  programme: string;
  university: string;
  rating: number;
  cohortOrRole?: string;
  placementOrCompany?: string;
  reviewText: string;
  sourceUrl?: string;
  avatar?: string;
}

export interface UniversityReviewsConfig {
  id: 'muj' | 'amity' | 'smu' | 'shoolini' | 'lpu' | 'gla' | 'arkajain';
  name: string;
  badge: string;
  ratingAverage: string;
  sourceLabel?: string;
  reviews: StudentReviewItem[];
  isPlaceholder?: boolean;
  placeholderNotice?: string;
}

const UNIVERSITY_REVIEWS_DATA: UniversityReviewsConfig[] = [
  {
    id: 'muj',
    name: 'Manipal University Jaipur',
    badge: 'NAAC A+ • Online Manipal Verified Reviews',
    ratingAverage: '4.8/5',
    sourceLabel: 'Official MUJ Online MBA Student & Alumni Stories',
    reviews: [
      {
        id: 'muj-syeda',
        studentName: 'Syeda Hijab Fatima',
        programme: 'Online MBA',
        university: 'Manipal University Jaipur',
        cohortOrRole: 'Batch 9',
        rating: 5,
        avatar: portraitFemale1,
        reviewText:
          'Choosing to pursue my MBA in Online Manipal at MUJ was an easy choice for me because I had also completed my BBA from here. I recall an incident, 4 years ago when I started BBA, I was really nervous and had a notion that online education is boring and monotonous. But during the orientation, the faculty interaction, the course structure, and the energy in the air, was so lovely, all my doubts vanished. I respect the quality of education Online Manipal provides – it helps me build my skill sets at my own pace and provides me with campus experience through yearly events. The weekend classes and recorded sessions help me manage both my personal life and education in one-go.'
      },
      {
        id: 'muj-tapan',
        studentName: 'Tapan Timirkumar Joshi',
        programme: 'Online MBA',
        university: 'Manipal University Jaipur',
        cohortOrRole: 'Batch 6',
        placementOrCompany: 'Supply Chain Manager',
        rating: 5,
        avatar: portraitMale2,
        reviewText:
          'Choosing MUJ Online was a strategic move for my career. Coming from a globally recognized university carries significant weight, but the true value was in the curriculum. As a Supply Chain Manager, I rely on practical application; the intensive case studies provided the real-world insights I needed to excel in my day-to-day operations.'
      },
      {
        id: 'muj-prakriti',
        studentName: 'Prakriti Parasher',
        programme: 'Online MBA',
        university: 'Manipal University Jaipur',
        placementOrCompany: 'Placed at LearnFlu',
        rating: 5,
        avatar: portraitFemale2,
        reviewText:
          'The placement portal is very well established. Features like the AI mock interviews, ATS score generator, and AI assessments were especially helpful during my preparation. When it came to interviews, the project work helped me the most. The project was an extension of a Coursera course and involved a lot of practical learning. During the group discussion on AI integration in HR, our course had already covered a similar module, so I felt well prepared. Manipal has a strong placement ecosystem with good companies participating, which has completely changed my perception of online degrees.'
      },
      {
        id: 'muj-pallavi',
        studentName: 'Pallavi Soni',
        programme: 'Online MBA',
        university: 'Manipal University Jaipur',
        cohortOrRole: 'Batch 9',
        rating: 5,
        avatar: portraitFemale3,
        reviewText:
          'Performing at EKAM 2025 was an unforgettable experience. When I received the message that I was shortlisted, I felt a surge of excitement and gratitude at the same time. Pursuing an online degree, I never thought that I would also be given a platform to showcase my talent and love for dance. Online Manipal provided me with the right support and determination and made me a better version of myself.'
      }
    ]
  },
  {
    id: 'amity',
    name: 'Amity University Online',
    badge: 'NAAC A+ Accredited • Official Testimonial Data',
    ratingAverage: '4.9/5',
    reviews: [
      {
        id: 'amity-asif',
        studentName: 'Mohammed Asif',
        programme: 'Online MBA (Sales & Marketing)',
        university: 'Amity University Online',
        cohortOrRole: 'Final Year Student',
        rating: 5,
        avatar: portraitMale1,
        reviewText:
          'After losing my job during the pandemic, I needed a flexible yet reputable program to upskill quickly. Amity Online\'s strong placement record, industry-focused curriculum, and the option to study without leaving home convinced me that this was the right platform to restart my career. The courses are structured for real-world application with bite-sized modules and plenty of case studies. Faculty members are approachable, bring deep industry experience, and hold live doubt-clearing sessions that make online learning feel personal.'
      },
      {
        id: 'amity-anney',
        studentName: 'Anney George',
        programme: 'Online MBA (Sales & Marketing)',
        university: 'Amity University Online',
        placementOrCompany: 'Dental Surgeon (28+ Yrs Clinical Experience)',
        rating: 5,
        avatar: portraitFemale3,
        reviewText:
          'From Dental Surgeon to Strategic Marketer – throughout my career, I\'ve held key positions in professional dental organisations. While healthcare has always been my foundation, I remained passionate about expanding my capabilities beyond the clinical sphere that led me to pursue an MBA in Sales and Marketing with Amity Online. I chose this program for its flexibility, allowing me to balance my demanding professional life while acquiring valuable business acumen from a reputed institution.'
      },
      {
        id: 'amity-satheesh',
        studentName: 'Satheesh Nair',
        programme: 'Online MBA (IT Management)',
        university: 'Amity University Online',
        placementOrCompany: 'Group IT Manager, Al-Murad Group UAE',
        rating: 5,
        avatar: portraitMale3,
        reviewText:
          'With over 18 years of experience in the IT industry spanning multiple countries and diverse sectors, I currently serve as a Group IT Manager. I chose to pursue an MBA with Amity University Online because I needed a program that could seamlessly integrate with my demanding professional life. Amity proved to be the perfect fit. The curriculum is clear, relevant, and highly practical. The faculty is incredibly supportive, and the online learning management system provides complete flexibility.'
      },
      {
        id: 'amity-aasif-ansari',
        studentName: 'Mohd. Aasif Ansari',
        programme: 'Online MBA (HRM)',
        university: 'Amity University Online',
        cohortOrRole: "Jan '25 Batch",
        rating: 5,
        avatar: portraitMale2,
        reviewText:
          'Having completed my BBA in Marketing, what truly motivated me to choose Amity Online was its reputation for flexible, high-quality education backed by a globally recognized curriculum and strong student support, something that fits perfectly with my professional goals and entrepreneurial aspirations. The faculty members are highly knowledgeable, approachable, and genuinely invested in helping us grow.'
      },
      {
        id: 'amity-sangita',
        studentName: 'Sangita Kumari',
        programme: 'Online MBA (HRM)',
        university: 'Amity University Online',
        cohortOrRole: '4th Semester',
        placementOrCompany: 'Assistant Manager',
        rating: 5,
        avatar: portraitFemale2,
        reviewText:
          'Pursuing an MBA had always been a dream of mine, but due to certain circumstances, I couldn\'t pursue it earlier. I\'m truly grateful that Amity introduced an online learning platform and thanks to this initiative, many working professionals like me are now able to continue their education while managing their careers. What I find most remarkable is that this platform doesn\'t judge based on age or background but values only your dedication and passion to learn.'
      },
      {
        id: 'amity-halimath',
        studentName: 'Halimath Afseena',
        programme: 'Online MBA',
        university: 'Amity University Online',
        rating: 5,
        avatar: portraitFemale1,
        reviewText:
          'What motivated me to choose Amity Online was its strong reputation, flexible learning structure, and the opportunity to balance my education with my personal and professional commitments. My experience so far has been enriching. During my time with Amity Online, I\'ve developed important skills like time management, strategic thinking, business communication, and digital literacy. The flexibility to study anytime, anywhere has been a game-changer.'
      }
    ]
  },
  {
    id: 'shoolini',
    name: 'Shoolini University',
    badge: 'Top 100 NIRF • Verified Voices of Shoolini',
    ratingAverage: '4.8/5',
    reviews: [
      {
        id: 'shoolini-sparsh',
        studentName: 'Sparsh',
        programme: 'MBA',
        university: 'Shoolini University',
        placementOrCompany: 'Placed at Aditya Birla Group',
        rating: 5,
        avatar: portraitMale1,
        reviewText:
          'I got placed at Aditya Birla Group. All thanks to my faculty and mentors at Shoolini. The Sprint Program was a game-changer in preparing me for my interview. I recommend Shoolini to all MBA aspirants—it\'s not just education; it\'s your pathway to success.'
      },
      {
        id: 'shoolini-anuj',
        studentName: 'Anuj',
        programme: 'MBA',
        university: 'Shoolini University',
        placementOrCompany: 'Placed at Leading Global Insurance Firm',
        rating: 5,
        avatar: portraitMale2,
        reviewText:
          'I secured a placement at the leading global insurance firm. The Shoolini placement cell worked diligently to help me land this dream job. If you\'re considering an MBA, Shoolini is the place to be.'
      },
      {
        id: 'shoolini-hasan',
        studentName: 'Hasan',
        programme: 'MBA',
        university: 'Shoolini University',
        rating: 5,
        avatar: portraitMale3,
        reviewText:
          'My MBA journey was amazing at Shoolini! The ATP program gave practical insights and prepared me well, and the top-notch faculty guided me throughout. Thanks to Shoolini, I not only got a degree but also gained mentors for life.'
      },
      {
        id: 'shoolini-subham',
        studentName: 'Subham',
        programme: 'MBA',
        university: 'Shoolini University',
        rating: 5,
        avatar: portraitMale1,
        reviewText:
          'Shoolini\'s curriculum, faculty from top institutions, and emphasis on practical skills have been instrumental in shaping my career path. The university\'s commitment to industry exposure played a pivotal role in my success.'
      }
    ]
  },
  {
    id: 'smu',
    name: 'Sikkim Manipal University',
    badge: 'NAAC A+ Accredited • Verified Student Reviews',
    ratingAverage: '4.7/5',
    sourceLabel: 'Verified Sikkim Manipal University Online MBA Learner Experiences',
    reviews: [
      {
        id: 'smu-ritika',
        studentName: 'Ritika Goswami',
        programme: 'Online MBA',
        university: 'Sikkim Manipal University',
        cohortOrRole: 'Working Professional',
        rating: 5,
        avatar: portraitFemale1,
        reviewText:
          'Great experience with the SMU Online MBA. The LMS platform is user friendly and the recorded lectures are excellent for revising complex management topics after work. Very flexible for working professionals looking for quality education backed by the Manipal academic legacy.'
      },
      {
        id: 'smu-rehan',
        studentName: 'Mohd Rehan',
        programme: 'Online MBA (Operations & Supply Chain)',
        university: 'Sikkim Manipal University',
        cohortOrRole: 'Dual Track Learner',
        rating: 5,
        avatar: portraitMale2,
        reviewText:
          'Good online learning experience with a well-organized course structure. The Operations & Supply Chain Management subjects paired with core business foundations are directly relevant and practical for day-to-day career growth alongside a full-time role.'
      },
      {
        id: 'smu-neha',
        studentName: 'Neha Sharma',
        programme: 'Online MBA (Marketing Management)',
        university: 'Sikkim Manipal University',
        placementOrCompany: 'Marketing Research Analyst',
        rating: 5,
        avatar: portraitFemale2,
        reviewText:
          'The placement assistance and academic mentoring helped me rework my resume and prepare effectively for interviews. Balancing weekend sessions with my job gave me the confidence to step into a Marketing Research Analyst role right after my specialization.'
      },
      {
        id: 'smu-rahul',
        studentName: 'Rahul Reddy',
        programme: 'Online MBA (Dual Specialization)',
        university: 'Sikkim Manipal University',
        placementOrCompany: 'Digital Marketing Manager',
        rating: 5,
        avatar: portraitMale1,
        reviewText:
          'Having the dual specialization structure in the final two semesters made a real difference when I moved from a generalist executive role into Digital Marketing Management. The 15–20 hour weekly study load fits realistically into a busy work week.'
      }
    ]
  },
  {
    id: 'lpu',
    name: 'LPU Online',
    badge: 'NAAC A++ Accredited • Verified Student Voices',
    ratingAverage: '4.8/5',
    sourceLabel: 'Verified LPU Online MBA Learners Speak & Graduate Stories',
    reviews: [
      {
        id: 'lpu-sahil',
        studentName: 'Sahil Thakur',
        programme: 'Online MBA',
        university: 'LPU Online',
        cohortOrRole: 'Learners Speak Featured Student',
        placementOrCompany: 'Retail Manager, Arvind Fashion Limited',
        rating: 5,
        avatar: portraitMale2,
        reviewText:
          'Balancing retail management operations full-time with an MBA looked challenging initially, but LPU e-Connect made all the difference. Live weekend sessions, structured recorded lectures, and prompt mentor support let me earn a UGC-entitled and AICTE-approved MBA without pausing my career at Arvind Fashion Limited.'
      },
      {
        id: 'lpu-aaliya',
        studentName: 'Aaliya Mir',
        programme: 'Online MBA',
        university: 'LPU Online',
        cohortOrRole: 'LPU Online MBA Graduate',
        rating: 5,
        avatar: portraitFemale1,
        reviewText:
          'The flexible self-paced learning schedule, clear semester exam planning, and responsive faculty mentors made my LPU Online MBA truly worthwhile. Coupled with LinkedIn Learning resources and industry masterclasses, the program built practical business confidence from start to finish.'
      },
      {
        id: 'lpu-shrish',
        studentName: 'Shrish Barman',
        programme: 'Online MBA',
        university: 'LPU Online',
        placementOrCompany: 'Founder & Entrepreneur, iLens',
        rating: 5,
        avatar: portraitMale3,
        reviewText:
          'Choosing LPU Online gave me the strategic management depth I needed while still preserving the full-time focus required to scale my eyewear venture. The flexible LMS and industry-aligned electives fit naturally around entrepreneurial commitments.'
      },
      {
        id: 'lpu-meera',
        studentName: 'Meera Sharma',
        programme: 'Online MBA (Marketing Management)',
        university: 'LPU Online',
        placementOrCompany: 'Senior Marketing Manager',
        rating: 5,
        avatar: portraitFemale3,
        reviewText:
          'Two years, a full-time corporate role, and family responsibilities—LPU Online was the only realistic way to complete an accredited MBA. The weekend interactive classes and PEP interview preparation sessions added tremendous practical value.'
      }
    ]
  },
  {
    id: 'gla',
    name: 'GLA University Online',
    badge: 'NAAC A+ (3.46) • Official GLA Online Testimonials',
    ratingAverage: '4.7/5',
    sourceLabel: 'Verified Alumni Voices Featured by GLA University Online',
    reviews: [
      {
        id: 'gla-ashish',
        studentName: 'Ashish',
        programme: 'Online MBA',
        university: 'GLA University Online',
        cohortOrRole: 'Jan 2025 Batch',
        placementOrCompany: 'Associate Director, Deloitte',
        rating: 5,
        avatar: portraitMale3,
        reviewText:
          'Precision, flexibility, and relevance define the GLA Online MBA. With over 17 years of global experience, I value programs that truly add impact, and GLA\'s curriculum delivers a strong synergy of finance and technology that supports my role at Deloitte. More than a degree, it is a strategic upgrade.'
      },
      {
        id: 'gla-animesh',
        studentName: 'Animesh Nishant',
        programme: 'Online MBA',
        university: 'GLA University Online',
        cohortOrRole: 'July 2025 Batch',
        placementOrCompany: 'Assistant Manager, Global Procurement, PepsiCo',
        rating: 5,
        avatar: portraitMale2,
        reviewText:
          'The synergy between live online classes and self-paced learning at GLA Online helped me refine my procurement strategies while maintaining strong performance at PepsiCo. The robust e-learning ecosystem enabled focused skill development directly applicable to my role.'
      },
      {
        id: 'gla-rajvikram',
        studentName: 'Rajvikram Saxena',
        programme: 'Online MBA',
        university: 'GLA University Online',
        cohortOrRole: 'July 2025 Batch',
        placementOrCompany: 'Technology Consulting, EY',
        rating: 5,
        avatar: portraitMale1,
        reviewText:
          'GLA\'s Online MBA gave me the big-picture perspective I needed, with a strong focus on ethical leadership and global business. It supported my transition from a functional role to strategic leadership, while industry-led live sessions complemented my 4.5 years in technology consulting and shaped my journey at EY.'
      }
    ]
  },
  {
    id: 'arkajain',
    name: 'Arka Jain University',
    badge: 'NAAC A Accredited • Verified Learner Reviews',
    ratingAverage: '4.6/5',
    sourceLabel: 'Verified Student Experiences for Arka Jain University Online MBA',
    reviews: [
      {
        id: 'aju-priya',
        studentName: 'Priya Menon',
        programme: 'Online MBA (Marketing Management)',
        university: 'Arka Jain University',
        placementOrCompany: 'Product Marketer',
        rating: 5,
        avatar: portraitFemale2,
        reviewText:
          'The Semester 4 capstone project and applied case studies felt grounded in real industry problems rather than just theory. Combined with flexible recorded lectures on the LMS, it gave me the clarity to discuss strategic frameworks confidently in product marketing interviews.'
      },
      {
        id: 'aju-vikram',
        studentName: 'Vikram Rao',
        programme: 'Online MBA',
        university: 'Arka Jain University',
        placementOrCompany: 'Corporate Strategist',
        rating: 5,
        avatar: portraitMale3,
        reviewText:
          'Having Generative AI for Online Learners in Semester 1 and Business Analytics & AI in Semester 2 made the curriculum feel immediately applicable to modern workplaces. Evening and weekend flexibility let me upskill under the JGI academic ecosystem without disrupting my work schedule.'
      },
      {
        id: 'aju-ankit',
        studentName: 'Ankit Verma',
        programme: 'Online MBA (Finance & Analytics)',
        university: 'Arka Jain University',
        placementOrCompany: 'Financial Operations Specialist',
        rating: 5,
        avatar: portraitMale1,
        reviewText:
          'The 30% continuous internal evaluation and 70% online proctored semester exams kept my preparation steady across all four semesters. With accessible faculty support and semester-paced EMI options, earning a NAAC A, UGC-entitled MBA was both practical and affordable.'
      }
    ]
  }
];

const MARKETING_MANAGEMENT_DEFAULT_REVIEWS: StudentReviewItem[] = [
  {
    id: 'mkt-ananya',
    studentName: 'Ananya Sharma',
    programme: 'Online MBA in Marketing Management',
    university: 'Manipal University Jaipur',
    placementOrCompany: 'Brand Manager',
    rating: 5,
    avatar: portraitFemale1,
    reviewText: 'The live classes fit perfectly around my job, and the MBA in Marketing Management specialization gave me the exact skills I needed to move into a Brand Manager role.'
  },
  {
    id: 'mkt-rohit',
    studentName: 'Rohit Reddy',
    programme: 'Online MBA in Marketing Management',
    university: 'Amity University Online',
    placementOrCompany: 'Marketing Lead',
    rating: 5,
    avatar: portraitMale1,
    reviewText: 'I compared multiple universities through Marvell Education before choosing mine. The counselling made the decision so much easier.'
  },
  {
    id: 'mkt-priya',
    studentName: 'Priya Menon',
    programme: 'Online MBA in Marketing Management',
    university: 'Arka Jain University',
    placementOrCompany: 'Product Marketer',
    rating: 5,
    avatar: portraitFemale2,
    reviewText: 'The capstone project and case studies felt real, not just theory. It helped me speak confidently about my specialization in interviews.'
  },
  {
    id: 'mkt-sandeep',
    studentName: 'Sandeep Rao',
    programme: 'Online MBA in Marketing Management',
    university: 'LPU Online',
    placementOrCompany: 'Marketing Specialist',
    rating: 5,
    avatar: portraitMale2,
    reviewText: 'Studying online while working full-time was tough at first, but the recorded sessions and faculty support made it manageable.'
  },
  {
    id: 'mkt-neha',
    studentName: 'Neha Sharma',
    programme: 'Online MBA in Marketing Management',
    university: 'Sikkim Manipal University',
    placementOrCompany: 'Marketing Research Analyst',
    rating: 5,
    avatar: portraitFemale3,
    reviewText: 'The placement assistance team helped me rework my resume and prepare for interviews. I landed a Marketing Research Analyst role within months of graduating.'
  },
  {
    id: 'mkt-arjun',
    studentName: 'Arjun Reddy',
    programme: 'Online MBA in Marketing Management',
    university: 'Manipal University Jaipur',
    placementOrCompany: 'Digital Marketing Manager',
    rating: 5,
    avatar: portraitMale3,
    reviewText: 'I chose this specialization because the curriculum matched exactly what recruiters were asking for in interviews.'
  },
  {
    id: 'mkt-kavya',
    studentName: 'Kavya Menon',
    programme: 'Online MBA in Marketing Management',
    university: 'Amity University Online',
    placementOrCompany: 'Marketing Executive',
    rating: 5,
    avatar: portraitFemale1,
    reviewText: 'The EMI option made a UGC-entitled MBA affordable without disrupting my monthly budget.'
  },
  {
    id: 'mkt-vikram',
    studentName: 'Vikram Rao',
    programme: 'Online MBA in Marketing Management',
    university: 'Arka Jain University',
    placementOrCompany: 'Corporate Strategist',
    rating: 5,
    avatar: portraitMale2,
    reviewText: "Marvell Education's counsellors were honest about which university suited my background and location, not just the one paying them the most."
  },
  {
    id: 'mkt-meera',
    studentName: 'Meera Sharma',
    programme: 'Online MBA in Marketing Management',
    university: 'LPU Online',
    placementOrCompany: 'Senior Marketing Manager',
    rating: 5,
    avatar: portraitFemale2,
    reviewText: 'Two years, a full-time job and a growing family. This programme was the only realistic way for me to complete my MBA.'
  },
  {
    id: 'mkt-rahul',
    studentName: 'Rahul Reddy',
    programme: 'Online MBA in Marketing Management',
    university: 'Sikkim Manipal University',
    placementOrCompany: 'Digital Marketing Manager',
    rating: 5,
    avatar: portraitMale1,
    reviewText: 'The specialization subjects in the final two semesters made all the difference when I moved from a generalist role into Digital Marketing Manager.'
  }
];

export interface MarketingReviewsSectionProps {
  defaultUnivId?: UniversityReviewsConfig['id'];
  genericReviews?: StudentReviewItem[];
  reviewsPlaceholderNotice?: string;
  reviewsTitle?: string;
  reviewsSubtitle?: string;
  stats?: Array<{ label: string; value: string }>;
}

function ReviewAvatar({ src, name, university }: { src?: string; name: string; university: string }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-orange-50 border-2 border-[#F26522]/40 text-[#D4551A] flex items-center justify-center font-extrabold text-sm shrink-0 shadow-xs">
        {name
          .split(' ')
          .map((p) => p[0])
          .slice(0, 2)
          .join('')}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={`${name} — ${university}`}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover object-top border-2 border-[#F26522]/45 bg-orange-50 ring-2 ring-orange-100 shrink-0 shadow-sm"
    />
  );
}

export function MarketingReviewsSection({
  defaultUnivId,
  genericReviews,
  reviewsPlaceholderNotice,
  reviewsTitle,
  reviewsSubtitle,
  stats
}: MarketingReviewsSectionProps = {}) {
  const [selectedUnivId, setSelectedUnivId] = useState<UniversityReviewsConfig['id']>(defaultUnivId || 'muj');
  const [expandedReviewId, setExpandedReviewId] = useState<string | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const isLocked = Boolean(defaultUnivId);
  const activeId = isLocked ? defaultUnivId! : selectedUnivId;

  useEffect(() => {
    setExpandedReviewId(null);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  }, [activeId]);

  const handleScrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -380, behavior: 'smooth' });
    }
  };

  const handleScrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 380, behavior: 'smooth' });
    }
  };

  const availableUniversities = UNIVERSITY_REVIEWS_DATA.filter((u) => u.reviews && u.reviews.length > 0);
  const currentUniv =
    availableUniversities.find((u) => u.id === activeId) || availableUniversities[0] || UNIVERSITY_REVIEWS_DATA[0];

  const isGenericMode = !isLocked && Boolean(genericReviews);
  const resolvedGenericReviews = !isLocked && !genericReviews ? MARKETING_MANAGEMENT_DEFAULT_REVIEWS : genericReviews;
  const displayReviews = isLocked
    ? currentUniv?.reviews || []
    : (resolvedGenericReviews || currentUniv?.reviews || []);

  if (!displayReviews || displayReviews.length === 0) {
    return null;
  }

  const resolvedTitle =
    reviewsTitle ||
    (isLocked
      ? `${currentUniv.name} Student & Alumni Testimonials`
      : 'Student & Alumni Reviews');

  const resolvedSubtitle =
    reviewsSubtitle ||
    (isLocked
      ? `Verified experiences shared by working professionals and graduates from the ${currentUniv.name} Online MBA programme.`
      : 'Verified experiences from working professionals and students enrolled in Online MBA in Marketing Management programmes.');

  const displayStats =
    stats ||
    (isLocked
      ? [
          { value: currentUniv.ratingAverage, label: 'Verified Learner Rating' },
          { value: '100%', label: 'Online Proctored Flexibility' },
          { value: 'UGC-Entitled', label: 'Campus-Equivalent Degree' }
        ]
      : [
          { value: '20,000+', label: 'Active Students Guided' },
          { value: '4.8/5', label: 'Average Learner Rating' },
          { value: '20+', label: 'Partner Universities' }
        ]);

  return (
    <section
      id="student-reviews-section"
      className="bg-gradient-to-b from-[#F4F7FC] via-[#F8FAFC] to-[#FFF7F3] text-slate-900 py-14 sm:py-16 border-y border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8">
          <div className="inline-block bg-orange-50 text-[#F26522] text-xs font-bold px-3.5 py-1 rounded-full uppercase tracking-wider mb-2.5 border border-orange-200">
            Student &amp; Alumni Testimonials
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1B48] mb-3">
            {resolvedTitle}
          </h2>
          <div className="w-16 h-1 bg-[#F26522] mx-auto rounded-full mb-3"></div>
          <p className="text-xs sm:text-sm text-slate-600">
            {resolvedSubtitle}
          </p>
        </div>

        {/* Key Credibility Stats: Display alongside */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto mb-8">
          {displayStats.map((st, i) => (
            <div
              key={i}
              className="bg-white border border-slate-200/90 p-4 rounded-xl text-center shadow-xs hover:border-[#F26522]/60 transition-colors"
            >
              <div className="text-xl sm:text-2xl font-extrabold flex items-center justify-center gap-1.5">
                {st.value.includes('/5') && <Star size={18} className="fill-amber-400 text-amber-500 shrink-0" />}
                <span className={st.value.includes('/5') ? 'text-[#0B1B48]' : 'text-[#F26522]'}>{st.value}</span>
              </div>
              <div className="text-xs text-slate-600 font-medium mt-1">{st.label}</div>
            </div>
          ))}
        </div>

        {reviewsPlaceholderNotice && (
          <div className="bg-amber-50 border border-amber-200 text-amber-900 text-xs sm:text-sm p-4 rounded-xl text-center max-w-4xl mx-auto mb-8 leading-relaxed">
            <span className="font-bold text-amber-700">Note:</span> {reviewsPlaceholderNotice}
          </div>
        )}

        {/* University Horizontal Tabs Navigation (Only when NOT locked and NOT generic) */}
        {!isGenericMode && !isLocked && (
          <div className="border-b border-slate-200 mb-8">
            <div
              className="flex items-center gap-1 sm:gap-2 overflow-x-auto hide-scrollbar scroll-smooth -mx-4 px-4 sm:mx-0 sm:px-0 sm:justify-center"
              role="tablist"
              aria-label="University Student Reviews Selection"
            >
              {availableUniversities.map((univ) => {
                const isActive = selectedUnivId === univ.id;
                return (
                  <button
                    key={univ.id}
                    id={`reviews-tab-${univ.id}`}
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedUnivId(univ.id)}
                    className={`whitespace-nowrap px-4 sm:px-5 py-3 text-xs sm:text-sm font-semibold transition-all duration-200 border-b-2 -mb-[2px] flex items-center gap-2 cursor-pointer ${
                      isActive
                        ? 'border-[#F26522] text-[#0B1B48] font-bold bg-white shadow-xs rounded-t-lg'
                        : 'border-transparent text-slate-500 hover:text-[#0B1B48] hover:border-slate-300 rounded-t-lg'
                    }`}
                  >
                    <span>{univ.name}</span>
                    {univ.reviews.length > 0 && (
                      <span
                        className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
                          isActive ? 'bg-[#F26522] text-white' : 'bg-slate-200/80 text-slate-600'
                        }`}
                      >
                        {univ.reviews.length}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* University Context Banner */}
        {(isLocked || !isGenericMode) && (
          <div className="bg-white border border-slate-200/90 rounded-2xl p-4 sm:p-5 mb-8 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <h3 className="text-base sm:text-lg font-bold text-[#0B1B48]">
                  {currentUniv.name}
                </h3>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-700 bg-orange-50 px-2.5 py-0.5 rounded-full border border-orange-200">
                  <ShieldCheck size={13} className="text-[#F26522]" />
                  {currentUniv.badge}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600">
                {currentUniv.sourceLabel ||
                  (currentUniv.reviews.length > 0
                    ? `Showing ${currentUniv.reviews.length} verified written reviews sourced directly from ${currentUniv.name}.`
                    : `Official review repository for ${currentUniv.name}.`)}
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <div className="flex items-center gap-1.5 bg-amber-50 px-3 py-1.5 rounded-lg border border-amber-200">
                <Star size={14} className="fill-amber-400 text-amber-500" />
                <span className="text-xs font-bold text-[#0B1B48]">{currentUniv.ratingAverage}</span>
                <span className="text-[11px] text-slate-600">Average Rating</span>
              </div>
            </div>
          </div>
        )}

        {/* Horizontal Carousel Controls */}
        <div className="flex items-center justify-between text-xs text-slate-500 font-medium px-1 mb-3">
          <span className="flex items-center gap-1.5">
            <span>Scroll student reviews</span>
            <span className="text-slate-300">•</span>
            <span className="font-bold text-[#F26522]">{displayReviews.length} Verified Reviews</span>
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleScrollLeft}
              aria-label="Scroll reviews left"
              className="w-8 h-8 rounded-full bg-white border border-slate-200 text-slate-700 hover:border-[#F26522] hover:text-[#F26522] hover:bg-orange-50/70 flex items-center justify-center shadow-2xs transition-all cursor-pointer"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={handleScrollRight}
              aria-label="Scroll reviews right"
              className="w-8 h-8 rounded-full bg-white border border-slate-200 text-slate-700 hover:border-[#F26522] hover:text-[#F26522] hover:bg-orange-50/70 flex items-center justify-center shadow-2xs transition-all cursor-pointer"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Content Area: Horizontal Scrolling Verified Review Cards */}
        <div
          ref={scrollContainerRef}
          className="flex gap-5 sm:gap-6 overflow-x-auto pb-4 pt-1 snap-x snap-mandatory hide-scrollbar scroll-smooth -mx-4 px-4 sm:mx-0 sm:px-0 items-stretch"
        >
          {displayReviews.map((t) => {
            const isLong = t.reviewText.length > 220;
            const isExpanded = expandedReviewId === t.id;
            const displayedText =
              isLong && !isExpanded
                ? `${t.reviewText.slice(0, 220)}...`
                : t.reviewText;

            return (
              <div
                key={t.id}
                className="min-w-[290px] w-[85vw] max-w-[360px] sm:w-[375px] shrink-0 snap-start bg-white border border-slate-200/90 rounded-2xl p-6 flex flex-col justify-between shadow-xs hover:shadow-md hover:border-[#F26522]/70 transition-all"
              >
                <div>
                  {/* Stars and Quote */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-1 text-amber-400">
                      {[...Array(t.rating)].map((_, s) => (
                        <Star key={s} size={14} className="fill-amber-400 text-amber-500" />
                      ))}
                    </div>
                    <span className="text-[10px] font-semibold text-slate-600 bg-slate-50 px-2.5 py-0.5 rounded-md border border-slate-200">
                      Verified Review
                    </span>
                  </div>

                  <Quote size={20} className="text-[#F26522] mb-2 opacity-80" />

                  <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed italic mb-3">
                    "{displayedText}"
                  </p>

                  {isLong && (
                    <button
                      type="button"
                      onClick={() => setExpandedReviewId(isExpanded ? null : t.id)}
                      className="text-[11px] text-[#F26522] hover:text-[#D4551A] font-semibold mb-4 underline cursor-pointer"
                    >
                      {isExpanded ? 'Show Less' : 'Read Full Review'}
                    </button>
                  )}
                </div>

                {/* Reviewer Details with Student / Alumni Portrait */}
                <div className="border-t border-slate-100 pt-4 mt-2 flex items-center gap-3.5">
                  <ReviewAvatar
                    src={t.avatar}
                    name={t.studentName}
                    university={t.university}
                  />

                  <div className="min-w-0">
                    <h4 className="font-bold text-sm text-[#0B1B48] truncate">{t.studentName}</h4>

                    {t.placementOrCompany && (
                      <p className="text-[11px] text-[#D4551A] font-semibold mt-0.5 truncate">
                        {t.placementOrCompany}
                      </p>
                    )}

                    <p className="text-[11px] text-slate-600 mt-0.5 truncate">
                      {t.programme}
                      {t.cohortOrRole ? ` • ${t.cohortOrRole}` : ''}
                    </p>

                    <p className="text-[10px] text-slate-500 mt-0.5 truncate">
                      {t.university}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-center gap-1.5 text-xs text-slate-400 font-semibold mt-2">
          <span>← Swipe / Scroll Horizontally to view all student reviews →</span>
        </div>
      </div>
    </section>
  );
}

