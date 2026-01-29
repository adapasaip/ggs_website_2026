import React from 'react';
import { Link } from 'react-router-dom';
import { DollarSign, TrendingUp, Users, Zap, Package, Settings, Home, ChevronRight } from 'lucide-react';

const ERPPage = () => {
  const capabilities = [
    {
      icon: DollarSign,
      title: 'Financial Management',
      description: 'Accounting, budgeting, and comprehensive financial reporting across the organization'
    },
    {
      icon: Package,
      title: 'Supply Chain Management',
      description: 'Procurement, inventory management, and logistics optimization'
    },
    {
      icon: Settings,
      title: 'Manufacturing',
      description: 'Production planning, scheduling, and quality control processes'
    },
    {
      icon: Users,
      title: 'Human Resources',
      description: 'Payroll management, benefits administration, and workforce management'
    },
    {
      icon: TrendingUp,
      title: 'Sales & Distribution',
      description: 'Order management and customer fulfillment optimization'
    },
    {
      icon: Zap,
      title: 'Project Management',
      description: 'Project planning, resource allocation, and execution tracking'
    }
  ];

  const erpsystems = ['SAP ERP', 'Oracle ERP', 'Microsoft Dynamics', 'Custom Solutions'];
  const services = [
    'Implementation and optimization',
    'Customization and configuration',
    'Data migration and system integration',
    'User training and change management'
  ];

  const benefits = [
    'Improved efficiency and reduced operational costs',
    'Better visibility into enterprise transactions',
    'Faster, better business decisions',
    'Enable faster response to market changes',
    'Adapt to fluctuating demand/supply scenarios',
    'Process integration across supply chain',
    'Unified view of business operations',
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
            <span className="text-gray-700 font-medium">ERP Solutions</span>
          </div>
        </div>
      </div>
      
      {/* Hero Section */}
      <div className="max-w-4xl mx-auto pt-12 px-4 mb-12">
        <h1 className="text-5xl font-bold mb-6 text-cyan-700">Enterprise Resource Planning (ERP)</h1>
        <p className="text-xl text-gray-700 leading-relaxed">
          Flexible customized ERP solutions that match the way your business works and grows
        </p>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 pb-16">
        {/* Overview */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-3xl font-bold text-cyan-700 mb-6">Strategic ERP Solutions</h2>
          <div className="space-y-4 text-gray-700 text-lg leading-relaxed">
            <p>
              In today's world of globalization and price pressures, it's imperative that your enterprise resource planning systems offer <strong>business-specific solutions with industry experience built in</strong>.
            </p>
            <p>
              Whether you produce goods made from distinct parts and components (automobiles, electronics, machinery) or goods made by blending ingredients (foods, beverages, pharmaceuticals, chemicals), Gagellan has the expertise to support your operations.
            </p>
            <p>
              Our ERP solutions help you automate, plan, collaborate and execute according to your unique business requirements. We offer comprehensive functionality that enables you to automate manufacturing and financial processes, meet fluctuating customer demand, ensure compliance, and collaborate across your supply chain.
            </p>
          </div>
        </div>

        {/* Comprehensive Functionality */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-3xl font-bold text-cyan-700 mb-8">Comprehensive Functionality</h2>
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

        {/* ERP Systems & Services */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {/* Supported Systems */}
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold text-cyan-700 mb-6">Supported ERP Systems</h2>
            <div className="space-y-4">
              {erpsystems.map((system, index) => (
                <div key={index} className="bg-cyan-50 border-l-4 border-cyan-500 p-4 rounded">
                  <h3 className="font-bold text-gray-800">{system}</h3>
                </div>
              ))}
            </div>
          </div>

          {/* Services */}
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold text-cyan-700 mb-6">Our Services Include</h2>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index} className="text-gray-700 text-lg flex items-start">
                  <span className="text-cyan-600 mr-3 font-bold">•</span>
                  {service}
                </li>
              ))}
            </ul>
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

export default ERPPage;

