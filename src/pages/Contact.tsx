import React from 'react';
import { IMAGES } from '../data/images';
import { Phone } from 'lucide-react';
import { useModal } from '../context/ModalContext';

export function Contact() {
  const { openModal } = useModal();

  return (
    <div className="bg-[#EDF7F4] min-h-screen pb-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#0F766E] to-[#115E59] pt-16 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-20 pointer-events-none">
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full border-[40px] border-white/30"></div>
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6">Contact Us</h1>
          
          {/* Endorsement Strip */}
          <div className="bg-[#0B1B19] text-white rounded-lg p-4 max-w-3xl mx-auto flex items-center gap-4 shadow-lg">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#0F766E] to-[#115E59] flex items-center justify-center text-white font-bold text-sm border-2 border-[#0F766E] flex-shrink-0 overflow-hidden">
              <img src={IMAGES.abd} alt="AB de Villiers" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <p className="text-sm md:text-base italic text-left">
              "Learn without limits." — AB de Villiers, Brand Ambassador
            </p>
          </div>
        </div>
      </section>

      {/* Get in Touch Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-[#0B1B19] mb-6">Contact Marvell Education</h2>
                <p className="text-[#666666] mb-6 text-lg">
                  Marvell Education provides admission guidance and counselling support for select university programs.
                  For counselling and admission-related inquiries, users may contact us through the contact information provided on this website.
                </p>

                <div className="space-y-6">
                  <div>
                    <h3 className="font-bold text-[#0B1B19] text-xl mb-3">Support Scope</h3>
                    <p className="text-[#666666] mb-2">We may assist with:</p>
                    <ul className="list-disc list-inside text-[#666666] space-y-1">
                      <li>Program information</li>
                      <li>Eligibility guidance</li>
                      <li>Admission-related queries</li>
                      <li>Fee structure guidance</li>
                      <li>Application process support</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-bold text-[#0B1B19] text-xl mb-3">University-Specific Queries</h3>
                    <p className="text-[#666666] mb-2">For matters related to:</p>
                    <ul className="list-disc list-inside text-[#666666] space-y-1 mb-2">
                      <li>Academic delivery</li>
                      <li>Examinations</li>
                      <li>Certifications</li>
                      <li>Degree issuance</li>
                      <li>Official university policies</li>
                    </ul>
                    <p className="text-[#666666]">students should contact the respective university directly through their official websites.</p>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 pt-6 border-t border-gray-200">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-[#0F766E] shadow-sm flex-shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-[#0B1B19] text-lg mb-1">Call Us</h3>
                  <p className="text-[#666666] mb-2">Mon-Sat, 9 AM to 7 PM</p>
                  <a href="tel:+919986893013" className="text-[#0F766E] font-bold text-xl hover:underline">+91 99868 93013</a>
                </div>
              </div>
            </div>

            {/* CTA Card */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 flex flex-col justify-center items-center text-center">
              <div className="w-20 h-20 bg-[#EDF7F4] rounded-full flex items-center justify-center mb-6">
                <img src={IMAGES.mujLogo} alt="Logo" className="w-12 h-12 object-contain" />
              </div>
              <h3 className="text-2xl font-bold text-[#0B1B19] mb-4">Ready to accelerate your career?</h3>
              <p className="text-[#666666] mb-8">
                Request a callback from our admission counsellors to get personalized guidance on program selection, eligibility, and fee structures.
              </p>
              <button 
                onClick={() => openModal({ form_trigger: 'contact_page', page_url: window.location.href })}
                className="w-full sm:w-auto bg-[#0F766E] hover:bg-[#115E59] text-white px-8 py-4 rounded-lg font-bold text-lg transition-colors shadow-md hover:shadow-lg transform hover:-translate-y-1"
              >
                Request Free Counselling
              </button>
            </div>

          </div>

          {/* Business Info Section */}
          <div className="mt-16 bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
            <h3 className="text-2xl font-bold text-[#0B1B19] mb-4">Business Information</h3>
            <p className="text-[#666666] mb-2">Marvell Education</p>
            <p className="text-[#666666] mb-2">A brand operated by Marvell Technologies</p>
            <p className="text-[#666666] mb-4">Part of the Marvell Education Network</p>
            <p className="text-[#666666] font-semibold pt-4 border-t border-gray-100">© 2026 Marvell Education. All Rights Reserved.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
