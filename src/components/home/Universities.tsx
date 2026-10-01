import React from 'react';
import { Link } from 'react-router-dom';
import { IMAGES } from '../../data/images';

export function Universities() {
  return (
    <section className="py-20 bg-white cv-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-[1.5rem] md:text-[2.25rem] font-bold text-[#1A1A1A] mb-4">
            Our University Program Partners
          </h2>
          <div className="w-24 h-1 bg-[#F26522] mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* MUJ Card */}
          <div className="bg-[#F5F5F5] rounded-xl p-8 border border-gray-200 flex flex-col h-full hover:shadow-lg transition-shadow duration-300">
            <div className="flex items-start gap-6 mb-6">
              <div className="w-20 h-20 bg-white rounded-lg shadow-sm flex items-center justify-center p-2 flex-shrink-0">
                <img src={IMAGES.mujLogo} alt="MUJ Logo" width="80" height="80" loading="lazy" decoding="async" className="max-w-full max-h-full object-contain" referrerPolicy="no-referrer" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-[#1A1A1A] mb-2">Manipal University Jaipur</h3>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-[#F26522] text-white text-xs font-bold px-2 py-1 rounded">NAAC A+</span>
                  <span className="bg-gray-200 text-[#333333] text-xs font-medium px-2 py-1 rounded">Est. 1999</span>
                  <span className="bg-gray-200 text-[#333333] text-xs font-medium px-2 py-1 rounded">Jaipur, Rajasthan</span>
                </div>
              </div>
            </div>
            
            <div className="mt-auto pt-6 border-t border-gray-300 flex items-center justify-between">
              <span className="text-[#666666] font-medium">9 Programs Available</span>
              <Link to="/university/manipal-university-jaipur-muj" className="text-[#F26522] font-bold hover:underline flex items-center gap-1">
                View Programs <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          {/* SMU Card */}
          <div className="bg-[#F5F5F5] rounded-xl p-8 border border-gray-200 flex flex-col h-full hover:shadow-lg transition-shadow duration-300">
            <div className="flex items-start gap-6 mb-6">
              <div className="w-20 h-20 bg-white rounded-lg shadow-sm flex items-center justify-center p-2 flex-shrink-0">
                <img src={IMAGES.smuLogo} alt="SMU Logo" width="80" height="80" loading="lazy" decoding="async" className="max-w-full max-h-full object-contain" referrerPolicy="no-referrer" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-[#1A1A1A] mb-2">Sikkim Manipal University</h3>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-[#1A1A1A] text-white text-xs font-bold px-2 py-1 rounded">NAAC A+</span>
                  <span className="bg-gray-200 text-[#333333] text-xs font-medium px-2 py-1 rounded">Pioneer in Online Education</span>
                </div>
              </div>
            </div>
            
            <div className="mt-auto pt-6 border-t border-gray-300 flex items-center justify-between">
              <span className="text-[#666666] font-medium">7 Programs Available</span>
              <Link to="/university/sikkim-manipal-university-smu" className="text-[#F26522] font-bold hover:underline flex items-center gap-1">
                View Programs <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
