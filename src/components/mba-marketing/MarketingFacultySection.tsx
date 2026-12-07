import React, { useState, useRef, useEffect } from 'react';
import {
  Award,
  CheckCircle2,
  ShieldCheck,
  UserCheck,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Play,
  X,
  Maximize2,
  Video
} from 'lucide-react';
import { useModal } from '../../context/ModalContext';

interface FacultyMember {
  name: string;
  designation: string;
  experience?: string;
  youtubeId: string;
  videoTitle: string;
  videoBadge?: string;
  fallbackThumbnail?: string;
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
    summary:
      'Learn from renowned academicians and corporate consultants at the Centre for Distance and Online Education, Manipal University Jaipur.',
    faculty: [
      {
        name: 'Dr. Avnish Vijay',
        designation: 'Assistant Director & Associate Professor',
        experience: '25+ years of experience',
        youtubeId: 'yi2Z41tE8n4',
        videoTitle: 'How to Choose a Course or University — Dr. Avnish Vijay',
        videoBadge: 'FACULTY TALK',
        background:
          '25+ years of academic and administrative leadership at CDOE, Manipal University Jaipur.',
        university: 'Manipal University Jaipur'
      },
      {
        name: 'Dr. Priyanka Mathur',
        designation: 'Professor, Management & Analytics',
        experience: '15+ years of experience',
        youtubeId: 'cKJdLbVzk6A',
        videoTitle: '#StraightFromFaculty Ep. 3 — Dr. Priyanka Mathur (MUJ)',
        videoBadge: 'STRAIGHT FROM FACULTY',
        background:
          'Senior MUJ academician sharing how business analytics, data-driven strategy, and personalized models shape modern management decisions.',
        university: 'Manipal University Jaipur'
      },
      {
        name: 'Mr. Ravi Chaudhary',
        designation: 'Assistant Professor, MUJ CDOE',
        experience: '10+ years of experience',
        youtubeId: 'XTQAtj98j5g',
        videoTitle: 'Know Your Faculty — Mr. Ravi Chaudhary (MUJ)',
        videoBadge: 'KNOW YOUR FACULTY',
        background:
          'Dedicated MUJ faculty mentor guiding online learners through interactive sessions, conceptual mastery, and practical case applications.',
        university: 'Manipal University Jaipur'
      },
      {
        name: 'Dr. Shilpi Chakravarty',
        designation: 'Associate Professor',
        experience: '14+ years of experience',
        youtubeId: 'uBNI5yI4DuA',
        videoTitle: 'MUJ Faculty Panel — Leadership & Academic Perspectives',
        videoBadge: 'MUJ FACULTY PANEL',
        background:
          'Over 14 years of teaching and research experience in marketing, consumer behavior, and modern management practices.',
        university: 'Manipal University Jaipur'
      },
      {
        name: 'Dr. Durgesh Batra',
        designation: 'Professor',
        experience: '20+ years of experience',
        youtubeId: 'fGXLHiYTkNI',
        videoTitle: 'Academic Pedagogy & Live Lectures at MUJ Online',
        videoBadge: 'LECTURE WALKTHROUGH',
        background:
          '20+ years of academic excellence and leadership in corporate strategy, managerial economics, and marketing.',
        university: 'Manipal University Jaipur'
      },
      {
        name: 'Dr. Sudeshna Dutta',
        designation: 'Faculty Member, Online Manipal',
        experience: '12+ years of experience',
        youtubeId: 'lQBkR6mXC8c',
        videoTitle: 'Meet Our Faculty — Dr. Sudeshna Dutta',
        videoBadge: 'MEET OUR FACULTY',
        background:
          'Combines deep academic research with structured online pedagogy to mentor postgraduate professionals across management domains.',
        university: 'Manipal University Jaipur'
      },
      {
        name: 'Dr. Riddhi Shah Mundra',
        designation: 'Faculty Mentor & Case Educator',
        experience: '10+ years of experience',
        youtubeId: 'LfSx2JSNK5A',
        videoTitle: 'Know Your Faculty — Dr. Riddhi Shah Mundra',
        videoBadge: 'KNOW YOUR FACULTY',
        background:
          'Focuses on applied case-study instruction, real-world management scenarios, and interactive doubt-resolution sessions.',
        university: 'Manipal University Jaipur'
      },
      {
        name: 'Dr. Aruna Karthikeyan',
        designation: 'Assistant Professor',
        experience: '11+ years of experience',
        youtubeId: 'q5wXPxhjvkA',
        videoTitle: 'MUJ Faculty Roundtable — Balancing Work & Study',
        videoBadge: 'MUJ FACULTY PANEL',
        background:
          'Ph.D. in Management, MBA in HR & Marketing with research at IIT Madras; project coordinator for brand launch initiatives.',
        university: 'Manipal University Jaipur'
      }
    ]
  },
  {
    id: 'amity',
    name: 'Amity University Online',
    badge: "India's 1st Online University • UGC-Entitled",
    summary:
      'Distinguished faculty blending cutting-edge corporate exposure, marketing strategy, and academic research at Amity University Online.',
    faculty: [
      {
        name: 'Dr. Coral Jasmine Barboza',
        designation: 'Deputy Director & Associate Professor',
        experience: '10+ years of experience; PhD',
        youtubeId: '1jclL8Fwkxo',
        videoTitle: '2 Minutes with Dr. Coral Jasmine Barboza',
        videoBadge: 'INSIDE AMITY ONLINE',
        background:
          'PhD in General Management. Teaches Strategic and Marketing Management, and Organisational Behaviour. Research in AI in HR and digital transformation.',
        university: 'Amity University Online'
      },
      {
        name: 'Dr. Divya Bansal',
        designation: 'Deputy Director & Associate Professor',
        experience: '18+ years of experience; PhD',
        youtubeId: 'qtCMosEUNqI',
        videoTitle: '2 Minutes with Dr. Divya Bansal',
        videoBadge: 'INSIDE AMITY ONLINE',
        background:
          '18+ years in management education with expertise in marketing, entrepreneurship, business analytics, and emerging technologies.',
        university: 'Amity University Online'
      },
      {
        name: 'Dr. Sachit Paliwal',
        designation: 'Assistant Professor, Finance & Management',
        experience: '14+ years of experience; PhD & MBA',
        youtubeId: 'AxUq6no8Kc8',
        videoTitle: '2 Minutes with Sachit Paliwal',
        videoBadge: 'INSIDE AMITY ONLINE',
        background:
          'PhD and MBA in Finance, UGC-NET qualified in Commerce and Management, leading finance and management programs at Amity Online.',
        university: 'Amity University Online'
      },
      {
        name: 'Dr. Harshita Singh',
        designation: 'Assistant Professor, HRM',
        experience: '10+ years of experience; PhD',
        youtubeId: 'xFrb5I5SYPI',
        videoTitle: '2 Minutes with Dr. Harshita Singh',
        videoBadge: 'INSIDE AMITY ONLINE',
        background:
          'Specializes in Strategic HRM, industrial relations, and data-driven HR; published case studies in Richard Ivey and best paper award at XLRI.',
        university: 'Amity University Online'
      },
      {
        name: 'Asst. Prof. Kritika Mathur',
        designation: 'Assistant Professor, Digital Learning',
        experience: '8+ years of experience',
        youtubeId: 'nK_Ru2UmL-4',
        videoTitle: '2 Minutes with Asst. Prof. Kritika Mathur',
        videoBadge: 'INSIDE AMITY ONLINE',
        background:
          'Demonstrates interactive LMS tools, live session technologies, and AI-assisted student query resolution across online degree cohorts.',
        university: 'Amity University Online'
      },
      {
        name: 'Dr. Winnie Sharma',
        designation: 'Assistant Professor',
        experience: '11+ years of experience; PhD',
        youtubeId: 'LuYm-PN_6wU',
        videoTitle: '2 Minutes with Dr. Winnie Sharma',
        videoBadge: 'INSIDE AMITY ONLINE',
        background:
          'Champions Amity Online’s four-quadrant learning methodology integrating visual, audio, interactive, and textual resources.',
        university: 'Amity University Online'
      },
      {
        name: 'Prof. Neha Tandon',
        designation: 'Faculty Member, International Business',
        experience: '12+ years of experience',
        youtubeId: 'kpjEtHW4U9I',
        videoTitle: '2 Minutes with Prof. Neha Tandon',
        videoBadge: 'INSIDE AMITY ONLINE',
        background:
          'Leads industry-ready business modules and professional certification tracks designed to accelerate global corporate readiness.',
        university: 'Amity University Online'
      },
      {
        name: 'Prof. Abhinash Kumar',
        designation: 'Director, Amity Online',
        experience: '20+ years of academic leadership',
        youtubeId: 'FNI82Q7na8M',
        videoTitle: 'Inside Amity Online with Prof. Abhinash Kumar',
        videoBadge: 'LEADERSHIP TALK',
        background:
          'Academic director shaping India’s pioneering UGC-entitled online education ecosystem, industry partnerships, and flexible digital delivery.',
        university: 'Amity University Online'
      }
    ]
  },
  {
    id: 'smu',
    name: 'Sikkim Manipal University',
    badge: 'NAAC A+ Accredited • Pioneer in Online Education',
    summary:
      'Experienced academic mentors and industry educators at the Centre for Distance and Online Education, Sikkim Manipal University.',
    faculty: [
      {
        name: 'Ms. Sushmita Prasad',
        designation: 'Assistant Professor of Management',
        experience: 'Core Management Faculty',
        youtubeId: 'q3358hUyyIM',
        videoTitle: 'Meet Ms. Sushmita Prasad — SMU Online Faculty',
        videoBadge: 'SMU FACULTY SPOTLIGHT',
        background:
          'Assistant Professor at Sikkim Manipal University CDOE, teaching consumer behavior, retail marketing, and managerial fundamentals.',
        university: 'Sikkim Manipal University'
      },
      {
        name: 'Dr. Namita Mathur',
        designation: 'Senior Management Faculty, SMU',
        experience: '15+ years of experience',
        youtubeId: '1rTAfpXGN6s',
        videoTitle: 'Faculty Perspective on SMU MBA — Dr. Namita Mathur',
        videoBadge: 'FACULTY REVIEW',
        background:
          'Guides postgraduate learners on industry-aligned case frameworks, strategic management, and executive decision-making at SMU.',
        university: 'Sikkim Manipal University'
      },
      {
        name: 'Dr. Shanti Bansal',
        designation: 'Associate Professor, Management',
        experience: '14+ years of experience',
        youtubeId: '3jwLnBrKknU',
        videoTitle: 'SMU MBA Curriculum Insights — Dr. Shanti Bansal',
        videoBadge: 'FACULTY REVIEW',
        background:
          'Mentors working professionals through SMU’s flexible learning ecosystem, quantitative decision models, and continuous assessments.',
        university: 'Sikkim Manipal University'
      },
      {
        name: 'Dr. Anupam Kumar Pandey',
        designation: 'Associate Professor / Assistant Professor (SG)',
        experience: 'Senior Management Faculty',
        youtubeId: 'S0B62iqdxV4',
        videoTitle: 'Behind the Scenes of SMU Online Teaching',
        videoBadge: 'SMU ONLINE CDOE',
        background:
          'Senior faculty member at CDOE Sikkim Manipal University, guiding MBA candidates in managerial economics and quantitative analysis.',
        university: 'Sikkim Manipal University'
      },
      {
        name: 'Dr. Urgen Mangar',
        designation: 'Assistant Professor',
        experience: 'Core Faculty',
        youtubeId: 'eTneTvuIzCE',
        videoTitle: 'Get to Know the Faculty Behind the Podium',
        videoBadge: 'KNOW YOUR FACULTY',
        background:
          'Assistant Professor at Sikkim Manipal University, specializing in organizational behavior, business management, and strategic market development.',
        university: 'Sikkim Manipal University'
      },
      {
        name: 'Dr. Jagadish N. Sheth',
        designation: 'Distinguished Visiting Scholar',
        experience: 'Global Marketing Thought Leader',
        youtubeId: 'bjtwrAv_NbM',
        videoTitle: 'Knowledge Bite — Competitive Positioning of Brands',
        videoBadge: 'KNOWLEDGE BITE',
        background:
          'Renowned marketing scholar sharing executive insights on brand positioning, customer centricity, and global strategy for SMU learners.',
        university: 'Sikkim Manipal University'
      }
    ]
  },
  {
    id: 'shoolini',
    name: 'Shoolini University',
    badge: 'Top 100 NIRF Ranked • NAAC Accredited',
    summary:
      "Led by top business school deans and industry veterans from India's premier institutions and corporate management.",
    faculty: [
      {
        name: 'Prof. Atul Khosla',
        designation: 'Founder & Vice Chancellor',
        experience: 'ex-McKinsey | CEO Oliver Wyman | IIT Kanpur Alumnus',
        youtubeId: 'uewGNtoB8P8',
        videoTitle: 'Understanding the New-Age Shoolini MBA with Prof. Atul Khosla',
        videoBadge: 'VC MASTERCLASS',
        background:
          "Academic and institutional leader shaping Shoolini's practical, industry-focused MBA curriculum, Sprint business workshops, and global management pedagogy.",
        university: 'Shoolini University'
      },
      {
        name: 'Prof. Vajjhala Venkata Gopal',
        designation: 'Dean & President, Faculty of Management Sciences',
        experience: '40+ Years in Academia & Industry',
        youtubeId: 'pyWn3bgsuqs',
        videoTitle: 'Shoolini University Online Teaching & Pedagogy',
        videoBadge: 'ONLINE TEACHING DEMO',
        background:
          "Leadership across India's top business schools (Ex: VIT Business School, NMIMS Bangalore & IILM Lucknow). Focuses on ethics, sound business judgment, and managerial responsibility.",
        university: 'Shoolini University'
      },
      {
        name: 'Shoolini Online Faculty & Mentors',
        designation: 'Faculty of Management & Digital Learning',
        experience: 'Live Interactive Cohort Mentors',
        youtubeId: 'cp2s8Pp6ark',
        videoTitle: 'Online Faculty & Student Interaction Walkthrough',
        videoBadge: 'FACULTY INTERACTION',
        background:
          'Dedicated faculty team delivering live case discussions, career mentorship, and global QS-ranked academic rigor to online scholars.',
        university: 'Shoolini University'
      }
    ]
  },
  {
    id: 'lpu',
    name: 'LPU Online',
    badge: 'NAAC A++ Accredited • UGC-Entitled',
    summary:
      'Distinguished computer science academicians, management deans, and technology mentors at Lovely Professional University.',
    faculty: [
      {
        name: 'Dr. Rajesh Verma',
        designation: 'Senior Dean & Professor',
        experience: '22+ years of experience; PhD',
        youtubeId: 'OyxV7R1G4jU',
        videoTitle: 'Meet the Master — Dr. Rajesh Verma (LPU Online)',
        videoBadge: 'MEET THE MASTER',
        background:
          'Senior academic leader guiding interdisciplinary technology management, corporate internships, and industry placement linkages at LPU.',
        university: 'LPU Online'
      },
      {
        name: 'Prof. (Dr.) Rajeev Sobti',
        designation: 'Senior Dean & Professor, Computer Science',
        experience: '20+ years of experience; PhD',
        youtubeId: 'T23BqXg2pkg',
        videoTitle: 'Master Class by Prof. (Dr.) Rajeev Sobti',
        videoBadge: 'MASTERCLASS',
        background:
          'Leads cybersecurity, digital intelligence, and technical computing masterclasses empowering MCA & MBA learners with practical digital fluency.',
        university: 'LPU Online'
      },
      {
        name: 'Dr. P.P. Singh',
        designation: 'Senior Professor & Academic Leader',
        experience: '24+ years of experience; PhD',
        youtubeId: 'OHL3JcArZ2M',
        videoTitle: 'Meet the Master — Dr. P.P. Singh (LPU Online)',
        videoBadge: 'MEET THE MASTER',
        background:
          'Mentors postgraduate scholars on academic research, quantitative leadership, and career-oriented skill development at LPU Online.',
        university: 'LPU Online'
      },
      {
        name: 'Dr. Lovi Raj Gupta',
        designation: 'Pro Vice-Chancellor & Professor',
        experience: '25+ years of experience; PhD',
        youtubeId: 'j1O_SaYpSOU',
        videoTitle: 'Meet the Master — Dr. Lovi Raj Gupta (LPU Online)',
        videoBadge: 'MEET THE MASTER',
        background:
          'Champion of experiential computing, AI integration, and innovation-driven higher education for online university learners.',
        university: 'LPU Online'
      },
      {
        name: 'Prof. (Dr.) Vishal Sareen',
        designation: 'Professor & Subject Matter Expert',
        experience: '18+ years of experience; PhD',
        youtubeId: 'L8pNeUebNPs',
        videoTitle: 'Master Class by Prof. (Dr.) Vishal Sareen',
        videoBadge: 'MASTERCLASS',
        background:
          'Delivers high-impact masterclasses connecting analytical frameworks, corporate governance, and modern business transformation.',
        university: 'LPU Online'
      },
      {
        name: 'Dr. Harpal Thethi',
        designation: 'Executive Dean & Professor',
        experience: '20+ years of experience; PhD',
        youtubeId: 'IAhkYKJrAlg',
        videoTitle: 'Master Class by Dr. Harpal Thethi (LPU Online)',
        videoBadge: 'MASTERCLASS',
        background:
          'Leads student industry readiness, leadership mentoring, and career acceleration workshops across LPU Online degree programs.',
        university: 'LPU Online'
      }
    ]
  },
  {
    id: 'gla',
    name: 'GLA University',
    badge: 'NAAC A+ Accredited (3.46 CGPA) • UGC-Entitled',
    summary:
      'Distinguished academic leaders and management scholars at GLA University Centre for Distance & Online Education (CDOE).',
    faculty: [
      {
        name: 'Prof. (Dr.) Anoop Kumar Gupta',
        designation: 'Vice-Chancellor & Academic Director',
        experience: '22+ years of experience; PhD',
        youtubeId: 'miXujKsectU',
        videoTitle: 'Shaping the Future with AI — Prof. A. K. Gupta',
        videoBadge: 'VC KEYNOTE',
        background:
          'Vice-Chancellor and Chairperson of Academic Council at GLA University, leading online & distance management learning frameworks with extensive expertise in strategic management and corporate governance.',
        university: 'GLA University'
      },
      {
        name: 'Dr. Somesh Dhamija',
        designation: 'Professor & Dean',
        experience: '20+ years of experience; PhD',
        youtubeId: 'JwQ731IGg_I',
        videoTitle: 'GLA Online — Academic Orientation & Mentoring',
        videoBadge: 'ONLINE ORIENTATION',
        background:
          'Dean and Professor of Management at GLA University, specializing in marketing analytics, consumer decision models, and strategic brand management.',
        university: 'GLA University'
      },
      {
        name: 'Prof. Anurag Singh',
        designation: 'Director & Professor, Management',
        experience: '24+ years of experience; PhD',
        youtubeId: 'wrCrfngpsa0',
        videoTitle: 'GLA University Online Education Vision',
        videoBadge: 'PROGRAM LAUNCH',
        background:
          'Director at Institute of Business Management (IBM), GLA University with over two decades of experience in strategic management, institutional development, and corporate leadership.',
        university: 'GLA University'
      },
      {
        name: 'Dr. Utkal Khandelwal',
        designation: 'Professor & Head of Department',
        experience: '18+ years of experience; PhD',
        youtubeId: '5UcSaGkNWic',
        videoTitle: 'Academic Infrastructure & Research Excellence at GLA',
        videoBadge: 'ACADEMIC VISION',
        background:
          'Professor & Head at Institute of Business Management (IBM), GLA University, leading marketing management, consumer behavior research, and corporate strategy modules.',
        university: 'GLA University'
      },
      {
        name: 'Dr. Sucheta Agarwal',
        designation: 'Associate Professor, Management',
        experience: '15+ years of experience; PhD (IIT Roorkee)',
        youtubeId: 'SeraAtTaFAs',
        videoTitle: 'Leadership Perspective on Management Education',
        videoBadge: 'FACULTY INSIGHTS',
        background:
          'Associate Professor of Management specializing in Human Resource Management, Organizational Behavior, and Entrepreneurial Development with PhD from IIT Roorkee.',
        university: 'GLA University'
      },
      {
        name: 'Dr. Vikas Kumar Tripathi',
        designation: 'Professor, Marketing & Consumer Behavior',
        experience: '25+ years of experience; PhD',
        youtubeId: 'mL_6bHXUs7E',
        videoTitle: 'Innovation & Entrepreneurship Mentorship at GLA',
        videoBadge: 'ENTREPRENEURSHIP CELL',
        background:
          'Senior Professor specializing in digital marketing, consumer decision making, and service quality with over 70 research publications in premier indexed journals.',
        university: 'GLA University'
      }
    ]
  }
];

function FacultyVideoSlot({
  member,
  isPlaying,
  onPlayInline,
  onStopInline,
  onOpenTheater
}: {
  member: FacultyMember;
  isPlaying: boolean;
  onPlayInline: () => void;
  onStopInline: () => void;
  onOpenTheater: () => void;
}) {
  const [thumbSrc, setThumbSrc] = useState(
    `https://img.youtube.com/vi/${member.youtubeId}/hqdefault.jpg`
  );

  useEffect(() => {
    setThumbSrc(`https://img.youtube.com/vi/${member.youtubeId}/hqdefault.jpg`);
  }, [member.youtubeId]);

  if (isPlaying) {
    return (
      <div className="relative aspect-video w-full bg-slate-950 border-b border-gray-100 overflow-hidden">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${member.youtubeId}?autoplay=1&rel=0`}
          title={`${member.name} — ${member.videoTitle}`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="w-full h-full border-0"
        />
        <div className="absolute top-2 right-2 flex items-center gap-1.5 z-10">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpenTheater();
            }}
            aria-label="Open video in theater modal"
            title="Expand Video"
            className="w-7 h-7 rounded-md bg-black/75 hover:bg-[#F26522] text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <Maximize2 size={13} />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onStopInline();
            }}
            aria-label="Close inline video"
            title="Close Player"
            className="w-7 h-7 rounded-md bg-black/75 hover:bg-red-600 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X size={14} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onPlayInline}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onPlayInline();
        }
      }}
      aria-label={`Play faculty video for ${member.name}`}
      className="relative aspect-video w-full bg-slate-900 overflow-hidden border-b border-gray-100 cursor-pointer group/video"
    >
      <img
        src={thumbSrc}
        alt={`${member.name} — ${member.videoTitle}`}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => {
          const mq = `https://img.youtube.com/vi/${member.youtubeId}/mqdefault.jpg`;
          if (thumbSrc !== mq) {
            setThumbSrc(mq);
          }
        }}
        className="w-full h-full object-cover group-hover/video:scale-105 transition-transform duration-300"
      />

      {/* Scrim for high contrast badges + play button */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/30 group-hover/video:via-black/15 transition-colors flex items-center justify-center">
        <div className="w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-[#F26522] text-white flex items-center justify-center shadow-lg ring-4 ring-white/25 group-hover/video:scale-110 transition-transform duration-200">
          <Play size={20} className="fill-white ml-0.5" />
        </div>
      </div>

      {/* Top Series Badge */}
      {member.videoBadge && (
        <span className="absolute top-2.5 left-2.5 bg-[#0B1B48]/90 text-white text-[10px] font-extrabold px-2.5 py-1 rounded-md uppercase tracking-wider border border-white/15 backdrop-blur-2xs shadow-xs">
          {member.videoBadge}
        </span>
      )}

      {/* Top-Right Modal Expand Button */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onOpenTheater();
        }}
        aria-label={`Open ${member.name} video in theater view`}
        title="Open in Theater View"
        className="absolute top-2.5 right-2.5 w-7 h-7 rounded-md bg-black/60 hover:bg-[#F26522] text-white flex items-center justify-center border border-white/20 transition-colors cursor-pointer"
      >
        <Maximize2 size={12} />
      </button>

      {/* Bottom Video Caption */}
      <div className="absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between gap-2 pointer-events-none">
        <span className="text-[11px] font-semibold text-white bg-black/70 px-2.5 py-1 rounded-md border border-white/15 backdrop-blur-2xs truncate flex items-center gap-1.5">
          <Video size={11} className="text-[#FF8C5A] shrink-0" />
          <span className="truncate">{member.videoTitle}</span>
        </span>
      </div>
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
  const [playingCardKey, setPlayingCardKey] = useState<string | null>(null);
  const [theaterMember, setTheaterMember] = useState<FacultyMember | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const { openModal } = useModal();

  const isLocked = Boolean(universityId);
  const activeId = isLocked ? defaultId : selectedUnivId;
  const currentUniv = FACULTY_DATA.find((u) => u.id === activeId) || FACULTY_DATA[0];

  useEffect(() => {
    setPlayingCardKey(null);
  }, [activeId]);

  useEffect(() => {
    if (!theaterMember) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setTheaterMember(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [theaterMember]);

  const handleScrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -340, behavior: 'smooth' });
    }
  };

  const handleScrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 340, behavior: 'smooth' });
    }
  };

  if (!currentUniv || currentUniv.faculty.length === 0) {
    return null;
  }

  return (
    <section id="faculty-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 cv-auto">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-8">
        <div className="inline-block bg-[#FFF0EA] border border-[#FFC8B3] text-[#F26522] text-xs font-bold px-3.5 py-1 rounded-full uppercase tracking-wider mb-2.5 shadow-2xs">
          ACADEMIC LEADERSHIP • FACULTY VIDEOS
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1B48] mb-2.5 tracking-tight">
          {title || 'Learn From Faculty Who Bring Industry Leadership Into the Classroom'}
        </h2>
        <div className="w-12 h-1 bg-[#F26522] mx-auto rounded-full mb-3" />
        <p className="text-sm sm:text-base text-gray-600 mb-6 sm:mb-8">
          {subtitle ||
            'Watch faculty introductions, masterclasses, and academic walkthroughs directly from PhD professors and university leaders.'}
        </p>
      </div>

      {/* University Discovery Card (Only shown on generic pages, hidden on university-specific pages) */}
      {!isLocked && (
        <div className="bg-[#FFF6F2] border-2 border-[#FFC8B3] rounded-2xl p-4 sm:p-6 mb-7 shadow-2xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#F26522] text-white flex items-center justify-center shrink-0 shadow-xs">
                <Sparkles size={16} className="fill-white" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-extrabold text-[#0B1B48]">
                  Explore Faculty Videos by Partner University
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 mt-0.5">
                  Select a university below to watch faculty introductions, masterclasses &amp; academic leadership sessions.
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
      <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 mb-5 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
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
            Verified Faculty Videos
          </span>
        </div>
      </div>

      {/* Horizontal Carousel Controls */}
      <div className="flex items-center justify-between text-xs text-gray-500 font-medium px-1 mb-3">
        <span className="flex items-center gap-1.5">
          <Play size={12} className="text-[#F26522] fill-[#F26522]" />
          <span>Click any card to watch faculty video</span>
          <span className="text-gray-300">•</span>
          <span className="font-bold text-[#F26522]">{currentUniv.faculty.length} Faculty Videos</span>
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleScrollLeft}
            aria-label="Scroll faculty videos left"
            className="w-8 h-8 rounded-full bg-white border border-gray-200 text-gray-700 hover:border-[#F26522] hover:text-[#F26522] hover:bg-orange-50/60 flex items-center justify-center shadow-2xs transition-all cursor-pointer"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            onClick={handleScrollRight}
            aria-label="Scroll faculty videos right"
            className="w-8 h-8 rounded-full bg-white border border-gray-200 text-gray-700 hover:border-[#F26522] hover:text-[#F26522] hover:bg-orange-50/60 flex items-center justify-center shadow-2xs transition-all cursor-pointer"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      {/* Verified Faculty Video Cards Horizontal Scrollable List */}
      <div>
        <div
          ref={scrollContainerRef}
          className="flex overflow-x-auto gap-5 sm:gap-6 pb-4 -mx-4 px-4 sm:mx-0 sm:px-0 scroll-smooth snap-x snap-mandatory hide-scrollbar"
        >
          {currentUniv.faculty.map((member, index) => {
            const cardKey = `${currentUniv.id}-faculty-${index}`;
            const isPlaying = playingCardKey === cardKey;
            const isHighlighted = index === 1;

            return (
              <div
                key={cardKey}
                className={`group bg-white rounded-2xl overflow-hidden transition-all duration-200 flex flex-col justify-between shrink-0 w-[300px] sm:w-[335px] snap-start ${
                  isHighlighted || isPlaying
                    ? 'border-2 border-[#F26522] shadow-md'
                    : 'border border-gray-200 shadow-2xs hover:shadow-md hover:border-[#F26522]/50'
                }`}
              >
                <div>
                  <FacultyVideoSlot
                    member={member}
                    isPlaying={isPlaying}
                    onPlayInline={() => setPlayingCardKey(cardKey)}
                    onStopInline={() => setPlayingCardKey(null)}
                    onOpenTheater={() => {
                      setPlayingCardKey(null);
                      setTheaterMember(member);
                    }}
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
                  <button
                    type="button"
                    onClick={() => (isPlaying ? setPlayingCardKey(null) : setPlayingCardKey(cardKey))}
                    className="text-[#F26522] font-bold inline-flex items-center gap-1.5 hover:underline cursor-pointer"
                  >
                    <Play size={12} className="fill-[#F26522]" />
                    <span>{isPlaying ? 'Stop Video' : 'Watch Video'}</span>
                  </button>
                  <span className="font-medium text-gray-500 text-[11px] truncate max-w-[155px]">
                    {member.university}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
        <div className="flex items-center justify-center gap-1.5 text-xs text-gray-400 font-semibold mt-2">
          <span>← Swipe / Scroll Horizontally to watch all faculty videos →</span>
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

      {/* Theater Modal Player */}
      {theaterMember && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          onClick={() => setTheaterMember(null)}
        >
          <div
            className="bg-white rounded-2xl p-4 sm:p-6 max-w-2xl w-full relative shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <span className="inline-block text-[11px] font-bold text-[#F26522] uppercase tracking-wider mb-0.5">
                  {theaterMember.videoBadge || 'Verified Faculty Video'}
                </span>
                <h3 className="text-lg font-bold text-[#0B1B48]">
                  {theaterMember.name} — {theaterMember.designation}
                </h3>
                <p className="text-xs text-gray-500 mt-0.5">
                  {theaterMember.university} • {theaterMember.videoTitle}
                </p>
              </div>

              <button
                type="button"
                aria-label="Close faculty video modal"
                onClick={() => setTheaterMember(null)}
                className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <X size={18} />
              </button>
            </div>

            <div className="relative aspect-video bg-black rounded-xl overflow-hidden shadow-inner mb-4">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${theaterMember.youtubeId}?autoplay=1&rel=0`}
                title={`${theaterMember.name} Video`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>

            <p className="text-xs text-gray-600 leading-relaxed mb-4">
              {theaterMember.background}
            </p>

            <div className="flex items-center justify-between pt-3 border-t border-gray-100">
              <div className="flex items-center gap-1.5 text-xs text-gray-500">
                <CheckCircle2 size={14} className="text-green-600" />
                <span>Official university faculty &amp; academic session</span>
              </div>
              <button
                type="button"
                onClick={() => setTheaterMember(null)}
                className="px-4 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
              >
                Close Video
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
