import React, { useState } from 'react';
import { Award, GraduationCap, CheckCircle2, Building, ShieldCheck, UserCheck } from 'lucide-react';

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
    summary: 'Lovely Professional University Online features live weekend lectures by top university faculty and masterclasses by industry practitioners.',
    faculty: [],
    isPlaceholder: true,
    placeholderNotice: 'Lovely Professional University Online conducts live weekend lectures with senior management faculty and masterclasses by industry experts. The specific departmental faculty directory for the current Online MBA cohort is currently being updated on the official university portal.'
  },
  {
    id: 'gla',
    name: 'GLA University',
    badge: 'NAAC A+ Accredited • UGC-Entitled',
    summary: 'GLA University Online features an experienced pool of doctorate and corporate faculty members conducting interactive virtual classrooms.',
    faculty: [],
    isPlaceholder: true,
    placeholderNotice: 'GLA University Online features an experienced pool of PhD faculty members and industry practitioners delivering live interactive lectures and case discussions. Individual faculty directory profiles for the Online MBA programme are currently being updated by the university academic board.'
  }
];

function FacultyAvatar({ src, alt, name }: { src?: string; alt: string; name: string }) {
  const [hasError, setHasError] = useState(false);

  // Extract cleaned initials from name
  const initials = name
    .split(' ')
    .filter((n) => !['Dr.', 'Prof', 'Prof.', 'Mr.', 'Ms.', 'Mrs.'].includes(n))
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
        referrerPolicy="no-referrer"
      />
    </div>
  );
}

interface MarketingFacultySectionProps {
  title?: string;
  subtitle?: string;
}

export function MarketingFacultySection({ title, subtitle }: MarketingFacultySectionProps = {}) {
  const [selectedUnivId, setSelectedUnivId] = useState<UniversityFacultyConfig['id']>('muj');

  const currentUniv = FACULTY_DATA.find((u) => u.id === selectedUnivId) || FACULTY_DATA[0];

  return (
    <section id="faculty-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
        <div className="inline-block bg-[#F26522]/10 text-[#F26522] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2">
          Academic Leadership
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1B48] mb-3">
          {title || "Learn From Faculty Who Bring the MBA Industry Into the Classroom"}
        </h2>
        <div className="w-16 h-1 bg-[#F26522] mx-auto rounded-full mb-3"></div>
        <p className="text-sm sm:text-base text-gray-600">
          {subtitle || "Guidance from PhD academicians, brand consultants, and industry practitioners across partner universities."}
        </p>
      </div>

      {/* University Horizontal Tabs Navigation */}
      <div className="border-b border-gray-200 mb-8">
        <div 
          className="flex items-center gap-1 sm:gap-2 overflow-x-auto hide-scrollbar scroll-smooth -mx-4 px-4 sm:mx-0 sm:px-0 sm:justify-center"
          role="tablist"
          aria-label="University Faculty Selection"
        >
          {FACULTY_DATA.map((univ) => {
            const isActive = selectedUnivId === univ.id;
            return (
              <button
                key={univ.id}
                id={`faculty-tab-${univ.id}`}
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedUnivId(univ.id)}
                className={`whitespace-nowrap px-4 sm:px-5 py-3 text-xs sm:text-sm font-semibold transition-all duration-200 border-b-2 -mb-[2px] flex items-center gap-2 cursor-pointer ${
                  isActive
                    ? 'border-[#F26522] text-[#0B1B48] font-bold bg-orange-50/50 rounded-t-lg shadow-xs'
                    : 'border-transparent text-gray-500 hover:text-[#0B1B48] hover:border-gray-300 rounded-t-lg'
                }`}
              >
                <span>{univ.name}</span>
                {univ.faculty.length > 0 && (
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
                      isActive ? 'bg-[#F26522] text-white' : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    {univ.faculty.length}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active University Context Banner */}
      <div className="bg-white rounded-xl border border-gray-200 p-4 sm:p-5 mb-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <h3 className="text-base sm:text-lg font-bold text-[#0B1B48]">
              {currentUniv.name}
            </h3>
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-gray-600 bg-gray-100 px-2.5 py-0.5 rounded-full border border-gray-200">
              <ShieldCheck size={13} className="text-[#F26522]" />
              {currentUniv.badge}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-gray-600">
            {currentUniv.summary}
          </p>
        </div>

        <div className="shrink-0">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-green-700 bg-green-50 px-3 py-1.5 rounded-lg border border-green-200">
            <CheckCircle2 size={14} />
            Verified Faculty Roster
          </span>
        </div>
      </div>

      {/* Content Area */}
      {currentUniv.isPlaceholder ? (
        /* Clean Coming Soon Placeholder for universities without individual profiles published */
        <div className="bg-white border border-dashed border-gray-300 rounded-2xl p-8 sm:p-12 text-center max-w-2xl mx-auto shadow-xs">
          <div className="w-14 h-14 rounded-2xl bg-orange-50 text-[#F26522] mx-auto flex items-center justify-center mb-4">
            <GraduationCap size={28} />
          </div>
          <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#C87A18] bg-amber-50 border border-amber-200 px-3 py-1 rounded-full mb-3">
            Academic Directory Notice
          </span>
          <h3 className="text-xl font-bold text-[#0B1B48] mb-2">
            Faculty Information Coming Soon
          </h3>
          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-6">
            {currentUniv.placeholderNotice}
          </p>
          <div className="inline-flex flex-wrap items-center justify-center gap-3 text-xs text-gray-600 font-medium bg-gray-50 p-3.5 rounded-xl border border-gray-200">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 size={14} className="text-green-600" /> UGC-Entitled Curriculum
            </span>
            <span className="text-gray-300">•</span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 size={14} className="text-green-600" /> PhD &amp; Industry Mentors
            </span>
            <span className="text-gray-300">•</span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 size={14} className="text-green-600" /> Live Weekend Sessions
            </span>
          </div>
        </div>
      ) : (
        /* Verified Faculty Cards Grid */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {currentUniv.faculty.map((member, index) => (
            <div
              key={`${currentUniv.id}-faculty-${index}`}
              className="group bg-white rounded-xl border border-gray-200 shadow-xs hover:shadow-md hover:border-[#F26522]/60 transition-all duration-200 overflow-hidden flex flex-col justify-between"
            >
              <div>
                <FacultyAvatar
                  src={member.image}
                  alt={`${member.name} - Faculty`}
                  name={member.name}
                />
                
                <div className="p-4 sm:p-5">
                  <h4 className="text-base font-bold text-[#0B1B48] group-hover:text-[#F26522] transition-colors leading-snug">
                    {member.name}
                  </h4>
                  <p className="text-xs font-semibold text-[#F26522] mt-1">
                    {member.designation}
                  </p>

                  {member.experience && (
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-medium text-gray-600 bg-gray-50 border border-gray-200 px-2 py-0.5 rounded-md mt-2">
                      <Award size={12} className="text-[#F26522] shrink-0" />
                      <span>{member.experience}</span>
                    </div>
                  )}

                  <p className="text-xs text-gray-600 leading-relaxed mt-3 line-clamp-4">
                    {member.background}
                  </p>
                </div>
              </div>

              <div className="px-4 sm:px-5 pb-4 pt-2 border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-500">
                <span className="font-medium text-gray-600 truncate">
                  {member.university}
                </span>
                <span className="text-[#F26522] font-semibold text-[10px] uppercase tracking-wider">
                  Verified
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Faculty Credentials Guarantee Bar */}
      <div className="mt-8 bg-gray-50 border border-gray-200 rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
        <div className="flex items-center gap-2">
          <UserCheck size={18} className="text-[#F26522] shrink-0" />
          <p className="text-xs text-gray-700 font-medium">
            All partner university faculty hold UGC-prescribed qualifications, doctoral degrees, or extensive corporate management leadership.
          </p>
        </div>
        <div className="text-xs text-gray-500 whitespace-nowrap">
          Live Interactive Masterclasses &amp; Doubt Sessions
        </div>
      </div>
    </section>
  );
}
