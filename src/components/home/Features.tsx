import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useModal } from '../../context/ModalContext';

const ADMISSION_STEPS = [
  {
    number: '01.',
    title: 'Shortlist & Compare',
    description:
      'Compare curriculum, total tuition fees, and accreditations across MUJ, SMU, Amity, LPU, GLA, and Arka Jain with an advisor.',
  },
  {
    number: '02.',
    title: 'Document & DEB-ID Support',
    description:
      'Receive guided help for academic marksheet checks, photo ID upload, and mandatory UGC-DEB ID registration before applying.',
  },
  {
    number: '03.',
    title: 'Direct University Enrolment',
    description:
      'Pay semester fees or set up zero-cost EMI directly with the university to unlock your official LMS login and orientation schedule.',
  },
];

export function Features() {
  const { openModal } = useModal();

  return (
    <section className="py-16 sm:py-20 bg-white cv-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#D44A0B] mb-2">
            Learning &amp; Admission Model
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
            Built Around Working Schedules and Clear University Standards
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-2.5 leading-relaxed">
            Partner universities deliver structured digital coursework, remote proctored exams, and flexible financing while keeping full degree equivalence.
          </p>
        </div>

        {/* Asymmetric Bento Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Wide Feature Card */}
          <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                Digital Campus Delivery
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-950 tracking-tight mb-3">
                Weekend Live Classes, Recorded Replays, and Proctored Home Exams
              </h3>
              <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed max-w-xl">
                Attend interactive live faculty sessions on weekends or study self-paced through recorded lectures, downloadable e-books, and continuous internal assessments across mobile and desktop LMS portals.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-6 mt-6 border-t border-slate-200 tabular-nums">
              <div>
                <div className="font-display text-lg sm:text-xl font-extrabold text-slate-950">
                  70 / 30
                </div>
                <div className="text-xs text-slate-500 mt-0.5">Exam &amp; Internal Split</div>
              </div>
              <div>
                <div className="font-display text-lg sm:text-xl font-extrabold text-slate-950">
                  100% Online
                </div>
                <div className="text-xs text-slate-500 mt-0.5">Proctored Assessments</div>
              </div>
              <div>
                <div className="font-display text-lg sm:text-xl font-extrabold text-slate-950">
                  Jan &amp; Jul
                </div>
                <div className="text-xs text-slate-500 mt-0.5">Admission Cycles</div>
              </div>
            </div>
          </div>

          {/* Contrast Financial & Counselling Card */}
          <div className="lg:col-span-5 bg-slate-950 text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold text-orange-400 uppercase tracking-wider mb-2">
                Transparent Fee Support
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight mb-3">
                Zero-Cost EMI &amp; Scholarship Eligibility Checks
              </h3>
              <p className="text-sm sm:text-[15px] text-slate-300 leading-relaxed">
                Tuition fees are remitted directly to the university per semester or via flexible zero-cost monthly EMI options starting at ₹2,083/month, subject to university &amp; financial partner policies.
              </p>
            </div>

            <div className="pt-6 mt-6 border-t border-slate-800">
              <button
                type="button"
                onClick={() => openModal({ form_trigger: 'home_bento_emi', page_url: window.location.href })}
                className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-orange-300 transition-colors cursor-pointer"
              >
                <span>Check EMI &amp; scholarship options</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>

        {/* 3-Step Admission Journey */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-5">
          {ADMISSION_STEPS.map((step) => (
            <div
              key={step.number}
              className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="font-mono text-sm font-bold text-[#D44A0B] mb-2 tabular-nums">
                  {step.number}
                </div>
                <h3 className="font-display text-lg font-bold text-slate-950 mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
