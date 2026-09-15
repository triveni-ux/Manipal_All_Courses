import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { LeadFormModal } from './LeadFormModal';
import { FloatingContactBtns } from './FloatingContactBtns';
import { Toast } from './Toast';
import { captureUTMParams } from '../utils/utm';
import { useModal } from '../context/ModalContext';
import { Phone, Download } from 'lucide-react';
import { COURSES } from '../data/courses';
import { useAutoPopup } from '../hooks/useAutoPopup';

export function Layout() {
  const location = useLocation();
  const { openModal } = useModal();

  const currentCourse = COURSES.find(c => c.slug === location.pathname);
  useAutoPopup(currentCourse);

  useEffect(() => {
    // Scroll to top on route change
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    captureUTMParams();
  }, []);

  const isMarketingPage = location.pathname.startsWith('/mba/marketing');
  const isNoBannerPage = location.pathname === '/management/online-mba-muj' || location.pathname === '/management/online-mba-smu' || isMarketingPage;

  return (
    <div className="min-h-screen flex flex-col font-sans text-[#333333] bg-white pb-[72px] md:pb-0">
      <Navbar />
      <AnimatePresence mode="wait">
        <motion.main 
          key={location.pathname}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className={`flex-grow ${isNoBannerPage ? 'pt-[72px]' : 'pt-[100px]'}`}
        >
          <Outlet />
        </motion.main>
      </AnimatePresence>
      <Footer />
      <LeadFormModal />
      <Toast />

      {/* Mobile Sticky CTA Bar */}
      {!isMarketingPage && (
        <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-3 z-40 flex gap-3 shadow-[0_-4px_12px_rgba(0,0,0,0.05)]">
          {currentCourse ? (
            <button 
              onClick={() => openModal({ 
                form_trigger: 'sticky_bar_brochure', 
                page_url: window.location.href,
                course_name: currentCourse.shortName,
                course_degree: currentCourse.degree,
                university: currentCourse.university,
                university_code: currentCourse.universityCode
              })}
              className="flex-1 bg-white border-2 border-[#F26522] text-[#F26522] py-3 rounded-lg font-bold text-sm flex items-center justify-center gap-1"
            >
              <Download size={16} /> Brochure
            </button>
          ) : (
            <a 
              href="tel:+919986893013"
              className="flex-1 bg-white border-2 border-[#F26522] text-[#F26522] py-3 rounded-lg font-bold text-sm text-center flex items-center justify-center gap-2"
            >
              <Phone size={16} /> Talk to Us
            </a>
          )}
          <button 
            onClick={() => openModal({ 
              form_trigger: 'sticky_bar', 
              page_url: window.location.href,
              ...(currentCourse && {
                course_name: currentCourse.shortName,
                course_degree: currentCourse.degree,
                university: currentCourse.university,
                university_code: currentCourse.universityCode
              })
            })}
            className="flex-1 bg-[#F26522] text-white py-3 rounded-lg font-bold text-sm flex items-center justify-center gap-1"
          >
            Free Counselling <span aria-hidden="true">→</span>
          </button>
        </div>
      )}
    </div>
  );
}
