import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ChevronRight, ArrowRight } from 'lucide-react';
import ConsultingBannerBackground from '../components/ConsultingBannerBackground';

const AIMLDetailPage = () => {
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
            <span className="text-cyan-700 font-medium">Artificial Intelligence & Machine Learning</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-cyan-600 via-cyan-700 to-cyan-800 text-white py-12 md:py-16 lg:py-20 relative overflow-hidden">
        <ConsultingBannerBackground />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold mb-4 sm:mb-6 font-heading text-white">Artificial Intelligence & Machine Learning</h1>
          <p className="text-lg text-white/90 max-w-3xl">
            Automate workflows and gain intelligent business insights
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Overview Card */}
          <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-8 md:p-12 border border-cyan-200 mb-12">
            <p className="text-lg text-cyan-900 leading-relaxed mb-6">
              Our AI and Machine Learning solutions help enterprises automate complex workflows, enhance customer experiences, and achieve operational excellence. We develop intelligent systems that deliver predictive insights, real-time automation, and scalable AI-powered applications across multiple business functions.
            </p>
            <p className="text-lg text-cyan-900 leading-relaxed">
              By embedding AI into core operations, organizations can reduce manual workloads, minimize human error, and improve business responsiveness. From computer vision and NLP to predictive analytics and recommendation engines, our solutions are built to generate measurable business value.
            </p>
          </div>

          {/* Business Impact Section */}
          <div className="mb-12">
            <h2 className="text-4xl font-heading font-bold text-cyan-900 mb-8">Business Impact</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                'Increase operational efficiency and productivity',
                'Improve customer engagement and personalization',
                'Enable predictive business decision-making',
                'Gain competitive advantage through intelligent automation'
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
          <h2 className="text-4xl font-heading font-bold text-white mb-6">Ready to Harness AI for Your Business?</h2>
          <p className="text-xl text-white/90 mb-8">
            Connect with our AI experts to explore intelligent automation opportunities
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

export default AIMLDetailPage;
