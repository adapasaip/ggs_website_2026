import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ChevronRight } from 'lucide-react';
import ConsultingBannerBackground from '../components/ConsultingBannerBackground';

const DataManagementPage = () => {
  return (
    <div className="min-h-screen bg-white pt-24">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center gap-2 text-sm">
            <Link to="/" className="flex items-center gap-1 text-black hover:text-cyan-600 transition-colors">
              <Home size={16} />
              <span>Home</span>
            </Link>
            <ChevronRight size={16} className="text-gray-400" />
            <span className="text-gray-700 font-medium">Data Management Suite</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-cyan-600 via-cyan-700 to-cyan-800">
        <ConsultingBannerBackground />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 font-heading">
            Data Management Suite
          </h1>
          <p className="text-xl text-cyan-100">Transform your enterprise data into a strategic business asset.</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Overview */}
          <div>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              Our Data Management Suite helps organizations eliminate data silos, improve data quality, and unlock real-time intelligence across the enterprise. We enable seamless data integration, scalable warehousing, and high-performance analytics — empowering teams to make faster, more accurate, and business-driven decisions.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              By modernizing your data foundation, we help you reduce operational inefficiencies, improve reporting accuracy, and support AI-driven innovation at scale.
            </p>
          </div>

          {/* Business Impact */}
          <div className="bg-cyan-50 rounded-2xl p-8 border border-cyan-200">
            <h3 className="text-2xl font-bold text-black mb-6 font-heading">Business Impact</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="text-cyan-600 font-bold mt-1">⦁</span>
                <span className="text-gray-700">Faster access to trusted enterprise data</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-cyan-600 font-bold mt-1">⦁</span>
                <span className="text-gray-700">Real-time operational visibility</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-cyan-600 font-bold mt-1">⦁</span>
                <span className="text-gray-700">Improved data governance and compliance</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-cyan-600 font-bold mt-1">⦁</span>
                <span className="text-gray-700">Better support for AI and analytics initiatives</span>
              </li>
            </ul>
          </div>

          {/* CTA */}
          <div className="bg-gradient-to-r from-cyan-600 to-cyan-500 rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-bold text-white mb-4">Ready to Unlock Your Data Potential?</h3>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-3 bg-white text-cyan-600 font-semibold rounded-lg hover:bg-cyan-50 transition-all"
            >
              Get In Touch
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DataManagementPage;
