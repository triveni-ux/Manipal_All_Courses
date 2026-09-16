import React, { useEffect, useState } from 'react';
import { useModal } from '../context/ModalContext';
import { MarketingHero } from '../components/mba-marketing/MarketingHero';
import { MarketingCurriculumSection } from '../components/mba-marketing/MarketingCurriculumSection';
import { MarketingFacultyTestimonials } from '../components/mba-marketing/MarketingFacultyTestimonials';
import { MarketingComparisonFaq } from '../components/mba-marketing/MarketingComparisonFaq';

export function MbaDigitalMarketing() {
  const { openModal } = useModal();

  useEffect(() => {
    const prevTitle = document.title;
    document.title = "Online MBA in Digital Marketing | Compare Top Universities - Marvell";

    let metaDesc = document.querySelector('meta[name="description"]');
    const prevDesc = metaDesc ? metaDesc.getAttribute('content') : '';
    if (metaDesc) {
      metaDesc.setAttribute('content', 'Compare UGC-entitled Online MBA in Digital Marketing programmes from 20+ top universities. Check fees, eligibility, career scope and EMI. Get free counselling.');
    } else {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      metaDesc.setAttribute('content', 'Compare UGC-entitled Online MBA in Digital Marketing programmes from 20+ top universities. Check fees, eligibility, career scope and EMI. Get free counselling.');
      document.head.appendChild(metaDesc);
    }

    const courseSchema = {
      "@context": "https://schema.org",
      "@type": "Course",
      "name": "Online MBA in Digital Marketing",
      "description": "2-Year UGC-entitled Online MBA in Digital Marketing covering modern digital growth, SEO, performance marketing, and MarTech across top accredited universities.",
      "provider": {
        "@type": "Organization",
        "name": "Marvell Education",
        "sameAs": "https://admissions.marvelleducation.com"
      },
      "educationalCredentialAwarded": "Master of Business Administration (Digital Marketing)",
      "timeRequired": "P2Y"
    };

    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is covered in an Online MBA in Digital Marketing?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The curriculum covers core management principles alongside specialized digital marketing subjects including SEO, SEM, Programmatic Advertising, Social Media Strategy, Marketing Analytics, and AI in Marketing."
          }
        },
        {
          "@type": "Question",
          "name": "Are online MBA digital marketing degrees recognized for jobs?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. UGC-entitled Online MBA degrees from accredited universities hold equal validity to on-campus degrees for employment in corporate leadership, digital agencies, and multinational companies."
          }
        },
        {
          "@type": "Question",
          "name": "What are the career roles after MBA in Digital Marketing?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Graduates secure roles such as Digital Marketing Manager, Performance Marketing Lead, Growth Hacker, Brand Strategist, SEO Director, and E-commerce Manager."
          }
        }
      ]
    };

    const scriptTag = document.createElement('script');
    scriptTag.type = 'application/ld+json';
    scriptTag.text = JSON.stringify([courseSchema, faqSchema]);
    scriptTag.id = 'digital-marketing-mba-schema';
    document.head.appendChild(scriptTag);

    return () => {
      document.title = prevTitle;
      if (metaDesc && prevDesc) {
        metaDesc.setAttribute('content', prevDesc);
      }
      const existingScript = document.getElementById('digital-marketing-mba-schema');
      if (existingScript) {
        existingScript.remove();
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pt-20">
      <MarketingHero onOpenLeadModal={(trigger, uni) => openModal(trigger, uni)} />
      <MarketingCurriculumSection onDownloadCurriculum={(uni) => openModal('Download Curriculum', uni)} />
      <MarketingFacultyTestimonials />
      <MarketingComparisonFaq />
    </div>
  );
}
