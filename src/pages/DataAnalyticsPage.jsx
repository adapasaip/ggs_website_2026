import React from 'react';
import { Link } from 'react-router-dom';
import { Database, BarChart3, Eye, Zap, Cpu, Home, ChevronRight, TrendingUp } from 'lucide-react';
import ConsultingBannerBackground from '../components/ConsultingBannerBackground';

const DataAnalyticsPage = () => {
  const services = [
    { icon: Database, title: 'Data Warehouse', category: 'Infrastructure', description: 'Centralized data warehouse for enterprise analytics' },
    { icon: BarChart3, title: 'Business Intelligence', category: 'Analytics', description: 'BI tools and dashboards for business insights' },
    { icon: TrendingUp, title: 'Predictive Analytics', category: 'Advanced Analytics', description: 'Predictive modeling and forecasting solutions' },
    { icon: Eye, title: 'Data Visualization', category: 'Reporting', description: 'Interactive dashboards and data visualization' },
    { icon: Zap, title: 'Real-time Analytics', category: 'Streaming', description: 'Real-time data processing and analytics' },
    { icon: Cpu, title: 'Data Governance', category: 'Strategy', description: 'Data strategy, governance, and compliance' }
  ];

  const platforms = [
    { name: 'Power BI', category: 'BI Platform', icon: '📊' },
    { name: 'Tableau', category: 'Visualization', icon: '📈' },
    { name: 'Snowflake', category: 'Data Warehouse', icon: '❄️' },
    { name: 'Databricks', category: 'Analytics Engine', icon: '⚡' },
    { name: 'Apache Hadoop', category: 'Big Data', icon: '🗂️' },
    { name: 'Spark', category: 'Processing', icon: '🔥' }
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
            <span className="text-gray-700 font-medium">Data Analytics</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-cyan-600 via-cyan-700 to-cyan-800">
        <ConsultingBannerBackground />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
          <h1 className="text-6xl md:text-7xl font-bold text-white mb-6 font-heading">
            Data Analytics
          </h1>
          <p className="text-xl text-cyan-50 max-w-3xl mx-auto">
            Unlock insights from your data with comprehensive analytics solutions that drive business growth
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-black mb-4 font-heading">Our Analytics Services</h2>
            <p className="text-xl text-black/70 max-w-2xl mx-auto">
              Comprehensive data analytics and business intelligence solutions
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

      {/* Analytics Platforms */}
      <section className="py-20 bg-cyan-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-black mb-4 font-heading">Analytics Platforms</h2>
            <p className="text-xl text-black/70 max-w-2xl mx-auto">
              Industry-leading platforms for data analytics and BI
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {platforms.map((platform, idx) => (
              <div key={idx} className="bg-white rounded-xl p-8 border-2 border-cyan-200 shadow-lg hover:shadow-xl transition-all text-center">
                <div className="text-5xl mb-4">{platform.icon}</div>
                <h3 className="text-xl font-heading font-bold text-black">{platform.name}</h3>
                <p className="text-cyan-600 font-semibold text-sm mt-2">{platform.category}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Analytics Benefits */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-black mb-4 font-heading">Analytics Benefits</h2>
            <p className="text-xl text-black/70 max-w-2xl mx-auto">
              Transform your data into actionable insights
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              { title: 'Data-Driven Decisions', description: 'Make informed decisions backed by real data insights' },
              { title: 'Competitive Advantage', description: 'Identify market trends and opportunities before competitors' },
              { title: 'Cost Reduction', description: 'Optimize operations and reduce costs through analytics' },
              { title: 'Revenue Growth', description: 'Identify new revenue opportunities and customer segments' },
              { title: 'Risk Management', description: 'Predict and mitigate business risks proactively' },
              { title: 'Customer Insights', description: 'Understand customer behavior and preferences deeply' }
            ].map((benefit, idx) => (
              <div key={idx} className="bg-white rounded-xl p-8 border-2 border-cyan-200 shadow-lg hover:shadow-xl transition-all">
                <h3 className="text-xl font-heading font-bold text-black mb-3">{benefit.title}</h3>
                <p className="text-black/80">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-20 bg-cyan-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-black mb-4 font-heading">Analytics Use Cases</h2>
            <p className="text-xl text-black/70 max-w-2xl mx-auto">
              Real-world analytics applications across industries
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              { title: 'Sales Analytics', description: 'Track sales performance, pipeline analysis, and forecasting' },
              { title: 'Marketing Analytics', description: 'Campaign performance, ROI tracking, and customer acquisition' },
              { title: 'Customer Analytics', description: 'Customer lifetime value, churn prediction, and segmentation' },
              { title: 'Operational Analytics', description: 'Process optimization, efficiency metrics, and KPI tracking' }
            ].map((useCase, idx) => (
              <div key={idx} className="bg-white rounded-xl p-8 border-2 border-cyan-200 shadow-lg hover:shadow-xl transition-all">
                <h3 className="text-xl font-heading font-bold text-black mb-3">{useCase.title}</h3>
                <p className="text-black/80">{useCase.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default DataAnalyticsPage;







