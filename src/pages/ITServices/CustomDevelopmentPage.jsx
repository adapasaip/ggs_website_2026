import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ChevronRight, ArrowRight } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

const CustomDevelopmentPage = () => {
  return (
    <div className="min-h-screen pt-16 bg-white">
      <Helmet>
        <title>Custom Development Solutions - Gagellan Global Solutions</title>
        <meta name="description" content="Custom software development services including enterprise applications, AI-enabled development, cloud-native architecture, and product engineering." />
      </Helmet>

      {/* Breadcrumb */}
      <div className="bg-white border-b border-cyan-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center gap-2 text-sm">
            <Link to="/" className="flex items-center gap-1 text-cyan-600 hover:text-cyan-700 transition-colors">
              <Home size={16} />
              <span>Home</span>
            </Link>
            <ChevronRight size={16} className="text-cyan-400" />
            <Link to="/it-services" className="text-cyan-600 hover:text-cyan-700 transition-colors">
              IT Services
            </Link>
            <ChevronRight size={16} className="text-cyan-400" />
            <span className="text-cyan-700 font-medium">Custom Development</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-cyan-600 via-cyan-700 to-cyan-800 text-white py-12 md:py-16 lg:py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full mix-blend-multiply filter blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full mix-blend-multiply filter blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold mb-4 sm:mb-6 font-heading text-white">Custom Development</h1>
          <p className="text-sm sm:text-base md:text-lg text-white/90 max-w-3xl">
            Tailored Software Solutions Built for Unique Business Needs
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Overview Card */}
          <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-8 md:p-12 border border-cyan-200 mb-12">
            <p className="text-lg text-cyan-900 leading-relaxed mb-6">
              Off-the-shelf software rarely fits enterprise requirements. Our Custom Development services deliver high-performance, scalable, and secure software solutions designed around your business workflows, growth goals, and digital transformation strategy.
            </p>
            <p className="text-lg text-cyan-900 leading-relaxed">
              We combine modern engineering practices with AI-enabled capabilities to build future-ready applications that accelerate innovation and competitive advantage.
            </p>
          </div>

          {/* Our Development Capabilities Section */}
          <div className="mb-16">
            <h2 className="text-4xl font-heading font-bold text-cyan-900 mb-8">Our Development Capabilities</h2>
            <div className="space-y-6">
              {[
                {
                  title: 'Enterprise Application Development',
                  description: 'Design and build robust web and mobile applications for internal operations, customer platforms, and partner ecosystems with enterprise-grade security and scalability.'
                },
                {
                  title: 'AI-Enabled Application Development',
                  description: 'Integrate AI features such as intelligent automation, chatbots, predictive analytics, computer vision, and recommendation engines into your custom software solutions.'
                },
                {
                  title: 'Cloud-Native & Microservices Architecture',
                  description: 'Develop cloud-optimized applications using containerized microservices for high availability, faster deployment, and seamless scalability.'
                },
                {
                  title: 'System Integration & API Development',
                  description: 'Connect legacy systems, third-party platforms, payment gateways, CRM, ERP, and cloud services through secure APIs and integration layers.'
                },
                {
                  title: 'Product Engineering & MVP Development',
                  description: 'Support startups and enterprises with rapid product development, MVP launches, feature expansion, and performance optimization.'
                },
                {
                  title: 'Legacy System Modernization',
                  description: 'Upgrade outdated systems into modern, scalable, and maintainable platforms without disrupting business operations.'
                }
              ].map((item, idx) => (
                <div key={idx} className="bg-white rounded-lg p-6 border border-cyan-200 hover:border-cyan-400 transition-colors">
                  <h3 className="text-xl font-bold text-cyan-900 mb-3">{item.title}</h3>
                  <p className="text-gray-700">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Business Impact Section */}
          <div className="mb-16">
            <h2 className="text-4xl font-heading font-bold text-cyan-900 mb-8">Business Impact</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                'Faster time-to-market for digital products',
                'Reduced operational complexity',
                'Improved system performance and reliability',
                'Better customer engagement experiences',
                'Scalable solutions aligned with business growth'
              ].map((impact, idx) => (
                <div key={idx} className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-lg p-6 border border-cyan-200 hover:border-cyan-400 transition-colors">
                  <div className="flex items-start gap-4">
                    <div className="w-6 h-6 rounded-full bg-cyan-600 flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-white text-sm font-bold">✓</span>
                    </div>
                    <p className="text-gray-800 font-semibold">{impact}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Why Partner With Us Section */}
          <div className="mb-16">
            <h2 className="text-4xl font-heading font-bold text-cyan-900 mb-8">Why Partner With Us</h2>
            <div className="space-y-6">
              {[
                {
                  title: 'Agile and DevOps-driven development approach',
                  description: 'Iterative delivery with continuous integration and deployment'
                },
                {
                  title: 'AI-ready application architecture',
                  description: 'Built with AI/ML capabilities from the ground up'
                },
                {
                  title: 'Enterprise security and compliance standards',
                  description: 'Industry-leading security practices and regulatory compliance'
                },
                {
                  title: 'Dedicated development teams',
                  description: 'Committed teams focused exclusively on your project'
                },
                {
                  title: 'Long-term support and continuous optimization',
                  description: 'Ongoing maintenance, monitoring, and performance improvements'
                }
              ].map((item, idx) => (
                <div key={idx} className="bg-white rounded-lg p-6 border border-cyan-200 hover:border-cyan-400 transition-colors">
                  <h3 className="text-xl font-bold text-cyan-900 mb-2">{item.title}</h3>
                  <p className="text-gray-700">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-cyan-600 to-cyan-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-heading font-bold text-white mb-6">Ready to Build Your Custom Solution?</h2>
          <p className="text-xl text-white/90 mb-8">
            Connect with our development experts to discuss your project requirements and technical vision
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 bg-white text-cyan-600 px-8 py-4 rounded-lg font-bold hover:bg-cyan-50 transition-all group"
            >
              Start Your Project <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/it-services"
              className="inline-flex items-center justify-center gap-2 border-2 border-white text-white px-8 py-4 rounded-lg font-bold hover:bg-white/10 transition-all"
            >
              Back to IT Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CustomDevelopmentPage;
