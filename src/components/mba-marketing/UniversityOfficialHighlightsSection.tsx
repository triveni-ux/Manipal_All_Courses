import React from 'react';
import {
  Award,
  BookOpen,
  Bot,
  Briefcase,
  CheckCircle2,
  ClipboardCheck,
  Cpu,
  Globe,
  GraduationCap,
  Layers,
  Laptop,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
  ArrowRight
} from 'lucide-react';

export type UniversityHighlightsId = 'muj' | 'smu' | 'gla' | 'amity' | 'lpu' | 'arkajain';

interface OfficialStatBadge {
  value: string;
  label: string;
  detail: string;
}

interface OfficialEcosystemCard {
  icon: 'award' | 'book' | 'bot' | 'briefcase' | 'clipboard' | 'cpu' | 'globe' | 'grad' | 'layers' | 'laptop' | 'shield' | 'trending' | 'users';
  tag: string;
  title: string;
  description: string;
  bullets: string[];
}

interface UniversityOfficialConfig {
  id: UniversityHighlightsId;
  eyebrow: string;
  title: string;
  subtitle: string;
  stats: OfficialStatBadge[];
  cards: OfficialEcosystemCard[];
  ctaText: string;
  ctaSubtext: string;
}

const UNIVERSITY_OFFICIAL_DATA: Record<UniversityHighlightsId, UniversityOfficialConfig> = {
  muj: {
    id: 'muj',
    eyebrow: 'Official Portal Highlights • Online Manipal',
    title: 'MUJ Rankings, Coursera Access & 70:30 Evaluation Ecosystem',
    subtitle:
      'Key academic credentials, global upskilling partnerships, and assessment frameworks published on the official Manipal University Jaipur (Online Manipal) portal.',
    stats: [
      { value: '#58 NIRF', label: 'Among Indian Universities', detail: 'NIRF #81 Management • #98 Overall' },
      { value: '10,000+', label: 'Coursera Courses Included', detail: 'Paid Coursera access at zero extra cost' },
      { value: '70 : 30', label: 'Assessment Framework', detail: '70% Online Proctored TEE • 30% CIA' },
      { value: '1,50,000+', label: 'Manipal Global Alumni', detail: '70+ year Manipal educational legacy' }
    ],
    cards: [
      {
        icon: 'award',
        tag: 'Official Rankings',
        title: 'NIRF Ranked & Rajasthan’s 1st NAAC A+ University',
        description:
          'Manipal University Jaipur combines top-tier national rankings with statutory approvals trusted by corporate HR teams and international credential evaluators.',
        bullets: [
          'Ranked #58 among Universities and #81 in Management by NIRF',
          'NAAC A+ accredited university with UGC-entitled Online MBA',
          'WES evaluation eligible for global career and study pathways'
        ]
      },
      {
        icon: 'globe',
        tag: 'Coursera Advantage',
        title: 'Exclusive Access to 10,000+ Coursera Certifications',
        description:
          'Every enrolled MUJ Online MBA student receives complimentary paid access to Coursera alongside core semester coursework.',
        bullets: [
          'Earn global industry certificates in AI for Business, Data Science & Leadership',
          'Extend Coursera projects directly into MBA case studies and interview portfolios',
          'Build cross-functional skills without paying separate subscription fees'
        ]
      },
      {
        icon: 'clipboard',
        tag: 'Transparent Assessment',
        title: '70:30 Evaluation & Remote Proctored Examinations',
        description:
          'Structured continuous evaluation keeps working professionals on track without high-stakes rote memorization alone.',
        bullets: [
          '30% Continuous Internal Assessment (CIA) via digital assignments',
          '70% Term-End Examinations (TEE) combining MCQs & descriptive responses',
          'Minimum 40% pass requirement separately in both CA and TEE components'
        ]
      },
      {
        icon: 'grad',
        tag: 'Degree Equivalence',
        title: 'Campus-Equivalent Degree & Convocation Experience',
        description:
          'Graduating learners earn the same official Manipal University Jaipur MBA credential awarded to full-time campus cohorts.',
        bullets: [
          'Eligible to attend in-person convocation ceremony on campus or receive by post',
          'Optional campus immersion and student events like EKAM',
          'Dedicated academic mentor assigned from admission through graduation'
        ]
      }
    ],
    ctaText: 'Get MUJ Official Brochure & Coursera Guide',
    ctaSubtext: 'Includes semester curriculum, Coursera certification tracks, and fee schedule'
  },
  smu: {
    id: 'smu',
    eyebrow: 'Official Portal Highlights • Online Manipal',
    title: 'SMU Legacy, Dual-Track Matrix & AI-Enabled LMS Ecosystem',
    subtitle:
      'Verified academic advantages, digital learning infrastructure, and assessment standards from Sikkim Manipal University (established 1995).',
    stats: [
      { value: 'Estd. 1995', label: 'NAAC A+ & AIU Member', detail: '30 years of remote education pedigree' },
      { value: 'Dual MBA', label: 'Two Specializations Built-In', detail: 'Cross-functional tracks in Sem 3 & 4' },
      { value: '70 : 30', label: 'Assessment Architecture', detail: '70% Remote Proctored • 30% Assignments' },
      { value: '15–20 Hrs', label: 'Weekly Study Commitment', detail: 'Engineered for full-time professionals' }
    ],
    cards: [
      {
        icon: 'award',
        tag: 'Institutional Pedigree',
        title: 'NAAC A+ Accredited & AIU Member Legacy Since 1995',
        description:
          'Sikkim Manipal University carries nearly three decades of pioneering distance and online delivery credibility across India.',
        bullets: [
          'NAAC A+ accredited, UGC-entitled, and Association of Indian Universities (AIU) member',
          'Full degree equivalence with traditional on-campus postgraduate degrees',
          'Backed by the 1,50,000+ member Manipal Group global alumni network'
        ]
      },
      {
        icon: 'layers',
        tag: 'Dual Specialization Design',
        title: 'Mandatory Dual Specialization From 5 High-Demand Domains',
        description:
          'Unlike single-focus programmes, SMU’s curriculum trains managers across two distinct functions in Semesters 3 and 4.',
        bullets: [
          'Combine Finance, Marketing, HRM, Systems, or Operations & Supply Chain',
          'Stand out in corporate interviews with multi-functional management transcripts',
          'Aligned with global upskilling pathways available on the Online Manipal portal'
        ]
      },
      {
        icon: 'laptop',
        tag: '24/7 AI-Enabled LMS',
        title: 'Modern Digital Campus, E-Libraries & Discussion Forums',
        description:
          'Study around shifting work hours with uninterrupted access to live faculty classes, recorded sessions, and digital textbooks.',
        bullets: [
          '24/7 mobile and web access to recorded lectures and digital e-libraries',
          'Interactive peer and faculty discussion forums for quick concept clarity',
          'Light 15–20 hours/week pacing designed around working executives'
        ]
      },
      {
        icon: 'shield',
        tag: 'Assessment & Support',
        title: 'Flexible Remote-Proctored Exams & Dedicated Scholarships',
        description:
          'Complete internal quizzes, assignments, and proctored semester-end exams securely from your home desk.',
        bullets: [
          'Continuous formative quizzes & assignments paired with online proctored exams',
          'Placement assistance via resume clinics, mock interviews & virtual job fairs',
          'Up to 30% tuition scholarship for North-East / Sikkim learners & 20% for alumni'
        ]
      }
    ],
    ctaText: 'Request SMU Dual-Specialization Guide',
    ctaSubtext: 'Confirm North-East scholarship, alumni concession, and semester plan details'
  },
  gla: {
    id: 'gla',
    eyebrow: 'Official Portal Highlights • GLA University Online',
    title: 'GLA National Rankings, Global WES Recognition & Career LMS',
    subtitle:
      'Verified standings, international credential evaluations, and live-learning architecture published by GLA University Centre for Distance & Online Education.',
    stats: [
      { value: '#1 North India', label: 'Times B-School MBA Rank', detail: '#3 in India among Top 40 Private Univs' },
      { value: 'NAAC A+', label: '3.46 / 4.00 CGPA', detail: 'UGC-DEB Entitled & AICTE Approved' },
      { value: 'WES + IACBE', label: 'Global Recognition', detail: 'Valid for international job & PR evaluations' },
      { value: '100% Online', label: 'Merit-Based Admission', detail: 'No entrance exam • AI-proctored tests' }
    ],
    cards: [
      {
        icon: 'trending',
        tag: 'National Rankings',
        title: 'Times B-School Ranked #1 in North India & NAAC A+ (3.46)',
        description:
          'GLA University pairs one of the highest NAAC A+ scores in the region (3.46 CGPA) with top private-university MBA rankings.',
        bullets: [
          'Ranked #1 in North India & #3 in India (Top 40 Private Universities — Times B-School)',
          'UGC-DEB entitled and AICTE approved for professional MBA credibility',
          'Zero entrance exam required—merit-based admission for any recognized graduate'
        ]
      },
      {
        icon: 'globe',
        tag: 'Global Credibility',
        title: 'WES Recognized & Programmatically Aligned with IACBE',
        description:
          'Graduates targeting multinational careers or overseas immigration benefit from internationally recognized degree benchmarks.',
        bullets: [
          'WES (World Education Services) recognized for North America & global evaluations',
          'IACBE programmatic quality alignment for business and management outcomes',
          'Recognized alumni cohort across Deloitte, PepsiCo, EY, and leading enterprises'
        ]
      },
      {
        icon: 'laptop',
        tag: 'Industry Masterclasses',
        title: 'Live Weekend Faculty Classes + Recorded LMS Ecosystem',
        description:
          'Built for working professionals who need flexible evening/weekend engagement without compromising practical business cases.',
        bullets: [
          'Live faculty sessions blended with 24/7 self-paced recorded video modules',
          'Industry-led masterclasses bridging core management concepts with real business',
          'Managerial Aptitude courses embedded across all 4 semesters for interview readiness'
        ]
      },
      {
        icon: 'clipboard',
        tag: 'Career & Evaluation',
        title: 'Continuous Mentoring, Capstone & 70:30 Exam Structure',
        description:
          'Steady semester pacing eliminates travel to physical examination centres while reinforcing applied management research.',
        bullets: [
          'Structured internal assignments paired with AI-proctored online semester exams',
          'Final-semester research/capstone project tailored to your chosen specialization',
          'Dedicated placement cell support, mock interviews, and career mentorship'
        ]
      }
    ],
    ctaText: 'Download GLA Official Brochure & Rankings Sheet',
    ctaSubtext: 'Check 9 specializations, WES details, and merit-based admission criteria'
  },
  amity: {
    id: 'amity',
    eyebrow: 'Official Portal Highlights • Amity University Online',
    title: 'QS Global Rankings, Prof. AMI AI Tutor & Hybrid Resource Stack',
    subtitle:
      'Distinctive academic features, international accreditations, and multi-format study tools directly from Amity University Online.',
    stats: [
      { value: 'QS Top 10', label: 'Asia-Pacific Online MBA', detail: 'India’s only QS-ranked Online MBA' },
      { value: 'WASC + QAA', label: 'Global Accreditations', detail: 'USA (WASC), UK (QAA) & WES recognized' },
      { value: 'Prof. AMI', label: 'AI-Powered Tutor', detail: '24/7 GPT-4 learning & doubt companion' },
      { value: '450+ Partners', label: 'Virtual Job Fairs', detail: '360° career assistance & hiring drives' }
    ],
    cards: [
      {
        icon: 'award',
        tag: 'Global Recognition',
        title: 'QS Asia-Pacific Top 10 & WASC / QAA / WES Credentials',
        description:
          'Amity Online holds rare international accreditations that empower graduates pursuing multinational careers or global migration.',
        bullets: [
          'Ranked among QS World University Rankings Top 10 Online MBAs in Asia-Pacific',
          'WASC (USA) and QAA (UK) accredited with WES recognition for Canada & US',
          'UGC-DEB entitled & NAAC A+ accredited Indian postgraduate degree'
        ]
      },
      {
        icon: 'bot',
        tag: 'Prof. AMI AI Companion',
        title: '24/7 AI Learning Mentor Powered by ChatGPT-4 Tech',
        description:
          'Inside the Amigo LMS, Prof. AMI acts as a round-the-clock virtual mentor so learners never stay stuck between live classes.',
        bullets: [
          'Instant 24/7 conceptual explanations and personalized study nudges',
          'AI Tools & Applications + Digital Marketing embedded in Semester 4 core',
          'Interactive progress dashboards tailored for busy working schedules'
        ]
      },
      {
        icon: 'book',
        tag: 'Multi-Format Delivery',
        title: 'Physical Books Delivered Home + Audiobooks & Flipbooks',
        description:
          'Study however you learn best—whether reading printed textbooks at your desk or listening to audiobooks during a commute.',
        bullets: [
          'Printed physical study books shipped directly alongside digital e-books & flipbooks',
          'Recorded HD lectures, live weekend classes with global faculty & case studies',
          'Optional on-campus immersion & networking events for blended peer connections'
        ]
      },
      {
        icon: 'briefcase',
        tag: 'Career & Placements',
        title: 'Virtual Job Fairs & 450+–600+ Hiring Partner Network',
        description:
          '360-degree career support connects graduates with active corporate recruiters across consulting, IT, fintech, and BFSI.',
        bullets: [
          'Regular Virtual Job Fairs & AI-matched Easy-Apply career portal access',
          'Specialized tracks including ACCA International Finance & Career Restart for Women',
          'Resume workshops, curated internships, and mock interview panels'
        ]
      }
    ],
    ctaText: 'Explore Amity Global Brochure & Specializations',
    ctaSubtext: 'Compare all 14 tracks, ACCA exemptions, and WASC/WES documentation'
  },
  lpu: {
    id: 'lpu',
    eyebrow: 'Official Portal Highlights • LPU Online',
    title: 'NIRF 31st Ranking, e-Connect LMS & PEP Career Framework',
    subtitle:
      'Verified national rankings, digital learning infrastructure, and placement-enhancement initiatives directly from LPU Online.',
    stats: [
      { value: 'NAAC A++', label: 'Score 3.68 / 4.00', detail: 'Highest NAAC grade in partner cohort' },
      { value: '#31 NIRF', label: 'Universities in India', detail: 'Across all Govt & Private Universities' },
      { value: 'e-Connect', label: '24/7 Digital LMS Portal', detail: 'Live weekend classes + recorded archive' },
      { value: '10,000+', label: 'LinkedIn Learning Courses', detail: 'Included complimentary with MBA' }
    ],
    cards: [
      {
        icon: 'award',
        tag: 'Elite Accreditation',
        title: 'NAAC A++ (3.68/4) & NIRF Rank 31 Across India',
        description:
          'Lovely Professional University delivers one of the strongest institutional credentials in Indian higher education alongside AICTE approval.',
        bullets: [
          'NAAC A++ accreditation with an exceptional 3.68 out of 4.00 score',
          'Ranked 31st among all Government & Private Universities in India by NIRF',
          'Both UGC-entitled and AICTE-approved Online MBA degree'
        ]
      },
      {
        icon: 'laptop',
        tag: 'LPU e-Connect Portal',
        title: 'Unified 24/7 Digital Campus & 8–10 Hr/Week Schedule',
        description:
          'Engineered on the LPU e-Connect LMS so working professionals can seamlessly attend live weekend lectures and track every deadline.',
        bullets: [
          'Live interactive weekend faculty classes with full recorded archive',
          'Only 8–10 recommended study hours per week—sustainable alongside full-time work',
          'Centralized assignment submission, announcements, and exam scheduling'
        ]
      },
      {
        icon: 'trending',
        tag: 'PEP Career Readiness',
        title: 'Professional Enhancement Program (PEP) & Drives',
        description:
          'LPU integrates dedicated Professional Enhancement modules to elevate aptitude, communication, and corporate interview readiness.',
        bullets: [
          'Targeted training in analytical aptitude, soft skills & executive communication',
          'Mock interviews, resume refinement, and virtual placement drives',
          'Access to 500+ hiring partners across IT, BFSI, analytics, e-commerce & consulting'
        ]
      },
      {
        icon: 'users',
        tag: 'LinkedIn Learning + IIM Experts',
        title: '10,000+ LinkedIn Learning Courses & Expert Masterclasses',
        description:
          'Go far beyond textbook syllabi with global skill certifications and masterclasses hosted by corporate leaders and premier faculty.',
        bullets: [
          'Complimentary LinkedIn Learning subscription covering AI, finance, analytics & tech',
          'Interactive guest lectures and masterclasses featuring industry & IIM experts',
          'Choice of 12 specializations available in Single or Dual Specialization mode'
        ]
      }
    ],
    ctaText: 'Get LPU Online Syllabus & EMI Breakdown',
    ctaSubtext: 'Zero-cost EMI options & complete single/dual specialization roadmap'
  },
  arkajain: {
    id: 'arkajain',
    eyebrow: 'Official Portal Highlights • Arka Jain University Online',
    title: 'JGI Group Legacy, Future-Ready AI Core & 30:70 Assessment',
    subtitle:
      'Verified academic structure, generative AI foundation modules, and SWAYAM LMS delivery from Arka Jain University, Jamshedpur.',
    stats: [
      { value: 'JGI Group', label: 'NAAC A Accredited', detail: 'UGC-Entitled • Jamshedpur, Jharkhand' },
      { value: 'Gen AI Core', label: 'Sem 1 & Sem 2 AI Modules', detail: 'Generative AI + Business Analytics' },
      { value: '30 : 70', label: 'Evaluation Structure', detail: '30% Continuous Assessment • 70% End-Term' },
      { value: 'SWAYAM LMS', label: '24/7 Digital Access', detail: 'Live classes + recorded lectures + EMI' }
    ],
    cards: [
      {
        icon: 'shield',
        tag: 'Institutional Clarity',
        title: 'Backed by the JGI Group & NAAC A Accreditation',
        description:
          'Part of the respected JGI (Jain Group of Institutions) cluster, Arka Jain University delivers an accessible UGC-entitled Online MBA from Jamshedpur.',
        bullets: [
          'NAAC A accredited university with UGC-entitled 4-semester MBA programme',
          'Accessible zero-cost EMI and semester-paced financing tailored for working adults',
          'Open to graduating final-semester students to reduce transition gaps'
        ]
      },
      {
        icon: 'cpu',
        tag: 'AI-Integrated Core',
        title: 'Generative AI & Business Analytics Built Into Core Terms',
        description:
          'Unlike legacy syllabi that treat AI as an optional elective, Arka Jain builds AI literacy into foundation semesters for all learners.',
        bullets: [
          'Semester 1 core includes "Generative AI for Online Learners"',
          'Semester 2 core covers "Business Analytics & AI" for data-driven decisions',
          'Applies across all 7 career specializations including Data Analytics & AI'
        ]
      },
      {
        icon: 'laptop',
        tag: 'SWAYAM Digital LMS',
        title: 'Live Instructor Classes + Self-Paced E-Resources',
        description:
          'Delivered on the SWAYAM-aligned LMS platform combining interactive faculty teaching with round-the-clock digital study archives.',
        bullets: [
          '24/7 access to recorded video lectures, e-books, and digital study dashboards',
          'Weekly interactive sessions and approachable mentor doubt-resolution support',
          'Practical Semester 4 Master’s Thesis or Industry Capstone Project'
        ]
      },
      {
        icon: 'clipboard',
        tag: 'Assessment & Pathways',
        title: 'Balanced 30:70 Evaluation & Twice-Yearly Proctored Exams',
        description:
          'Continuous assignments ensure steady progress before taking online proctored semester-end assessments from home.',
        bullets: [
          '30% Continuous Internal Evaluation (CIA) through semester assignments',
          '70% Online Proctored End-Term Examination (SEE) conducted biannually',
          'Communication and employability inputs aligned with Finance, IT, BFSI & Consulting'
        ]
      }
    ],
    ctaText: 'Request Arka Jain Syllabus & EMI Details',
    ctaSubtext: 'Speak with an advisor on specialization selection & final-sem eligibility'
  }
};

function renderIcon(name: OfficialEcosystemCard['icon']) {
  const cls = 'w-5 h-5 text-[#F26522] shrink-0';
  switch (name) {
    case 'award':
      return <Award className={cls} />;
    case 'book':
      return <BookOpen className={cls} />;
    case 'bot':
      return <Bot className={cls} />;
    case 'briefcase':
      return <Briefcase className={cls} />;
    case 'clipboard':
      return <ClipboardCheck className={cls} />;
    case 'cpu':
      return <Cpu className={cls} />;
    case 'globe':
      return <Globe className={cls} />;
    case 'grad':
      return <GraduationCap className={cls} />;
    case 'layers':
      return <Layers className={cls} />;
    case 'laptop':
      return <Laptop className={cls} />;
    case 'shield':
      return <ShieldCheck className={cls} />;
    case 'trending':
      return <TrendingUp className={cls} />;
    case 'users':
      return <Users className={cls} />;
    default:
      return <Sparkles className={cls} />;
  }
}

export interface UniversityOfficialHighlightsSectionProps {
  universityId: UniversityHighlightsId;
  onOpenLeadModal: (trigger: string, title?: string, subtitle?: string) => void;
}

export function UniversityOfficialHighlightsSection({
  universityId,
  onOpenLeadModal
}: UniversityOfficialHighlightsSectionProps) {
  const data = UNIVERSITY_OFFICIAL_DATA[universityId];
  if (!data) return null;

  return (
    <section className="py-14 sm:py-16 bg-[#FAFAFA] border-y border-gray-200 cv-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#F26522] bg-orange-50 border border-orange-200 px-3.5 py-1 rounded-full mb-3">
            <ShieldCheck className="w-3.5 h-3.5" />
            {data.eyebrow}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1B48] tracking-tight">
            {data.title}
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 mt-2.5 leading-relaxed">
            {data.subtitle}
          </p>
        </div>

        {/* 4 Official Verification Stat Tiles */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {data.stats.map((stat, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 shadow-2xs hover:border-[#F26522]/60 transition-colors"
            >
              <div className="text-xl sm:text-2xl font-extrabold text-[#0B1B48] tracking-tight">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm font-bold text-[#F26522] mt-1">
                {stat.label}
              </div>
              <div className="text-[11px] text-gray-500 mt-1 leading-snug">
                {stat.detail}
              </div>
            </div>
          ))}
        </div>

        {/* 4 Official Ecosystem Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {data.cards.map((card, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-gray-200 p-6 shadow-xs hover:shadow-md hover:border-[#F26522]/40 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-xl bg-orange-50 border border-orange-100 flex items-center justify-center shrink-0">
                      {renderIcon(card.icon)}
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#F26522]">
                      {card.tag}
                    </span>
                  </div>
                </div>

                <h3 className="text-base sm:text-lg font-extrabold text-[#0B1B48] mb-2">
                  {card.title}
                </h3>

                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-4">
                  {card.description}
                </p>
              </div>

              <ul className="space-y-2 pt-3 border-t border-gray-100">
                {card.bullets.map((bullet, bIdx) => (
                  <li key={bIdx} className="flex items-start gap-2 text-xs text-gray-700 leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Call to Action Strip */}
        <div className="bg-gradient-to-r from-[#0B1B48] via-[#10245C] to-[#0B1B48] rounded-2xl p-6 sm:p-8 text-white flex flex-col md:flex-row items-center justify-between gap-5 shadow-md">
          <div className="text-center md:text-left">
            <h3 className="text-base sm:text-lg font-extrabold text-white">
              Verify Curriculum, Eligibility &amp; Intake Deadlines Directly
            </h3>
            <p className="text-xs sm:text-sm text-gray-200 mt-1">
              {data.ctaSubtext}
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              onOpenLeadModal(
                `${universityId}_official_highlights_cta`,
                data.ctaText,
                data.ctaSubtext
              )
            }
            className="bg-[#F26522] hover:bg-[#d95314] text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-xl transition-all shadow-md hover:shadow-lg inline-flex items-center gap-2 shrink-0 cursor-pointer"
          >
            <span>{data.ctaText}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
