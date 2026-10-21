/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ModalProvider } from './context/ModalContext';
import { Layout } from './components/Layout';
import { captureUTMParams } from './utils/utm';

// Lazy loaded page modules for optimal code splitting & fast initial page loads
const Home = lazy(() => import('./pages/Home').then(m => ({ default: m.Home })));
const Courses = lazy(() => import('./pages/Courses').then(m => ({ default: m.Courses })));
const CourseDetail = lazy(() => import('./pages/CourseDetail').then(m => ({ default: m.CourseDetail })));
const University = lazy(() => import('./pages/University').then(m => ({ default: m.University })));
const FAQs = lazy(() => import('./pages/FAQs').then(m => ({ default: m.FAQs })));
const Contact = lazy(() => import('./pages/Contact').then(m => ({ default: m.Contact })));
const RefundPolicy = lazy(() => import('./pages/RefundPolicy').then(m => ({ default: m.RefundPolicy })));
const Disclaimer = lazy(() => import('./pages/Disclaimer').then(m => ({ default: m.Disclaimer })));
const TermsConditions = lazy(() => import('./pages/TermsConditions').then(m => ({ default: m.TermsConditions })));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy').then(m => ({ default: m.PrivacyPolicy })));
const About = lazy(() => import('./pages/About').then(m => ({ default: m.About })));
const MbaMarketingManagement = lazy(() => import('./pages/MbaMarketingManagement').then(m => ({ default: m.MbaMarketingManagement })));
const MbaDigitalMarketing = lazy(() => import('./pages/MbaDigitalMarketing').then(m => ({ default: m.MbaDigitalMarketing })));
const MbaFinance = lazy(() => import('./pages/MbaFinance').then(m => ({ default: m.MbaFinance })));
const MbaHealthcareManagement = lazy(() => import('./pages/MbaHealthcareManagement').then(m => ({ default: m.MbaHealthcareManagement })));
const MbaOperations = lazy(() => import('./pages/MbaOperations').then(m => ({ default: m.MbaOperations })));
const MbaDataScience = lazy(() => import('./pages/MbaDataScience').then(m => ({ default: m.MbaDataScience })));
const MbaInternationalBusiness = lazy(() => import('./pages/MbaInternationalBusiness').then(m => ({ default: m.MbaInternationalBusiness })));
const MbaInformationSystems = lazy(() => import('./pages/MbaInformationSystems').then(m => ({ default: m.MbaInformationSystems })));
const MbaBfsi = lazy(() => import('./pages/MbaBfsi').then(m => ({ default: m.MbaBfsi })));
const MbaItFintech = lazy(() => import('./pages/MbaItFintech').then(m => ({ default: m.MbaItFintech })));
const MbaOperationsSupplyChain = lazy(() => import('./pages/MbaOperationsSupplyChain').then(m => ({ default: m.MbaOperationsSupplyChain })));
const MbaRetailManagement = lazy(() => import('./pages/MbaRetailManagement').then(m => ({ default: m.MbaRetailManagement })));
const MbaHumanResource = lazy(() => import('./pages/MbaHumanResource').then(m => ({ default: m.MbaHumanResource })));
const McaCloudComputing = lazy(() => import('./pages/McaCloudComputing').then(m => ({ default: m.McaCloudComputing })));
const McaCybersecurity = lazy(() => import('./pages/McaCybersecurity').then(m => ({ default: m.McaCybersecurity })));
const McaArtificialIntelligenceMachineLearning = lazy(() => import('./pages/McaArtificialIntelligenceMachineLearning').then(m => ({ default: m.McaArtificialIntelligenceMachineLearning })));
const McaDataScience = lazy(() => import('./pages/McaDataScience').then(m => ({ default: m.McaDataScience })));
const Mca = lazy(() => import('./pages/Mca').then(m => ({ default: m.Mca })));
const McaSmu = lazy(() => import('./pages/McaSmu').then(m => ({ default: m.McaSmu })));
const McaManipalJaipurSikkimManipal = lazy(() => import('./pages/McaManipalJaipurSikkimManipal').then(m => ({ default: m.McaManipalJaipurSikkimManipal })));
const McaMuj = lazy(() => import('./pages/McaMuj').then(m => ({ default: m.McaMuj })));
const MbaGlaPage = lazy(() => import('./pages/MbaGlaPage').then(m => ({ default: m.MbaGlaPage })));
const MbaManipalJaipurPage = lazy(() => import('./pages/MbaManipalJaipurPage').then(m => ({ default: m.MbaManipalJaipurPage })));
const MbaSmuPage = lazy(() => import('./pages/MbaSmuPage').then(m => ({ default: m.MbaSmuPage })));
const MbaArkaJainPage = lazy(() => import('./pages/MbaArkaJainPage').then(m => ({ default: m.MbaArkaJainPage })));
const MbaLpuPage = lazy(() => import('./pages/MbaLpuPage').then(m => ({ default: m.MbaLpuPage })));
const MbaAmityPage = lazy(() => import('./pages/MbaAmityPage').then(m => ({ default: m.MbaAmityPage })));

function PageLoader() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center p-8">
      <div className="flex flex-col items-center gap-3">
        <div className="w-10 h-10 border-3 border-[#F26522] border-t-transparent rounded-full animate-spin"></div>
        <span className="text-xs font-semibold text-gray-500 tracking-wide uppercase">Loading Page...</span>
      </div>
    </div>
  );
}

export default function App() {
  useEffect(() => {
    captureUTMParams();
  }, []);

  return (
    <ModalProvider>
      <Router>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="courses" element={<Courses />} />
              <Route path="university/:code" element={<University />} />
              <Route path="faqs" element={<FAQs />} />
              <Route path="contact" element={<Contact />} />
              <Route path="refund-policy" element={<RefundPolicy />} />
              <Route path="disclaimer" element={<Disclaimer />} />
              <Route path="terms-conditions" element={<TermsConditions />} />
              <Route path="privacy-policy" element={<PrivacyPolicy />} />
              <Route path="about" element={<About />} />
              <Route path="mba/marketing-management" element={<MbaMarketingManagement />} />
              <Route path="mba/marketing-management/" element={<MbaMarketingManagement />} />
              <Route path="mba/marketing" element={<MbaMarketingManagement />} />
              <Route path="mba/marketing/" element={<MbaMarketingManagement />} />
              <Route path="mba/digital-marketing" element={<MbaDigitalMarketing />} />
              <Route path="mba/digital-marketing/" element={<MbaDigitalMarketing />} />
              <Route path="mba/finance" element={<MbaFinance />} />
              <Route path="mba/finance/" element={<MbaFinance />} />
              <Route path="mba/healthcare-management" element={<MbaHealthcareManagement />} />
              <Route path="mba/healthcare-management/" element={<MbaHealthcareManagement />} />
              <Route path="mba/operations" element={<MbaOperations />} />
              <Route path="mba/operations/" element={<MbaOperations />} />
              <Route path="mba/operations-management" element={<MbaOperations />} />
              <Route path="mba/operations-management/" element={<MbaOperations />} />
              <Route path="mba/data-science" element={<MbaDataScience />} />
              <Route path="mba/data-science/" element={<MbaDataScience />} />
              <Route path="mba/data-science-analytics" element={<MbaDataScience />} />
              <Route path="mba/data-science-analytics/" element={<MbaDataScience />} />
              <Route path="mba/business-analytics" element={<MbaDataScience />} />
              <Route path="mba/business-analytics/" element={<MbaDataScience />} />
              <Route path="mba/international-business" element={<MbaInternationalBusiness />} />
              <Route path="mba/international-business/" element={<MbaInternationalBusiness />} />
              <Route path="mba/information-systems" element={<MbaInformationSystems />} />
              <Route path="mba/information-systems/" element={<MbaInformationSystems />} />
              <Route path="mba/information-systems-management" element={<MbaInformationSystems />} />
              <Route path="mba/information-systems-management/" element={<MbaInformationSystems />} />
              <Route path="mba/bfsi" element={<MbaBfsi />} />
              <Route path="mba/bfsi/" element={<MbaBfsi />} />
              <Route path="mba/it-fintech" element={<MbaItFintech />} />
              <Route path="mba/it-fintech/" element={<MbaItFintech />} />
              <Route path="mba/operations-supply-chain" element={<MbaOperationsSupplyChain />} />
              <Route path="mba/operations-supply-chain/" element={<MbaOperationsSupplyChain />} />
              <Route path="mba/retail-management" element={<MbaRetailManagement />} />
              <Route path="mba/retail-management/" element={<MbaRetailManagement />} />
              <Route path="mba/human-resource" element={<MbaHumanResource />} />
              <Route path="mba/human-resource/" element={<MbaHumanResource />} />
              <Route path="mba/human-resource-management" element={<MbaHumanResource />} />
              <Route path="mba/human-resource-management/" element={<MbaHumanResource />} />
              <Route path="mba/hr" element={<MbaHumanResource />} />
              <Route path="mba/hr/" element={<MbaHumanResource />} />
              <Route path="mba/gla-university-online-mba" element={<MbaGlaPage />} />
              <Route path="mba/gla-university-online-mba/" element={<MbaGlaPage />} />
              <Route path="mba/gla-online-mba" element={<MbaGlaPage />} />
              <Route path="mba/gla-online-mba/" element={<MbaGlaPage />} />
              <Route path="mba/manipal-university-jaipur-online-mba" element={<MbaManipalJaipurPage />} />
              <Route path="mba/manipal-university-jaipur-online-mba/" element={<MbaManipalJaipurPage />} />
              <Route path="mba/manipal-jaipur-online-mba" element={<MbaManipalJaipurPage />} />
              <Route path="mba/manipal-jaipur-online-mba/" element={<MbaManipalJaipurPage />} />
              <Route path="mba/sikkim-manipal-university-online-mba" element={<MbaSmuPage />} />
              <Route path="mba/sikkim-manipal-university-online-mba/" element={<MbaSmuPage />} />
              <Route path="mba/sikkim-manipal-online-mba" element={<MbaSmuPage />} />
              <Route path="mba/sikkim-manipal-online-mba/" element={<MbaSmuPage />} />
              <Route path="mba/smu-online-mba" element={<MbaSmuPage />} />
              <Route path="mba/smu-online-mba/" element={<MbaSmuPage />} />
              <Route path="mba/arka-jain-university-online-mba" element={<MbaArkaJainPage />} />
              <Route path="mba/arka-jain-university-online-mba/" element={<MbaArkaJainPage />} />
              <Route path="mba/arka-jain-online-mba" element={<MbaArkaJainPage />} />
              <Route path="mba/arka-jain-online-mba/" element={<MbaArkaJainPage />} />
              <Route path="mba/lpu-online-mba" element={<MbaLpuPage />} />
              <Route path="mba/lpu-online-mba/" element={<MbaLpuPage />} />
              <Route path="mba/lovely-professional-university-online-mba" element={<MbaLpuPage />} />
              <Route path="mba/lovely-professional-university-online-mba/" element={<MbaLpuPage />} />
              <Route path="mba/amity-university-online-mba" element={<MbaAmityPage />} />
              <Route path="mba/amity-university-online-mba/" element={<MbaAmityPage />} />
              <Route path="mba/amity-online-mba" element={<MbaAmityPage />} />
              <Route path="mba/amity-online-mba/" element={<MbaAmityPage />} />
              <Route path="mca" element={<Mca />} />
              <Route path="mca/" element={<Mca />} />
              <Route path="mca/cloud-computing" element={<McaCloudComputing />} />
              <Route path="mca/cloud-computing/" element={<McaCloudComputing />} />
              <Route path="mca/cybersecurity" element={<McaCybersecurity />} />
              <Route path="mca/cybersecurity/" element={<McaCybersecurity />} />
              <Route path="mca/cyber-security" element={<McaCybersecurity />} />
              <Route path="mca/cyber-security/" element={<McaCybersecurity />} />
              <Route path="mca/artificial-intelligence-machine-learning" element={<McaArtificialIntelligenceMachineLearning />} />
              <Route path="mca/artificial-intelligence-machine-learning/" element={<McaArtificialIntelligenceMachineLearning />} />
              <Route path="mca/ai-ml" element={<McaArtificialIntelligenceMachineLearning />} />
              <Route path="mca/ai-ml/" element={<McaArtificialIntelligenceMachineLearning />} />
              <Route path="mca/data-science" element={<McaDataScience />} />
              <Route path="mca/data-science/" element={<McaDataScience />} />
              <Route path="mca/sikkim-manipal-university" element={<McaSmu />} />
              <Route path="mca/sikkim-manipal-university/" element={<McaSmu />} />
              <Route path="mca/smu" element={<McaSmu />} />
              <Route path="mca/smu/" element={<McaSmu />} />
              <Route path="mca/manipal-jaipur-sikkim-manipal" element={<McaManipalJaipurSikkimManipal />} />
              <Route path="mca/manipal-jaipur-sikkim-manipal/" element={<McaManipalJaipurSikkimManipal />} />
              <Route path="mca/manipal-university-jaipur" element={<McaMuj />} />
              <Route path="mca/manipal-university-jaipur/" element={<McaMuj />} />
              <Route path="mca/muj" element={<McaMuj />} />
              <Route path="mca/muj/" element={<McaMuj />} />
              <Route path=":category/:slug" element={<CourseDetail />} />
            </Route>
          </Routes>
        </Suspense>
      </Router>
    </ModalProvider>
  );
}
