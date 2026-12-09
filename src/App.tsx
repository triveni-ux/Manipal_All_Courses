/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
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
const BcaArkaJainPage = lazy(() => import('./pages/BcaArkaJainPage').then(m => ({ default: m.BcaArkaJainPage })));
const BcaGlaPage = lazy(() => import('./pages/BcaGlaPage').then(m => ({ default: m.BcaGlaPage })));
const BcaLpuPage = lazy(() => import('./pages/BcaLpuPage').then(m => ({ default: m.BcaLpuPage })));
const BcaAmityPage = lazy(() => import('./pages/BcaAmityPage').then(m => ({ default: m.BcaAmityPage })));
const BbaSmuPage = lazy(() => import('./pages/BbaSmuPage').then(m => ({ default: m.BbaSmuPage })));
const BbaMujPage = lazy(() => import('./pages/BbaMujPage').then(m => ({ default: m.BbaMujPage })));
const Bca = lazy(() => import('./pages/Bca').then(m => ({ default: m.Bca })));
const BbaHubPage = lazy(() => import('./pages/BbaHubPage').then(m => ({ default: m.BbaHubPage })));
const BbmHubPage = lazy(() => import('./pages/BbmHubPage').then(m => ({ default: m.BbmHubPage })));

function PageLoader() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center p-8">
      <div className="flex flex-col items-center gap-3">
        <div className="w-10 h-10 border-3 border-[#0F766E] border-t-transparent rounded-full animate-spin"></div>
        <span className="text-xs font-semibold text-gray-500 tracking-wide uppercase">Loading Page...</span>
      </div>
    </div>
  );
}

function NavigateToOnlineMba() {
  const location = useLocation();
  const newPath = location.pathname.replace(/^\/mba/, '/online-mba');
  return <Navigate to={newPath.endsWith('/') ? newPath : `${newPath}/`} replace />;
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
              <Route path="university/:code/" element={<University />} />
              <Route path="faqs" element={<FAQs />} />
              <Route path="contact" element={<Contact />} />
              <Route path="refund-policy" element={<RefundPolicy />} />
              <Route path="disclaimer" element={<Disclaimer />} />
              <Route path="terms-conditions" element={<TermsConditions />} />
              <Route path="privacy-policy" element={<PrivacyPolicy />} />
              <Route path="about" element={<About />} />
              <Route path="online-mba/marketing-management" element={<MbaMarketingManagement />} />
              <Route path="online-mba/marketing-management/" element={<MbaMarketingManagement />} />
              <Route path="online-mba/marketing" element={<MbaMarketingManagement />} />
              <Route path="online-mba/marketing/" element={<MbaMarketingManagement />} />
              <Route path="mba/marketing-management" element={<Navigate to="/online-mba/marketing-management/" replace />} />
              <Route path="mba/marketing-management/" element={<Navigate to="/online-mba/marketing-management/" replace />} />
              <Route path="mba/marketing" element={<Navigate to="/online-mba/marketing-management/" replace />} />
              <Route path="mba/marketing/" element={<Navigate to="/online-mba/marketing-management/" replace />} />

              <Route path="online-mba/digital-marketing" element={<MbaDigitalMarketing />} />
              <Route path="online-mba/digital-marketing/" element={<MbaDigitalMarketing />} />
              <Route path="mba/digital-marketing" element={<Navigate to="/online-mba/digital-marketing/" replace />} />
              <Route path="mba/digital-marketing/" element={<Navigate to="/online-mba/digital-marketing/" replace />} />

              <Route path="online-mba/finance" element={<MbaFinance />} />
              <Route path="online-mba/finance/" element={<MbaFinance />} />
              <Route path="mba/finance" element={<Navigate to="/online-mba/finance/" replace />} />
              <Route path="mba/finance/" element={<Navigate to="/online-mba/finance/" replace />} />

              <Route path="online-mba/healthcare-management" element={<MbaHealthcareManagement />} />
              <Route path="online-mba/healthcare-management/" element={<MbaHealthcareManagement />} />
              <Route path="mba/healthcare-management" element={<Navigate to="/online-mba/healthcare-management/" replace />} />
              <Route path="mba/healthcare-management/" element={<Navigate to="/online-mba/healthcare-management/" replace />} />

              <Route path="online-mba/operations" element={<MbaOperations />} />
              <Route path="online-mba/operations/" element={<MbaOperations />} />
              <Route path="online-mba/operations-management" element={<MbaOperations />} />
              <Route path="online-mba/operations-management/" element={<MbaOperations />} />
              <Route path="mba/operations" element={<Navigate to="/online-mba/operations/" replace />} />
              <Route path="mba/operations/" element={<Navigate to="/online-mba/operations/" replace />} />
              <Route path="mba/operations-management" element={<Navigate to="/online-mba/operations/" replace />} />
              <Route path="mba/operations-management/" element={<Navigate to="/online-mba/operations/" replace />} />

              <Route path="online-mba/data-science" element={<MbaDataScience />} />
              <Route path="online-mba/data-science/" element={<MbaDataScience />} />
              <Route path="online-mba/data-science-analytics" element={<MbaDataScience />} />
              <Route path="online-mba/data-science-analytics/" element={<MbaDataScience />} />
              <Route path="online-mba/business-analytics" element={<MbaDataScience />} />
              <Route path="online-mba/business-analytics/" element={<MbaDataScience />} />
              <Route path="mba/data-science" element={<Navigate to="/online-mba/data-science/" replace />} />
              <Route path="mba/data-science/" element={<Navigate to="/online-mba/data-science/" replace />} />
              <Route path="mba/data-science-analytics" element={<Navigate to="/online-mba/data-science/" replace />} />
              <Route path="mba/data-science-analytics/" element={<Navigate to="/online-mba/data-science/" replace />} />
              <Route path="mba/business-analytics" element={<Navigate to="/online-mba/data-science/" replace />} />
              <Route path="mba/business-analytics/" element={<Navigate to="/online-mba/data-science/" replace />} />

              <Route path="online-mba/international-business" element={<MbaInternationalBusiness />} />
              <Route path="online-mba/international-business/" element={<MbaInternationalBusiness />} />
              <Route path="mba/international-business" element={<Navigate to="/online-mba/international-business/" replace />} />
              <Route path="mba/international-business/" element={<Navigate to="/online-mba/international-business/" replace />} />

              <Route path="online-mba/information-systems" element={<MbaInformationSystems />} />
              <Route path="online-mba/information-systems/" element={<MbaInformationSystems />} />
              <Route path="online-mba/information-systems-management" element={<MbaInformationSystems />} />
              <Route path="online-mba/information-systems-management/" element={<MbaInformationSystems />} />
              <Route path="mba/information-systems" element={<Navigate to="/online-mba/information-systems/" replace />} />
              <Route path="mba/information-systems/" element={<Navigate to="/online-mba/information-systems/" replace />} />
              <Route path="mba/information-systems-management" element={<Navigate to="/online-mba/information-systems/" replace />} />
              <Route path="mba/information-systems-management/" element={<Navigate to="/online-mba/information-systems/" replace />} />

              <Route path="online-mba/bfsi" element={<MbaBfsi />} />
              <Route path="online-mba/bfsi/" element={<MbaBfsi />} />
              <Route path="mba/bfsi" element={<Navigate to="/online-mba/bfsi/" replace />} />
              <Route path="mba/bfsi/" element={<Navigate to="/online-mba/bfsi/" replace />} />

              <Route path="online-mba/it-fintech" element={<MbaItFintech />} />
              <Route path="online-mba/it-fintech/" element={<MbaItFintech />} />
              <Route path="mba/it-fintech" element={<Navigate to="/online-mba/it-fintech/" replace />} />
              <Route path="mba/it-fintech/" element={<Navigate to="/online-mba/it-fintech/" replace />} />

              <Route path="online-mba/operations-supply-chain" element={<MbaOperationsSupplyChain />} />
              <Route path="online-mba/operations-supply-chain/" element={<MbaOperationsSupplyChain />} />
              <Route path="mba/operations-supply-chain" element={<Navigate to="/online-mba/operations-supply-chain/" replace />} />
              <Route path="mba/operations-supply-chain/" element={<Navigate to="/online-mba/operations-supply-chain/" replace />} />

              <Route path="online-mba/retail-management" element={<MbaRetailManagement />} />
              <Route path="online-mba/retail-management/" element={<MbaRetailManagement />} />
              <Route path="mba/retail-management" element={<Navigate to="/online-mba/retail-management/" replace />} />
              <Route path="mba/retail-management/" element={<Navigate to="/online-mba/retail-management/" replace />} />

              <Route path="online-mba/human-resource" element={<MbaHumanResource />} />
              <Route path="online-mba/human-resource/" element={<MbaHumanResource />} />
              <Route path="online-mba/human-resource-management" element={<MbaHumanResource />} />
              <Route path="online-mba/human-resource-management/" element={<MbaHumanResource />} />
              <Route path="online-mba/hr" element={<MbaHumanResource />} />
              <Route path="online-mba/hr/" element={<MbaHumanResource />} />
              <Route path="mba/human-resource" element={<Navigate to="/online-mba/human-resource/" replace />} />
              <Route path="mba/human-resource/" element={<Navigate to="/online-mba/human-resource/" replace />} />
              <Route path="mba/human-resource-management" element={<Navigate to="/online-mba/human-resource/" replace />} />
              <Route path="mba/human-resource-management/" element={<Navigate to="/online-mba/human-resource/" replace />} />
              <Route path="mba/hr" element={<Navigate to="/online-mba/human-resource/" replace />} />
              <Route path="mba/hr/" element={<Navigate to="/online-mba/human-resource/" replace />} />

              <Route path="online-mba/gla-university-online-mba" element={<MbaGlaPage />} />
              <Route path="online-mba/gla-university-online-mba/" element={<MbaGlaPage />} />
              <Route path="online-mba/gla-online-mba" element={<MbaGlaPage />} />
              <Route path="online-mba/gla-online-mba/" element={<MbaGlaPage />} />
              <Route path="mba/gla-university-online-mba" element={<Navigate to="/online-mba/gla-university-online-mba/" replace />} />
              <Route path="mba/gla-university-online-mba/" element={<Navigate to="/online-mba/gla-university-online-mba/" replace />} />
              <Route path="mba/gla-online-mba" element={<Navigate to="/online-mba/gla-university-online-mba/" replace />} />
              <Route path="mba/gla-online-mba/" element={<Navigate to="/online-mba/gla-university-online-mba/" replace />} />

              <Route path="online-mba/manipal-university-jaipur-online-mba" element={<MbaManipalJaipurPage />} />
              <Route path="online-mba/manipal-university-jaipur-online-mba/" element={<MbaManipalJaipurPage />} />
              <Route path="online-mba/manipal-jaipur-online-mba" element={<MbaManipalJaipurPage />} />
              <Route path="online-mba/manipal-jaipur-online-mba/" element={<MbaManipalJaipurPage />} />
              <Route path="mba/manipal-university-jaipur-online-mba" element={<Navigate to="/online-mba/manipal-university-jaipur-online-mba/" replace />} />
              <Route path="mba/manipal-university-jaipur-online-mba/" element={<Navigate to="/online-mba/manipal-university-jaipur-online-mba/" replace />} />
              <Route path="mba/manipal-jaipur-online-mba" element={<Navigate to="/online-mba/manipal-university-jaipur-online-mba/" replace />} />
              <Route path="mba/manipal-jaipur-online-mba/" element={<Navigate to="/online-mba/manipal-university-jaipur-online-mba/" replace />} />

              <Route path="online-mba/sikkim-manipal-university-online-mba" element={<MbaSmuPage />} />
              <Route path="online-mba/sikkim-manipal-university-online-mba/" element={<MbaSmuPage />} />
              <Route path="online-mba/sikkim-manipal-online-mba" element={<MbaSmuPage />} />
              <Route path="online-mba/sikkim-manipal-online-mba/" element={<MbaSmuPage />} />
              <Route path="online-mba/smu-online-mba" element={<MbaSmuPage />} />
              <Route path="online-mba/smu-online-mba/" element={<MbaSmuPage />} />
              <Route path="mba/sikkim-manipal-university-online-mba" element={<Navigate to="/online-mba/sikkim-manipal-university-online-mba/" replace />} />
              <Route path="mba/sikkim-manipal-university-online-mba/" element={<Navigate to="/online-mba/sikkim-manipal-university-online-mba/" replace />} />
              <Route path="mba/sikkim-manipal-online-mba" element={<Navigate to="/online-mba/sikkim-manipal-university-online-mba/" replace />} />
              <Route path="mba/sikkim-manipal-online-mba/" element={<Navigate to="/online-mba/sikkim-manipal-university-online-mba/" replace />} />
              <Route path="mba/smu-online-mba" element={<Navigate to="/online-mba/sikkim-manipal-university-online-mba/" replace />} />
              <Route path="mba/smu-online-mba/" element={<Navigate to="/online-mba/sikkim-manipal-university-online-mba/" replace />} />

              <Route path="online-mba/arka-jain-university-online-mba" element={<MbaArkaJainPage />} />
              <Route path="online-mba/arka-jain-university-online-mba/" element={<MbaArkaJainPage />} />
              <Route path="online-mba/arka-jain-online-mba" element={<MbaArkaJainPage />} />
              <Route path="online-mba/arka-jain-online-mba/" element={<MbaArkaJainPage />} />
              <Route path="mba/arka-jain-university-online-mba" element={<Navigate to="/online-mba/arka-jain-university-online-mba/" replace />} />
              <Route path="mba/arka-jain-university-online-mba/" element={<Navigate to="/online-mba/arka-jain-university-online-mba/" replace />} />
              <Route path="mba/arka-jain-online-mba" element={<Navigate to="/online-mba/arka-jain-university-online-mba/" replace />} />
              <Route path="mba/arka-jain-online-mba/" element={<Navigate to="/online-mba/arka-jain-university-online-mba/" replace />} />

              <Route path="online-mba/lpu-online-mba" element={<MbaLpuPage />} />
              <Route path="online-mba/lpu-online-mba/" element={<MbaLpuPage />} />
              <Route path="online-mba/lovely-professional-university-online-mba" element={<MbaLpuPage />} />
              <Route path="online-mba/lovely-professional-university-online-mba/" element={<MbaLpuPage />} />
              <Route path="mba/lpu-online-mba" element={<Navigate to="/online-mba/lpu-online-mba/" replace />} />
              <Route path="mba/lpu-online-mba/" element={<Navigate to="/online-mba/lpu-online-mba/" replace />} />
              <Route path="mba/lovely-professional-university-online-mba" element={<Navigate to="/online-mba/lpu-online-mba/" replace />} />
              <Route path="mba/lovely-professional-university-online-mba/" element={<Navigate to="/online-mba/lpu-online-mba/" replace />} />

              <Route path="online-mba/amity-university-online-mba" element={<MbaAmityPage />} />
              <Route path="online-mba/amity-university-online-mba/" element={<MbaAmityPage />} />
              <Route path="online-mba/amity-online-mba" element={<MbaAmityPage />} />
              <Route path="mba/amity-university-online-mba" element={<Navigate to="/online-mba/amity-university-online-mba/" replace />} />
              <Route path="mba/amity-university-online-mba/" element={<Navigate to="/online-mba/amity-university-online-mba/" replace />} />
              <Route path="mba/amity-online-mba" element={<Navigate to="/online-mba/amity-university-online-mba/" replace />} />

              <Route path="mba/:subpath*" element={<NavigateToOnlineMba />} />
              <Route path="mba" element={<Navigate to="/online-mba/" replace />} />
              <Route path="mba/" element={<Navigate to="/online-mba/" replace />} />

              {/* Arka Jain University Online BCA */}
              <Route path="arka-jain-university/online-bachelor-of-computer-applications" element={<BcaArkaJainPage />} />
              <Route path="arka-jain-university/online-bachelor-of-computer-applications/" element={<BcaArkaJainPage />} />

              {/* GLA University Online BCA */}
              <Route path="gla-university-online/online-bachelor-of-computer-applications" element={<BcaGlaPage />} />
              <Route path="gla-university-online/online-bachelor-of-computer-applications/" element={<BcaGlaPage />} />

              {/* LPU Online BCA */}
              <Route path="lpu-online/online-bachelor-of-computer-applications" element={<BcaLpuPage />} />
              <Route path="lpu-online/online-bachelor-of-computer-applications/" element={<BcaLpuPage />} />

              {/* Amity University Online BCA */}
              <Route path="amity-university-online/online-bachelor-of-computer-applications" element={<BcaAmityPage />} />
              <Route path="amity-university-online/online-bachelor-of-computer-applications/" element={<BcaAmityPage />} />

              {/* Online Bachelor of Computer Applications (BCA) Category Hub Page */}
              <Route path="online-bachelor-of-computer-applications" element={<Navigate to="/Online-bca-bachelor-of-computer-application/" replace />} />
              <Route path="online-bachelor-of-computer-applications/" element={<Navigate to="/Online-bca-bachelor-of-computer-application/" replace />} />
              <Route path="Online-bca-bachelor-of-computer-application" element={<Bca />} />
              <Route path="Online-bca-bachelor-of-computer-application/" element={<Bca />} />
              <Route path="online-bca" element={<Bca />} />
              <Route path="online-bca/" element={<Bca />} />
              <Route path="bca" element={<Bca />} />
              <Route path="bca/" element={<Bca />} />

              {/* Online Bachelor of Business Administration (BBA) Category Hub Page */}
              <Route path="online-bachelor-of-business-administration" element={<Navigate to="/Online-bba-bachelor-of-business-administration/" replace />} />
              <Route path="online-bachelor-of-business-administration/" element={<Navigate to="/Online-bba-bachelor-of-business-administration/" replace />} />
              <Route path="Online-bba-bachelor-of-business-administration" element={<BbaHubPage />} />
              <Route path="Online-bba-bachelor-of-business-administration/" element={<BbaHubPage />} />
              <Route path="online-bba" element={<BbaHubPage />} />
              <Route path="online-bba/" element={<BbaHubPage />} />
              <Route path="bba" element={<BbaHubPage />} />
              <Route path="bba/" element={<BbaHubPage />} />

              {/* Bachelor of Business Management (BBM) Category Hub Page */}
              <Route path="Bbm-bachelor-of-business-management" element={<BbmHubPage />} />
              <Route path="Bbm-bachelor-of-business-management/" element={<BbmHubPage />} />
              <Route path="Online-Bbm-bachelor-of-business-management" element={<BbmHubPage />} />
              <Route path="Online-Bbm-bachelor-of-business-management/" element={<BbmHubPage />} />
              <Route path="bachelor-of-business-management" element={<Navigate to="/Online-Bbm-bachelor-of-business-management/" replace />} />
              <Route path="bachelor-of-business-management/" element={<Navigate to="/Online-Bbm-bachelor-of-business-management/" replace />} />
              <Route path="bbm" element={<BbmHubPage />} />
              <Route path="bbm/" element={<BbmHubPage />} />

              {/* Sikkim Manipal University Online BBA */}
              <Route path="sikkim-manipal-university/online-bachelor-of-business-administration" element={<BbaSmuPage />} />
              <Route path="sikkim-manipal-university/online-bachelor-of-business-administration/" element={<BbaSmuPage />} />
              <Route path="online-bba/sikkim-manipal-university" element={<Navigate to="/sikkim-manipal-university/online-bachelor-of-business-administration/" replace />} />
              <Route path="online-bba/sikkim-manipal-university/" element={<Navigate to="/sikkim-manipal-university/online-bachelor-of-business-administration/" replace />} />
              <Route path="online-bba/smu" element={<Navigate to="/sikkim-manipal-university/online-bachelor-of-business-administration/" replace />} />
              <Route path="online-bba/smu/" element={<Navigate to="/sikkim-manipal-university/online-bachelor-of-business-administration/" replace />} />
              <Route path="bba/sikkim-manipal-university" element={<Navigate to="/sikkim-manipal-university/online-bachelor-of-business-administration/" replace />} />
              <Route path="bba/sikkim-manipal-university/" element={<Navigate to="/sikkim-manipal-university/online-bachelor-of-business-administration/" replace />} />
              <Route path="bba/smu" element={<Navigate to="/sikkim-manipal-university/online-bachelor-of-business-administration/" replace />} />
              <Route path="bba/smu/" element={<Navigate to="/sikkim-manipal-university/online-bachelor-of-business-administration/" replace />} />

              {/* Manipal University Jaipur Online BBA */}
              <Route path="manipal-university-jaipur/online-bachelor-of-business-administration" element={<BbaMujPage />} />
              <Route path="manipal-university-jaipur/online-bachelor-of-business-administration/" element={<BbaMujPage />} />
              <Route path="online-bba/manipal-university-jaipur" element={<Navigate to="/manipal-university-jaipur/online-bachelor-of-business-administration/" replace />} />
              <Route path="online-bba/manipal-university-jaipur/" element={<Navigate to="/manipal-university-jaipur/online-bachelor-of-business-administration/" replace />} />
              <Route path="online-bba/muj" element={<Navigate to="/manipal-university-jaipur/online-bachelor-of-business-administration/" replace />} />
              <Route path="online-bba/muj/" element={<Navigate to="/manipal-university-jaipur/online-bachelor-of-business-administration/" replace />} />
              <Route path="bba/manipal-university-jaipur" element={<Navigate to="/manipal-university-jaipur/online-bachelor-of-business-administration/" replace />} />
              <Route path="bba/manipal-university-jaipur/" element={<Navigate to="/manipal-university-jaipur/online-bachelor-of-business-administration/" replace />} />
              <Route path="bba/muj" element={<Navigate to="/manipal-university-jaipur/online-bachelor-of-business-administration/" replace />} />
              <Route path="bba/muj/" element={<Navigate to="/manipal-university-jaipur/online-bachelor-of-business-administration/" replace />} />
              <Route path="management/online-bba-muj" element={<Navigate to="/manipal-university-jaipur/online-bachelor-of-business-administration/" replace />} />
              <Route path="management/online-bba-muj/" element={<Navigate to="/manipal-university-jaipur/online-bachelor-of-business-administration/" replace />} />
              <Route path="manipal-university-jaipur/online-mba" element={<Navigate to="/online-mba/manipal-university-jaipur-online-mba/" replace />} />
              <Route path="manipal-university-jaipur/online-mba/" element={<Navigate to="/online-mba/manipal-university-jaipur-online-mba/" replace />} />
              <Route path="manipal-university-jaipur/online-mca" element={<Navigate to="/online-mca/manipal-university-jaipur/" replace />} />
              <Route path="manipal-university-jaipur/online-mca/" element={<Navigate to="/online-mca/manipal-university-jaipur/" replace />} />
              <Route path="sikkim-manipal-university/online-mba" element={<Navigate to="/online-mba/sikkim-manipal-university-online-mba/" replace />} />
              <Route path="sikkim-manipal-university/online-mba/" element={<Navigate to="/online-mba/sikkim-manipal-university-online-mba/" replace />} />
              <Route path="sikkim-manipal-university/online-mca" element={<Navigate to="/online-mca/sikkim-manipal-university/" replace />} />
              <Route path="sikkim-manipal-university/online-mca/" element={<Navigate to="/online-mca/sikkim-manipal-university/" replace />} />

              {/* Online MCA Hub */}
              <Route path="online-mca" element={<Mca />} />
              <Route path="online-mca/" element={<Mca />} />
              <Route path="mca" element={<Navigate to="/online-mca/" replace />} />
              <Route path="mca/" element={<Navigate to="/online-mca/" replace />} />

              {/* MCA Cloud Computing */}
              <Route path="online-mca/cloud-computing" element={<McaCloudComputing />} />
              <Route path="online-mca/cloud-computing/" element={<McaCloudComputing />} />
              <Route path="mca/cloud-computing" element={<Navigate to="/online-mca/cloud-computing/" replace />} />
              <Route path="mca/cloud-computing/" element={<Navigate to="/online-mca/cloud-computing/" replace />} />

              {/* MCA Cybersecurity */}
              <Route path="online-mca/cybersecurity" element={<McaCybersecurity />} />
              <Route path="online-mca/cybersecurity/" element={<McaCybersecurity />} />
              <Route path="online-mca/cyber-security" element={<McaCybersecurity />} />
              <Route path="online-mca/cyber-security/" element={<McaCybersecurity />} />
              <Route path="mca/cybersecurity" element={<Navigate to="/online-mca/cybersecurity/" replace />} />
              <Route path="mca/cybersecurity/" element={<Navigate to="/online-mca/cybersecurity/" replace />} />
              <Route path="mca/cyber-security" element={<Navigate to="/online-mca/cybersecurity/" replace />} />
              <Route path="mca/cyber-security/" element={<Navigate to="/online-mca/cybersecurity/" replace />} />

              {/* MCA Artificial Intelligence & Machine Learning */}
              <Route path="online-mca/artificial-intelligence-machine-learning" element={<McaArtificialIntelligenceMachineLearning />} />
              <Route path="online-mca/artificial-intelligence-machine-learning/" element={<McaArtificialIntelligenceMachineLearning />} />
              <Route path="online-mca/ai-ml" element={<McaArtificialIntelligenceMachineLearning />} />
              <Route path="online-mca/ai-ml/" element={<McaArtificialIntelligenceMachineLearning />} />
              <Route path="mca/artificial-intelligence-machine-learning" element={<Navigate to="/online-mca/artificial-intelligence-machine-learning/" replace />} />
              <Route path="mca/artificial-intelligence-machine-learning/" element={<Navigate to="/online-mca/artificial-intelligence-machine-learning/" replace />} />
              <Route path="mca/ai-ml" element={<Navigate to="/online-mca/artificial-intelligence-machine-learning/" replace />} />
              <Route path="mca/ai-ml/" element={<Navigate to="/online-mca/artificial-intelligence-machine-learning/" replace />} />

              {/* MCA Data Science */}
              <Route path="online-mca/data-science" element={<McaDataScience />} />
              <Route path="online-mca/data-science/" element={<McaDataScience />} />
              <Route path="mca/data-science" element={<Navigate to="/online-mca/data-science/" replace />} />
              <Route path="mca/data-science/" element={<Navigate to="/online-mca/data-science/" replace />} />

              {/* Sikkim Manipal University Online MCA */}
              <Route path="online-mca/sikkim-manipal-university" element={<McaSmu />} />
              <Route path="online-mca/sikkim-manipal-university/" element={<McaSmu />} />
              <Route path="online-mca/smu" element={<McaSmu />} />
              <Route path="online-mca/smu/" element={<McaSmu />} />
              <Route path="mca/sikkim-manipal-university" element={<Navigate to="/online-mca/sikkim-manipal-university/" replace />} />
              <Route path="mca/sikkim-manipal-university/" element={<Navigate to="/online-mca/sikkim-manipal-university/" replace />} />
              <Route path="mca/smu" element={<Navigate to="/online-mca/sikkim-manipal-university/" replace />} />
              <Route path="mca/smu/" element={<Navigate to="/online-mca/sikkim-manipal-university/" replace />} />

              {/* Manipal Jaipur vs Sikkim Manipal MCA Comparison */}
              <Route path="online-mca/manipal-jaipur-sikkim-manipal" element={<McaManipalJaipurSikkimManipal />} />
              <Route path="online-mca/manipal-jaipur-sikkim-manipal/" element={<McaManipalJaipurSikkimManipal />} />
              <Route path="mca/manipal-jaipur-sikkim-manipal" element={<Navigate to="/online-mca/manipal-jaipur-sikkim-manipal/" replace />} />
              <Route path="mca/manipal-jaipur-sikkim-manipal/" element={<Navigate to="/online-mca/manipal-jaipur-sikkim-manipal/" replace />} />

              {/* Manipal University Jaipur Online MCA */}
              <Route path="online-mca/manipal-university-jaipur" element={<McaMuj />} />
              <Route path="online-mca/manipal-university-jaipur/" element={<McaMuj />} />
              <Route path="online-mca/muj" element={<McaMuj />} />
              <Route path="online-mca/muj/" element={<McaMuj />} />
              <Route path="mca/manipal-university-jaipur" element={<Navigate to="/online-mca/manipal-university-jaipur/" replace />} />
              <Route path="mca/manipal-university-jaipur/" element={<Navigate to="/online-mca/manipal-university-jaipur/" replace />} />
              <Route path="mca/muj" element={<Navigate to="/online-mca/manipal-university-jaipur/" replace />} />
              <Route path="mca/muj/" element={<Navigate to="/online-mca/manipal-university-jaipur/" replace />} />
              <Route path=":category/:slug" element={<CourseDetail />} />
            </Route>
          </Routes>
        </Suspense>
      </Router>
    </ModalProvider>
  );
}
