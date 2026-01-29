import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ChevronRight, ArrowLeft } from 'lucide-react';
import ConsultingBannerBackground from '../components/ConsultingBannerBackground';

const CloudAITransformationPage = () => {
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
            <span className="text-gray-700 font-medium">Cloud & AI Transformation Services</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-cyan-600 via-cyan-700 to-cyan-800">
        <ConsultingBannerBackground />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 font-heading">
            Cloud & AI Transformation Services
          </h1>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Overview */}
          <div>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              We empower enterprises to modernize infrastructure, scale faster, and innovate smarter through next-generation Cloud and AI-driven services. With expertise across AWS, Microsoft Azure, Google Cloud Platform (GCP), and IBM Cloud with Watsonx, we help organizations build resilient, high-performance digital ecosystems.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              We specialize in cloud architecture, seamless migrations, and enterprise-grade security — ensuring optimized performance, reduced infrastructure costs, and long-term scalability. By combining Cloud, AI, and automation, we enable businesses to unlock real-time intelligence, improve operational efficiency, and deliver exceptional digital experiences.
            </p>
          </div>

          {/* Business Impact */}
          <div className="bg-cyan-50 rounded-2xl p-8 border border-cyan-200">
            <h3 className="text-2xl font-bold text-black mb-6 font-heading">Business Impact</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="text-cyan-600 font-bold mt-1">⦁</span>
                <span className="text-gray-700">Faster cloud adoption and time-to-market</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-cyan-600 font-bold mt-1">⦁</span>
                <span className="text-gray-700">Optimized infrastructure performance and cost efficiency</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-cyan-600 font-bold mt-1">⦁</span>
                <span className="text-gray-700">Secure and compliant enterprise environments</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-cyan-600 font-bold mt-1">⦁</span>
                <span className="text-gray-700">Scalable platforms ready for AI-driven innovation</span>
              </li>
            </ul>
          </div>

          {/* Core Services */}
          <div className="bg-blue-50 rounded-2xl p-8 border border-blue-200">
            <h3 className="text-2xl font-bold text-black mb-6 font-heading">Our Core Services Include</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="text-blue-600 font-bold mt-1">⦁</span>
                <span className="text-gray-700">Cloud Consulting & Architecture Design</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 font-bold mt-1">⦁</span>
                <span className="text-gray-700">Multi-Cloud Implementation & Migration</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 font-bold mt-1">⦁</span>
                <span className="text-gray-700">AI, ML & Gen AI Solutions using Watsonx & Custom LLMs</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 font-bold mt-1">⦁</span>
                <span className="text-gray-700">Data Engineering, Analytics & Automation</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 font-bold mt-1">⦁</span>
                <span className="text-gray-700">Security, Compliance & Managed Cloud Services</span>
              </li>
            </ul>
          </div>

          {/* CTA */}
          <div className="bg-gradient-to-r from-cyan-600 to-cyan-500 rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-bold text-white mb-4">Ready to Transform Your Infrastructure?</h3>
            <p className="text-cyan-100 mb-6">Let's discuss your cloud and AI transformation journey</p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-3 bg-white text-cyan-600 font-semibold rounded-lg hover:bg-cyan-50 transition-all"
            >
              Get In Touch
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CloudAITransformationPage;
