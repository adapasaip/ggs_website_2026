import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, CheckCircle, Globe, ArrowRight } from 'lucide-react';
import SEOHelmet from '../components/SEOHelmet';
import { seoConfig } from '../config/seoConfig';
import PageBanner from '../components/PageBanner';
import innovationGif from '../assets/innovation.gif';
import talentGif from '../assets/talent.gif';
import globalSolutionGif from '../assets/global-solution.gif';
import performanceGif from '../assets/performance.gif';
import missionGif from '../assets/strategic-consulting.gif';
import visionGif from '../assets/eye-vision.gif';
import integrityGif from '../assets/check.gif';
import excellenceGif from '../assets/rocket.gif';
import innovationValueGif from '../assets/innovation.gif';
import accountabilityGif from '../assets/clipboard-checklist.gif';
import globalGif from '../assets/global-solution.gif';
import launchGif from '../assets/launch.gif';
import reportGif from '../assets/report.gif';
import teamGif from '../assets/team.gif';

const AboutPage = () => {
  const pageSEO = seoConfig.pages.about;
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
      <div className="min-h-screen bg-white">
      <PageBanner 
        title="About Gagellan" 
        subtitle="Leading the digital transformation journey with innovative technology solutions"
      />

      {/* Company Story with Image Grid */}
      <section className="py-16 md:py-32 bg-gradient-to-b from-white to-cyan-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            {/* Left: Story Content */}
            <div style={{ animation: 'fadeInUp 0.8s ease-out' }}>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-400/20 border border-cyan-400/50 rounded-full mb-6">
                <Sparkles size={16} className="text-cyan-600" />
                <span className="text-sm font-semibold text-cyan-600">Our Journey</span>
              </div>
              <h2 className="text-4xl sm:text-5xl font-black text-cyan-900 mb-6">Our <span className="bg-gradient-to-r from-cyan-600 to-cyan-700 bg-clip-text text-transparent">Story</span></h2>
              
              <div className="space-y-4 text-base sm:text-lg text-cyan-700 leading-relaxed">
                <p>
                  Gagellan Global Solutions is a technology-focused company delivering next-generation IT services and AI development solutions to enterprises across diverse industries.
                </p>
                <p>
                  Founded with a bold vision to modernize enterprise systems, we've evolved into a trusted provider of digital transformation services spanning Capital Markets, Risk Management, Treasury Management, Supply Chain, and CRM.
                </p>
                <p>
                  We specialize in delivering transaction-focused IT services and AI-enabled platforms that align with clients' strategic goals and drive measurable business impact.
                </p>
              </div>


            </div>

            {/* Right: GIF Cards */}
            <div className="grid grid-cols-2 gap-4 sm:gap-6" style={{ animation: 'fadeInUp 0.8s ease-out 0.2s both' }}>
              <div className="bg-white rounded-2xl p-4 sm:p-8 border-2 border-cyan-100 hover:border-cyan-400 hover:shadow-xl transition-all text-center group">
                <div className="w-24 h-24 sm:w-28 sm:h-28 mx-auto mb-4 flex items-center justify-center">
                  <img src={innovationGif} alt="Innovation" className="w-full h-full object-contain" />
                </div>
                <h4 className="font-bold text-cyan-900 group-hover:text-cyan-600 transition-colors text-sm sm:text-base">Innovation First</h4>
              </div>
              <div className="bg-white rounded-2xl p-4 sm:p-8 border-2 border-cyan-100 hover:border-cyan-400 hover:shadow-xl transition-all text-center group">
                <div className="w-24 h-24 sm:w-28 sm:h-28 mx-auto mb-4 flex items-center justify-center">
                  <img src={talentGif} alt="Talent" className="w-full h-full object-contain" />
                </div>
                <h4 className="font-bold text-cyan-900 group-hover:text-cyan-600 transition-colors text-sm sm:text-base">Best Talent</h4>
              </div>
              <div className="bg-white rounded-2xl p-4 sm:p-8 border-2 border-cyan-100 hover:border-cyan-400 hover:shadow-xl transition-all text-center group">
                <div className="w-24 h-24 sm:w-28 sm:h-28 mx-auto mb-4 flex items-center justify-center">
                  <img src={globalSolutionGif} alt="Global" className="w-full h-full object-contain" />
                </div>
                <h4 className="font-bold text-cyan-900 group-hover:text-cyan-600 transition-colors text-sm sm:text-base">Global Reach</h4>
              </div>
              <div className="bg-white rounded-2xl p-4 sm:p-8 border-2 border-cyan-100 hover:border-cyan-400 hover:shadow-xl transition-all text-center group">
                <div className="w-24 h-24 sm:w-28 sm:h-28 mx-auto mb-4 flex items-center justify-center">
                  <img src={performanceGif} alt="Performance" className="w-full h-full object-contain" />
                </div>
                <h4 className="font-bold text-cyan-900 group-hover:text-cyan-600 transition-colors text-sm sm:text-base">Performance</h4>
              </div>
            </div>
          </div>

          {/* Mission & Vision - Enhanced Layout */}
          <div className="grid md:grid-cols-2 gap-6 md:gap-8 lg:gap-10">
            {[
              { gif: missionGif, title: 'Mission', desc: 'To harness emerging technologies and deliver tailored solutions that enable faster decision-making, better risk management, improved productivity, and stronger customer engagement.' },
              { gif: visionGif, title: 'Vision', desc: 'To become a world-class provider of integrated enterprise IT and AI-powered platforms, serving as a strategic partner to businesses embracing digital transformation.' }
            ].map((item, idx) => {
              return (
                <div
                  key={idx}
                  className="group relative"
                  style={{ animation: `fadeInUp 0.8s ease-out ${0.3 + idx * 0.15}s both` }}>
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-transparent rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative bg-gradient-to-br from-cyan-50 to-white rounded-2xl p-6 sm:p-10 border-2 border-cyan-200 group-hover:border-cyan-500 shadow-lg hover:shadow-2xl transition-all duration-300 group-hover:scale-105 h-full overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-cyan-200/20 to-transparent rounded-full blur-2xl group-hover:scale-150 transition-transform duration-300"></div>

                    <div className="relative z-10">
                      <div className="rounded-xl w-fit mb-5 group-hover:scale-110 group-hover:-rotate-6 transition-all duration-300">
                        <img src={item.gif} alt={item.title} className="w-12 h-12 sm:w-16 sm:h-16 object-contain" />
                      </div>
                      <h3 className="font-black text-2xl sm:text-3xl text-cyan-900 mb-4">{item.title}</h3>
                      <p className="text-sm sm:text-base text-cyan-700 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Core Values - Enhanced Grid */}
      <section className="py-16 md:py-32 bg-gradient-to-b from-cyan-50 to-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-400 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-300 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 md:mb-20">
            <h2 className="text-4xl sm:text-5xl font-black text-cyan-900 mb-4 leading-tight">
              Core <span className="bg-gradient-to-r from-cyan-600 to-cyan-700 bg-clip-text text-transparent">Values</span>
            </h2>
            <p className="text-base sm:text-lg text-cyan-700 max-w-2xl mx-auto">The principles that guide every decision and action we take</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
            {[
              { gif: integrityGif, title: 'Integrity', desc: 'Transparent and ethical business practices in all relationships' },
              { gif: excellenceGif, title: 'Excellence', desc: 'Commitment to delivering superior quality in every solution' },
              { gif: innovationValueGif, title: 'Innovation', desc: 'Continuously exploring emerging technologies and approaches' },
              { gif: accountabilityGif, title: 'Accountability', desc: 'Taking responsibility for results and client success' }
            ].map((value, idx) => {
              return (
                <div
                  key={idx}
                  className="group relative"
                  style={{ animation: `fadeInUp 0.6s ease-out ${idx * 0.15}s both` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-transparent rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative bg-gradient-to-br from-white to-cyan-50 rounded-2xl p-4 sm:p-6 lg:p-8 border-2 border-cyan-200 hover:border-cyan-500 shadow-lg hover:shadow-2xl transition-all duration-300 group-hover:scale-105 group-hover:-translate-y-3 h-full overflow-hidden">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-200/30 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-300 -mr-8 -mt-8"></div>
                    <div className="relative z-10">
                      <div className="rounded-xl w-fit mb-4 group-hover:scale-110 group-hover:-rotate-6 transition-all duration-300">
                        <img src={value.gif} alt={value.title} className="w-10 h-10 sm:w-12 sm:h-12 object-contain" />
                      </div>
                      <h3 className="font-black text-lg sm:text-xl text-cyan-900 mb-2">{value.title}</h3>
                      <p className="text-xs sm:text-sm text-cyan-700 leading-relaxed">{value.desc}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Leadership Philosophy Section */}
      <section className="py-16 md:py-32 bg-cyan-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-black text-cyan-900 mb-4">Leadership <span className="bg-gradient-to-r from-cyan-600 to-cyan-700 bg-clip-text text-transparent">Philosophy</span></h2>
            <p className="text-base sm:text-lg text-cyan-700 max-w-2xl mx-auto">Core principles guiding our management approach</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: innovationGif,
                title: 'Innovation First',
                description: 'We foster a culture of continuous innovation and encourage creative thinking at all levels of the organization.'
              },
              {
                icon: talentGif,
                title: 'People-Centric',
                description: 'Our teams are our greatest asset. We invest in their growth, well-being, and career development.'
              },
              {
                icon: performanceGif,
                title: 'Results-Driven',
                description: 'We set ambitious goals and empower our teams to achieve excellence through collaboration and accountability.'
              }
            ].map((value, idx) => {
              return (
                <div
                  key={idx}
                  className="group relative"
                  style={{ animation: `fadeInUp 0.6s ease-out ${idx * 0.15}s both` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-transparent rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative bg-gradient-to-br from-white to-cyan-50 rounded-2xl p-6 sm:p-8 border-2 border-cyan-200 hover:border-cyan-500 shadow-lg hover:shadow-2xl transition-all duration-300 group-hover:scale-105 group-hover:-translate-y-3 h-full overflow-hidden">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-200/30 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-300 -mr-8 -mt-8"></div>
                    <div className="relative z-10">
                      <div className="w-fit mb-4 group-hover:scale-110 group-hover:-rotate-6 transition-all duration-300">
                        <img src={value.icon} alt={value.title} className="w-12 h-12 sm:w-14 sm:h-14 object-contain" />
                      </div>
                      <h3 className="font-black text-xl sm:text-2xl text-cyan-900 mb-3">{value.title}</h3>
                      <p className="text-sm sm:text-base text-cyan-700 leading-relaxed">{value.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-black text-cyan-900 mb-4">Why Choose <span className="bg-gradient-to-r from-cyan-600 to-cyan-700 bg-clip-text text-transparent">Gagellan</span></h2>
            <p className="text-lg text-cyan-700 max-w-2xl mx-auto">We bring expertise, innovation, and commitment to every partnership</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-10">
            {[
              { gif: globalGif, title: 'Global Expertise', desc: 'Serving clients across continents with proven methodologies and local market understanding' },
              { gif: launchGif, title: 'Rapid Deployment', desc: 'Fast-track implementation timelines without compromising on quality or innovation' },
              { gif: reportGif, title: 'Measurable Results', desc: 'Delivering tangible ROI and business transformation within the first 90 days' },
              { gif: teamGif, title: 'Expert Team', desc: 'Access to industry veterans with 13+ years of experience in enterprise solutions' }
            ].map((item, idx) => {
              return (
                <div key={idx} className="flex flex-col sm:flex-row gap-4 sm:gap-6 group" style={{ animation: `fadeInUp 0.6s ease-out ${idx * 0.12}s both` }}>
                  <div className="flex-shrink-0 mx-auto sm:mx-0">
                    <div className="flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-xl text-white group-hover:scale-110 transition-transform">
                      <img src={item.gif} alt={item.title} className="w-full h-full object-contain" />
                    </div>
                  </div>
                  <div className="flex-1 text-center sm:text-left">
                    <h3 className="text-lg sm:text-xl font-black text-cyan-900 mb-2 group-hover:text-cyan-600 transition-colors">{item.title}</h3>
                    <p className="text-sm sm:text-base text-cyan-700 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-black text-cyan-900 mb-6">Ready to Transform Your Business?</h2>
          <p className="text-xl text-cyan-700 mb-10 leading-relaxed">
            Join hundreds of enterprises that have already partnered with Gagellan for their digital transformation journey.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-cyan-400 text-white font-bold rounded-full hover:shadow-2xl hover:scale-105 transition-all uppercase text-sm whitespace-nowrap">
              Get Started <ArrowRight size={18} />
            </Link>
            <Link to="/products?tab=solutions" className="inline-flex items-center justify-center gap-3 px-8 py-4 border-2 border-cyan-400 text-cyan-400 font-bold rounded-full hover:bg-cyan-50 transition-all uppercase text-sm whitespace-nowrap">
              Explore Solutions <ArrowRight size={18} />
            </Link>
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

export default AboutPage;








