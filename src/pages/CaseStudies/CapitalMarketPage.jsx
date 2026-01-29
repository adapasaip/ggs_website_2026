import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle, ArrowRight, Download } from 'lucide-react';
import clientOverviewImage from '../../assets/casestudy/Capital market solutions.jpg';
import challengeImage from '../../assets/casestudy/Trade Lifecycle Management Platform For Capital Markets.jpeg';

const CapitalMarketPage = () => {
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
          href="/pdfs/CapitalMarketSolutions.pdf"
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
            Trade Lifecycle Management Platform For Capital Markets
          </h1>
        </div>
        <p className="text-xl text-gray-700 max-w-3xl leading-relaxed">
          A global financial institution struggling with fragmented trade systems across multiple venues implemented a unified trade lifecycle management platform with real-time processing capabilities.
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
              A leading international investment bank managing over $500B in assets across multiple trading desks and venues faced critical challenges in trade processing and real-time risk management across diverse asset classes and markets.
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
              Fragmented trade systems across multiple venues created operational inefficiencies. Manual trade capture and settlement processes led to delays and errors. Real-time risk visibility was impossible, and regulatory reporting was time-consuming and error-prone.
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
              <p className="text-gray-700 text-lg leading-relaxed">Implemented unified trade lifecycle platform integrating pre-trade, trade, and post-trade workflows across all asset classes and trading venues</p>
            </div>
            <div className="flex gap-4 items-start">
              <CheckCircle size={24} className="text-cyan-600 flex-shrink-0 mt-1" />
              <p className="text-gray-700 text-lg leading-relaxed">Automated trade capture and settlement processes reducing manual touchpoints by 85% and eliminating data re-entry errors</p>
            </div>
            <div className="flex gap-4 items-start">
              <CheckCircle size={24} className="text-cyan-600 flex-shrink-0 mt-1" />
              <p className="text-gray-700 text-lg leading-relaxed">Integrated real-time risk analytics with automated limit monitoring and alerts for instant risk awareness</p>
            </div>
            <div className="flex gap-4 items-start">
              <CheckCircle size={24} className="text-cyan-600 flex-shrink-0 mt-1" />
              <p className="text-gray-700 text-lg leading-relaxed">Deployed multi-venue connectivity supporting all major trading venues and protocols</p>
            </div>
          </div>
        </div>

        {/* Results Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16">
          <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-8 border border-cyan-200">
            <div className="text-5xl md:text-6xl font-bold text-cyan-600 mb-3">40%</div>
            <p className="text-lg text-gray-700 font-medium">Faster Trade Execution</p>
          </div>
          <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-8 border border-cyan-200">
            <div className="text-5xl md:text-6xl font-bold text-cyan-600 mb-3">30%</div>
            <p className="text-lg text-gray-700 font-medium">Cost Reduction</p>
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
              <p className="text-gray-700 text-lg leading-relaxed">Data-driven multi-sourcing reduces dependencies and enables intelligent decision making in capital markets</p>
            </div>
            <div className="flex gap-4 items-start">
              <div className="w-8 h-8 rounded-full bg-cyan-600 text-white flex items-center justify-center flex-shrink-0 font-bold">
                ✓
              </div>
              <p className="text-gray-700 text-lg leading-relaxed">Automation eliminates manual processes, reducing errors and operational risk while improving staff productivity</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-br from-cyan-600 to-cyan-700 text-white py-16 px-4 sm:px-6 lg:px-8 mt-20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Transform Your Business?</h2>
          <p className="text-xl text-cyan-100 mb-8">
            Explore how our trade lifecycle platform can help you achieve similar results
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

export default CapitalMarketPage;
