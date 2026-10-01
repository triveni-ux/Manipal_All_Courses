import React from 'react';

const STATS = [
  { value: 'Multiple', label: 'Online Degree Programs' },
  { value: 'Recognized', label: 'University Programs' },
  { value: 'Flexible', label: 'Online Learning Options' },
  { value: 'Student', label: 'Support Services' },
  { value: 'Learning', label: 'Across Multiple Disciplines' },
  { value: 'UGC-Entitled', label: 'Programs' },
];

export function Impact() {
  return (
    <section className="py-20 bg-white cv-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-[1.5rem] md:text-[2.25rem] font-bold text-[#1A1A1A] mb-4">
            Program Overview
          </h2>
          <div className="w-24 h-1 bg-[#F26522] mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-12">
          {STATS.map((stat, index) => (
            <div key={index} className="text-center flex flex-col items-center justify-center p-6 border-b-2 border-transparent hover:border-[#F26522] transition-colors duration-300">
              <div className="text-3xl md:text-4xl font-extrabold text-[#F26522] mb-3">
                {stat.value}
              </div>
              <div className="text-[#1A1A1A] font-semibold text-xs md:text-sm uppercase tracking-wide">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
