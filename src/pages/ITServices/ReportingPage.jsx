import React from 'react';
import { Link } from 'react-router-dom';
import { BarChart3, FileText, TrendingUp, Filter, Home, ChevronRight } from 'lucide-react';

const ReportingPage = () => {
  const reportFormats = ['HTML', 'Excel', 'PDF'];
  const capabilities = [
    {
      icon: FileText,
      title: 'Custom Report Development',
      description: 'Tailored reports reflecting your operations across multiple platforms and domains'
    },
    {
      icon: BarChart3,
      title: 'Interactive Dashboards',
      description: 'Real-time monitoring dashboards connected to virtually any data source'
    },
    {
      icon: TrendingUp,
      title: 'Data Visualization',
      description: 'Clear visualization of complex data for better insights and understanding'
    },
    {
      icon: Filter,
      title: 'Ad-hoc Reporting',
      description: 'Self-service reporting with on-report sorting and filtering capabilities'
    }
  ];

  const benefits = [
    'Clear picture of your organization\'s performance',
    'Reports delivered in HTML, Excel, PDF formats',
    'Reports delivered on-demand and via subscription',
    'Flexible - from complex custom to ad-hoc reports',
    'Minimize IT effort with interactive reports',
    'Scalable engine for server-based processing',
    'Better visibility into business performance',
    'Faster decision-making with real-time data',
    'Self-service reporting capabilities',
    'Automated report distribution',
    'Standardized metrics and KPIs',
    'Improved data accuracy and consistency'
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
            <span className="text-gray-700 font-medium">Reporting Technologies</span>
          </div>
        </div>
      </div>
      {/* Hero Section */}
      <div className="max-w-4xl mx-auto pt-12 px-4 mb-12">
        <h1 className="text-5xl font-bold mb-6 text-cyan-700">Reporting Technologies</h1>
        <p className="text-xl text-gray-700 leading-relaxed">
          Transform your data into actionable information with interactive reports that enable business leaders to make better operational and strategic decisions
        </p>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 pb-16">
        {/* Overview */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-3xl font-bold text-cyan-700 mb-6">Overview</h2>
          <div className="space-y-4 text-gray-700 text-lg leading-relaxed">
            <p>
              Our reporting solutions help improve your organization's performance by accessing your data and transforming it into actionable information with interactive reports. Gagellan produces custom reports that reflect your operations more accurately across multiple platforms and domains.
            </p>
            <p>
              We design interactive reports which can be connected to virtually any data source. Business users can benefit from on-report sorting and filtering – giving them the <strong>power to execute decisions instantly</strong>.
            </p>
          </div>
        </div>

        {/* Approach */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-3xl font-bold text-cyan-700 mb-6">Our Custom Reporting Approach</h2>
          <p className="text-gray-700 text-lg leading-relaxed">
            We work closely with business decision makers for your organization's information accessibility, content quality, search and retrieval needs. The custom reporting solutions help decision makers 'slice and dice' information rather than wade through seas of data, drawing value from both external and internal structured data.
          </p>
        </div>

        {/* Capabilities Grid */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-3xl font-bold text-cyan-700 mb-8">Core Capabilities</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {capabilities.map((capability, index) => {
              const Icon = capability.icon;
              return (
                <div key={index} className="border-l-4 border-cyan-500 pl-6 py-4">
                  <div className="flex items-start mb-3">
                    <Icon className="w-8 h-8 text-cyan-600 mr-3 flex-shrink-0" />
                    <h3 className="text-lg font-bold text-gray-800">{capability.title}</h3>
                  </div>
                  <p className="text-gray-700 ml-11">{capability.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Report Formats */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-3xl font-bold text-cyan-700 mb-6">Supported Report Formats</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reportFormats.map((format, index) => (
              <div key={index} className="bg-cyan-50 border-2 border-cyan-300 rounded-lg p-8 text-center">
                <h3 className="text-2xl font-bold text-cyan-700">{format}</h3>
                <p className="text-gray-700 mt-2">Professional formatting for all platforms</p>
              </div>
            ))}
          </div>
        </div>

        {/* Key Benefits */}
        <div className="bg-gradient-to-r from-gray-500 to-gray-600 rounded-lg shadow-md p-8 text-white">
          <h2 className="text-3xl font-bold mb-8">Key Benefits</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-start">
                <CheckCircle className="w-6 h-6 mr-3 flex-shrink-0 mt-1" />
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

export default ReportingPage;

