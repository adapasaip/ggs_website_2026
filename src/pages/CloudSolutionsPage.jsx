import React from 'react';
import { Link } from 'react-router-dom';
import { Cloud, Server, Database, Lock, Users, Home, ChevronRight, TrendingUp, Clock, Zap } from 'lucide-react';
import ConsultingBannerBackground from '../components/ConsultingBannerBackground';

const CloudSolutionsPage = () => {
  const services = [
    { icon: Cloud, title: 'Cloud Migration', category: 'Migration', description: 'Seamless migration of your applications and data to cloud platforms' },
    { icon: Server, title: 'Cloud Infrastructure', category: 'Infrastructure', description: 'Scalable and reliable cloud infrastructure setup and management' },
    { icon: Database, title: 'Database Services', category: 'Data', description: 'Managed database services with high availability and disaster recovery' },
    { icon: Lock, title: 'Cloud Security', category: 'Security', description: 'Comprehensive security solutions for cloud environments' },
    { icon: TrendingUp, title: 'Performance Optimization', category: 'Optimization', description: 'Optimize your cloud resources and reduce costs' },
    { icon: Clock, title: '24/7 Support', category: 'Support', description: 'Round-the-clock monitoring and support for your cloud infrastructure' }
  ];

  const capabilities = [
    { icon: Cloud, label: 'Multi-Cloud Support', value: 'AWS, Azure, GCP' },
    { icon: Users, label: 'Cloud Experts', value: '100+' },
    { icon: TrendingUp, label: 'Projects Delivered', value: '200+' },
    { icon: Zap, label: 'Cost Savings', value: 'Average 40%' }
  ];

  const cloudPlatforms = [
    { name: 'AWS', description: 'Amazon Web Services solutions and architecture', icon: '☁️' },
    { name: 'Microsoft Azure', description: 'Azure cloud services and enterprise solutions', icon: '🔷' },
    { name: 'Google Cloud', description: 'GCP solutions and data analytics platform', icon: '☁️' }
  ];

  return (
    <div className="min-h-screen bg-white pt-24">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center gap-2 text-sm">
            <Link to="/" className="flex items-center gap-1 text-black hover:text-cyan-600 transition-colors">
              <Home size={16} />
              <span>Home</span>
            </Link>
            <ChevronRight size={16} className="text-gray-400" />
            <Link to="/services" className="text-black hover:text-cyan-600 transition-colors">
              Services
            </Link>
            <ChevronRight size={16} className="text-gray-400" />
            <span className="text-gray-700 font-medium">Cloud Solutions</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-cyan-600 via-cyan-700 to-cyan-800">
        <ConsultingBannerBackground />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
          <h1 className="text-6xl md:text-7xl font-bold text-white mb-6 font-heading">
            Cloud Solutions
          </h1>
          <p className="text-xl text-cyan-50 max-w-3xl mx-auto">
            Migrate, build, and optimize your cloud infrastructure with our comprehensive cloud solutions
          </p>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-20">
            {capabilities.map((cap, idx) => {
              const Icon = cap.icon;
              return (
                <div key={idx} className="bg-white rounded-xl p-8 border-2 border-cyan-200 shadow-lg hover:shadow-xl transition-all text-center">
                  <div className="bg-gradient-to-br from-blue-600 to-cyan-700 w-16 h-16 rounded-lg flex items-center justify-center flex-shrink-0 mx-auto mb-4">
                    <Icon className="text-white" size={32} />
                  </div>
                  <p className="text-black/70 text-sm font-semibold mb-2">{cap.label}</p>
                  <p className="text-3xl font-heading font-bold text-black">{cap.value}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-cyan-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-black mb-4 font-heading">Our Cloud Services</h2>
            <p className="text-xl text-black/70 max-w-2xl mx-auto">
              Comprehensive cloud solutions for modern businesses
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, idx) => {
              const Icon = service.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden border-2 border-cyan-200"
                >
                  <div className="p-8 border-b-2 border-cyan-200">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="bg-gradient-to-br from-blue-600 to-cyan-700 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Icon className="text-white" size={24} />
                      </div>
                      <div>
                        <h3 className="text-xl font-heading font-bold text-black">{service.title}</h3>
                        <p className="text-cyan-600 font-semibold text-sm">{service.category}</p>
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-black/80">{service.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Cloud Platforms */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-black mb-4 font-heading">Cloud Platforms</h2>
            <p className="text-xl text-black/70 max-w-2xl mx-auto">
              Expert solutions across leading cloud providers
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {cloudPlatforms.map((platform, idx) => (
              <div key={idx} className="bg-white rounded-xl p-8 border-2 border-cyan-200 shadow-lg hover:shadow-xl transition-all text-center">
                <div className="text-5xl mb-4">{platform.icon}</div>
                <h3 className="text-2xl font-heading font-bold text-black mb-3">{platform.name}</h3>
                <p className="text-black/80">{platform.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-cyan-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-black mb-4 font-heading">Why Choose Our Cloud Solutions?</h2>
            <p className="text-xl text-black/70 max-w-2xl mx-auto">
              Benefits of partnering with us for cloud transformation
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              { title: 'Cost Optimization', description: 'Reduce cloud spending by up to 40% through intelligent resource management' },
              { title: 'Seamless Migration', description: 'Zero-downtime migration of your applications and databases to cloud' },
              { title: 'Security First', description: 'Enterprise-grade security with compliance across all regulations' },
              { title: 'High Availability', description: '99.99% uptime with disaster recovery and backup solutions' },
              { title: 'Expert Support', description: '24/7 dedicated support from certified cloud architects and engineers' },
              { title: 'Performance', description: 'Optimized infrastructure for maximum speed and reliability' }
            ].map((benefit, idx) => (
              <div key={idx} className="bg-white rounded-xl p-8 border-2 border-cyan-200 shadow-lg hover:shadow-xl transition-all">
                <h3 className="text-xl font-heading font-bold text-black mb-3">{benefit.title}</h3>
                <p className="text-black/80">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-bold text-black mb-12 text-center font-heading">Related Services</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'DevOps', link: '/devops', icon: '🚀' },
              { title: 'IT Services', link: '/it-services', icon: '💻' },
              { title: 'Security', link: '/security', icon: '🔒' }
            ].map((item, idx) => (
              <Link
                key={idx}
                to={item.link}
                className="bg-white rounded-xl p-8 border-2 border-cyan-200 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 text-center group"
              >
                <div className="text-5xl mb-4">{item.icon}</div>
                <h4 className="text-xl font-heading font-bold text-black group-hover:text-cyan-600 transition-colors">
                  {item.title}
                </h4>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default CloudSolutionsPage;

