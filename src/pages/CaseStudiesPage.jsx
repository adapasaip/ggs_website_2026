import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp, Zap, BarChart3 } from 'lucide-react';
import { AnimatedBackground } from '../components/AnimatedBackground';
import capitalMarketImage from '../assets/casestudy/capital market homepage.png';
import digitalMarketingImage from '../assets/casestudy/digital markerting homepage.png';
import regulatoryReportImage from '../assets/casestudy/regulatory report homepage.png';

const CaseStudiesPage = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const caseStudies = [
    {
      id: 1,
      title: 'Capital Market Trading Platform',
      industry: 'Capital Market',
      company: 'Global Investment Banking Corp',
      challenge: 'Complex trade pricing and capture requiring real-time processing across multiple venues',
      solution: 'Implemented unified trade lifecycle management platform with pre/post-trade solutions',
      
      icon: BarChart3,
      imageUrl: capitalMarketImage,
      color: 'from-teal-500 to-teal-600',
      link: '/case-studies/capital-market'
    },
    {
      id: 2,
      title: 'Digital Marketing Intelligence',
      industry: 'Digital Marketing',
      company: 'Digital Commerce Solutions Inc',
      challenge: 'Fragmented marketing data with limited visibility into campaign ROI across channels',
      solution: 'Built integrated marketing analytics dashboard with real-time performance tracking',
     
      icon: TrendingUp,
      imageUrl: digitalMarketingImage,
      color: 'from-teal-500 to-teal-600',
      link: '/case-studies/digital-marketing'
    },
    {
      id: 3,
      title: 'Regulatory Reporting Automation',
      industry: 'Regulatory Reporting',
      company: 'Financial Compliance Services Ltd',
      challenge: 'Manual regulatory reporting causing compliance gaps and operational inefficiencies',
      solution: 'Automated end-to-end regulatory reporting with real-time compliance monitoring',
     
      icon: Zap,
      imageUrl: regulatoryReportImage,
      color: 'from-teal-500 to-teal-600',
      link: '/case-studies/regulatory-reporting'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-cyan-50 via-cyan-100 to-white overflow-hidden">
      <Helmet>
        <title>Case Studies - Gagellan</title>
        <meta name="description" content="Explore our successful project implementations and case studies" />
      </Helmet>
      
      <AnimatedBackground variant="primary" />

      {/* Hero Section - Compact Design */}
      <div className="relative w-full py-16 md:py-20 pt-20 md:pt-24 px-4 sm:px-6 lg:px-8 flex items-center justify-center bg-gradient-to-br from-cyan-50 via-white to-cyan-50">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-40 right-1/4 w-96 h-96 bg-cyan-200 rounded-full mix-blend-multiply filter blur-3xl opacity-15 animate-blob" style={{animationDelay: '0s'}}></div>
          <div className="absolute -bottom-40 left-0 w-96 h-96 bg-cyan-100 rounded-full mix-blend-multiply filter blur-3xl opacity-15 animate-blob" style={{animationDelay: '2s'}}></div>
        </div>
        <div className="max-w-4xl mx-auto w-full relative z-10 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-gray-900 mb-3">
            Our Success
            <span className="block bg-gradient-to-r from-cyan-600 via-cyan-500 to-cyan-400 bg-clip-text text-transparent">
              Stories
            </span>
          </h1>
          <p className="text-base md:text-lg text-gray-700 max-w-2xl mx-auto">
            Discover how we've helped businesses achieve their goals through innovative solutions
          </p>
        </div>
      </div>

      

      {/* Case Studies Grid */}
      <section className="w-full py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-cyan-50\">
        <div className="max-w-7xl mx-auto w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {caseStudies.map((study, idx) => {
              const Icon = study.icon;
              const isHovered = hoveredIndex === idx;
              return (
                <Link 
                  key={study.id} 
                  to={study.link} 
                  className="group h-full"
                  onMouseEnter={() => setHoveredIndex(idx)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  <motion.div 
                    className="h-full bg-white/80 backdrop-blur-md rounded-2xl overflow-hidden border-2 border-cyan-100/50 hover:border-cyan-400/80 hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 flex flex-col relative"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.5, delay: idx * 0.15, type: 'spring', stiffness: 100 }}
                    viewport={{ once: true, amount: 0.2 }}
                    style={{
                      backgroundColor: isHovered ? 'rgba(255, 255, 255, 0.95)' : 'rgba(255, 255, 255, 0.8)'
                    }}
                  >
                    {/* Image Background Header */}
                    <div className={`relative overflow-hidden group-hover:shadow-lg transition-all duration-500 h-40 sm:h-44 md:h-48 lg:h-40 bg-gradient-to-br ${study.color}`}>
                      {/* Image Background */}
                      <img
                        src={study.imageUrl}
                        alt={study.title}
                        className="absolute inset-0 w-full h-full object-cover"
                        loading="lazy"
                      />
                      
                      {/* Light Gradient Overlay */}
                      <div className={`absolute inset-0 bg-gradient-to-br ${study.color} opacity-30 group-hover:opacity-20 transition-opacity duration-500`}></div>

                      {/* Animated Background Icons */}
                      <div className="absolute inset-0 opacity-15 group-hover:opacity-25 transition-opacity">
                        <Icon size={80} className="text-white absolute -top-8 -right-8 group-hover:scale-110 transition-transform duration-500 md:scale-75" />
                      </div>
                      <div className="absolute inset-0 opacity-15 group-hover:opacity-25 transition-opacity">
                        <TrendingUp size={80} className="text-white absolute -bottom-8 -left-8 group-hover:scale-110 transition-transform duration-500 md:scale-75" />
                      </div>
                      
                      {/* Result Badge */}
                      <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-xl border border-white/40 rounded-lg px-3 py-2 group-hover:bg-white/30 transition-all duration-300">
                        <p className="text-xs font-bold text-white">{study.result}</p>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6 sm:p-7 md:p-8 flex flex-col flex-grow">
                      {/* Industry Tag */}
                      <div className="mb-4">
                        <span className="inline-block px-3 py-1 bg-gradient-to-r from-cyan-100 to-blue-100 text-cyan-700 text-xs font-bold rounded-full uppercase tracking-wide mb-3 group-hover:shadow-md transition-all">{study.industry}</span>
                        
                        {/* Title */}
                        <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mt-2 group-hover:text-cyan-600 transition-colors duration-300 leading-snug">{study.title}</h3>
                        
                        {/* Client */}
                        <p className="text-gray-600 text-xs sm:text-sm mt-1.5 md:mt-2 font-medium">{study.company}</p>
                      </div>

                      {/* Challenge & Solution with Icons */}
                      <div className="space-y-3 md:space-y-4 mb-5 md:mb-6 flex-grow">
                        <div className="group/challenge relative pl-3 md:pl-4 border-l-2 border-cyan-400 group-hover:border-cyan-500 transition-colors">
                          <p className="text-xs font-bold text-cyan-600 uppercase tracking-wide">Challenge</p>
                          <p className="text-gray-700 text-xs md:text-sm mt-1 leading-relaxed">{study.challenge}</p>
                        </div>
                        <div className="group/solution relative pl-3 md:pl-4 border-l-2 border-blue-400 group-hover:border-blue-500 transition-colors">
                          <p className="text-xs font-bold text-blue-600 uppercase tracking-wide">Solution</p>
                          <p className="text-gray-700 text-xs md:text-sm mt-1 leading-relaxed">{study.solution}</p>
                        </div>
                      </div>

                      {/* CTA with Animation */}
                      <div className="flex items-center gap-2 md:gap-3 text-cyan-600 font-semibold group-hover:gap-4 group-hover:text-cyan-700 transition-all duration-300">
                        <span className="text-sm md:text-base">Read Case Study</span>
                        <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
                      </div>
                    </div>
                  </motion.div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-cyan-500 to-cyan-600 relative overflow-hidden border-t border-cyan-300">
        <div className="max-w-4xl mx-auto w-full text-center">
          <h2 className="text-3xl md:text-5xl font-black text-white mb-6">
            Ready to Write Your Success Story?
          </h2>
          <p className="text-lg text-cyan-50 mb-8">
            Let's discuss how we can help achieve your business goals
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-cyan-600 font-bold rounded-lg hover:shadow-2xl hover:scale-105 transition-all"
          >
            Schedule Consultation <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        html {
          scroll-behavior: smooth;
        }
      `}</style>
    </div>
  );
};

export default CaseStudiesPage;







