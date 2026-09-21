import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { useModal } from '../context/ModalContext';
import { getWhatsAppURL } from '../utils/whatsapp';
import { IMAGES } from '../data/images';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { openModal } = useModal();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleApplyClick = () => {
    openModal({
      form_trigger: 'navbar',
      page_url: window.location.href,
    });
  };

  const whatsappUrl = getWhatsAppURL(location.pathname);

  const isNoBannerPage = location.pathname === '/management/online-mba-muj' || location.pathname === '/management/online-mba-smu' || location.pathname.startsWith('/mba/');

  return (
    <div className="fixed top-0 left-0 right-0 z-50">
      {!isNoBannerPage && (
        <div className="bg-[#1A1A1A] text-white font-medium text-[10px] sm:text-xs py-1.5 px-4 text-center">
          🚨 Admissions Filling Up Fast! Limited Seats Available for the Upcoming Batch.
        </div>
      )}
      <nav className={`transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-3' : 'bg-white py-4'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
          <Link to="/" className="flex items-center gap-2 mr-4 md:mr-8">
            <img src="/images/logo.svg" alt="Marvell Education" width="160" height="40" decoding="async" className="h-6 md:h-10 w-auto object-contain" onError={(e) => { (e.currentTarget as HTMLImageElement).src = 'https://marvelleducation.com/assets/images/logo.png'; }} />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            <div className="relative group">
              <span className="text-[#333333] hover:text-[#F26522] font-medium flex items-center gap-1 cursor-pointer">
                Universities <span className="text-xs">▼</span>
              </span>
              <div className="absolute top-full left-0 mt-2 w-64 bg-white shadow-lg rounded-lg py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <Link to="/university/manipal-university-jaipur-muj" className="block px-4 py-2 text-sm text-[#333333] hover:bg-[#F5F5F5] hover:text-[#F26522]">Manipal University Jaipur</Link>
                <Link to="/university/sikkim-manipal-university-smu" className="block px-4 py-2 text-sm text-[#333333] hover:bg-[#F5F5F5] hover:text-[#F26522]">Sikkim Manipal University</Link>
              </div>
            </div>
            <div className="relative group">
              <Link to="/courses" className="text-[#333333] hover:text-[#F26522] font-medium flex items-center gap-1">
                Programs <span className="text-xs">▼</span>
              </Link>
              <div className="absolute top-full left-0 mt-2 w-48 bg-white shadow-lg rounded-lg py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <Link to="/courses?category=Management" className="block px-4 py-2 text-sm text-[#333333] hover:bg-[#F5F5F5] hover:text-[#F26522]">Management</Link>
                <Link to="/courses?category=IT" className="block px-4 py-2 text-sm text-[#333333] hover:bg-[#F5F5F5] hover:text-[#F26522]">Information Technology</Link>
                <Link to="/courses?category=Commerce" className="block px-4 py-2 text-sm text-[#333333] hover:bg-[#F5F5F5] hover:text-[#F26522]">Commerce</Link>
                <Link to="/courses?category=Arts" className="block px-4 py-2 text-sm text-[#333333] hover:bg-[#F5F5F5] hover:text-[#F26522]">Arts</Link>
              </div>
            </div>
            <Link to="/faqs" className="text-[#333333] hover:text-[#F26522] font-medium">FAQs</Link>
            <Link to="/contact" className="text-[#333333] hover:text-[#F26522] font-medium">Contact</Link>
            
            <div className="flex items-center gap-4">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-[#25D366] hover:text-[#128C7E] flex items-center gap-1">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z"/>
                </svg>
                WhatsApp
              </a>
              <a href="tel:+919986893013" className="text-sm font-semibold text-[#666666] hover:text-[#F26522] flex items-center gap-1">
                <Phone size={16} /> +91 99868 93013
              </a>
              <button 
                onClick={handleApplyClick}
                className="bg-[#F26522] hover:bg-[#D4551A] text-white px-6 py-2 rounded-lg font-semibold transition-transform hover:scale-105"
              >
                Get Details
              </button>
            </div>
          </div>

          {/* Mobile Menu Button & Icons */}
          <div className="md:hidden flex items-center gap-4">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-[#25D366] hover:text-[#128C7E]">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
                <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z"/>
              </svg>
            </a>
            <a href="tel:+919986893013" className="text-[#F26522] hover:text-[#D4551A]">
              <Phone size={24} />
            </a>
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-[#333333] hover:text-[#F26522] ml-2"
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute top-full left-0 right-0 shadow-lg">
          <div className="px-4 pt-2 pb-6 space-y-1">
            <div className="px-3 py-2">
              <div className="text-base font-medium text-[#333333] mb-2">Universities</div>
              <div className="pl-4 space-y-2 border-l-2 border-gray-100 ml-2">
                <Link to="/university/manipal-university-jaipur-muj" onClick={() => setIsMobileMenuOpen(false)} className="block py-2 text-sm text-[#666666] hover:text-[#F26522]">Manipal University Jaipur</Link>
                <Link to="/university/sikkim-manipal-university-smu" onClick={() => setIsMobileMenuOpen(false)} className="block py-2 text-sm text-[#666666] hover:text-[#F26522]">Sikkim Manipal University</Link>
              </div>
            </div>
            <Link to="/courses" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-3 text-base font-medium text-[#333333] hover:text-[#F26522] hover:bg-gray-50 rounded-md">Programs</Link>
            <Link to="/faqs" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-3 text-base font-medium text-[#333333] hover:text-[#F26522] hover:bg-gray-50 rounded-md">FAQs</Link>
            <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-3 text-base font-medium text-[#333333] hover:text-[#F26522] hover:bg-gray-50 rounded-md">Contact</Link>
          </div>
        </div>
      )}
      </nav>
    </div>
  );
}
