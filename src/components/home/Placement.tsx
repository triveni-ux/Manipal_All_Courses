import React from 'react';
import { GraduationCap, BookOpen, Clock, Headphones } from 'lucide-react';

const RESOURCES = [
  { 
    icon: <BookOpen size={32} />, 
    title: 'Online Learning Support', 
    description: 'Access learning materials, recorded sessions, and academic resources where applicable.' 
  },
  { 
    icon: <Clock size={32} />, 
    title: 'Flexible Learning', 
    description: 'Programs are designed to support students and working professionals through online learning formats.' 
  },
  { 
    icon: <Headphones size={32} />, 
    title: 'Student Guidance', 
    description: 'Admission guidance and program-related assistance are available through Marvell Education.' 
  },
];

export function Placement() {
  return (
    <section className="py-24 bg-[#111111] text-white cv-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-[1.5rem] md:text-[2.25rem] font-bold mb-4">
            Student Support & Learning Resources
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Online learning programs may include student support resources and academic assistance depending on the respective university offerings.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {RESOURCES.map((item, index) => (
            <div key={index} className="bg-white rounded-xl p-8 border-l-4 border-[#F26522] shadow-lg transform hover:-translate-y-2 transition-transform duration-300">
              <div className="text-[#F26522] mb-6 bg-[#F5F5F5] w-16 h-16 rounded-full flex items-center justify-center">
                {item.icon}
              </div>
              <div className="text-xl font-bold text-[#1A1A1A] mb-3">
                {item.title}
              </div>
              <div className="text-[#666666] text-sm leading-relaxed">
                {item.description}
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
              <h3 className="text-xl font-bold mb-3">Explore Programs</h3>
              <p className="text-gray-400 text-sm">Review available online degree programs and eligibility details.</p>
            </div>
            
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-[#F26522] text-white flex items-center justify-center text-2xl font-bold mb-6 shadow-[0_0_20px_rgba(242,101,34,0.4)]">2</div>
              <h3 className="text-xl font-bold mb-3">Online Learning</h3>
              <p className="text-gray-400 text-sm">Access digital learning resources and program materials through university platforms.</p>
            </div>
            
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-[#F26522] text-white flex items-center justify-center text-2xl font-bold mb-6 shadow-[0_0_20px_rgba(242,101,34,0.4)]">3</div>
              <h3 className="text-xl font-bold mb-3">Program Completion</h3>
              <p className="text-gray-400 text-sm">Complete the program as per university guidelines and requirements.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
