import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ChevronRight } from 'lucide-react';
import genaiGif from '../assets/artificial-intelligence.gif';
import lightbulbGif from '../assets/launch.gif';
import codeGif from '../assets/enterprise-development.gif';
import thunderGif from '../assets/thunder.gif';

const GenerativeAIPage = () => {
  const sections = [
    {
      icon: null,
      gif: genaiGif,
      title: 'Large Language Model (LLM) Solutions',
      description: 'Custom LLMs and fine-tuned models for enterprise-grade language understanding',
      items: [
        'Custom LLM fine-tuning with industry-specific datasets',
        'Private and secure model deployments (on-premise or cloud)',
        'Integration with AWS, Azure, GCP',
        'Multi-language support and localization'
      ]
    },
    {
      icon: null,
      gif: lightbulbGif,
      title: 'Retrieval-Augmented Generation (RAG) Systems',
      description: 'Intelligent systems that combine knowledge bases with generative AI',
      items: [
        'Integration with internal databases, PDFs, APIs, and enterprise tools',
        'Intelligent document search and semantic retrieval',
        'Real-time data enrichment for accurate responses',
        'Multi-source knowledge fusion'
      ]
    },
    {
      icon: null,
      gif: codeGif,
      title: 'AI Copilots & Intelligent Assistants',
      description: 'Smart assistants that enhance productivity and decision-making',
      items: [
        'Workflow automation assistants for enterprise processes',
        'Customer support chatbots with contextual understanding',
        'Internal knowledge assistants for employees',
        'Multimodal interactions (text, voice, document understanding)'
      ]
    },
    {
      icon: null,
      gif: thunderGif,
      title: 'Custom Gen AI Product Development',
      description: 'End-to-end generative AI solutions built for your business',
      items: [
        'Full-stack Gen AI application development',
        'Image generation and enhancement capabilities',
        'Document understanding and OCR intelligence',
        'Enterprise AI integration and deployment'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center gap-2 text-sm">
            <Link to="/" className="flex items-center gap-1 text-black hover:text-cyan-600 transition-colors">
              <Home size={16} />
              <span>Home</span>
            </Link>
            <ChevronRight size={16} className="text-gray-400" />
            <Link to="/" className="text-black hover:text-cyan-600 transition-colors">
              We Specialize In
            </Link>
            <ChevronRight size={16} className="text-gray-400" />
            <span className="text-gray-700 font-medium">Generative AI</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="max-w-4xl mx-auto pt-12 px-4 mb-12">
        <h1 className="text-5xl font-bold mb-6 text-cyan-700">Generative AI Solutions</h1>
        <p className="text-xl text-gray-700 leading-relaxed">
          Transforming Enterprises with Intelligent, Creative, and Autonomous AI Systems
        </p>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 pb-16">
        {/* Introduction */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-3xl font-bold text-cyan-700 mb-6">Our Generative AI Expertise</h2>
          <p className="text-gray-700 text-lg leading-relaxed">
            At Gagellan, we harness the power of Generative AI to help businesses automate knowledge workflows, enhance decision-making, and unlock new digital capabilities. Our Gen AI solutions combine Large Language Models (LLMs), Retrieval-Augmented Generation (RAG), and enterprise-grade AI infrastructure to deliver secure, scalable, and business-ready intelligence.
          </p>
        </div>

        {/* Service Areas */}
        <div className="space-y-6 mb-8">
          {sections.map((section, index) => {
            return (
              <div key={index} className="bg-white rounded-lg shadow-md p-8">
                <div className="flex items-center mb-6">
                  <div className="w-10 h-10 mr-4">
                    <img src={section.gif} alt={section.title} className="w-full h-full object-contain" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-cyan-700">{section.title}</h3>
                    <p className="text-gray-600 mt-1">{section.description}</p>
                  </div>
                </div>
                <ul className="space-y-3 ml-6">
                  {section.items.map((item, idx) => (
                    <li key={idx} className="text-gray-700 text-lg flex items-start">
                      <span className="text-cyan-600 mr-3 font-bold">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Integration & Implementation */}
        <div className="bg-gradient-to-r from-gray-500 to-gray-600 rounded-lg shadow-md p-8 text-white">
          <h2 className="text-3xl font-bold mb-8">Seamless Integration & Implementation</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white/10 backdrop-blur rounded-lg p-6">
              <h3 className="text-xl font-bold mb-4">Enterprise Integration</h3>
              <p className="text-lg leading-relaxed">
                Seamlessly integrate Gen AI with your existing systems, CRM, ERP, and knowledge bases
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-lg p-6">
              <h3 className="text-xl font-bold mb-4">Scalable Deployment</h3>
              <p className="text-lg leading-relaxed">
                Cloud, hybrid, and private deployment options for enterprise-grade security and compliance
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-lg p-6 md:col-span-2">
              <h3 className="text-xl font-bold mb-4">Continuous Optimization</h3>
              <p className="text-lg leading-relaxed">
                Model monitoring, prompt tuning, and performance optimization for long-term success
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-8 bg-white rounded-lg shadow-md p-8 text-center">
          <h3 className="text-2xl font-bold text-cyan-700 mb-4">Ready to Transform Your Business with Generative AI?</h3>
          <p className="text-gray-700 mb-6 text-lg">Contact our experts to discuss your Gen AI needs and get started today</p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-3 bg-cyan-600 text-white font-semibold rounded-lg hover:bg-cyan-700 transition-all"
          >
            Get In Touch
          </Link>
        </div>
      </div>
    </div>
  );
};

export default GenerativeAIPage;
