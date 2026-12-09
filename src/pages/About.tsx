import React from 'react';

export function About() {
  return (
    <div className="bg-white min-h-screen">
      <div className="bg-[#0B1B19] py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white">Marvell Education</h1>
        </div>
      </div>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="prose prose-lg text-[#666666] max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-[#0B1B19] mb-4">About Marvell Education</h2>
            <p>Marvell Education is a brand operated by Marvell Technologies. We provide admission guidance and counselling support for select online and distance learning programs offered by recognized universities.</p>
            <p>Our platform is designed to help students and working professionals explore available online learning opportunities, understand eligibility criteria, compare program structures, and receive guidance during the admission process.</p>
            <p>We work as an independent counselling and student-support platform and are not a university, degree-awarding institution, or examination body.</p>
            <p>All admissions, academic delivery, learning management systems (LMS), examinations, certifications, and degree issuance are conducted solely by the respective universities through their official systems and processes.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0B1B19] mb-4">Our Role</h2>
            <p>Marvell Education may assist students with:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Program information and counselling</li>
              <li>Eligibility guidance</li>
              <li>Admission-related support</li>
              <li>Fee structure guidance</li>
              <li>Documentation assistance</li>
              <li>Connecting students with official university admission channels</li>
            </ul>
            <p className="mt-4">We do not:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Conduct classes directly</li>
              <li>Issue degrees or certificates</li>
              <li>Conduct examinations</li>
              <li>Guarantee admission</li>
              <li>Guarantee placements or salary outcomes</li>
              <li>Represent ourselves as the official website of any university</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0B1B19] mb-4">University Information</h2>
            <p>Information presented on this website is collected from publicly available university sources, official university materials, and admission-related resources. While we strive to keep information updated and accurate, students are strongly advised to verify all details directly from the official university websites before making any admission or payment decisions.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0B1B19] mb-4">Transparency Statement</h2>
            <p>Marvell Education operates independently and provides counselling support for select university programs. All university names, logos, trademarks, and related intellectual property belong to their respective owners.</p>
            <p>References to universities on this website are made strictly for informational and counselling purposes.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0B1B19] mb-4">Contact Information</h2>
            <p>For queries related to counselling and admission support, users may contact us through the details provided on the website.</p>
            <p>For university-specific academic, examination, certification, or policy-related matters, students should contact the respective university directly.</p>
          </section>
        </div>
      </div>
    </div>
  );
}
