import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';
import { useModal } from '../../context/ModalContext';
import { IMAGES } from '../../data/images';

interface HeroUniversitySlide {
  id: string;
  name: string;
  shortName: string;
  location: string;
  accreditation: string;
  image: string;
  path: string;
}

const HERO_UNIVERSITIES: HeroUniversitySlide[] = [
  {
    id: 'muj',
    name: 'Manipal University Jaipur',
    shortName: 'MUJ',
    location: 'Jaipur, Rajasthan',
    accreditation: 'NAAC A+ • UGC-Entitled',
    image: IMAGES.mujBuilding,
    path: '/university/manipal-university-jaipur-muj',
  },
  {
    id: 'smu',
    name: 'Sikkim Manipal University',
    shortName: 'SMU',
    location: 'Gangtok, Sikkim',
    accreditation: 'NAAC A+ • UGC-Entitled',
    image: IMAGES.smuCampus,
    path: '/university/sikkim-manipal-university-smu',
  },
  {
    id: 'amity',
    name: 'Amity University Online',
    shortName: 'Amity',
    location: 'Noida, Uttar Pradesh',
    accreditation: 'NAAC A+ • QS Ranked',
    image: IMAGES.amityBuilding,
    path: '/university/amity-university-online',
  },
  {
    id: 'lpu',
    name: 'LPU Online',
    shortName: 'LPU',
    location: 'Phagwara, Punjab',
    accreditation: 'NAAC A++ • NIRF Top 35',
    image: IMAGES.lpuBuilding,
    path: '/university/lpu-online',
  },
  {
    id: 'gla',
    name: 'GLA University Online',
    shortName: 'GLA',
    location: 'Mathura, Uttar Pradesh',
    accreditation: 'NAAC A+ (3.46) • UGC-Entitled',
    image: IMAGES.glaBuilding,
    path: '/university/gla-university-online',
  },
  {
    id: 'aju',
    name: 'Arka Jain University',
    shortName: 'Arka Jain',
    location: 'Jamshedpur, Jharkhand',
    accreditation: 'NAAC A • UGC-Entitled',
    image: IMAGES.arkaJainBuilding,
    path: '/university/arka-jain-university',
  },
];

export function Hero() {
  const { openModal } = useModal();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_UNIVERSITIES.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const handlePrev = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setActiveIndex((prev) => (prev - 1 + HERO_UNIVERSITIES.length) % HERO_UNIVERSITIES.length);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setActiveIndex((prev) => (prev + 1) % HERO_UNIVERSITIES.length);
  };

  return (
    <section className="bg-gradient-to-r from-[#F26522] to-[#D4551A] pt-10 pb-12 sm:pt-12 sm:pb-14 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Abstract geometric shapes */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-20 pointer-events-none">
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full border-[40px] border-white/30"></div>
        <div className="absolute bottom-10 right-10 w-64 h-64 rounded-full border-[20px] border-white/20"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full border-[1px] border-white/40"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          
          {/* Left Column */}
          <div className="text-white">
            <h1 className="text-2xl sm:text-3xl lg:text-[2.65rem] font-extrabold leading-[1.18] tracking-tight mb-4 max-w-xl">
              Online Degree Programs from Recognized Universities
            </h1>
            <p className="text-base sm:text-[17px] leading-relaxed mb-3 text-white/95 max-w-xl">
              Explore UGC-entitled online degree programs offered by recognized universities including Manipal University Jaipur and Sikkim Manipal University. Flexible online learning options for students and working professionals.
            </p>
            <p className="text-xs sm:text-sm leading-relaxed mb-6 text-white/80 max-w-xl italic">
              Marvell Education provides admission guidance and counselling support for select university programs. We do not offer degrees directly. All programs, admissions, academic delivery, and certifications are managed solely by the respective universities.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3.5 mb-7">
              <button 
                onClick={() => {
                  document.getElementById('courses-section')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="bg-white text-[#1A1A1A] px-7 py-3 rounded-lg font-bold text-sm sm:text-base hover:bg-gray-100 transition-colors text-center cursor-pointer shadow-sm"
              >
                Explore Programs
              </button>
              <button 
                onClick={() => openModal({ form_trigger: 'hero_cta', page_url: window.location.href })}
                className="bg-transparent border-2 border-white text-white px-7 py-3 rounded-lg font-bold text-sm sm:text-base hover:bg-white/10 transition-colors text-center cursor-pointer"
              >
                Get Free Counselling
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm font-medium text-white/90">
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
                Multiple Program Options
              </span>
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
                UGC Entitled Programs
              </span>
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
                NAAC Accredited Universities
              </span>
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
                Flexible Online Learning
              </span>
            </div>
          </div>

          {/* Right Column: Auto-Scrolling 6-University Interactive Campus Showcase */}
          <div
            className="flex flex-col items-center lg:items-end"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div className="max-w-lg w-full">
              {/* Main Auto-Scrolling Card Viewport */}
              <div className="rounded-[18px] shadow-2xl w-full relative overflow-hidden bg-slate-900 border-2 border-white/30">
                <div
                  className="flex transition-transform duration-700 ease-out"
                  style={{ transform: `translateX(-${activeIndex * 100}%)` }}
                >
                  {HERO_UNIVERSITIES.map((uni, idx) => (
                    <Link
                      key={uni.id}
                      to={uni.path}
                      aria-label={`Explore ${uni.name}`}
                      className="min-w-full block relative aspect-[16/10] group focus:outline-none"
                    >
                      <img
                        src={uni.image}
                        alt={`${uni.name} Campus`}
                        width="512"
                        height="320"
                        fetchPriority={idx === 0 ? 'high' : 'auto'}
                        decoding="async"
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      />
                      {/* Bottom Overlay Info */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
                      <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 flex items-end justify-between gap-3 text-white">
                        <div className="min-w-0">
                          <span className="inline-block text-[10px] sm:text-[11px] font-bold uppercase tracking-wider bg-[#F26522] text-white px-2.5 py-0.5 rounded mb-1.5 shadow-sm">
                            {uni.accreditation}
                          </span>
                          <h2 className="text-base sm:text-lg font-extrabold leading-snug truncate">
                            {uni.name}
                          </h2>
                          <p className="text-xs text-white/85 truncate">{uni.location}</p>
                        </div>
                        <span className="shrink-0 inline-flex items-center gap-1 bg-white text-[#1A1A1A] group-hover:bg-[#F26522] group-hover:text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow transition-colors">
                          View <ArrowUpRight size={14} />
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>

                {/* Prev / Next Controls */}
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous university"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/45 hover:bg-black/75 text-white flex items-center justify-center backdrop-blur-xs transition-colors cursor-pointer z-10"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next university"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/45 hover:bg-black/75 text-white flex items-center justify-center backdrop-blur-xs transition-colors cursor-pointer z-10"
                >
                  <ChevronRight size={18} />
                </button>
              </div>

              {/* All 6 University Thumbnails (Hover to preview, Click to visit University Page) */}
              <div className="mt-3 grid grid-cols-3 sm:grid-cols-6 gap-2">
                {HERO_UNIVERSITIES.map((uni, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <Link
                      key={uni.id}
                      to={uni.path}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onFocus={() => setActiveIndex(idx)}
                      title={`Go to ${uni.name}`}
                      className={`group rounded-lg overflow-hidden border-2 transition-all duration-200 bg-white/15 backdrop-blur-xs flex flex-col ${
                        isActive
                          ? 'border-white shadow-lg scale-[1.03]'
                          : 'border-white/30 opacity-85 hover:opacity-100 hover:border-white/80'
                      }`}
                    >
                      <div className="aspect-[16/10] w-full overflow-hidden bg-slate-800">
                        <img
                          src={uni.image}
                          alt={uni.name}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div
                        className={`text-[10px] font-bold text-center py-1 px-1 truncate transition-colors ${
                          isActive ? 'bg-white text-[#D4551A]' : 'text-white'
                        }`}
                      >
                        {uni.shortName}
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
