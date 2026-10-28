import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { COURSES, COURSE_SPECIALIZATIONS } from '../data/courses';
import { useModal } from '../context/ModalContext';
import { IMAGES } from '../data/images';
import { Clock, IndianRupee, Star, Award, CheckCircle, Video, Briefcase, CreditCard, ChevronDown } from 'lucide-react';
import { CourseCard } from '../components/CourseCard';
import { BbaMujOverview, BbaMujCurriculum } from '../components/BbaMujOverview';
import { BcaMujOverview, BcaMujCurriculum } from '../components/BcaMujOverview';
import { McaMujOverview } from '../components/McaMujOverview';
import { McaMujCurriculum } from '../components/McaMujCurriculum';
import { MbaMujPage } from './MbaMujPage';
import { MbaSmuPage } from './MbaSmuPage';
import { BcaArkaJainPage } from './BcaArkaJainPage';
import { BcaGlaPage } from './BcaGlaPage';
import { BcaLpuPage } from './BcaLpuPage';
import { BcaAmityPage } from './BcaAmityPage';
import { useAutoPopup } from '../hooks/useAutoPopup';

export function CourseDetail() {
  const { category, slug } = useParams();
  const navigate = useNavigate();
  const { openModal } = useModal();
  const [activeTab, setActiveTab] = useState('Overview');

  if (category === 'arka-jain-university' && slug === 'online-bachelor-of-computer-applications') {
    return <BcaArkaJainPage />;
  }
  if (category === 'gla-university-online' && slug === 'online-bachelor-of-computer-applications') {
    return <BcaGlaPage />;
  }
  if (category === 'lpu-online' && slug === 'online-bachelor-of-computer-applications') {
    return <BcaLpuPage />;
  }
  if (category === 'amity-university-online' && slug === 'online-bachelor-of-computer-applications') {
    return <BcaAmityPage />;
  }

  const course = COURSES.find(c => c.slug === `/${category}/${slug}`);

  // Automatically enable Exit-Intent, 75% Scroll, and Session timer popups with scholarship offers for BBA, BCA, MCA
  useAutoPopup(course);

  useEffect(() => {
    if (!course) {
      navigate('/courses');
    }
  }, [course, navigate]);

  if (!course) return null;

  if (course.id === 'mba-muj') {
    return (
      <div className="bg-[#FAFAFA] min-h-screen pb-24 md:pb-0">
        {/* Breadcrumbs */}
        <div className="bg-white border-b border-gray-200 py-3">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-sm text-[#666666]">
            <Link to="/" className="hover:text-[#F26522]">Home</Link>
            <span className="mx-2">›</span>
            <Link to="/courses" className="hover:text-[#F26522]">{course.category}</Link>
            <span className="mx-2">›</span>
            <span className="text-[#1A1A1A] font-medium">Online {course.shortName} ({course.universityCode})</span>
          </div>
        </div>
        <MbaMujPage />
      </div>
    );
  }

  if (course.id === 'mba-smu') {
    return (
      <div className="bg-[#FAFAFA] min-h-screen pb-24 md:pb-0">
        {/* Breadcrumbs */}
        <div className="bg-white border-b border-gray-200 py-3">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-sm text-[#666666]">
            <Link to="/" className="hover:text-[#F26522]">Home</Link>
            <span className="mx-2">›</span>
            <Link to="/courses" className="hover:text-[#F26522]">{course.category}</Link>
            <span className="mx-2">›</span>
            <span className="text-[#1A1A1A] font-medium">Online {course.shortName} ({course.universityCode})</span>
          </div>
        </div>
        <MbaSmuPage />
      </div>
    );
  }

  const handleApplyClick = (trigger: string) => {
    openModal({
      course_name: course.shortName,
      course_degree: course.degree,
      university: course.university,
      university_code: course.universityCode,
      form_trigger: trigger,
      page_url: window.location.href,
    });
  };

  const specializations = COURSE_SPECIALIZATIONS[course.id] || [];
  const similarCourses = COURSES.filter(c => c.id !== course.id && c.category === course.category).slice(0, 3);

  return (
    <div className="bg-[#F5F5F5] min-h-screen pb-24 md:pb-0">
      {/* Breadcrumbs */}
      <div className="bg-white border-b border-gray-200 py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-sm text-[#666666]">
          <Link to="/" className="hover:text-[#F26522]">Home</Link>
          <span className="mx-2">›</span>
          <Link to="/courses" className="hover:text-[#F26522]">{course.category}</Link>
          <span className="mx-2">›</span>
          <span className="text-[#1A1A1A] font-medium">Online {course.shortName} ({course.universityCode})</span>
        </div>
      </div>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#F26522] to-[#D4551A] pt-16 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-20 pointer-events-none">
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full border-[40px] border-white/30"></div>
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-left">
              {course.id === 'bca-muj' ? (
                <>
                  <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">Online BCA Program Information</h1>
                  <p className="text-lg md:text-xl text-white/90 mb-6 w-full max-w-2xl">
                    Learn about the online BCA program offered by Manipal University Jaipur, including curriculum, eligibility, fee structure, and online learning support.
                  </p>
                  <ul className="text-white/90 mb-8 space-y-2">
                    <li className="flex items-center gap-2">• UGC-entitled program</li>
                    <li className="flex items-center gap-2">• Online learning format</li>
                    <li className="flex items-center gap-2">• Specialization options available</li>
                    <li className="flex items-center gap-2">• Academic support resources</li>
                  </ul>
                </>
              ) : (
                <>
                  <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">{course.degree}</h1>
                  <p className="text-xl text-white/90 mb-6 font-medium flex items-center justify-start gap-2">
                    {course.university} <span className="bg-white text-[#1A1A1A] text-xs font-bold px-2 py-1 rounded">NAAC A+</span>
                  </p>
                </>
              )}
              
              <div className="flex flex-wrap justify-start gap-3 mb-6">
                <span className="bg-white/20 text-white px-4 py-2 rounded-full font-semibold flex items-center gap-2">
                  <Clock size={18} /> {course.duration}
                </span>
                {course.emi ? (
                  <span className="bg-white/20 text-white px-4 py-2 rounded-full font-semibold flex items-center gap-2">
                    <IndianRupee size={18} /> EMI starts at ₹{course.emi}/month
                  </span>
                ) : (
                  <span 
                    onClick={() => handleApplyClick('fee_details')}
                    className="bg-white/20 text-white px-4 py-2 rounded-full font-semibold flex items-center gap-2 cursor-pointer hover:bg-white/30 transition-colors"
                  >
                    <IndianRupee size={18} /> Get complete fee details
                  </span>
                )}
                <span className="bg-white/20 text-white px-4 py-2 rounded-full font-semibold flex items-center gap-2">
                  <Award size={18} /> UGC Entitled
                </span>
              </div>

              {course.id === 'bca-muj' && (
                <p className="text-sm text-white/80 bg-white/10 p-4 rounded-lg mb-6 w-full max-w-2xl">
                  Marvell Education provides counselling and admission guidance support for select university programs. We are not the official university website.
                </p>
              )}

              {course.id !== 'bca-muj' && course.emi && (
                <div className="mb-10 inline-block bg-gradient-to-r from-[#F26522] to-[#D4551A] text-white px-6 py-3 rounded-xl shadow-lg border border-white/20">
                  <div className="flex items-center gap-3">
                    <div className="bg-white/20 p-2 rounded-lg">
                      <CreditCard size={24} />
                    </div>
                    <div>
                      <p className="font-bold text-lg leading-tight">EMI starting at ₹{course.emi} /Month</p>
                      <p className="text-xs text-white/80">(T&C Apply)</p>
                    </div>
                  </div>
                </div>
              )}
              
              <div className="flex flex-col sm:flex-row justify-start gap-4">
                <button 
                  onClick={() => handleApplyClick(course.id === 'bca-muj' ? 'request_program_info' : 'detail_page_apply_now')}
                  className="bg-white text-[#1A1A1A] px-8 py-3.5 rounded-lg font-bold hover:bg-gray-100 transition-colors shadow-lg"
                >
                  {course.id === 'bca-muj' ? 'Get Details' : 'Get Details'}
                </button>
                <button 
                  onClick={() => handleApplyClick('detail_page_brochure')}
                  className="bg-transparent border-2 border-white text-white px-8 py-3.5 rounded-lg font-bold hover:bg-white/10 transition-colors"
                >
                  Download Brochure
                </button>
              </div>
            </div>

            {/* Right Column: Image */}
            <div className="hidden lg:flex justify-end relative">
              <div className="rounded-[16px] shadow-2xl max-w-md w-full relative overflow-hidden transform hover:-translate-y-2 transition-transform duration-300">
                <img 
                  src={IMAGES.abd} 
                  alt="AB de Villiers" 
                  className="w-full h-auto object-cover rounded-[16px]"
                  style={{ objectPosition: 'top center' }}
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs Navigation */}
      <div className="bg-white border-b border-gray-200 sticky top-[72px] z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex overflow-x-auto hide-scrollbar">
            {['Overview', 'Curriculum', 'Eligibility', 'FAQs'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`whitespace-nowrap px-6 py-4 font-semibold text-sm transition-colors border-b-2 ${
                  activeTab === tab 
                    ? 'border-[#F26522] text-[#F26522]' 
                    : 'border-transparent text-[#666666] hover:text-[#1A1A1A]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tab Content */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`grid grid-cols-1 ${course.id === 'bba-muj' || course.id === 'bca-muj' ? '' : 'lg:grid-cols-3'} gap-8`}>
            
            {/* Main Content Area */}
            <div className={`${course.id === 'bba-muj' || course.id === 'bca-muj' ? '' : 'lg:col-span-2'} bg-white rounded-xl p-6 md:p-8 shadow-sm border border-gray-100`}>
              
              {/* Overview Tab */}
              {activeTab === 'Overview' && (
                <div>
                  {course.id === 'bba-muj' ? (
                    <BbaMujOverview />
                  ) : course.id === 'bca-muj' ? (
                    <BcaMujOverview />
                  ) : course.id === 'mca-muj' ? (
                    <McaMujOverview />
                  ) : (
                    <>
                      <h2 className="text-2xl font-bold text-[#1A1A1A] mb-6">About the Program</h2>
                      <div className="prose max-w-none text-[#666666] mb-10">
                        <p className="mb-4">{course.summary}</p>
                        <p className="mb-4">
                          This {course.duration} UGC-entitled program is specifically designed for ambitious individuals who want to fast-track their careers without stepping away from work.
                        </p>
                        {specializations.length > 0 && (
                          <p className="mb-4">
                            With {specializations.length} specializations, students can tailor their degree to align with their career goals.
                          </p>
                        )}
                        <p>
                          The program features live, interactive classes with experienced faculty, recorded sessions for flexibility, peer-group learning, case studies, and industry projects.
                        </p>
                      </div>

                      <h3 className="text-xl font-bold text-[#1A1A1A] mb-6">Key Highlights</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {[
                          { icon: <Award className="text-[#F26522]" />, text: "UGC Entitled" },
                          { icon: <CheckCircle className="text-[#F26522]" />, text: "NAAC A+ University" },
                          { icon: <Video className="text-[#F26522]" />, text: "Live Classes" },
                          { icon: <Briefcase className="text-[#F26522]" />, text: "Industry Mentors" },
                          { icon: <Clock className="text-[#F26522]" />, text: "Flexible Learning" },
                          { icon: <Star className="text-[#F26522]" />, text: "Placement Support" }
                        ].map((highlight, idx) => (
                          <div key={idx} className="flex items-center gap-3 bg-[#F5F5F5] p-4 rounded-lg">
                            <div className="flex-shrink-0">{highlight.icon}</div>
                            <span className="font-semibold text-[#1A1A1A] flex-1 min-w-0 break-words leading-tight">{highlight.text}</span>
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              )}


              {/* Curriculum Tab */}
              {activeTab === 'Curriculum' && (
                <div>
                  {course.id === 'bba-muj' ? (
                    <BbaMujCurriculum />
                  ) : course.id === 'bca-muj' ? (
                    <BcaMujCurriculum />
                  ) : course.id === 'mca-muj' ? (
                    <McaMujCurriculum />
                  ) : (
                    <>
                      <h2 className="text-2xl font-bold text-[#1A1A1A] mb-6">Curriculum</h2>
                      <p className="text-[#666666] mb-8">
                        The curriculum is designed by industry experts to ensure you learn the most relevant and up-to-date skills.
                      </p>
                      
                      <div className="space-y-4">
                        {/* Mock semesters based on duration */}
                        {Array.from({ length: course.duration.includes('24') ? 4 : 6 }).map((_, idx) => (
                          <details key={idx} className="group bg-[#F5F5F5] rounded-lg border border-gray-200 [&_summary::-webkit-details-marker]:hidden">
                            <summary className="flex items-center justify-between p-4 font-semibold text-[#1A1A1A] cursor-pointer">
                              Semester {idx + 1}
                              <ChevronDown className="transition-transform group-open:rotate-180 text-[#F26522]" size={20} />
                            </summary>
                            <div className="p-4 pt-0 border-t border-gray-200 mt-2">
                              <ul className="list-disc list-inside text-[#666666] space-y-2 mt-4 ml-2">
                                <li>Core Subject 1</li>
                                <li>Core Subject 2</li>
                                <li>Core Subject 3</li>
                                <li>Core Subject 4</li>
                              </ul>
                            </div>
                          </details>
                        ))}
                      </div>

                      {specializations.length > 0 && (
                        <div className="mt-10">
                          <h3 className="text-xl font-bold text-[#1A1A1A] mb-4">Available Specializations</h3>
                          <div className="flex flex-wrap gap-2">
                            {specializations.map((spec, idx) => (
                              <span key={idx} className="bg-white border border-gray-300 text-[#333333] px-3 py-1.5 rounded-full text-sm font-medium">
                                {spec}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </>
                  )}
                </div>
              )}

              {/* Eligibility Tab */}
              {activeTab === 'Eligibility' && (
                <div>
                  <h2 className="text-2xl font-bold text-[#1A1A1A] mb-6">Eligibility & Admission</h2>
                  
                  <div className="mb-8">
                    <h3 className="text-lg font-bold text-[#1A1A1A] mb-3">Eligibility Criteria</h3>
                    <div className="bg-[#F5F5F5] p-4 rounded-lg border-l-4 border-[#F26522]">
                      <p className="text-[#333333] font-medium">{course.eligibility}</p>
                    </div>
                  </div>

                  <div className="mb-8">
                    <h3 className="text-lg font-bold text-[#1A1A1A] mb-3">Documents Required</h3>
                    <ul className="list-disc list-inside text-[#666666] space-y-2 ml-2">
                      <li>Photo ID proof (Aadhaar/PAN/Passport)</li>
                      <li>10th and 12th marksheets</li>
                      {course.duration.includes('24') && <li>Bachelor's degree certificate and marksheets</li>}
                      <li>Passport-size photograph</li>
                      <li>Digital signature</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-[#1A1A1A] mb-4">How to Apply</h3>
                    <div className="space-y-4">
                      <div className="flex gap-4">
                        <div className="w-8 h-8 rounded-full bg-[#F26522] text-white flex items-center justify-center font-bold flex-shrink-0">1</div>
                        <div>
                          <h4 className="font-bold text-[#1A1A1A]">Submit Application</h4>
                          <p className="text-sm text-[#666666]">Fill the online application form with your details.</p>
                        </div>
                      </div>
                      <div className="flex gap-4">
                        <div className="w-8 h-8 rounded-full bg-[#F26522] text-white flex items-center justify-center font-bold flex-shrink-0">2</div>
                        <div>
                          <h4 className="font-bold text-[#1A1A1A]">Upload Documents</h4>
                          <p className="text-sm text-[#666666]">Upload the required documents for verification.</p>
                        </div>
                      </div>
                      <div className="flex gap-4">
                        <div className="w-8 h-8 rounded-full bg-[#F26522] text-white flex items-center justify-center font-bold flex-shrink-0">3</div>
                        <div>
                          <h4 className="font-bold text-[#1A1A1A]">Pay Fees</h4>
                          <p className="text-sm text-[#666666]">Pay the program fees online to confirm admission.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* FAQs Tab */}
              {activeTab === 'FAQs' && (
                <div>
                  <h2 className="text-2xl font-bold text-[#1A1A1A] mb-6">Frequently Asked Questions</h2>
                  <div className="space-y-4">
                    {[
                      { q: `Is the ${course.shortName} recognized by UGC?`, a: "Yes, fully UGC-entitled." },
                      { q: "Can I change my specialization?", a: "Specialization is selected at the time of admission." },
                      { q: "Are there campus visits required?", a: "Optional campus immersion programs may be offered." },
                      { q: "What is the batch intake?", a: "January and July intakes." }
                    ].map((faq, idx) => (
                      <details key={idx} className="group bg-[#F5F5F5] rounded-lg border border-gray-200 [&_summary::-webkit-details-marker]:hidden">
                        <summary className="flex items-center justify-between p-4 font-semibold text-[#1A1A1A] cursor-pointer">
                          {faq.q}
                          <ChevronDown className="transition-transform group-open:rotate-180 text-[#F26522]" size={20} />
                        </summary>
                        <div className="p-4 pt-0 border-t border-gray-200 mt-2">
                          <p className="text-[#666666] mt-4 ml-2">{faq.a}</p>
                        </div>
                      </details>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            {course.id !== 'bba-muj' && course.id !== 'bca-muj' && (
              <div className="space-y-6">
                {/* University Card */}
                <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                  <h3 className="text-lg font-bold text-[#1A1A1A] mb-4">About the University</h3>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-16 h-16 bg-[#F5F5F5] rounded-lg p-2 flex items-center justify-center">
                      <img src={course.universityCode === 'MUJ' ? IMAGES.mujLogo : IMAGES.smuLogo} alt="Logo" className="max-w-full max-h-full object-contain" />
                    </div>
                    <div>
                      <div className="font-bold text-[#1A1A1A]">{course.university}</div>
                      <div className="text-sm text-[#666666]">{course.universityCode === 'MUJ' ? 'Jaipur, Rajasthan' : 'Sikkim, India'}</div>
                    </div>
                  </div>
                  <ul className="space-y-2 text-sm text-[#333333]">
                    <li className="flex items-center gap-2"><CheckCircle size={16} className="text-[#F26522]" /> NAAC A+ Accredited</li>
                    <li className="flex items-center gap-2"><CheckCircle size={16} className="text-[#F26522]" /> UGC Entitled</li>
                    <li className="flex items-center gap-2"><CheckCircle size={16} className="text-[#F26522]" /> Top Ranked</li>
                  </ul>
                </div>

                {/* Quick Contact */}
                <div className="bg-gradient-to-br from-[#1A1A1A] to-[#333333] rounded-xl p-6 text-white shadow-lg">
                  <h3 className="text-lg font-bold mb-2">Need Help?</h3>
                  <p className="text-sm text-gray-300 mb-6">Our expert counsellors are here to guide you.</p>
                  <button 
                    onClick={() => handleApplyClick('sidebar_apply_now')}
                    className="w-full bg-[#F26522] hover:bg-[#D4551A] text-white py-3 rounded-lg font-bold transition-colors mb-3"
                  >
                    Request Callback
                  </button>
                  <a 
                    href="tel:+919986893013"
                    className="w-full block text-center bg-white/10 hover:bg-white/20 text-white py-3 rounded-lg font-bold transition-colors"
                  >
                    Call +91 99868 93013
                  </a>
                </div>
              </div>
            )}

          </div>
        </div>
      </section>

      {/* Certificate Section */}
      {course.certificateImage && (
        <section className="py-16 bg-[#1A1A1A] text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-full h-full overflow-hidden opacity-10 pointer-events-none">
            <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full border-[40px] border-[#F26522]"></div>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                {course.id === 'bca-muj' ? (
                  <>
                    <h2 className="text-3xl md:text-4xl font-extrabold mb-6">
                      Online BCA Program Information
                    </h2>
                    <p className="text-gray-300 text-lg mb-8">
                      Learn about the online BCA program offered by Manipal University Jaipur, including curriculum, eligibility, fee structure, and online learning support.
                    </p>
                    <div className="bg-white/10 p-6 rounded-xl border border-white/20 mb-8">
                      <ul className="space-y-3">
                        <li className="flex items-center gap-3">
                          <CheckCircle className="text-[#F26522]" size={20} />
                          <span>UGC-entitled program</span>
                        </li>
                        <li className="flex items-center gap-3">
                          <CheckCircle className="text-[#F26522]" size={20} />
                          <span>Online learning format</span>
                        </li>
                        <li className="flex items-center gap-3">
                          <CheckCircle className="text-[#F26522]" size={20} />
                          <span>Specialization options available</span>
                        </li>
                        <li className="flex items-center gap-3">
                          <CheckCircle className="text-[#F26522]" size={20} />
                          <span>Academic support resources</span>
                        </li>
                      </ul>
                    </div>
                    <div className="flex flex-col items-start mb-6">
                      <button 
                        onClick={() => handleApplyClick('certificate_section')}
                        className="bg-[#F26522] hover:bg-[#D4551A] text-white px-8 py-4 rounded-lg font-bold text-lg transition-transform hover:scale-105 shadow-[0_4px_14px_rgba(242,101,34,0.4)]"
                      >
                        Get Details
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <h2 className="text-3xl md:text-4xl font-extrabold mb-6">
                      Earn a UGC-Entitled Online Degree
                    </h2>
                    <p className="text-gray-300 text-lg mb-4">
                      Upon successful completion of the program, eligible students may receive an online degree awarded by the respective university, subject to university policies and academic requirements.
                    </p>
                    <p className="text-gray-300 text-lg mb-8">
                      The program follows the applicable university and regulatory framework for online learning.
                    </p>
                    <div className="bg-white/10 p-6 rounded-xl border border-white/20 mb-8">
                      <h3 className="text-xl font-bold mb-4 text-white">Program Features</h3>
                      <ul className="space-y-3">
                        <li className="flex items-center gap-3">
                          <CheckCircle className="text-[#F26522]" size={20} />
                          <span>UGC-Entitled Online Program</span>
                        </li>
                        <li className="flex items-center gap-3">
                          <CheckCircle className="text-[#F26522]" size={20} />
                          <span>Online Learning Format</span>
                        </li>
                        <li className="flex items-center gap-3">
                          <CheckCircle className="text-[#F26522]" size={20} />
                          <span>Flexible Digital Learning Support</span>
                        </li>
                        <li className="flex items-center gap-3">
                          <CheckCircle className="text-[#F26522]" size={20} />
                          <span>Designed for Students & Learners</span>
                        </li>
                      </ul>
                    </div>
                    <h3 className="text-xl font-bold mb-4 text-white">Get Program Information</h3>
                    <p className="text-gray-300 text-lg mb-8">
                      Explore program details, eligibility criteria, fee structure, and learning format through our counselling support team.
                    </p>
                    <div className="flex flex-col items-start mb-6">
                      <button 
                        onClick={() => handleApplyClick('certificate_section')}
                        className="bg-[#F26522] hover:bg-[#D4551A] text-white px-8 py-4 rounded-lg font-bold text-lg transition-transform hover:scale-105 shadow-[0_4px_14px_rgba(242,101,34,0.4)]"
                      >
                        Get Details
                      </button>
                    </div>
                  </>
                )}
              </div>
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-tr from-[#F26522]/20 to-transparent rounded-xl transform rotate-3 scale-105"></div>
                <img 
                  src={course.certificateImage} 
                  alt={`${course.degree} Certificate from ${course.university}`} 
                  className="w-full h-auto rounded-xl shadow-2xl relative z-10 border border-white/10"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Similar Courses */}
      {similarCourses.length > 0 && (
        <section className="py-16 bg-white border-t border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-[#1A1A1A] mb-8">Similar Programs You Might Like</h2>
            <div className="flex overflow-x-auto pb-8 -mx-4 px-4 sm:mx-0 sm:px-0 hide-scrollbar gap-6">
              {similarCourses.map(c => (
                <div key={c.id} className="w-[300px] flex-shrink-0">
                  <CourseCard course={c} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
