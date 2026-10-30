import React, { useMemo, lazy, Suspense } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { COURSES } from '../data/courses';
import { IMAGES } from '../data/images';

const UniversityCourses = lazy(() => import('../components/UniversityCourses').then(m => ({ default: m.UniversityCourses })));

const UNIVERSITY_DATA = {
  'manipal-university-jaipur-muj': {
    name: 'Manipal University Jaipur',
    code: 'MUJ',
    logo: IMAGES.mujLogo,
    description: 'Manipal University Jaipur (MUJ) offers world-class online degree programs designed to empower professionals and students. With NAAC A+ accreditation, MUJ brings academic excellence to your fingertips.',
    features: ['NAAC A+ Accredited', 'UGC Entitled', 'Est. 1999', 'Jaipur, Rajasthan'],
    theme: 'from-[#F26522] to-[#D4551A]'
  },
  'sikkim-manipal-university-smu': {
    name: 'Sikkim Manipal University',
    code: 'SMU',
    logo: IMAGES.smuLogo,
    description: 'Sikkim Manipal University (SMU) is a pioneer in online education, offering industry-aligned programs that bridge the gap between academia and the corporate world.',
    features: ['NAAC A+ Accredited', 'UGC Entitled', 'Pioneer in Online Education', 'Gangtok, Sikkim'],
    theme: 'from-[#1A1A1A] to-[#333333]'
  }
};

export function University() {
  const { code } = useParams<{ code: string }>();
  
  const normalizedCode = code?.toLowerCase().trim().replace(/\/$/, '');
  const universityKey = Object.keys(UNIVERSITY_DATA).find(
    key => key.toLowerCase() === normalizedCode
  ) as keyof typeof UNIVERSITY_DATA | undefined;
  
  const universityInfo = universityKey ? UNIVERSITY_DATA[universityKey] : undefined;

  const universityCourses = useMemo(() => {
    if (!universityInfo) return [];
    return COURSES.filter(course => course.universityCode === universityInfo.code);
  }, [universityInfo]);

  if (!universityInfo) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F5F5F5]">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-[#1A1A1A] mb-4">University Not Found</h1>
          <p className="text-[#666666] mb-8">The university code "{code}" could not be found.</p>
          <a href="/courses" className="text-[#F26522] font-bold hover:underline">View All Programs</a>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F5F5F5] min-h-screen">
      {/* Hero Section */}
      <section className={`bg-gradient-to-r ${universityInfo.theme} pt-20 pb-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden`}>
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10 pointer-events-none">
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full border-[40px] border-white/30"></div>
          <div className="absolute top-1/2 left-10 w-32 h-32 rounded-full border-[20px] border-white/20"></div>
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
            <div className="w-32 h-32 md:w-48 md:h-48 bg-white rounded-2xl shadow-xl flex items-center justify-center p-4 flex-shrink-0">
              <img 
                src={universityInfo.logo} 
                alt={`${universityInfo.name} Logo`} 
                className="max-w-full max-h-full object-contain"
                loading="lazy"
                width="192"
                height="192"
                referrerPolicy="no-referrer"
              />
            </div>
            
            <div className="text-center md:text-left text-white">
              <h1 className="text-4xl md:text-5xl font-extrabold mb-4">{universityInfo.name}</h1>
              <p className="text-lg md:text-xl opacity-90 max-w-3xl mb-6">
                {universityInfo.description}
              </p>
              <div className="flex flex-wrap justify-center md:justify-start gap-3">
                {universityInfo.features.map((feature, idx) => (
                  <span key={idx} className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold border border-white/30">
                    {feature}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <h2 className="text-3xl font-bold text-[#1A1A1A] mb-2">
              Programs Offered by {universityInfo.code}
            </h2>
            <p className="text-[#666666] text-lg">
              Explore our comprehensive range of UGC-entitled online degree programs.
            </p>
          </div>

          <Suspense fallback={<div className="h-40 flex items-center justify-center">Loading Programs...</div>}>
            <UniversityCourses courses={universityCourses} />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
