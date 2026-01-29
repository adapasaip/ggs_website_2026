import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Home, ChevronRight } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import ConsultingBannerBackground from '../components/ConsultingBannerBackground';
import MagnetLines from '../components/MagnetLines';import customerGif from '../assets/customer.gif';
import reportGif from '../assets/report.gif';
import marketGif from '../assets/market.gif';
import onlineShoppingGif from '../assets/online-shopping.gif';
import laptopGif from '../assets/laptop.gif';
import businessFinanceGif from '../assets/business-finance.gif';
import projectManagementGif from '../assets/project-management.gif';
import clipboardGif from '../assets/clipboard-checklist.gif';
import deliveryTruckGif from '../assets/delivery-truck.gif';
import businessFinance2Gif from '../assets/business-finance.gif';

const ByDomainPage = ({ hideHeader = false }) => {
  const domains = [
    {
      title: 'Customer Relationship Management',
      gif: customerGif,
      description: 'Optimize customer relationships and drive sales excellence with integrated CRM solutions',
      link: '/domains/crm'
    },
    {
      title: 'Capital Market Solutions',
      gif: reportGif,
      description: 'Trade pricing, capture and processing platforms for institutional banking',
      link: '/domains/capital-market'
    },
    {
      title: 'Digital Marketing',
      gif: marketGif,
      description: 'Integrated marketing automation and digital engagement solutions',
      link: '/domains/digital-marketing'
    },
    {
      title: 'E-Commerce Solutions',
      gif: onlineShoppingGif,
      description: 'End-to-end e-commerce platforms and omnichannel experiences',
      link: '/domains/ecommerce'
    },
    {
      title: 'IT Consulting Services',
      gif: laptopGif,
      description: 'Comprehensive IT strategy and transformation consulting',
      link: '/domains/it-services'
    },
    {
      title: 'Finance Management',
      gif: businessFinanceGif,
      description: 'Financial planning, management, and optimization solutions',
      link: '/domains/finance-management'
    },
    {
      title: 'Project Management',
      gif: projectManagementGif,
      description: 'Enterprise project management and delivery excellence solutions',
      link: '/domains/project-management'
    },
    {
      title: 'Risk Management',
      gif: clipboardGif,
      description: 'Comprehensive risk assessment and mitigation strategies',
      link: '/domains/risk-management'
    },
    {
      title: 'Supply Chain Management',
      gif: deliveryTruckGif,
      description: 'End-to-end supply chain optimization and visibility',
      link: '/domains/supply-chain'
    },
    {
      title: 'Treasury Management',
      gif: businessFinance2Gif,
      description: 'Cash management, liquidity, and treasury operations solutions',
      link: '/domains/treasury-management'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>Consulting Services by Domain | Gagellan</title>
        <meta name="description" content="Consulting services by domain - CRM, Finance, IT, Supply Chain, Project Management and more" />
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
              <span className="text-gray-700 font-medium">By Domain</span>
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
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-bold mb-3 sm:mb-4 md:mb-6 text-white leading-tight">Consulting Services by Domain</h1>
              <p className="text-lg text-white/90 max-w-3xl">
                Specialized consulting expertise across key business domains and functional areas
              </p>
            </motion.div>
          </div>
        </div>
      )}

      {/* Domains Grid */}
      <div className="bg-gradient-to-br from-cyan-50 via-white to-blue-50 relative overflow-hidden py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* MagnetLines Background Effect */}
          <div className="absolute inset-0 flex items-center justify-center opacity-15">
            <MagnetLines
              rows={5}
              columns={7}
              containerSize="100%"
              lineColor="#06b6d4"
              lineWidth="2px"
              lineHeight="20px"
              baseAngle={0}
              className="w-full h-full"
              style={{ maxWidth: '1400px' }}
            />
          </div>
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
            {domains.map((domain, idx) => (
              <motion.div
                key={domain.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.1 }}
              >
                <Link to={domain.link} className="no-underline h-full group">
                  <div className="h-full backdrop-blur-lg bg-white/60 border border-cyan-200/60 rounded-2xl transition-all duration-500 ease-out hover:bg-white/80 hover:border-cyan-400/80 hover:shadow-2xl hover:shadow-cyan-300/20 hover:-translate-y-2 hover:scale-105 overflow-hidden flex flex-col">
                    {/* Icon container */}
                    <div className="h-24 bg-gradient-to-br from-cyan-100/50 to-blue-100/50 border-b border-cyan-200/40 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 overflow-hidden">
                      <img src={domain.gif} alt={domain.title} className="w-20 h-20 object-contain" loading="lazy" />
                    </div>

                    {/* Content */}
                    <div className="p-8 space-y-4 flex flex-col flex-grow">
                      <h3 className="text-xl sm:text-2xl font-bold text-cyan-900 group-hover:text-cyan-700 transition-colors">
                        {domain.title}
                      </h3>
                      <p className="text-cyan-700 text-sm sm:text-base leading-relaxed flex-grow">
                        {domain.description}
                      </p>

                      {/* CTA */}
                      <div className="pt-4">
                        <button className="inline-flex items-center gap-2 text-cyan-600 font-semibold group/btn hover:gap-3 transition-all hover:text-cyan-700" title={`Learn more about ${domain.title}`}>
                          Explore {domain.title}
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

export default ByDomainPage;
