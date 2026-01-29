import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';
import ConsultingBannerBackground from '../../components/ConsultingBannerBackground';
import brainGif from '../../assets/artificial-intelligence.gif';
import lightbulbGif from '../../assets/launch.gif';
import codeGif from '../../assets/enterprise-development.gif';
import thunderGif from '../../assets/thunder.gif';

const ArtificialIntelligencePage = () => {
  const sections = [
    {
      icon: null,
      gif: brainGif,
      title: 'AI and Machine Learning',
      description: 'ML models that learn, adapt, and optimize business outcomes through data-driven intelligence',
      items: [
        'Predictive analytics for demand forecasting and risk management',
        'Anomaly detection for fraud prevention and quality assurance',
        'Recommendation engines for personalized engagement',
        'Optimization algorithms to streamline supply chain operations'
      ]
    },
    {
      icon: null,
      gif: lightbulbGif,
      title: 'Generative AI (Gen AI) Development',
      description: 'Gen AI solutions that unlock creative and cognitive power',
      items: [
        'Custom LLM Development: Training Large Language Models (LLMs) with domain-specific datasets',
        'RAG (Retrieval-Augmented Generation) Systems: Integrating real-time data with AI responses',
        'AI Copilots & Chatbots: Intelligent assistants for workflow automation'
      ]
    },
    {
      icon: null,
      gif: codeGif,
      title: 'Deep Learning & Neural Network Engineering',
      description: 'Neural architectures for complex pattern analysis',
      items: [
        'Computer vision for image recognition and inspection',
        'Natural Language Processing (NLP) for text and speech understanding',
        'Time-series modeling for financial forecasting and predictive maintenance'
      ]
    },
    {
      icon: null,
      gif: thunderGif,
      title: 'Custom AI Product Development',
      description: 'End-to-end AI-powered products that scale with your business',
      items: [
        'AI application development using Python, TensorFlow, and PyTorch',
        'Integration with enterprise systems and cloud platforms (AWS, Azure, GCP)',
        'Continuous model monitoring and performance optimization'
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
            <Link to="/it-services" className="text-black hover:text-cyan-600 transition-colors">
              IT Services
            </Link>
            <ChevronRight size={16} className="text-gray-400" />
            <span className="text-gray-700 font-medium">Artificial Intelligence</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="max-w-4xl mx-auto pt-12 px-4 mb-12">
        <h1 className="text-5xl font-bold mb-6 text-cyan-700">Artificial Intelligence Solutions</h1>
        <p className="text-xl text-gray-700 leading-relaxed">
          Empowering Businesses Through Intelligent Systems with AI-Driven & IT Services and Product Development
        </p>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 pb-16">
        {/* Introduction */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-3xl font-bold text-cyan-700 mb-6">Our AI Expertise</h2>
          <p className="text-gray-700 text-lg leading-relaxed">
            At Gagellan, we bring <strong>intelligence, automation, and innovation</strong> together through the power of Artificial Intelligence (AI), Machine Learning (ML), and Generative AI (Gen AI). Our goal is to help enterprises transform their data into powerful insights and actionable outcomes that redefine how business gets done.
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
              <h3 className="text-xl font-bold mb-4">Python Integration</h3>
              <p className="text-lg leading-relaxed">
                Develop custom AI and ML applications, automate workflows, and optimize processes for increased productivity
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-lg p-6">
              <h3 className="text-xl font-bold mb-4">End-to-End Solutions</h3>
              <p className="text-lg leading-relaxed">
                Deliver bespoke products tailored to streamline operations, from conception to implementation
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-lg p-6 md:col-span-2">
              <h3 className="text-xl font-bold mb-4">AI-Driven Automation</h3>
              <p className="text-lg leading-relaxed">
                Enhance operational efficiency through automated processes, predictive maintenance, and intelligent decision-making systems
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArtificialIntelligencePage;

