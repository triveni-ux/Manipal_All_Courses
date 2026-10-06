import React, { useState, useRef } from 'react';
import { Play, X, ShieldCheck, CheckCircle2, Video, Sparkles, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { useModal } from '../../context/ModalContext';

export interface VideoTestimonialItem {
  id: string;
  studentName: string;
  programme: string;
  university: string;
  thumbnail: string;
  youtubeId: string;
  isShort?: boolean;
  context: string;
  batchOrPlacement?: string;
  duration?: string;
}

export interface UniversityVideoConfig {
  id: 'muj' | 'amity' | 'smu' | 'shoolini' | 'lpu' | 'gla' | 'arkajain';
  name: string;
  badge: string;
  videos: VideoTestimonialItem[];
  isPlaceholder?: boolean;
  placeholderNotice?: string;
}

const UNIVERSITY_VIDEO_TESTIMONIALS: UniversityVideoConfig[] = [
  {
    id: 'muj',
    name: 'Manipal University Jaipur',
    badge: 'NAAC A+ • Verified Student Stories',
    videos: [
      {
        id: 'muj-daksh',
        studentName: 'Daksh Kumavat',
        programme: 'Online MBA',
        university: 'Manipal University Jaipur',
        thumbnail: 'https://img.youtube.com/vi/mXZIbGIP9xI/hqdefault.jpg',
        youtubeId: 'mXZIbGIP9xI',
        batchOrPlacement: 'Batch 11',
        context: 'Shares his journey pursuing the Online MBA at MUJ and how flexible online weekend classes helped accelerate his professional trajectory.'
      },
      {
        id: 'muj-karishma',
        studentName: 'Karishma Kalyani',
        programme: 'Online MBA',
        university: 'Manipal University Jaipur',
        thumbnail: 'https://img.youtube.com/vi/f7RxH9ET5yo/hqdefault.jpg',
        youtubeId: 'f7RxH9ET5yo',
        batchOrPlacement: 'Placed at Bajaj Allianz',
        context: 'Reflects on the comprehensive placement assistance and live faculty mentoring that helped her secure a role at Bajaj Allianz.'
      },
      {
        id: 'muj-harman',
        studentName: 'Harman Kaur',
        programme: 'Online MBA',
        university: 'Manipal University Jaipur',
        thumbnail: 'https://img.youtube.com/vi/EfLKghrgRM4/hqdefault.jpg',
        youtubeId: 'EfLKghrgRM4',
        batchOrPlacement: 'Batch 6',
        context: 'Highlights how the case-study methodology and practical assignments enhanced her managerial competence alongside full-time work.'
      },
      {
        id: 'muj-amol',
        studentName: 'Amol',
        programme: 'Online MBA',
        university: 'Manipal University Jaipur',
        thumbnail: 'https://img.youtube.com/vi/1Sr6Lxi1wgo/hqdefault.jpg',
        youtubeId: '1Sr6Lxi1wgo',
        batchOrPlacement: 'Batch 8',
        context: 'Explains the convenience of accessing recorded lecture archives and continuous mentor guidance throughout the 2-year Online MBA.'
      },
      {
        id: 'muj-riya',
        studentName: 'Riya Jain',
        programme: 'Online MBA',
        university: 'Manipal University Jaipur',
        thumbnail: 'https://img.youtube.com/vi/92s23kWFqzc/hqdefault.jpg',
        youtubeId: '92s23kWFqzc',
        batchOrPlacement: 'Batch 9',
        context: 'Details how the curriculum empowered her with strategic decision-making tools and flexible weekend learning.'
      },
      {
        id: 'muj-dhwani',
        studentName: 'Dhwani Rathod',
        programme: 'Online MBA',
        university: 'Manipal University Jaipur',
        thumbnail: 'https://img.youtube.com/vi/6EhmQFQNKKc/hqdefault.jpg',
        youtubeId: '6EhmQFQNKKc',
        batchOrPlacement: 'Placed at LearnFlu',
        context: 'Shares her placement success story and how the industry-aligned curriculum supported her career transition into corporate management.'
      }
    ]
  },
  {
    id: 'amity',
    name: 'Amity University Online',
    badge: "India's 1st Online University • Verified Reviews",
    videos: [
      {
        id: 'amity-shivangi',
        studentName: 'Shivangi Gupta',
        programme: 'Online MBA',
        university: 'Amity University Online',
        thumbnail: 'https://amityonline.com/_s/hqdefaultshivangi_19cbabce3a.jpg',
        youtubeId: 'wdvvBVBKFv0',
        isShort: true,
        batchOrPlacement: "MBA, Jan'25 Cohort",
        context: 'Shares her firsthand feedback on interactive digital sessions, LMS accessibility, and balancing her career during the Amity Online MBA.'
      },
      {
        id: 'amity-ayushi',
        studentName: 'Ayushi Podder',
        programme: 'Online MBA',
        university: 'Amity University Online',
        thumbnail: 'https://amityonline.com/_s/hqdefaultayushi_9526205528.jpg',
        youtubeId: '7k38R4nnpd0',
        isShort: true,
        batchOrPlacement: "MBA, Jan'25 Cohort",
        context: 'Explains how the flexible digital campus and expert masterclasses supported her academic progress and professional confidence.'
      }
    ]
  },
  {
    id: 'smu',
    name: 'Sikkim Manipal University',
    badge: 'NAAC A+ Accredited • CDOE',
    videos: [],
    isPlaceholder: true,
    placeholderNotice: 'Official student video testimonials for the Sikkim Manipal University Online MBA are currently being curated by the university media council. Check back soon or speak with an advisor for detailed alumni career stories.'
  },
  {
    id: 'shoolini',
    name: 'Shoolini University',
    badge: 'Top 100 NIRF • NAAC Accredited',
    videos: [],
    isPlaceholder: true,
    placeholderNotice: 'Video testimonials for the Online MBA cohort are currently being updated on the official Shoolini University online portal. Please reach out to our admissions team to connect with current scholars.'
  },
  {
    id: 'lpu',
    name: 'LPU Online',
    badge: 'NAAC A++ Accredited • UGC-Entitled',
    videos: [],
    isPlaceholder: true,
    placeholderNotice: 'Lovely Professional University Online learner video reviews for the current academic session are being published to the official student portal. Detailed placement records are available on request.'
  },
  {
    id: 'gla',
    name: 'GLA University',
    badge: 'NAAC A+ Accredited • UGC-Entitled',
    videos: [],
    isPlaceholder: true,
    placeholderNotice: 'GLA University Online video testimonials for the MBA programme are currently being updated by the university admissions board. Explore written reviews and verified alumni placement profiles above.'
  },
  {
    id: 'arkajain',
    name: 'Arka Jain University',
    badge: 'NAAC A Accredited • JGI Group',
    videos: [],
    isPlaceholder: true,
    placeholderNotice: 'Arka Jain University Online video testimonials for the MBA programme are currently being compiled. Speak with our admission counsellors for verified alumni career stories.'
  }
];

export interface MarketingVideoTestimonialsProps {
  genericVideos?: VideoTestimonialItem[];
  videoPlaceholderNotice?: string;
  videoTitle?: string;
  videoSubtitle?: string;
  defaultUnivId?: UniversityVideoConfig['id'];
}

export function MarketingVideoTestimonialsSection({
  genericVideos,
  videoPlaceholderNotice,
  videoTitle,
  videoSubtitle,
  defaultUnivId
}: MarketingVideoTestimonialsProps = {}) {
  const [selectedUnivId, setSelectedUnivId] = useState<UniversityVideoConfig['id']>(defaultUnivId || 'muj');
  const [activeModalVideo, setActiveModalVideo] = useState<VideoTestimonialItem | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const handleScrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -360, behavior: 'smooth' });
    }
  };

  const handleScrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 360, behavior: 'smooth' });
    }
  };

  const { openModal } = useModal();
  const currentUniv =
    UNIVERSITY_VIDEO_TESTIMONIALS.find((u) => u.id === selectedUnivId) ||
    UNIVERSITY_VIDEO_TESTIMONIALS[0];

  const displayVideos = genericVideos || currentUniv.videos;
  const isGenericMode = !!genericVideos;

  return (
    <section id="video-testimonials-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 cv-auto py-12">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-8">
        <div className="inline-block bg-[#FFF0EA] border border-[#FFC8B3] text-[#F26522] text-xs font-bold px-3.5 py-1 rounded-full uppercase tracking-wider mb-2.5 shadow-2xs">
          VERIFIED STUDENT STORIES
        </div>
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0B1B48] mb-2.5 tracking-tight">
          {videoTitle || "Hear directly from students about their experience with the programme:"}
        </h2>
        <p className="text-sm sm:text-base text-gray-600 mb-6 sm:mb-8">
          {videoSubtitle || "Real stories from working professionals and graduates who transformed their careers through our partner universities."}
        </p>
      </div>

      {/* Intrusive University Discovery Card */}
      {!isGenericMode && (
        <div className="bg-[#FFF6F2] border-2 border-[#FFC8B3] rounded-2xl p-4 sm:p-6 mb-7 shadow-2xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#F26522] text-white flex items-center justify-center shrink-0 shadow-xs">
                <Play size={14} className="fill-white ml-0.5" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-extrabold text-[#0B1B48]">
                  Explore Video Testimonials by Partner University
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 mt-0.5">
                  Select a university below to watch unfiltered student reviews and verified alumni journeys.
                </p>
              </div>
            </div>
            <span className="text-xs font-bold text-[#F26522] bg-[#FFF0EA] border border-[#FFC8B3] px-3.5 py-1.5 rounded-full whitespace-nowrap shadow-2xs self-start sm:self-auto">
              {UNIVERSITY_VIDEO_TESTIMONIALS.length} Partner Universities Available
            </span>
          </div>

          {/* Prominent University Buttons */}
          <div
            className="flex items-center gap-2.5 overflow-x-auto hide-scrollbar scroll-smooth py-1 -mx-2 px-2 sm:mx-0 sm:px-0"
            role="tablist"
            aria-label="University Video Testimonials Selection"
          >
            {UNIVERSITY_VIDEO_TESTIMONIALS.map((univ) => {
              const isActive = selectedUnivId === univ.id;
              const videoCount = univ.videos.length;
              return (
                <button
                  key={univ.id}
                  id={`video-tab-${univ.id}`}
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
                  {videoCount > 0 && (
                    <span
                      className={`text-[11px] font-extrabold ${
                        isActive
                          ? 'bg-white text-[#F26522] w-5 h-5 rounded-full flex items-center justify-center ml-0.5'
                          : 'bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded-full ml-0.5'
                      }`}
                    >
                      {videoCount}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Active University Context Banner */}
      {!isGenericMode && (
        <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 mb-6 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2.5 mb-1">
              <h3 className="text-base sm:text-lg font-extrabold text-[#0B1B48]">
                {currentUniv.name}
              </h3>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-700 bg-gray-50 border border-gray-200 px-3 py-1 rounded-full">
                <ShieldCheck size={13} className="text-[#F26522]" />
                {currentUniv.badge}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-gray-600">
              {currentUniv.videos.length > 0
                ? `Real, unfiltered video feedback from enrolled Online MBA candidates.`
                : `Official learner video repository for ${currentUniv.name}.`}
            </p>
          </div>
          <div className="shrink-0">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 bg-blue-50/80 border border-blue-200 px-3.5 py-1.5 rounded-lg">
              <Video size={14} className="text-blue-600" />
              {currentUniv.videos.length > 0 ? `${currentUniv.videos.length} Verified Videos` : 'In Production'}
            </span>
          </div>
        </div>
      )}

      {/* Horizontal Carousel Controls & Guidance */}
      {!currentUniv.isPlaceholder && displayVideos.length > 0 && (
        <div className="flex items-center justify-between text-xs text-gray-500 font-medium px-1 mb-3">
          <span className="flex items-center gap-1.5">
            <span>Scroll student stories</span>
            <span className="text-gray-300">•</span>
            <span className="font-bold text-[#F26522]">{displayVideos.length} Testimonials</span>
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleScrollLeft}
              aria-label="Scroll left"
              className="w-8 h-8 rounded-full bg-white border border-gray-200 text-gray-700 hover:border-[#F26522] hover:text-[#F26522] hover:bg-orange-50/60 flex items-center justify-center shadow-2xs transition-all cursor-pointer"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={handleScrollRight}
              aria-label="Scroll right"
              className="w-8 h-8 rounded-full bg-white border border-gray-200 text-gray-700 hover:border-[#F26522] hover:text-[#F26522] hover:bg-orange-50/60 flex items-center justify-center shadow-2xs transition-all cursor-pointer"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      )}

      {/* Content Area: Horizontally scrollable carousel across all screen sizes */}
      {(!isGenericMode && currentUniv.isPlaceholder) || displayVideos.length === 0 ? (
        <div className="bg-white border border-dashed border-gray-300 rounded-2xl p-8 sm:p-12 text-center max-w-2xl mx-auto shadow-xs">
          <div className="w-14 h-14 rounded-2xl bg-orange-50 text-[#F26522] mx-auto flex items-center justify-center mb-4">
            <Video size={28} />
          </div>
          <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#C87A18] bg-amber-50 border border-amber-200 px-3 py-1 rounded-full mb-3">
            Source Directory Update
          </span>
          <h3 className="text-xl font-bold text-[#0B1B48] mb-2">
            Video Testimonials Coming Soon
          </h3>
          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-6">
            {videoPlaceholderNotice || currentUniv.placeholderNotice ||
              'Official student video testimonials for this university are currently being compiled. Check back soon for updated learner stories.'}
          </p>
          <div className="inline-flex flex-wrap items-center justify-center gap-3 text-xs text-gray-600 font-medium bg-gray-50 p-3.5 rounded-xl border border-gray-200">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 size={14} className="text-green-600" /> UGC-Entitled Online Degree
            </span>
            <span className="text-gray-300">•</span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 size={14} className="text-green-600" /> Real Industry Outcomes
            </span>
            <span className="text-gray-300">•</span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 size={14} className="text-green-600" /> 100% Verifiable Credentials
            </span>
          </div>
        </div>
      ) : (
        /* Video cards: horizontally scrollable carousel row */
        <div
          ref={scrollContainerRef}
          className="flex gap-4 sm:gap-6 overflow-x-auto pb-4 pt-1 snap-x snap-mandatory hide-scrollbar scroll-smooth -mx-4 px-4 sm:mx-0 sm:px-0"
        >
          {displayVideos.map((item) => (
            <div
              key={item.id}
              className="min-w-[280px] w-[84vw] max-w-[340px] sm:w-[350px] shrink-0 snap-start bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-2xs hover:shadow-md hover:border-[#F26522]/50 transition-all duration-200 flex flex-col justify-between group cursor-pointer"
              onClick={() => setActiveModalVideo(item)}
            >
              <div>
                {/* Video Thumbnail with Play Overlay */}
                <div className="relative aspect-video bg-slate-900 overflow-hidden">
                  <img
                    src={item.thumbnail}
                    alt={`${item.studentName} - Video Testimonial`}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center transition-colors group-hover:bg-black/15">
                    <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-[#F26522] text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                      <Play size={22} className="fill-white ml-1" />
                    </div>
                  </div>

                  <span className="absolute top-2.5 right-2.5 bg-[#0F172A] text-white text-[10px] font-extrabold px-2.5 py-1 rounded-md uppercase tracking-wider shadow-2xs">
                    {item.isShort ? 'SHORT STORY' : 'STUDENT STORY'}
                  </span>

                  {item.batchOrPlacement && (
                    <span className="absolute bottom-2.5 left-2.5 bg-black/80 text-white text-xs font-bold px-2.5 py-1 rounded-md border border-white/20 backdrop-blur-2xs shadow-2xs">
                      {item.batchOrPlacement}
                    </span>
                  )}

                  {item.duration && (
                    <span className="absolute bottom-2.5 right-2.5 bg-black/85 text-white text-[10px] font-bold px-2 py-0.5 rounded border border-white/20 flex items-center gap-1 shadow-2xs">
                      <span className="text-[#F26522]">▶</span> {item.duration}
                    </span>
                  )}
                </div>

                {/* Card Info */}
                <div className="p-4 sm:p-5">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h4 className="text-base font-bold text-[#0B1B48] group-hover:text-[#F26522] transition-colors">
                      {item.studentName}
                    </h4>
                    <span className="text-xs font-bold text-[#F26522] shrink-0 mt-0.5">
                      {item.programme}
                    </span>
                  </div>

                  <p className="text-xs text-gray-500 font-medium mb-2.5">
                    {item.university}
                  </p>

                  <p className="text-xs text-gray-600 leading-relaxed line-clamp-3">
                    {item.context}
                  </p>
                </div>
              </div>

              {/* Card Footer */}
              <div className="px-4 sm:px-5 py-3.5 border-t border-gray-100 flex items-center justify-between text-xs mt-auto">
                <span className="text-[#F26522] font-semibold flex items-center gap-1.5 group-hover:underline">
                  <Play size={12} className="fill-[#F26522]" /> Watch Video
                </span>
                <span className="text-gray-400 font-medium text-[11px]">
                  Verified Learner
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Relevant CTA with Microtext after Video Testimonials (Requirement 4) */}
      <div className="mt-8 text-center">
        <button
          onClick={() => openModal('video_alumni_counselor')}
          className="bg-[#0B1B48] hover:bg-[#1a2f6c] text-white px-7 py-3 rounded-lg font-bold text-xs sm:text-sm transition-all shadow-md hover:shadow-lg inline-flex items-center gap-2 cursor-pointer"
        >
          <span>Speak with Enrolled Students &amp; Alumni Advisors</span>
          <ArrowRight size={16} />
        </button>
        <p className="text-[11px] text-gray-500 font-medium mt-2">
          ⚡ 100% Free Consultation • Connect with enrolled scholars • Unbiased guidance
        </p>
      </div>

      {videoPlaceholderNotice && (
        <div className="mt-8 bg-amber-50 border border-amber-200 text-amber-800 text-xs sm:text-sm p-4 rounded-lg text-center max-w-4xl mx-auto">
          <span className="font-bold">Note:</span> {videoPlaceholderNotice}
        </div>
      )}

      {/* Lightweight Video Modal Player (Only mounts player when user clicks) */}
      {activeModalVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs animate-in fade-in duration-200"
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveModalVideo(null)}
        >
          <div
            className="bg-white rounded-2xl p-4 sm:p-6 max-w-2xl w-full relative shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <span className="inline-block text-[11px] font-bold text-[#F26522] uppercase tracking-wider mb-0.5">
                  Verified Video Testimonial
                </span>
                <h3 className="text-lg font-bold text-[#0B1B48]">
                  {activeModalVideo.studentName} — {activeModalVideo.programme}
                </h3>
                <p className="text-xs text-gray-500">
                  {activeModalVideo.university}
                  {activeModalVideo.batchOrPlacement ? ` • ${activeModalVideo.batchOrPlacement}` : ''}
                </p>
              </div>

              <button
                type="button"
                id="close-video-modal-btn"
                aria-label="Close modal"
                onClick={() => setActiveModalVideo(null)}
                className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Embedded Responsive Video Player */}
            <div className="relative aspect-video bg-black rounded-xl overflow-hidden shadow-inner mb-4">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${activeModalVideo.youtubeId}?autoplay=1&rel=0`}
                title={`${activeModalVideo.studentName} Testimonial`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>

            {/* Modal Context & Footer */}
            <p className="text-xs text-gray-600 leading-relaxed mb-4">
              {activeModalVideo.context}
            </p>

            <div className="flex items-center justify-between pt-3 border-t border-gray-100">
              <div className="flex items-center gap-1.5 text-xs text-gray-500">
                <CheckCircle2 size={14} className="text-green-600" />
                <span>Verified student from official university media</span>
              </div>
              <button
                type="button"
                onClick={() => setActiveModalVideo(null)}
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
