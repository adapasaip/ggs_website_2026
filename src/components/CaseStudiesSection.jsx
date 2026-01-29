import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp, Zap, BarChart3 } from 'lucide-react';
import capitalMarketImage from '../assets/casestudy/capital market homepage.png';
import digitalMarketingImage from '../assets/casestudy/digital markerting homepage.png';
import regulatoryReportImage from '../assets/casestudy/regulatory report homepage.png';

const CaseStudiesSection = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const caseStudies = [
    {
      title: 'Capital Market Trading Platform',
      client: 'Global Investment Banking Corp',
      industry: 'Capital Market',
      challenge: 'Complex trade pricing and capture requiring real-time processing across multiple venues',
      solution: 'Implemented unified trade lifecycle management platform with pre/post-trade solutions',
      color: 'from-teal-500 to-teal-600',
      icon: BarChart3,
      imageUrl: capitalMarketImage,
      link: '/case-studies/capital-market'
    },
    {
      title: 'Digital Marketing Intelligence',
      client: 'Digital Commerce Solutions Inc',
      industry: 'Digital Marketing',
      challenge: 'Fragmented marketing data with limited visibility into campaign ROI across channels',
      solution: 'Built integrated marketing analytics dashboard with real-time performance tracking',
      color: 'from-teal-500 to-teal-600',
      icon: TrendingUp,
      imageUrl: digitalMarketingImage,
      link: '/case-studies/digital-marketing'
    },
    {
      title: 'Regulatory Reporting Automation',
      client: 'Financial Compliance Services Ltd',
      industry: 'Regulatory Reporting',
      challenge: 'Manual regulatory reporting causing compliance gaps and operational inefficiencies',
      solution: 'Automated end-to-end regulatory reporting with real-time compliance monitoring',
      color: 'from-teal-500 to-teal-600',
      icon: Zap,
      imageUrl: regulatoryReportImage,
      link: '/case-studies/regulatory-reporting'
    },
  ];

  return (
    <section className="py-16 md:py-24 lg:py-32 bg-gradient-to-b from-white via-cyan-50/30 to-white relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-10 right-1/4 w-96 h-96 bg-cyan-200/20 rounded-full blur-3xl animate-blob"></div>
        <div className="absolute bottom-10 left-1/4 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl animate-blob" style={{animationDelay: '2s'}}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Enhanced Header with Animation */}
        <div className="text-center mb-12 md:mb-16 lg:mb-20">
          <div className="inline-block mb-3 md:mb-4 px-3 md:px-4 py-1.5 md:py-2 bg-cyan-100 rounded-full border border-cyan-300">
            <span className="text-xs md:text-sm font-bold text-cyan-700 uppercase tracking-widest">SUCCESS STORIES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-black mb-3 md:mb-4 lg:mb-6 font-heading animate-fade-in">Featured Case Studies</h2>
          <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed animate-fade-in" style={{animationDelay: '0.1s'}}>Real-world transformations delivering measurable business impact</p>
        </div>

        {/* Case Studies Grid with Staggered Animation */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {caseStudies.map((study, idx) => {
            const Icon = study.icon;
            const isHovered = hoveredIndex === idx;
            return (
              <Link 
                key={idx} 
                to={study.link} 
                className="group h-full"
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div 
                  className="h-full bg-white/80 backdrop-blur-md rounded-2xl overflow-hidden border-2 border-cyan-100/50 hover:border-cyan-400/80 hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 flex flex-col relative"
                  style={{
                    animation: `slideUpIn 0.6s ease-out ${idx * 0.15}s backwards`,
                    backgroundColor: isHovered ? 'rgba(255, 255, 255, 0.95)' : 'rgba(255, 255, 255, 0.85)'
                  }}
                >
                  {/* Image Background Header - Responsive Height */}
                  <div className={`relative overflow-hidden group-hover:shadow-lg transition-all duration-500 h-40 sm:h-44 md:h-48 lg:h-40 bg-gradient-to-br ${study.color}`}>
                    {/* Image Background */}
                    <img
                      src={study.imageUrl}
                      alt={study.title}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    
                    {/* Light Teal Gradient Overlay - Lighter to show image better */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${study.color} opacity-30 group-hover:opacity-20 transition-opacity duration-500`}></div>

                    {/* Animated Background Icons */}
                    <div className="absolute inset-0 opacity-15 group-hover:opacity-25 transition-opacity">
                      <Icon size={80} className="text-white absolute -top-8 -right-8 group-hover:scale-110 transition-transform duration-500 md:scale-75" />
                    </div>
                    <div className="absolute inset-0 opacity-15 group-hover:opacity-25 transition-opacity">
                      <TrendingUp size={80} className="text-white absolute -bottom-8 -left-8 group-hover:scale-110 transition-transform duration-500 md:scale-75" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5 sm:p-6 md:p-8 flex flex-col flex-grow">
                    {/* Industry Tag */}
                    <div className="mb-4 md:mb-5">
                      <span className="inline-block px-2.5 sm:px-3 py-1 bg-gradient-to-r from-cyan-100 to-blue-100 text-cyan-700 text-xs font-bold rounded-full uppercase tracking-wide mb-2 md:mb-3 group-hover:shadow-md transition-all">{study.industry}</span>
                      
                      {/* Title */}
                      <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mt-2 group-hover:text-cyan-600 transition-colors duration-300 leading-snug">{study.title}</h3>
                      
                      {/* Client */}
                      <p className="text-gray-600 text-xs sm:text-sm md:text-sm mt-1.5 md:mt-2 font-medium">{study.client}</p>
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
                </div>
              </Link>
            );
          })}
        </div>

        {/* Enhanced View All CTA */}
        <div className="text-center mt-16 md:mt-20 lg:mt-24">
          <Link
            to="/case-studies"
            className="inline-flex items-center justify-center gap-2 md:gap-3 px-6 sm:px-8 md:px-10 py-2.5 sm:py-3 md:py-3.5 bg-gradient-to-r from-cyan-600 to-teal-600 text-white font-semibold text-sm md:text-base rounded-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 hover:from-cyan-700 hover:to-teal-700 border border-cyan-400/30 hover:border-cyan-300/60"
          >
            View All Case Studies <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>

      <style>{`
        @keyframes slideUpIn {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes animate-fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        .animate-fade-in {
          animation: animate-fade-in 0.6s ease-out forwards;
        }
      `}</style>
    </section>
  );
};

export default CaseStudiesSection;

