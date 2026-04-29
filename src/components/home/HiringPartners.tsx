import React from 'react';
import { IMAGES } from '../../data/images';

export function HiringPartners() {
  const row1 = IMAGES.hiringPartners.slice(0, Math.ceil(IMAGES.hiringPartners.length / 2));
  const row2 = IMAGES.hiringPartners.slice(Math.ceil(IMAGES.hiringPartners.length / 2));

  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-12">
        <h2 className="text-[1.5rem] md:text-[2.25rem] font-bold text-[#1A1A1A] mb-4">
          Trusted by 500+ Hiring Partners
        </h2>
        <p className="text-[#666666] max-w-2xl mx-auto text-lg">
          Our graduates are placed at India's leading companies across sectors.
        </p>
      </div>

      <div className="relative w-full overflow-hidden logo-strip-container">
        {/* Row 1: Left to Right */}
        <div className="flex w-max logo-row-1 mb-8 gap-5">
          {[...row1, ...row1].map((logo, index) => (
            <div key={`r1-${index}`} className="w-[140px] h-[60px] bg-white border border-[#E0E0E0] rounded-[8px] flex items-center justify-center p-3 flex-shrink-0 shadow-sm">
              <img src={logo} alt="Hiring Partner" className="max-w-full max-h-full object-contain" referrerPolicy="no-referrer" />
            </div>
          ))}
        </div>

        {/* Row 2: Right to Left */}
        <div className="flex w-max logo-row-2 gap-5">
          {[...row2, ...row2].map((logo, index) => (
            <div key={`r2-${index}`} className="w-[140px] h-[60px] bg-white border border-[#E0E0E0] rounded-[8px] flex items-center justify-center p-3 flex-shrink-0 shadow-sm">
              <img src={logo} alt="Hiring Partner" className="max-w-full max-h-full object-contain" referrerPolicy="no-referrer" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
