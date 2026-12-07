import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { HIRING_PARTNERS } from '../../data/images';

interface StudentOutcomeStory {
  id: string;
  name: string;
  program: string;
  university: string;
  outcome: string;
  quote: string;
  avatar: string;
}

const VERIFIED_STORIES: StudentOutcomeStory[] = [
  {
    id: 'prakriti-muj',
    name: 'Prakriti Parasher',
    program: 'Online MBA',
    university: 'Manipal University Jaipur',
    outcome: 'Placed at LearnFlu',
    avatar: '/images/students/muj-prakriti.jpg',
    quote:
      'Features like the AI mock interviews, ATS score generator, and practical project extensions from Coursera courses prepared me directly for corporate interviews.',
  },
  {
    id: 'anney-amity',
    name: 'Anney George',
    program: 'Online MBA (Sales & Marketing)',
    university: 'Amity University Online',
    outcome: 'Dental Surgeon · 28+ Yrs Clinical Exp.',
    avatar: '/images/students/amity-anney.webp',
    quote:
      'I chose this program for its flexibility, allowing me to balance a demanding clinical career while building formal business acumen from a reputed university.',
  },
  {
    id: 'shrish-lpu',
    name: 'Shrish Raj',
    program: 'Online MBA',
    university: 'LPU Online',
    outcome: 'LPU Online Alumni',
    avatar: '/images/students/lpu-shrish.webp',
    quote:
      'Live weekend sessions and mentor guidance made it straightforward to keep pace with coursework alongside full-time professional responsibilities.',
  },
  {
    id: 'rajvikram-gla',
    name: 'Rajvikram',
    program: 'Online MBA',
    university: 'GLA University Online',
    outcome: 'Team Lead · BPO Operations',
    avatar: '/images/students/gla-rajvikram.webp',
    quote:
      'Balancing shift work with an MBA felt effortless on GLA’s LMS. The management case studies translated straight into better team leadership at work.',
  },
  {
    id: 'jayesh-muj',
    name: 'Jayesh Jadhav',
    program: 'Online MBA',
    university: 'Manipal University Jaipur',
    outcome: 'Placed at Bajaj Allianz',
    avatar: '/images/students/muj-jayesh.jpg',
    quote:
      'Transitioning from warehouse operations into project management was backed by helpful faculty interaction and practical communication modules.',
  },
  {
    id: 'shreya-aju',
    name: 'Shreya Tiwari',
    program: 'Online MBA',
    university: 'Arka Jain University',
    outcome: 'Arka Jain University Learner',
    avatar: '/images/students/aju-shreya.png',
    quote:
      'Structured SWAYAM LMS modules and accessible faculty mentoring gave me clarity throughout every semester without disrupting my schedule.',
  },
];

export function Placement() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scrollByCard = (direction: 'left' | 'right') => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const step = 360;
    el.scrollBy({ left: direction === 'left' ? -step : step, behavior: 'smooth' });
  };

  const partnerRow = [...HIRING_PARTNERS, ...HIRING_PARTNERS];

  return (
    <section className="py-16 sm:py-20 bg-[#F8FAFC] text-slate-900 cv-auto border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Carousel Controls */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#D44A0B] mb-2">
              Verified Student Voices
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-950">
              Real Graduates, Working Professionals &amp; Outcomes
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-2xl">
              Stories from learners enrolled across Manipal University Jaipur, Amity, LPU, GLA, and Arka Jain University.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollByCard('left')}
              aria-label="Scroll student stories left"
              className="w-10 h-10 rounded-lg border border-slate-300 hover:border-slate-900 bg-white text-slate-800 flex items-center justify-center transition-colors cursor-pointer shadow-xs"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard('right')}
              aria-label="Scroll student stories right"
              className="w-10 h-10 rounded-lg border border-slate-300 hover:border-slate-900 bg-white text-slate-800 flex items-center justify-center transition-colors cursor-pointer shadow-xs"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Horizontal Scrollable Stories */}
        <div
          ref={scrollContainerRef}
          className="flex gap-5 overflow-x-auto hide-scrollbar snap-x snap-mandatory pb-2"
        >
          {VERIFIED_STORIES.map((story) => (
            <article
              key={story.id}
              className="snap-start shrink-0 w-[85vw] sm:w-[360px] bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between shadow-sm hover:border-slate-300 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-500 mb-4">
                  <div className="flex items-center gap-0.5 text-amber-500" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={13} className="fill-amber-500" />
                    ))}
                  </div>
                  <span className="font-semibold text-[#D44A0B] truncate max-w-[180px]">
                    {story.university}
                  </span>
                </div>

                <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                  &ldquo;{story.quote}&rdquo;
                </p>
              </div>

              <div className="flex items-center gap-3 pt-5 mt-5 border-t border-slate-100">
                <img
                  src={story.avatar}
                  alt={story.name}
                  width="44"
                  height="44"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-11 h-11 rounded-full object-cover border-2 border-orange-500/30 shrink-0"
                />
                <div className="min-w-0">
                  <div className="font-display text-sm font-bold text-slate-950 truncate">
                    {story.name}
                  </div>
                  <div className="text-xs text-slate-500 truncate">
                    {story.program} · {story.outcome}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Adjacent Hiring Ecosystem */}
        <div className="mt-14 pt-10 border-t border-slate-200">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-600">
              Hiring Partners &amp; Placement Drive Employers Across Partner Universities
            </p>
            <p className="text-xs text-slate-500">
              Placement support varies by university &amp; program
            </p>
          </div>

          <div className="logo-strip-container overflow-hidden">
            <div className="logo-row-1 flex items-center gap-4 w-max">
              {partnerRow.map((partner, idx) => (
                <div
                  key={`${partner.name}-${idx}`}
                  className="bg-white border border-slate-200 rounded-lg px-5 py-2.5 h-12 flex items-center justify-center shrink-0 shadow-xs"
                >
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="h-6 w-auto max-w-[100px] object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
