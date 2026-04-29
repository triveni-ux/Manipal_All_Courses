export interface Course {
  id: string;
  slug: string;
  category: 'Management' | 'Information Technology' | 'Commerce' | 'Arts';
  degree: string;
  shortName: string;
  university: 'Manipal University Jaipur' | 'Sikkim Manipal University';
  universityCode: 'MUJ' | 'SMU';
  duration: string;
  fees: string;
  semesterFee?: string;
  rating: number;
  badge?: 'Most Popular' | 'Trending';
  specializations?: string[];
  eligibility: string;
  summary: string;
  image?: string;
  imagePosition?: string;
  imageFit?: 'cover' | 'contain';
  emi?: string;
  certificateImage?: string;
  brochureUrl?: string;
}

export const COURSES: Course[] = [
  {
    id: 'mba-muj',
    slug: '/management/online-mba-muj',
    category: 'Management',
    degree: 'Master of Business Administration',
    shortName: 'MBA',
    university: 'Manipal University Jaipur',
    universityCode: 'MUJ',
    duration: '24 months',
    fees: '1,80,000',
    semesterFee: '45,000',
    rating: 4.9,
    badge: 'Most Popular',
    eligibility: 'Bachelor\'s degree with min. 50% aggregate',
    summary: 'India\'s most popular online MBA — 2-year UGC-entitled program with 18+ specializations, live interactive sessions, and industry mentorship. Ideal for working professionals aiming to accelerate their careers.',
    image: 'https://marvelleducation.com/wp-content/uploads/mba-muj.webp',
    emi: '7,292',
    certificateImage: 'https://marvelleducation.com/wp-content/uploads/bba-certificate-muj.png',
    brochureUrl: 'https://marvelleducation.com/wp-content/uploads/MUJ-MBA.pdf.pdf'
  },
  {
    id: 'mba-smu',
    slug: '/management/online-mba-smu',
    category: 'Management',
    degree: 'Master of Business Administration',
    shortName: 'MBA',
    university: 'Sikkim Manipal University',
    universityCode: 'SMU',
    duration: '24 months',
    fees: '1,20,000',
    semesterFee: '30,000',
    rating: 4.5,
    badge: 'Trending',
    eligibility: 'Bachelor\'s degree with min. 45% aggregate',
    summary: 'Affordable dual-specialization MBA from a NAAC A+ university. Get two specializations for the price of one — ideal for professionals seeking broader business expertise without breaking the bank.',
    image: 'https://marvelleducation.com/wp-content/uploads/mba-smu.webp',
    emi: '4,583',
    certificateImage: 'https://marvelleducation.com/wp-content/uploads/ba-certificate-smu.png',
    brochureUrl: 'https://marvelleducation.com/wp-content/uploads/SMU-MBA.pdf.pdf'
  },
  {
    id: 'bba-muj',
    slug: '/management/online-bba-muj',
    category: 'Management',
    degree: 'Bachelor of Business Administration',
    shortName: 'BBA',
    university: 'Manipal University Jaipur',
    universityCode: 'MUJ',
    duration: '36 months',
    fees: '1,39,500',
    semesterFee: '23,250',
    rating: 4.7,
    eligibility: '10+2 or equivalent from a recognized board',
    summary: 'A future-ready 3-year undergraduate business degree offering a solid foundation in management, entrepreneurship, and leadership. Perfect for fresh graduates and young professionals.',
    image: 'https://marvelleducation.com/wp-content/uploads/bba-muj.webp',
    emi: '3,750',
    certificateImage: 'https://marvelleducation.com/wp-content/uploads/bba-certificate-muj.png',
    brochureUrl: 'https://marvelleducation.com/wp-content/uploads/BBA-MUJ.pdf.pdf'
  },
  {
    id: 'mca-muj',
    slug: '/it/online-mca-muj',
    category: 'Information Technology',
    degree: 'Master of Computer Applications',
    shortName: 'MCA',
    university: 'Manipal University Jaipur',
    universityCode: 'MUJ',
    duration: '24 months',
    fees: '1,58,000',
    rating: 4.8,
    badge: 'Most Popular',
    eligibility: 'BCA / B.Sc. (IT/CS) or any Bachelor\'s with Mathematics',
    summary: 'A cutting-edge 2-year MCA that prepares you for the most in-demand tech roles. Study Python, Java, Cloud, AI, and more through live classes and hands-on labs.',
    image: 'https://marvelleducation.com/wp-content/uploads/mca-muj-1.png',
    emi: '6,583',
    certificateImage: 'https://marvelleducation.com/wp-content/uploads/mca-certificate-muj.png',
    brochureUrl: 'https://marvelleducation.com/wp-content/uploads/MCA-MUJ.pdf.pdf'
  },
  {
    id: 'mca-smu',
    slug: '/it/online-mca-smu',
    category: 'Information Technology',
    degree: 'Master of Computer Applications',
    shortName: 'MCA',
    university: 'Sikkim Manipal University',
    universityCode: 'SMU',
    duration: '24 months',
    fees: '1,10,000',
    semesterFee: '27,500',
    rating: 4.6,
    eligibility: 'BCA / B.Sc. (IT/CS) or Bachelor\'s with Mathematics at 10+2 level',
    summary: 'An affordable, industry-aligned MCA from a pioneering online education university. Strong focus on core CS fundamentals, software engineering, and emerging technologies.',
    image: 'https://marvelleducation.com/wp-content/uploads/mca-smu.png',
    imagePosition: 'top',
    imageFit: 'contain',
    emi: '4,083',
    certificateImage: 'https://marvelleducation.com/wp-content/uploads/mca-certificate-smu.png',
    brochureUrl: 'https://marvelleducation.com/wp-content/uploads/MCA-SMU.pdf.pdf'
  },
  {
    id: 'bca-muj',
    slug: '/it/online-bca-muj',
    category: 'Information Technology',
    degree: 'Bachelor of Computer Applications',
    shortName: 'BCA',
    university: 'Manipal University Jaipur',
    universityCode: 'MUJ',
    duration: '36 months',
    fees: '1,39,500',
    semesterFee: '23,250',
    rating: 4.8,
    eligibility: '10+2 or equivalent; Mathematics at 10+2 level preferred',
    summary: 'Build a strong foundation in computer science with this 3-year UG program. Covers programming, web development, databases, networking, and emerging technologies.',
    image: 'https://marvelleducation.com/wp-content/uploads/ma-english-smu.jpg',
    emi: '3,875',
    certificateImage: 'https://marvelleducation.com/wp-content/uploads/BCA-scaled-1.png',
    brochureUrl: 'https://marvelleducation.com/wp-content/uploads/BCA-brochure-1.pdf.pdf'
  },
  {
    id: 'bcom-muj',
    slug: '/commerce/online-bcom-muj',
    category: 'Commerce',
    degree: 'Bachelor of Commerce',
    shortName: 'BCom',
    university: 'Manipal University Jaipur',
    universityCode: 'MUJ',
    duration: '36 months',
    fees: '99,000',
    rating: 4.6,
    eligibility: '10+2 (Commerce/Science/Arts) from a recognized board',
    summary: 'A comprehensive 3-year B.Com program covering accounting, taxation, financial management, and business law — designed for students seeking a strong commerce foundation.',
    image: 'https://marvelleducation.com/wp-content/uploads/bcom-muj.png',
    emi: '2,750',
    certificateImage: 'https://marvelleducation.com/wp-content/uploads/bcom-certificate-muj.webp',
    brochureUrl: 'https://marvelleducation.com/wp-content/uploads/Bcom-MUJ.pdf.pdf'
  },
  {
    id: 'bcom-smu',
    slug: '/commerce/online-bcom-smu',
    category: 'Commerce',
    degree: 'Bachelor of Commerce',
    shortName: 'BCom',
    university: 'Sikkim Manipal University',
    universityCode: 'SMU',
    duration: '36 months',
    fees: '75,000',
    rating: 4.5,
    eligibility: '10+2 from any recognized board',
    summary: 'One of the most affordable B.Com programs in India from a NAAC A+ university. Covers all core commerce subjects with flexible online learning.',
    image: 'https://marvelleducation.com/wp-content/uploads/bcom-smu.png',
    emi: '2,083',
    certificateImage: 'https://marvelleducation.com/wp-content/uploads/bcom-certificate-smu.png',
    brochureUrl: 'https://marvelleducation.com/wp-content/uploads/Bcom-Smu.pdf.pdf'
  },
  {
    id: 'mcom-muj',
    slug: '/commerce/online-mcom-muj',
    category: 'Commerce',
    degree: 'Master of Commerce',
    shortName: 'MCom',
    university: 'Manipal University Jaipur',
    universityCode: 'MUJ',
    duration: '24 months',
    fees: '1,08,000',
    rating: 4.2,
    eligibility: 'B.Com or equivalent Bachelor\'s degree',
    summary: 'Deepen your commerce expertise with advanced knowledge in financial analysis, corporate governance, and research methodology — ideal for commerce graduates and finance professionals.',
    image: 'https://marvelleducation.com/wp-content/uploads/mcom-muj.png',
    emi: '4,500',
    certificateImage: 'https://marvelleducation.com/wp-content/uploads/mcom-certificate-muj.webp',
    brochureUrl: 'https://marvelleducation.com/wp-content/uploads/Mcom.pdf.pdf'
  },
  {
    id: 'mcom-smu',
    slug: '/commerce/online-mcom-smu',
    category: 'Commerce',
    degree: 'Master of Commerce',
    shortName: 'MCom',
    university: 'Sikkim Manipal University',
    universityCode: 'SMU',
    duration: '24 months',
    fees: '75,000',
    rating: 4.2,
    eligibility: 'B.Com or equivalent Bachelor\'s degree',
    summary: 'An affordable MCom with a strong curriculum in advanced accounting and commerce research. Ideal for those pursuing CA, CMA, or academic careers.',
    image: 'https://marvelleducation.com/wp-content/uploads/ma-smu.png',
    emi: '3,125',
    certificateImage: 'https://marvelleducation.com/wp-content/uploads/mcom-certificate-smu.png',
    brochureUrl: 'https://marvelleducation.com/wp-content/uploads/MCom-SMU.pdf.pdf'
  },
  {
    id: 'ba-smu',
    slug: '/arts/online-ba-smu',
    category: 'Arts',
    degree: 'Bachelor of Arts',
    shortName: 'BA',
    university: 'Sikkim Manipal University',
    universityCode: 'SMU',
    duration: '36 months',
    fees: '75,000',
    rating: 4.5,
    badge: 'Most Popular',
    eligibility: '10+2 or equivalent from any recognized board',
    summary: 'A flexible and affordable 3-year BA program with multiple subject combinations. Perfect for learners passionate about humanities and social sciences.',
    image: 'https://marvelleducation.com/wp-content/uploads/ba-smu.jpg',
    emi: '2,083',
    certificateImage: 'https://marvelleducation.com/wp-content/uploads/ba-certificate-smu.png',
    brochureUrl: 'https://marvelleducation.com/wp-content/uploads/BA-Brochure.pdf.pdf'
  },
  {
    id: 'ma-english-smu',
    slug: '/arts/online-ma-english-smu',
    category: 'Arts',
    degree: 'Master of Arts in English',
    shortName: 'MA in English',
    university: 'Sikkim Manipal University',
    universityCode: 'SMU',
    duration: '24 months',
    fees: '75,000',
    rating: 4.4,
    badge: 'Most Popular',
    eligibility: 'Bachelor\'s degree with English as a major/elective subject',
    summary: 'Dive deep into English literature, linguistics, and criticism. This MA equips you for careers in education, content writing, journalism, and research.',
    image: 'https://marvelleducation.com/wp-content/uploads/ma-english-smu.jpg',
    emi: '3,125',
    certificateImage: 'https://marvelleducation.com/wp-content/uploads/ma-english-certificate-smu.png',
    brochureUrl: 'https://marvelleducation.com/wp-content/uploads/MA-SMU.pdf.pdf'
  },
  {
    id: 'ma-economics-muj',
    slug: '/arts/online-ma-economics-muj',
    category: 'Arts',
    degree: 'Master of Arts in Economics',
    shortName: 'MA in Economics',
    university: 'Manipal University Jaipur',
    universityCode: 'MUJ',
    duration: '24 months',
    fees: '80,000',
    rating: 4.2,
    eligibility: 'Bachelor\'s degree with Economics',
    summary: 'An analytically rigorous MA in Economics covering micro/macro theory, econometrics, public finance, and development economics. Ideal for civil service aspirants and policy researchers.',
    image: 'https://marvelleducation.com/wp-content/uploads/ma-economics-muj.png',
    emi: '3,333',
    certificateImage: 'https://marvelleducation.com/wp-content/uploads/MA-Economics-certificate-MUJ.png',
    brochureUrl: 'https://marvelleducation.com/wp-content/uploads/MA-in-Economics.pdf.pdf'
  },
  {
    id: 'ma-sociology-smu',
    slug: '/arts/online-ma-sociology-smu',
    category: 'Arts',
    degree: 'Master of Arts in Sociology',
    shortName: 'MA in Sociology',
    university: 'Sikkim Manipal University',
    universityCode: 'SMU',
    duration: '24 months',
    fees: '75,000',
    rating: 4.5,
    eligibility: 'Bachelor\'s degree (any discipline)',
    summary: 'Explore social structures, culture, and human behavior through this in-depth MA in Sociology. Suited for careers in social work, research, public policy, and education.',
    image: 'https://marvelleducation.com/wp-content/uploads/ma-sociology-smu.png',
    emi: '3,125',
    certificateImage: 'https://marvelleducation.com/wp-content/uploads/ma-sociology-certificate-smu.png',
    brochureUrl: 'https://marvelleducation.com/wp-content/uploads/MA-SMU.pdf.pdf'
  },
  {
    id: 'ma-political-science-smu',
    slug: '/arts/online-ma-political-science-smu',
    category: 'Arts',
    degree: 'Master of Arts in Political Science',
    shortName: 'MA in Political Science',
    university: 'Sikkim Manipal University',
    universityCode: 'SMU',
    duration: '24 months',
    fees: '75,000',
    rating: 4.4,
    eligibility: 'Bachelor\'s degree (any discipline)',
    summary: 'A rigorous MA covering political theory, international relations, governance, and public policy. Ideal for UPSC aspirants, political researchers, and NGO professionals.',
    image: 'https://marvelleducation.com/wp-content/uploads/ma-political-science-smu.png',
    emi: '3,125',
    certificateImage: 'https://marvelleducation.com/wp-content/uploads/ma-political-science-certifiacte-smu.png',
    brochureUrl: 'https://marvelleducation.com/wp-content/uploads/MA-SMU.pdf.pdf'
  },
  {
    id: 'ma-journalism-mass-communication-muj',
    slug: '/arts/online-ma-journalism-mass-communication-muj',
    category: 'Arts',
    degree: 'Master of Arts in Journalism & Mass Communication',
    shortName: 'MA in JMC',
    university: 'Manipal University Jaipur',
    universityCode: 'MUJ',
    duration: '24 months',
    fees: '80,000',
    rating: 4.2,
    eligibility: 'Bachelor\'s degree in any discipline',
    summary: 'Master storytelling, digital media, broadcast journalism, and public relations. This program prepares you for careers across media houses, PR firms, and content platforms.',
    image: 'https://marvelleducation.com/wp-content/uploads/ma-journalism-mass-communication-muj.png',
    imagePosition: 'center 40%',
    emi: '3,333',
    certificateImage: 'https://marvelleducation.com/wp-content/uploads/MA-Economics-certificate-MUJ.png',
    brochureUrl: 'https://marvelleducation.com/wp-content/uploads/MAJMC.pdf.pdf'
  }
];

export const COURSE_SPECIALIZATIONS: Record<string, string[]> = {
  "mba-muj": [
    "Finance", "Marketing", "Human Resources", "Operations Management",
    "Business Analytics", "IT & Fintech", "BFSI", "Retail Management",
    "Healthcare Management", "Logistics & Supply Chain"
  ],
  "mba-smu": [
    "Finance", "Marketing", "Human Resources", "Operations Management",
    "IT Management", "Logistics & Supply Chain"
  ],
  "bba-muj": [],
  "mca-muj": [
    "Cloud Computing", "Full Stack Development",
    "Data Science", "AI & Machine Learning", "Cybersecurity"
  ],
  "mca-smu": [
    "Software Engineering", "Cloud Computing", "Data Science"
  ],
  "bca-muj": [],
  "bcom-muj": [],
  "bcom-smu": [],
  "mcom-muj": [
    "Accounting & Finance", "Taxation", "Business Management"
  ],
  "mcom-smu": [
    "Accounting & Finance", "Taxation"
  ],
  "ba-smu": [
    "English + Political Science + Sociology",
    "Economics + Political Science + History",
    "English + Economics + Sociology"
  ],
  "ma-english-smu": [],
  "ma-economics-muj": [],
  "ma-sociology-smu": [],
  "ma-political-science-smu": [],
  "ma-journalism-mass-communication-muj": []
};
