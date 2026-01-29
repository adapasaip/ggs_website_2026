import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Users, DollarSign, BarChart3, CheckCircle, Home, ChevronRight } from 'lucide-react';
import ConsultingBannerBackground from '../components/ConsultingBannerBackground';

const BankingSolutionsPage = () => {
  const capabilities = [
    {
      icon: DollarSign,
      title: 'Capital Markets Solutions',
      description: 'Advanced trading platforms, market data analytics, and risk management systems'
    },
    {
      icon: Shield,
      title: 'Risk Management',
      description: 'Comprehensive risk assessment, monitoring, and compliance frameworks'
    },
    {
      icon: BarChart3,
      title: 'Treasury Management',
      description: 'Liquidity management, cash flow optimization, and treasury operations'
    },
    {
      icon: Users,
      title: 'Customer Relationship Management',
      description: 'Enhanced customer engagement and relationship management platforms'
    }
  ];

  const benefits = [
    'Enhanced customer relationships',
    'Maintained profitability & growth',
    'Regulatory compliance',
    'Secure transaction processing',
    'Real-time analytics & reporting',
    'Operational efficiency'
  ];

  return (
    <div className="min-h-screen bg-white pt-16 sm:pt-20 md:pt-24">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-2 sm:py-3">
          <div className="flex items-center gap-2 text-xs sm:text-sm overflow-x-auto">
            <Link to="/" className="flex items-center gap-1 text-black hover:text-cyan-600 transition-colors whitespace-nowrap">
              <Home size={14} className="sm:w-4 sm:h-4" />
              <span>Home</span>
            </Link>
            <ChevronRight size={14} className="text-gray-400 flex-shrink-0 sm:w-4 sm:h-4" />
            <Link to="/industries" className="text-black hover:text-cyan-600 transition-colors whitespace-nowrap">
              Industries
            </Link>
            <ChevronRight size={14} className="text-gray-400 flex-shrink-0 sm:w-4 sm:h-4" />
            <span className="text-gray-700 font-medium truncate">Banking & Finance</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative min-h-[40vh] sm:min-h-[45vh] md:min-h-[50vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-cyan-600 via-cyan-700 to-cyan-800">
        <ConsultingBannerBackground />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 md:px-8 text-center py-12 sm:py-16 md:py-20">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-4 sm:mb-5 md:mb-6 font-heading leading-tight">
            Banking & Financial Solutions
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-cyan-50 max-w-3xl mx-auto px-2">
            IT Excellence for Banking Efficiencies in a globally dynamic scenario
          </p>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-8 lg:px-8">
          <div className="mb-12 sm:mb-14 md:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-black mb-6 sm:mb-8 md:mb-10 font-heading">Our Approach</h2>
            <p className="text-sm sm:text-base md:text-lg text-black/80 leading-relaxed mb-6 sm:mb-8">
              In this globally volatile and dynamic banking scenario, we create solutions that enhance customer relationships while maintaining profitability and growth. Our comprehensive banking and financial solutions hold crucial organizational significance across:
            </p>
            <ul className="space-y-3 sm:space-y-4 md:space-y-5">
              {benefits.map((benefit, idx) => (
                <li key={idx} className="flex items-start gap-3 sm:gap-4">
                  <CheckCircle size={20} className="text-cyan-600 flex-shrink-0 mt-1 sm:mt-0.5" />
                  <span className="text-xs sm:text-sm md:text-base text-black/80 leading-relaxed">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Capabilities Grid */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-cyan-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-8">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-black mb-8 sm:mb-12 md:mb-16 text-center font-heading">Core Capabilities</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
            {capabilities.map((cap, idx) => {
              const Icon = cap.icon;
              return (
                <div key={idx} className="bg-white rounded-xl p-5 sm:p-6 md:p-8 border-2 border-cyan-200 shadow-lg hover:shadow-xl transition-all hover:-translate-y-2">
                  <div className="bg-gradient-to-br from-gray-600 to-cyan-700 rounded-lg p-2 sm:p-3 w-fit mb-3 sm:mb-4">
                    <Icon size={24} className="text-white sm:w-8 sm:h-8 md:w-8 md:h-8" />
                  </div>
                  <h3 className="font-heading font-bold text-lg sm:text-xl md:text-xl text-black mb-2 sm:mb-3">{cap.title}</h3>
                  <p className="text-xs sm:text-sm text-black/80 leading-relaxed">{cap.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-8 lg:px-8">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-black mb-8 sm:mb-10 md:mb-12 font-heading">Why Choose Our Banking Solutions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10 md:gap-12">
            <div>
              <h3 className="text-xl sm:text-2xl md:text-2xl font-bold text-black mb-4 sm:mb-6">Enhanced Efficiency</h3>
              <p className="text-xs sm:text-sm md:text-base text-black/80 leading-relaxed mb-5 sm:mb-6">
                Our solutions streamline banking operations, reduce manual processes, and improve operational efficiency across all departments.
              </p>
              <ul className="space-y-2 sm:space-y-3 md:space-y-3">
                {['Faster transaction processing', 'Reduced operational costs', 'Improved data accuracy'].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 sm:gap-3">
                    <CheckCircle size={18} className="text-cyan-600 flex-shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-black/80">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl md:text-2xl font-bold text-black mb-4 sm:mb-6">Compliance & Security</h3>
              <p className="text-xs sm:text-sm md:text-base text-black/80 leading-relaxed mb-5 sm:mb-6">
                We ensure your institution meets all regulatory requirements while maintaining the highest security standards.
              </p>
              <ul className="space-y-2 sm:space-y-3 md:space-y-3">
                {['Regulatory compliance', 'Data security & encryption', 'Audit trail management'].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 sm:gap-3">
                    <CheckCircle size={18} className="text-cyan-600 flex-shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-black/80">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default BankingSolutionsPage;

