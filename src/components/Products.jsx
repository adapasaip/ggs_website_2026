import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ConsultingBannerBackground from './ConsultingBannerBackground';
import cloudImage from '../assets/innovativeSectionBG/cloud solutions.jpeg';
import dataImage from '../assets/innovativeSectionBG/Data management.jpeg';
import securityImage from '../assets/innovativeSectionBG/Data Analytics.jpeg';
import devopsImage from '../assets/innovativeSectionBG/devops.jpeg';
import analyticsImage from '../assets/innovativeSectionBG/analytic Engine.jpeg';
import aiImage from '../assets/innovativeSectionBG/Aritficial Intelligence.jpeg';

const Products = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const solutions = [
    {
      category: 'CLOUD',
      title: 'Cloud Solutions',
      description: 'Enterprise cloud infrastructure and services for scalable, secure operations',
      features: [
        'Multi-cloud support',
        'Auto-scaling',
        'High availability'
      ]
    },
    {
      category: 'DATA',
      title: 'Data Management Suite',
      description: 'Comprehensive data integration, warehousing, and analytics platform',
      features: [
        'Real-time processing',
        'Data governance',
        'Analytics'
      ]
    },
    {
      category: 'SECURITY',
      title: 'Security & Compliance',
      description: 'Advanced security platform with threat detection and risk management',
      features: [
        'Threat detection',
        'Compliance',
        'Risk management'
      ]
    },
    {
      category: 'DEVOPS',
      title: 'DevOps Platform',
      description: 'Complete CI/CD pipeline and infrastructure automation',
      features: [
        'Automation',
        'Monitoring',
        'Deployment'
      ]
    },
    {
      category: 'ANALYTICS',
      title: 'Analytics Engine',
      description: 'Business intelligence and advanced analytics platform',
      features: [
        'BI dashboards',
        'Predictive analytics',
        'Real-time insights'
      ]
    },
    {
      category: 'AI & ML',
      title: 'AI & ML Platform',
      description: 'Machine learning platform with pre-built models and tools',
      features: [
        'Pre-built models',
        'Auto ML',
        'Model training'
      ]
    }
  ];

  // Auto-advance carousel every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % solutions.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [solutions.length]);

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };
  return (
    <section className="py-12 md:py-16 lg:py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
      {/* Particle Background Animation */}
      <ConsultingBannerBackground />
      
      {/* Animated Background Decorations */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-slate-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-cyan-600 rounded-full mix-blend-multiply filter blur-3xl animate-blob" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Section */}
        <div className="text-center mb-8 md:mb-10 lg:mb-12">
          <span className="inline-block text-xs sm:text-sm font-bold text-cyan-400 uppercase tracking-widest px-4 py-2 bg-cyan-500/10 border border-cyan-400/30 rounded-full mb-4 md:mb-6">
            OUR SOLUTIONS
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white mb-4 md:mb-6 font-heading leading-tight">
            Innovative Technology Solutions
          </h2>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Comprehensive solutions crafted to transform your business and drive sustainable growth
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative flex items-center justify-center mb-6 md:mb-8 lg:mb-10">
          {/* Main Carousel */}
          <div className="w-full max-w-6xl overflow-hidden rounded-3xl">
            <div
              className="flex transition-all duration-700 ease-out"
              style={{
                transform: `translateX(-${currentIndex * 100}%)`
              }}
            >
              {solutions.map((solution, idx) => (
                <div
                  key={idx}
                  className="w-full flex-shrink-0 px-2 sm:px-4 py-2 animate-fade-in"
                >
                  {/* Card Container */}
                  <div className="relative overflow-hidden rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-700 group">
                    {/* Background Image with Dark Overlay */}
                    <div className="relative h-56 sm:h-64 md:h-72 lg:h-80">
                      <img
                        src={idx === 0 ? cloudImage : idx === 1 ? dataImage : idx === 2 ? securityImage : idx === 3 ? devopsImage : idx === 4 ? analyticsImage : aiImage}
                        alt={solution.title}
                        className="absolute inset-0 w-full h-full object-cover"
                        loading="lazy"
                      />
                      
                      {/* Multi-Layer Lighter Dark Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-r from-slate-900/50 via-slate-800/40 to-slate-900/45"></div>
                      <div className="absolute inset-0 bg-gradient-to-b from-slate-900/30 via-slate-800/20 to-slate-900/40"></div>
                      <div className="absolute inset-0 bg-black/15 group-hover:bg-black/10 transition-all duration-500"></div>

                      {/* Glowing Border */}
                      <div className="absolute inset-0 rounded-3xl border-2 border-cyan-400/30 group-hover:border-cyan-300/60 group-hover:shadow-2xl group-hover:shadow-cyan-500/30 transition-all duration-500 pointer-events-none"></div>

                      {/* Content Overlay */}
                      <div className="absolute inset-0 flex flex-col justify-between p-4 sm:p-6 md:p-8 lg:p-10 z-20">
                        {/* Top - Category Badge */}
                        <div className="flex justify-start">
                          <span className="inline-block text-xs sm:text-xs md:text-sm font-bold text-white uppercase tracking-widest px-3 sm:px-4 py-2 bg-cyan-500/20 backdrop-blur-md rounded-full border border-cyan-400/50 shadow-lg group-hover:bg-cyan-500/30 group-hover:border-cyan-300/70 group-hover:shadow-cyan-400/40 transition-all duration-500">
                            {solution.category}
                          </span>
                        </div>

                        {/* Middle - Title & Description */}
                        <div className="space-y-2 sm:space-y-3 md:space-y-4 transform group-hover:-translate-y-2 transition-transform duration-500">
                          <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-white drop-shadow-lg leading-tight group-hover:text-cyan-100 transition-colors duration-500 font-heading">
                            {solution.title}
                          </h3>
                          <p className="text-xs sm:text-sm md:text-base lg:text-lg text-gray-100 drop-shadow leading-relaxed group-hover:text-gray-50 transition-colors duration-500 max-w-2xl">
                            {solution.description}
                          </p>
                        </div>

                        {/* Bottom - Features & CTA */}
                        <div className="flex flex-col gap-2 sm:gap-3">
                          <div className="flex flex-wrap gap-1.5 sm:gap-2">
                            {solution.features.map((feature, fIdx) => (
                              <span
                                key={fIdx}
                                className="text-xs px-2 sm:px-2.5 py-1 sm:py-1.5 bg-cyan-400/20 text-cyan-100 rounded-full border border-cyan-400/60 backdrop-blur-md shadow-md hover:bg-cyan-400/30 hover:border-cyan-300/80 hover:shadow-lg hover:shadow-cyan-500/40 transition-all duration-500 font-semibold whitespace-nowrap"
                              >
                                {feature}
                              </span>
                            ))}
                          </div>
                          <Link
                            to="/products"
                            className="inline-flex items-center justify-center gap-1.5 px-4 sm:px-5 md:px-6 py-1.5 sm:py-2 md:py-2.5 bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-400 hover:to-cyan-500 text-white font-bold rounded-full border border-cyan-300/40 hover:border-cyan-200/60 backdrop-blur-md shadow-lg hover:shadow-2xl hover:shadow-cyan-500/50 transition-all duration-500 group/btn whitespace-nowrap text-xs sm:text-xs md:text-sm w-fit"
                          >
                            Learn More
                            <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Carousel Indicators */}
        <div className="flex justify-center items-center gap-1.5 sm:gap-2 md:gap-3 mb-8 sm:mb-10 md:mb-16 lg:mb-20">
          {solutions.map((_, idx) => (
            <button
              key={idx}
              onClick={() => goToSlide(idx)}
              className={`transition-all duration-500 rounded-full cursor-pointer ${
                idx === currentIndex
                  ? 'bg-cyan-400 w-2 h-2 sm:w-3 sm:h-3 md:w-3.5 md:h-3.5 lg:w-4 lg:h-4 shadow-lg shadow-cyan-400/60'
                  : 'bg-gray-500/40 hover:bg-gray-400/60 w-1.5 h-1.5 sm:w-2 sm:h-2 md:w-2.5 md:h-2.5 lg:w-3 lg:h-3'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center border-t border-gray-700/50 pt-6 sm:pt-8 md:pt-10 lg:pt-12">
          <p className="text-gray-300 text-xs sm:text-sm md:text-base lg:text-lg mb-4 sm:mb-6 md:mb-8 leading-relaxed px-2">
            Explore our full product suite and find the perfect solution for your organization
          </p>
          <Link
            to="/products"
            className="inline-flex items-center justify-center gap-1.5 px-5 sm:px-6 md:px-8 py-2 sm:py-2.5 md:py-3 bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-400 hover:to-cyan-500 text-white font-bold rounded-full border border-cyan-300/40 hover:border-cyan-200/60 shadow-lg hover:shadow-2xl hover:shadow-cyan-500/50 transition-all duration-500 group text-xs sm:text-sm md:text-base"
          >
            View All Products
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }

        .animate-fade-in {
          animation: fadeIn 0.6s ease-out;
        }

        .animate-blob {
          animation: blob 7s infinite;
        }
      `}</style>
    </section>
  );
};

export default Products;

