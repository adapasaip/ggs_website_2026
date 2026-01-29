import React from 'react';
import { Link } from 'react-router-dom';
import { BarChart3, TrendingUp, Zap, Target, Home, ChevronRight } from 'lucide-react';

const BusinessIntelligencePage = () => {
  const features = [
    {
      icon: BarChart3,
      title: 'Advanced Analytics & Reporting',
      description: 'Comprehensive analytics platforms that provide real-time insights into business performance across all operations'
    },
    {
      icon: TrendingUp,
      title: 'Data Warehousing',
      description: 'Scalable data warehouse solutions for consolidating data from multiple sources into a unified platform'
    },
    {
      icon: Zap,
      title: 'Predictive Analytics',
      description: 'Machine learning and statistical models to forecast trends, behaviors, and market opportunities'
    },
    {
      icon: Target,
      title: 'Custom Dashboards',
      description: 'Interactive dashboards tailored to specific business needs and decision-making requirements'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center gap-2 text-sm">
            <Link to="/" className="flex items-center gap-1 text-black hover:text-cyan-600 transition-colors">
              <Home size={16} />
              <span>Home</span>
            </Link>
            <ChevronRight size={16} className="text-gray-400" />
            <Link to="/it-services" className="text-black hover:text-cyan-600 transition-colors">
              IT Services
            </Link>
            <ChevronRight size={16} className="text-gray-400" />
            <span className="text-gray-700 font-medium">Business Intelligence Solutions</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="max-w-4xl mx-auto pt-12 px-4 mb-12">
        <h1 className="text-5xl font-bold mb-6 text-cyan-700">Business Intelligence Solutions</h1>
        <p className="text-xl text-gray-700 leading-relaxed">
          Our Business Intelligence Solutions help you track, analyze, and present information related to your business performance. We provide the tools your company needs to translate data into actionable information.
        </p>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 pb-16">
        {/* Overview */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-3xl font-bold text-cyan-700 mb-6">Overview</h2>
          <div className="space-y-4 text-gray-700 text-lg leading-relaxed">
            <p>
              Our services help you achieve the <strong>agility to compete effectively</strong> by converting data to derive insightful reporting at the point of need. Our solutions ensure information is delivered on demand, in right-time formats that enable business leaders to act in ways that are beneficial to the business and optimize performance.
            </p>
            <p>
              The BI solutions help data transcend its role to become a <strong>key strategic enabler of an enterprise's performance and success</strong>.
            </p>
          </div>
        </div>

        {/* Comprehensive Solutions */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-3xl font-bold text-cyan-700 mb-6">Comprehensive BI Solutions</h2>
          <p className="text-gray-700 text-lg leading-relaxed mb-6">
            Gagellan provides a wide spectrum of solutions from strategy planning, design, delivery and implementation to optimize your ability to sense, measure and respond to information at the right time for decision makers.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="border-l-4 border-cyan-500 pl-6 py-4">
                  <div className="flex items-center mb-3">
                    <Icon className="w-8 h-8 text-cyan-600 mr-3" />
                    <h3 className="text-xl font-bold text-gray-800">{feature.title}</h3>
                  </div>
                  <p className="text-gray-700">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Business Benefits */}
        <div className="bg-gradient-to-r from-gray-500 to-gray-600 rounded-lg shadow-md p-8 text-white">
          <h2 className="text-3xl font-bold mb-8">How BI Solutions Enable Business Success</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              'Faster, accurate decisions',
              'Accelerated response time-to-market',
              'Visibility to measure & improve business performance',
              'Creation of new business models',
              'Accelerated & integrated business growth',
              'Enable innovation with access to right information',
              'Outsmart & outperform the competition',
              'Real-time insights into critical metrics'
            ].map((benefit, index) => (
              <div key={index} className="flex items-start">
                <CheckCircle className="w-6 h-6 mr-4 flex-shrink-0 mt-1" />
                <p className="text-lg">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const CheckCircle = () => (
  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
  </svg>
);

export default BusinessIntelligencePage;

