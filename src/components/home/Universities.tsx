import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { ALL_UNIVERSITIES_LIST } from '../../data/universities';
import { COURSES } from '../../data/courses';
import { useModal } from '../../context/ModalContext';

export function Universities() {
  const { openModal } = useModal();

  return (
    <section className="py-16 sm:py-20 bg-white cv-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 pb-6 border-b border-slate-200">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0F766E] mb-2">
              Partner Institutions
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
              Six Accredited Universities, One Guidance Desk
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-2xl">
              Compare NAAC grades, LMS delivery, tuition fee options, and online proctored assessment models across our partner universities.
            </p>
          </div>
          <Link
            to="/courses"
            className="text-sm font-semibold text-slate-900 hover:text-[#0F766E] inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
          >
            <span>Compare all programs</span>
            <ArrowRight size={15} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ALL_UNIVERSITIES_LIST.map((uni) => {
            const programCount =
              uni.courses && uni.courses.length > 0
                ? uni.courses.length
                : COURSES.filter((c) => c.universityCode === uni.code).length;

            const examFormat = uni.quickStats[3]?.value || 'Online Proctored';

            return (
              <article
                key={uni.slug}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col h-full hover:border-slate-400 transition-colors duration-150"
              >
                {/* Campus Header Visual */}
                <Link
                  to={`/university/${uni.slug}`}
                  className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100 block group"
                >
                  <img
                    src={uni.campusImage}
                    alt={`${uni.name} Campus`}
                    width="480"
                    height="270"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-xs border border-slate-200/90 rounded-lg px-2.5 py-1.5 shadow-sm">
                    <img
                      src={uni.logo}
                      alt={`${uni.name} Logo`}
                      width="96"
                      height="28"
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="h-6 w-auto max-w-[110px] object-contain"
                    />
                  </div>
                </Link>

                {/* Body */}
                <div className="p-5 flex-grow flex flex-col">
                  <div className="text-xs font-medium text-slate-500 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 mb-2 tabular-nums">
                    <span className="text-[#0F766E] font-semibold">{uni.features[0]}</span>
                    <span aria-hidden="true">·</span>
                    <span>{uni.location}</span>
                    <span aria-hidden="true">·</span>
                    <span>{programCount} Programs</span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-slate-950 leading-snug mb-2">
                    <Link
                      to={`/university/${uni.slug}`}
                      className="hover:text-[#0F766E] transition-colors"
                    >
                      {uni.name}
                    </Link>
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed line-clamp-2 mb-4">
                    {uni.description}
                  </p>

                  <div className="mt-auto pt-3.5 border-t border-slate-100 grid grid-cols-2 gap-3 text-xs">
                    <div>
                      <span className="text-slate-400 block">Examination</span>
                      <span className="font-semibold text-slate-800 truncate block">{examFormat}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block">Admissions</span>
                      <span className="font-semibold text-slate-800 truncate block">
                        {uni.portalExperience.intakeCycles}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="px-5 pb-5 pt-1 flex items-center gap-2.5">
                  <Link
                    to={`/university/${uni.slug}`}
                    className="flex-1 bg-slate-950 hover:bg-[#0F766E] text-white text-xs sm:text-sm font-semibold py-2.5 px-4 rounded-lg transition-colors duration-150 text-center inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
                  >
                    <span>View University</span>
                    <ArrowUpRight size={14} />
                  </Link>
                  <button
                    type="button"
                    onClick={() =>
                      openModal({
                        university: uni.name,
                        university_code: uni.code,
                        form_trigger: 'home_university_card',
                        page_url: window.location.href,
                      })
                    }
                    className="border border-slate-300 hover:border-slate-900 text-slate-800 text-xs sm:text-sm font-semibold py-2.5 px-3.5 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Get Fees
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
