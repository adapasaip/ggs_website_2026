import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import onlineBankingGif from '../assets/online-banking.gif';
import artificialIntelligenceGif from '../assets/artificial-intelligence.gif';
import laptopGif from '../assets/laptop.gif';
import businessFinanceGif from '../assets/business-finance.gif';
import deliveryTruckGif from '../assets/delivery-truck.gif';

const InteractiveSolutionsSection = () => {
  const [activeTab, setActiveTab] = useState(0);

  const solutions = [
    {
      id: 0,
      title: 'Banking & Finance',
      gif: onlineBankingGif,
      color: 'from-orange-400 to-orange-500',
      position: 'top',
      description: 'Enterprise-grade banking solutions with advanced security, compliance, and customer relationship management. Enable seamless digital transformation for financial institutions with scalable, reliable cloud-based platforms.',
      features: [
        'Secure transaction processing',
        'Regulatory compliance & reporting',
        'Customer analytics & insights',
        'Multi-channel banking integration'
      ],
      learnMoreLink: '#'
    },
    {
      id: 1,
      title: 'Capital Market',
      gif: businessFinanceGif,
      color: 'from-cyan-400 to-cyan-500',
      position: 'left',
      description: 'Comprehensive capital market solutions enabling real-time trading, portfolio management, and market analytics. Enhance operational efficiency and reduce time-to-market with advanced technology infrastructure.',
      features: [
        'Real-time market data & analytics',
        'Portfolio management systems',
        'Trade execution platforms',
        'Risk management solutions'
      ],
      learnMoreLink: '#'
    },
    {
      id: 2,
      title: 'Artificial Intelligence',
      gif: artificialIntelligenceGif,
      color: 'from-cyan-400 to-cyan-500',
      position: 'right',
      description: 'Leverage cutting-edge AI and machine learning solutions to automate processes, enhance decision-making, and deliver personalized customer experiences. Transform your business with intelligent technologies.',
      features: [
        'Machine learning models',
        'Natural language processing',
        'Predictive analytics',
        'Intelligent automation'
      ],
      learnMoreLink: '/ai-ml-platform'
    },
    {
      id: 3,
      title: 'Software Development',
      gif: laptopGif,
      color: 'from-cyan-400 to-cyan-500',
      position: 'bottom-left',
      description: 'Custom software development services designed for your unique business needs. From enterprise applications to mobile solutions, we deliver high-quality, scalable, and secure software products.',
      features: [
        'Custom enterprise applications',
        'Mobile app development',
        'Cloud-native solutions',
        'API & integration services'
      ],
      learnMoreLink: '#'
    },
    {
      id: 4,
      title: 'Supply Chain Solutions',
      gif: deliveryTruckGif,
      color: 'from-cyan-400 to-cyan-500',
      position: 'bottom-right',
      description: 'End-to-end supply chain solutions optimizing logistics, inventory management, and distribution. Enhance visibility, reduce costs, and improve efficiency across your entire supply chain network.',
      features: [
        'Inventory optimization',
        'Logistics management',
        'Real-time tracking',
        'Supplier collaboration'
      ],
      learnMoreLink: '#'
    }
  ];

  const activeSolution = solutions[activeTab];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12 lg:gap-14 items-start lg:items-center">
      {/* Left Content */}
      <div className="space-y-4 sm:space-y-5 md:space-y-6 lg:space-y-8 order-2 lg:order-1 bg-gradient-to-br from-cyan-50 via-cyan-50 to-cyan-100 rounded-2xl sm:rounded-3xl p-5 sm:p-6 md:p-8 lg:p-10 border border-cyan-200/80 hover:border-cyan-300 transition-all duration-300 shadow-md hover:shadow-xl hover:shadow-cyan-200/40 backdrop-blur-sm">
        <div>
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-black text-gray-900 mb-2 sm:mb-3 md:mb-4 leading-tight">
            Solutions Built for{' '}
            <span className="bg-gradient-to-r from-cyan-600 via-cyan-500 to-cyan-600 bg-clip-text text-transparent">
              Impact
            </span>
          </h2>
          <div className="flex items-center gap-3 mb-3 sm:mb-4 md:mb-6">
            <div className="w-12 h-1 bg-gradient-to-r from-cyan-400 to-transparent rounded-full"></div>
          </div>
        </div>

        <div className="space-y-2 sm:space-y-3 md:space-y-4 animate-fadeIn">
          <h3 className="text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl font-bold text-gray-900">
            {activeSolution.title}
          </h3>
          
          <p className="text-xs sm:text-sm md:text-base lg:text-lg text-gray-700 leading-relaxed">
            {activeSolution.description}
          </p>

          <div className="space-y-2 md:space-y-3">
            <p className="text-xs font-semibold text-cyan-700 uppercase tracking-wide">Key Features:</p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-3">
              {activeSolution.features.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-400 mt-1 flex-shrink-0"></span>
                  <span className="text-xs sm:text-sm text-gray-700">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {activeSolution.learnMoreLink && activeSolution.learnMoreLink !== '#' && (
            <Link
              to={activeSolution.learnMoreLink}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-cyan-600 to-cyan-500 text-white font-semibold rounded-lg hover:shadow-lg hover:from-cyan-500 hover:to-cyan-400 transition-all mt-4 backdrop-blur-sm"
              title={`Learn more about ${activeSolution.title}`}
            >
              Explore {activeSolution.title} <ArrowRight size={16} />
            </Link>
          )}
        </div>
      </div>

      {/* Hexagonal Layout - Responsive for all screens */}
      <div className="relative w-full order-1 lg:order-2 px-3 sm:px-4 md:px-6 lg:px-8">
        {/* Hexagon View - Visible on all screens */}
        <div className="flex h-64 sm:h-80 md:h-96 lg:h-[32rem] items-center justify-center">
          <div className="relative w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg h-56 sm:h-72 md:h-96 lg:h-[32rem] flex items-center justify-center">
            {/* Center content - with proper padding */}
            <div className="absolute inset-y-1/4 left-1/2 transform -translate-x-1/2 flex items-center justify-center z-20">
              <div className="text-center max-w-xs px-2 sm:px-3 md:px-4 bg-gradient-to-br from-white/80 via-white/70 to-slate-50/80 rounded-xl sm:rounded-2xl md:rounded-3xl p-3 sm:p-4 md:p-5 lg:p-6 border border-white/40 shadow-2xl backdrop-blur-xl hover:shadow-2xl transition-all">
                <div className="mb-1 sm:mb-2 md:mb-3 flex justify-center">
                  <img src={activeSolution.gif} alt={activeSolution.title} className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 object-contain" />
                </div>
                <h3 className="text-xs sm:text-sm md:text-base lg:text-lg font-bold text-gray-900 mb-0.5 sm:mb-1">
                  {activeSolution.title}
                </h3>
                <p className="text-xs text-gray-700 leading-tight line-clamp-2">
                  {activeSolution.description.substring(0, 40)}...
                </p>
              </div>
            </div>

            {/* Top icon - Banking & Finance */}
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 z-30">
              <button
                onClick={() => setActiveTab(0)}
                className={`flex flex-col items-center transition-all duration-300 ${
                  activeTab === 0 ? 'scale-110' : 'scale-100 hover:scale-105'
                }`}
              >
                <div className="flex items-center justify-center rounded-full p-2 sm:p-3 md:p-4 border border-white/60 hover:border-white/80 shadow-lg transition-all">
                  <img src={solutions[0].gif} alt={solutions[0].title} className="w-8 h-8 sm:w-8 sm:h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 object-contain" />
                </div>
                <p className="hidden sm:block text-xs font-semibold text-gray-800 mt-2 sm:mt-2.5 text-center leading-tight max-w-xs">{solutions[0].title}</p>
              </button>
            </div>

            {/* Left-top icon - Capital Market */}
            <div className="absolute left-0 top-1/4 transform z-30 flex flex-col items-center -translate-x-6 sm:-translate-x-8 md:-translate-x-12 lg:-translate-x-16">
              <button
                onClick={() => setActiveTab(1)}
                className={`flex flex-col items-center transition-all duration-300 ${
                  activeTab === 1 ? 'scale-110' : 'scale-100 hover:scale-105'
                }`}
              >
                <div className="flex items-center justify-center rounded-full p-2 sm:p-3 md:p-4 border border-white/60 hover:border-white/80 shadow-lg transition-all">
                  <img src={solutions[1].gif} alt={solutions[1].title} className="w-8 h-8 sm:w-8 sm:h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 object-contain" />
                </div>
                <p className="hidden sm:block text-xs font-semibold text-gray-800 mt-2 sm:mt-2.5 text-center leading-tight whitespace-nowrap">{solutions[1].title}</p>
              </button>
            </div>

            {/* Left-bottom icon - AI */}
            <div className="absolute left-0 bottom-1/4 transform z-30 flex flex-col items-center -translate-x-6 sm:-translate-x-8 md:-translate-x-12 lg:-translate-x-16">
              <button
                onClick={() => setActiveTab(2)}
                className={`flex flex-col items-center transition-all duration-300 ${
                  activeTab === 2 ? 'scale-110' : 'scale-100 hover:scale-105'
                }`}
              >
                <div className="flex items-center justify-center rounded-full p-2 sm:p-3 md:p-4 border border-white/60 hover:border-white/80 shadow-lg transition-all">
                  <img src={solutions[2].gif} alt={solutions[2].title} className="w-8 h-8 sm:w-8 sm:h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 object-contain" />
                </div>
                <p className="hidden sm:block text-xs font-semibold text-gray-800 mt-2 sm:mt-2.5 text-center leading-tight whitespace-nowrap">{solutions[2].title}</p>
              </button>
            </div>

            {/* Right-top icon - Software Dev */}
            <div className="absolute right-0 top-1/4 transform z-30 flex flex-col items-center translate-x-6 sm:translate-x-8 md:translate-x-12 lg:translate-x-16">
              <button
                onClick={() => setActiveTab(3)}
                className={`flex flex-col items-center transition-all duration-300 ${
                  activeTab === 3 ? 'scale-110' : 'scale-100 hover:scale-105'
                }`}
              >
                <div className="flex items-center justify-center rounded-full p-2 sm:p-3 md:p-4 border border-white/60 hover:border-white/80 shadow-lg transition-all">
                  <img src={solutions[3].gif} alt={solutions[3].title} className="w-8 h-8 sm:w-8 sm:h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 object-contain" />
                </div>
                <p className="hidden sm:block text-xs font-semibold text-gray-800 mt-2 sm:mt-2.5 text-center leading-tight whitespace-nowrap">{solutions[3].title}</p>
              </button>
            </div>

            {/* Right-bottom icon - Supply Chain */}
            <div className="absolute right-0 bottom-1/4 transform z-30 flex flex-col items-center translate-x-6 sm:translate-x-8 md:translate-x-12 lg:translate-x-16">
              <button
                onClick={() => setActiveTab(4)}
                className={`flex flex-col items-center transition-all duration-300 ${
                  activeTab === 4 ? 'scale-110' : 'scale-100 hover:scale-105'
                }`}
              >
                <div className="flex items-center justify-center rounded-full p-2 sm:p-3 md:p-4 border border-white/60 hover:border-white/80 shadow-lg transition-all">
                  <img src={solutions[4].gif} alt={solutions[4].title} className="w-8 h-8 sm:w-8 sm:h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 object-contain" />
                </div>
                <p className="hidden sm:block text-xs font-semibold text-gray-800 mt-2 sm:mt-2.5 text-center leading-tight whitespace-nowrap">{solutions[4].title}</p>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InteractiveSolutionsSection;
