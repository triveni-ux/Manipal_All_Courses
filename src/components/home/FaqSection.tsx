import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { FAQS } from '../../data/faqs';
import { useModal } from '../../context/ModalContext';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { openModal } = useModal();
  const generalFaqs = FAQS.filter((faq) => faq.category === 'General').slice(0, 6);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 sm:py-20 bg-white cv-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky Summary */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0F766E] mb-2">
              Clarity Before Applying
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight mb-3">
              Frequently Asked Questions
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
              Essential details about UGC entitlement, eligibility, proctored online exams, and EMI options across partner universities.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => openModal({ form_trigger: 'home_faq_cta', page_url: window.location.href })}
                className="bg-slate-950 hover:bg-[#0F766E] text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap"
              >
                Ask an Advisor
              </button>
              <Link
                to="/faqs"
                className="text-sm font-semibold text-slate-800 hover:text-[#0F766E] inline-flex items-center gap-1 whitespace-nowrap transition-colors"
              >
                <span>View all FAQs</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          {/* Right Hairline Accordion */}
          <div className="lg:col-span-8 border-t border-b border-slate-200 divide-y divide-slate-200">
            {generalFaqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    onClick={() => toggleFaq(index)}
                    aria-expanded={isOpen}
                    className="w-full py-5 text-left flex justify-between items-center gap-6 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0F766E]"
                  >
                    <span className="font-display font-semibold text-base text-slate-950 leading-snug">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`text-slate-500 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#0F766E]' : ''
                      }`}
                      size={19}
                    />
                  </button>

                  {isOpen && (
                    <div className="pb-5 pr-8">
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
