import React from 'react';
import { Award, CheckCircle, Clock, Video, Briefcase, CreditCard } from 'lucide-react';

const FEATURES = [
  {
    icon: <Award size={28} />,
    title: "UGC-Entitled Degrees",
    description: "Degrees recognized by UGC and valid across India for government and private jobs."
  },
  {
    icon: <CheckCircle size={28} />,
    title: "Learn from NAAC A+ Universities",
    description: "Manipal University Jaipur and Sikkim Manipal University — both NAAC-accredited with national rankings."
  },
  {
    icon: <Clock size={28} />,
    title: "Flexible Learning",
    description: "Study anytime, anywhere. No commute, no fixed classroom hours. Designed for working professionals and busy learners."
  },
  {
    icon: <Video size={28} />,
    title: "Live Interactive Classes",
    description: "Real-time sessions with faculty, recorded lectures, and peer learning — the best of both worlds."
  },
  {
    icon: <Briefcase size={28} />,
    title: "Industry-Ready Curriculum",
    description: "Syllabi co-designed with industry experts to ensure job-relevant skills from day one."
  },
  {
    icon: <CreditCard size={28} />,
    title: "EMI & Scholarship Support",
    description: "Affordable fees with easy EMI options and merit-based scholarships available."
  }
];

export function Features() {
  return (
    <section className="py-20 bg-[#F5F5F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-[1.5rem] md:text-[2.25rem] font-bold text-[#1A1A1A] mb-4">
            Why Students Choose Online Manipal
          </h2>
          <div className="w-24 h-1 bg-[#F26522] mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {FEATURES.map((feature, index) => (
            <div key={index} className="bg-white rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100">
              <div className="w-14 h-14 rounded-lg bg-[#F26522]/10 text-[#F26522] flex items-center justify-center mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-[#1A1A1A] mb-3">{feature.title}</h3>
              <p className="text-[#666666] leading-relaxed text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
