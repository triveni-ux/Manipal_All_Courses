import React, { useState } from 'react';
import { Award, GraduationCap, CheckCircle2, Building, ShieldCheck, UserCheck, ArrowRight, ChevronRight, Sparkles } from 'lucide-react';
import { useModal } from '../../context/ModalContext';

interface FacultyMember {
  name: string;
  designation: string;
  experience?: string;
  image?: string;
  background: string;
  university: string;
}

interface UniversityFacultyConfig {
  id: 'muj' | 'amity' | 'smu' | 'shoolini' | 'lpu' | 'gla';
  name: string;
  badge: string;
  summary: string;
  faculty: FacultyMember[];
  isPlaceholder?: boolean;
  placeholderNotice?: string;
}

const FACULTY_DATA: UniversityFacultyConfig[] = [
  {
    id: 'muj',
    name: 'Manipal University Jaipur',
    badge: 'NAAC A+ Accredited • UGC-Entitled',
    summary: 'Learn from renowned academicians and corporate consultants at the Centre for Distance and Online Education, Manipal University Jaipur.',
    faculty: [
      {
        name: 'Dr. Shilpi Chakravarty',
        designation: 'Associate Professor',
        experience: '14+ years of experience',
        image: 'https://www.onlinemanipal.com/wp-content/uploads/2023/03/dr-shilpi-chakravarthy.png',
        background: 'Over 14 years of teaching and research experience in marketing, consumer behavior, and modern management practices.',
        university: 'Manipal University Jaipur'
      },
      {
        name: 'Dr. Avnish Vijay',
        designation: 'Assistant Director & Associate Professor',
        experience: '25+ years of experience',
        image: 'https://www.onlinemanipal.com/wp-content/uploads/2023/03/Dr.-Avnish-Vijay.png',
        background: '25+ years of academic and administrative leadership at CDOE, Manipal University Jaipur.',
        university: 'Manipal University Jaipur'
      },
      {
        name: 'Dr. Durgesh Batra',
        designation: 'Professor',
        experience: '20+ years of experience',
        image: 'https://www.onlinemanipal.com/wp-content/uploads/2023/03/Durgesh-Batra.png',
        background: '20+ years of academic excellence and leadership in corporate strategy, managerial economics, and marketing.',
        university: 'Manipal University Jaipur'
      },
      {
        name: 'Dr. Aruna Karthikeyan',
        designation: 'Assistant Professor',
        experience: '11+ years of experience',
        image: 'https://www.onlinemanipal.com/wp-content/uploads/2023/03/Faculty-15.png',
        background: 'Ph.D. in Management, MBA in HR & Marketing with research at IIT Madras; project coordinator for brand launch initiatives.',
        university: 'Manipal University Jaipur'
      },
      {
        name: 'Dr. Rohit Singh Tomar',
        designation: 'Associate Professor',
        experience: '21+ years of experience',
        image: 'https://www.onlinemanipal.com/wp-content/uploads/2023/03/dr-rohit-singh-tomar.png',
        background: '21+ years of management pedagogy, business research, and corporate consulting in strategic marketing.',
        university: 'Manipal University Jaipur'
      },
      {
        name: 'Dr. Mallika Ahuja',
        designation: 'Assistant Professor',
        experience: '6+ years of experience',
        image: 'https://www.onlinemanipal.com/wp-content/uploads/2023/03/Faculty-13.png',
        background: 'Ph.D., UGC-NET qualified; Course Coordinator at CDOE MUJ specializing in managerial economics and corporate finance.',
        university: 'Manipal University Jaipur'
      },
      {
        name: 'Dr. Kasinathan S',
        designation: 'Professor',
        experience: '13+ years of experience',
        image: 'https://www.onlinemanipal.com/wp-content/uploads/2023/03/dr-kashinath-s.png',
        background: '13+ years of experience in management education, research publications, and curriculum development.',
        university: 'Manipal University Jaipur'
      },
      {
        name: 'Dr. Surbhi Mathur',
        designation: 'Assistant Professor (Senior Scale)',
        experience: '17+ years of experience',
        image: 'https://www.onlinemanipal.com/wp-content/uploads/2023/03/dr-surabhi-mathur.png',
        background: '17+ years of academic experience mentoring management students in organizational behavior and marketing principles.',
        university: 'Manipal University Jaipur'
      }
    ]
  },
  {
    id: 'amity',
    name: 'Amity University Online',
    badge: "India's 1st Online University • UGC-Entitled",
    summary: 'Distinguished faculty blending cutting-edge corporate exposure, marketing strategy, and academic research at Amity University Online.',
    faculty: [
      {
        name: 'Dr. Coral Jasmine Barboza',
        designation: 'Deputy Director',
        experience: '10+ years of experience; PhD',
        image: 'https://static.amityonline.com/_s/Coral_Barboza_431bdc3292.webp',
        background: 'PhD in General Management. Teaches Strategic and Marketing Management, and Organisational Behaviour. Research in AI in HR and digital transformation.',
        university: 'Amity University Online'
      },
      {
        name: 'Dr. Divya Bansal',
        designation: 'Deputy Director',
        experience: '18+ years of experience; PhD',
        image: 'https://static.amityonline.com/_s/Divya_Bansal_a5042d169a.webp',
        background: '18+ years in management education with expertise in marketing, entrepreneurship, business analytics, and emerging technologies.',
        university: 'Amity University Online'
      },
      {
        name: 'Dr. Sachit Paliwal',
        designation: 'Associate Professor',
        experience: '14+ years of experience; PhD & MBA',
        image: 'https://static.amityonline.com/_s/sachit_paliwal_ae4bf7ed73.webp',
        background: 'PhD and MBA in Finance, UGC-NET qualified in Commerce and Management, leading finance and management programs at Amity Online.',
        university: 'Amity University Online'
      },
      {
        name: 'Dr. Sunil Kumar',
        designation: 'Associate Professor',
        experience: '11+ years of experience; PhD',
        image: 'https://static.amityonline.com/_s/sunil_kumar_35e3366dd3.webp',
        background: 'PhD in Management with industry background at Pepsi and Calpro in supply chain and quality; holds multiple publications and international patents.',
        university: 'Amity University Online'
      },
      {
        name: 'Dr. Mona Chaudhary',
        designation: 'Assistant Professor',
        experience: '9+ years of experience; MBA',
        image: 'https://static.amityonline.com/_s/Mona_a759d1ef3c_1ab8bcc0c1.webp',
        background: 'B.Com (Hons), MBA, and Diploma in Labour Laws. Teaches HRM, Organizational Behaviour, and conducts research on online business education.',
        university: 'Amity University Online'
      },
      {
        name: 'Dr. Rashmi Saxena',
        designation: 'Assistant Professor',
        experience: '14+ years of experience; PhD',
        image: 'https://static.amityonline.com/_s/Rashmi_8b49fa929f_0da32a8dc8.webp',
        background: '14 years of academic and corporate experience; blends business theory with practice to promote critical thinking and career readiness.',
        university: 'Amity University Online'
      },
      {
        name: 'Dr. Harshita Singh',
        designation: 'Assistant Professor',
        experience: '3+ years of experience; PhD',
        image: 'https://static.amityonline.com/_s/Harshita_bd9ce67ee3.webp',
        background: 'Specializes in Strategic HRM, industrial relations, and green HRM; published case studies in Richard Ivey and best paper award at XLRI.',
        university: 'Amity University Online'
      },
      {
        name: 'Dr. Sakshi Babbar',
        designation: 'Program Coordinator',
        experience: '13+ years of experience; PhD',
        image: 'https://static.amityonline.com/_s/shakshi_babbar_d1f71b025e.webp',
        background: 'PhD with expertise in Machine Learning, Data Science, and Generative AI, developing advanced analytics models and business applications.',
        university: 'Amity University Online'
      }
    ]
  },
  {
    id: 'smu',
    name: 'Sikkim Manipal University',
    badge: 'NAAC A+ Accredited • Pioneer in Distance/Online Education',
    summary: 'Experienced academic mentors and industry educators at the Centre for Distance and Online Education, Sikkim Manipal University.',
    faculty: [
      {
        name: 'Dr. Anupam Kumar Pandey',
        designation: 'Associate Professor / Assistant Professor (SG)',
        experience: 'Senior Management Faculty',
        image: 'https://www.onlinemanipal.com/wp-content/uploads/2023/06/DR.-ANUPAM-PANDEY.png.webp',
        background: 'Senior faculty member at CDOE Sikkim Manipal University, guiding MBA candidates in managerial economics and quantitative analysis.',
        university: 'Sikkim Manipal University'
      },
      {
        name: 'Dr. Urgen Mangar',
        designation: 'Assistant Professor',
        experience: 'Core Faculty',
        image: 'https://www.onlinemanipal.com/wp-content/uploads/2023/06/URGEN-MANGER-1.png',
        background: 'Assistant Professor at Sikkim Manipal University, specializing in organizational behavior, business management, and strategic market development.',
        university: 'Sikkim Manipal University'
      },
      {
        name: 'Ms. Tshering Ganden Bhutia',
        designation: 'Assistant Professor',
        experience: 'Management Faculty',
        image: 'https://www.onlinemanipal.com/wp-content/uploads/2023/06/TSHERING-GANDEN-BHUTIA-1.png',
        background: 'Assistant Professor at Sikkim Manipal University CDOE, teaching business communication and foundational managerial courses.',
        university: 'Sikkim Manipal University'
      },
      {
        name: 'Mr. Royal Moktan',
        designation: 'Assistant Professor',
        experience: 'Marketing Specialist',
        image: 'https://www.onlinemanipal.com/wp-content/uploads/2023/06/ROYAL-TAMANG.png',
        background: 'Assistant Professor at Sikkim Manipal University CDOE, specializing in marketing management, operations, and applied business case studies.',
        university: 'Sikkim Manipal University'
      },
      {
        name: 'Mr. Aranya Ghosh',
        designation: 'Assistant Professor',
        experience: 'Commerce & Management',
        image: 'https://www.onlinemanipal.com/wp-content/uploads/2023/06/ARANYA-GHOSH-1.png',
        background: 'Assistant Professor at Sikkim Manipal University with extensive academic teaching experience in management principles and economics.',
        university: 'Sikkim Manipal University'
      },
      {
        name: 'Dr. Aamir Aslam',
        designation: 'Adjunct Faculty',
        experience: 'Industry Practitioner',
        image: 'https://www.onlinemanipal.com/wp-content/uploads/2023/06/Aamir-aslam.png.webp',
        background: 'Adjunct Faculty at CDOE SMU, delivering industry-relevant guest masterclasses and digital marketing campaign critiques.',
        university: 'Sikkim Manipal University'
      },
      {
        name: 'Dr. Neeta Dhusia Sharma',
        designation: 'Professor (Adjunct)',
        experience: 'Distinguished Professor',
        image: 'https://www.onlinemanipal.com/wp-content/uploads/2023/06/SMU-Faculty-04-scaled.png',
        background: 'Senior Professor at CDOE Sikkim Manipal University, mentoring postgraduate candidates in strategic decision-making and business leadership.',
        university: 'Sikkim Manipal University'
      },
      {
        name: 'Ms. Sushmita Prasad',
        designation: 'Assistant Professor',
        experience: 'Faculty Member',
        image: 'https://www.onlinemanipal.com/wp-content/uploads/2023/06/SUSHMITA-PRASAD.png',
        background: 'Assistant Professor at Sikkim Manipal University CDOE, teaching consumer behavior, retail marketing, and managerial fundamentals.',
        university: 'Sikkim Manipal University'
      }
    ]
  },
  {
    id: 'shoolini',
    name: 'Shoolini University',
    badge: 'Top 100 NIRF Ranked • NAAC Accredited',
    summary: "Led by top business school deans and industry veterans from India's premier institutions and corporate management.",
    faculty: [
      {
        name: 'Prof Vajjhala Venkata Gopal',
        designation: 'Dean & President, Faculty of Management Sciences',
        experience: '40+ Years in Academia & Industry',
        image: 'https://shooliniuniversity.com/media/1785822714-Vajjhala.jpg',
        background: "Leadership across India's top business schools (Ex: VIT Business School, NMIMS Bangalore & IILM Lucknow). Focuses on ethics, sound business judgment, and managerial responsibility.",
        university: 'Shoolini University'
      },
      {
        name: 'Prof Atul Khosla',
        designation: 'Founder & Vice Chancellor',
        experience: 'ex-McKinsey | CEO Oliver Wyman | IIT Kanpur Alumnus',
        background: "Academic and institutional leader shaping Shoolini's practical, industry-focused MBA curriculum, Sprint business workshops, and global management pedagogy.",
        university: 'Shoolini University'
      }
    ]
  },
  {
    id: 'lpu',
    name: 'LPU Online',
    badge: 'NAAC A++ Accredited • UGC-Entitled',
    summary: 'Distinguished computer science academicians, software researchers, and technology mentors at Lovely Professional University.',
    faculty: [
      {
        name: 'Dr. Pawan Kumar',
        designation: 'Associate Professor & HOD',
        experience: '16+ years of experience; PhD',
        image: '/images/faculty/lpu_pawan.jpg',
        background: 'Head of Department at School of Computer Applications, leading cloud computing, machine learning, and enterprise software engineering modules.',
        university: 'LPU Online'
      },
      {
        name: 'Dr. Harpreet Kaur',
        designation: 'Professor, Computer Science',
        experience: '18+ years of experience; PhD',
        image: '/images/faculty/lpu_harpreet.jpg',
        background: 'Professor in Computer Science & Engineering, mentoring students in algorithms, data structures, and advanced software engineering methodologies.',
        university: 'LPU Online'
      },
      {
        name: 'Dr. Rahul Saha',
        designation: 'Associate Professor, Cybersecurity & Networks',
        experience: '14+ years of experience; PhD',
        image: '/images/faculty/lpu_rahul.jpg',
        background: 'Associate Professor specializing in network security, cryptographic protocols, cloud security architectures, and distributed systems.',
        university: 'LPU Online'
      },
      {
        name: 'Dr. Sangeeta Rai',
        designation: 'Assistant Professor, Computer Science',
        experience: '10+ years of experience; PhD',
        image: '/images/faculty/lpu_sangeeta.jpg',
        background: 'Assistant Professor specializing in web application architecture, object-oriented programming with Java/Python, and full-stack development.',
        university: 'LPU Online'
      },
      {
        name: 'Dr. Lokesh Jasrai',
        designation: 'Professor, Analytics & Technology',
        experience: '20+ years of experience; PhD',
        image: '/images/faculty/lpu_lokesh.jpg',
        background: 'Professor and textbook author on data analysis, specializing in predictive modeling, business analytics, and technology adoption.',
        university: 'LPU Online'
      },
      {
        name: 'Dr. Rajesh Verma',
        designation: 'Senior Dean & Professor',
        experience: '22+ years of experience; PhD',
        image: '/images/faculty/lpu_rajesh.jpg',
        background: 'Senior academic leader guiding interdisciplinary technology management, corporate internships, and industry placement linkages at LPU.',
        university: 'LPU Online'
      }
    ]
  },
  {
    id: 'gla',
    name: 'GLA University',
    badge: 'NAAC A+ Accredited (3.46 CGPA) • UGC-Entitled',
    summary: 'Distinguished academic leaders and management scholars at GLA University Centre for Distance & Online Education (CDOE).',
    faculty: [
      {
        name: 'Prof. (Dr.) Anoop Kumar Gupta',
        designation: 'Vice-Chancellor & Academic Director',
        experience: '22+ years of experience; PhD',
        image: '/images/faculty/gla_anoop.webp',
        background: 'Vice-Chancellor and Chairperson of Academic Council at GLA University, leading online & distance management learning frameworks with extensive expertise in strategic management and corporate governance.',
        university: 'GLA University'
      },
      {
        name: 'Dr. Somesh Dhamija',
        designation: 'Professor & Dean',
        experience: '20+ years of experience; PhD',
        image: '/images/faculty/gla_somesh.webp',
        background: 'Dean and Professor of Management at GLA University, specializing in marketing analytics, consumer decision models, and strategic brand management.',
        university: 'GLA University'
      },
      {
        name: 'Prof. Anurag Singh',
        designation: 'Director & Professor, Management',
        experience: '24+ years of experience; PhD',
        image: '/images/faculty/gla_anurag.png',
        background: 'Director at Institute of Business Management (IBM), GLA University with over two decades of experience in strategic management, institutional development, and corporate leadership.',
        university: 'GLA University'
      },
      {
        name: 'Dr. Utkal Khandelwal',
        designation: 'Professor & Head of Department',
        experience: '18+ years of experience; PhD',
        image: '/images/faculty/gla_utkal.jpg',
        background: 'Professor & Head at Institute of Business Management (IBM), GLA University, leading marketing management, consumer behavior research, and corporate strategy modules.',
        university: 'GLA University'
      },
      {
        name: 'Dr. Sucheta Agarwal',
        designation: 'Associate Professor, Management',
        experience: '15+ years of experience; PhD (IIT Roorkee)',
        image: '/images/faculty/gla_sucheta.png',
        background: 'Associate Professor of Management specializing in Human Resource Management, Organizational Behavior, and Entrepreneurial Development with PhD from IIT Roorkee.',
        university: 'GLA University'
      },
      {
        name: 'Dr. Vikas Kumar Tripathi',
        designation: 'Professor, Marketing & Consumer Behavior',
        experience: '25+ years of experience; PhD',
        image: '/images/faculty/gla_vikas.jpg',
        background: 'Senior Professor specializing in digital marketing, consumer decision making, and service quality with over 70 research publications in premier indexed journals.',
        university: 'GLA University'
      }
    ]
  }
];

function FacultyAvatar({ src, alt, name }: { src?: string; alt: string; name: string }) {
  const [hasError, setHasError] = useState(false);

  // Extract cleaned initials from name
  const initials = name
    .replace(/[()]/g, '')
    .split(' ')
    .filter((n) => !['Dr.', 'Dr', 'Prof', 'Prof.', 'Mr.', 'Ms.', 'Mrs.'].includes(n))
    .map((n) => n[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('');

  if (hasError || !src) {
    return (
      <div className="w-full h-52 bg-gradient-to-br from-slate-100 via-orange-50/40 to-slate-200 flex flex-col items-center justify-center p-4 border-b border-gray-100">
        <div className="w-16 h-16 rounded-full bg-[#0B1B48] text-white flex items-center justify-center font-bold text-lg shadow-sm">
          {initials || 'ME'}
        </div>
        <span className="text-[11px] text-gray-500 font-semibold mt-2.5 uppercase tracking-wider">
          Faculty Member
        </span>
      </div>
    );
  }

  return (
    <div className="w-full h-52 bg-gray-50 relative overflow-hidden flex items-center justify-center border-b border-gray-100">
      <img
        src={src}
        alt={alt}
        onError={() => setHasError(true)}
        className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
        loading="lazy"
        decoding="async"
        width="220"
        height="208"
        referrerPolicy="no-referrer"
      />
    </div>
  );
}

interface MarketingFacultySectionProps {
  title?: string;
  subtitle?: string;
  universityId?: string;
}

export function MarketingFacultySection({ title, subtitle, universityId }: MarketingFacultySectionProps = {}) {
  const normalizedUnivId = (universityId || '').toLowerCase();
  let defaultId: UniversityFacultyConfig['id'] = 'muj';
  if (normalizedUnivId.includes('gla')) defaultId = 'gla';
  else if (normalizedUnivId.includes('amity')) defaultId = 'amity';
  else if (normalizedUnivId.includes('smu') || normalizedUnivId.includes('sikkim')) defaultId = 'smu';
  else if (normalizedUnivId.includes('lpu') || normalizedUnivId.includes('lovely')) defaultId = 'lpu';
  else if (normalizedUnivId.includes('shoolini')) defaultId = 'shoolini';
  else if (normalizedUnivId.includes('muj') || normalizedUnivId.includes('manipal')) defaultId = 'muj';

  const [selectedUnivId, setSelectedUnivId] = useState<UniversityFacultyConfig['id']>(defaultId);
  const { openModal } = useModal();

  const isLocked = Boolean(universityId);
  const activeId = isLocked ? defaultId : selectedUnivId;
  const currentUniv = FACULTY_DATA.find((u) => u.id === activeId) || FACULTY_DATA[0];

  if (!currentUniv || currentUniv.faculty.length === 0) {
    return null;
  }

  return (
    <section id="faculty-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 cv-auto">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-8">
        <div className="inline-block bg-[#FFF0EA] border border-[#FFC8B3] text-[#F26522] text-xs font-bold px-3.5 py-1 rounded-full uppercase tracking-wider mb-2.5 shadow-2xs">
          ACADEMIC LEADERSHIP
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1B48] mb-2.5 tracking-tight">
          {title || "Learn From Faculty Who Bring the MBA Industry Into the Classroom"}
        </h2>
        <div className="w-12 h-1 bg-[#F26522] mx-auto rounded-full mb-3" />
        <p className="text-sm sm:text-base text-gray-600 mb-6 sm:mb-8">
          {subtitle || "Guidance from PhD academicians, brand consultants, and industry practitioners across partner universities."}
        </p>
      </div>

      {/* Intrusive University Discovery Card (Only shown on generic pages, hidden on university-specific pages) */}
      {!isLocked && (
        <div className="bg-[#FFF6F2] border-2 border-[#FFC8B3] rounded-2xl p-4 sm:p-6 mb-7 shadow-2xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#F26522] text-white flex items-center justify-center shrink-0 shadow-xs">
                <Sparkles size={16} className="fill-white" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-extrabold text-[#0B1B48]">
                  Explore Faculty by Partner University
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 mt-0.5">
                  Select a university below to view verified professors, doctoral scholars &amp; corporate practitioners.
                </p>
              </div>
            </div>
            <span className="text-xs font-bold text-[#F26522] bg-[#FFF0EA] border border-[#FFC8B3] px-3.5 py-1.5 rounded-full whitespace-nowrap shadow-2xs self-start sm:self-auto">
              {FACULTY_DATA.filter((u) => u.faculty.length > 0).length} Partner Universities Available
            </span>
          </div>

          {/* Prominent University Buttons */}
          <div 
            className="flex items-center gap-2.5 overflow-x-auto hide-scrollbar scroll-smooth py-1 -mx-2 px-2 sm:mx-0 sm:px-0"
            role="tablist"
            aria-label="University Faculty Selection"
          >
            {FACULTY_DATA.filter((u) => u.faculty.length > 0).map((univ) => {
              const isActive = selectedUnivId === univ.id;
              const facultyCount = univ.faculty.length;
              return (
                <button
                  key={univ.id}
                  id={`faculty-tab-${univ.id}`}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedUnivId(univ.id)}
                  className={`shrink-0 px-4 py-2.5 rounded-xl text-xs sm:text-sm transition-all duration-200 flex items-center gap-2 cursor-pointer ${
                    isActive
                      ? 'bg-[#F26522] text-white font-bold shadow-md scale-[1.01]'
                      : 'bg-white text-[#1E293B] font-semibold border border-gray-200 hover:border-[#FFC8B3] hover:text-[#F26522] hover:bg-orange-50/50 shadow-2xs'
                  }`}
                >
                  <span>{univ.name}</span>
                  {facultyCount > 0 && (
                    <span
                      className={`text-[11px] font-extrabold ${
                        isActive
                          ? 'bg-white text-[#F26522] w-5 h-5 rounded-full flex items-center justify-center ml-0.5'
                          : 'bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded-full ml-0.5'
                      }`}
                    >
                      {facultyCount}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Active University Context Banner */}
      <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 mb-6 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2.5 mb-1">
            <h3 className="text-base sm:text-lg font-extrabold text-[#0B1B48]">
              {currentUniv.name}
            </h3>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-700 bg-gray-50 border border-gray-200 px-3 py-1 rounded-full">
              <ShieldCheck size={14} className="text-[#F26522]" />
              {currentUniv.badge}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-gray-600 mt-1">
            {currentUniv.summary}
          </p>
        </div>

        <div className="shrink-0 flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3.5 py-1.5 rounded-lg">
            <CheckCircle2 size={14} className="text-emerald-600" />
            Verified Faculty Roster
          </span>
        </div>
      </div>

      {/* Content Area */}
      {/* Verified Faculty Cards Horizontal Scrollable List */}
      <div>
        <div className="flex overflow-x-auto gap-5 sm:gap-6 pb-4 -mx-4 px-4 sm:mx-0 sm:px-0 scroll-smooth snap-x snap-mandatory hide-scrollbar">
            {currentUniv.faculty.map((member, index) => {
              const isHighlighted = index === 1; // e.g. Dr. Avnish Vijay highlighted as shown in screenshot
              return (
                <div
                  key={`${currentUniv.id}-faculty-${index}`}
                  className={`group bg-white rounded-2xl overflow-hidden transition-all duration-200 flex flex-col justify-between shrink-0 w-[285px] sm:w-[310px] snap-start ${
                    isHighlighted
                      ? 'border-2 border-[#F26522] shadow-md'
                      : 'border border-gray-200 shadow-2xs hover:shadow-md hover:border-[#F26522]/50'
                  }`}
                >
                  <div>
                    <FacultyAvatar
                      src={member.image}
                      alt={`${member.name} - Faculty`}
                      name={member.name}
                    />
                    
                    <div className="p-4 sm:p-5">
                      <h4 className="text-base font-extrabold text-[#0B1B48] group-hover:text-[#F26522] transition-colors leading-snug">
                        {member.name}
                      </h4>
                      <p className="text-xs font-bold text-[#F26522] mt-1">
                        {member.designation}
                      </p>

                      {member.experience && (
                        <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-gray-600 bg-gray-50 border border-gray-200 px-2.5 py-1 rounded-md mt-2.5">
                          <Award size={12} className="text-[#F26522] shrink-0" />
                          <span>{member.experience}</span>
                        </div>
                      )}

                      <p className="text-xs text-gray-600 leading-relaxed mt-3 line-clamp-4">
                        {member.background}
                      </p>
                    </div>
                  </div>

                  <div className="px-4 sm:px-5 py-3.5 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500 mt-auto">
                    <span className="font-medium text-gray-600 truncate">
                      {member.university}
                    </span>
                    <span className="text-[#F26522] font-semibold text-[10px] uppercase tracking-wider">
                      Verified
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="flex items-center justify-center gap-1.5 text-xs text-gray-400 font-semibold mt-2">
            <span>← Swipe / Scroll Horizontally to view all faculty members →</span>
          </div>
        </div>

      {/* Faculty Credentials Guarantee Bar */}
      <div className="mt-8 bg-gray-50 border border-gray-200 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left shadow-2xs">
        <div className="flex items-center gap-2.5">
          <UserCheck size={20} className="text-[#F26522] shrink-0" />
          <p className="text-xs text-gray-700 font-medium">
            All partner university faculty hold UGC-prescribed qualifications, doctoral degrees, or extensive corporate management leadership.
          </p>
        </div>
        <div className="text-xs text-gray-500 font-semibold whitespace-nowrap">
          Live Interactive Masterclasses &amp; Doubt Sessions
        </div>
      </div>

      {/* Relevant CTA with Microtext after Faculty Section */}
      <div className="mt-8 text-center">
        <button
          onClick={() => openModal('faculty_counselor_guidance')}
          className="bg-[#0B1B48] hover:bg-[#1a2f6c] text-white px-7 py-3 rounded-lg font-bold text-xs sm:text-sm transition-all shadow-md hover:shadow-lg inline-flex items-center gap-2 cursor-pointer"
        >
          <span>Connect with Academic Advisors &amp; Faculty Mentors</span>
          <ArrowRight size={16} />
        </button>
        <p className="text-[11px] text-gray-500 font-medium mt-2">
          ⚡ 100% Free 1-on-1 Academic Counseling • Curriculum &amp; Faculty Guidance • No Spam
        </p>
      </div>
    </section>
  );
}
