import React, { useState } from 'react';
import { FAQS } from '../../data/faqs';
import { ChevronDown } from 'lucide-react';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const generalFaqs = FAQS.filter(faq => faq.category === 'General');

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-[#F5F5F5] cv-auto">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-[1.5rem] md:text-[2.25rem] font-bold text-[#1A1A1A] mb-4">
            Frequently Asked Questions
          </h2>
          <div className="w-24 h-1 bg-[#F26522] mx-auto rounded-full"></div>
        </div>

        <div className="space-y-4">
          {generalFaqs.map((faq, index) => (
            <div 
              key={index} 
              className="bg-white border border-gray-200 rounded-xl overflow-hidden transition-all duration-300"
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
          ))}
        </div>
      </div>
    </section>
  );
}
