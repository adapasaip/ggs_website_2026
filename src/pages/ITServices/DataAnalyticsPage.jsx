import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ChevronRight, ArrowRight } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

const DataAnalyticsPage = () => {
  return (
    <div className="min-h-screen pt-16 bg-white">
      <Helmet>
        <title>Data Analytics Solutions - Gagellan Global Solutions</title>
        <meta name="description" content="Enterprise Data Analytics and Business Intelligence solutions including data warehousing, advanced analytics, and predictive modeling." />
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
            <span className="text-cyan-700 font-medium">Data Analytics</span>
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
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold mb-4 sm:mb-6 font-heading text-white">Data Analytics</h1>
          <p className="text-sm sm:text-base md:text-lg text-white/90 max-w-3xl">
            Data Warehousing and Advanced Analytics Platforms
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Overview Card */}
          <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-8 md:p-12 border border-cyan-200 mb-12">
            <p className="text-lg text-cyan-900 leading-relaxed mb-6">
              In today's AI-driven economy, data is your most powerful asset — but only when it is structured, accessible, and actionable. Our Data Analytics solutions help organizations transform raw data into real-time insights, predictive intelligence, and measurable business outcomes.
            </p>
            <p className="text-lg text-cyan-900 leading-relaxed">
              We design and implement enterprise-grade data platforms that unify multiple data sources, eliminate silos, and enable faster, smarter decision-making across departments.
            </p>
          </div>

          {/* What We Deliver Section */}
          <div className="mb-16">
            <h2 className="text-4xl font-heading font-bold text-cyan-900 mb-8">What We Deliver</h2>
            <div className="space-y-6">
              {[
                {
                  title: 'Enterprise Data Warehousing Solutions',
                  description: 'We build scalable cloud and hybrid data warehouses that centralize business data from ERP, CRM, IoT, and operational systems. Our architectures are optimized for performance, cost efficiency, and long-term growth.'
                },
                {
                  title: 'Advanced Analytics & Business Intelligence',
                  description: 'Enable leadership teams with interactive dashboards, real-time reporting, and KPI monitoring using modern BI platforms. We turn complex datasets into clear, actionable visual insights.'
                },
                {
                  title: 'AI-Powered Analytics & Predictive Modeling',
                  description: 'Leverage machine learning and AI models to forecast demand, detect anomalies, optimize operations, and improve customer behavior prediction.'
                },
                {
                  title: 'Data Integration & ETL Automation',
                  description: 'We automate data pipelines to ensure accurate, clean, and consistent data flow across systems while reducing manual effort and operational risk.'
                },
                {
                  title: 'Big Data & Real-Time Processing',
                  description: 'Process massive datasets using modern big data frameworks to support high-volume transactions, streaming data, and near real-time analytics.'
                }
              ].map((item, idx) => (
                <div key={idx} className="bg-white rounded-lg p-6 border border-cyan-200 hover:border-cyan-400 transition-colors">
                  <h3 className="text-xl font-bold text-cyan-900 mb-3">{item.title}</h3>
                  <p className="text-gray-700">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Business Benefits Section */}
          <div className="mb-16">
            <h2 className="text-4xl font-heading font-bold text-cyan-900 mb-8">Business Benefits</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                'Faster decision-making with real-time insights',
                'Improved operational efficiency and cost optimization',
                'Better customer experience through data-driven personalization',
                'Scalable analytics infrastructure ready for AI adoption',
                'Strong data governance and compliance readiness'
              ].map((benefit, idx) => (
                <div key={idx} className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-lg p-6 border border-cyan-200 hover:border-cyan-400 transition-colors">
                  <div className="flex items-start gap-4">
                    <div className="w-6 h-6 rounded-full bg-cyan-600 flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-white text-sm font-bold">✓</span>
                    </div>
                    <p className="text-gray-800 font-semibold">{benefit}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Why Choose Us Section */}
          <div className="mb-16">
            <h2 className="text-4xl font-heading font-bold text-cyan-900 mb-8">Why Choose Us</h2>
            <div className="space-y-6">
              {[
                {
                  title: 'Cloud-native analytics architecture expertise',
                  description: 'Leveraging AWS, Azure, and GCP for scalable, resilient solutions'
                },
                {
                  title: 'AI and ML-driven insight capabilities',
                  description: 'Advanced algorithms and models for predictive and prescriptive analytics'
                },
                {
                  title: 'Industry-specific data modeling experience',
                  description: 'Deep domain knowledge across finance, retail, healthcare, and manufacturing'
                },
                {
                  title: 'Secure, compliant, and performance-optimized platforms',
                  description: 'Enterprise-grade security with full compliance readiness'
                },
                {
                  title: 'End-to-end implementation and ongoing optimization support',
                  description: 'From design through deployment and continuous improvement'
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
          <h2 className="text-4xl font-heading font-bold text-white mb-6">Ready to Transform Your Data Into Insights?</h2>
          <p className="text-xl text-white/90 mb-8">
            Connect with our analytics experts to design the perfect data platform for your organization
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 bg-white text-cyan-600 px-8 py-4 rounded-lg font-bold hover:bg-cyan-50 transition-all group"
            >
              Schedule Consultation <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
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

export default DataAnalyticsPage;
