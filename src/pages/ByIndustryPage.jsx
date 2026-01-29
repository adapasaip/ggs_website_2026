import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Home, ChevronRight } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import ConsultingBannerBackground from '../components/ConsultingBannerBackground';
import conveyorBeltGif from '../assets/conveyor-belt.gif';
import onlineBankingGif from '../assets/online-banking.gif';
import mortarboardGif from '../assets/mortarboard.gif';
import gasGif from '../assets/gas.gif';
import heartbeatGif from '../assets/heartbeat.gif';
import buildingGif from '../assets/building.gif';

const ByIndustryPage = ({ hideHeader = false }) => {
  const industries = [
    {
      title: 'Automotive',
      gif: conveyorBeltGif,
      description: 'Specialized solutions for automotive manufacturing, supply chain, and after-sales services',
      link: '/industries/automotive'
    },
    {
      title: 'Banking & Financial Services',
      gif: onlineBankingGif,
      description: 'Comprehensive solutions for banking, insurance, and financial services sector',
      link: '/industries/banking'
    },
    {
      title: 'Education',
      gif: mortarboardGif,
      description: 'EdTech solutions and digital transformation for educational institutions',
      link: '/industries/education'
    },
    {
      title: 'Energy',
      gif: gasGif,
      description: 'Enterprise solutions for energy sector operations and optimization',
      link: '/industries/energy'
    },
    {
      title: 'Health & Life Sciences',
      gif: heartbeatGif,
      description: 'Digital health solutions and healthcare management systems',
      link: '/industries/health-life'
    },
    {
      title: 'Manufacturing',
      gif: buildingGif,
      description: 'Smart manufacturing solutions and industry 4.0 integration',
      link: '/industries/manufacturing'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>Consulting Services by Industry | Gagellan</title>
        <meta name="description" content="Consulting services by industry - Automotive, Banking, Education, Oil & Gas, Healthcare, Manufacturing" />
      </Helmet>

      {/* Breadcrumb - Hidden when used as tab */}
      {!hideHeader && (
        <div className="bg-white border-b border-gray-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <div className="flex items-center gap-2 text-sm">
              <Link to="/" className="flex items-center gap-1 text-black hover:text-cyan-600 transition-colors">
                <Home size={16} />
                <span>Home</span>
              </Link>
              <ChevronRight size={16} className="text-gray-400" />
              <Link to="/consulting-services" className="text-black hover:text-cyan-600 transition-colors">
                Consulting Services
              </Link>
              <ChevronRight size={16} className="text-gray-400" />
              <span className="text-gray-700 font-medium">By Industry</span>
            </div>
          </div>
        </div>
      )}

      {/* Header Section - Hidden when used as tab */}
      {!hideHeader && (
        <div className="bg-gradient-to-br from-cyan-600 via-cyan-700 to-cyan-800 text-white py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
          <ConsultingBannerBackground />
          <div className="max-w-6xl mx-auto relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-bold mb-3 sm:mb-4 md:mb-6 text-white leading-tight">Consulting Services by Industry</h1>
              <p className="text-sm sm:text-base md:text-lg text-white/90 max-w-3xl leading-relaxed">
                Industry-specific consulting solutions tailored to your sector's unique challenges and opportunities
              </p>
            </motion.div>
          </div>
        </div>
      )}

      {/* Industries Grid */}
      <div className="bg-gradient-to-br from-cyan-50 via-white to-blue-50 relative overflow-hidden py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-cyan-300/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-cyan-200/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8"
          >
            {industries.map((industry, idx) => (
              <motion.div
                key={industry.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.1 }}
              >
                <Link to={industry.link} className="no-underline h-full group">
                  <div className="h-full backdrop-blur-lg bg-white/60 border border-cyan-200/60 rounded-xl sm:rounded-2xl transition-all duration-500 ease-out hover:bg-white/80 hover:border-cyan-400/80 hover:shadow-2xl hover:shadow-cyan-300/20 hover:-translate-y-2 hover:scale-105 overflow-hidden flex flex-col">
                    {/* Icon container */}
                    <div className="h-16 sm:h-20 md:h-24 bg-gradient-to-br from-cyan-100/50 to-blue-100/50 border-b border-cyan-200/40 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 overflow-hidden">
                      <img src={industry.gif} alt={industry.title} className="w-14 sm:w-16 md:w-20 h-14 sm:h-16 md:h-20 object-contain" />
                    </div>

                    {/* Content */}
                    <div className="p-8 space-y-4 flex flex-col flex-grow">
                      <h3 className="text-xl sm:text-2xl font-bold text-cyan-900 group-hover:text-cyan-700 transition-colors">
                        {industry.title}
                      </h3>
                      <p className="text-cyan-700 text-sm sm:text-base leading-relaxed flex-grow">
                        {industry.description}
                      </p>

                      {/* CTA */}
                      <div className="pt-4">
                        <button className="inline-flex items-center gap-2 text-cyan-600 font-semibold group/btn hover:gap-3 transition-all hover:text-cyan-700" title={`Learn more about ${industry.title} solutions`}>
                          Explore {industry.title}
                          <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
                        </button>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ByIndustryPage;
