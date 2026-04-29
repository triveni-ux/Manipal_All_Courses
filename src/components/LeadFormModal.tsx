import React, { useState, useEffect } from 'react';
import { useModal } from '../context/ModalContext';
import { submitLeadForm } from '../utils/sheets';
import { COURSE_SPECIALIZATIONS, COURSES } from '../data/courses';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function LeadFormModal() {
  const { isOpen, closeModal, formContext, showToast } = useModal();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [workExperience, setWorkExperience] = useState('');
  const [specialization, setSpecialization] = useState('');
  const [selectedCourseId, setSelectedCourseId] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setFullName('');
      setEmail('');
      setPhone('');
      setWorkExperience('');
      setSpecialization('');
      setSelectedCourseId('');
    }
  }, [isOpen]);

  const isHomepageHero = formContext?.form_trigger === 'homepage_hero';
  
  let inferredContext = { ...formContext };
  if (!isHomepageHero && !inferredContext.course_name && typeof window !== 'undefined') {
    const currentPath = window.location.pathname;
    const courseFromUrl = COURSES.find(c => c.slug === currentPath);
    if (courseFromUrl) {
      inferredContext.course_name = courseFromUrl.shortName;
      inferredContext.course_degree = courseFromUrl.degree;
      inferredContext.university = courseFromUrl.university;
      inferredContext.university_code = courseFromUrl.universityCode;
    }
  }

  let currentCourseId = '';
  if (!isHomepageHero && inferredContext.course_name) {
    const course = COURSES.find(c => c.shortName === inferredContext.course_name && c.universityCode === inferredContext.university_code);
    if (course) currentCourseId = course.id;
  } else if (isHomepageHero) {
    currentCourseId = selectedCourseId;
  }

  const specializations = currentCourseId ? COURSE_SPECIALIZATIONS[currentCourseId] || [] : [];
  const showSpecialization = specializations.length > 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    let finalContext = { ...inferredContext };
    
    if (isHomepageHero && selectedCourseId) {
      const course = COURSES.find(c => c.id === selectedCourseId);
      if (course) {
        finalContext = {
          ...finalContext,
          course_name: course.shortName,
          course_degree: course.degree,
          university: course.university,
          university_code: course.universityCode,
        };
      }
    }

    try {
      const success = await submitLeadForm({
        fullName,
        email,
        phone,
        workExperience,
        specialization
      }, finalContext);

      if (success && typeof window !== 'undefined') {
        localStorage.setItem('formSubmitted', 'true');
        (window as any).dataLayer = (window as any).dataLayer || [];
        
        let eventName = 'success_formsubmit';
        if (finalContext.course_name?.toUpperCase().includes('BBA')) {
          eventName = 'success_formsubmit_bba';
        } else if (finalContext.course_name?.toUpperCase().includes('BCA')) {
          eventName = 'success_formsubmit_bca';
        }

        (window as any).dataLayer.push({ 
          event: eventName,
          form_trigger: finalContext.form_trigger,
          course: finalContext.course_name || 'General'
        });
      }
    } catch (err) {
      console.error("Form submission failed:", err);
    } finally {
      setIsSubmitting(false);
      closeModal();
      
      if (finalContext.form_trigger?.includes('brochure')) {
        const course = COURSES.find(c => 
          c.shortName === finalContext.course_name && 
          c.universityCode === finalContext.university_code &&
          c.degree === finalContext.course_degree
        );
        if (course?.brochureUrl) {
          window.open(course.brochureUrl, '_blank');
          showToast("🎉 Thank you! Your brochure is downloading.");
          return;
        }
      }
      
      showToast("🎉 Thank you! A counsellor will call you within 24 hours.");
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        >
          <motion.div 
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: "spring", duration: 0.5, bounce: 0.3 }}
            className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden relative"
          >
            <button 
              onClick={closeModal}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
              aria-label="Close modal"
            >
              <X size={24} />
            </button>
            
            <div className="p-6">
              <h2 className="text-2xl font-bold text-[#1A1A1A] mb-2">Take the Next Step</h2>
              <p className="text-[#666666] mb-6 text-sm">Fill out the form below and our expert counsellors will guide you.</p>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                {isHomepageHero && (
                  <div>
                    <label className="block text-sm font-medium text-[#333333] mb-1">Select Course *</label>
                    <select 
                      required
                      value={selectedCourseId}
                      onChange={(e) => {
                        setSelectedCourseId(e.target.value);
                        setSpecialization('');
                      }}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#F26522] focus:ring-1 focus:ring-[#F26522]"
                    >
                      <option value="">Select a course</option>
                      {COURSES.map(c => (
                        <option key={c.id} value={c.id}>{c.degree} ({c.universityCode})</option>
                      ))}
                    </select>
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-[#333333] mb-1">Full Name *</label>
                  <input 
                    type="text" 
                    required
                    value={fullName}
                    onChange={e => setFullName(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#F26522] focus:ring-1 focus:ring-[#F26522]"
                    placeholder="First & Last Name"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-[#333333] mb-1">Email Address *</label>
                  <input 
                    type="email" 
                    required
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#F26522] focus:ring-1 focus:ring-[#F26522]"
                    placeholder="name@example.com"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-[#333333] mb-1">Phone Number *</label>
                  <div className="flex">
                    <span className="inline-flex items-center px-3 rounded-l-lg border border-r-0 border-gray-300 bg-gray-50 text-gray-500 text-sm">
                      +91
                    </span>
                    <input 
                      type="tel" 
                      required
                      pattern="[0-9]{10}"
                      value={phone}
                      onChange={e => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                      className="flex-1 border border-gray-300 rounded-r-lg px-3 py-2 text-sm focus:outline-none focus:border-[#F26522] focus:ring-1 focus:ring-[#F26522]"
                      placeholder="9876543210"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-[#333333] mb-1">Work Experience *</label>
                  <select 
                    required
                    value={workExperience}
                    onChange={e => setWorkExperience(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#F26522] focus:ring-1 focus:ring-[#F26522]"
                  >
                    <option value="">Select experience</option>
                    <option value="Fresher (0 years)">Fresher (0 years)</option>
                    <option value="Less than 1 year">Less than 1 year</option>
                    <option value="1–2 years">1–2 years</option>
                    <option value="2–5 years">2–5 years</option>
                    <option value="5–10 years">5–10 years</option>
                    <option value="10+ years">10+ years</option>
                  </select>
                </div>

                {showSpecialization && (
                  <div>
                    <label className="block text-sm font-medium text-[#333333] mb-1">Specialization *</label>
                    <select 
                      required
                      value={specialization}
                      onChange={e => setSpecialization(e.target.value)}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#F26522] focus:ring-1 focus:ring-[#F26522]"
                    >
                      <option value="">Select specialization</option>
                      {specializations.map(spec => (
                        <option key={spec} value={spec}>{spec}</option>
                      ))}
                    </select>
                  </div>
                )}
                
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-[#F26522] hover:bg-[#D4551A] text-white font-semibold py-3 rounded-lg transition-colors mt-4 disabled:opacity-70"
                >
                  {isSubmitting ? 'Submitting...' : 'Get Free Counselling →'}
                </button>
              </form>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
