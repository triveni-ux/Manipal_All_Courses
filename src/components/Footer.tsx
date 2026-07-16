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
              <img src="https://marvelleducation.com/assets/images/logo.png" alt="Marvell Education" className="h-10 brightness-0 invert" />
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
              <li><Link to="/management/online-bba-muj" className="hover:text-[#F26522] transition-colors">Online BBA (MUJ)</Link></li>
            </ul>
          </div>

          {/* Column 4 */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">IT Programs</h3>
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
          <div className="max-w-4xl text-center space-y-4 mx-auto">
            <p><strong>LEGAL DISCLAIMER</strong></p>
            <p>Marvell Education is a brand operated by Marvell Technologies. This website and its operations are managed by Manoj Kumar P Prakash on behalf of Marvell Technologies.</p>
            <p>We provide independent admission guidance and counselling support for select university programs and assist students during the admission process.</p>
            <p>We do not offer degrees, conduct classes, or hold examinations. All programs, admissions, academic delivery, examinations, certifications, and student services are managed solely by the respective universities through their official processes.</p>
            <p>This is not an official university website.</p>
            <p>Students are advised to verify all details and complete any payments only through the official university websites. For any clarification regarding admissions, academics, certifications, or fee payments, students should directly contact the respective university through its official channels.</p>
            <p>All university names, logos, and trademarks belong to their respective owners. Images used on this website are for illustrative and informational purposes only.</p>
            <p>Part of the Marvell Education Network — Operated by Marvell Technologies.</p>
            <p>© 2026 Marvell Education / Marvell Technologies. All Rights Reserved.</p>
          </div>
          <div className="flex space-x-4 flex-shrink-0">
          </div>
        </div>
      </div>
    </footer>
  );
}
