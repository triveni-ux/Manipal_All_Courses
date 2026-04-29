import { useEffect, useState } from 'react';
import { useModal } from '../context/ModalContext';
import { Course } from '../data/courses';

export function useAutoPopup(currentCourse?: Course) {
  const { openModal, isOpen } = useModal();
  const [hasTriggered, setHasTriggered] = useState(false);

  useEffect(() => {
    // Check if form was already submitted
    if (localStorage.getItem('formSubmitted') === 'true') {
      return;
    }

    // Check if we already triggered auto popup in this session
    if (sessionStorage.getItem('autoPopupShown') === 'true') {
      return;
    }

    const triggerPopup = (triggerType: string) => {
      if (hasTriggered || isOpen || localStorage.getItem('formSubmitted') === 'true') return;
      
      setHasTriggered(true);
      sessionStorage.setItem('autoPopupShown', 'true');
      
      openModal({
        form_trigger: `auto_popup_${triggerType}`,
        page_url: window.location.href,
        ...(currentCourse && {
          course_name: currentCourse.shortName,
          course_degree: currentCourse.degree,
          university: currentCourse.university,
          university_code: currentCourse.universityCode
        })
      });
    };

    // 1. Exit Intent
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0) {
        triggerPopup('exit_intent');
      }
    };

    // 2. 75% Scroll
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight;
      const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
      const clientHeight = document.documentElement.clientHeight;
      
      if (scrollHeight <= clientHeight) return;

      const scrollPercentage = (scrollTop / (scrollHeight - clientHeight)) * 100;
      
      if (scrollPercentage >= 75) {
        triggerPopup('scroll_75');
      }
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
      triggerPopup('time_2min');
    }, remaining);

    // Event Listeners
    document.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timer);
    };
  }, [hasTriggered, isOpen, openModal, currentCourse]);
}
