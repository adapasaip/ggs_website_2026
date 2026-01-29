import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Home, ChevronRight } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import ConsultingBannerBackground from '../../components/ConsultingBannerBackground';
import eyeGif from '../../assets/eye-vision.gif';

const AISmartGateDetailPage = () => {
  return (
    <div className="min-h-screen pt-16 bg-white">
      <Helmet>
        <title>AI SmartGate Solution - Gagellan</title>
        <meta name="description" content="AI-powered access control and security automation platform for gated communities, enterprises, warehouses, and industrial facilities." />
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
            <span className="text-gray-700 font-medium">AI SmartGate Solution</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-cyan-600 via-cyan-700 to-cyan-800 text-white py-12 sm:py-16 md:py-20 relative overflow-hidden">
        <ConsultingBannerBackground />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 font-heading text-white leading-tight">AI SmartGate Solution</h1>
          <p className="text-base sm:text-lg text-white/90 max-w-3xl leading-relaxed">
            Revolutionary AI-powered access control and security automation platform designed for gated communities, enterprises, warehouses, and industrial facilities.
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
                <img src={eyeGif} alt="AI SmartGate Solution" className="w-full h-full object-contain" />
              </div>
            </div>

            {/* Centered Content */}
            <div className="w-full max-w-3xl">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-cyan-900 mb-6 font-heading text-center">
                Transform Security with Intelligence
              </h2>
              <p className="text-gray-700 text-base sm:text-lg mb-8 leading-relaxed text-center">
                AI SmartGate Solution is an advanced access control and security automation platform that leverages cutting-edge artificial intelligence to deliver faster entry, stronger security, and smarter operations. Designed for organizations that demand reliability and efficiency.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="text-cyan-600 font-bold text-lg mt-1 flex-shrink-0">✓</span>
                  <div>
                    <p className="font-semibold text-gray-900">Automated License Plate Recognition</p>
                    <p className="text-gray-600 text-sm">Instant vehicle identification and identity verification</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-cyan-600 font-bold text-lg mt-1 flex-shrink-0">✓</span>
                  <div>
                    <p className="font-semibold text-gray-900">Real-time Surveillance</p>
                    <p className="text-gray-600 text-sm">24/7 monitoring and actionable analytics</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-cyan-600 font-bold text-lg mt-1 flex-shrink-0">✓</span>
                  <div>
                    <p className="font-semibold text-gray-900">Minimal Manual Intervention</p>
                    <p className="text-gray-600 text-sm">Enhanced security with automation</p>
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
              Comprehensive capabilities designed to meet enterprise security requirements
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            <div className="bg-white rounded-xl p-6 sm:p-8 border border-cyan-200/60 shadow-md hover:shadow-lg transition-all">
              <h3 className="text-xl font-bold text-cyan-900 mb-3">Automated License Plate Recognition</h3>
              <p className="text-gray-700">AI algorithms instantly capture and verify vehicle information, reducing manual entry errors and speeding up access procedures.</p>
            </div>

            <div className="bg-white rounded-xl p-6 sm:p-8 border border-cyan-200/60 shadow-md hover:shadow-lg transition-all">
              <h3 className="text-xl font-bold text-cyan-900 mb-3">Real-time Surveillance & Monitoring</h3>
              <p className="text-gray-700">Continuous monitoring with actionable analytics provides comprehensive visibility into all access events and potential security concerns.</p>
            </div>

            <div className="bg-white rounded-xl p-6 sm:p-8 border border-cyan-200/60 shadow-md hover:shadow-lg transition-all">
              <h3 className="text-xl font-bold text-cyan-900 mb-3">High-Speed Entry Processing</h3>
              <p className="text-gray-700">Reduce congestion and wait times with rapid verification and gate control, improving operational efficiency.</p>
            </div>

            <div className="bg-white rounded-xl p-6 sm:p-8 border border-cyan-200/60 shadow-md hover:shadow-lg transition-all">
              <h3 className="text-xl font-bold text-cyan-900 mb-3">Enhanced Compliance & Security</h3>
              <p className="text-gray-700">Maintain detailed audit trails and automated security protocols that meet regulatory requirements and industry standards.</p>
            </div>

            <div className="bg-white rounded-xl p-6 sm:p-8 border border-cyan-200/60 shadow-md hover:shadow-lg transition-all">
              <h3 className="text-xl font-bold text-cyan-900 mb-3">Operational Excellence</h3>
              <p className="text-gray-700">Minimize manual intervention and operational errors with intelligent automation, improving efficiency and reducing staffing costs.</p>
            </div>

            <div className="bg-white rounded-xl p-6 sm:p-8 border border-cyan-200/60 shadow-md hover:shadow-lg transition-all">
              <h3 className="text-xl font-bold text-cyan-900 mb-3">Scalable Architecture</h3>
              <p className="text-gray-700">Easily deploy across multiple facilities and expand with your organization's growth without compromising performance.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="py-12 sm:py-14 md:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-cyan-900 mb-8 text-center font-heading">Ideal For</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-gradient-to-br from-cyan-500 to-cyan-700 text-white rounded-xl p-6 sm:p-8 shadow-lg">
              <h3 className="text-xl font-bold mb-3">Gated Communities</h3>
              <p className="text-cyan-50">Secure residential access with minimal resident inconvenience</p>
            </div>

            <div className="bg-gradient-to-br from-cyan-500 to-cyan-700 text-white rounded-xl p-6 sm:p-8 shadow-lg">
              <h3 className="text-xl font-bold mb-3">Enterprises</h3>
              <p className="text-cyan-50">Robust security for corporate facilities and multiple locations</p>
            </div>

            <div className="bg-gradient-to-br from-cyan-500 to-cyan-700 text-white rounded-xl p-6 sm:p-8 shadow-lg">
              <h3 className="text-xl font-bold mb-3">Warehouses</h3>
              <p className="text-cyan-50">Streamlined logistics with intelligent vehicle tracking</p>
            </div>

            <div className="bg-gradient-to-br from-cyan-500 to-cyan-700 text-white rounded-xl p-6 sm:p-8 shadow-lg">
              <h3 className="text-xl font-bold mb-3">Industrial Facilities</h3>
              <p className="text-cyan-50">Enhanced safety with comprehensive access control</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-10 sm:py-12 md:py-14 bg-gradient-to-r from-cyan-600 to-cyan-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3 sm:mb-4 font-heading">Ready to Secure Your Facility?</h2>
          <p className="text-base sm:text-lg text-white/90 mb-4 sm:mb-6">
            Get started with AI SmartGate Solution today and experience next-generation security
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 bg-white text-cyan-600 px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-bold hover:bg-cyan-50 transition-all group text-sm sm:text-base"
          >
            Contact Us <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default AISmartGateDetailPage;
