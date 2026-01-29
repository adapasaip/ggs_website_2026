import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight, Home, CheckCircle } from 'lucide-react';
import ConsultingBannerBackground from './ConsultingBannerBackground';

const ServiceDetailTemplate = ({ 
  title, 
  icon, 
  headerBgColor = 'bg-cyan-600',
  overview, 
  description,
  serviceComponents = [],
  keyBenefits = [],
  breadcrumbPath = 'Consulting Services'
}) => {
  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center gap-2 text-sm">
            <Link to="/" className="flex items-center gap-1 text-black hover:text-cyan-600 transition-colors">
              <Home size={16} />
              <span>Home</span>
            </Link>
            <ChevronRight size={16} className="text-gray-400" />
            <Link to={breadcrumbPath === 'By Industry' ? '/consulting-services/by-industry' : '/consulting-services/by-domain'} className="text-black hover:text-cyan-600 transition-colors">
              {breadcrumbPath}
            </Link>
            <ChevronRight size={16} className="text-gray-400" />
            <span className="text-gray-700 font-medium">{title}</span>
          </div>
        </div>
      </div>

      {/* Header Section with Brand Cyan Background */}
      <div className="bg-gradient-to-br from-cyan-600 via-cyan-700 to-cyan-800 text-white py-12 sm:py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <ConsultingBannerBackground />
        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-start gap-6 sm:gap-8"
          >
            {/* Icon - Optional, professional line icons only */}
            {icon && (
              <div className="flex-shrink-0 w-16 h-16 sm:w-20 sm:h-20 bg-white/10 rounded-lg flex items-center justify-center">
                <div className="text-3xl sm:text-4xl text-white/80">{icon}</div>
              </div>
            )}
            
            {/* Title and Subtitle */}
            <div className="flex-1">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-2 sm:mb-3 text-white">{title}</h1>
              <p className="text-lg text-white/90">{breadcrumbPath}</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="space-y-12"
        >
          {/* Overview Section */}
          {(overview || description) && (
            <div className="space-y-4">
              <h2 className="text-3xl font-bold text-cyan-700">Overview</h2>
              <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
                {overview || description}
              </p>
            </div>
          )}

          {/* Service Components Section */}
          {serviceComponents.length > 0 && (
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-cyan-700">Service Components</h2>
              <div className="space-y-4">
                {serviceComponents.map((component, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: idx * 0.1 }}
                    className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow"
                  >
                    <button
                      onClick={(e) => {
                        const nextEl = e.currentTarget.nextElementSibling;
                        if (nextEl) {
                          nextEl.classList.toggle('hidden');
                        }
                      }}
                      className="w-full px-4 sm:px-6 py-4 bg-cyan-50 hover:bg-cyan-100 transition-colors flex items-center justify-between"
                    >
                      <span className="font-semibold text-cyan-700 text-left">{component.title}</span>
                      <ChevronRight size={20} className="text-cyan-600 flex-shrink-0" />
                    </button>
                    <div className="hidden px-4 sm:px-6 py-4 bg-white text-gray-700 border-t border-gray-200">
                      {component.description}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* Key Benefits Section */}
          {keyBenefits.length > 0 && (
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-cyan-700">Key Benefits</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-cyan-50 rounded-lg p-6 sm:p-8">
                {keyBenefits.map((benefit, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: idx * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle className="w-5 h-5 text-cyan-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{benefit}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default ServiceDetailTemplate;
