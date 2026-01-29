import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ChevronRight, TrendingUp, Lock, Link2 } from 'lucide-react';
import link2Gif from '../../assets/file-transfer.gif';
import shieldGif from '../../assets/blockchain.gif';

const BlockchainPage = () => {
  const products = [
    {
      title: 'SCAPI Product',
      description: 'Supply Chain API for tracking and securing product lifecycle',
      icon: null,
      gif: link2Gif,
      features: [
        'Track product lifecycle and ownership transfer from origin to consumer',
        'Automate business transactions with smart contracts',
        'Enable secure information sharing between exporters, importers, and banks',
        'Support for L/C (Letter of Credit) on blockchain platform',
        'Sales Order processing and production control',
        'Procurement & inventory management',
        'Warehouse & transportation tracking',
        'Track and trace capabilities',
        'Customs collaboration and trade finance'
      ]
    },
    {
      title: 'CAPI Product',
      description: 'CRM Blockchain API for customer data protection',
      icon: null,
      gif: shieldGif,
      features: [
        'Secure receiving and protection of customer-specific sensitive data',
        'Verified document transfer and activity logs through digital nodes',
        'Secured cryptography for enhanced data protection',
        'Narrow down customer demand from respective markets',
        'Assist in allocating resources to specified markets',
        'Improved resilience and encryption',
        'Enhanced auditing and transparency',
        'Confidence in acquired data integrity'
      ]
    },
    {
      title: 'Capital Market Solutions',
      description: 'Blockchain APIs for trade processing and institutional trading',
      icon: TrendingUp,
      features: [
        'Trade pricing and capture APIs',
        'Integration with Murex, Calypso, SunGard Front Arena, MISYS Kondor',
        'Trade Lifecycle Management',
        'Risk Management & Compliance',
        'Confirmations and Settlements',
        'Accounting Module',
        'Front Office and Back office Functions',
        'Pre-Trade and Post-Trade Solutions',
        'Business consulting on Blockchain for Capital markets'
      ]
    }
  ];

  const derivatives = [
    'Interest Rate Swaps',
    'Cross Currency Swaps',
    'Caps/Floors',
    'FRAs (Forward Rate Agreements)',
    'Inflation Swaps',
    'Total Return Swaps',
    'Exchange Traded Futures & Options',
    'Swaptions',
    'Bond Options'
  ];

  const creditProducts = [
    'Credit Default Swaps (single name + basket)',
    'Credit-linked Notes',
    'Credit Default Obligations'
  ];

  const securities = [
    'Discount securities',
    'Fixed Bonds',
    'FRNs (Floating Rate Notes)',
    'Callable Bonds',
    'Hybrid structures'
  ];

  const funding = [
    'Bond Repos',
    'Term Loan/Deposits',
    'At Call Deposits'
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
            <span className="text-gray-700 font-medium">Blockchain Solutions</span>
          </div>
        </div>
      </div>
      {/* Hero Section */}
      <div className="max-w-4xl mx-auto pt-12 px-4 mb-12">
        <h1 className="text-5xl font-bold mb-6 text-cyan-700">Blockchain Solutions</h1>
        <p className="text-xl text-gray-700 leading-relaxed">
          Transforming global supply chains, capital markets, and customer relationships through secure, scalable blockchain technology
        </p>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 pb-16">
        {/* Product Overview */}
        <div className="space-y-8 mb-12">
          {products.map((product, index) => {
            return (
              <div key={index} className="bg-white rounded-lg shadow-md p-8">
                <div className="flex items-center mb-6">
                  <div className="w-10 h-10 mr-4">
                    <img src={product.gif} alt={product.title} className="w-full h-full object-contain" />
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold text-cyan-700">{product.title}</h2>
                    <p className="text-gray-600 mt-1">{product.description}</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 ml-6">
                  {product.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-cyan-600 mr-3 flex-shrink-0 mt-1" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Capital Market Products */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-3xl font-bold text-cyan-700 mb-8">Capital Market Products & Instruments</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Interest Rate Derivatives */}
            <div className="border-l-4 border-cyan-500 pl-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Interest Rate Derivatives</h3>
              <ul className="space-y-2">
                {derivatives.map((item, idx) => (
                  <li key={idx} className="text-gray-700 flex items-center">
                    <span className="text-cyan-600 mr-3">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Credit Products */}
            <div className="border-l-4 border-cyan-500 pl-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Credit Products</h3>
              <ul className="space-y-2">
                {creditProducts.map((item, idx) => (
                  <li key={idx} className="text-gray-700 flex items-center">
                    <span className="text-cyan-600 mr-3">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Securities */}
            <div className="border-l-4 border-cyan-500 pl-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Securities</h3>
              <ul className="space-y-2">
                {securities.map((item, idx) => (
                  <li key={idx} className="text-gray-700 flex items-center">
                    <span className="text-cyan-600 mr-3">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Funding */}
            <div className="border-l-4 border-cyan-500 pl-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Funding</h3>
              <ul className="space-y-2">
                {funding.map((item, idx) => (
                  <li key={idx} className="text-gray-700 flex items-center">
                    <span className="text-cyan-600 mr-3">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Additional Services */}
          <div className="mt-8 pt-8 border-t-2 border-gray-200">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-start">
                <CheckCircle className="w-6 h-6 text-cyan-600 mr-4 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-gray-800 mb-2">Front & Back Office Functions</h4>
                  <p className="text-gray-700">Comprehensive support for trading operations</p>
                </div>
              </div>
              <div className="flex items-start">
                <CheckCircle className="w-6 h-6 text-cyan-600 mr-4 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-gray-800 mb-2">Cashflow Profiles</h4>
                  <p className="text-gray-700">Integration with other systems</p>
                </div>
              </div>
              <div className="flex items-start md:col-span-2">
                <CheckCircle className="w-6 h-6 text-cyan-600 mr-4 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-gray-800 mb-2">Risk Management & Regulatory Reporting</h4>
                  <p className="text-gray-700">Powerful, secured data management with comprehensive analytics</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Benefits Section */}
        <div className="bg-gradient-to-r from-gray-500 to-gray-600 rounded-lg shadow-md p-8 text-white">
          <h2 className="text-3xl font-bold mb-6">Why Blockchain Matters</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white/10 backdrop-blur rounded-lg p-6">
              <Lock className="w-8 h-8 mb-4" />
              <h3 className="text-xl font-bold mb-3">Enhanced Security</h3>
              <p>Chain encryption connecting nodes offers improved resilience and audit trails</p>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-lg p-6">
              <Link2 className="w-8 h-8 mb-4" />
              <h3 className="text-xl font-bold mb-3">Direct Relationships</h3>
              <p>Enable more direct relationships between participants with automated transactions</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const CheckCircle = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
  </svg>
);

export default BlockchainPage;

