import React, { useState } from 'react';
import { FAQS } from '../data/faqs';
import { ChevronDown } from 'lucide-react';
import { IMAGES } from '../data/images';

const CATEGORIES = ['General', 'Admissions', 'Courses', 'Exams & Assessments', 'Fees & Scholarships'];

export function FAQs() {
  const [activeCategory, setActiveCategory] = useState('General');
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const filteredFaqs = FAQS.filter(faq => faq.category === activeCategory);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="bg-[#F5F5F5] min-h-screen pb-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#F26522] to-[#D4551A] pt-16 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-20 pointer-events-none">
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full border-[40px] border-white/30"></div>
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6">Frequently Asked Questions</h1>
          
          {/* Endorsement Strip */}
          <div className="bg-[#1A1A1A] text-white rounded-lg p-4 max-w-3xl mx-auto flex items-center gap-4 shadow-lg">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#F26522] to-[#D4551A] flex items-center justify-center text-white font-bold text-sm border-2 border-[#F26522] flex-shrink-0 overflow-hidden">
              <img src={IMAGES.abd} alt="AB de Villiers" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <p className="text-sm md:text-base italic text-left">
              "Learn without limits." — AB de Villiers, Brand Ambassador
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Category Tabs */}
          <div className="flex overflow-x-auto pb-4 mb-8 -mx-4 px-4 sm:mx-0 sm:px-0 hide-scrollbar gap-2 border-b border-gray-200">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => {
                  setActiveCategory(cat);
                  setOpenIndex(0);
                }}
                className={`whitespace-nowrap px-6 py-3 font-semibold text-sm transition-colors border-b-2 ${
                  activeCategory === cat 
                    ? 'border-[#F26522] text-[#F26522]' 
                    : 'border-transparent text-[#666666] hover:text-[#1A1A1A]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* FAQ Accordion */}
          <div className="space-y-4">
            {filteredFaqs.length > 0 ? (
              filteredFaqs.map((faq, index) => (
                <div 
                  key={index} 
                  className="bg-white border border-gray-200 rounded-xl overflow-hidden transition-all duration-300 shadow-sm"
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none"
                    aria-expanded={openIndex === index}
                  >
                    <span className="font-semibold text-[#1A1A1A] pr-8">{faq.question}</span>
                    <ChevronDown 
                      className={`text-[#F26522] flex-shrink-0 transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`} 
                      size={20} 
                    />
                  </button>
                  
                  <div 
                    className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${
                      openIndex === index ? 'max-h-96 pb-5 opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <p className="text-[#666666] leading-relaxed text-sm">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
                <p className="text-[#666666]">No FAQs available for this category yet.</p>
              </div>
            )}
          </div>

        </div>
      </section>
    </div>
  );
}
