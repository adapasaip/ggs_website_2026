import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle, ArrowRight, Download } from 'lucide-react';
import clientOverviewImage from '../../assets/casestudy/Digital Marketing Transformation And Growth Optimization.jpg';
import challengeImage from '../../assets/casestudy/digital markerting homepage.png';

const DigitalMarketingPage = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Back Button & Download */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-20 sm:mt-24 md:mt-28 pt-6 sm:pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 scroll-mt-32">
        <Link 
          to="/case-studies" 
          className="inline-flex items-center gap-2 text-cyan-600 hover:text-cyan-700 transition-colors font-medium text-sm sm:text-base"
        >
          <ArrowLeft size={18} className="sm:w-5 sm:h-5" />
          Back to Case Studies
        </Link>
        <a
          href="/pdfs/DigitalMarketing.pdf"
          download
          className="inline-flex items-center gap-2 bg-cyan-600 text-white px-4 sm:px-6 py-2 rounded-lg hover:bg-cyan-700 transition-colors font-medium text-sm sm:text-base"
        >
          <Download size={18} className="sm:w-5 sm:h-5" />
          <span className="hidden sm:inline">Download PDF</span>
          <span className="sm:hidden">PDF</span>
        </a>
      </div>

      {/* Header Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="border-l-4 border-cyan-600 pl-6 mb-6">
          <p className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-2">CASE STUDY</p>
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Digital Marketing Transformation And Growth Optimization
          </h1>
        </div>
        <p className="text-xl text-gray-700 max-w-3xl leading-relaxed">
          A global e-commerce retailer struggling with inconsistent online visibility and low customer acquisition implemented a comprehensive digital marketing transformation achieving significant ROI improvements.
        </p>
      </section>

      {/* Client Overview Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div>
            <div className="flex items-start gap-4 mb-6">
              <div className="w-1 h-8 bg-cyan-600 flex-shrink-0"></div>
              <h2 className="text-3xl font-bold text-gray-900">Client Overview</h2>
            </div>
            <p className="text-lg text-gray-700 leading-relaxed">
              A fast-growing e-commerce platform with strong products but struggling to gain online visibility and market presence. The client wanted to increase organic traffic, improve conversion rates, and achieve sustainable growth through digital channels.
            </p>
          </div>
          <div className="rounded-lg sm:rounded-2xl h-48 sm:h-64 md:h-80 overflow-hidden shadow-lg sm:shadow-xl">
            <img src={clientOverviewImage} alt="Client Overview" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      {/* Challenge Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div className="rounded-lg sm:rounded-2xl h-48 sm:h-64 md:h-80 overflow-hidden shadow-lg sm:shadow-xl order-last lg:order-first">
            <img src={challengeImage} alt="Challenge" className="w-full h-full object-cover" />
          </div>
          <div>
            <div className="flex items-start gap-4 mb-6">
              <div className="w-1 h-8 bg-cyan-600 flex-shrink-0"></div>
              <h2 className="text-3xl font-bold text-gray-900">Challenge</h2>
            </div>
            <p className="text-lg text-gray-700 leading-relaxed">
              Low organic search rankings despite quality products. Limited paid advertising ROI with unoptimized campaigns. High customer acquisition costs with poor conversion tracking. No integrated marketing analytics or optimization strategy across channels.
            </p>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="mb-12">
          <div className="flex items-start gap-4 mb-6">
            <div className="w-1 h-8 bg-cyan-600 flex-shrink-0"></div>
            <h2 className="text-3xl font-bold text-gray-900">Solution Provided by Gagellan</h2>
          </div>
          <div className="space-y-4">
            <div className="flex gap-4 items-start">
              <CheckCircle size={24} className="text-cyan-600 flex-shrink-0 mt-1" />
              <p className="text-gray-700 text-lg leading-relaxed">Conducted comprehensive technical SEO audit identifying and fixing site indexing, speed, and architecture issues</p>
            </div>
            <div className="flex gap-4 items-start">
              <CheckCircle size={24} className="text-cyan-600 flex-shrink-0 mt-1" />
              <p className="text-gray-700 text-lg leading-relaxed">Developed targeted keyword strategy and implemented on-page optimization across 5000+ product pages</p>
            </div>
            <div className="flex gap-4 items-start">
              <CheckCircle size={24} className="text-cyan-600 flex-shrink-0 mt-1" />
              <p className="text-gray-700 text-lg leading-relaxed">Optimized paid search campaigns with advanced audience segmentation and bid management strategies</p>
            </div>
            <div className="flex gap-4 items-start">
              <CheckCircle size={24} className="text-cyan-600 flex-shrink-0 mt-1" />
              <p className="text-gray-700 text-lg leading-relaxed">Implemented comprehensive analytics framework with conversion tracking and attribution modeling</p>
            </div>
          </div>
        </div>

        {/* Results Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16">
          <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-8 border border-cyan-200">
            <div className="text-5xl md:text-6xl font-bold text-cyan-600 mb-3">250%</div>
            <p className="text-lg text-gray-700 font-medium">Increase in Organic Traffic</p>
          </div>
          <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-8 border border-cyan-200">
            <div className="text-5xl md:text-6xl font-bold text-cyan-600 mb-3">3x</div>
            <p className="text-lg text-gray-700 font-medium">Improvement in Campaign ROI</p>
          </div>
        </div>
      </section>

      {/* Key Takeaways */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-12 border border-cyan-200">
          <h3 className="text-2xl font-bold text-gray-900 mb-8">Key Takeaways</h3>
          <div className="space-y-6">
            <div className="flex gap-4 items-start">
              <div className="w-8 h-8 rounded-full bg-cyan-600 text-white flex items-center justify-center flex-shrink-0 font-bold">
                ✓
              </div>
              <p className="text-gray-700 text-lg leading-relaxed">Technical SEO and site optimization create the foundation for organic growth and long-term search visibility</p>
            </div>
            <div className="flex gap-4 items-start">
              <div className="w-8 h-8 rounded-full bg-cyan-600 text-white flex items-center justify-center flex-shrink-0 font-bold">
                ✓
              </div>
              <p className="text-gray-700 text-lg leading-relaxed">Integrated marketing analytics enable data-driven optimization and better ROI across channels</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-br from-cyan-600 to-cyan-700 text-white py-16 px-4 sm:px-6 lg:px-8 mt-20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Transform Your Business?</h2>
          <p className="text-xl text-cyan-100 mb-8">
            Explore how our digital marketing solutions can help you achieve similar results
          </p>
          <Link 
            to="/contact" 
            className="inline-flex items-center gap-2 bg-white text-cyan-600 px-8 py-4 rounded-lg font-bold hover:bg-cyan-50 transition-colors"
          >
            Get in Touch <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default DigitalMarketingPage;
