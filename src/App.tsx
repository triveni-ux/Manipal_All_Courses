/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ModalProvider } from './context/ModalContext';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Courses } from './pages/Courses';
import { CourseDetail } from './pages/CourseDetail';
import { University } from './pages/University';
import { FAQs } from './pages/FAQs';
import { Contact } from './pages/Contact';
import { RefundPolicy } from './pages/RefundPolicy';
import { Disclaimer } from './pages/Disclaimer';
import { TermsConditions } from './pages/TermsConditions';
import { PrivacyPolicy } from './pages/PrivacyPolicy';
import { About } from './pages/About';
import { MbaMarketingManagement } from './pages/MbaMarketingManagement';
import { MbaDigitalMarketing } from './pages/MbaDigitalMarketing';
import { MbaFinance } from './pages/MbaFinance';
import { MbaHealthcareManagement } from './pages/MbaHealthcareManagement';
import { MbaOperations } from './pages/MbaOperations';
import { MbaDataScience } from './pages/MbaDataScience';
import { captureUTMParams } from './utils/utm';

export default function App() {
  useEffect(() => {
    captureUTMParams();
  }, []);

  return (
    <ModalProvider>
      <Router>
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
            <Route path=":category/:slug" element={<CourseDetail />} />
          </Route>
        </Routes>
      </Router>
    </ModalProvider>
  );
}
