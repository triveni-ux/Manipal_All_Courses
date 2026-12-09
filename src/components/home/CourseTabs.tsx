import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, BookOpen, Clock, CheckCircle2 } from 'lucide-react';
import { COURSES, Course, COURSE_SPECIALIZATIONS } from '../../data/courses';
import { ALL_UNIVERSITIES_LIST } from '../../data/universities';
import { IMAGES } from '../../data/images';
import { useModal } from '../../context/ModalContext';

const CATEGORIES = ['All', 'Management', 'Information Technology', 'Commerce', 'Arts'] as const;
const UNIVERSITY_FILTERS = ['ALL', 'MUJ', 'SMU', 'AMITY', 'LPU', 'GLA', 'AJU'] as const;

const UNIVERSITY_LOGO_MAP: Record<string, string> = {
  MUJ: IMAGES.mujLogo,
  SMU: IMAGES.smuLogo,
  AMITY: IMAGES.amityOnlineLogo,
  LPU: IMAGES.lpuLogo,
  GLA: IMAGES.glaOnlineLogo,
  AJU: IMAGES.arkaJainLogo,
};

const FEATURED_HOME_IDS = new Set([
  'mba-muj',
  'mba-amity-online',
  'mca-muj',
  'bca-lpu-online',
  'bba-muj',
  'bcom-smu',
]);

export function CourseTabs() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [activeUniversity, setActiveUniversity] = useState<string>('ALL');
  const [showAllPrograms, setShowAllPrograms] = useState<boolean>(false);
  const { openModal } = useModal();

  const allPrograms: Course[] = useMemo(() => {
    const map = new Map<string, Course>();
    COURSES.forEach((c) => map.set(c.id, c));
    ALL_UNIVERSITIES_LIST.forEach((u) => {
      (u.courses || []).forEach((c) => {
        if (!map.has(c.id)) {
          map.set(c.id, c);
        }
      });
    });
    return Array.from(map.values());
  }, []);

  const filteredCourses = useMemo(() => {
    return allPrograms.filter((course) => {
      const matchesCat = activeCategory === 'All' || course.category === activeCategory;
      const matchesUni = activeUniversity === 'ALL' || course.universityCode === activeUniversity;
      return matchesCat && matchesUni;
    });
  }, [allPrograms, activeCategory, activeUniversity]);

  const isDefaultView = activeCategory === 'All' && activeUniversity === 'ALL';
  const visibleCourses = useMemo(() => {
    if (!isDefaultView || showAllPrograms) return filteredCourses;
    const curated = filteredCourses.filter((c) => FEATURED_HOME_IDS.has(c.id));
    return curated.length > 0 ? curated : filteredCourses.slice(0, 6);
  }, [filteredCourses, isDefaultView, showAllPrograms]);

  return (
    <section id="courses-section" className="py-16 sm:py-20 bg-slate-50 border-y border-slate-200 cv-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0F766E] mb-2">
              Program Directory
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
              Explore Online Degree Programs
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-2xl">
              Filter UGC-entitled undergraduate and postgraduate degrees by discipline or partner university.
            </p>
          </div>
          <Link
            to="/courses"
            className="text-sm font-semibold text-slate-900 hover:text-[#0F766E] inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
          >
            <span>Open Full Program Directory</span>
            <ArrowRight size={15} />
          </Link>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 mb-8">
          {/* Discipline Segmented Control */}
          <div className="flex overflow-x-auto hide-scrollbar bg-slate-200/75 p-1 rounded-lg gap-1 w-full lg:w-auto">
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setActiveCategory(category);
                    setShowAllPrograms(true);
                  }}
                  className={`px-3.5 py-2 rounded-md text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                    isActive
                      ? 'bg-white text-slate-950 shadow-xs'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* University Filter */}
          <div className="flex overflow-x-auto hide-scrollbar items-center gap-1.5">
            {UNIVERSITY_FILTERS.map((uniCode) => {
              const isActive = activeUniversity === uniCode;
              return (
                <button
                  key={uniCode}
                  type="button"
                  onClick={() => {
                    setActiveUniversity(uniCode);
                    setShowAllPrograms(true);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                    isActive
                      ? 'bg-slate-950 border-slate-950 text-white'
                      : 'bg-white border-slate-200 text-slate-700 hover:border-slate-400'
                  }`}
                >
                  {uniCode === 'ALL' ? 'All Universities' : uniCode}
                </button>
              );
            })}
          </div>
        </div>

        {/* Program Cards Grid */}
        {visibleCourses.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
            <h3 className="font-display text-lg font-bold text-slate-950 mb-1">
              No matching programs for this combination
            </h3>
            <p className="text-sm text-slate-600 mb-4">
              Try resetting your filters to browse all {allPrograms.length} online degree programs.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('All');
                setActiveUniversity('ALL');
                setShowAllPrograms(false);
              }}
              className="bg-[#0F766E] hover:bg-[#115E59] text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {visibleCourses.map((course) => {
              const specCount =
                course.specializations?.length || COURSE_SPECIALIZATIONS[course.id]?.length || 0;
              const formattedFee = course.fees.startsWith('Contact')
                ? 'On Enquiry'
                : course.fees.startsWith('₹')
                ? course.fees
                : `₹${course.fees}`;

              return (
                <article
                  key={course.id}
                  className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between hover:border-slate-400 transition-colors duration-150"
                >
                  <div>
                    {/* Top Row: University Mark & Unboxed Metadata */}
                    <div className="flex items-center justify-between gap-3 pb-3.5 border-b border-slate-100">
                      <img
                        src={UNIVERSITY_LOGO_MAP[course.universityCode] || IMAGES.smuLogo}
                        alt={course.university}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="h-7 w-auto max-w-[110px] object-contain"
                      />
                      <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500 tabular-nums shrink-0">
                        <span>{course.category === 'Information Technology' ? 'IT' : course.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 text-slate-700 font-semibold">
                          <Star size={12} className="text-amber-500 fill-amber-500" />
                          {course.rating}
                        </span>
                      </div>
                    </div>

                    {/* Title & University */}
                    <h3 className="font-display text-base sm:text-lg font-bold text-slate-950 leading-snug mt-4 mb-1">
                      <Link to={course.slug} className="hover:text-[#0F766E] transition-colors">
                        {course.degree}
                      </Link>
                    </h3>
                    <p className="text-xs font-medium text-slate-500 mb-4">{course.university}</p>

                    {/* Specs & Eligibility */}
                    <div className="space-y-2 text-xs sm:text-[13px] text-slate-600 mb-5">
                      <div className="flex items-start gap-2">
                        <CheckCircle2 size={15} className="text-[#0F766E] mt-0.5 shrink-0" />
                        <span className="line-clamp-2">{course.eligibility}</span>
                      </div>
                      {specCount > 0 && (
                        <div className="flex items-center gap-2">
                          <BookOpen size={15} className="text-slate-400 shrink-0" />
                          <span className="tabular-nums">
                            {specCount} Specializations Available
                          </span>
                        </div>
                      )}
                      <div className="flex items-center gap-2">
                        <Clock size={15} className="text-slate-400 shrink-0" />
                        <span className="tabular-nums">{course.duration}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    {/* Fee & EMI Strip */}
                    <div className="pt-3.5 pb-4 border-t border-slate-100 flex items-center justify-between gap-2 text-xs sm:text-sm tabular-nums">
                      <div>
                        <span className="text-[11px] text-slate-400 block">Indicative Total Fee</span>
                        <span className="font-bold text-slate-950">{formattedFee}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-[11px] text-slate-400 block">Monthly EMI</span>
                        <span className="font-semibold text-[#0F766E]">
                          {course.emi ? `From ₹${course.emi}/mo` : 'Semester Plans'}
                        </span>
                      </div>
                    </div>

                    {/* Card Buttons */}
                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() =>
                          openModal({
                            course_name: course.shortName,
                            course_degree: course.degree,
                            university: course.university,
                            university_code: course.universityCode,
                            form_trigger: 'home_course_card',
                            page_url: window.location.href,
                          })
                        }
                        className="flex-1 bg-[#0F766E] hover:bg-[#115E59] text-white text-xs sm:text-sm font-semibold py-2.5 px-3.5 rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer text-center"
                      >
                        Get Counselling
                      </button>
                      <Link
                        to={course.slug}
                        className="flex-1 bg-white border border-slate-300 hover:border-slate-900 text-slate-900 text-xs sm:text-sm font-semibold py-2.5 px-3.5 rounded-lg transition-colors duration-150 whitespace-nowrap text-center"
                      >
                        Program Details
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Expand / View All Footer */}
        {isDefaultView && filteredCourses.length > visibleCourses.length && (
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setShowAllPrograms(true)}
              className="bg-white border border-slate-300 hover:border-slate-900 text-slate-900 font-semibold text-sm px-6 py-2.5 rounded-lg transition-colors cursor-pointer"
            >
              Show All {filteredCourses.length} Programs Here
            </button>
            <Link
              to="/courses"
              className="text-sm font-semibold text-[#0F766E] hover:underline inline-flex items-center gap-1"
            >
              <span>Filter by UG / PG in Full Directory</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
