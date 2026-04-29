import React from 'react';
import { GraduationCap, Briefcase, Users, MonitorPlay } from 'lucide-react';

const STATS = [
  { icon: <GraduationCap size={32} />, number: '25,000+', label: 'Learners Offered Placement Assistance' },
  { icon: <Briefcase size={32} />, number: '20,000+', label: 'Opportunities Created' },
  { icon: <Users size={32} />, number: '500+', label: 'Hiring Partners' },
  { icon: <MonitorPlay size={32} />, number: '1,000+', label: 'Industry-Readiness Videos & Live Sessions' },
];

export function Placement() {
  return (
    <section className="py-24 bg-[#111111] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-[1.5rem] md:text-[2.25rem] font-bold mb-4">
            100% Placement Assistance for Career Success
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            We don't just give you a degree — we help you land the job you deserve.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {STATS.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl p-8 border-l-4 border-[#F26522] shadow-lg transform hover:-translate-y-2 transition-transform duration-300">
              <div className="text-[#F26522] mb-6 bg-[#F5F5F5] w-16 h-16 rounded-full flex items-center justify-center">
                {stat.icon}
              </div>
              <div className="text-[2.5rem] font-bold text-[#1A1A1A] mb-2 leading-none">
                {stat.number}
              </div>
              <div className="text-[#666666] font-medium text-sm">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* 3-Step Career Journey */}
        <div className="relative max-w-4xl mx-auto">
          {/* Desktop dashed line */}
          <div className="hidden md:block absolute top-8 left-16 right-16 h-0.5 border-t-2 border-dashed border-[#F26522]/50 z-0"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-[#F26522] text-white flex items-center justify-center text-2xl font-bold mb-6 shadow-[0_0_20px_rgba(242,101,34,0.4)]">1</div>
              <h3 className="text-xl font-bold mb-3">Enroll</h3>
              <p className="text-gray-400 text-sm">Choose your program and get started in minutes</p>
            </div>
            
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-[#F26522] text-white flex items-center justify-center text-2xl font-bold mb-6 shadow-[0_0_20px_rgba(242,101,34,0.4)]">2</div>
              <h3 className="text-xl font-bold mb-3">Learn & Upskill</h3>
              <p className="text-gray-400 text-sm">Learn from industry experts with live & recorded sessions</p>
            </div>
            
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-[#F26522] text-white flex items-center justify-center text-2xl font-bold mb-6 shadow-[0_0_20px_rgba(242,101,34,0.4)]">3</div>
              <h3 className="text-xl font-bold mb-3">Get Hired</h3>
              <p className="text-gray-400 text-sm">Access 500+ hiring partners through our placement cell</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
