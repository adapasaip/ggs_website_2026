import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Home, ChevronRight } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import ConsultingBannerBackground from '../../components/ConsultingBannerBackground';
import boxGif from '../../assets/box.gif';

const BikaneliteWMSDetailPage = () => {
  return (
    <div className="min-h-screen pt-16 bg-white">
      <Helmet>
        <title>Bikanelite Warehouse Management System - Gagellan</title>
        <meta name="description" content="Next-generation warehouse intelligence platform with AI-based cotton box scanning for accurate stock validation." />
      </Helmet>

      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center gap-2 text-sm">
            <Link to="/" className="flex items-center gap-1 text-black hover:text-cyan-600 transition-colors">
              <Home size={16} />
              <span>Home</span>
            </Link>
            <ChevronRight size={16} className="text-gray-400" />
            <Link to="/products" className="text-gray-700 hover:text-cyan-600 transition-colors">Products</Link>
            <ChevronRight size={16} className="text-gray-400" />
            <span className="text-gray-700 font-medium">Bikanelite WMS</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-cyan-600 via-cyan-700 to-cyan-800 text-white py-12 sm:py-16 md:py-20 relative overflow-hidden">
        <ConsultingBannerBackground />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 font-heading text-white leading-tight">Bikanelite Warehouse Management System</h1>
          <p className="text-base sm:text-lg text-white/90 max-w-3xl leading-relaxed">
            Next-generation warehouse intelligence platform with AI-powered inventory tracking and advanced logistics automation.
          </p>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-10 sm:py-12 md:py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center">
            {/* Icon-sized GIF */}
            <div className="mb-8 flex justify-center">
              <div className="max-w-[120px] w-full h-24 rounded-xl bg-gradient-to-br from-cyan-100/50 to-blue-100/50 border border-cyan-300/40 flex items-center justify-center overflow-hidden">
                <img src={boxGif} alt="Bikanelite WMS" className="w-full h-full object-contain" />
              </div>
            </div>

            {/* Centered Content */}
            <div className="w-full max-w-3xl">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-cyan-900 mb-6 font-heading text-center">
                Intelligent Warehouse Operations
              </h2>
              <p className="text-gray-700 text-base sm:text-lg mb-8 leading-relaxed text-center">
                Bikanelite is a comprehensive warehouse management system that combines advanced computer vision, AI-powered analytics, and real-time monitoring to transform how you manage inventory and logistics operations.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="text-cyan-600 font-bold text-lg mt-1 flex-shrink-0">✓</span>
                  <div>
                    <p className="font-semibold text-gray-900">AI-Based Cotton Box Scanning</p>
                    <p className="text-gray-600 text-sm">Accurate stock validation with computer vision</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-cyan-600 font-bold text-lg mt-1 flex-shrink-0">✓</span>
                  <div>
                    <p className="font-semibold text-gray-900">Real-time Inventory Monitoring</p>
                    <p className="text-gray-600 text-sm">Live tracking and availability visibility</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-cyan-600 font-bold text-lg mt-1 flex-shrink-0">✓</span>
                  <div>
                    <p className="font-semibold text-gray-900">Automated Workflow Optimization</p>
                    <p className="text-gray-600 text-sm">Streamlined order processing and logistics</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features Section */}
      <section className="py-12 sm:py-14 md:py-16 bg-gradient-to-br from-cyan-50 via-white to-blue-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-10">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-cyan-900 mb-4 font-heading">Key Features & Benefits</h2>
            <p className="text-gray-700 text-lg max-w-3xl mx-auto">
              Advanced capabilities for modern warehouse operations
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            <div className="bg-white rounded-xl p-6 sm:p-8 border border-cyan-200/60 shadow-md hover:shadow-lg transition-all">
              <h3 className="text-xl font-bold text-cyan-900 mb-3">Real-time Inventory Monitoring</h3>
              <p className="text-gray-700">High-accuracy cotton box scanning enables precise stock validation and eliminates manual counting errors.</p>
            </div>

            <div className="bg-white rounded-xl p-6 sm:p-8 border border-cyan-200/60 shadow-md hover:shadow-lg transition-all">
              <h3 className="text-xl font-bold text-cyan-900 mb-3">Automated Box Detection</h3>
              <p className="text-gray-700">Computer vision technology automatically detects, counts, and verifies stock using advanced image processing.</p>
            </div>

            <div className="bg-white rounded-xl p-6 sm:p-8 border border-cyan-200/60 shadow-md hover:shadow-lg transition-all">
              <h3 className="text-xl font-bold text-cyan-900 mb-3">Smart Workflow Automation</h3>
              <p className="text-gray-700">Streamline warehouse operations with intelligent automation for order processing and logistics.</p>
            </div>

            <div className="bg-white rounded-xl p-6 sm:p-8 border border-cyan-200/60 shadow-md hover:shadow-lg transition-all">
              <h3 className="text-xl font-bold text-cyan-900 mb-3">AI-Driven Demand Forecasting</h3>
              <p className="text-gray-700">Predict inventory needs and optimize stock levels based on historical data and market trends.</p>
            </div>

            <div className="bg-white rounded-xl p-6 sm:p-8 border border-cyan-200/60 shadow-md hover:shadow-lg transition-all">
              <h3 className="text-xl font-bold text-cyan-900 mb-3">Cost Reduction</h3>
              <p className="text-gray-700">Reduce operational costs by minimizing shrinkage, errors, and manual labor requirements.</p>
            </div>

            <div className="bg-white rounded-xl p-6 sm:p-8 border border-cyan-200/60 shadow-md hover:shadow-lg transition-all">
              <h3 className="text-xl font-bold text-cyan-900 mb-3">End-to-End Visibility</h3>
              <p className="text-gray-700">Complete supply chain visibility with actionable analytics for data-driven decision making.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-12 sm:py-14 md:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-cyan-900 mb-8 text-center font-heading">Transformative Benefits</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-white to-cyan-50 rounded-xl p-8 border border-cyan-200/60 shadow-md">
              <div className="text-4xl font-bold text-cyan-600 mb-4">30%</div>
              <h3 className="text-xl font-bold text-cyan-900 mb-3">Efficiency Gain</h3>
              <p className="text-gray-700">Average operational efficiency improvement through automation and real-time monitoring</p>
            </div>

            <div className="bg-gradient-to-br from-white to-cyan-50 rounded-xl p-8 border border-cyan-200/60 shadow-md">
              <div className="text-4xl font-bold text-cyan-600 mb-4">50%+</div>
              <h3 className="text-xl font-bold text-cyan-900 mb-3">Error Reduction</h3>
              <p className="text-gray-700">Significant reduction in manual errors through AI-powered verification and automation</p>
            </div>

            <div className="bg-gradient-to-br from-white to-cyan-50 rounded-xl p-8 border border-cyan-200/60 shadow-md">
              <div className="text-4xl font-bold text-cyan-600 mb-4">24/7</div>
              <h3 className="text-xl font-bold text-cyan-900 mb-3">Monitoring</h3>
              <p className="text-gray-700">Continuous tracking and analytics for always-on visibility into warehouse operations</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-10 sm:py-12 md:py-14 bg-gradient-to-r from-cyan-600 to-cyan-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3 sm:mb-4 font-heading">Revolutionize Your Warehouse</h2>
          <p className="text-base sm:text-lg text-white/90 mb-4 sm:mb-6">
            Discover how Bikanelite can transform your warehouse operations
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 bg-white text-cyan-600 px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-bold hover:bg-cyan-50 transition-all group text-sm sm:text-base"
          >
            Request Demo <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default BikaneliteWMSDetailPage;
