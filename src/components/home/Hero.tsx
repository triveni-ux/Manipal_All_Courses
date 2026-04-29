import React from 'react';
import { useModal } from '../../context/ModalContext';
import { IMAGES } from '../../data/images';

export function Hero() {
  const { openModal } = useModal();

  return (
    <section className="bg-gradient-to-r from-[#F26522] to-[#D4551A] pt-16 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Abstract geometric shapes */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-20 pointer-events-none">
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full border-[40px] border-white/30"></div>
        <div className="absolute bottom-10 right-10 w-64 h-64 rounded-full border-[20px] border-white/20"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full border-[1px] border-white/40"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[420px]">
          
          {/* Left Column */}
          <div className="text-white">
            <h1 className="text-[2rem] md:text-[3.5rem] font-extrabold leading-tight mb-6">
              Earn a UGC-Entitled Degree From India's Top Universities — 100% Online
            </h1>
            <p className="text-lg md:text-xl mb-8 text-white/90 max-w-xl">
              Accredited programs from Manipal University Jaipur & Sikkim Manipal University. Study at your pace, build your future.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <button 
                onClick={() => {
                  document.getElementById('courses-section')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="bg-white text-[#1A1A1A] px-8 py-3.5 rounded-lg font-bold hover:bg-gray-100 transition-colors text-center"
              >
                Explore Courses
              </button>
              <button 
                onClick={() => openModal({ form_trigger: 'hero_cta', page_url: window.location.href })}
                className="bg-transparent border-2 border-white text-white px-8 py-3.5 rounded-lg font-bold hover:bg-white/10 transition-colors text-center"
              >
                Talk to a Counsellor
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium text-white/90">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-white"></span>
                95,000+ Learners
              </span>
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-white"></span>
                50+ Specializations
              </span>
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-white"></span>
                UGC Entitled
              </span>
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-white"></span>
                NAAC A+
              </span>
            </div>
          </div>

          {/* Right Column: Image */}
          <div className="flex justify-center lg:justify-end">
            <div className="rounded-[16px] shadow-2xl max-w-lg w-full relative overflow-hidden transform hover:-translate-y-2 transition-transform duration-300">
              <img 
                src={IMAGES.abd} 
                alt="AB de Villiers" 
                className="w-full h-auto object-cover rounded-[16px]"
                style={{ objectPosition: 'top center' }}
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
