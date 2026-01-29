import React from 'react';
import { Building2, DollarSign, Zap, Users, TrendingUp, Globe } from 'lucide-react';
import ConsultingBannerBackground from '../components/ConsultingBannerBackground';

const IndustriesPage = () => {
  const industries = [
    {
      icon: DollarSign,
      title: 'Banking & Finance',
      description: 'Fintech solutions, core banking systems, and regulatory compliance',
      count: '50+ Projects'
    },
    {
      icon: Building2,
      title: 'Manufacturing',
      description: 'Industry 4.0, supply chain optimization, and ERP implementation',
      count: '40+ Projects'
    },
    {
      icon: Zap,
      title: 'Energy & Utilities',
      description: 'Smart grid solutions, asset management, and operations optimization',
      count: '30+ Projects'
    },
    {
      icon: Users,
      title: 'Healthcare',
      description: 'EHR systems, telemedicine, and healthcare analytics',
      count: '35+ Projects'
    },
    {
      icon: Globe,
      title: 'Retail & E-Commerce',
      description: 'Omnichannel solutions, inventory management, and customer engagement',
      count: '45+ Projects'
    },
    {
      icon: TrendingUp,
      title: 'Technology',
      description: 'SaaS development, cloud infrastructure, and digital innovation',
      count: '55+ Projects'
    }
  ];

  const solutionsByIndustry = [
    {
      name: 'Banking & Finance',
      solutions: ['Core Banking', 'Risk Management', 'Digital Banking', 'Compliance & AML', 'Payment Systems']
    },
    {
      name: 'Manufacturing',
      solutions: ['ERP Systems', 'Supply Chain', 'Quality Management', 'IoT Integration', 'Production Planning']
    },
    {
      name: 'Healthcare',
      solutions: ['EHR Systems', 'Telemedicine', 'Healthcare Analytics', 'HIPAA Compliance', 'Patient Portals']
    },
    {
      name: 'Retail',
      solutions: ['POS Systems', 'Inventory Management', 'Customer Analytics', 'Mobile Commerce', 'Loyalty Programs']
    },
    {
      name: 'Energy',
      solutions: ['Smart Grid', 'Asset Management', 'Energy Analytics', 'Operations Optimization', 'Renewable Energy']
    },
    {
      name: 'Technology',
      solutions: ['Cloud Architecture', 'DevOps Solutions', 'AI/ML Integration', 'Security Solutions', 'SaaS Platforms']
    }
  ];

  return (
    <div className="min-h-screen bg-white pt-24">
      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-cyan-600 via-cyan-700 to-cyan-800">
        <ConsultingBannerBackground />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-12 md:py-16 lg:py-20">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-4 sm:mb-6 font-heading">
            Industries We Serve
          </h1>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-cyan-50 max-w-3xl mx-auto">
            Specialized solutions tailored to the unique challenges and opportunities of your industry
          </p>
        </div>
      </section>

      {/* Featured Industries Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-black mb-4 font-heading">Industry Expertise</h2>
            <p className="text-xl text-black/70 max-w-2xl mx-auto">
              Deep domain knowledge across key sectors
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {industries.map((industry, idx) => {
              const Icon = industry.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden border-2 border-cyan-200 p-8 text-center"
                >
                  <div className="bg-gradient-to-br from-gray-600 to-cyan-700 w-16 h-16 rounded-lg flex items-center justify-center flex-shrink-0 mx-auto mb-4">
                    <Icon className="text-white" size={32} />
                  </div>
                  <h3 className="text-xl font-heading font-bold text-black mb-3">{industry.title}</h3>
                  <p className="text-black/80 mb-4">{industry.description}</p>
                  <span className="text-cyan-600 font-semibold text-sm">{industry.count}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Solutions by Industry */}
      <section className="py-20 bg-cyan-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-black mb-4 font-heading">Solutions by Industry</h2>
            <p className="text-xl text-black/70 max-w-2xl mx-auto">
              Specialized solutions designed for your sector
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {solutionsByIndustry.map((industry, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl p-8 border-2 border-cyan-200 shadow-lg hover:shadow-xl transition-all"
              >
                <h3 className="text-xl font-heading font-bold text-black mb-4">{industry.name}</h3>
                <ul className="space-y-2">
                  {industry.solutions.map((solution, sIdx) => (
                    <li key={sIdx} className="flex items-center gap-2 text-black/80">
                      <div className="w-2 h-2 bg-cyan-600 rounded-full"></div>
                      {solution}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industry Approach */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-black mb-4 font-heading">Our Industry Approach</h2>
            <p className="text-xl text-black/70 max-w-2xl mx-auto">
              How we deliver industry-specific solutions
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                step: '01',
                title: 'Industry Analysis',
                description: 'Deep understanding of your industry trends, challenges, and opportunities'
              },
              {
                step: '02',
                title: 'Solution Design',
                description: 'Tailored solutions that address your specific business requirements'
              },
              {
                step: '03',
                title: 'Implementation',
                description: 'Expert implementation with minimal disruption to your operations'
              },
              {
                step: '04',
                title: 'Ongoing Support',
                description: 'Continuous support and optimization to maximize value delivery'
              }
            ].map((approach, idx) => (
              <div key={idx} className="bg-white rounded-xl p-8 border-2 border-cyan-200 shadow-lg hover:shadow-xl transition-all">
                <div className="text-4xl font-heading font-bold text-cyan-600 mb-4">{approach.step}</div>
                <h3 className="text-xl font-heading font-bold text-black mb-3">{approach.title}</h3>
                <p className="text-black/80">{approach.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>


    </div>
  );
};

export default IndustriesPage;







