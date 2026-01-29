import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Home, ChevronRight } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import ConsultingBannerBackground from '../components/ConsultingBannerBackground';
import PageBanner from '../components/PageBanner';
import itServicesBannerImg from '../assets/headerbanners/it services no bg.png';
import brainGif from '../assets/artificial-intelligence.gif';
import trendingGif from '../assets/growth.gif';
import shieldGif from '../assets/blockchain.gif';
import cloudGif from '../assets/cloud.gif';
import serverGif from '../assets/performance.gif';
import databaseGif from '../assets/data-collection.gif';
import codeGif from '../assets/enterprise-development.gif';
import helpGif from '../assets/helpdesk.gif';
import thunderGif from '../assets/thunder.gif';
import devopsGif from '../assets/performance.gif';
import strategyGif from '../assets/strategic-consulting.gif';
import supportGif from '../assets/team.gif';
import assessmentGif from '../assets/strategic-consulting.gif';
import chartGif from '../assets/report.gif';

const ITServicesPage = () => {
  const itServices = [
    {
      title: 'Artificial Intelligence',
      category: 'AI & ML',
      gif: brainGif,
      description: 'Intelligent AI-driven systems and automation platforms',
      link: '/itservices/artificialintelligence'
    },
    {
      title: 'Business Intelligence',
      category: 'Analytics',
      gif: trendingGif,
      description: 'Advanced analytics and insights for data-driven decisions',
      link: '/itservices/businessintelligence'
    },
    {
      title: 'Blockchain Solutions',
      category: 'Security',
      gif: shieldGif,
      description: 'Secure, transparent, and tamper-proof systems',
      link: '/itservices/blockchain'
    },
    {
      title: 'Cloud Solutions',
      category: 'Infrastructure',
      gif: cloudGif,
      description: 'Secure, scalable, and high-performance cloud infrastructure',
      link: '/itservices/cloud'
    },
    {
      title: 'ERP Solutions',
      category: 'Enterprise',
      gif: serverGif,
      description: 'Flexible, customized enterprise resource planning systems',
      link: '/itservices/erp'
    },
    {
      title: 'DevOps Solutions',
      category: 'Operations',
      gif: devopsGif,
      description: 'Continuous integration and deployment excellence',
      link: '/devops'
    }
  ];

  const serviceCategories = [
    {
      gif: strategyGif,
      title: 'IT Strategy & Assessment',
      description: 'Technology roadmaps and infrastructure assessments'
    },
    {
      gif: codeGif,
      title: 'Application Development',
      description: 'Custom and packaged application solutions'
    },
    {
      gif: cloudGif,
      title: 'Cloud & Migration',
      description: 'Cloud adoption and legacy system modernization'
    },
    {
      gif: supportGif,
      title: 'Support & Operations',
      description: 'Managed services and technical support'
    },
    {
      gif: thunderGif,
      title: 'Performance Optimization',
      description: 'System tuning and efficiency improvements'
    },
    {
      gif: chartGif,
      title: 'Digital Transformation',
      description: 'End-to-end digital innovation and enablement'
    }
  ];

  return (
    <div className="min-h-screen pt-16">
      <Helmet>
        <title>IT Services - Gagellan Global Solutions</title>
        <meta name="description" content="Enterprise IT services including cloud, AI, blockchain, ERP, data analytics, and more." />
      </Helmet>

      <PageBanner
        title="IT Services"
        subtitle="Comprehensive IT solutions and digital transformation services to accelerate innovation, improve operational efficiency, and drive measurable business value"
        bannerImage={itServicesBannerImg}
      />

      {/* Core IT Services */}
      <section className="py-20 bg-gradient-to-br from-cyan-50 via-white to-cyan-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-heading font-bold mb-16 text-center text-cyan-900">Our IT Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {itServices.map((service, index) => (
              <Link
                to={service.link}
                key={index}
                className="group h-full no-underline"
                aria-label={`Go to ${service.title} page`}
              >
                <div className="bg-white/10 backdrop-blur-xl p-8 rounded-2xl hover:bg-white/20 transition-all duration-500 border border-white/30 shadow-xl hover:shadow-2xl hover:border-white/40 h-full flex flex-col hover:transform hover:-translate-y-2">
                  <div className="w-14 h-14 rounded-lg flex items-center justify-center flex-shrink-0 mb-4">
                    <img src={service.gif} alt={service.title} className="w-full h-full object-contain" />
                  </div>
                  <p className="text-xs font-semibold text-cyan-600 uppercase tracking-wider mb-2">{service.category}</p>
                  <h3 className="text-lg font-heading font-bold mb-3 text-cyan-900 group-hover:text-cyan-600 transition-colors">{service.title}</h3>
                  <p className="text-cyan-700/70 text-sm leading-relaxed flex-grow">{service.description}</p>
                  <div className="inline-flex items-center gap-2 text-cyan-600 font-semibold mt-4 group-hover:gap-3 transition-all group-hover:text-cyan-700">
                    Explore <ArrowRight size={16} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Service Delivery Model */}
      <section className="py-20 bg-gradient-to-br from-cyan-50/50 via-white to-cyan-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-heading font-bold mb-16 text-center text-cyan-900">Service Delivery Model</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {serviceCategories.map((category, idx) => (
              <div
                key={idx}
                className="bg-white/50 backdrop-blur-xl border-2 border-white/30 rounded-2xl p-8 hover:bg-white/60 transition-all duration-500 group hover:shadow-lg hover:-translate-y-2"
              >
                <div className="w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <img src={category.gif} alt={category.title} className="w-full h-full object-contain" />
                </div>
                <h3 className="text-lg font-heading font-bold mb-3 text-cyan-900 text-center group-hover:text-cyan-600 transition-colors">{category.title}</h3>
                <p className="text-cyan-700/70 text-sm leading-relaxed text-center">{category.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold text-cyan-900 mb-4">Why Choose Our IT Services</h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Proven expertise, cutting-edge technology, and dedicated support
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Expert Team',
                description: 'Certified professionals with deep expertise in latest technologies and best practices'
              },
              {
                title: 'Proven Track Record',
                description: 'Successful implementations across 500+ enterprise clients in diverse industries'
              },
              {
                title: '24/7 Support',
                description: 'Continuous monitoring, support, and optimization to ensure peak performance'
              }
            ].map((feature, idx) => (
              <div key={idx} className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-8 border border-cyan-200 hover:border-cyan-400 hover:shadow-lg transition-all">
                <h3 className="text-2xl font-bold text-cyan-900 mb-4">{feature.title}</h3>
                <p className="text-gray-700 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-cyan-600 to-cyan-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-heading font-bold text-white mb-6">Ready to Accelerate Your Digital Journey?</h2>
          <p className="text-xl text-white/90 mb-8">
            Partner with us to leverage cutting-edge technology and unlock new business opportunities
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 bg-white text-cyan-600 px-8 py-4 rounded-lg font-bold hover:bg-cyan-50 transition-all group"
            >
              Start Your Journey <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/case-studies"
              className="inline-flex items-center justify-center gap-2 border-2 border-white text-white px-8 py-4 rounded-lg font-bold hover:bg-white/10 transition-all group"
            >
              View Case Studies
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ITServicesPage;







