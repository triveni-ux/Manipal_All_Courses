import React from 'react';

export function RefundPolicy() {
  return (
    <div className="bg-white min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-extrabold text-[#0B1B19] mb-8">Refund Policy</h1>
        
        <div className="prose prose-lg text-[#666666] max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-[#0B1B19] mb-4">General Policy</h2>
            <p>Marvell Education primarily provides counselling and admission guidance support services.</p>
            <p>We do not directly provide academic programs, conduct examinations, or issue degrees.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0B1B19] mb-4">University Fees</h2>
            <p>Academic fees for university programs are generally processed through official university payment systems or authorized channels.</p>
            <p>Refunds related to university admissions, tuition fees, examination fees, or academic services are governed solely by the respective university refund policies.</p>
            <p>Students should review the official university refund policies before making payments.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0B1B19] mb-4">Counselling & Service Charges</h2>
            <p>If any optional counselling or support service fee is charged separately by Marvell Education, the applicable refund terms will be communicated at the time of service.</p>
            <p>Unless otherwise stated:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Administrative or processing charges may be non-refundable</li>
              <li>Refund requests are subject to review</li>
              <li>Approved refunds may take reasonable processing time</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0B1B19] mb-4">Cancellation Requests</h2>
            <p>Users requesting cancellation or refund-related assistance may contact us using the contact details available on the website.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0B1B19] mb-4">Third-Party Transactions</h2>
            <p>Marvell Education is not responsible for:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Banking delays</li>
              <li>Payment gateway failures</li>
              <li>Third-party transaction issues</li>
              <li>Refund delays caused by external institutions</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
