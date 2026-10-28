import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Linkedin, Youtube, Facebook } from 'lucide-react';
import { IMAGES } from '../data/images';

export function Footer() {
  return (
    <footer className="bg-[#1A1A1A] text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Column 1 */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <img src="/images/logo.svg" alt="Marvell Education" width="160" height="40" loading="lazy" decoding="async" className="h-10 brightness-0 invert w-auto object-contain" onError={(e) => { (e.currentTarget as HTMLImageElement).src = 'https://marvelleducation.com/assets/images/logo.png'; }} />
            </Link>
            <p className="text-gray-400 text-sm mb-6">
              Explore UGC-entitled online degree programs from recognized universities.
            </p>
          </div>

          {/* Column 2 */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">Quick Links</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="/" className="hover:text-[#F26522] transition-colors">Home</Link></li>
              <li><Link to="/courses" className="hover:text-[#F26522] transition-colors">All Programs</Link></li>
              <li><Link to="/faqs" className="hover:text-[#F26522] transition-colors">FAQs</Link></li>
              <li><Link to="/contact" className="hover:text-[#F26522] transition-colors">Contact</Link></li>
              <li><Link to="/about" className="hover:text-[#F26522] transition-colors">About Us</Link></li>
              <li><Link to="/privacy-policy" className="hover:text-[#F26522] transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms-conditions" className="hover:text-[#F26522] transition-colors">Terms & Conditions</Link></li>
              <li><Link to="/disclaimer" className="hover:text-[#F26522] transition-colors">Disclaimer</Link></li>
              <li><Link to="/refund-policy" className="hover:text-[#F26522] transition-colors">Refund Policy</Link></li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">Management Programs</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="/management/online-mba-muj" className="hover:text-[#F26522] transition-colors">Online MBA (MUJ)</Link></li>
              <li><Link to="/management/online-mba-smu" className="hover:text-[#F26522] transition-colors">Online MBA (SMU)</Link></li>
              <li><Link to="/online-mba/it-fintech/" className="hover:text-[#F26522] transition-colors">Online MBA in IT &amp; FinTech</Link></li>
              <li><Link to="/online-mba/bfsi/" className="hover:text-[#F26522] transition-colors">Online MBA in BFSI</Link></li>
              <li><Link to="/management/online-bba-muj" className="hover:text-[#F26522] transition-colors">Online BBA (MUJ)</Link></li>
            </ul>
          </div>

          {/* Column 4 */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">IT Programs</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="/online-mca/" className="hover:text-[#F26522] transition-colors">Online MCA (Overview)</Link></li>
              <li><Link to="/it/online-mca-muj" className="hover:text-[#F26522] transition-colors">Online MCA (MUJ)</Link></li>
              <li><Link to="/it/online-mca-smu" className="hover:text-[#F26522] transition-colors">Online MCA (SMU)</Link></li>
              <li><Link to="/it/online-bca-muj" className="hover:text-[#F26522] transition-colors">Online BCA (MUJ)</Link></li>
            </ul>
          </div>

          {/* Column 5 */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">Commerce & Arts</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="/commerce/online-bcom-muj" className="hover:text-[#F26522] transition-colors">Online BCom (MUJ)</Link></li>
              <li><Link to="/commerce/online-bcom-smu" className="hover:text-[#F26522] transition-colors">Online BCom (SMU)</Link></li>
              <li><Link to="/arts/online-ba-smu" className="hover:text-[#F26522] transition-colors">Online BA (SMU)</Link></li>
              <li><Link to="/arts/online-ma-english-smu" className="hover:text-[#F26522] transition-colors">Online MA in English (SMU)</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col text-xs text-gray-500 gap-4">
          <div className="max-w-4xl text-center space-y-4 mx-auto">
            <p><strong>Disclaimer:</strong> Marvell Education is a higher education services and consulting company. We provide independent admission guidance and counselling support for select university programs and assist students during the admission process. This is not an official university website. Marvell Education is an authorized channel partner of UNext Learning Private Limited, an online technology platform partner of Manipal Universities.</p>
            <p>© 2026 Marvell Education. All rights reserved.</p>
          </div>
          <div className="flex space-x-4 flex-shrink-0">
          </div>
        </div>
      </div>
    </footer>
  );
}
