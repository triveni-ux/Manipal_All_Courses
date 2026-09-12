import React, { useState, useEffect } from 'react';
import { useModal } from '../context/ModalContext';
import { captureLead, validateLeadData } from '../services/leadService';
import { COURSE_SPECIALIZATIONS, COURSES } from '../data/courses';
import { X, ShieldCheck, CheckCircle2, Lock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { OtpVerification } from './OtpVerification';
import { isPhoneVerifiedLocally } from '../services/otpService';

export function LeadFormModal() {
  const { isOpen, closeModal, formContext, showToast } = useModal();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [workExperience, setWorkExperience] = useState('');
  const [specialization, setSpecialization] = useState('');
  const [selectedCourseId, setSelectedCourseId] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const [step, setStep] = useState<1 | 'otp' | 2>(1);
  const [isPhoneVerified, setIsPhoneVerified] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setFullName('');
      setEmail('');
      setPhone('');
      setWorkExperience('');
      setSpecialization('');
      setSelectedCourseId('');
      setFormError('');
      setStep(1);
      setIsPhoneVerified(false);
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

  const getFormCopy = (trigger: string): { title: string; subtitle: string; submitButtonText: string } => {
    const t = (trigger || '').toLowerCase();
    
    // Exit intent & scholarship triggers
    if (t.includes('exit_intent') || t.includes('scholarship')) {
      const isMba = inferredContext?.course_name?.toUpperCase().includes('MBA');
      return {
        title: "Exclusive Scholarship Offer",
        subtitle: isMba 
          ? "Unlock up to ₹25,000 scholarship + Free Coursera access from top global universities."
          : "Unlock exclusive merit & corporate fee scholarships for your program.",
        submitButtonText: "Claim Scholarship"
      };
    }
    if (t.includes('scroll_75')) {
      return {
        title: "Unlock Special Fee Benefits",
        subtitle: "Check your eligibility for early admission grants and flexible 0% interest EMI options.",
        submitButtonText: "Check Benefits"
      };
    }
    if (t.includes('brochure')) {
      return {
        title: "Download Brochure",
        subtitle: "Fill out the 2-step form below to download the official program brochure.",
        submitButtonText: "Download Brochure"
      };
    }
    if (t.includes('syllabus')) {
      return {
        title: "Download Syllabus",
        subtitle: "Fill out the 2-step form below to download the detailed course syllabus.",
        submitButtonText: "Download Syllabus"
      };
    }
    if (t.includes('eligibility')) {
      return {
        title: "Check Eligibility",
        subtitle: "Provide your details in this 2-step form to instantly check your degree eligibility.",
        submitButtonText: "Check Eligibility"
      };
    }
    if (t.includes('fee')) {
      return {
        title: "Get Fee Details",
        subtitle: "Provide your details to receive the detailed fee structure and EMI options.",
        submitButtonText: "Get Fee Details"
      };
    }
    if (t.includes('guidance') || t.includes('counselling') || t.includes('counseling') || t.includes('expert')) {
      return {
        title: "Free Career Counselling",
        subtitle: "Connect with our certified academic advisors for personalized guidance.",
        submitButtonText: "Get Free Counselling"
      };
    }
    if (t.includes('info')) {
      return {
        title: "Request Program Info",
        subtitle: "Fill out the 2-step form to receive comprehensive course & campus details.",
        submitButtonText: "Request Info"
      };
    }
    if (t.includes('apply') || t.includes('enroll') || t.includes('register')) {
      return {
        title: "Apply for Admission",
        subtitle: "Fill out the 2-step form below to start your online application process.",
        submitButtonText: "Apply Now"
      };
    }
    if (t.includes('contact')) {
      return {
        title: "Contact Admission Desk",
        subtitle: "Leave your query in this 2-step form and our team will respond within 24 hours.",
        submitButtonText: "Submit Message"
      };
    }
    
    return {
      title: "Take the Next Step",
      subtitle: "Fill out the 2-step form below and our expert counsellors will guide you.",
      submitButtonText: "Get Free Counselling"
    };
  };

  const formCopy = getFormCopy(inferredContext?.form_trigger || '');

  
  const handleNextStep = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    const validation = validateLeadData({ fullName, phone });
    if (!validation.valid) {
      setFormError(validation.error || "Please fill all required fields");
      showToast(validation.error || "Please fill all required fields", "error");
      return;
    }
    
    // If mobile is already verified locally in this session, proceed directly to Step 2
    if (isPhoneVerifiedLocally(phone) || isPhoneVerified) {
      setIsPhoneVerified(true);
      setStep(2);
      triggerStep1BackgroundCapture(true);
      return;
    }

    // Otherwise, transition to OTP verification step
    setStep('otp');
  };

  const triggerStep1BackgroundCapture = async (otpConfirmed: boolean) => {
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

    // Push Step 1 DataLayer Event for micro-conversion / drop-off tracking
    if (typeof window !== 'undefined') {
      (window as any).dataLayer = (window as any).dataLayer || [];
      const courseUpper = (finalContext.course_name || '').toUpperCase();
      const uniUpper = (finalContext.university_code || '').toUpperCase();
      
      let step1EventName = 'form_step1_submit';
      if (courseUpper.includes('MCA')) {
        step1EventName = uniUpper === 'SMU' ? 'form_step1_mca_smu' : (uniUpper === 'MUJ' ? 'form_step1_mca_muj' : 'form_step1_mca');
      } else if (courseUpper.includes('BBA')) {
        step1EventName = 'form_step1_bba';
      } else if (courseUpper.includes('BCA')) {
        step1EventName = 'form_step1_bca';
      } else if (courseUpper.includes('MBA')) {
        step1EventName = uniUpper === 'SMU' ? 'form_step1_mba_smu' : (uniUpper === 'MUJ' ? 'form_step1_mba_muj' : 'form_step1_mba');
      }

      (window as any).dataLayer.push({
        event: step1EventName,
        step: 1,
        form_trigger: finalContext.form_trigger || 'unknown',
        course: finalContext.course_name || 'General',
        university: finalContext.university_code || finalContext.university || '',
        phone_verified: otpConfirmed
      });
    }

    // Submit partial details in the background
    try {
      await captureLead({
        fullName,
        email: "", // Not filled yet in Step 1
        phone,
        workExperience: "",
        specialization: "",
        courseName: finalContext.course_name,
        courseDegree: finalContext.course_degree,
        university: finalContext.university,
        universityCode: finalContext.university_code,
        formTrigger: finalContext.form_trigger ? `${finalContext.form_trigger}_step1` : "modal_step1",
        pageUrl: finalContext.page_url,
        isOtpVerified: otpConfirmed,
      });
    } catch (err) {
      console.error("Step 1 background submission notice:", err);
    }
  };

  const handleOtpVerified = () => {
    setIsPhoneVerified(true);
    setStep(2);
    triggerStep1BackgroundCapture(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setFormError('');

    const validation = validateLeadData({ fullName, phone, email });
    if (!validation.valid) {
      setFormError(validation.error || "Please enter valid details");
      showToast(validation.error || "Please enter valid details", "error");
      return;
    }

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
      const response = await captureLead({
        fullName,
        email,
        phone,
        workExperience,
        specialization,
        courseName: finalContext.course_name,
        courseDegree: finalContext.course_degree,
        university: finalContext.university,
        universityCode: finalContext.university_code,
        formTrigger: finalContext.form_trigger,
        pageUrl: finalContext.page_url,
        isOtpVerified: isPhoneVerified || isPhoneVerifiedLocally(phone),
      });

      if (response.success) {
        if (typeof window !== 'undefined') {
          localStorage.setItem('formSubmitted', 'true');
          (window as any).dataLayer = (window as any).dataLayer || [];
          
          let eventName = 'success_formsubmit';
          const courseUpper = (finalContext.course_name || '').toUpperCase();
          const uniUpper = (finalContext.university_code || '').toUpperCase();

          if (courseUpper.includes('MCA')) {
            if (uniUpper === 'SMU') {
              eventName = 'success_formsubmit_mca_smu';
            } else if (uniUpper === 'MUJ') {
              eventName = 'success_formsubmit_mca_muj';
            } else {
              eventName = 'success_formsubmit_mca';
            }
          } else if (courseUpper.includes('BBA')) {
            eventName = 'success_formsubmit_bba';
          } else if (courseUpper.includes('BCA')) {
            eventName = 'success_formsubmit_bca';
          } else if (courseUpper.includes('MBA')) {
            if (uniUpper === 'SMU') {
              eventName = 'success_formsubmit_mba_smu';
            } else if (uniUpper === 'MUJ') {
              eventName = 'success_formsubmit_mba_muj';
            } else {
              eventName = 'success_formsubmit_mba';
            }
          }

          (window as any).dataLayer.push({ 
            event: eventName,
            form_trigger: finalContext.form_trigger,
            course: finalContext.course_name || 'General',
            university: finalContext.university_code || finalContext.university || '',
            leadId: response.leadId
          });
        }

        closeModal();
        
        const course = COURSES.find(c => 
          c.shortName === finalContext.course_name && 
          c.universityCode === finalContext.university_code &&
          c.degree === finalContext.course_degree
        );
        
        const brochureToOpen = course?.brochureUrl || '/brochures/brochure-3.pdf';
        
        window.open(brochureToOpen, '_blank');
        showToast("🎉 Thank you! Your brochure is opening in a new tab.");
      } else {
        const errorMsg = response.message || "Unable to submit your enquiry. Please try again.";
        setFormError(errorMsg);
        showToast(errorMsg, "error");
      }
    } catch (err) {
      console.error("Form submission failed:", err);
      const errorMsg = "Unable to submit your enquiry. Please try again.";
      setFormError(errorMsg);
      showToast(errorMsg, "error");
    } finally {
      setIsSubmitting(false);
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
              <h2 className="text-2xl font-bold text-[#1A1A1A] mb-2">{formCopy.title}</h2>
              <p className="text-[#666666] mb-4 text-sm">{formCopy.subtitle}</p>
              
              {formError && (
                <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-lg">
                  {formError}
                </div>
              )}
              
              <form onSubmit={step === 1 ? handleNextStep : handleSubmit} className="space-y-4">
                {step === 1 && (
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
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
                      <label className="block text-sm font-medium text-[#333333] mb-1">Phone Number *</label>
                      <div className="flex">
                        <span className="inline-flex items-center px-3 rounded-l-lg border border-r-0 border-gray-300 bg-gray-50 text-gray-500 text-sm font-medium">
                          +91
                        </span>
                        <input 
                          type="tel" 
                          required
                          pattern="[0-9]{10}"
                          maxLength={10}
                          value={phone}
                          onChange={e => {
                            setPhone(e.target.value.replace(/\D/g, '').slice(0, 10));
                            setIsPhoneVerified(false);
                          }}
                          className="flex-1 border border-gray-300 rounded-r-lg px-3 py-2 text-sm focus:outline-none focus:border-[#F26522] focus:ring-1 focus:ring-[#F26522]"
                          placeholder="10-digit mobile number"
                        />
                      </div>
                    </div>
                    
                    <button 
                      type="submit" 
                      className="w-full bg-[#F26522] hover:bg-[#D4551A] text-white font-semibold py-3 rounded-lg transition-colors mt-4 flex items-center justify-center gap-2 cursor-pointer shadow-md"
                    >
                      <Lock size={15} />
                      Verify Mobile & Continue →
                    </button>

                    <p className="text-[11px] text-gray-400 text-center leading-tight">
                      🔒 Official Counselor Verification • Zero Spam Guarantee
                    </p>
                  </motion.div>
                )}

                {step === 'otp' && (
                  <OtpVerification
                    phone={phone}
                    onVerified={handleOtpVerified}
                    onEditPhone={() => setStep(1)}
                    accentColor="#F26522"
                    buttonText="Verify & Proceed →"
                    subTitle="Please enter the 4-digit code sent to your mobile number"
                  />
                )}

                {step === 2 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="space-y-4"
                  >
                    {/* Mobile Verified Badge */}
                    <div className="bg-emerald-50 border border-emerald-200/80 rounded-xl px-3.5 py-2.5 flex items-center justify-between text-xs text-emerald-800">
                      <div className="flex items-center gap-2 font-medium">
                        <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
                        <span>Mobile Verified: <strong className="font-bold text-gray-900">+91 {phone}</strong></span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="text-[11px] text-gray-500 hover:text-gray-900 font-semibold underline underline-offset-2 cursor-pointer"
                      >
                        Change
                      </button>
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
                    
                    <div className="flex gap-3 pt-2">
                      <button 
                        type="button" 
                        onClick={() => setStep(1)}
                        className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 rounded-lg transition-colors"
                      >
                        ← Back
                      </button>
                      <button 
                        type="submit" 
                        disabled={isSubmitting}
                        className="flex-[2] bg-[#F26522] hover:bg-[#D4551A] text-white font-semibold py-3 rounded-lg transition-colors disabled:opacity-70"
                      >
                        {isSubmitting ? 'Submitting...' : formCopy.submitButtonText}
                      </button>
                    </div>
                  </motion.div>
                )}
              </form>

            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
