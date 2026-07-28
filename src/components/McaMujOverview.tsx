import React from 'react';
import { useModal } from '../context/ModalContext';
import { Award, Monitor, Briefcase, GraduationCap, CheckCircle, Network, Cpu, Cloud, Shield, Layout, Database, Settings, Code, FileJson } from 'lucide-react';

export function McaMujOverview() {
  const { openModal } = useModal();

  const handleApplyClick = (trigger: string = 'mca_muj_overview') => {
    openModal({
      course_name: 'MCA',
      course_degree: 'Master of Computer Applications',
      university: 'Manipal University Jaipur',
      university_code: 'MUJ',
      form_trigger: trigger,
      page_url: window.location.href,
    });
  };

  const jobRoles = [
    { name: "Big Data", icon: <Database size={20} /> },
    { name: "AI & ML", icon: <Cpu size={20} /> },
    { name: "DevOps", icon: <Settings size={20} /> },
    { name: "Bioinformatics", icon: <Monitor size={20} /> },
    { name: "Cloud Computing", icon: <Cloud size={20} /> },
    { name: "Software Development", icon: <Code size={20} /> },
    { name: "Cybersecurity", icon: <Shield size={20} /> },
    { name: "Web Designing", icon: <Layout size={20} /> },
    { name: "Full Stack Development", icon: <FileJson size={20} /> },
    { name: "Troubleshooting", icon: <Network size={20} /> }
  ];

  return (
    <div className="space-y-16 mt-16 animate-fadeIn">
      {/* Point 2: Trust Indicators & Social Proof (Enhanced) */}
      <section>
        <div className="inline-flex items-center gap-2 text-[#F26522] font-bold text-sm tracking-widest uppercase mb-3">
          <Award size={18} /> Excellence Recognized
        </div>
        <h2 className="text-3xl font-extrabold text-[#1A1A1A] mb-8">Rankings & Accreditations</h2>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {[
            { rank: "Rank 3", title: "NIRF Ranked", sub: "Top Universities", color: "from-blue-50 to-white", borderColor: "border-blue-100", iconText: "NIRF" },
            { rank: "A++ Grade", title: "NAAC Accredited", sub: "High Quality Education", color: "from-orange-50 to-white", borderColor: "border-orange-100", iconText: "NAAC" },
            { rank: "Approved", title: "AICTE Programs", sub: "Technical Education", color: "from-green-50 to-white", borderColor: "border-green-100", iconText: "AICTE" },
            { rank: "Entitled", title: "UGC Degrees", sub: "Equivalent to Campus", color: "from-purple-50 to-white", borderColor: "border-purple-100", iconText: "UGC" },
            { rank: "IoE", title: "Inst. of Eminence", sub: "Global Recognition", color: "from-teal-50 to-white", borderColor: "border-teal-100", iconText: "IoE" },
          ].map((acc, i) => (
            <div key={i} className={`group relative bg-gradient-to-b ${acc.color} border ${acc.borderColor} rounded-xl p-4 flex flex-col items-center justify-center text-center shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300`}>
              <div className="absolute -top-3 bg-[#1A1A1A] text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
                {acc.rank}
              </div>
              <div className="w-12 h-12 bg-white rounded-full shadow-sm border border-gray-100 flex items-center justify-center mb-3 mt-2 group-hover:scale-110 transition-transform duration-300">
                <span className="font-extrabold text-[#1A1A1A] text-xs tracking-tight">{acc.iconText}</span>
              </div>
              <h3 className="font-bold text-gray-900 text-sm mb-1">{acc.title}</h3>
              <p className="text-[10px] text-gray-500 font-medium">{acc.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Point 4: Program Benefits (Enhanced Visuals) */}
      <section className="bg-gray-50 p-6 md:p-8 rounded-2xl border border-gray-200">
        <h2 className="text-3xl font-extrabold text-[#1A1A1A] mb-4">Program <span className="font-serif italic font-normal text-[#F26522]">benefits</span></h2>
        <p className="text-gray-600 mb-8 max-w-2xl">Designed for maximum flexibility and career impact, combining the best of online convenience with rigorous academics.</p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 relative z-10">
            {[
              { title: "UGC-entitled degrees", icon: <Award size={20} className="text-[#F26522]" /> },
              { title: "100% online experience", icon: <Monitor size={20} className="text-[#F26522]" /> },
              { title: "Placement assistance", icon: <Briefcase size={20} className="text-[#F26522]" /> },
              { title: "At-par with on-campus", icon: <GraduationCap size={20} className="text-[#F26522]" /> },
              { title: "Attractive scholarships", icon: <CheckCircle size={20} className="text-[#F26522]" /> },
              { title: "Manipal alumni status", icon: <Network size={20} className="text-[#F26522]" /> },
            ].map((benefit, i) => (
              <div key={i} className="bg-white p-3 sm:p-4 rounded-xl shadow-sm border border-gray-100 flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  {benefit.icon}
                </div>
                <h3 className="font-bold text-gray-900 text-sm flex-1 min-w-0 break-words leading-tight">{benefit.title}</h3>
              </div>
            ))}
          </div>

          <div className="relative mt-8 lg:mt-0">
            <img 
              src="https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80&w=800&h=600" 
              alt="Student learning online" 
              className="relative z-10 w-full h-auto rounded-2xl shadow-lg object-cover object-center aspect-video"
              referrerPolicy="no-referrer"
            />
            
            <div className="absolute -bottom-4 -left-4 z-20 bg-white p-3 rounded-lg shadow-xl border border-gray-100 flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle className="text-green-600" size={20} />
              </div>
              <div>
                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">Placement Support</p>
                <p className="text-sm font-extrabold text-gray-900">100% Assistance</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Point 5: Career Outcomes (Enhanced Grid Layout) */}
      <section className="bg-[#1A1A1A] p-6 md:p-8 rounded-2xl relative overflow-hidden text-center">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        
        <h2 className="text-3xl font-extrabold text-white mb-4 relative z-10">Job roles to <span className="font-serif italic font-normal text-[#F26522]">explore</span></h2>
        <p className="text-gray-400 mb-10 max-w-2xl mx-auto text-sm relative z-10">
          Our online MCA program equips you with the necessary skills and knowledge needed to establish a lucrative career in diverse IT roles.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 relative z-10">
          {jobRoles.map((role, idx) => (
            <div 
              key={idx} 
              className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4 flex flex-col items-center justify-center text-center hover:bg-white/10 transition-all duration-300 hover:border-white/20 cursor-pointer"
            >
              <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-[#F26522] mb-3 group-hover:scale-110 group-hover:bg-[#F26522] group-hover:text-white transition-all duration-300">
                {role.icon}
              </div>
              <h3 className="text-white font-semibold text-xs leading-tight tracking-wide group-hover:text-[#F26522] transition-colors">{role.name}</h3>
            </div>
          ))}
        </div>
        
        <div className="mt-10 relative z-10">
           <button 
              onClick={() => handleApplyClick('mca_career_roles')}
              className="bg-transparent border border-[#F26522] text-[#F26522] hover:bg-[#F26522] hover:text-white px-6 py-2.5 rounded-lg font-bold transition-all text-sm uppercase tracking-widest"
            >
              Get Career Counselling
            </button>
        </div>
      </section>
    </div>
  );
}
