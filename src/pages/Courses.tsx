import React, { useState, useMemo, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { COURSES } from '../data/courses';
import { CourseCard } from '../components/CourseCard';
import { IMAGES } from '../data/images';

const CATEGORIES = ['All', 'Management', 'IT', 'Commerce', 'Arts'];
const LEVELS = ['All', 'UG', 'PG'];
const UNIVERSITIES = ['All', 'MUJ', 'SMU'];

export function Courses() {
  const location = useLocation();
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeLevel, setActiveLevel] = useState('All');
  const [activeUniversity, setActiveUniversity] = useState('All');

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const category = params.get('category');
    if (category && CATEGORIES.includes(category)) {
      setActiveCategory(category);
    }
  }, [location.search]);

  const filteredCourses = useMemo(() => {
    return COURSES.filter(course => {
      // Category filter
      if (activeCategory !== 'All') {
        if (activeCategory === 'IT' && course.category !== 'Information Technology') return false;
        if (activeCategory !== 'IT' && course.category !== activeCategory) return false;
      }

      // Level filter
      if (activeLevel !== 'All') {
        const isPG = course.degree.startsWith('Master');
        if (activeLevel === 'UG' && isPG) return false;
        if (activeLevel === 'PG' && !isPG) return false;
      }

      // University filter
      if (activeUniversity !== 'All' && course.universityCode !== activeUniversity) {
        return false;
      }

      return true;
    });
  }, [activeCategory, activeLevel, activeUniversity]);

  return (
    <div className="bg-[#F5F5F5] min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#F26522] to-[#D4551A] pt-16 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-20 pointer-events-none">
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full border-[40px] border-white/30"></div>
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6">Explore All Online Programs</h1>
          
          {/* Endorsement Strip */}
          <div className="bg-[#1A1A1A] text-white rounded-lg p-4 max-w-3xl mx-auto flex items-center gap-4 shadow-lg">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#F26522] to-[#D4551A] flex items-center justify-center text-white font-bold text-sm border-2 border-[#F26522] flex-shrink-0 overflow-hidden">
              <img src={IMAGES.abd} alt="AB de Villiers" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <p className="text-sm md:text-base italic text-left">
              "Learn without limits." — AB de Villiers, Brand Ambassador
            </p>
          </div>
        </div>
      </section>

      {/* Filter Row (Sticky) */}
      <div className="sticky top-[72px] z-30 bg-white border-b border-gray-200 shadow-sm py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
            
            {/* Categories */}
            <div className="flex overflow-x-auto w-full md:w-auto pb-2 md:pb-0 hide-scrollbar gap-2">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`whitespace-nowrap px-4 py-1.5 rounded-full text-sm font-semibold transition-colors ${
                    activeCategory === cat 
                      ? 'bg-[#F26522] text-white' 
                      : 'bg-white text-[#666666] border border-gray-300 hover:border-[#F26522] hover:text-[#F26522]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="flex gap-4 w-full md:w-auto overflow-x-auto pb-2 md:pb-0 hide-scrollbar">
              {/* Level */}
              <div className="flex gap-2 bg-gray-100 p-1 rounded-full">
                {LEVELS.map(level => (
                  <button
                    key={level}
                    onClick={() => setActiveLevel(level)}
                    className={`px-4 py-1 rounded-full text-sm font-semibold transition-colors ${
                      activeLevel === level 
                        ? 'bg-white text-[#1A1A1A] shadow-sm' 
                        : 'text-[#666666] hover:text-[#1A1A1A]'
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>

              {/* University */}
              <div className="flex gap-2 bg-gray-100 p-1 rounded-full">
                {UNIVERSITIES.map(uni => (
                  <button
                    key={uni}
                    onClick={() => setActiveUniversity(uni)}
                    className={`px-4 py-1 rounded-full text-sm font-semibold transition-colors ${
                      activeUniversity === uni 
                        ? 'bg-white text-[#1A1A1A] shadow-sm' 
                        : 'text-[#666666] hover:text-[#1A1A1A]'
                    }`}
                  >
                    {uni}
                  </button>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Course Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredCourses.length === 0 ? (
            <div className="text-center py-20">
              <h3 className="text-2xl font-bold text-[#1A1A1A] mb-2">No courses found</h3>
              <p className="text-[#666666]">Try adjusting your filters to see more results.</p>
              <button 
                onClick={() => {
                  setActiveCategory('All');
                  setActiveLevel('All');
                  setActiveUniversity('All');
                }}
                className="mt-6 text-[#F26522] font-semibold hover:underline"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCourses.map(course => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
