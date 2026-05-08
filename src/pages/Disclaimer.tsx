import React from 'react';

export function Disclaimer() {
  return (
    <div className="bg-white min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-extrabold text-[#1A1A1A] mb-8"></h1>
        
        <div className="prose prose-lg text-[#666666] max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-[#1A1A1A] mb-4">General Disclaimer</h2>
            <p>Marvell Education is a brand operated by Marvell Technologies. This website is managed independently for counselling and admission guidance purposes.</p>
            <p>We provide admission guidance and counselling support for select university programs and assist students during the admission process.</p>
            <p>We do not:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Offer degrees directly</li>
              <li>Conduct classes</li>
              <li>Conduct examinations</li>
              <li>Issue certificates</li>
              <li>Guarantee admissions</li>
              <li>Guarantee placements or salary outcomes</li>
            </ul>
            <p>All programs, admissions, academic delivery, examinations, certifications, and related academic processes are managed solely by the respective universities through their official systems and policies.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#1A1A1A] mb-4">Not an Official University Website</h2>
            <p>This website is not the official website of any university unless explicitly stated.</p>
            <p>Users are advised to verify all information directly from the official university websites before making decisions related to admissions, fees, or academic matters.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#1A1A1A] mb-4">Logos & Trademarks</h2>
            <p>All university names, logos, trademarks, and related intellectual property belong to their respective owners.</p>
            <p>Any use of such materials on this website is intended strictly for informational and counselling purposes.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#1A1A1A] mb-4">Illustrative Content</h2>
            <p>Images used on this website may be for illustrative purposes only.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#1A1A1A] mb-4">Payment Advisory</h2>
            <p>Students are strongly advised to make payments only through official university payment channels.</p>
            <p>Marvell Education is not responsible for payments made to unauthorized individuals or third-party entities.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#1A1A1A] mb-4">External Information</h2>
            <p>While reasonable efforts are made to maintain updated information, universities may revise policies, fees, eligibility criteria, or academic structures at any time.</p>
            <p>Users should independently verify all details.</p>
          </section>
        </div>
      </div>
    </div>
  );
}
