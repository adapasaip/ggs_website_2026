import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, GitBranch, Container, Eye, BarChart3, Cpu, Clock, TrendingUp, Home, ChevronRight } from 'lucide-react';
import ConsultingBannerBackground from '../components/ConsultingBannerBackground';

const DevOpsPage = () => {
  const services = [
    { icon: GitBranch, title: 'CI/CD Pipelines', category: 'Automation', description: 'Design and implement robust CI/CD pipelines for automated deployment' },
    { icon: Container, title: 'Container Solutions', category: 'Containerization', description: 'Docker and Kubernetes solutions for scalable applications' },
    { icon: Cpu, title: 'Infrastructure as Code', category: 'Infrastructure', description: 'IaC implementation using Terraform, Ansible, and CloudFormation' },
    { icon: Eye, title: 'Monitoring & Observability', category: 'Monitoring', description: 'Real-time monitoring, logging, and observability solutions' },
    { icon: Zap, title: 'Automation', category: 'Deployment', description: 'Automate testing, deployment, and infrastructure management' },
    { icon: Clock, title: 'Release Management', category: 'Management', description: 'Streamlined release management and deployment strategies' }
  ];

  const capabilities = [
    { icon: TrendingUp, label: 'Deployment Time', value: 'Reduced by 80%' },
    { icon: Zap, label: 'Uptime', value: '99.99%' },
    { icon: BarChart3, label: 'Projects', value: '150+' },
    { icon: Cpu, label: 'Cost Reduction', value: 'Average 45%' }
  ];

  const tools = [
    { name: 'Jenkins', category: 'CI/CD', icon: '🔄' },
    { name: 'Kubernetes', category: 'Orchestration', icon: '⚙️' },
    { name: 'Docker', category: 'Containers', icon: '📦' },
    { name: 'Terraform', category: 'IaC', icon: '🏗️' },
    { name: 'Prometheus', category: 'Monitoring', icon: '📊' },
    { name: 'ELK Stack', category: 'Logging', icon: '📝' }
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
            <span className="text-gray-700 font-medium">DevOps Services</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-cyan-600 via-cyan-700 to-cyan-800">
        <ConsultingBannerBackground />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
          <h1 className="text-6xl md:text-7xl font-bold text-white mb-6 font-heading">
            DevOps Services
          </h1>
          <p className="text-xl text-cyan-50 max-w-3xl mx-auto">
            Automate, optimize, and accelerate your software delivery with modern DevOps practices
          </p>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            {capabilities.map((cap, idx) => {
              const Icon = cap.icon;
              return (
                <div key={idx} className="bg-white rounded-xl p-8 border-2 border-cyan-200 shadow-lg hover:shadow-xl transition-all text-center">
                  <div className="bg-gradient-to-br from-gray-600 to-cyan-700 w-16 h-16 rounded-lg flex items-center justify-center flex-shrink-0 mx-auto mb-4">
                    <Icon className="text-white" size={32} />
                  </div>
                  <p className="text-black/70 text-sm font-semibold mb-2">{cap.label}</p>
                  <p className="text-2xl font-heading font-bold text-black">{cap.value}</p>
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
            <h2 className="text-4xl font-bold text-black mb-4 font-heading">Our DevOps Services</h2>
            <p className="text-xl text-black/70 max-w-2xl mx-auto">
              Comprehensive DevOps solutions to streamline your operations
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
                      <div className="bg-gradient-to-br from-gray-600 to-cyan-700 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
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

      {/* Tools & Technologies */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-black mb-4 font-heading">Tools & Technologies</h2>
            <p className="text-xl text-black/70 max-w-2xl mx-auto">
              Industry-leading DevOps tools and platforms
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {tools.map((tool, idx) => (
              <div key={idx} className="bg-white rounded-xl p-8 border-2 border-cyan-200 shadow-lg hover:shadow-xl transition-all text-center">
                <div className="text-5xl mb-4">{tool.icon}</div>
                <h3 className="text-xl font-heading font-bold text-black">{tool.name}</h3>
                <p className="text-cyan-600 font-semibold text-sm mt-2">{tool.category}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-cyan-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-black mb-4 font-heading">DevOps Benefits</h2>
            <p className="text-xl text-black/70 max-w-2xl mx-auto">
              Transform your development and operations processes
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              { title: 'Faster Deployment', description: 'Reduce time-to-market with automated deployment pipelines' },
              { title: 'Reliability', description: 'Improved system reliability and reduced downtime' },
              { title: 'Cost Reduction', description: 'Optimize resource usage and reduce operational costs' },
              { title: 'Collaboration', description: 'Better communication between development and operations teams' },
              { title: 'Scalability', description: 'Easy scaling of applications to meet demand' },
              { title: 'Quality', description: 'Continuous testing and monitoring for better code quality' }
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
              { title: 'Cloud Solutions', link: '/cloud-solutions', icon: '☁️' },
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

export default DevOpsPage;







