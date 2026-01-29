import React, { useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Home, ChevronRight } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import ConsultingBannerBackground from '../components/ConsultingBannerBackground';
import PageBanner from '../components/PageBanner';
import consultingBannerImg from '../assets/headerbanners/consulting no bg.png';
import ByIndustryPageContent from './ByIndustryPage';
import ByDomainPageContent from './ByDomainPage';

const ConsultingServicesPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'industry';

  const handleTabChange = (tab) => {
    setSearchParams({ tab }, { replace: false });
  };

  return (
    <div className="min-h-screen pt-16">
      <Helmet>
        <title>Consulting Services - Gagellan Global Solutions</title>
        <meta name="description" content="Enterprise consulting services including CRM, capital markets, digital marketing, supply chain, and more." />
      </Helmet>

      <PageBanner
        title="Consulting Services"
        subtitle="Strategic consulting and digital transformation solutions to drive business growth, operational excellence, and competitive advantage"
        bannerImage={consultingBannerImg}
      />

      {/* Tab Navigation - Enhanced Design */}
      <section className="bg-gradient-to-b from-gray-50 to-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-6 py-6 justify-center">
            {/* By Industry Tab */}
            <button
              onClick={() => handleTabChange('industry')}
              className={`px-8 py-3 font-semibold text-base rounded-lg transition-all duration-300 ease-in-out ${
                activeTab === 'industry'
                  ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-600/30 scale-105'
                  : 'text-gray-700 hover:bg-gray-100 hover:text-cyan-600'
              }`}
            >
              By Industry
            </button>

            {/* By Domain Tab */}
            <button
              onClick={() => handleTabChange('domain')}
              className={`px-8 py-3 font-semibold text-base rounded-lg transition-all duration-300 ease-in-out ${
                activeTab === 'domain'
                  ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-600/30 scale-105'
                  : 'text-gray-700 hover:bg-gray-100 hover:text-cyan-600'
              }`}
            >
              By Domain
            </button>
          </div>
        </div>
      </section>

      {/* Tab Content */}
      {activeTab === 'industry' && <ByIndustryPageContent hideHeader />}
      {activeTab === 'domain' && <ByDomainPageContent hideHeader />}
    </div>
  );
};

export default ConsultingServicesPage;
