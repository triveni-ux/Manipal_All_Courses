import React, { useState, useEffect, Suspense } from 'react';
import { useModal } from '../context/ModalContext';
import { captureLead, validateLeadData } from '../services/leadService';
import { FormContext } from '../utils/sheets';
import { trackConversion } from '../utils/conversionTracking';
import { COURSE_SPECIALIZATIONS, COURSES } from '../data/courses';
import { X, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
const OtpVerification = React.lazy(() => import('./OtpVerification'));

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
  const [step, setStep] = useState(1);
  const [verificationToken, setVerificationToken] = useState('');
  const [studentOrWorking, setStudentOrWorking] = useState<'Student' | 'Working Professional' | ''>('');
  const [workExperienceYears, setWorkExperienceYears] = useState<'0-2 Yrs' | '2-5 Yrs' | '5+ Yrs' | ''>('');
  const [studentStatus, setStudentStatus] = useState<'Undergraduate' | 'Postgraduate' | 'Final Yr UG' | ''>('');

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
      setVerificationToken('');
      setStudentOrWorking('');
      setWorkExperienceYears('');
      setStudentStatus('');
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
  const isMba = (inferredContext?.course_name || '').toUpperCase().includes('MBA') ||
                (inferredContext?.course_degree || '').toUpperCase().includes('MBA') ||
                (typeof window !== 'undefined' && window.location.pathname.includes('/mba/'));

  const getFormCopy = (trigger: string, context?: FormContext | null): { title: string; subtitle: string; submitButtonText: string } => {
    // 1. Direct explicit title/subtitle override from context if provided
    if (context?.title) {
      return {
        title: context.title,
        subtitle: context.subtitle || "Get a free comparison of fees, specialization depth and placement support.",
        submitButtonText: context.submitButtonText || "Get Programme Details"
      };
    }

    const t = (trigger || '').toLowerCase();
    
    // Manipal University Jaipur Online MBA specific exit intent (Appendix A: CRO Note #11)
    if ((t.includes('muj_mba') || t.includes('mba_muj') || ((context?.university_code === 'MUJ' || (context?.university || '').includes('Jaipur')) && (context?.course_name || '').toUpperCase().includes('MBA')) || (typeof window !== 'undefined' && window.location.pathname.includes('manipal-university-jaipur-online-mba'))) && (t.includes('exit_intent') || t.includes('leave'))) {
      return {
        title: "Still comparing Online MBA options?",
        subtitle: "Get a free side-by-side breakdown of MUJ fees, specializations and accreditation.",
        submitButtonText: "Get MBA Details"
      };
    }

    // Sikkim Manipal University Online MBA specific exit intent
    if ((t.includes('smu_mba') || t.includes('mba_smu') || ((context?.university_code === 'SMU' || (context?.university || '').toLowerCase().includes('sikkim')) && (context?.course_name || '').toUpperCase().includes('MBA')) || (typeof window !== 'undefined' && window.location.pathname.includes('sikkim-manipal-university-online-mba'))) && (t.includes('exit_intent') || t.includes('leave'))) {
      return {
        title: "Still comparing Online MBA options?",
        subtitle: "Get a free side-by-side breakdown of SMU fees, dual specializations and accreditation.",
        submitButtonText: "Get MBA Details"
      };
    }

    // Manipal University Jaipur Online MCA specific exit intent
    if ((t.includes('mca_muj') || t.includes('muj_mca') || (context?.university_code === 'MUJ' && (context?.course_name || '').includes('MCA')) || (typeof window !== 'undefined' && window.location.pathname.includes('manipal-university-jaipur'))) && (t.includes('exit_intent') || t.includes('leave'))) {
      return {
        title: "Still exploring MUJ's Online MCA?",
        subtitle: "Get a free breakdown of fees, specializations and placement support.",
        submitButtonText: "Get Programme Details"
      };
    }

    // MUJ & SMU Combined Comparison MCA exit intent (Appendix A: CRO Note #8)
    if ((t.includes('mca_manipal_compare') || t.includes('manipal_compare') || (typeof window !== 'undefined' && window.location.pathname.includes('manipal-jaipur-sikkim-manipal'))) && (t.includes('exit_intent') || t.includes('leave'))) {
      return {
        title: "Still deciding between MUJ and SMU?",
        subtitle: "Get a free side-by-side comparison of fees and specializations.",
        submitButtonText: "Get Programme Details"
      };
    }

    // Sikkim Manipal University Online MCA specific exit intent (Appendix A: CRO Note #8)
    if ((t.includes('smu') || t.includes('sikkim') || context?.university_code === 'SMU' || (context?.university || '').toLowerCase().includes('sikkim')) && (t.includes('exit_intent') || t.includes('leave'))) {
      return {
        title: "Still exploring SMU's Online MCA?",
        subtitle: "Get a free breakdown of fees, specializations and placement support.",
        submitButtonText: "Get Programme Details"
      };
    }

    // Online MCA hub page specific exit intent (Appendix A: CRO Note #8)
    if ((t.includes('mca_overview') || t.includes('mca_hub') || (context?.course_name === 'Online MCA')) && (t.includes('exit_intent') || t.includes('leave'))) {
      return {
        title: "Still comparing online MCA options?",
        subtitle: "Get a free side-by-side breakdown of fees, specializations and placement support.",
        submitButtonText: "Apply Online Now"
      };
    }

    // MCA Data Science specific exit intent (Appendix A: CRO Note #8)
    if ((t.includes('mca_data_science') || t.includes('mca_ds') || (t.includes('data_science') && context?.course_degree?.includes('MCA'))) && (t.includes('exit_intent') || t.includes('leave'))) {
      return {
        title: "Still Exploring MCA in Data Science Options?",
        subtitle: "Get a free comparison of fees, specialization depth and placement support.",
        submitButtonText: "Get Programme Details"
      };
    }

    // MCA AI & ML specific exit intent
    if ((t.includes('mca_aiml') || t.includes('mca_ai')) && (t.includes('exit_intent') || t.includes('leave'))) {
      return {
        title: "Still Exploring MCA in Artificial Intelligence and Machine Learning Options?",
        subtitle: "Get a free comparison of fees, specialization depth and placement support.",
        submitButtonText: "Get Programme Details"
      };
    }
    
    // Marketing MBA specific exit intent (Appendix A: CRO Note #8)
    if (t.includes('marketing') && (t.includes('exit_intent') || t.includes('leave'))) {
      return {
        title: "Still Exploring MBA in Marketing Management Options?",
        subtitle: "Get a free comparison of fees, specialization depth and placement support across 20+ universities.",
        submitButtonText: "Get Programme Details"
      };
    }
    
    // Healthcare MBA specific exit intent (Appendix A: CRO Note #8)
    if (t.includes('healthcare') && (t.includes('exit_intent') || t.includes('leave'))) {
      return {
        title: "Still Exploring MBA in Healthcare Management Options?",
        subtitle: "Get a free comparison of fees, specialization depth and placement support across 20+ universities.",
        submitButtonText: "Get MBA Details"
      };
    }

    // Data Science MBA specific exit intent (Appendix A: CRO Note #8)
    if ((t.includes('data_science') || t.includes('datascience')) && (t.includes('exit_intent') || t.includes('leave'))) {
      return {
        title: "Still Exploring MBA in Data Science Options?",
        subtitle: "Get a free comparison of fees, specialization depth and placement support across 20+ universities.",
        submitButtonText: "Get Programme Details"
      };
    }

    // Operations MBA specific exit intent
    if (t.includes('operations') && (t.includes('exit_intent') || t.includes('leave'))) {
      return {
        title: "Still Exploring MBA in Operations Management Options?",
        subtitle: "Get a free comparison of fees, specialization depth and placement support across 20+ universities.",
        submitButtonText: "Get Programme Details"
      };
    }

    // International Business MBA specific exit intent (Appendix A: CRO Note #8)
    if ((t.includes('international') || t.includes('ib')) && (t.includes('exit_intent') || t.includes('leave'))) {
      return {
        title: "Still Exploring MBA in International Business Options?",
        subtitle: "Get a free comparison of fees, specialization depth and placement support across 20+ universities.",
        submitButtonText: "Get Programme Details"
      };
    }

    // GLA University Online MBA specific exit intent (Appendix A: CRO Note #11)
    if ((t.includes('gla') || (inferredContext?.university_code === 'GLA' && (inferredContext?.course_name || '').includes('MBA')) || (typeof window !== 'undefined' && window.location.pathname.includes('gla-university'))) && (t.includes('exit_intent') || t.includes('leave'))) {
      return {
        title: "Still comparing Online MBA options?",
        subtitle: "Get a free side-by-side breakdown of GLA fees, specializations and accreditation.",
        submitButtonText: "Get MBA Details"
      };
    }

    // Information Systems MBA specific exit intent (Appendix A: CRO Note #8)
    if ((t.includes('information_systems') || t.includes('information-systems') || t.includes('information_system')) && (t.includes('exit_intent') || t.includes('leave'))) {
      return {
        title: "Still Exploring MBA in Information Systems Options?",
        subtitle: "Get a free comparison of fees, specialization depth and placement support across 20+ universities.",
        submitButtonText: "Get Programme Details"
      };
    }

    // BFSI MBA specific exit intent
    if (t.includes('bfsi') && (t.includes('exit_intent') || t.includes('leave'))) {
      return {
        title: "Still Exploring MBA in BFSI Options?",
        subtitle: "Get a free comparison of fees, specialization depth and placement support across 20+ universities.",
        submitButtonText: "Get Programme Details"
      };
    }

    // IT and FinTech MBA specific exit intent (Appendix A: CRO Note #8)
    if ((t.includes('it_fintech') || t.includes('it-fintech') || t.includes('fintech')) && (t.includes('exit_intent') || t.includes('leave'))) {
      return {
        title: "Still Exploring MBA in IT and FinTech Options?",
        subtitle: "Get a free comparison of fees, specialization depth and placement support.",
        submitButtonText: "Get Programme Details"
      };
    }

    // Human Resource MBA specific exit intent (Appendix A: CRO Note #8)
    if ((t.includes('hr') || t.includes('human_resource') || t.includes('human-resource')) && (t.includes('exit_intent') || t.includes('leave'))) {
      return {
        title: "Still Exploring MBA in Human Resource Management Options?",
        subtitle: "Get a free comparison of fees, specialization depth and placement support across 20+ universities.",
        submitButtonText: "Get Programme Details"
      };
    }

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
        subtitle: "Fill out the form below to download the official program brochure.",
        submitButtonText: "Download Brochure"
      };
    }
    if (t.includes('curriculum') || t.includes('syllabus')) {
      const univName = inferredContext?.university && inferredContext.university !== '20+ Partner Universities' ? inferredContext.university : '';
      return {
        title: univName ? `Download ${univName} Curriculum` : "Download Curriculum",
        subtitle: "Provide your details below to receive the detailed semester-wise curriculum PDF.",
        submitButtonText: "Download Curriculum PDF"
      };
    }
    if (t.includes('eligibility')) {
      return {
        title: "Check Eligibility",
        subtitle: "Provide your details in the form to instantly check your degree eligibility.",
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
        subtitle: "Fill out the form below to receive comprehensive course & campus details.",
        submitButtonText: "Request Info"
      };
    }
    if (t.includes('apply') || t.includes('enroll') || t.includes('register')) {
      return {
        title: "Apply for Admission",
        subtitle: "Fill out the form below to start your online application process.",
        submitButtonText: "Apply Now"
      };
    }
    if (t.includes('contact')) {
      return {
        title: "Contact Admission Desk",
        subtitle: "Leave your query in the form below and our team will respond within 24 hours.",
        submitButtonText: "Submit Message"
      };
    }
    
    return {
      title: "Take the Next Step",
      subtitle: "Fill out the form below and our expert counsellors will guide you.",
      submitButtonText: "Get Free Counselling"
    };
  };

  const formCopy = getFormCopy(inferredContext?.form_trigger || '', inferredContext);

  
  const handleNextStep = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    const validation = validateLeadData({ fullName, phone });
    if (!validation.valid) {
      setFormError(validation.error || "Please fill all required fields");
      showToast(validation.error || "Please fill all required fields", "error");
      return;
    }
    
    // Transition to OTP verification step
    setStep(2);

    // Prepare context for Step 1 background submission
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
        university: finalContext.university_code || finalContext.university || ''
      });
    }

    // Capture Step 1 in background so lead appears in the sheet immediately
    try {
      const step1Trigger = finalContext.form_trigger 
        ? (finalContext.form_trigger.endsWith('_step1') ? finalContext.form_trigger : `${finalContext.form_trigger}_step1`)
        : 'lead_modal_step1';

      captureLead({
        fullName,
        email: '',
        phone,
        workExperience: '',
        specialization: specialization || 'General / None',
        courseName: finalContext.course_name || 'General',
        courseDegree: finalContext.course_degree || '',
        university: finalContext.university || 'N/A',
        universityCode: finalContext.university_code || 'N/A',
        formTrigger: step1Trigger,
        pageUrl: typeof window !== 'undefined' ? window.location.href : '',
        otpVerified: 'No',
      }).catch(err => {
        console.warn("Step 1 background lead capture notice:", err);
      });
    } catch (err) {
      console.warn("Step 1 background dispatch error:", err);
    }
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

    if (!verificationToken) {
      setFormError("Mobile number verification required. Please verify OTP.");
      setStep(2);
      return;
    }

    let finalWorkExperience = workExperience;
    if (isMba) {
      if (!studentOrWorking) {
        setFormError("Please select Student or Working Professional.");
        showToast("Please select Student or Working Professional.", "error");
        return;
      }
      if (studentOrWorking === 'Working Professional') {
        if (!workExperienceYears) {
          setFormError("Please select your work experience.");
          showToast("Please select your work experience.", "error");
          return;
        }
        finalWorkExperience = `Working Professional (${workExperienceYears})`;
      } else if (studentOrWorking === 'Student') {
        if (!studentStatus) {
          setFormError("Please select your current academic status.");
          showToast("Please select your current academic status.", "error");
          return;
        }
        finalWorkExperience = `Student (${studentStatus})`;
      }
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

    // Determine brochure to open
    let brochureToOpen = (finalContext as any)?.brochure_url || '';
    
    if (!brochureToOpen) {
      const currentPath = typeof window !== 'undefined' ? window.location.pathname.toLowerCase() : '';
      const courseFromPath = COURSES.find(c => c.slug.toLowerCase() === currentPath);
      
      const targetCourse = courseFromPath || COURSES.find(c => 
        c.shortName === finalContext.course_name && 
        c.universityCode === finalContext.university_code &&
        c.degree === finalContext.course_degree
      ) || COURSES.find(c => 
        c.shortName === finalContext.course_name && 
        c.universityCode === finalContext.university_code
      ) || (finalContext.course_name ? COURSES.find(c => c.shortName === finalContext.course_name) : null);

      if (targetCourse?.brochureUrl) {
        brochureToOpen = targetCourse.brochureUrl;
      } else {
        const u = ((finalContext.university_code || '') + ' ' + (finalContext.university || '') + ' ' + currentPath).toLowerCase();
        const c = ((finalContext.course_name || '') + ' ' + (finalContext.course_degree || '') + ' ' + currentPath).toLowerCase();

        if (c.includes('mca')) {
          brochureToOpen = u.includes('smu') ? '/brochures/SMU-MCA.pdf' : '/brochures/MUJ-MCA.pdf';
        } else if (c.includes('bba')) {
          brochureToOpen = '/brochures/MUJ-BBA.pdf';
        } else if (c.includes('bca')) {
          brochureToOpen = '/brochures/MUJ-BCA.pdf';
        } else if (c.includes('bcom')) {
          brochureToOpen = u.includes('smu') ? '/brochures/SMU-BCOM.pdf' : '/brochures/MUJ-BCOM.pdf';
        } else if (c.includes('mcom')) {
          brochureToOpen = u.includes('smu') ? '/brochures/SMU-MCOM.pdf' : '/brochures/MUJ-MCOM.pdf';
        } else if (c.includes('english')) {
          brochureToOpen = '/brochures/SMU-MA-English.pdf';
        } else if (c.includes('economics')) {
          brochureToOpen = '/brochures/MUJ-MA-Economics.pdf';
        } else if (c.includes('political')) {
          brochureToOpen = '/brochures/SMU-MA-Political-Science.pdf';
        } else if (c.includes('sociology')) {
          brochureToOpen = '/brochures/SMU-MA-Sociology.pdf';
        } else if (c.includes('journalism') || c.includes('jmc')) {
          brochureToOpen = '/brochures/MUJ-MAJMC.pdf';
        } else if (c.includes('mathematics')) {
          brochureToOpen = '/brochures/MUJ-MSC-Mathematics.pdf';
        } else if (c.includes('mba')) {
          brochureToOpen = u.includes('smu') ? '/brochures/SMU-MBA.pdf' : '/brochures/MUJ-MBA.pdf';
        } else if (u.includes('smu')) {
          brochureToOpen = '/brochures/SMU-Combined-Brochure.pdf';
        } else {
          brochureToOpen = '/brochures/MUJ-Combined-Brochure.pdf';
        }
      }
    }

    // Open blank window synchronously during the user click gesture to prevent browser popup blocking
    let popupWindow: Window | null = null;
    try {
      popupWindow = window.open('', '_blank');
      if (popupWindow) {
        try {
          popupWindow.document.write(`<!DOCTYPE html><html><head><title>Loading Brochure...</title></head><body style="display:flex;align-items:center;justify-content:center;height:100vh;margin:0;font-family:sans-serif;color:#333;background:#fafafa;"><div style="text-align:center;"><h3 style="margin-bottom:8px;">Preparing your brochure...</h3><p style="font-size:14px;color:#666;">Please wait a moment while we load your document.</p></div></body></html>`);
        } catch {
          // Ignore document write restrictions
        }
      }
    } catch {
      popupWindow = null;
    }

    try {
      const response = await captureLead({
        fullName,
        email,
        phone,
        workExperience: finalWorkExperience,
        specialization,
        courseName: finalContext.course_name,
        courseDegree: finalContext.course_degree,
        university: finalContext.university,
        universityCode: finalContext.university_code,
        formTrigger: finalContext.form_trigger,
        pageUrl: finalContext.page_url,
        verificationToken,
        otpVerified: 'Yes',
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

          trackConversion('form_submit', {
            course: finalContext.course_name || 'MBA in Marketing Management',
            university: finalContext.university_code || finalContext.university || '20+ Partner Universities',
            form_trigger: finalContext.form_trigger,
            leadId: response.leadId,
            email,
            phone
          });
        }

        closeModal();
        
        // Navigate the pre-opened window to the brochure URL
        if (popupWindow && !popupWindow.closed) {
          popupWindow.location.href = brochureToOpen;
        } else {
          // Fallback if popup window was blocked or closed
          const link = document.createElement('a');
          link.href = brochureToOpen;
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        }
        
        const isGlaMba = (finalContext.university_code === 'GLA' || (finalContext.university || '').toLowerCase().includes('gla')) && ((finalContext.course_name || '').toUpperCase().includes('MBA') || (finalContext.course_degree || '').toUpperCase().includes('MBA') || (typeof window !== 'undefined' && window.location.pathname.includes('gla-university')));
        const isMujMba = (finalContext.university_code === 'MUJ' || (finalContext.university || '').toLowerCase().includes('jaipur')) && ((finalContext.course_name || '').toUpperCase().includes('MBA') || (finalContext.course_degree || '').toUpperCase().includes('MBA') || (typeof window !== 'undefined' && window.location.pathname.includes('manipal-university-jaipur-online-mba')));
        const isMujMca = (finalContext.university_code === 'MUJ' || (finalContext.university || '').toLowerCase().includes('jaipur')) && ((finalContext.course_name || '').toUpperCase().includes('MCA') || (finalContext.course_degree || '').toUpperCase().includes('MCA') || (typeof window !== 'undefined' && window.location.pathname.includes('manipal-university-jaipur')));
        const isSmu = finalContext.university_code === 'SMU' || (finalContext.university || '').toLowerCase().includes('sikkim') || (typeof window !== 'undefined' && window.location.pathname.includes('sikkim-manipal'));
        const isMcaHub = finalContext.course_name === 'Online MCA' || (typeof window !== 'undefined' && window.location.pathname.startsWith('/mca'));
        showToast(
          isMujMba
            ? "Thank you. Your details have been received. An admission counsellor will contact you within 24 hours with UGC-DEB validity confirmation, current MUJ fees and next steps."
            : isGlaMba
            ? "Thank you. Your details have been received. An admission counsellor will contact you within 24 hours with UGC-DEB validity confirmation, current GLA fees and next steps."
            : isMujMca
            ? "Thank you. Your details have been received. An admission counsellor will contact you within 24 hours with UGC-DEB validity confirmation, current MUJ fees and next steps."
            : isSmu
            ? "Thank you. Your details have been received. An admission counsellor will contact you within 24 hours with UGC-DEB validity confirmation, current SMU fees and next steps."
            : isMcaHub
            ? "Thank you. Your details have been received. An admission counsellor will contact you within 24 hours with UGC-DEB validity confirmation, fees and next steps."
            : "Thank you. Your details have been received. An admission counsellor will contact you within 24 hours with programme details, fees and next steps."
        );
      } else {
        if (popupWindow && !popupWindow.closed) {
          popupWindow.close();
        }
        const errorMsg = response.message || "Unable to submit your enquiry. Please try again.";
        setFormError(errorMsg);
        showToast(errorMsg, "error");
      }
    } catch (err) {
      if (popupWindow && !popupWindow.closed) {
        popupWindow.close();
      }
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
              <p className="text-[#666666] mb-3 text-sm">{formCopy.subtitle}</p>
              
              {isMba && (
                <div className="mb-4 bg-orange-50 border border-orange-200/80 rounded-lg p-2.5 text-[11px] sm:text-xs text-[#9A3412] flex items-center gap-1.5 leading-snug">
                  <span className="font-bold text-[#F26522] shrink-0">Eligibility:</span>
                  <span>3–4 yr UG degree (min. 50%) • Final year students eligible provisionally • Open to freshers & working pros</span>
                </div>
              )}
              
              {formError && (
                <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-lg">
                  {formError}
                </div>
              )}
              
              {step === 1 && (
                <div className="space-y-4">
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
                    
                    <button 
                      type="button" 
                      onClick={handleNextStep}
                      className="w-full bg-[#F26522] hover:bg-[#D4551A] text-white font-semibold py-3 rounded-lg transition-colors mt-4 cursor-pointer"
                    >
                      Next Step →
                    </button>
                  </motion.div>
                </div>
              )}

              {step === 2 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  className="space-y-4"
                >
                  <Suspense fallback={<div className="p-4 text-center">Loading verification...</div>}>
                    <OtpVerification
                      phone={phone}
                      primaryColor="#F26522"
                      onVerified={(token) => {
                        setVerificationToken(token);
                        setStep(3);
                      }}
                      onCancelChangePhone={() => setStep(1)}
                    />
                  </Suspense>
                </motion.div>
              )}

              {step === 3 && (
                <div className="space-y-4">
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="space-y-4"
                  >
                    {/* Mobile Verified Badge */}
                    <div className="flex items-center justify-between bg-green-50 border border-green-200 px-3 py-2 rounded-lg text-xs text-green-800">
                      <div className="flex items-center gap-1.5 font-medium">
                        <CheckCircle2 size={15} className="text-green-600" />
                        <span>+91 {phone} (Verified)</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setVerificationToken('');
                          setStep(1);
                        }}
                        className="text-[11px] text-green-700 hover:underline cursor-pointer"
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
                          aria-label="Select course"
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
                    
                    {isMba ? (
                      <div className="space-y-3">
                        <div>
                          <label className="block text-sm font-medium text-[#333333] mb-1">Student or Working *</label>
                          <select 
                            required
                            value={studentOrWorking}
                            aria-label="Student or working status"
                            onChange={e => {
                              const val = e.target.value as 'Student' | 'Working Professional' | '';
                              setStudentOrWorking(val);
                              if (val === 'Working Professional' && !workExperienceYears) {
                                setWorkExperienceYears('0-2 Yrs');
                              } else if (val === 'Student' && !studentStatus) {
                                setStudentStatus('Final Yr UG');
                              }
                            }}
                            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#F26522] focus:ring-1 focus:ring-[#F26522] bg-white"
                          >
                            <option value="">Select Student or Working Professional</option>
                            <option value="Student">Student</option>
                            <option value="Working Professional">Working Professional</option>
                          </select>
                        </div>

                        {studentOrWorking === 'Working Professional' && (
                          <div>
                            <label className="block text-sm font-medium text-[#333333] mb-1">Work Experience *</label>
                            <select 
                              required
                              value={workExperienceYears}
                              aria-label="Work experience"
                              onChange={e => setWorkExperienceYears(e.target.value as any)}
                              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#F26522] focus:ring-1 focus:ring-[#F26522] bg-white"
                            >
                              <option value="">Select experience</option>
                              <option value="0-2 Yrs">0-2 Yrs</option>
                              <option value="2-5 Yrs">2-5 Yrs</option>
                              <option value="5+ Yrs">5+ Yrs</option>
                            </select>
                          </div>
                        )}

                        {studentOrWorking === 'Student' && (
                          <div>
                            <label className="block text-sm font-medium text-[#333333] mb-1">Academic Status *</label>
                            <select 
                              required
                              value={studentStatus}
                              aria-label="Academic status"
                              onChange={e => setStudentStatus(e.target.value as any)}
                              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#F26522] focus:ring-1 focus:ring-[#F26522] bg-white"
                            >
                              <option value="">Select status</option>
                              <option value="Undergraduate">Undergraduate</option>
                              <option value="Postgraduate">Postgraduate</option>
                              <option value="Final Yr UG">Final Yr UG</option>
                            </select>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div>
                        <label className="block text-sm font-medium text-[#333333] mb-1">Highest Qualification *</label>
                        <select 
                          required
                          value={workExperience}
                          aria-label="Highest qualification"
                          onChange={e => setWorkExperience(e.target.value)}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#F26522] focus:ring-1 focus:ring-[#F26522]"
                        >
                          <option value="">Select qualification</option>
                          <option value="Graduation / Bachelor's Degree">Graduation / Bachelor's Degree</option>
                          <option value="Post Graduation / Master's Degree">Post Graduation / Master's Degree</option>
                          <option value="Diploma Holder">Diploma Holder</option>
                          <option value="12th / Higher Secondary">12th / Higher Secondary</option>
                          <option value="Other / Professional">Other / Professional</option>
                        </select>
                      </div>
                    )}

                    {showSpecialization && (
                      <div>
                        <label className="block text-sm font-medium text-[#333333] mb-1">Specialization *</label>
                        <select 
                          required
                          aria-label="Select specialization"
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
                        className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 rounded-lg transition-colors cursor-pointer"
                      >
                        ← Back
                      </button>
                      <button 
                        type="button" 
                        onClick={handleSubmit}
                        disabled={isSubmitting}
                        className="flex-[2] bg-[#F26522] hover:bg-[#D4551A] text-white font-semibold py-3 rounded-lg transition-colors disabled:opacity-70 cursor-pointer"
                      >
                        {isSubmitting ? 'Submitting...' : formCopy.submitButtonText}
                      </button>
                    </div>
                  </motion.div>
                </div>
              )}

            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
