import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Briefcase } from 'lucide-react';
import SEOHelmet from '../components/SEOHelmet';
import { seoConfig } from '../config/seoConfig';
import { AnimatedHeroBanner } from '../components/AnimatedHeroBanner';
import { AnimatedBackground } from '../components/AnimatedBackground';
import { FloatingElement } from '../components/FloatingElement';
import PageBanner from '../components/PageBanner';
import codeGif from '../assets/enterprise-development.gif';
import briefcaseGif from '../assets/strategic-consulting.gif';
import cloudGif from '../assets/cloud.gif';
import serverGif from '../assets/performance.gif';
import brainGif from '../assets/artificial-intelligence.gif';
import databaseGif from '../assets/data-collection.gif';
import targetGif from '../assets/project-management.gif';
import thunderGif from '../assets/thunder.gif';
import trendingGif from '../assets/growth.gif';

const ServicesPage = () => {
  const pageSEO = seoConfig.pages.services;
  const [hoveredCard, setHoveredCard] = useState(null);
  const allServices = [
    { title: 'IT Services', icon: null, gif: codeGif, link: '/it-services', category: 'Tech', description: 'Enterprise IT solutions for digital transformation' },
    { title: 'Consulting Services', icon: null, gif: briefcaseGif, link: '/consulting-services', category: 'Strategy', description: 'Strategic business consulting and advisory' },
    { title: 'Cloud Solutions', icon: null, gif: cloudGif, link: '/cloud-solutions', category: 'Cloud', description: 'Scalable cloud architecture and deployment' },
    { title: 'DevOps', icon: null, gif: serverGif, link: '/devops', category: 'Infrastructure', description: 'Modern DevOps practices and automation' },
    { title: 'AI & Machine Learning', icon: null, gif: brainGif, link: '/ai-ml', category: 'Innovation', description: 'AI-powered solutions and ML models' },
    { title: 'Data Analytics', icon: null, gif: databaseGif, link: '/data-analytics', category: 'Data', description: 'Data-driven insights and analytics' },
  ];

  const serviceCategories = [
    {
      icon: null,
      gif: targetGif,
      title: 'Strategic Services',
      description: 'Business consulting and strategic planning',
      count: '3 Services'
    },
    {
      icon: null,
      gif: thunderGif,
      title: 'Technology Services',
      description: 'IT solutions and digital transformation',
      count: '6 Services'
    },
    {
      icon: null,
      gif: trendingGif,
      title: 'Data Services',
      description: 'Analytics and data intelligence',
      count: '2 Services'
    }
  ];

  return (
    <>
      <SEOHelmet
        title={pageSEO.title}
        description={pageSEO.description}
        keywords={pageSEO.keywords}
        canonical={pageSEO.canonical}
        ogImage={pageSEO.image}
        ogType={pageSEO.type}
      />
      <div className="min-h-screen bg-white overflow-hidden">
      <PageBanner 
        title="Our Services" 
        subtitle="Comprehensive IT and consulting solutions to drive your digital transformation and business growth"
        icon={Briefcase}
      />

      {/* Service Categories */}
      <section className="py-32 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <span className="inline-block bg-cyan-100 text-cyan-700 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
              🎯 Service Categories
            </span>
            <h2 className="text-5xl md:text-6xl font-black text-cyan-900 mb-6">Organized by Focus Area</h2>
            <p className="text-xl text-cyan-700 max-w-3xl mx-auto">
              Easy navigation to the solutions you need
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {serviceCategories.map((category, idx) => {
              return (
                <FloatingElement key={idx} delay={idx} distance={20}>
                  <div
                    className="relative h-full group overflow-hidden"
                    style={{ animation: `fadeInUp 0.6s ease-out ${idx * 0.15}s both` }}
                  >
                    {/* Animated background */}
                    <div className="absolute inset-0 bg-gradient-to-br from-gray-500/20 to-transparent rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                    <div
                      className="relative bg-gradient-to-br from-gray-50 to-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform group-hover:-translate-y-4 group-hover:scale-105 overflow-hidden border-2 border-cyan-100 group-hover:border-cyan-500 p-8 text-center h-full flex flex-col justify-center"
                    >
                      {/* Icon container */}
                      <div className="w-20 h-20 rounded-2xl flex items-center justify-center flex-shrink-0 mx-auto mb-6 group-hover:scale-125 group-hover:-rotate-6 transition-all duration-300">
                        <img src={category.gif} alt={category.title} className="w-full h-full object-contain" />
                      </div>

                      {/* Content */}
                      <h3 className="text-xl sm:text-2xl font-bold text-cyan-900 mb-3 group-hover:text-cyan-700 transition-colors">{category.title}</h3>
                      <p className="text-sm sm:text-base text-cyan-700 mb-6 flex-grow">{category.description}</p>
                      <div className="h-1 w-12 bg-gradient-to-r from-gray-600 to-gray-400 mx-auto rounded-full mb-4 scale-0 group-hover:scale-100 transition-transform duration-300"></div>
                      <span className="inline-block bg-cyan-100 text-cyan-700 font-bold text-xs px-4 py-2 rounded-lg group-hover:bg-cyan-200 transition-colors">{category.count}</span>
                    </div>
                  </div>
                </FloatingElement>
              );
            })}
          </div>
        </div>
      </section>

      {/* All Services Grid */}
      <section className="py-32 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <span className="inline-block bg-cyan-100 text-cyan-700 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
              ⚡ Complete Portfolio
            </span>
            <h2 className="text-5xl md:text-6xl font-black text-cyan-900 mb-6">All Our Services</h2>
            <p className="text-xl text-cyan-700 max-w-3xl mx-auto">
              Explore comprehensive solutions tailored to your business needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {allServices.map((service, idx) => {
              const colors = [
                'from-cyan-700 to-cyan-800',
                'from-gray-600 to-cyan-700',
                'from-cyan-800 to-cyan-900'
              ];
              return (
                <Link
                  key={idx}
                  to={service.link}
                  className="group"
                  onMouseEnter={() => setHoveredCard(idx)}
                  onMouseLeave={() => setHoveredCard(null)}
                  style={{ animation: `fadeInUp 0.6s ease-out ${idx * 0.12}s both` }}
                >
                  <div className="relative h-full overflow-hidden rounded-2xl">
                    {/* Animated background gradient */}
                    <div className="absolute inset-0 bg-gradient-to-br from-gray-400/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl blur-xl"></div>

                    {/* Main card */}
                    <div className="relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform group-hover:-translate-y-3 overflow-hidden border-2 border-cyan-100 hover:border-cyan-500 h-full flex flex-col hover:scale-105">
                      {/* Header with gradient */}
                      <div className={`bg-gradient-to-br ${colors[idx % 3]} p-8 text-white relative overflow-hidden group-hover:scale-105 transition-transform duration-300`}>
                        {/* Animated background shapes */}
                        <div className="absolute inset-0 opacity-20">
                          <div className="absolute -top-8 -right-8 w-32 h-32 bg-white rounded-full blur-xl group-hover:animate-pulse"></div>
                          <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-white rounded-full blur-lg group-hover:animate-pulse" style={{ animationDelay: '0.5s' }}></div>
                        </div>

                        <div className="relative z-10 flex items-start justify-between">
                          <div>
                            <span className="text-xs sm:text-sm font-bold uppercase tracking-wider opacity-90 inline-block bg-white/20 px-3 py-1 rounded-full mb-2">{service.category}</span>
                            <h3 className="text-xl sm:text-2xl font-bold mt-3 leading-tight">{service.title}</h3>
                          </div>
                          <div className="w-9 h-9 flex items-center justify-center flex-shrink-0">
                            <img src={service.gif} alt={service.title} className="w-full h-full object-contain opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all" />
                          </div>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-6 sm:p-8 flex flex-col flex-grow">
                        <p className="text-sm sm:text-base text-cyan-700 mb-6 flex-grow">{service.description}</p>
                        <div className="flex items-center gap-2 text-cyan-600 font-bold group-hover:gap-4 transition-all text-sm sm:text-base">
                          Discover {service.title} <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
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
      `}</style>
      </div>
    </>
  );
};

export default ServicesPage;





