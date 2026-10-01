import React from 'react';
import { Link } from 'react-router-dom';
import { useModal } from '../../context/ModalContext';

export function CtaBanner() {
  const { openModal } = useModal();

  return (
    <section className="bg-[#F26522] py-20 text-center px-4 sm:px-6 lg:px-8 cv-auto">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-6">
          Start Exploring Online Degree Programs
        </h2>
        <p className="text-white/90 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
          Explore UGC-entitled online degree programs offered by recognized universities through flexible online learning formats.
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button 
            onClick={() => openModal({ form_trigger: 'bottom_cta', page_url: window.location.href })}
            className="bg-white text-[#1A1A1A] hover:bg-gray-100 px-8 py-4 rounded-lg font-bold text-lg transition-colors shadow-lg"
          >
            Get Free Counselling
          </button>
          <Link 
            to="/courses"
            className="bg-transparent border-2 border-white text-white hover:bg-white/10 px-8 py-4 rounded-lg font-bold text-lg transition-colors"
          >
            Explore All Programs
          </Link>
        </div>
      </div>
    </section>
  );
}
