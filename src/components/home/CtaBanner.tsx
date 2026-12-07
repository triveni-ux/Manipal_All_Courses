import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useModal } from '../../context/ModalContext';

export function CtaBanner() {
  const { openModal } = useModal();

  return (
    <section className="py-14 sm:py-16 bg-slate-50 border-t border-slate-200 px-4 sm:px-6 lg:px-8 cv-auto">
      <div className="max-w-7xl mx-auto">
        <div className="bg-slate-950 text-white rounded-2xl p-8 sm:p-12 border border-slate-800 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-orange-400 mb-2">
              Personalized Admission Support
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight max-w-2xl text-balance">
              Start Exploring Online Degree Programs Today
            </h2>
            <p className="text-slate-300 text-sm sm:text-base mt-3 max-w-xl leading-relaxed">
              Speak with an admission counsellor to compare curriculum, eligibility, total fees, and zero-cost EMI options across all 6 partner universities.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
            <button
              type="button"
              onClick={() => openModal({ form_trigger: 'bottom_cta', page_url: window.location.href })}
              className="w-full sm:w-auto lg:w-64 bg-[#E8530E] hover:bg-[#CC4406] text-white px-6 py-3.5 rounded-lg font-semibold text-sm sm:text-base transition-colors duration-150 inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
            >
              <span>Get Free Counselling</span>
              <ArrowRight size={16} />
            </button>
            <Link
              to="/courses"
              className="w-full sm:w-auto lg:w-64 bg-transparent border border-slate-700 hover:border-white text-white px-6 py-3.5 rounded-lg font-semibold text-sm sm:text-base transition-colors duration-150 text-center whitespace-nowrap"
            >
              Explore All Programs
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
