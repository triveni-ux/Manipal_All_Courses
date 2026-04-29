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
              <img src={IMAGES.onlineManipalLogo} alt="Online Manipal" className="h-10 brightness-0 invert" />
            </Link>
            <p className="text-gray-400 text-sm mb-6">
              Empowering professionals with UGC-entitled online degrees from top universities.
            </p>
          </div>

          {/* Column 2 */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">Quick Links</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="/" className="hover:text-[#F26522] transition-colors">Home</Link></li>
              <li><Link to="/courses" className="hover:text-[#F26522] transition-colors">All Courses</Link></li>
              <li><Link to="/faqs" className="hover:text-[#F26522] transition-colors">FAQs</Link></li>
              <li><Link to="/contact" className="hover:text-[#F26522] transition-colors">Contact</Link></li>
              <li><Link to="/#about" className="hover:text-[#F26522] transition-colors">About</Link></li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">Management Courses</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="/management/online-mba-muj" className="hover:text-[#F26522] transition-colors">Online MBA (MUJ)</Link></li>
              <li><Link to="/management/online-mba-smu" className="hover:text-[#F26522] transition-colors">Online MBA (SMU)</Link></li>
              <li><Link to="/management/online-bba-muj" className="hover:text-[#F26522] transition-colors">Online BBA (MUJ)</Link></li>
            </ul>
          </div>

          {/* Column 4 */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">IT Courses</h3>
            <ul className="space-y-2 text-sm text-gray-400">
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
          <p className="max-w-4xl text-left">
            Disclaimer: We, Marvell Technologies, act as a marketing service partner only. Manipal University hold full rights to request change or removal of any non-relevant content. Images used are for illustrative purposes and do not directly represent the respective colleges or universities.
          </p>
          <div className="flex space-x-4 flex-shrink-0">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms-conditions" className="hover:text-white transition-colors">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
