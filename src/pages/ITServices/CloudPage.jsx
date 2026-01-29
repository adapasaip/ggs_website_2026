import React from 'react';
import { Link } from 'react-router-dom';
import { Cloud, Zap, Globe, Shield, Home, ChevronRight } from 'lucide-react';

const CloudPage = () => {
  const services = [
    {
      title: 'Cloud Consulting & Architecture Design',
      description: 'Strategic planning and architectural design for cloud transformation',
      icon: Globe
    },
    {
      title: 'Multi-Cloud Implementation & Migration',
      description: 'Seamless migration and deployment across multiple cloud platforms',
      icon: Cloud
    },
    {
      title: 'AI, ML, and Gen AI Solutions',
      description: 'Watsonx & Custom LLMs for intelligent automation and insights',
      icon: Zap
    },
    {
      title: 'Data Engineering, Analytics & Automation',
      description: 'Transform raw data into actionable intelligence and automated workflows',
      icon: Shield
    }
  ];

  const platforms = [
    { name: 'Amazon Web Services (AWS)', focus: 'Comprehensive cloud infrastructure' },
    { name: 'Microsoft Azure', focus: 'Enterprise integration and hybrid solutions' },
    { name: 'Google Cloud Platform (GCP)', focus: 'Advanced analytics and ML capabilities' },
    { name: 'IBM Cloud with Watsonx', focus: 'Enterprise AI and AI-powered services' }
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
            <span className="text-gray-700 font-medium">Cloud Solutions</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="max-w-4xl mx-auto pt-12 px-4 mb-12">
        <h1 className="text-5xl font-bold mb-6 text-cyan-700">Cloud & AI-Powered IT Services</h1>
        <p className="text-xl text-gray-700 leading-relaxed">
          Empowering enterprises with next-generation cloud and AI-driven solutions to accelerate innovation and digital transformation
        </p>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 pb-16">
        {/* Introduction */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-3xl font-bold text-cyan-700 mb-6">Our Cloud & AI Expertise</h2>
          <p className="text-gray-700 text-lg leading-relaxed mb-4">
            At Gagellan Global Solutions Pvt. Ltd., we empower enterprises with next-generation Cloud and AI-driven IT services. Our expertise spans across AWS, Microsoft Azure, Google Cloud Platform (GCP), and IBM Cloud with Watsonx, helping businesses accelerate innovation, scale operations, and drive digital transformation with confidence.
          </p>
          <p className="text-gray-700 text-lg leading-relaxed">
            We specialize in cloud infrastructure design, deployment, and management — ensuring seamless migration, optimized performance, and enterprise-grade security. Through AI, Gen AI, and Watsonx-based solutions, we enable organizations to unlock real-time insights, automate operations, and build intelligent applications that redefine customer experiences.
          </p>
        </div>

        {/* Core Services */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-3xl font-bold text-cyan-700 mb-8">Core Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div key={index} className="border-l-4 border-cyan-500 pl-6 py-4">
                  <div className="flex items-start mb-3">
                    <Icon className="w-8 h-8 text-cyan-600 mr-3 flex-shrink-0" />
                    <h3 className="text-xl font-bold text-gray-800">{service.title}</h3>
                  </div>
                  <p className="text-gray-700 ml-11">{service.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Platform Expertise */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-3xl font-bold text-cyan-700 mb-8">Multi-Cloud Platform Expertise</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {platforms.map((platform, index) => (
              <div key={index} className="bg-gradient-to-r from-gray-50 to-gray-50 border-2 border-cyan-200 rounded-lg p-6">
                <h3 className="text-xl font-bold text-cyan-700 mb-2">{platform.name}</h3>
                <p className="text-gray-700">{platform.focus}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Key Capabilities */}
        <div className="bg-gradient-to-r from-gray-500 to-gray-600 rounded-lg shadow-md p-8 text-white">
          <h2 className="text-3xl font-bold mb-8">Key Capabilities</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              'Cloud infrastructure design and optimization',
              'Seamless migration from on-premises to cloud',
              'Multi-cloud strategy and implementation',
              'AI/ML integration and automation',
              'Real-time analytics and insights',
              'Enterprise-grade security and compliance',
              'Managed cloud services and support',
              'Custom application development on cloud',
              'Database migration and optimization',
              'Cloud cost optimization and governance',
              'Disaster recovery and business continuity',
              'DevOps and CI/CD pipeline implementation'
            ].map((capability, index) => (
              <div key={index} className="flex items-start">
                <CheckCircle className="w-6 h-6 mr-4 flex-shrink-0 mt-1" />
                <p className="text-lg">{capability}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Certification Badge */}
        <div className="mt-8 bg-white rounded-lg shadow-md p-8">
          <p className="text-center text-gray-700 text-lg">
            <span className="font-bold text-cyan-700">Certified Cloud Professionals</span> deliver end-to-end services ensuring your organization achieves maximum value from cloud investments
          </p>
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

export default CloudPage;

