import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Home, ChevronRight } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import ConsultingBannerBackground from '../../components/ConsultingBannerBackground';
import brainGif from '../../assets/artificial-intelligence.gif';

const MedicalMatchDetailPage = () => {
  return (
    <div className="min-h-screen pt-16 bg-white">
      <Helmet>
        <title>Medical Match (Powered by MedMarch AI) - Gagellan</title>
        <meta name="description" content="The Future of Healthcare Connection. AI-powered solution bridging the gap between patient needs and medical availability." />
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
            <span className="text-gray-700 font-medium">Medical Match</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-cyan-600 via-cyan-700 to-cyan-800 text-white py-12 sm:py-16 md:py-20 relative overflow-hidden">
        <ConsultingBannerBackground />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 font-heading text-white leading-tight">Medical Match</h1>
          <p className="text-base sm:text-lg text-white/90 max-w-3xl leading-relaxed">
            Powered by MedMarch AI - The Future of Healthcare Connection. Efficiency saves lives.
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
                <img src={brainGif} alt="Medical Match" className="w-full h-full object-contain" />
              </div>
            </div>

            {/* Centered Content */}
            <div className="w-full max-w-3xl">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-cyan-900 mb-6 font-heading text-center">
                Bridging Healthcare Gaps with AI
              </h2>
              <p className="text-gray-700 text-base sm:text-lg mb-8 leading-relaxed text-center">
                Medical Match (Powered by MedMarch AI) is our premier solution for bridging the critical gap between patient needs and medical availability. Designed specifically for hospitals and health centers, it leverages advanced artificial intelligence to optimize patient-specialist matching and reduce healthcare delivery delays.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="text-cyan-600 font-bold text-lg mt-1 flex-shrink-0">✓</span>
                  <div>
                    <p className="font-semibold text-gray-900">Smart AI Matching</p>
                    <p className="text-gray-600 text-sm">Instantly connect patients with appropriate specialists</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-cyan-600 font-bold text-lg mt-1 flex-shrink-0">✓</span>
                  <div>
                    <p className="font-semibold text-gray-900">Resource Optimization</p>
                    <p className="text-gray-600 text-sm">Efficient scheduling and staff allocation</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-cyan-600 font-bold text-lg mt-1 flex-shrink-0">✓</span>
                  <div>
                    <p className="font-semibold text-gray-900">Data-Driven Care</p>
                    <p className="text-gray-600 text-sm">Intelligent routing for better patient outcomes</p>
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
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-cyan-900 mb-4 font-heading">Core Capabilities</h2>
            <p className="text-gray-700 text-lg max-w-3xl mx-auto">
              Advanced AI-powered features designed for modern healthcare delivery
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            <div className="bg-white rounded-xl p-6 sm:p-8 border border-cyan-200/60 shadow-md hover:shadow-lg transition-all">
              <h3 className="text-xl font-bold text-cyan-900 mb-3">Smart Matching Algorithm</h3>
              <p className="text-gray-700">AI algorithms analyze patient symptoms and specialist availability in real-time to create optimal matches, reducing wait times and improving diagnosis accuracy.</p>
            </div>

            <div className="bg-white rounded-xl p-6 sm:p-8 border border-cyan-200/60 shadow-md hover:shadow-lg transition-all">
              <h3 className="text-xl font-bold text-cyan-900 mb-3">Resource Optimization</h3>
              <p className="text-gray-700">Intelligent scheduling manages specialist schedules, patient flow, and staff allocation to maximize efficiency and reduce facility downtime.</p>
            </div>

            <div className="bg-white rounded-xl p-6 sm:p-8 border border-cyan-200/60 shadow-md hover:shadow-lg transition-all">
              <h3 className="text-xl font-bold text-cyan-900 mb-3">Data-Driven Routing</h3>
              <p className="text-gray-700">Historical data and predictive analytics guide patient routing to appropriate specialists, reducing diagnostic errors and improving treatment outcomes.</p>
            </div>

            <div className="bg-white rounded-xl p-6 sm:p-8 border border-cyan-200/60 shadow-md hover:shadow-lg transition-all">
              <h3 className="text-xl font-bold text-cyan-900 mb-3">Real-time Analytics</h3>
              <p className="text-gray-700">Comprehensive dashboards provide insights into matching accuracy, wait times, patient satisfaction, and system performance metrics.</p>
            </div>

            <div className="bg-white rounded-xl p-6 sm:p-8 border border-cyan-200/60 shadow-md hover:shadow-lg transition-all">
              <h3 className="text-xl font-bold text-cyan-900 mb-3">Seamless Integration</h3>
              <p className="text-gray-700">Compatible with existing hospital management systems and electronic health records (EHR) for seamless data flow and operations.</p>
            </div>

            <div className="bg-white rounded-xl p-6 sm:p-8 border border-cyan-200/60 shadow-md hover:shadow-lg transition-all">
              <h3 className="text-xl font-bold text-cyan-900 mb-3">Scalable Architecture</h3>
              <p className="text-gray-700">Designed to support single facilities or entire healthcare networks, with capacity to handle growing patient volumes and expanding specialist teams.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Metrics Section */}
      <section className="py-12 sm:py-14 md:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-cyan-900 mb-8 text-center font-heading">Healthcare Impact</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-gradient-to-br from-cyan-500 to-cyan-700 text-white rounded-xl p-6 sm:p-8 shadow-lg text-center">
              <div className="text-3xl sm:text-4xl font-bold mb-2">40%</div>
              <p className="font-semibold mb-1">Wait Time Reduction</p>
              <p className="text-cyan-50 text-sm">Average decrease in patient wait times</p>
            </div>

            <div className="bg-gradient-to-br from-cyan-500 to-cyan-700 text-white rounded-xl p-6 sm:p-8 shadow-lg text-center">
              <div className="text-3xl sm:text-4xl font-bold mb-2">35%</div>
              <p className="font-semibold mb-1">Cost Savings</p>
              <p className="text-cyan-50 text-sm">Operational efficiency improvements</p>
            </div>

            <div className="bg-gradient-to-br from-cyan-500 to-cyan-700 text-white rounded-xl p-6 sm:p-8 shadow-lg text-center">
              <div className="text-3xl sm:text-4xl font-bold mb-2">25%</div>
              <p className="font-semibold mb-1">Better Outcomes</p>
              <p className="text-cyan-50 text-sm">Improved patient satisfaction scores</p>
            </div>

            <div className="bg-gradient-to-br from-cyan-500 to-cyan-700 text-white rounded-xl p-6 sm:p-8 shadow-lg text-center">
              <div className="text-3xl sm:text-4xl font-bold mb-2">95%</div>
              <p className="font-semibold mb-1">Accuracy</p>
              <p className="text-cyan-50 text-sm">AI matching accuracy rate</p>
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="py-12 sm:py-14 md:py-16 bg-gradient-to-br from-cyan-50 via-white to-blue-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-cyan-900 mb-8 text-center font-heading">Designed For</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl p-8 border border-cyan-200/60 shadow-md">
              <h3 className="text-2xl font-bold text-cyan-900 mb-4">Hospitals</h3>
              <p className="text-gray-700 mb-4">Optimize patient flow, specialist scheduling, and emergency response times in complex hospital environments.</p>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-cyan-600 font-bold">•</span>
                  <span className="text-gray-600">Emergency department optimization</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-600 font-bold">•</span>
                  <span className="text-gray-600">Multi-department coordination</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-600 font-bold">•</span>
                  <span className="text-gray-600">Staff utilization optimization</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-8 border border-cyan-200/60 shadow-md">
              <h3 className="text-2xl font-bold text-cyan-900 mb-4">Health Centers</h3>
              <p className="text-gray-700 mb-4">Streamline operations and maximize specialist access for smaller facilities serving community healthcare needs.</p>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-cyan-600 font-bold">•</span>
                  <span className="text-gray-600">Efficient resource management</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-600 font-bold">•</span>
                  <span className="text-gray-600">Specialist scheduling automation</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-600 font-bold">•</span>
                  <span className="text-gray-600">Patient satisfaction improvement</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-10 sm:py-12 md:py-14 bg-gradient-to-r from-cyan-600 to-cyan-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3 sm:mb-4 font-heading">Transform Healthcare Delivery</h2>
          <p className="text-base sm:text-lg text-white/90 mb-4 sm:mb-6">
            Discover how Medical Match can improve patient outcomes at your facility
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 bg-white text-cyan-600 px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-bold hover:bg-cyan-50 transition-all group text-sm sm:text-base"
          >
            Schedule Demo <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default MedicalMatchDetailPage;
