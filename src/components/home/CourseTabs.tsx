import React, { useState } from 'react';
import { COURSES } from '../../data/courses';
import { CourseCard } from '../CourseCard';

const CATEGORIES = ['All', 'Management', 'Information Technology', 'Commerce', 'Arts'];

export function CourseTabs() {
  const [activeTab, setActiveTab] = useState('All');

  const filteredCourses = activeTab === 'All' 
    ? COURSES 
    : COURSES.filter(course => course.category === activeTab);

  return (
    <section id="courses-section" className="py-20 bg-[#F5F5F5] cv-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-[1.5rem] md:text-[2.25rem] font-bold text-[#1A1A1A] mb-4">
            Explore Our Programs
          </h2>
          <p className="text-[#666666] max-w-2xl mx-auto">
            Explore UGC-entitled online degree programs offered by recognized universities through flexible online learning formats.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex overflow-x-auto pb-4 mb-8 -mx-4 px-4 sm:mx-0 sm:px-0 hide-scrollbar justify-start sm:justify-center gap-2">
          {CATEGORIES.map(category => (
            <button
              key={category}
              onClick={() => setActiveTab(category)}
              className={`whitespace-nowrap px-6 py-2.5 rounded-full font-semibold text-sm transition-all duration-200 ${
                activeTab === category
                  ? 'bg-[#F26522] text-white shadow-md'
                  : 'bg-white text-[#666666] border border-gray-200 hover:border-[#F26522] hover:text-[#F26522]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Course Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map(course => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </div>
    </section>
  );
}
