import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ChevronRight, ArrowRight } from 'lucide-react';
import ConsultingBannerBackground from '../components/ConsultingBannerBackground';

const CloudSolutionsDetailPage = () => {
  return (
    <div className="min-h-screen pt-16 bg-white">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-cyan-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center gap-2 text-sm">
            <Link to="/" className="flex items-center gap-1 text-cyan-600 hover:text-cyan-700 transition-colors">
              <Home size={16} />
              <span>Home</span>
            </Link>
            <ChevronRight size={16} className="text-cyan-400" />
            <Link to="/products" className="text-cyan-600 hover:text-cyan-700 transition-colors">
              Products & Solutions
            </Link>
            <ChevronRight size={16} className="text-cyan-400" />
            <span className="text-cyan-700 font-medium">Cloud Solutions</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-cyan-600 via-cyan-700 to-cyan-800 text-white py-12 md:py-16 lg:py-20 relative overflow-hidden">
        <ConsultingBannerBackground />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold mb-4 sm:mb-6 font-heading text-white">Cloud Solutions</h1>
          <p className="text-lg text-white/90 max-w-3xl">
            Accelerate digital transformation with secure, scalable cloud architectures
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Overview Card */}
          <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-8 md:p-12 border border-cyan-200 mb-12">
            <p className="text-lg text-cyan-900 leading-relaxed mb-6">
              Our Cloud Solutions enable enterprises to accelerate digital transformation with secure, scalable, and high-performance cloud architectures across AWS, Microsoft Azure, and Google Cloud. We help organizations seamlessly migrate legacy systems, modernize applications, and optimize cloud workloads to improve agility and reduce operational costs.
            </p>
            <p className="text-lg text-cyan-900 leading-relaxed">
              By implementing cloud-native architectures and intelligent automation, businesses achieve faster time-to-market, improved application availability, and enhanced disaster recovery capabilities. Our multi-cloud and hybrid cloud strategies provide vendor flexibility, eliminate dependency risks, and ensure seamless integration with existing enterprise systems.
            </p>
          </div>

          {/* Business Impact Section */}
          <div className="mb-12">
            <h2 className="text-4xl font-heading font-bold text-cyan-900 mb-8">Business Impact</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                'Reduce infrastructure costs and improve resource utilization',
                'Enable rapid deployment and scalability during business growth',
                'Improve system reliability and business continuity',
                'Support remote operations and global workforce enablement'
              ].map((impact, idx) => (
                <div key={idx} className="bg-white rounded-lg p-6 border border-cyan-200 hover:border-cyan-400 transition-colors">
                  <div className="flex items-start gap-4">
                    <div className="w-6 h-6 rounded-full bg-cyan-600 flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-white text-sm font-bold">✓</span>
                    </div>
                    <p className="text-cyan-900 font-semibold">{impact}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-cyan-600 to-cyan-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-heading font-bold text-white mb-6">Ready to Transform Your Infrastructure?</h2>
          <p className="text-xl text-white/90 mb-8">
            Connect with our cloud experts to design the perfect cloud strategy for your organization
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 bg-white text-cyan-600 px-8 py-4 rounded-lg font-bold hover:bg-cyan-50 transition-all group"
            >
              Schedule Consultation <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/products"
              className="inline-flex items-center justify-center gap-2 border-2 border-white text-white px-8 py-4 rounded-lg font-bold hover:bg-white/10 transition-all"
            >
              Back to Solutions
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CloudSolutionsDetailPage;
