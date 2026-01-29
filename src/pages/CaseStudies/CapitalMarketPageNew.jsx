import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle, ArrowRight } from 'lucide-react';

const CapitalMarketPage = () => {
  const caseStudyData = {
    label: 'CASE STUDY',
    title: 'Trade Lifecycle Management Platform For Capital Markets',
    description: 'A global financial institution struggling with fragmented trade systems across multiple venues implemented a unified trade lifecycle management platform with real-time processing capabilities.',
    
    clientOverview: {
      title: 'Client Overview',
      description: 'A leading international investment bank managing over $500B in assets across multiple trading desks and venues faced critical challenges in trade processing and risk management.',
      image: '/images/case-studies/capital-market-1.jpg'
    },

    challenge: {
      title: 'Challenge',
      description: 'Fragmented trade systems, manual processes, and delayed risk reporting across multiple venues created operational inefficiencies and compliance risks.',
      image: '/images/case-studies/capital-market-2.jpg'
    },

    solution: {
      title: 'Solution Provided',
      points: [
        'Implemented unified trade lifecycle platform integrating pre-trade, trade, and post-trade workflows',
        'Automated trade capture and settlement processes reducing manual touchpoints by 85%',
        'Integrated real-time risk analytics with automated limit monitoring and alerts',
        'Deployed multi-venue connectivity supporting all major trading venues and protocols'
      ]
    },

    results: [
      { metric: '40%', label: 'Faster Trade Execution' },
      { metric: '30%', label: 'Cost Reduction' }
    ],

    keyTakeaways: [
      'Integrated systems eliminate operational silos and improve real-time decision making',
      'Automation reduces errors and operational risk while improving staff productivity'
    ]
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Back Button */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <Link 
          to="/case-studies" 
          className="inline-flex items-center gap-2 text-cyan-600 hover:text-cyan-700 mb-8 transition-colors font-medium"
        >
          <ArrowLeft size={20} />
          Back to Case Studies
        </Link>
      </div>

      {/* Header Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="border-l-4 border-cyan-600 pl-6 mb-6">
          <p className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-2">{caseStudyData.label}</p>
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            {caseStudyData.title}
          </h1>
        </div>
        <p className="text-xl text-gray-700 max-w-3xl leading-relaxed">
          {caseStudyData.description}
        </p>
      </section>

      {/* Client Overview Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div>
            <div className="flex items-start gap-4 mb-6">
              <div className="w-1 h-8 bg-cyan-600 flex-shrink-0"></div>
              <h2 className="text-3xl font-bold text-gray-900">
                {caseStudyData.clientOverview.title}
              </h2>
            </div>
            <p className="text-lg text-gray-700 leading-relaxed">
              {caseStudyData.clientOverview.description}
            </p>
          </div>
          <div className="bg-gradient-to-br from-gray-200 to-gray-300 rounded-2xl h-80 flex items-center justify-center">
            <div className="text-center text-gray-500">
              <div className="text-6xl mb-2">🏢</div>
              <p>Client Overview Image</p>
            </div>
          </div>
        </div>
      </section>

      {/* Challenge Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div className="bg-gradient-to-br from-gray-200 to-gray-300 rounded-2xl h-80 flex items-center justify-center order-last lg:order-first">
            <div className="text-center text-gray-500">
              <div className="text-6xl mb-2">⚠️</div>
              <p>Challenge Image</p>
            </div>
          </div>
          <div>
            <div className="flex items-start gap-4 mb-6">
              <div className="w-1 h-8 bg-cyan-600 flex-shrink-0"></div>
              <h2 className="text-3xl font-bold text-gray-900">
                {caseStudyData.challenge.title}
              </h2>
            </div>
            <p className="text-lg text-gray-700 leading-relaxed">
              {caseStudyData.challenge.description}
            </p>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="mb-12">
          <div className="flex items-start gap-4 mb-6">
            <div className="w-1 h-8 bg-cyan-600 flex-shrink-0"></div>
            <h2 className="text-3xl font-bold text-gray-900">
              {caseStudyData.solution.title}
            </h2>
          </div>
          <div className="space-y-4">
            {caseStudyData.solution.points.map((point, idx) => (
              <div key={idx} className="flex gap-4 items-start">
                <CheckCircle size={24} className="text-cyan-600 flex-shrink-0 mt-1" />
                <p className="text-gray-700 text-lg leading-relaxed">{point}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Results Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16">
          {caseStudyData.results.map((result, idx) => (
            <div key={idx} className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-8 border border-cyan-200">
              <div className="text-5xl md:text-6xl font-bold text-cyan-600 mb-3">
                {result.metric}
              </div>
              <p className="text-lg text-gray-700 font-medium">
                {result.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Key Takeaways */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-12 border border-cyan-200">
          <h3 className="text-2xl font-bold text-gray-900 mb-8">Key Takeaways</h3>
          <div className="space-y-6">
            {caseStudyData.keyTakeaways.map((takeaway, idx) => (
              <div key={idx} className="flex gap-4 items-start">
                <div className="w-8 h-8 rounded-full bg-cyan-600 text-white flex items-center justify-center flex-shrink-0 font-bold">
                  ✓
                </div>
                <p className="text-gray-700 text-lg leading-relaxed">{takeaway}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-br from-cyan-600 to-cyan-700 text-white py-16 px-4 sm:px-6 lg:px-8 mt-20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Transform Your Business?</h2>
          <p className="text-xl text-cyan-100 mb-8">
            Explore how our solutions can help you achieve similar results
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
