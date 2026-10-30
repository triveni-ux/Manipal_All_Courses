import { useEffect, useRef } from 'react';
import { useModal } from '../context/ModalContext';
import { Course } from '../data/courses';

export function useAutoPopup(currentCourse?: Course) {
  const { openModal, isOpen } = useModal();
  const isOpenRef = useRef(isOpen);
  isOpenRef.current = isOpen;

  useEffect(() => {
    // Check if form was already submitted or if on mobile viewport (Do not auto-open on mobile)
    if (localStorage.getItem('formSubmitted') === 'true' || (typeof window !== 'undefined' && window.innerWidth < 768)) {
      return;
    }

    const courseData = currentCourse ? {
      course_name: currentCourse.shortName,
      course_degree: currentCourse.degree,
      university: currentCourse.university,
      university_code: currentCourse.universityCode
    } : {};

    // 1. Exit Intent (Independent trigger with scholarship focus)
    const triggerExitPopup = () => {
      if (isOpenRef.current || localStorage.getItem('formSubmitted') === 'true') return;
      if (sessionStorage.getItem('exitIntentShown') === 'true') return;

      sessionStorage.setItem('exitIntentShown', 'true');
      openModal({
        form_trigger: 'exit_intent_scholarship',
        page_url: window.location.href,
        ...courseData
      });
    };

    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 25) {
        triggerExitPopup();
      }
    };

    const handleMouseOut = (e: MouseEvent) => {
      if (!e.relatedTarget && (e.clientY <= 30 || e.clientY <= 0)) {
        triggerExitPopup();
      }
    };

    // Mobile exit intent: Rapid scroll up after scrolling down
    let lastScrollY = window.scrollY || document.documentElement.scrollTop;
    let maxScrollY = 0;
    const handleMobileScroll = () => {
      const currentScrollY = window.scrollY || document.documentElement.scrollTop;
      if (currentScrollY > maxScrollY) {
        maxScrollY = currentScrollY;
      }
      if (maxScrollY > 400 && lastScrollY - currentScrollY > 150) {
        triggerExitPopup();
      }
      lastScrollY = currentScrollY;
    };

    const handleScroll = () => {
      requestAnimationFrame(() => {
        handleMobileScroll();

        const scrollHeight = document.documentElement.scrollHeight;
        const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
        const clientHeight = document.documentElement.clientHeight;
        
        if (scrollHeight <= clientHeight) return;

        const scrollPercentage = (scrollTop / (scrollHeight - clientHeight)) * 100;
        
        if (scrollPercentage >= 75) {
          if (sessionStorage.getItem('scroll75Shown') !== 'true' && !isOpenRef.current && localStorage.getItem('formSubmitted') !== 'true') {
            sessionStorage.setItem('scroll75Shown', 'true');
            openModal({
              form_trigger: 'scroll_75_popup',
              page_url: window.location.href,
              ...courseData
            });
          }
        }
      });
    };

    // 3. 2 Minutes Session Timer
    let sessionStartTime = sessionStorage.getItem('sessionStartTime');
    if (!sessionStartTime) {
      sessionStartTime = Date.now().toString();
      sessionStorage.setItem('sessionStartTime', sessionStartTime);
    }
    
    const elapsed = Date.now() - parseInt(sessionStartTime, 10);
    const remaining = Math.max(0, 120000 - elapsed);

    const timer = setTimeout(() => {
      if (sessionStorage.getItem('time2minShown') !== 'true' && !isOpenRef.current && localStorage.getItem('formSubmitted') !== 'true') {
        sessionStorage.setItem('time2minShown', 'true');
        openModal({
          form_trigger: 'auto_popup_time_2min',
          page_url: window.location.href,
          ...courseData
        });
      }
    }, remaining);

    // Event Listeners
    document.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('mouseout', handleMouseOut);
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('mouseout', handleMouseOut);
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timer);
    };
  }, [openModal, currentCourse]);
}

