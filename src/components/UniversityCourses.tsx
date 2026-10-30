import React from 'react';
import { CourseCard } from './CourseCard';
import { Course } from '../data/courses';

interface UniversityCoursesProps {
  courses: Course[];
}

export function UniversityCourses({ courses }: UniversityCoursesProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {courses.map(course => (
        <CourseCard key={course.id} course={course} />
      ))}
    </div>
  );
}
