import React, { use } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { usePageTracker } from './tracking/pageTracker';
import { HelmetProvider } from 'react-helmet-async';
import { ThemeProvider } from './context/ThemeContext';
import { HeaderNew, Footer, Chatbot, CookieConsent } from './components';
import useVisitorTracking from './hooks/useVisitorTracking';
import useScrollRestoration from './hooks/useScrollRestoration';
import {
  HomePage,
  ServicesPage,
  IndustriesPage,
  ByIndustryPage,
  ByDomainPage,
  AboutPage,
  CareersPage,
  ContactPage,
  FAQPage,
  PrivacyPage,
  TermsPage,
  DisclaimerPage,
  ConsultingServicesPage,
  ITServicesPage,
  PartnersPage,
  ClientsPage,
  CloudSolutionsPage,
  DataAnalyticsPage,
  DevOpsPage,
  SecurityPage,
  AIMLPage,
  BlockchainPage,
  WorkCulturePage,
  JobsAtGagellanPage,
  FlexibleWorkPage,
  ManagementPage,
  OurValuesPage,
  OurVisionPage,
  TechTeamPage,
  EducationSolutionsPage,
  ProductsPage,
  SearchResultsPage,
  CaseStudiesPage,
  GenerativeAIPage,
  CloudAITransformationPage,
  DataManagementPage,
  SecurityCompliancePage,
  AnalyticsEnginePage,
  AIMLPlatformPage,
} from './pages';

// Innovative Solutions Detail Pages
import CloudComputingSolutionsPage from './pages/CloudComputingSolutionsPage';
import CloudSolutionsDetailPage from './pages/CloudSolutionsDetailPage';
import DataManagementDetailPage from './pages/DataManagementDetailPage';
import AIMLDetailPage from './pages/AIMLDetailPage';
import BlockchainDetailPage from './pages/BlockchainDetailPage';
import CybersecurityDetailPage from './pages/CybersecurityDetailPage';
import InfrastructureDetailPage from './pages/InfrastructureDetailPage';
import ERPDetailPage from './pages/ERPDetailPage';
import BIDetailPage from './pages/BIDetailPage';

// Product Detail Pages
import AISmartGateDetailPage from './pages/Products/AISmartGateDetailPage';
import BikaneliteWMSDetailPage from './pages/Products/BikaneliteWMSDetailPage';
import MedicalMatchDetailPage from './pages/Products/MedicalMatchDetailPage';

// Consulting Services Detail Pages
import CRMPage from './pages/ConsultingServices/CRMPage';
import CapitalMarketPage from './pages/ConsultingServices/CapitalMarketPage';
import DigitalMarketingPage from './pages/ConsultingServices/DigitalMarketingPage';
import ECommercePage from './pages/ConsultingServices/ECommercePage';
import ITServicesConsultingPage from './pages/ConsultingServices/ITServicesPage';
import FinanceManagementPage from './pages/ConsultingServices/FinanceManagementPage';
import ProjectManagementPage from './pages/ConsultingServices/ProjectManagementPage';
import RiskManagementPage from './pages/ConsultingServices/RiskManagementPage';
import SupplyChainManagementPage from './pages/ConsultingServices/SupplyChainManagementPage';
import TreasuryManagementPage from './pages/ConsultingServices/TreasuryManagementPage';

// IT Services Detail Pages
import ArtificialIntelligencePage from './pages/ITServices/ArtificialIntelligencePage';
import BusinessIntelligencePage from './pages/ITServices/BusinessIntelligencePage';
import BlockchainSolutionsPage from './pages/ITServices/BlockchainPage';
import CloudPage from './pages/ITServices/CloudPage';
import ERPPage from './pages/ITServices/ERPPage';
import ReportingPage from './pages/ITServices/ReportingPage';
import CRMPageIT from './pages/ITServices/CRMPage';

// Industry Detail Pages
import AutomotiveIndustryPage from './pages/Industries/AutomotiveIndustryPage';
import BankingIndustryPage from './pages/Industries/BankingIndustryPage';
import EducationIndustryPage from './pages/Industries/EducationIndustryPage';
import HealthLifeIndustryPage from './pages/Industries/HealthLifeIndustryPage';
import ManufacturingIndustryPage from './pages/Industries/ManufacturingIndustryPage';
import OilGasIndustryPage from './pages/Industries/OilGasIndustryPage';

// Domain Detail Pages
import CRMDomainPage from './pages/Domains/CRMDomainPage';
import CapitalMarketDomainPage from './pages/Domains/CapitalMarketPage';
import DigitalMarketingDomainPage from './pages/Domains/DigitalMarketingPage';
import ECommerceDomainPage from './pages/Domains/ECommercePage';
import FinanceManagementDomainPage from './pages/Domains/FinanceManagementPage';
import ITConsultingDomainPage from './pages/Domains/ITConsultingPage';
import ProjectManagementDomainPage from './pages/Domains/ProjectManagementPage';
import RiskManagementDomainPage from './pages/Domains/RiskManagementPage';
import SupplyChainManagementDomainPage from './pages/Domains/SupplyChainManagementPage';
import TreasuryManagementDomainPage from './pages/Domains/TreasuryManagementPage';

// Case Studies Detail Pages
import CapitalMarketCasePage from './pages/CaseStudies/CapitalMarketPage';
import DigitalMarketingCasePage from './pages/CaseStudies/DigitalMarketingPage';
import RegulatoryReportingCasePage from './pages/CaseStudies/RegulatoryReportingPage';

// App Content Component - Uses hooks that require Router context
const AppContent = () => {
  // Initialize page tracking
  usePageTracker((page) => {
    console.log('Visited:', page);
  }); 
  // Initialize visitor tracking
  useVisitorTracking();
  
  // Initialize scroll restoration
  useScrollRestoration();

  return (
    <>
      <div className="flex flex-col min-h-screen bg-white dark:bg-dark-900 text-dark-900 dark:text-white transition-colors duration-300">
        <HeaderNew />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/search" element={<SearchResultsPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/case-studies" element={<CaseStudiesPage />} />
            <Route path="/cloud-solutions" element={<CloudSolutionsPage />} />
            <Route path="/cloud-computing-solutions" element={<CloudComputingSolutionsPage />} />
            <Route path="/data-analytics" element={<DataAnalyticsPage />} />
            <Route path="/devops" element={<DevOpsPage />} />
            <Route path="/generative-ai" element={<GenerativeAIPage />} />
            <Route path="/cloud-ai-transformation" element={<CloudAITransformationPage />} />
            <Route path="/data-management" element={<DataManagementPage />} />
            <Route path="/security-compliance" element={<SecurityCompliancePage />} />
            <Route path="/analytics-engine" element={<AnalyticsEnginePage />} />
            <Route path="/ai-ml-platform" element={<AIMLPlatformPage />} />
            <Route path="/cybersecurity" element={<SecurityPage />} />
            <Route path="/security" element={<SecurityPage />} />
            <Route path="/ai-machine-learning" element={<AIMLPage />} />
            <Route path="/blockchain" element={<BlockchainPage />} />
            <Route path="/industries" element={<IndustriesPage />} />
            {/* Case Studies Detail Routes */}
            <Route path="/case-studies/capital-market" element={<CapitalMarketCasePage />} />
            <Route path="/case-studies/digital-marketing" element={<DigitalMarketingCasePage />} />
            <Route path="/case-studies/regulatory-reporting" element={<RegulatoryReportingCasePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/about/management" element={<ManagementPage />} />
            <Route path="/about/tech-team" element={<TechTeamPage />} />
            <Route path="/about/our-values" element={<OurValuesPage />} />
            <Route path="/about/our-vision" element={<OurVisionPage />} />
            <Route path="/consulting-services" element={<ConsultingServicesPage />} />
            {/* Consulting Services By Industry and By Domain */}
            <Route path="/consulting/by-industry" element={<ByIndustryPage />} />
            <Route path="/consulting/by-domain" element={<ByDomainPage />} />
            {/* Consulting Services Detail Routes */}
            <Route path="/consultingservices/crm" element={<CRMPage />} />
            <Route path="/consultingservices/capitalmarket" element={<CapitalMarketPage />} />
            <Route path="/consultingservices/digitalmarketing" element={<DigitalMarketingPage />} />
            <Route path="/consultingservices/ecommerce" element={<ECommercePage />} />
            <Route path="/consultingservices/itservices" element={<ITServicesConsultingPage />} />
            <Route path="/consultingservices/financemanagement" element={<FinanceManagementPage />} />
            <Route path="/consultingservices/projectmanagement" element={<ProjectManagementPage />} />
            <Route path="/consultingservices/riskmanagement" element={<RiskManagementPage />} />
            <Route path="/consultingservices/supplychainmanagement" element={<SupplyChainManagementPage />} />
            <Route path="/consultingservices/treasurymanagement" element={<TreasuryManagementPage />} />
            {/* Industry routes redirect to consulting services */}
            <Route path="/consulting-services/by-industry" element={<ByIndustryPage />} />
            <Route path="/industries/automotive" element={<AutomotiveIndustryPage />} />
            <Route path="/industries/banking" element={<BankingIndustryPage />} />
            <Route path="/industries/education" element={<EducationIndustryPage />} />
            <Route path="/industries/energy" element={<OilGasIndustryPage />} />
            <Route path="/industries/health-life" element={<HealthLifeIndustryPage />} />
            <Route path="/industries/manufacturing" element={<ManufacturingIndustryPage />} />
            <Route path="/industries/metals" element={<ConsultingServicesPage />} />
            {/* Domain routes */}
            <Route path="/consulting-services/by-domain" element={<ByDomainPage />} />
            <Route path="/domains/bpo-services" element={<ConsultingServicesPage />} />
            <Route path="/domains/change-management" element={<ConsultingServicesPage />} />
            <Route path="/domains/capital-market" element={<CapitalMarketDomainPage />} />
            <Route path="/domains/crm" element={<CRMDomainPage />} />
            <Route path="/domains/digital-marketing" element={<DigitalMarketingDomainPage />} />
            <Route path="/domains/ecommerce" element={<ECommerceDomainPage />} />
            <Route path="/domains/finance-management" element={<FinanceManagementDomainPage />} />
            <Route path="/domains/financial-management" element={<FinanceManagementDomainPage />} />
            <Route path="/domains/hrm" element={<ConsultingServicesPage />} />
            <Route path="/domains/it-services" element={<ITConsultingDomainPage />} />
            <Route path="/domains/project-management" element={<ProjectManagementDomainPage />} />
            <Route path="/domains/risk-management" element={<RiskManagementDomainPage />} />
            <Route path="/domains/supply-chain" element={<SupplyChainManagementDomainPage />} />
            <Route path="/domains/treasury-management" element={<TreasuryManagementDomainPage />} />
            <Route path="/it-services" element={<ITServicesPage />} />
            {/* IT Services Detail Routes */}
            <Route path="/itservices/artificialintelligence" element={<ArtificialIntelligencePage />} />
            <Route path="/itservices/businessintelligence" element={<BusinessIntelligencePage />} />
            <Route path="/itservices/blockchain" element={<BlockchainSolutionsPage />} />
            <Route path="/itservices/cloud" element={<CloudPage />} />
            <Route path="/itservices/crm" element={<CRMPageIT />} />
            <Route path="/itservices/erp" element={<ERPPage />} />
            <Route path="/itservices/reporting" element={<ReportingPage />} />
            {/* Legacy IT Services routes */}
            <Route path="/education-solutions" element={<EducationSolutionsPage />} />
            <Route path="/ai-ml" element={<AIMLPage />} />
            <Route path="/partners" element={<PartnersPage />} />
            <Route path="/clients" element={<ClientsPage />} />
            <Route path="/products" element={<ProductsPage />} />
            {/* Our Products Detail Routes */}
            <Route path="/products/ai-smartgate" element={<AISmartGateDetailPage />} />
            <Route path="/products/bikanelite-wms" element={<BikaneliteWMSDetailPage />} />
            <Route path="/products/medical-match" element={<MedicalMatchDetailPage />} />

            {/* Product Solutions Detail Routes */}
            <Route path="/products/cloud-solutions" element={<CloudSolutionsDetailPage />} />
            <Route path="/products/data-management" element={<DataManagementDetailPage />} />
            <Route path="/products/ai-ml" element={<AIMLDetailPage />} />
            <Route path="/products/blockchain" element={<BlockchainDetailPage />} />
            <Route path="/products/cybersecurity" element={<CybersecurityDetailPage />} />
            <Route path="/products/infrastructure" element={<InfrastructureDetailPage />} />
            <Route path="/products/erp" element={<ERPDetailPage />} />
            <Route path="/products/business-intelligence" element={<BIDetailPage />} />
            <Route path="/careers" element={<CareersPage />} />
            <Route path="/careers/work-culture" element={<WorkCulturePage />} />
            <Route path="/careers/jobs-at-gagellan" element={<JobsAtGagellanPage />} />
            <Route path="/jobs" element={<JobsAtGagellanPage />} />
            <Route path="/careers/flexible-work" element={<FlexibleWorkPage />} />
            <Route path="/flexible-work" element={<FlexibleWorkPage />} />
            <Route path="/management" element={<ManagementPage />} />
            <Route path="/values" element={<OurValuesPage />} />
            <Route path="/vision" element={<OurVisionPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/contact/global-presence" element={<ContactPage />} />
            <Route path="/faq" element={<FAQPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/disclaimers" element={<DisclaimerPage />} />
            
            {/* Fallback for undefined routes */}
            <Route
              path="*"
              element={
                <div className="min-h-screen flex items-center justify-center text-center pt-24">
                  <div>
                    <h1 className="text-4xl font-heading font-bold text-dark-900 dark:text-white mb-4">404</h1>
                    <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">Page not found</p>
                    <a href="/" className="btn-primary">Go Back Home</a>
                  </div>
                </div>
              }
            />
          </Routes>
        </main>
        <Footer />
        <Chatbot />
        <CookieConsent />
      </div>
    </>
  );
};

function App() {
  return (
    <HelmetProvider>
      <ThemeProvider>
        <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <AppContent />
        </Router>
      </ThemeProvider>
    </HelmetProvider>
  );
}

export default App;


