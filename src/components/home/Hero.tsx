import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ArrowRight, ArrowUpRight } from 'lucide-react';
import { useModal } from '../../context/ModalContext';
import { IMAGES } from '../../data/images';

interface HeroUniversitySlide {
  id: string;
  name: string;
  shortName: string;
  location: string;
  accreditation: string;
  programsLabel: string;
  image: string;
  path: string;
}

const HERO_UNIVERSITIES: HeroUniversitySlide[] = [
  {
    id: 'muj',
    name: 'Manipal University Jaipur',
    shortName: 'MUJ',
    location: 'Jaipur, Rajasthan',
    accreditation: 'NAAC A+ · UGC-Entitled',
    programsLabel: '9 Online Degrees',
    image: IMAGES.mujBuilding,
    path: '/university/manipal-university-jaipur-muj',
  },
  {
    id: 'smu',
    name: 'Sikkim Manipal University',
    shortName: 'SMU',
    location: 'Gangtok, Sikkim',
    accreditation: 'NAAC A+ · UGC-Entitled',
    programsLabel: '7 Online Degrees',
    image: IMAGES.smuCampus,
    path: '/university/sikkim-manipal-university-smu',
  },
  {
    id: 'amity',
    name: 'Amity University Online',
    shortName: 'Amity',
    location: 'Noida, Uttar Pradesh',
    accreditation: 'NAAC A+ · QS Ranked',
    programsLabel: 'MBA & BCA Tracks',
    image: IMAGES.amityBuilding,
    path: '/university/amity-university-online',
  },
  {
    id: 'lpu',
    name: 'LPU Online',
    shortName: 'LPU',
    location: 'Phagwara, Punjab',
    accreditation: 'NAAC A++ · NIRF Top 35',
    programsLabel: 'MBA & BCA Tracks',
    image: IMAGES.lpuBuilding,
    path: '/university/lpu-online',
  },
  {
    id: 'gla',
    name: 'GLA University Online',
    shortName: 'GLA',
    location: 'Mathura, Uttar Pradesh',
    accreditation: 'NAAC A+ (3.46) · UGC-Entitled',
    programsLabel: 'MBA & BCA Tracks',
    image: IMAGES.glaBuilding,
    path: '/university/gla-university-online',
  },
  {
    id: 'aju',
    name: 'Arka Jain University',
    shortName: 'Arka Jain',
    location: 'Jamshedpur, Jharkhand',
    programsLabel: 'MBA & BCA Tracks',
    accreditation: 'NAAC A · UGC-Entitled',
    image: IMAGES.arkaJainBuilding,
    path: '/university/arka-jain-university',
  },
];

export function Hero() {
  const { openModal } = useModal();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isPaused || prefersReducedMotion) return;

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
    <section className="relative bg-gradient-to-r from-[#F26522] to-[#D4551A] pt-10 pb-12 sm:pt-12 sm:pb-14 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Abstract geometric background shapes */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-20 pointer-events-none">
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full border-[40px] border-white/30"></div>
        <div className="absolute bottom-10 right-10 w-64 h-64 rounded-full border-[20px] border-white/20"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full border-[1px] border-white/40"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Value Proposition & Action Hierarchy */}
          <div className="lg:col-span-6 text-white">
            <div className="text-xs sm:text-[13px] font-semibold text-white/90 flex flex-wrap items-center gap-x-2 gap-y-1 mb-3.5">
              <span>UGC-Entitled Online Degrees</span>
              <span aria-hidden="true" className="text-white/60">·</span>
              <span>6 Accredited Universities</span>
              <span aria-hidden="true" className="text-white/60">·</span>
              <span>100% Online Format</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.8rem] font-extrabold text-white leading-[1.12] tracking-tight mb-4 text-balance max-w-xl">
              Online Degree Programs from Recognized Universities
            </h1>

            <p className="text-base sm:text-[17px] text-white/95 leading-relaxed mb-4 max-w-xl">
              Compare UGC-entitled MBA, MCA, BBA, BCA, B.Com, M.Com, and BA/MA programs across Manipal University Jaipur, Sikkim Manipal University, Amity, LPU, GLA, and Arka Jain University.
            </p>

            <p className="text-xs sm:text-[13px] text-white/85 bg-black/15 border border-white/20 rounded-lg px-3.5 py-2.5 leading-relaxed mb-6 max-w-xl">
              Marvell Education provides independent admission guidance and counselling support. All programs, admissions, academic delivery, and certifications are managed solely by the respective universities.
            </p>

            <div className="flex flex-col sm:flex-row gap-3.5 mb-7">
              <button
                type="button"
                onClick={() => openModal({ form_trigger: 'hero_cta', page_url: window.location.href })}
                className="bg-white text-[#1A1A1A] hover:bg-gray-100 px-7 py-3 rounded-lg font-bold text-sm sm:text-base transition-colors text-center cursor-pointer shadow-sm inline-flex items-center justify-center gap-2"
              >
                <span>Get Free Counselling</span>
                <ArrowRight size={16} />
              </button>
              <button
                type="button"
                onClick={() => {
                  document.getElementById('courses-section')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="bg-transparent border-2 border-white text-white hover:bg-white/10 px-7 py-3 rounded-lg font-bold text-sm sm:text-base transition-colors text-center cursor-pointer inline-flex items-center justify-center"
              >
                Explore Programs
              </button>
            </div>

            {/* Key Facts Row */}
            <div className="grid grid-cols-3 gap-4 pt-5 border-t border-white/25 max-w-lg">
              <div>
                <div className="font-display text-xl sm:text-2xl font-extrabold text-white tabular-nums">
                  6
                </div>
                <div className="text-xs text-white/80 mt-0.5 leading-snug">
                  Partner Universities
                </div>
              </div>
              <div>
                <div className="font-display text-xl sm:text-2xl font-extrabold text-white tabular-nums">
                  24+
                </div>
                <div className="text-xs text-white/80 mt-0.5 leading-snug">
                  Online Degree Tracks
                </div>
              </div>
              <div>
                <div className="font-display text-xl sm:text-2xl font-extrabold text-white tabular-nums">
                  ₹2,083<span className="text-xs font-semibold text-white/85">/mo</span>
                </div>
                <div className="text-xs text-white/80 mt-0.5 leading-snug">
                  Starting Zero-Cost EMI
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Auto-Scrolling 6-University Interactive Campus Showcase */}
          <div
            className="lg:col-span-6 flex flex-col items-center lg:items-end"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div className="max-w-lg w-full">
              {/* Main Auto-Scrolling Slide Viewport */}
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
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
                      <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 flex items-end justify-between gap-3 text-white">
                        <div className="min-w-0">
                          <span className="inline-block text-[10px] sm:text-[11px] font-bold uppercase tracking-wider bg-[#F26522] text-white px-2.5 py-0.5 rounded mb-1.5 shadow-sm">
                            {uni.accreditation}
                          </span>
                          <h2 className="font-display text-base sm:text-lg font-extrabold leading-snug truncate">
                            {uni.name}
                          </h2>
                          <p className="text-xs text-white/85 truncate">{uni.location}</p>
                        </div>
                        <span className="shrink-0 inline-flex items-center gap-1 bg-white text-[#1A1A1A] group-hover:bg-[#F26522] group-hover:text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow transition-colors">
                          <span>View</span> <ArrowUpRight size={14} />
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

              {/* 6-University Quick Selector Strip */}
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
                          referrerPolicy="no-referrer"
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
