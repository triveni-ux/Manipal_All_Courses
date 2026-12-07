import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, ChevronDown, ChevronRight, GraduationCap, Laptop, Sparkles, BookOpen, ArrowRight, Briefcase, FileSpreadsheet } from 'lucide-react';
import { useModal } from '../context/ModalContext';
import { getWhatsAppURL } from '../utils/whatsapp';

type ProgramTab = 'MBA' | 'MCA' | 'BCA' | 'BBA' | 'B.Com' | 'M.Com' | 'BA / MA';

interface SpecializationItem {
  name: string;
  slug: string;
  tag?: string;
  isPopular?: boolean;
}

const MBA_SPECIALIZATIONS: SpecializationItem[] = [
  { name: 'Human Resource Management', slug: '/online-mba/human-resource/', tag: 'High Demand', isPopular: true },
  { name: 'Marketing Management', slug: '/online-mba/marketing-management/', tag: 'Trending', isPopular: true },
  { name: 'Digital Marketing', slug: '/online-mba/digital-marketing/', tag: 'Popular', isPopular: true },
  { name: 'Finance', slug: '/online-mba/finance/', tag: 'Top Ranked', isPopular: true },
  { name: 'Data Science & Analytics', slug: '/online-mba/data-science/', tag: 'High Salary' },
  { name: 'Healthcare Management', slug: '/online-mba/healthcare-management/', tag: 'Healthcare' },
  { name: 'Operations & Supply Chain', slug: '/online-mba/operations-supply-chain/', tag: 'Logistics' },
  { name: 'Operations Management', slug: '/online-mba/operations/' },
  { name: 'International Business', slug: '/online-mba/international-business/', tag: 'Global' },
  { name: 'Information Systems', slug: '/online-mba/information-systems/', tag: 'Tech MBA' },
  { name: 'BFSI', slug: '/online-mba/bfsi/', tag: 'Banking' },
  { name: 'IT & FinTech', slug: '/online-mba/it-fintech/', tag: 'FinTech' },
  { name: 'Retail Management', slug: '/online-mba/retail-management/' }
];

const MBA_UNIVERSITY_PAGES = [
  { name: 'Manipal University Jaipur', slug: '/online-mba/manipal-university-jaipur-online-mba/' },
  { name: 'Amity University Online', slug: '/online-mba/amity-university-online-mba/' },
  { name: 'Sikkim Manipal University', slug: '/online-mba/sikkim-manipal-university-online-mba/' },
  { name: 'LPU Online', slug: '/online-mba/lpu-online-mba/' },
  { name: 'GLA University Online', slug: '/online-mba/gla-university-online-mba/' },
  { name: 'Arka Jain University', slug: '/online-mba/arka-jain-university-online-mba/' }
];

const MCA_SPECIALIZATIONS: SpecializationItem[] = [
  { name: 'AI & Machine Learning', slug: '/online-mca/artificial-intelligence-machine-learning/', tag: 'Hot Career', isPopular: true },
  { name: 'Cloud Computing', slug: '/online-mca/cloud-computing/', tag: 'In Demand', isPopular: true },
  { name: 'Cybersecurity', slug: '/online-mca/cybersecurity/', tag: 'High Growth', isPopular: true },
  { name: 'Data Science', slug: '/online-mca/data-science/', tag: 'Analytics', isPopular: true },
  { name: 'Manipal University Jaipur MCA', slug: '/online-mca/manipal-university-jaipur/', tag: 'NAAC A+' },
  { name: 'Sikkim Manipal University MCA', slug: '/online-mca/sikkim-manipal-university/', tag: 'Affordable' },
  { name: 'MUJ vs SMU MCA Comparison', slug: '/online-mca/manipal-jaipur-sikkim-manipal/' },
  { name: 'Online MCA Overview Hub', slug: '/online-mca/', tag: 'All Tracks' }
];

const BCA_PROGRAMS = [
  {
    title: 'Online BCA - Amity University Online',
    slug: '/amity-university-online/online-bachelor-of-computer-applications/',
    duration: '3 Years (6 Semesters)',
    eligibility: '10+2 from recognized board',
    fee: '₹1.5L - ₹2.25L (EMI ₹6,250/mo)',
    desc: '6 specializations including Fintech & AI, Data Engineering, Software Engineering, and Cloud & Security.'
  },
  {
    title: 'Online BCA - LPU Online',
    slug: '/lpu-online/online-bachelor-of-computer-applications/',
    duration: '3 Years (6 Semesters)',
    eligibility: '10+2 in any stream',
    fee: '₹1.33L - ₹1.5L total',
    desc: 'NAAC A++ accredited university with 12+ hours live instruction per course.'
  },
  {
    title: 'Online BCA - GLA University Online',
    slug: '/gla-university-online/online-bachelor-of-computer-applications/',
    duration: '3 Years (6 Semesters)',
    eligibility: '10+2 or equivalent',
    fee: 'Approx. ₹99,500 total',
    desc: 'Low-fee NAAC A+ accredited degree with online proctored exams.'
  },
  {
    title: 'Online BCA - Arka Jain University',
    slug: '/arka-jain-university/online-bachelor-of-computer-applications/',
    duration: '3 Years (6 Semesters)',
    eligibility: '10+2 from recognized board',
    fee: 'Approx. ₹78,500 total',
    desc: 'Affordable NAAC A accredited IT programme from JGI Group.'
  },
  {
    title: 'Online BCA - Manipal University Jaipur',
    slug: '/it/online-bca-muj',
    duration: '3 Years (6 Semesters)',
    eligibility: '10+2 from a recognized board (Maths preferred)',
    fee: '₹1,39,500 total (₹23,250/sem)',
    desc: 'Foundational degree in Computer Applications covering Python, Java, Web Development, DBMS, and Cloud Computing.'
  }
];

const BBA_PROGRAMS = [
  {
    title: 'Online BBA - Manipal University Jaipur',
    slug: '/management/online-bba-muj',
    duration: '3 Years (6 Semesters)',
    eligibility: '10+2 or equivalent from any recognized board',
    fee: '₹1,39,500 total (₹23,250/sem)',
    desc: 'Future-ready undergraduate business degree providing a solid base in management, marketing, finance, and entrepreneurship.'
  }
];

const BCOM_PROGRAMS = [
  {
    title: 'Online B.Com - Manipal University Jaipur',
    slug: '/commerce/online-bcom-muj',
    duration: '3 Years (6 Semesters)',
    eligibility: '10+2 from recognized board',
    desc: 'Comprehensive curriculum in accounting, taxation, corporate finance, and commercial law.'
  },
  {
    title: 'Online B.Com - Sikkim Manipal University',
    slug: '/commerce/online-bcom-smu',
    duration: '3 Years (6 Semesters)',
    eligibility: '10+2 from recognized board',
    desc: 'Affordable NAAC A+ degree with flexible learning, ideal for commerce and CA aspirants.'
  }
];

const MCOM_PROGRAMS = [
  {
    title: 'Online M.Com - Manipal University Jaipur',
    slug: '/commerce/online-mcom-muj',
    duration: '2 Years (4 Semesters)',
    eligibility: 'B.Com or equivalent Bachelor\'s degree',
    desc: 'Advanced postgraduate accounting, corporate governance, auditing, and financial research.'
  },
  {
    title: 'Online M.Com - Sikkim Manipal University',
    slug: '/commerce/online-mcom-smu',
    duration: '2 Years (4 Semesters)',
    eligibility: 'B.Com or equivalent Bachelor\'s degree',
    desc: 'Postgraduate commerce program tailored for finance managers, accountants, and academia.'
  }
];

const ARTS_PROGRAMS = [
  { title: 'Online BA (Humanities)', slug: '/arts/online-ba-smu', university: 'SMU', duration: '3 Years' },
  { title: 'MA in English', slug: '/arts/online-ma-english-smu', university: 'SMU', duration: '2 Years' },
  { title: 'MA in Economics', slug: '/arts/online-ma-economics-muj', university: 'MUJ', duration: '2 Years' },
  { title: 'MA in Sociology', slug: '/arts/online-ma-sociology-smu', university: 'SMU', duration: '2 Years' },
  { title: 'MA in Political Science', slug: '/arts/online-ma-political-science-smu', university: 'SMU', duration: '2 Years' },
  { title: 'MA in Journalism & Mass Comm', slug: '/arts/online-ma-journalism-mass-communication-muj', university: 'MUJ', duration: '2 Years' }
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProgramsOpen, setIsProgramsOpen] = useState(false);
  const [activeProgramTab, setActiveProgramTab] = useState<ProgramTab>('MBA');
  
  // Mobile accordion states
  const [mobileProgramsExpanded, setMobileProgramsExpanded] = useState(true);
  const [mobileMbaExpanded, setMobileMbaExpanded] = useState(false);
  const [mobileMcaExpanded, setMobileMcaExpanded] = useState(false);
  const [mobileUniversitiesExpanded, setMobileUniversitiesExpanded] = useState(false);

  const programsDropdownRef = useRef<HTMLDivElement>(null);
  const programsButtonRef = useRef<HTMLButtonElement>(null);
  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const location = useLocation();
  const { openModal } = useModal();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdown on route change
  useEffect(() => {
    setIsProgramsOpen(false);
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  // Click outside to close programs dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        programsDropdownRef.current &&
        !programsDropdownRef.current.contains(event.target as Node) &&
        programsButtonRef.current &&
        !programsButtonRef.current.contains(event.target as Node)
      ) {
        setIsProgramsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleMouseEnterPrograms = () => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    setIsProgramsOpen(true);
  };

  const handleMouseLeavePrograms = () => {
    hoverTimeoutRef.current = setTimeout(() => {
      setIsProgramsOpen(false);
    }, 250);
  };

  const handleApplyClick = () => {
    openModal({
      form_trigger: 'navbar',
      page_url: window.location.href,
    });
  };

  const whatsappUrl = getWhatsAppURL(location.pathname);

  const isNoBannerPage = location.pathname === '/management/online-mba-muj' || location.pathname === '/management/online-mba-smu' || location.pathname.startsWith('/mba/');

  return (
    <div className="fixed top-0 left-0 right-0 z-50">
      {!isNoBannerPage && (
        <div className="bg-[#1A1A1A] text-white font-medium text-[10px] sm:text-xs py-1.5 px-4 text-center">
          🚨 Admissions Filling Up Fast! Limited Seats Available for the Upcoming Batch.
        </div>
      )}
      <nav className={`transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-3' : 'bg-white py-4'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 mr-4 md:mr-8">
              <img 
                src="/images/logo.svg" 
                alt="Marvell Education" 
                width="160" 
                height="40" 
                decoding="async" 
                className="h-6 md:h-10 w-auto object-contain" 
                onError={(e) => { (e.currentTarget as HTMLImageElement).src = 'https://marvelleducation.com/assets/images/logo.png'; }} 
              />
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center space-x-8">
              {/* Universities Dropdown */}
              <div className="relative group">
                <span className="text-[#333333] hover:text-[#F26522] font-medium flex items-center gap-1 cursor-pointer">
                  Universities <span className="text-xs">▼</span>
                </span>
                <div className="absolute top-full left-0 mt-2 w-64 bg-white shadow-lg rounded-lg py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 border border-gray-100">
                  <Link to="/university/manipal-university-jaipur-muj" className="block px-4 py-2 text-sm text-[#333333] hover:bg-[#F5F5F5] hover:text-[#F26522]">Manipal University Jaipur</Link>
                  <Link to="/university/sikkim-manipal-university-smu" className="block px-4 py-2 text-sm text-[#333333] hover:bg-[#F5F5F5] hover:text-[#F26522]">Sikkim Manipal University</Link>
                  <Link to="/university/amity-university-online" className="block px-4 py-2 text-sm text-[#333333] hover:bg-[#F5F5F5] hover:text-[#F26522]">Amity University Online</Link>
                  <Link to="/university/lpu-online" className="block px-4 py-2 text-sm text-[#333333] hover:bg-[#F5F5F5] hover:text-[#F26522]">LPU Online</Link>
                  <Link to="/university/gla-university-online" className="block px-4 py-2 text-sm text-[#333333] hover:bg-[#F5F5F5] hover:text-[#F26522]">GLA University Online</Link>
                  <Link to="/university/arka-jain-university" className="block px-4 py-2 text-sm text-[#333333] hover:bg-[#F5F5F5] hover:text-[#F26522]">Arka Jain University</Link>
                </div>
              </div>

              {/* Programs Dropdown with Degree Types (MBA, MCA, BCA, etc.) */}
              <div 
                className="relative"
                onMouseEnter={handleMouseEnterPrograms}
                onMouseLeave={handleMouseLeavePrograms}
              >
                <button
                  ref={programsButtonRef}
                  onClick={() => setIsProgramsOpen(!isProgramsOpen)}
                  className={`text-[#333333] hover:text-[#F26522] font-medium flex items-center gap-1 cursor-pointer transition-colors ${
                    isProgramsOpen ? 'text-[#F26522]' : ''
                  }`}
                  aria-expanded={isProgramsOpen}
                >
                  <span>Programs</span>
                  <ChevronDown size={14} className={`transition-transform duration-200 ${isProgramsOpen ? 'rotate-180 text-[#F26522]' : ''}`} />
                </button>

                {/* Programs Mega Flyout Menu */}
                {isProgramsOpen && (
                  <div
                    ref={programsDropdownRef}
                    className="absolute top-full left-1/2 -translate-x-1/2 md:-translate-x-1/4 mt-2 w-[760px] max-w-[95vw] bg-white shadow-2xl rounded-2xl border border-gray-200 overflow-hidden z-50 flex animate-in fade-in slide-in-from-top-2 duration-150"
                  >
                    {/* Left Column: Degrees List (MBA, MCA, BCA, etc.) */}
                    <div className="w-52 bg-slate-50/90 border-r border-gray-200 p-2.5 flex flex-col justify-between shrink-0">
                      <div>
                        <div className="px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wider text-gray-600 mb-1">
                          Degree Programs
                        </div>
                        <div className="space-y-1">
                          {/* MBA Button */}
                          <button
                            type="button"
                            onClick={() => setActiveProgramTab('MBA')}
                            onMouseEnter={() => setActiveProgramTab('MBA')}
                            className={`w-full text-left px-3 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-between transition-all cursor-pointer ${
                              activeProgramTab === 'MBA'
                                ? 'bg-white text-[#F26522] shadow-sm border border-orange-200'
                                : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                            }`}
                          >
                            <span className="flex items-center gap-2">
                              <GraduationCap size={16} className={activeProgramTab === 'MBA' ? 'text-[#F26522]' : 'text-gray-500'} />
                              <span>MBA</span>
                            </span>
                            <span className="text-[10px] font-semibold bg-orange-100 text-[#F26522] px-1.5 py-0.5 rounded-md">
                              13 Tracks
                            </span>
                          </button>

                          {/* MCA Button */}
                          <button
                            type="button"
                            onClick={() => setActiveProgramTab('MCA')}
                            onMouseEnter={() => setActiveProgramTab('MCA')}
                            className={`w-full text-left px-3 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-between transition-all cursor-pointer ${
                              activeProgramTab === 'MCA'
                                ? 'bg-white text-[#F26522] shadow-sm border border-orange-200'
                                : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                            }`}
                          >
                            <span className="flex items-center gap-2">
                              <Laptop size={16} className={activeProgramTab === 'MCA' ? 'text-[#F26522]' : 'text-gray-500'} />
                              <span>MCA</span>
                            </span>
                            <span className="text-[10px] font-semibold bg-blue-100 text-blue-800 px-1.5 py-0.5 rounded-md">
                              8 Tracks
                            </span>
                          </button>

                          {/* BCA Button */}
                          <button
                            type="button"
                            onClick={() => setActiveProgramTab('BCA')}
                            onMouseEnter={() => setActiveProgramTab('BCA')}
                            className={`w-full text-left px-3 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-between transition-all cursor-pointer ${
                              activeProgramTab === 'BCA'
                                ? 'bg-white text-[#F26522] shadow-sm border border-orange-200'
                                : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                            }`}
                          >
                            <span className="flex items-center gap-2">
                              <Laptop size={16} className={activeProgramTab === 'BCA' ? 'text-[#F26522]' : 'text-gray-500'} />
                              <span>BCA</span>
                            </span>
                            <span className="text-[10px] text-gray-500">3 Years</span>
                          </button>

                          {/* BBA Button */}
                          <button
                            type="button"
                            onClick={() => setActiveProgramTab('BBA')}
                            onMouseEnter={() => setActiveProgramTab('BBA')}
                            className={`w-full text-left px-3 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-between transition-all cursor-pointer ${
                              activeProgramTab === 'BBA'
                                ? 'bg-white text-[#F26522] shadow-sm border border-orange-200'
                                : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                            }`}
                          >
                            <span className="flex items-center gap-2">
                              <Briefcase size={16} className={activeProgramTab === 'BBA' ? 'text-[#F26522]' : 'text-gray-500'} />
                              <span>BBA</span>
                            </span>
                            <span className="text-[10px] text-gray-500">3 Years</span>
                          </button>

                          {/* B.Com Button */}
                          <button
                            type="button"
                            onClick={() => setActiveProgramTab('B.Com')}
                            onMouseEnter={() => setActiveProgramTab('B.Com')}
                            className={`w-full text-left px-3 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-between transition-all cursor-pointer ${
                              activeProgramTab === 'B.Com'
                                ? 'bg-white text-[#F26522] shadow-sm border border-orange-200'
                                : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                            }`}
                          >
                            <span className="flex items-center gap-2">
                              <FileSpreadsheet size={16} className={activeProgramTab === 'B.Com' ? 'text-[#F26522]' : 'text-gray-500'} />
                              <span>B.Com</span>
                            </span>
                            <span className="text-[10px] text-gray-500">UG</span>
                          </button>

                          {/* M.Com Button */}
                          <button
                            type="button"
                            onClick={() => setActiveProgramTab('M.Com')}
                            onMouseEnter={() => setActiveProgramTab('M.Com')}
                            className={`w-full text-left px-3 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-between transition-all cursor-pointer ${
                              activeProgramTab === 'M.Com'
                                ? 'bg-white text-[#F26522] shadow-sm border border-orange-200'
                                : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                            }`}
                          >
                            <span className="flex items-center gap-2">
                              <FileSpreadsheet size={16} className={activeProgramTab === 'M.Com' ? 'text-[#F26522]' : 'text-gray-500'} />
                              <span>M.Com</span>
                            </span>
                            <span className="text-[10px] text-gray-500">PG</span>
                          </button>

                          {/* BA / MA Button */}
                          <button
                            type="button"
                            onClick={() => setActiveProgramTab('BA / MA')}
                            onMouseEnter={() => setActiveProgramTab('BA / MA')}
                            className={`w-full text-left px-3 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-between transition-all cursor-pointer ${
                              activeProgramTab === 'BA / MA'
                                ? 'bg-white text-[#F26522] shadow-sm border border-orange-200'
                                : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                            }`}
                          >
                            <span className="flex items-center gap-2">
                              <BookOpen size={16} className={activeProgramTab === 'BA / MA' ? 'text-[#F26522]' : 'text-gray-500'} />
                              <span>BA / MA</span>
                            </span>
                            <span className="text-[10px] text-gray-500">Arts</span>
                          </button>
                        </div>
                      </div>

                      <div className="pt-3 mt-2 border-t border-gray-200">
                        <Link
                          to="/courses"
                          onClick={() => setIsProgramsOpen(false)}
                          className="flex items-center justify-between px-3 py-2 text-xs font-bold text-[#0B1B48] hover:text-[#F26522] transition-colors"
                        >
                          <span>All 20+ Programmes</span>
                          <ArrowRight size={13} />
                        </Link>
                      </div>
                    </div>

                    {/* Right Column: Specializations Content Panel */}
                    <div className="flex-1 p-5 bg-white min-h-[420px] max-h-[480px] overflow-y-auto">
                      {/* 1. MBA Tab Panel */}
                      {activeProgramTab === 'MBA' && (
                        <div>
                          <div className="flex items-center justify-between pb-3 mb-3 border-b border-gray-100">
                            <div>
                              <div className="flex items-center gap-2">
                                <h4 className="text-sm font-extrabold text-gray-900">Online MBA Specializations</h4>
                                <span className="bg-orange-100 text-[#F26522] text-[10px] font-bold px-2 py-0.5 rounded-full">
                                  2-Year Degree
                                </span>
                              </div>
                              <p className="text-[11px] text-gray-500 mt-0.5">
                                Select a specialization to view syllabus, fees, eligibility &amp; university comparison:
                              </p>
                            </div>
                            <Link
                              to="/courses?category=Management"
                              onClick={() => setIsProgramsOpen(false)}
                              className="text-xs font-bold text-[#F26522] hover:underline flex items-center gap-1 shrink-0"
                            >
                              <span>View All MBA</span>
                              <ChevronRight size={14} />
                            </Link>
                          </div>

                          {/* Grid of MBA Specializations */}
                          <div className="grid grid-cols-2 gap-2 mb-4">
                            {MBA_SPECIALIZATIONS.map((spec) => (
                              <Link
                                key={spec.slug}
                                to={spec.slug}
                                onClick={() => setIsProgramsOpen(false)}
                                className="group p-2.5 rounded-xl border border-gray-100 hover:border-[#F26522]/60 hover:bg-orange-50/40 transition-all flex items-center justify-between"
                              >
                                <div>
                                  <div className="text-xs font-bold text-gray-800 group-hover:text-[#F26522] transition-colors">
                                    {spec.name}
                                  </div>
                                  {spec.tag && (
                                    <span className="text-[10px] font-medium text-gray-500">
                                      {spec.tag}
                                    </span>
                                  )}
                                </div>
                                <ChevronRight size={14} className="text-gray-300 group-hover:text-[#F26522] transition-colors" />
                              </Link>
                            ))}
                          </div>

                          {/* MBA Universities Quick Strip */}
                          <div className="pt-3 border-t border-gray-100">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500 block mb-1.5">
                              University MBA Pages:
                            </span>
                            <div className="flex flex-wrap items-center gap-1.5">
                              {MBA_UNIVERSITY_PAGES.map((u) => (
                                <Link
                                  key={u.slug}
                                  to={u.slug}
                                  onClick={() => setIsProgramsOpen(false)}
                                  className="text-[11px] font-medium text-gray-600 hover:text-[#F26522] hover:bg-orange-50 bg-gray-50 border border-gray-200 px-2 py-0.5 rounded-md transition-colors"
                                >
                                  {u.name}
                                </Link>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}

                      {/* 2. MCA Tab Panel */}
                      {activeProgramTab === 'MCA' && (
                        <div>
                          <div className="flex items-center justify-between pb-3 mb-3 border-b border-gray-100">
                            <div>
                              <div className="flex items-center gap-2">
                                <h4 className="text-sm font-extrabold text-gray-900">Online MCA Specializations &amp; Tracks</h4>
                                <span className="bg-blue-100 text-blue-800 text-[10px] font-bold px-2 py-0.5 rounded-full">
                                  2-Year Degree
                                </span>
                              </div>
                              <p className="text-[11px] text-gray-500 mt-0.5">
                                Industry-focused Master of Computer Applications tracks &amp; university cohorts:
                              </p>
                            </div>
                            <Link
                              to="/online-mca/"
                              onClick={() => setIsProgramsOpen(false)}
                              className="text-xs font-bold text-[#F26522] hover:underline flex items-center gap-1 shrink-0"
                            >
                              <span>All MCA</span>
                              <ChevronRight size={14} />
                            </Link>
                          </div>

                          {/* Grid of MCA Specializations */}
                          <div className="grid grid-cols-2 gap-2 mb-4">
                            {MCA_SPECIALIZATIONS.map((spec) => (
                              <Link
                                key={spec.slug}
                                to={spec.slug}
                                onClick={() => setIsProgramsOpen(false)}
                                className="group p-2.5 rounded-xl border border-gray-100 hover:border-[#F26522]/60 hover:bg-blue-50/40 transition-all flex items-center justify-between"
                              >
                                <div>
                                  <div className="text-xs font-bold text-gray-800 group-hover:text-[#F26522] transition-colors">
                                    {spec.name}
                                  </div>
                                  {spec.tag && (
                                    <span className="text-[10px] font-medium text-gray-500">
                                      {spec.tag}
                                    </span>
                                  )}
                                </div>
                                <ChevronRight size={14} className="text-gray-300 group-hover:text-[#F26522] transition-colors" />
                              </Link>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* 3. BCA Tab Panel */}
                      {activeProgramTab === 'BCA' && (
                        <div>
                          <div className="flex items-center justify-between pb-3 mb-3 border-b border-gray-100">
                            <div>
                              <h4 className="text-sm font-extrabold text-gray-900">Bachelor of Computer Applications (BCA)</h4>
                              <p className="text-[11px] text-gray-500 mt-0.5">3-Year UGC-Entitled Undergraduate Degree in IT &amp; CS</p>
                            </div>
                          </div>

                          <div className="space-y-3">
                            {BCA_PROGRAMS.map((item) => (
                              <div key={item.slug} className="p-4 rounded-xl border border-gray-200 bg-gray-50/50 hover:border-[#F26522] hover:bg-white transition-all">
                                <div className="flex items-start justify-between mb-2">
                                  <div>
                                    <span className="text-[10px] font-bold bg-orange-100 text-[#F26522] px-2 py-0.5 rounded-full inline-block mb-1">
                                      Manipal University Jaipur • NAAC A+
                                    </span>
                                    <h5 className="text-sm font-bold text-gray-900">{item.title}</h5>
                                  </div>
                                </div>
                                <p className="text-xs text-gray-600 mb-3">{item.desc}</p>
                                <div className="flex flex-wrap items-center gap-3 text-xs text-gray-600 mb-3">
                                  <span>📅 {item.duration}</span>
                                  <span>💳 {item.fee}</span>
                                </div>
                                <Link
                                  to={item.slug}
                                  onClick={() => setIsProgramsOpen(false)}
                                  className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-[#F26522] hover:bg-[#D4551A] px-4 py-2 rounded-lg transition-colors"
                                >
                                  <span>View BCA Programme Details</span>
                                  <ArrowRight size={13} />
                                </Link>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* 4. BBA Tab Panel */}
                      {activeProgramTab === 'BBA' && (
                        <div>
                          <div className="flex items-center justify-between pb-3 mb-3 border-b border-gray-100">
                            <div>
                              <h4 className="text-sm font-extrabold text-gray-900">Bachelor of Business Administration (BBA)</h4>
                              <p className="text-[11px] text-gray-500 mt-0.5">3-Year UGC-Entitled Undergraduate Degree in Business</p>
                            </div>
                          </div>

                          <div className="space-y-3">
                            {BBA_PROGRAMS.map((item) => (
                              <div key={item.slug} className="p-4 rounded-xl border border-gray-200 bg-gray-50/50 hover:border-[#F26522] hover:bg-white transition-all">
                                <div className="flex items-start justify-between mb-2">
                                  <div>
                                    <span className="text-[10px] font-bold bg-orange-100 text-[#F26522] px-2 py-0.5 rounded-full inline-block mb-1">
                                      Manipal University Jaipur • NAAC A+
                                    </span>
                                    <h5 className="text-sm font-bold text-gray-900">{item.title}</h5>
                                  </div>
                                </div>
                                <p className="text-xs text-gray-600 mb-3">{item.desc}</p>
                                <div className="flex flex-wrap items-center gap-3 text-xs text-gray-600 mb-3">
                                  <span>📅 {item.duration}</span>
                                  <span>💳 {item.fee}</span>
                                </div>
                                <Link
                                  to={item.slug}
                                  onClick={() => setIsProgramsOpen(false)}
                                  className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-[#F26522] hover:bg-[#D4551A] px-4 py-2 rounded-lg transition-colors"
                                >
                                  <span>View BBA Programme Details</span>
                                  <ArrowRight size={13} />
                                </Link>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* 5. B.Com Tab Panel */}
                      {activeProgramTab === 'B.Com' && (
                        <div>
                          <div className="flex items-center justify-between pb-3 mb-3 border-b border-gray-100">
                            <div>
                              <h4 className="text-sm font-extrabold text-gray-900">Bachelor of Commerce (B.Com)</h4>
                              <p className="text-[11px] text-gray-500 mt-0.5">3-Year UGC-Entitled Degree in Commerce, Accounting &amp; Taxation</p>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 gap-3">
                            {BCOM_PROGRAMS.map((item) => (
                              <div key={item.slug} className="p-3.5 rounded-xl border border-gray-200 bg-gray-50/50 hover:border-[#F26522] hover:bg-white transition-all flex flex-col justify-between">
                                <div>
                                  <h5 className="text-xs font-bold text-gray-900 mb-1">{item.title}</h5>
                                  <p className="text-[11px] text-gray-600 mb-2">{item.desc}</p>
                                </div>
                                <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                                  <span className="text-[10px] text-gray-500">📅 {item.duration}</span>
                                  <Link
                                    to={item.slug}
                                    onClick={() => setIsProgramsOpen(false)}
                                    className="text-xs font-bold text-[#F26522] hover:underline flex items-center gap-1"
                                  >
                                    <span>Details</span>
                                    <ChevronRight size={13} />
                                  </Link>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* 6. M.Com Tab Panel */}
                      {activeProgramTab === 'M.Com' && (
                        <div>
                          <div className="flex items-center justify-between pb-3 mb-3 border-b border-gray-100">
                            <div>
                              <h4 className="text-sm font-extrabold text-gray-900">Master of Commerce (M.Com)</h4>
                              <p className="text-[11px] text-gray-500 mt-0.5">2-Year Postgraduate Degree in Advanced Commerce &amp; Financial Management</p>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 gap-3">
                            {MCOM_PROGRAMS.map((item) => (
                              <div key={item.slug} className="p-3.5 rounded-xl border border-gray-200 bg-gray-50/50 hover:border-[#F26522] hover:bg-white transition-all flex flex-col justify-between">
                                <div>
                                  <h5 className="text-xs font-bold text-gray-900 mb-1">{item.title}</h5>
                                  <p className="text-[11px] text-gray-600 mb-2">{item.desc}</p>
                                </div>
                                <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                                  <span className="text-[10px] text-gray-500">📅 {item.duration}</span>
                                  <Link
                                    to={item.slug}
                                    onClick={() => setIsProgramsOpen(false)}
                                    className="text-xs font-bold text-[#F26522] hover:underline flex items-center gap-1"
                                  >
                                    <span>Details</span>
                                    <ChevronRight size={13} />
                                  </Link>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* 7. BA / MA Tab Panel */}
                      {activeProgramTab === 'BA / MA' && (
                        <div>
                          <div className="flex items-center justify-between pb-3 mb-3 border-b border-gray-100">
                            <div>
                              <h4 className="text-sm font-extrabold text-gray-900">Humanities &amp; Social Sciences (BA &amp; MA)</h4>
                              <p className="text-[11px] text-gray-500 mt-0.5">Flexible UGC-Entitled Online Arts Programmes</p>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-2">
                            {ARTS_PROGRAMS.map((item) => (
                              <Link
                                key={item.slug}
                                to={item.slug}
                                onClick={() => setIsProgramsOpen(false)}
                                className="group p-2.5 rounded-xl border border-gray-100 hover:border-[#F26522]/60 hover:bg-amber-50/40 transition-all flex items-center justify-between"
                              >
                                <div>
                                  <div className="text-xs font-bold text-gray-800 group-hover:text-[#F26522] transition-colors">
                                    {item.title}
                                  </div>
                                  <span className="text-[10px] text-gray-500">
                                    {item.university} • {item.duration}
                                  </span>
                                </div>
                                <ChevronRight size={14} className="text-gray-300 group-hover:text-[#F26522] transition-colors" />
                              </Link>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              <Link to="/faqs" className="text-[#333333] hover:text-[#F26522] font-medium">FAQs</Link>
              <Link to="/contact" className="text-[#333333] hover:text-[#F26522] font-medium">Contact</Link>
              
              <div className="flex items-center gap-4">
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-[#25D366] hover:text-[#128C7E] flex items-center gap-1">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z"/>
                  </svg>
                  WhatsApp
                </a>
                <a href="tel:+919986893013" className="text-sm font-semibold text-[#666666] hover:text-[#F26522] flex items-center gap-1">
                  <Phone size={16} /> +91 99868 93013
                </a>
                <button 
                  onClick={handleApplyClick}
                  className="bg-[#F26522] hover:bg-[#D4551A] text-white px-6 py-2 rounded-lg font-semibold transition-transform hover:scale-105 cursor-pointer"
                >
                  Get Details
                </button>
              </div>
            </div>

            {/* Mobile Menu Button & Icons */}
            <div className="md:hidden flex items-center gap-4">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-[#25D366] hover:text-[#128C7E]">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z"/>
                </svg>
              </a>
              <a href="tel:+919986893013" className="text-[#F26522] hover:text-[#D4551A]">
                <Phone size={24} />
              </a>
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-[#333333] hover:text-[#F26522] ml-2 cursor-pointer"
                aria-label="Toggle Menu"
              >
                {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 absolute top-full left-0 right-0 shadow-xl max-h-[85vh] overflow-y-auto">
            <div className="px-4 pt-2 pb-6 space-y-2">
              {/* Universities Section */}
              <div className="border-b border-gray-100 pb-2">
                <button
                  type="button"
                  onClick={() => setMobileUniversitiesExpanded(!mobileUniversitiesExpanded)}
                  className="w-full flex items-center justify-between py-2 text-base font-bold text-gray-900"
                >
                  <span>Universities</span>
                  <ChevronDown size={18} className={`transition-transform ${mobileUniversitiesExpanded ? 'rotate-180 text-[#F26522]' : ''}`} />
                </button>
                {mobileUniversitiesExpanded && (
                  <div className="pl-3 py-1 space-y-1.5 border-l-2 border-orange-200 ml-1">
                    <Link to="/university/manipal-university-jaipur-muj" onClick={() => setIsMobileMenuOpen(false)} className="block py-1.5 text-sm text-gray-700 hover:text-[#F26522]">
                      Manipal University Jaipur
                    </Link>
                    <Link to="/university/sikkim-manipal-university-smu" onClick={() => setIsMobileMenuOpen(false)} className="block py-1.5 text-sm text-gray-700 hover:text-[#F26522]">
                      Sikkim Manipal University
                    </Link>
                    <Link to="/university/amity-university-online" onClick={() => setIsMobileMenuOpen(false)} className="block py-1.5 text-sm text-gray-700 hover:text-[#F26522]">
                      Amity University Online
                    </Link>
                    <Link to="/university/lpu-online" onClick={() => setIsMobileMenuOpen(false)} className="block py-1.5 text-sm text-gray-700 hover:text-[#F26522]">
                      LPU Online
                    </Link>
                    <Link to="/university/gla-university-online" onClick={() => setIsMobileMenuOpen(false)} className="block py-1.5 text-sm text-gray-700 hover:text-[#F26522]">
                      GLA University Online
                    </Link>
                    <Link to="/university/arka-jain-university" onClick={() => setIsMobileMenuOpen(false)} className="block py-1.5 text-sm text-gray-700 hover:text-[#F26522]">
                      Arka Jain University
                    </Link>
                  </div>
                )}
              </div>

              {/* Programs Section with Accordion */}
              <div className="border-b border-gray-100 pb-2">
                <button
                  type="button"
                  onClick={() => setMobileProgramsExpanded(!mobileProgramsExpanded)}
                  className="w-full flex items-center justify-between py-2 text-base font-bold text-gray-900"
                >
                  <span className="flex items-center gap-1.5">
                    <span>Programs</span>
                    <span className="text-[10px] bg-orange-100 text-[#F26522] px-1.5 py-0.5 rounded font-semibold">20+ Degrees</span>
                  </span>
                  <ChevronDown size={18} className={`transition-transform ${mobileProgramsExpanded ? 'rotate-180 text-[#F26522]' : ''}`} />
                </button>

                {mobileProgramsExpanded && (
                  <div className="pl-2 space-y-2 pt-1">
                    {/* MBA Mobile Accordion */}
                    <div className="bg-orange-50/50 rounded-xl p-2 border border-orange-100">
                      <button
                        type="button"
                        onClick={() => setMobileMbaExpanded(!mobileMbaExpanded)}
                        className="w-full flex items-center justify-between text-sm font-bold text-gray-900"
                      >
                        <span className="flex items-center gap-2">
                          <GraduationCap size={16} className="text-[#F26522]" />
                          <span>MBA Specializations</span>
                        </span>
                        <span className="flex items-center gap-1 text-xs text-[#F26522]">
                          <span>13 Tracks</span>
                          <ChevronDown size={14} className={`transition-transform ${mobileMbaExpanded ? 'rotate-180' : ''}`} />
                        </span>
                      </button>

                      {mobileMbaExpanded && (
                        <div className="mt-2.5 pt-2 border-t border-orange-200/60 space-y-1.5 pl-2 max-h-60 overflow-y-auto">
                          {MBA_SPECIALIZATIONS.map((spec) => (
                            <Link
                              key={spec.slug}
                              to={spec.slug}
                              onClick={() => setIsMobileMenuOpen(false)}
                              className="block py-1 text-xs text-gray-700 hover:text-[#F26522] font-medium"
                            >
                              • {spec.name}
                            </Link>
                          ))}
                          <div className="pt-2 mt-2 border-t border-orange-200/60">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500 block mb-1">
                              University MBA Pages:
                            </span>
                            {MBA_UNIVERSITY_PAGES.map((u) => (
                              <Link
                                key={u.slug}
                                to={u.slug}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="block py-1 text-xs text-gray-700 hover:text-[#F26522] font-medium"
                              >
                                • {u.name}
                              </Link>
                            ))}
                          </div>
                          <Link
                            to="/courses?category=Management"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="block pt-1.5 text-xs font-bold text-[#F26522]"
                          >
                            → View All Online MBA Programmes
                          </Link>
                        </div>
                      )}
                    </div>

                    {/* MCA Mobile Accordion */}
                    <div className="bg-blue-50/50 rounded-xl p-2 border border-blue-100">
                      <button
                        type="button"
                        onClick={() => setMobileMcaExpanded(!mobileMcaExpanded)}
                        className="w-full flex items-center justify-between text-sm font-bold text-gray-900"
                      >
                        <span className="flex items-center gap-2">
                          <Laptop size={16} className="text-blue-600" />
                          <span>MCA Specializations</span>
                        </span>
                        <span className="flex items-center gap-1 text-xs text-blue-700">
                          <span>8 Tracks</span>
                          <ChevronDown size={14} className={`transition-transform ${mobileMcaExpanded ? 'rotate-180' : ''}`} />
                        </span>
                      </button>

                      {mobileMcaExpanded && (
                        <div className="mt-2.5 pt-2 border-t border-blue-200/60 space-y-1.5 pl-2">
                          {MCA_SPECIALIZATIONS.map((spec) => (
                            <Link
                              key={spec.slug}
                              to={spec.slug}
                              onClick={() => setIsMobileMenuOpen(false)}
                              className="block py-1 text-xs text-gray-700 hover:text-[#F26522] font-medium"
                            >
                              • {spec.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* BCA Link */}
                    <Link
                      to="/it/online-bca-muj"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex items-center justify-between px-3 py-2 text-sm font-semibold text-gray-800 bg-gray-50 rounded-lg hover:bg-orange-50 hover:text-[#F26522]"
                    >
                      <span className="flex items-center gap-2">
                        <Laptop size={15} className="text-gray-500" />
                        <span>Online BCA (MUJ)</span>
                      </span>
                      <span className="text-[10px] text-gray-500">3 Years</span>
                    </Link>

                    {/* BBA Link */}
                    <Link
                      to="/management/online-bba-muj"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex items-center justify-between px-3 py-2 text-sm font-semibold text-gray-800 bg-gray-50 rounded-lg hover:bg-orange-50 hover:text-[#F26522]"
                    >
                      <span className="flex items-center gap-2">
                        <Briefcase size={15} className="text-gray-500" />
                        <span>Online BBA (MUJ)</span>
                      </span>
                      <span className="text-[10px] text-gray-500">3 Years</span>
                    </Link>

                    {/* B.Com Link */}
                    <Link
                      to="/courses?category=Commerce"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex items-center justify-between px-3 py-2 text-sm font-semibold text-gray-800 bg-gray-50 rounded-lg hover:bg-orange-50 hover:text-[#F26522]"
                    >
                      <span className="flex items-center gap-2">
                        <FileSpreadsheet size={15} className="text-gray-500" />
                        <span>Online B.Com (MUJ &amp; SMU)</span>
                      </span>
                      <span className="text-[10px] text-gray-500">UG</span>
                    </Link>

                    {/* M.Com Link */}
                    <Link
                      to="/courses?category=Commerce"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex items-center justify-between px-3 py-2 text-sm font-semibold text-gray-800 bg-gray-50 rounded-lg hover:bg-orange-50 hover:text-[#F26522]"
                    >
                      <span className="flex items-center gap-2">
                        <FileSpreadsheet size={15} className="text-gray-500" />
                        <span>Online M.Com (MUJ &amp; SMU)</span>
                      </span>
                      <span className="text-[10px] text-gray-500">PG</span>
                    </Link>

                    {/* BA / MA Link */}
                    <Link
                      to="/courses?category=Arts"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex items-center justify-between px-3 py-2 text-sm font-semibold text-gray-800 bg-gray-50 rounded-lg hover:bg-orange-50 hover:text-[#F26522]"
                    >
                      <span className="flex items-center gap-2">
                        <BookOpen size={15} className="text-gray-500" />
                        <span>BA &amp; MA Programmes</span>
                      </span>
                      <span className="text-[10px] text-gray-500">Arts</span>
                    </Link>

                    {/* All Programs */}
                    <Link
                      to="/courses"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block text-center py-2 text-xs font-bold text-[#F26522] bg-orange-50 rounded-lg"
                    >
                      Explore All Degree Programs →
                    </Link>
                  </div>
                )}
              </div>

              <Link to="/faqs" onClick={() => setIsMobileMenuOpen(false)} className="block px-1 py-2 text-base font-bold text-gray-900 hover:text-[#F26522]">
                FAQs
              </Link>
              <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)} className="block px-1 py-2 text-base font-bold text-gray-900 hover:text-[#F26522]">
                Contact
              </Link>

              <div className="pt-2">
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    handleApplyClick();
                  }}
                  className="w-full bg-[#F26522] hover:bg-[#D4551A] text-white py-3 rounded-xl font-bold text-sm shadow-md"
                >
                  Get Programme Details
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </div>
  );
}
