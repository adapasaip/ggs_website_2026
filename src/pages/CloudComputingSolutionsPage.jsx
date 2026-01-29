import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowRight, Cloud, Lock, Zap, Database, Globe, Cpu } from 'lucide-react';
import { AnimatedBackground } from '../components/AnimatedBackground';

const CloudComputingSolutionsPage = () => {
  const services = [
    {
      icon: Cloud,
      title: 'Multi-Cloud Strategy',
      description: 'Optimize costs and flexibility with a balanced multi-cloud approach',
      features: ['AWS, Azure, GCP integration', 'Vendor lock-in prevention', 'Optimized resource allocation']
    },
    {
      icon: Lock,
      title: 'Security & Compliance',
      description: 'Enterprise-grade security with compliance certifications',
      features: ['ISO 27001', 'SOC 2 Type II', 'Data encryption & backup']
    },
    {
      icon: Zap,
      title: 'Performance Optimization',
      description: 'Lightning-fast deployment with auto-scaling capabilities',
      features: ['99.99% uptime SLA', 'Auto-scaling', 'CDN integration']
    },
    {
      icon: Database,
      title: 'Database Solutions',
      description: 'Managed database services with backup and disaster recovery',
      features: ['Relational & NoSQL', 'Automated backups', 'Point-in-time recovery']
    },
  ];

  const caseStudies = [
    {
      company: 'FinTech Startup',
      challenge: 'Rapid scaling needed without infrastructure overhead',
      solution: 'Migrated to AWS with auto-scaling infrastructure',
      result: '40% cost reduction, 99.95% uptime achieved'
    },
    {
      company: 'E-Commerce Platform',
      challenge: 'Peak season traffic management',
      solution: 'Implemented multi-cloud load balancing',
      result: '3x traffic handling capacity, improved user experience'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-cyan-50 via-cyan-100 to-white overflow-hidden">
      <Helmet>
        <title>Cloud Computing Solutions - Gagellan</title>
        <meta name="description" content="Enterprise cloud infrastructure and multi-cloud solutions" />
      </Helmet>
      
      <AnimatedBackground variant="primary" />

      {/* Hero Section */}
      <div className="relative w-full min-h-[70vh] pt-32 pb-16 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-200/20 via-transparent to-cyan-200/20"></div>
        </div>

        <div className="max-w-4xl mx-auto w-full relative z-10 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-gray-900 mb-6">
            Cloud Computing
            <span className="block bg-gradient-to-r from-cyan-600 to-cyan-500 bg-clip-text text-transparent">
              Solutions
            </span>
          </h1>
          <p className="text-lg md:text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
            Scalable, secure cloud infrastructure designed for modern enterprises
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-cyan-600 text-white font-bold rounded-lg hover:shadow-2xl hover:scale-105 transition-all"
          >
            Get Started <ArrowRight size={20} />
          </Link>
        </div>
      </div>

      {/* Services Section */}
      <section className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-white relative overflow-hidden border-t border-cyan-200">
        <div className="max-w-7xl mx-auto w-full">
          <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-12 text-center">
            Our Cloud Services
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, idx) => {
              const Icon = service.icon;
              return (
                <div key={idx} className="bg-gradient-to-br from-cyan-50 to-blue-50 border border-cyan-300 hover:border-cyan-600 rounded-2xl p-8 transition-all duration-500 hover:shadow-2xl hover:shadow-cyan-300/40">
                  <Icon className="text-cyan-600 mb-4" size={40} />
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{service.title}</h3>
                  <p className="text-gray-700 mb-4">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, fidx) => (
                      <li key={fidx} className="flex items-center gap-2 text-gray-700">
                        <span className="w-2 h-2 rounded-full bg-cyan-600"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-cyan-50 relative overflow-hidden border-t border-cyan-200">
        <div className="max-w-7xl mx-auto w-full">
          <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-12 text-center">
            Success Stories
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {caseStudies.map((study, idx) => (
              <div key={idx} className="bg-gradient-to-br from-cyan-100 to-blue-100 border border-cyan-400 rounded-2xl p-8">
                <h3 className="text-xl font-bold text-cyan-700 mb-4">{study.company}</h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-gray-700 text-sm uppercase tracking-wider mb-2">Challenge</p>
                    <p className="text-gray-900">{study.challenge}</p>
                  </div>
                  <div>
                    <p className="text-gray-700 text-sm uppercase tracking-wider mb-2">Solution</p>
                    <p className="text-gray-900">{study.solution}</p>
                  </div>
                  <div>
                    <p className="text-cyan-700 text-sm uppercase tracking-wider mb-2">Result</p>
                    <p className="text-gray-900 font-semibold">{study.result}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-cyan-600 to-cyan-500 relative overflow-hidden">
        <div className="max-w-4xl mx-auto w-full text-center">
          <h2 className="text-3xl md:text-5xl font-black text-white mb-6">
            Ready to Transform Your Infrastructure?
          </h2>
          <p className="text-lg text-cyan-50 mb-8">
            Let our cloud experts help you build scalable, secure solutions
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

export default CloudComputingSolutionsPage;
