import React from 'react';
import { Link } from 'react-router-dom';
import { useModal } from '../context/ModalContext';
import { Course, COURSE_SPECIALIZATIONS } from '../data/courses';
import { Clock, IndianRupee, Star, BookOpen, CheckCircle } from 'lucide-react';
import { IMAGES } from '../data/images';

interface CourseCardProps {
  course: Course;
  key?: React.Key;
}

const INDIAN_STUDENT_IMAGES = [
  'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=300&fit=crop',
  'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=600&h=300&fit=crop',
  'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=600&h=300&fit=crop',
  'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=600&h=300&fit=crop',
  'https://images.unsplash.com/photo-1543269865-cbf427effbad?w=600&h=300&fit=crop',
  'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600&h=300&fit=crop'
];

const UNIVERSITY_LOGO_MAP: Record<string, string> = {
  MUJ: IMAGES.mujLogo,
  SMU: IMAGES.smuLogo,
  AMITY: IMAGES.amityOnlineLogo,
  LPU: IMAGES.lpuLogo,
  GLA: IMAGES.glaOnlineLogo,
  AJU: IMAGES.arkaJainLogo,
};

const UNIVERSITY_BADGE_MAP: Record<string, string> = {
  MUJ: 'bg-[#F26522] text-white',
  SMU: 'bg-[#1A1A1A] text-white',
  AMITY: 'bg-[#0F2A56] text-white',
  LPU: 'bg-[#C2410C] text-white',
  GLA: 'bg-[#065F46] text-white',
  AJU: 'bg-[#7C2D12] text-white',
};

export function CourseCard({ course }: CourseCardProps) {
  const { openModal } = useModal();

  const handleApplyClick = () => {
    openModal({
      course_name: course.shortName,
      course_degree: course.degree,
      university: course.university,
      university_code: course.universityCode,
      form_trigger: 'card_apply_now',
      page_url: window.location.href,
    });
  };

  // Deterministic image selection based on course ID length
  const imageUrl = course.image || INDIAN_STUDENT_IMAGES[course.id.length % INDIAN_STUDENT_IMAGES.length];
  const specializationsCount = course.specializations?.length || COURSE_SPECIALIZATIONS[course.id]?.length || 0;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col h-full overflow-hidden">
      {/* Image Placeholder */}
      <div 
        className="h-48 bg-white w-full relative cursor-pointer"
        onClick={handleApplyClick}
      >
        <img 
          src={imageUrl} 
          alt={course.degree} 
          loading="lazy"
          decoding="async"
          width="400"
          height="192"
          className={`w-full h-full ${course.imageFit === 'contain' ? 'object-contain' : 'object-cover'}`}
          style={{ objectPosition: course.imagePosition || 'center 30%' }}
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="p-6 flex-grow flex flex-col">
        <div className="flex gap-2 mb-3">
          <span className={`text-[0.75rem] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${
            UNIVERSITY_BADGE_MAP[course.universityCode] || 'bg-[#1A1A1A] text-white'
          }`}>
            {course.universityCode}
          </span>
          {course.badge && (
            <span className="text-[0.75rem] font-bold px-2 py-0.5 rounded uppercase tracking-wider bg-[#FFC107] text-[#1A1A1A]">
              {course.badge}
            </span>
          )}
          <div className="ml-auto flex items-center gap-1 text-[#FFC107] font-bold text-xs">
            <Star size={12} fill="currentColor" /> {course.rating}
          </div>
        </div>

        <div className="flex justify-between items-start mb-4">
          <h3 className="text-[1.125rem] font-semibold text-[#1A1A1A] line-clamp-2 flex-grow pr-4">
            {course.degree}
          </h3>
          <img 
            src={UNIVERSITY_LOGO_MAP[course.universityCode] || IMAGES.smuLogo} 
            alt={course.universityCode} 
            className="w-20 h-20 object-contain flex-shrink-0 bg-white p-2 rounded-md border border-gray-100 shadow-sm"
          />
        </div>
        
        <p className="text-[#666666] text-sm mb-4">
          {course.university}
        </p>

        <div className="mb-5 space-y-2 flex-grow">
          <div className="flex items-start gap-2 text-sm text-[#444444]">
            <CheckCircle size={16} className="text-[#F26522] mt-0.5 flex-shrink-0" />
            <span className="line-clamp-2"><strong>Eligibility:</strong> {course.eligibility}</span>
          </div>
          {specializationsCount > 0 && (
            <div className="flex items-start gap-2 text-sm text-[#444444]">
              <BookOpen size={16} className="text-[#F26522] mt-0.5 flex-shrink-0" />
              <span><strong>{specializationsCount}</strong> Specializations Offered</span>
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100">
          <div className="flex items-center gap-2 text-[#333333] text-sm font-medium">
            <Clock size={16} className="text-[#F26522]" />
            <span>{course.duration}</span>
          </div>
          <div className="flex flex-col justify-center">
            {course.emi ? (
              <div className="flex items-center gap-2 text-[#333333] text-sm font-medium">
                <IndianRupee size={16} className="text-[#F26522]" />
                <span>EMI from ₹{course.emi}/month</span>
              </div>
            ) : course.shortName === 'MBA' ? (
              <div 
                onClick={handleApplyClick}
                className="flex items-center gap-2 text-[#333333] hover:text-[#F26522] text-sm font-medium cursor-pointer"
              >
                <IndianRupee size={16} className="text-[#F26522]" />
                <span>Contact for EMI</span>
              </div>
            ) : (
              <div 
                onClick={handleApplyClick}
                className="flex items-center gap-2 text-[#F26522] hover:text-[#D4551A] text-sm font-medium cursor-pointer"
              >
                <IndianRupee size={16} />
                <span className="underline">Get complete fee details</span>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="p-6 pt-0 mt-auto flex flex-col sm:flex-row gap-3">
        <button 
          onClick={handleApplyClick}
          className="flex-1 bg-[#F26522] hover:bg-[#D4551A] text-white px-4 py-2.5 rounded-lg font-semibold text-sm transition-colors text-center flex items-center justify-center"
        >
          Get Free Counselling
        </button>
        <Link 
          to={course.slug}
          className="flex-1 bg-white border-2 border-[#F26522] text-[#F26522] hover:bg-[#F26522] hover:text-white px-4 py-2.5 rounded-lg font-semibold text-sm transition-colors text-center flex items-center justify-center"
        >
          Learn more about {course.shortName}
        </Link>
      </div>
    </div>
  );
}
